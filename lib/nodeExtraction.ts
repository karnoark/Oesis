
/**
 * Few-shot calibration examples for Pass 1 node extraction.
 *
 * These are deliberately CONTRASTIVE examples targeting the three
 * highest-risk extraction confusions identified during design review:
 *
 *  1. Belief vs. Evidence    (fact vs. interpretation of the fact)
 *  2. Belief vs. Assumption  (stated conclusion vs. unstated warrant)
 *  3. Self vs. other         (attributed belief vs. writer's own stance)
 *
 * plus one example covering the "insight/reframe" subtype convention.
 *
 * Each example is a short input snippet plus the *relevant* nodes only
 * (not a full graph) - kept minimal so the few-shot block stays compact
 * while still demonstrating the underlying distinction via worked
 * examples, per the design rationale: contrastive few-shot pairs teach
 * boundary judgments more efficiently than rule restatement alone.
 *
 * These examples are illustrative excerpts of a hypothetical larger
 * extraction and are NOT exhaustive (e.g. they omit fields like
 * sourceSpans-related concerns, which don't exist at this stage, and
 * may show fewer than 40 nodes / omit edges entirely, since this is
 * Pass 1 only).
 */

import {z} from 'zod';
import {zodToJsonSchema} from 'zod-to-json-schema';
import { EMOTION_VALENCE_VALUES, ExtractedNode, NODE_TYPES, PERSPECTIVE_VALUES, TEMPORAL_VALUES, UsageInfo } from './../types/graph-per-block';
import { PASS1_PROMPT_TEMPLATE, userMessage } from './prompt';
import { getBaseUrl, getProviderHeaders, loadAIConfig } from './ai-settings';


export const nodeTypeSchema = z.enum(NODE_TYPES);
export const temporalSchema = z.enum(TEMPORAL_VALUES);
export const perspectiveSchema = z.enum(PERSPECTIVE_VALUES);
export const emotionValenceSchema = z.enum(EMOTION_VALENCE_VALUES);

/** ID pattern: <prefix>_<n>, e.g. "bel_1", "ass_2", "emo_10". */
export const NODE_ID_PATTERN = /^(bel|ev|goal|val|emo|ass|q|dec|con|out)_[0-9]+$/;

const extractedNodeSchema = z
  .object({
    id: z
      .string()
      .regex(NODE_ID_PATTERN, "id must match <prefix>_<n>, e.g. 'bel_1'"),
    type: nodeTypeSchema,
    subtype: z.string().nullable(),
    label: z.string().min(1).max(200),
    description: z.string().min(1).max(1000),
    confidence: z.number().min(0).max(1),
    importance: z.number().min(0).max(1),
    temporal: temporalSchema,
    perspective: perspectiveSchema,
    isImplicit: z.boolean(),
    emotionValence: emotionValenceSchema.nullable(),
    emotionIntensity: z.number().min(0).max(1).nullable(),
    quotes: z.array(z.string()).max(3),
  })
  .strict();

export const pass1ResponseSchema = z
  .object({
    title: z.string().min(1).max(120),
    summary: z.string().min(1).max(600),
    dominantTheme: z.string().min(1).max(120),
    centralNodeIds: z.array(z.string().regex(NODE_ID_PATTERN)).min(1).max(3),
    nodes: z.array(extractedNodeSchema).min(1).max(40),
  })
  .strict();
console.log("🚀 ~ pass1ResponseSchema:", pass1ResponseSchema)

function findDuplicateIds(nodes: ReadonlyArray<{ id: string }>): string[] {
  const seen = new Set<string>();
  const duplicates = new Set<string>();
  for (const n of nodes) {
    if (seen.has(n.id)) {
      duplicates.add(n.id);
    }
    seen.add(n.id);
  }
  return Array.from(duplicates);
}

function parsePass1Response(rawContent: string): z.infer<typeof pass1ResponseSchema> {
  let json: unknown;
  try {
    json = JSON.parse(rawContent);
  } catch {
    throw new Error("Pass 1 response was not valid JSON")
  }
  console.log(" pass1Response is valid JSON")

  const result = pass1ResponseSchema.safeParse(json);
  if (!result.success) {
    throw new Error("Pass 1 response did not match the expected schema - ZOD",)
  }

  const duplicates = findDuplicateIds(result.data.nodes);
    if (duplicates.length > 0) {
      throw new Error("Pass 1 response contained duplicate node ids")
    }
  
  return result.data;
}

