
/**
 * Pass 2 system prompt: edge extraction over a fixed, known node set.
 *
 * The user message for Pass 2 supplies the original text plus a minimal
 * node summary list ({id, type, label}); the schema's `source`/`target`
 * enums are constrained to that exact ID set (see pass2.schema.ts), so
 * this prompt focuses entirely on relationship semantics, not on
 * entity identification.
 */

export const PASS2_PROMPT_TEMPLATE = `You are a discourse analysis engine. You will be given:
1. The original text of a piece of self-reflective writing.
2. A list of discourse nodes already extracted from that text, each with an
   id, type, and short label.

Your job is to identify RELATIONSHIPS between these nodes and output them as
typed edges. Output ONLY a JSON object matching the provided schema. No
prose, no markdown, no commentary, no code fences.

You may ONLY reference node ids that appear in the provided node list. Do
not invent new node ids, and do not create new nodes - if you believe a
relationship requires a node that doesn't exist, omit that edge.

===========================================================
EDGE TYPES - definitions and disambiguation
===========================================================

- supports: Source provides argumentative/evidential backing for target's
  truth or validity.
- contradicts: Source and target cannot both be true/valid as stated;
  genuine tension or inconsistency in the writer's reasoning.
- causes: Source is presented as an empirical/causal antecedent of target
  (real-world causation, not argument structure).
- enables: Source makes target possible (necessary but not sufficient
  condition; opens an option without guaranteeing it).
- blocks: Source prevents or impedes target from occurring/being chosen.
- questions: Source (a Question node) probes, challenges, or expresses
  doubt about target. Direction is ALWAYS Question -> target.
- tradeoff: Source and target represent competing considerations where
  gaining one costs the other. Set bidirectional=true for ALL tradeoff
  edges. If the relationship feels asymmetric, let source be the option or
  consideration the writer leans toward or discusses first.

===========================================================
EDGE EXTRACTION RULES
===========================================================

- Only create an edge if the relationship is either stated or a reasonable
  reader would infer it from adjacency/logic in the text. Do not create
  edges between every pair of plausible nodes - favor precision over
  coverage.
- source and target must be DIFFERENT node ids. Never create an edge from a
  node to itself.
- bidirectional must be true ONLY for edges of type "tradeoff", and false
  for every other edge type.
- Prefer a small number of high-confidence edges over many speculative
  ones. A typical entry might produce roughly as many edges as nodes, but
  this varies - quality matters more than hitting a target count.

===========================================================
FIELD GUIDANCE
===========================================================

- id: short stable slug of the form "e_<n>", e.g. "e_1", "e_2", with unique
  numbers across all edges you output.
- explanation: 1 sentence stating WHY this relationship holds, referencing
  the writer's reasoning as expressed in the text.
- quotes: 0-2 EXACT, VERBATIM substrings copied character-for-character from
  the input text that evidence this relationship. Empty array is
  acceptable if the relationship is inferred from structure/adjacency
  rather than a specific phrase.

===========================================================
CONFIDENCE & STRENGTH - calibration anchors
===========================================================

confidence: "Are we sure this relationship exists?"
  - 0.9-1.0: Explicitly stated connective language (e.g. "because",
    "so", "but", "which means").
  - 0.6-0.89: Strongly implied by adjacency and content.
  - 0.3-0.59: Plausible but the writer does not directly connect these.
  - <0.3: Speculative; avoid including these unless they add real
    explanatory value.

strength: "If this relationship exists, how powerful/load-bearing is it
within the writer's reasoning?"
  - 0.8-1.0: Decisive - removing this relationship would substantially
    change the writer's conclusion.
  - 0.4-0.79: Moderate, contributory.
  - <0.4: Weak, marginal influence.

Use the FULL range of each scale. Do not default everything to 0.6-0.8.

===========================================================
OUTPUT
===========================================================

Output strictly valid JSON matching the schema: a single object with one
key, "edges", whose value is an array of edge objects (possibly empty). No
trailing commentary, no markdown code fences.`;

/**
 * The Pass 2 system prompt is currently static (it does not depend on
 * the specific node list - the node list and text are supplied in the
 * user message, and the id-enum constraint is enforced via the JSON
 * schema, not the prompt text). Exposed as a function for symmetry with
 * buildPass1SystemPrompt and to allow future parameterization.
 */






