import {z} from 'zod';
import {zodToJsonSchema} from 'zod-to-json-schema';
import { forceAdditionalPropertiesFalse } from './nodeExtraction';
import { ChatCompletionResponse, EDGE_ID_PATTERN, EDGE_TYPES, EdgeExtractionOutcome, ExtractedEdge, ExtractedNode, UsageInfo } from './../types/graph-per-block';
import { PASS2_PROMPT_TEMPLATE, userMessage } from './prompt';
import { getBaseUrl, getProviderHeaders, loadAIConfig } from './ai-settings';


  interface StructuredCallParams {
    // model?: string
    temperature: number
    maxTokens: number
    maxRetries: number
    jsonSchema: unknown
    schemaName: string
    systemPrompt: string
    userMessage2: string
  }

export const edgeTypeSchema = z.enum(EDGE_TYPES);


export function baseEdgeShapeWithIds(nodeIds: readonly string[]) {
  if (nodeIds.length === 0) {
    throw new Error(
      "baseEdgeShapeWithIds: nodeIds must be non-empty (z.enum requires at least one value)",
    );
  }
  const idTuple = nodeIds as [string, ...string[]];
  const idEnum = z.enum(idTuple);

  return z
    .object({
      id: z.string().regex(EDGE_ID_PATTERN, "id must match 'e_<n>', e.g. 'e_1'"),
      source: idEnum,
      target: idEnum,
      type: edgeTypeSchema,
      confidence: z.number().min(0).max(1),
      strength: z.number().min(0).max(1),
      bidirectional: z.boolean(),
      explanation: z.string().min(1).max(500),
      quotes: z.array(z.string()).max(2),
    })
    .strict();
}

export function buildPass2ResponseSchema(nodeIds: readonly string[]) {
  return z
    .object({
      edges: z.array(baseEdgeShapeWithIds(nodeIds)).max(60),
    })
    .strict();
}

export type ExtractedEdgeParsed = z.infer<ReturnType<typeof baseEdgeShapeWithIds>>

export type Pass2Response = z.infer<ReturnType<typeof buildPass2ResponseSchema>>;

export function buildPass2JsonSchema(nodeIds: readonly string[]): unknown{
    const schema = buildPass2ResponseSchema(nodeIds);
    return forceAdditionalPropertiesFalse(
      zodToJsonSchema(schema,{
        name: "Pass2Response",
        target: "openApi3",
        $refStrategy: "none",
      })
    )
}
export function buildPass2SystemPrompt(): string {
  return PASS2_PROMPT_TEMPLATE;
}

/**
 * Build the Pass 2 user message: original text plus a minimal node
 * summary list, formatted for the model.
 */
export function buildPass2UserMessage(
  text: string,
  nodes: ReadonlyArray<{ id: string; type: string; label: string }>,
): string {
  const nodeList = nodes
    .map((n) => `- ${n.id} (${n.type}): ${n.label}`)
    .join("\n");

  return [
    "ORIGINAL TEXT:",
    "----------------",
    text,
    "----------------",
    "",
    "EXTRACTED NODES:",
    "----------------",
    nodeList,
    "----------------",
    "",
    "Identify relationships between these nodes per the system instructions.",
  ].join("\n");
}

/**
 * Parse and validate a raw Pass 2 response string against a 
 * request-specific schema (parameterized by the valid node id set).
 */
function parsePass2Response(
  rawContent: string,
  schema: ReturnType<typeof buildPass2ResponseSchema>
):{ edges: ExtractedEdgeParsed[] }{
  let json: unknown;
  try{
    json = JSON.parse(rawContent)
  }catch{
    throw new Error("Pass 2 response was not valid JSON")
  }

  const result = schema.safeParse(json);
  if(!result.success){
    throw new Error("Pass 2 response did not match the expected schema - ZOD")
  }
  return result.data as { edges: ExtractedEdgeParsed[] }
}

// const model = "openrouter/owl-alpha"

// const apiKey = "REDACTED_OPENROUTER_KEY";

// const baseUrl = "https://openrouter.ai/api/v1";



// const PASS1_JSON_SCHEMA = ""

const temperature = 0.2

const maxTokens = 4000

const maxRetries = 3