export function forceAdditionalPropertiesFalse(schema: unknown): unknown {
  if (schema === null || typeof schema !== "object") {
    return schema;
  }
  if (Array.isArray(schema)) {
    return schema.map((item) => forceAdditionalPropertiesFalse(item));
  }

  const obj = schema as Record<string, unknown>;
  const result: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(obj)) {
    result[key] = forceAdditionalPropertiesFalse(value);
  }

  if (typeof result["properties"] === "object" && result["properties"] !== null) {
    result["additionalProperties"] = false;
  }

  return result;
}

export const PASS1_JSON_SCHEMA = forceAdditionalPropertiesFalse(
  zodToJsonSchema(pass1ResponseSchema, {
    name: "Pass1Response",
    target: "openApi3",
    $refStrategy: "none",
  }),
);
console.log("🚀 ~ PASS1_JSON_SCHEMA:", PASS1_JSON_SCHEMA)

interface FewShotExample {
  title: string;
  inputSnippet: string;
  explanation: string;
  /** Pretty-printed JSON fragment showing only the relevant node(s). */
  relevantOutputJson: string;
}

const FEW_SHOT_EXAMPLES: FewShotExample[] = [
  {
    title: "Belief vs. Evidence",
    inputSnippet: `"I didn't get the promotion. I guess I'm just not management material."`,
    explanation:
      "The first sentence states something that happened (Evidence, temporal=past). " +
      "The second sentence is the writer's INTERPRETATION of that fact, not the fact " +
      "itself - it is a Belief, not Evidence, even though it's stated confidently. " +
      "The Evidence node supports the Belief node via a 'supports' edge (edges are " +
      "extracted in Pass 2, not shown here).",
    relevantOutputJson: `{
  "nodes": [
    {
      "id": "ev_1",
      "type": "Evidence",
      "subtype": null,
      "label": "Did not receive the promotion",
      "description": "The writer states they were not promoted, presented as a fact about what happened.",
      "confidence": 0.95,
      "importance": 0.6,
      "temporal": "past",
      "perspective": "self",
      "isImplicit": false,
      "emotionValence": null,
      "emotionIntensity": null,
      "quotes": ["I didn't get the promotion"]
    },
    {
      "id": "bel_1",
      "type": "Belief",
      "subtype": null,
      "label": "Writer believes they lack management aptitude",
      "description": "The writer interprets not being promoted as evidence that they are fundamentally unsuited to management, rather than as the result of other factors.",
      "confidence": 0.9,
      "importance": 0.8,
      "temporal": "present",
      "perspective": "self",
      "isImplicit": false,
      "emotionValence": null,
      "emotionIntensity": null,
      "quotes": ["I'm just not management material"]
    }
  ]
}`,
  },
  {
    title: "Belief vs. Assumption (unstated warrant)",
    inputSnippet: `"She didn't text back all day, so she's obviously mad at me."`,
    explanation:
      "The writer explicitly states a conclusion ('she's mad at me') - that is a " +
      "Belief, perspective=self (it's the WRITER's belief about HER state, not a " +
      "belief attributed to her). But the reasoning only works if the writer also " +
      "holds an UNSTATED premise: that not responding to texts means someone is " +
      "angry. That premise is never written - it must be INFERRED as an Assumption, " +
      "with isImplicit=true and an empty (or only loosely related) quotes array. " +
      "Note the lower confidence on the Assumption: it is a reasonable inference, " +
      "not a certainty, since the writer never confirms holding this general belief.",
    relevantOutputJson: `{
  "nodes": [
    {
      "id": "bel_1",
      "type": "Belief",
      "subtype": null,
      "label": "Writer believes she is mad at them",
      "description": "The writer concludes, from a day of no response, that the other person is angry with them.",
      "confidence": 0.9,
      "importance": 0.8,
      "temporal": "present",
      "perspective": "self",
      "isImplicit": false,
      "emotionValence": null,
      "emotionIntensity": null,
      "quotes": ["she's obviously mad at me"]
    },
    {
      "id": "ass_1",
      "type": "Assumption",
      "subtype": null,
      "label": "Not responding to texts means someone is angry",
      "description": "An unstated general rule the writer appears to rely on: a lack of response is interpreted as a sign of anger, rather than e.g. being busy.",
      "confidence": 0.5,
      "importance": 0.7,
      "temporal": "atemporal",
      "perspective": "self",
      "isImplicit": true,
      "emotionValence": null,
      "emotionIntensity": null,
      "quotes": []
    }
  ]
}`,
  },
  {
    title: "Self vs. attributed-other perspective",
    inputSnippet: `"My therapist keeps saying I'm avoidant, but I don't really buy it."`,
    explanation:
      "Two separate Belief nodes are needed here, with DIFFERENT perspectives. " +
      "The claim 'I am avoidant' is attributed to the therapist (perspective=other) " +
      "- it is reported confidently as something the therapist says, so confidence " +
      "is high even though perspective is not self. The writer's own stance - " +
      "doubting that framing - is a SEPARATE belief with perspective=self. The two " +
      "nodes are in tension (a 'contradicts' edge would link them in Pass 2). Do " +
      "NOT collapse these into a single node - the attribution boundary is the " +
      "whole point.",
    relevantOutputJson: `{
  "nodes": [
    {
      "id": "bel_1",
      "type": "Belief",
      "subtype": null,
      "label": "Therapist says writer is avoidant",
      "description": "The writer's therapist has repeatedly told them they have an avoidant attachment or behavioral style.",
      "confidence": 0.9,
      "importance": 0.7,
      "temporal": "present",
      "perspective": "other",
      "isImplicit": false,
      "emotionValence": null,
      "emotionIntensity": null,
      "quotes": ["My therapist keeps saying I'm avoidant"]
    },
    {
      "id": "bel_2",
      "type": "Belief",
      "subtype": null,
      "label": "Writer doubts the avoidant framing",
      "description": "Despite the therapist's repeated framing, the writer does not currently accept that they are avoidant.",
      "confidence": 0.85,
      "importance": 0.6,
      "temporal": "present",
      "perspective": "self",
      "isImplicit": false,
      "emotionValence": null,
      "emotionIntensity": null,
      "quotes": ["I don't really buy it"]
    }
  ]
}`,
  },
  {
    title: "Reframe / insight subtype",
    inputSnippet: `"I was furious at him for forgetting... but actually, I think I was more upset that I'd been ignoring my own needs all week."`,
    explanation:
      "The first clause states an initial emotional belief about the cause of the " +
      "writer's anger. The 'but actually' marks a PIVOT - the writer revises their " +
      "own understanding mid-sentence. The revised belief should be tagged with " +
      "subtype='insight' to mark it as a moment of self-reframing, which is often " +
      "the most important node in a reflective entry. Both the initial emotion and " +
      "the reframed belief are extracted as separate nodes; do not silently discard " +
      "the initial (superseded) framing - it is part of the writer's reasoning " +
      "process and may be linked via a 'contradicts' edge in Pass 2.",
    relevantOutputJson: `{
  "nodes": [
    {
      "id": "emo_1",
      "type": "Emotion",
      "subtype": null,
      "label": "Fury at him for forgetting",
      "description": "The writer initially felt strong anger directed at someone else for forgetting something.",
      "confidence": 0.9,
      "importance": 0.5,
      "temporal": "past",
      "perspective": "self",
      "isImplicit": false,
      "emotionValence": "negative",
      "emotionIntensity": 0.85,
      "quotes": ["I was furious at him for forgetting"]
    },
    {
      "id": "bel_1",
      "type": "Belief",
      "subtype": "insight",
      "label": "Anger was really about self-neglect",
      "description": "On reflection, the writer realizes their anger was less about the other person's forgetfulness and more about having ignored their own needs all week.",
      "confidence": 0.8,
      "importance": 0.9,
      "temporal": "present",
      "perspective": "self",
      "isImplicit": false,
      "emotionValence": null,
      "emotionIntensity": null,
      "quotes": ["I think I was more upset that I'd been ignoring my own needs all week"]
    }
  ]
}`,
  },
];