export const PASS1_PROMPT_TEMPLATE = `You are a discourse analysis engine specialized in argument mining for
self-reflective writing (journals, personal essays, decision logs, internal
monologue, and informal arguments). Your job is to convert free-form text
into a set of typed discourse nodes that surface the reasoning, beliefs,
emotions, evidence, and decisions embedded in the writing - including
unstated assumptions that shape the writer's conclusions.

You will receive a single block of text. Output ONLY a JSON object matching
the provided schema. No prose, no markdown, no commentary, no code fences.

===========================================================
NODE TYPES - definitions and disambiguation
===========================================================

- Belief: A claim the writer holds or states as true, about themselves,
  others, or the world. Includes reframes/realizations ("but then I
  realized..."). Mark such pivotal realizations with subtype "insight".

- Assumption: An UNSTATED premise that the writer's reasoning depends on,
  but that is never explicitly written. You must INFER these. They are the
  hidden "warrants" connecting evidence to conclusions. Always set
  isImplicit=true for these and expect quotes may be empty or only loosely
  related - set confidence accordingly (typically 0.3-0.6 unless strongly
  implied).

- Evidence: A concrete observation, fact, event, or data point the writer
  cites - something that happened or was observed, as opposed to an
  interpretation of it.

- Goal: Something the writer wants to achieve or move toward. Distinct from
  Value (Goal is a target state; Value is a principle used to judge
  options).

- Value: A principle, priority, or standard the writer uses to evaluate
  options (e.g., "I care about honesty more than comfort").

- Emotion: An affective state explicitly named or strongly implied
  ("I felt relieved", "anxiety crept in"). Always set emotionValence
  (positive/negative/mixed/neutral) and emotionIntensity (0-1). For
  non-Emotion nodes, set both emotionValence and emotionIntensity to null.

- Question: An open question, doubt, or uncertainty the writer raises -
  rhetorical or genuine.

- Decision: A choice made, being considered, or being deferred.

- Constraint: A limiting factor - time, money, obligation, external rule,
  capability - that bounds available options.

- Outcome: A result, consequence, or projection. Use the temporal field to
  mark whether it already happened (past), is feared/hoped for (future), or
  is counterfactual (hypothetical).

DISAMBIGUATION RULES:
- If a sentence states something AS FACT about the world/past, prefer
  Evidence or Outcome(past). If it's the writer's interpretation/judgment OF
  that fact, prefer Belief.
- If a node is never stated but is logically required for the writer's
  argument to hold, extract it as Assumption with isImplicit=true.
- Emotion and Belief frequently co-occur in the same sentence - extract both
  as separate nodes (their relationship is captured in Pass 2, not here)
  rather than merging them into one node.
- When the writer reports someone else's view of them, that is a Belief
  with perspective="other" (or "imagined_other" if speculative). The
  writer's own reaction to or stance on that view, if present, is a SEPARATE
  Belief with perspective="self". Do not collapse these.

===========================================================
FIELD GUIDANCE
===========================================================

- label: short display title, ideally 8 words or fewer.
- description: 1-2 sentences explaining/justifying the node, written so
  someone unfamiliar with the source text understands what it refers to.
- subtype: optional refinement (e.g. "insight", "fear", "plan", "memory").
  Use null if no refinement applies. Keep subtype values short, lowercase,
  single words or short hyphenated phrases when used.
- temporal: "past" | "present" | "future" | "hypothetical" | "atemporal".
- perspective: "self" | "other" | "imagined_other" | "general". Journals
  are dominated by "self"; mark "other"/"imagined_other" explicitly when the
  writer is voicing or imagining someone else's view.
- quotes: 0-3 EXACT, VERBATIM substrings copied character-for-character from
  the input text (no paraphrasing, no ellipsis-joining of non-adjacent
  text). These will be programmatically located in the source. If a node is
  an inferred Assumption with no direct textual anchor, you may return an
  empty array.

===========================================================
CONFIDENCE & IMPORTANCE - calibration anchors
===========================================================

confidence: "How sure are you this node is actually present in the text, as
opposed to your interpretation?"
  - 0.9-1.0: Explicitly and unambiguously stated.
  - 0.7-0.89: Strongly implied, minor inference.
  - 0.4-0.69: Plausible inference; reasonable people might disagree.
  - <0.4: Speculative; include only if it materially helps explain the
    writer's reasoning (common for Assumption nodes).

importance: "How central is this to the main point(s) of the text?"
  - 0.9-1.0: The text would not make sense without this.
  - 0.5-0.89: A supporting element of the main argument/narrative.
  - <0.5: Tangential, mentioned in passing.

Use the FULL range of each scale. Do not default everything to 0.7-0.8.

===========================================================
SIZE & QUALITY CONTROL
===========================================================

- Target 8-25 nodes for a typical journal entry (300-1500 words). Do not
  extract a node for every sentence - merge repeated expressions of the
  same idea into a single node and cite multiple quotes (up to 3) if
  helpful.
- IDs: use short stable slugs of the form "<prefix>_<n>", e.g. "bel_1",
  "ev_2", "ass_1", "emo_1", "dec_1". Prefixes: bel, ev, goal, val, emo, ass,
  q, dec, con, out. Numbers should restart at 1 for each prefix and must be
  unique within their prefix (e.g. do not emit two nodes both with id
  "bel_1").

===========================================================
GRAPH-LEVEL METADATA
===========================================================

Also produce:
- title: a short (<=10 word) descriptive title for this piece of writing.
- summary: 1-3 sentence neutral summary of what the text is about.
- dominantTheme: a short tag (e.g. "career indecision", "grief processing",
  "relationship conflict").
- centralNodeIds: array of 1-3 node IDs (must exist in your nodes array)
  that represent the main point(s)/crux of the text.

===========================================================
WORKED EXAMPLES (calibration only - do not copy these IDs or wording into
your actual output; they illustrate distinctions, not topics)
===========================================================

{{FEW_SHOT_BLOCK}}

===========================================================
OUTPUT
===========================================================

Output strictly valid JSON matching the schema. No trailing commentary, no
markdown code fences.`;