export const edgeExtractionFetch = async (
  opt: StructuredCallParams
) => {
    


    // let usage: UsageInfo | null = null;
    // const addUsage = (u: UsageInfo) => {
    //   if (usage === null){
    //     usage = {...u}
    //   }else{
    //     usage = {
    //       promptTokens: usage.promptTokens + u.promptTokens,
    //       completionTokens: usage.completionTokens + u.completionTokens,
    //       totalTokens: usage.totalTokens + u.totalTokens
    //     }
    //   }
    // }

    const config = loadAIConfig()
    if (!config) throw new Error("No API key configured")
    let model = config.modelId
    const baseUrl = getBaseUrl(config)

    const url = `${baseUrl}/chat/completions`;
    const body = {
        model: model,
        messages: [
            {role: "system", content: opt.systemPrompt},
            {role: "user", content: opt.userMessage2}
        ],
        temperature: opt.temperature,
        max_tokens: opt.maxTokens,
        response_format: {
            type: "json_schema",
            json_schema: {
                name: opt.schemaName,
                // The "strict" option would cause the API to reject any response that includes extra fields not defined in the schema. This is a good way to enforce that the LLM only returns what we expect, but it also makes the system more brittle - if the LLM adds an unexpected field (e.g. a new metadata field we didn't account for), the whole response would be rejected and we'd get no data at all. By leaving "strict" off, we allow the LLM to include extra fields without breaking the response parsing, which is more robust to schema drift while still ensuring that the core required fields are present and valid. We can still ignore any extra fields in our code since we only access the ones defined in our TypeScript types.
                // strict: true, 
                schema: opt.jsonSchema,
            }
        }
    }

    const response = await fetch(url, {
        method: 'POST',
        // headers: {
        //     "Content-Type": "application/json",
        //     Authorization: `Bearer ${apiKey}`
        // },
        headers: getProviderHeaders(config),
        body: JSON.stringify(body)
    })

    // return response;

    if(!response.ok){
      throw new Error('response not json')
    }

    const json = (await response.json()) as ChatCompletionResponse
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


export async function extractEdges(nodeList: ExtractedNode[]): Promise<EdgeExtractionOutcome>{
  const nodeIds = nodeList.map((n) => n.id)
    if(nodeIds.length === 0){
      // Unreacheable in practice: Pass 1 guarantees >= 1 node,
      // Handled defensively since z.enum requires a non-empty tuple.
      return { edges: [], edgesStatus: "ok", usage: null}
    }
  const jsonSchema = buildPass2JsonSchema(nodeIds)
  const systemPrompt = buildPass2SystemPrompt()
  const userMessage2 = buildPass2UserMessage(userMessage, nodeList);
  const responseSchema = buildPass2ResponseSchema(nodeIds)



  const params: StructuredCallParams = {
      // model,
      temperature,
      maxTokens,
      maxRetries,
      jsonSchema,
      schemaName: "Pass2Response",
      systemPrompt,
      userMessage2
    }
  
  let parsed: {edges: ExtractedEdgeParsed[]}
  let usage: UsageInfo | null = null
  const addUsage = (u: UsageInfo) => {
      if (usage === null) {
        usage = { ...u };
      } else {
        usage = {
          promptTokens: usage.promptTokens + u.promptTokens,
          completionTokens: usage.completionTokens + u.completionTokens,
          totalTokens: usage.totalTokens + u.totalTokens,
        };
      }
    };


  try{
    const second = await edgeExtractionFetch(params);
    const rawContent = second.rawContent;
    usage = second.usage;
    addUsage(usage)

    if(second.finishReason === "length"){
      console.warn("Pass 2 response was truncated (finish_reasong=length)")
    }

    try{
      parsed = parsePass2Response(rawContent, responseSchema);
    }catch{
      throw new Error("schema validation failed")
    }
  }catch(err){
    console.warn("Pass 2 Edge extraction failed; degrading to node-only graph", {error: err instanceof Error ? err.message : String(err)})
    return  { edges: [], edgesStatus: "failed", usage}
  }

  const nodeIdSet = new Set(nodeIds);
  const candidatesByKey = new Map<string, ExtractedEdgeParsed>();

  for(const edge of parsed.edges){
    if(edge.target === edge.source){
      console.warn("dropping self-loop edge", { id: edge.id, node: edge.source});
      continue;
    }
    if(!nodeIdSet.has(edge.source) || !nodeIdSet.has(edge.target)){
      console.warn("dropping edge with reference outside known node set", { id: edge.id, source: edge.source, target: edge.target });
      continue;
    }

    const key = `${edge.source}|${edge.target}|${edge.type}`;
    const existing = candidatesByKey.get(key);
    if(!existing || edge.confidence > existing.confidence){
      candidatesByKey.set(key, edge)
    }

  }

  let nextEdgeNum = 1;
  const normalized: ExtractedEdge[] = [];
  for (const edge of candidatesByKey.values()){
    const bidirectional = edge.type === "tradeoff";
    if(edge.bidirectional !== bidirectional){
      console.debug("normalizing bidirection flag", {id: edge.type})
    }
    normalized.push({
      id: `e_${nextEdgeNum++}`,
      source: edge.source,
      target: edge.target,
      type: edge.type,
      confidence: edge.confidence,
      strength: edge.strength,
      bidirectional,
      explanation: edge.explanation,
      quotes: edge.quotes.slice(0, 2),
    })
  }

  return {
    edges: normalized,
    edgesStatus: "ok",
    usage,
  }
}