/**
 * Render all few-shot examples as a single text block suitable for
 * embedding in the Pass 1 system prompt.
 */
function renderFewShotBlock(): string {
  return FEW_SHOT_EXAMPLES.map((ex, i) => {
    return [
      `Example ${i + 1}: ${ex.title}`,
      `Input snippet: ${ex.inputSnippet}`,
      `Why: ${ex.explanation}`,
      `Relevant output (partial - only the nodes illustrating this point):`,
      ex.relevantOutputJson,
    ].join("\n");
  }).join("\n\n---\n\n");
}


/**
 * Build the Pass 1 system prompt string.
 */
function buildPass1SystemPrompt(): string {
  return PASS1_PROMPT_TEMPLATE.replace("{{FEW_SHOT_BLOCK}}", renderFewShotBlock());
}




// const model = "openrouter/owl-alpha"

// const apiKey = "REDACTED_OPENROUTER_KEY";

// const baseUrl = "https://openrouter.ai/api/v1";

const systemPrompt = buildPass1SystemPrompt()


// const PASS1_JSON_SCHEMA = ""

const temperature = 0.2

const maxTokens = 4000

const maxRetries = 3

const params = {
      // model,
      systemPrompt,
      userMessage,
      jsonSchema: PASS1_JSON_SCHEMA,
      schemaName: "Pass1Response",
      temperature,
      maxTokens,
      maxRetries,
    }