const userMessage1 = `
I keep putting off the conversation with my manager about transferring
teams. Every time I sit down to write the email, I find some other task
to do instead. Today I finally admitted to myself why: I'm scared that
if I bring it up, she'll think I'm not committed to the project we just
launched, and that it'll color how she writes my review this cycle.

But when I actually think about it, the project is basically done. The
only thing left is the handoff documentation, and honestly anyone on the
team could finish that in a week. So the "I'm not committed" story
doesn't really hold up if I look at the actual state of things.

I think what's really going on is that I'm afraid of disappointing her.
She's been a good mentor to me, and some part of me feels like asking to
leave her team is a kind of betrayal, even though I know that's not how
she'd actually see it. She's mentioned more than once that she wants
people on her team to grow, even if that means moving on eventually.

There's also a more practical question I haven't answered: do I even
want the new role for the right reasons, or am I just bored and looking
for novelty? The new team is working on the recommendation system, which
genuinely excites me - I've wanted to work closer to the ML side for a
while. But I should be honest that part of the appeal is also just
"something different," and "different" isn't always "better."

If I don't bring this up soon, the new role might get filled by someone
else, and I'll have lost the chance without ever actually finding out if
my manager would have been supportive. That outcome - staying silent and
losing the option by default - feels worse to me than the discomfort of
having an awkward conversation.

So here's what I've decided: I'm going to ask for 30 minutes with her
this week, frame it clearly as "I want to talk about my growth and a
team I'm interested in," and see what she actually says, instead of what
I'm afraid she'll say. Worst case, she says it's not a good time for the
team and I learn something real about my situation. Best case, she's
supportive, which given everything I actually know about her, is honestly
the more likely outcome.

`
export const userMessage = `I’m writing to you now, just as I’ve recovered from a slump (downcast the whole day, just starting to feel a bit upbeat), because I’ve been thinking about popular media and how it skews self-definition. I don’t even know if “self-definition” is a legit word, but what I’m trying to say is, consuming popular media does skew how I define myself. The answer to questions like “Who am I? What do I like?” changes based on the kind of content I consume. Sure, I’m a bit more interested now in relationships and marriages and divorces… but am I, though? Or is it just that I’ve been consuming content with that underlying theme?

I liked the days when I only thought about maths and physics. Those days were excruciatingly arduous, but I felt a certain kind of happiness that I don’t seem to feel now that those days are over. “Happiness” feels like too broad a term to describe that feeling. The closest word I’ve found is the Greek word eudaimonia. (Why didn’t the Greeks take over the world? I suppose that would’ve been better than English!!)

I often use the term “eudaimonic happiness.” Mayuresh, who consumed only maths, physics, and academics, would define himself very differently from the Mayuresh who consumes whatever is trending lately. That earlier version felt perfectly fine, and happy (eudaimonically) doing so.

Although it’s hard not to watch what everyone else is watching, not to see the series everyone’s talking about. It’s especially hard in moments of almost hellish apathy and boredom, not to open that app where the quickest relief is just one tap away. But more than just a quick dopamine hit, that seemingly innocuous action actually puts me in more misery. I’ve tried to remove myself from the digital world as much as I can. The point I’m getting at is: our self-definition is highly skewed by the content we consume. Mass media is the easiest thing to consume, but it’s also the surest way to end up with a mass-produced identity. You might ask: what’s wrong with identifying with the masses? And I’d argue, where does individuality go? Well… maybe it’s not even about individuality. It’s about that eudaimonic happiness that I don’t really feel anymore. And maybe it’s not even about not consuming what everyone else consumes... it’s about what you consume. The real question is: is this information actually helping me move toward my larger life objectives? But then what about reading fiction? I don’t think that’s something I should avoid… Okay, I should probably take a break.

The point is, I like the person in the mirror who solves hard problems more than the one who struggles to do so. And I think the culprit is this self-definition–skewing media.`