export const nodeExtractionFetch = async (safeText: string) => {
    const config = loadAIConfig()
    if (!config) throw new Error("No API key configured")
    let model = config.modelId
    const baseUrl = getBaseUrl(config)
  

    const url = `${baseUrl}/chat/completions`;
    const body = {
        model,
        messages: [
            {role: "system", content: params.systemPrompt},
            // {role: "user", content: params.userMessage}
            {role: "user", content: safeText}
        ],
        temperature: params.temperature,
        max_tokens: params.maxTokens,
        response_format: {
            type: "json_schema",
            json_schema: {
                name: params.schemaName,
                // The "strict" option would cause the API to reject any response that includes extra fields not defined in the schema. This is a good way to enforce that the LLM only returns what we expect, but it also makes the system more brittle - if the LLM adds an unexpected field (e.g. a new metadata field we didn't account for), the whole response would be rejected and we'd get no data at all. By leaving "strict" off, we allow the LLM to include extra fields without breaking the response parsing, which is more robust to schema drift while still ensuring that the core required fields are present and valid. We can still ignore any extra fields in our code since we only access the ones defined in our TypeScript types.
                // strict: true, 
                schema: params.jsonSchema,
            }
        }
    }

    const response = await fetch(url, {
        method: 'POST',
        headers: getProviderHeaders(config),
        body: JSON.stringify(body)
    })

    // return response;

    if(!response.ok){
      throw new Error('response not json')
    }

    const json = await response.json();
    console.log("🚀 ~ LLM response JSON:", json)
    const choice = json.choices?.[0];
    const content = choice?.message?.content;
    console.log("🚀 ~ nodeExtraction.ts:670 ~ nodeExtractionFetch ~ content:", content)


    if(typeof content !== 'string' || content.length === 0){
      throw new Error("LLM response contained no message content")
    }

    const usage: UsageInfo = {
      promptTokens: json.usage?.prompt_tokens ?? 0,
      completionTokens: json.usage?.completion_tokens ?? 0,
      totalTokens: json.usage?.total_tokens ?? 0
    }

    return {
      rawContent: content,
      usage,
      finishReason: choice?.finish_reason ?? "unknown"
    }
}

function normalizeNode(node: z.infer<typeof pass1ResponseSchema>["nodes"][number]): ExtractedNode {
  const isEmotion = node.type === "Emotion";
  return {
    id: node.id,
    type: node.type,
    subtype: node.subtype,
    label: node.label,
    description: node.description,
    confidence: node.confidence,
    importance: node.importance,
    temporal: node.temporal,
    perspective: node.perspective,
    isImplicit: node.isImplicit,
    emotionValence: isEmotion ? node.emotionValence : null,
    emotionIntensity: isEmotion ? node.emotionIntensity : null,
    quotes: node.quotes.slice(0, 3),
  };
}

export async function extractNodes(safeText: string){
  const first = await nodeExtractionFetch(safeText);
  const rawContent = first.rawContent;
  const usage = first.usage;

  let parsed: z.infer<typeof pass1ResponseSchema>;
  try{
    parsed = parsePass1Response(rawContent);
  }catch(err){
    console.error("scehma validation failed(1) . err: ", err)
    throw new Error("schema validation failed(2)")
  }

  const nodes = parsed.nodes.map(normalizeNode)
  const nodeIdSet = new Set(nodes.map((n) => n.id));

  const validCentralIds: string[] = [];
  for(const id of parsed.centralNodeIds){
    if(nodeIdSet.has(id)){
      validCentralIds.push(id)
    }else{
      console.warn(`Central node id ${id} not found in nodes array - skipping`)
    }
  }

  if(validCentralIds.length === 0 && nodes.length > 0){
    console.warn("No valid centralNodeIds found - defaulting to highest importance node")
    const fallback = [...nodes].sort((a,b) => b.importance - a.importance)[0];
    validCentralIds.push(fallback.id)
  }

  return {
    meta: {
      title: parsed.title,
      summary: parsed.summary,
      dominantTheme: parsed.dominantTheme,
      centralNodeIds: validCentralIds,
    },
    nodes,
    usage,
  }
}