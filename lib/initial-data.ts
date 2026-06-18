import type { Project } from "@/app/page.tsx"
import { FinalGraph } from "@/types/graph-per-block"

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "p-welcome",
    name: "✨ New Research",
    blocks: [],
    collapsedIds: [],
    ghostNotes: []
  }
]


export const mockGraphData: FinalGraph = {
    "title": "Media consumption and self-definition",
    "summary": "The writer reflects on how consuming popular media distorts their sense of self and erodes a deeper, eudaimonic happiness they once felt while immersed in maths and physics. They wrestle with the tension between social conformity and individuality, ultimately concluding that mass media produces a mass-produced identity at odds with their core values. The entry ends with a resolve to prefer the version of themselves that solves hard problems.",
    "dominantTheme": "identity and media influence",
    "nodes": [
        {
            "id": "emo_1",
            "type": "Emotion",
            "subtype": null,
            "label": "Recovering from a day-long slump",
            "description": "The writer describes having just come out of a downcast, low-energy day and is now beginning to feel slightly more upbeat as they write.",
            "confidence": 0.95,
            "importance": 0.4,
            "temporal": "present",
            "perspective": "self",
            "isImplicit": false,
            "emotionValence": "mixed",
            "emotionIntensity": 0.5,
            "quotes": [
                "just as I've recovered from a slump (downcast the whole day, just starting to feel a bit upbeat)"
            ]
        },
        {
            "id": "bel_1",
            "type": "Belief",
            "subtype": null,
            "label": "Popular media skews self-definition",
            "description": "The writer's central claim: consuming popular media distorts how they answer fundamental identity questions like 'Who am I?' and 'What do I like?'",
            "confidence": 0.95,
            "importance": 1,
            "temporal": "present",
            "perspective": "self",
            "isImplicit": false,
            "emotionValence": null,
            "emotionIntensity": null,
            "quotes": [
                "consuming popular media does skew how I define myself",
                "our self-definition is highly skewed by the content we consume"
            ]
        },
        {
            "id": "ev_1",
            "type": "Evidence",
            "subtype": null,
            "label": "Current interest in relationships and divorce themes",
            "description": "The writer observes that they have recently become more interested in relationships, marriages, and divorces, and questions whether this interest is authentic or merely a product of the content they have been consuming.",
            "confidence": 0.9,
            "importance": 0.6,
            "temporal": "present",
            "perspective": "self",
            "isImplicit": false,
            "emotionValence": null,
            "emotionIntensity": null,
            "quotes": [
                "I'm a bit more interested now in relationships and marriages and divorces… but am I, though? Or is it just that I've been consuming content with that underlying theme?"
            ]
        },
        {
            "id": "bel_2",
            "type": "Belief",
            "subtype": "insight",
            "label": "Earlier self focused on maths and physics was happier",
            "description": "The writer looks back on a period when they thought only about maths and physics as a time of deep, eudaimonic happiness, even though the work was arduous, and contrasts it unfavorably with their current state.",
            "confidence": 0.95,
            "importance": 0.9,
            "temporal": "past",
            "perspective": "self",
            "isImplicit": false,
            "emotionValence": null,
            "emotionIntensity": null,
            "quotes": [
                "I liked the days when I only thought about maths and physics. Those days were excruciatingly arduous, but I felt a certain kind of happiness that I don't seem to feel now that those days are over"
            ]
        },
        {
            "id": "emo_2",
            "type": "Emotion",
            "subtype": null,
            "label": "Eudaimonic happiness from solving hard problems",
            "description": "The writer names a specific form of deep fulfillment — eudaimonia — associated with the arduous but rewarding work of engaging with maths and physics.",
            "confidence": 0.9,
            "importance": 0.85,
            "temporal": "past",
            "perspective": "self",
            "isImplicit": false,
            "emotionValence": "positive",
            "emotionIntensity": 0.8,
            "quotes": [
                "I felt a certain kind of happiness that I don't seem to feel now",
                "The closest word I've found is the Greek word eudaimonia"
            ]
        },
        {
            "id": "bel_3",
            "type": "Belief",
            "subtype": null,
            "label": "Self-definition changes based on consumed content",
            "description": "The writer explicitly contrasts two versions of themselves — Mayuresh who consumed only maths and physics versus Mayuresh who consumes trending content — and argues these would produce very different self-definitions.",
            "confidence": 0.9,
            "importance": 0.8,
            "temporal": "present",
            "perspective": "self",
            "isImplicit": false,
            "emotionValence": null,
            "emotionIntensity": null,
            "quotes": [
                "Mayuresh, who consumed only maths, physics, and academics, would define himself very differently from the Mayuresh who consumes whatever is trending lately"
            ]
        },
        {
            "id": "emo_3",
            "type": "Emotion",
            "subtype": null,
            "label": "Apathy and boredom driving media use",
            "description": "The writer describes moments of intense apathy and boredom that make it extremely difficult to resist opening media apps for quick relief.",
            "confidence": 0.9,
            "importance": 0.7,
            "temporal": "present",
            "perspective": "self",
            "isImplicit": false,
            "emotionValence": "negative",
            "emotionIntensity": 0.75,
            "quotes": [
                "It's especially hard in moments of almost hellish apathy and boredom, not to open that app where the quickest relief is just one tap away"
            ]
        },
        {
            "id": "bel_4",
            "type": "Belief",
            "subtype": null,
            "label": "Media consumption causes more misery than relief",
            "description": "The writer argues that the seemingly harmless act of consuming media for quick dopamine relief actually leads to greater misery in the long run.",
            "confidence": 0.85,
            "importance": 0.75,
            "temporal": "present",
            "perspective": "self",
            "isImplicit": false,
            "emotionValence": null,
            "emotionIntensity": null,
            "quotes": [
                "But more than just a quick dopamine hit, that seemingly innocuous action actually puts me in more misery"
            ]
        },
        {
            "id": "ev_2",
            "type": "Evidence",
            "subtype": null,
            "label": "Attempted withdrawal from the digital world",
            "description": "The writer reports having tried to remove themselves from the digital world as much as possible, indicating an ongoing behavioral effort to address the problem.",
            "confidence": 0.85,
            "importance": 0.5,
            "temporal": "present",
            "perspective": "self",
            "isImplicit": false,
            "emotionValence": null,
            "emotionIntensity": null,
            "quotes": [
                "I've tried to remove myself from the digital world as much as I can"
            ]
        },
        {
            "id": "bel_5",
            "type": "Belief",
            "subtype": null,
            "label": "Mass media produces a mass-produced identity",
            "description": "The writer's pointed conclusion: mass media is the easiest content to consume but also the surest path to losing a distinctive personal identity.",
            "confidence": 0.9,
            "importance": 0.85,
            "temporal": "present",
            "perspective": "self",
            "isImplicit": false,
            "emotionValence": null,
            "emotionIntensity": null,
            "quotes": [
                "Mass media is the easiest thing to consume, but it's also the surest way to end up with a mass-produced identity"
            ]
        },
        {
            "id": "q_1",
            "type": "Question",
            "subtype": null,
            "label": "What is wrong with identifying with the masses?",
            "description": "The writer anticipates a counterargument — that there may be nothing wrong with identifying with the majority — and uses it to sharpen their own position.",
            "confidence": 0.9,
            "importance": 0.5,
            "temporal": "present",
            "perspective": "self",
            "isImplicit": false,
            "emotionValence": null,
            "emotionIntensity": null,
            "quotes": [
                "You might ask: what's wrong with identifying with the masses?"
            ]
        },
        {
            "id": "bel_6",
            "type": "Belief",
            "subtype": "insight",
            "label": "The real issue is eudaimonic happiness, not individuality",
            "description": "The writer reframes their own argument mid-stream: the core concern is not individuality per se but the loss of eudaimonic happiness, and the real criterion for media consumption should be whether it serves larger life objectives.",
            "confidence": 0.85,
            "importance": 0.95,
            "temporal": "present",
            "perspective": "self",
            "isImplicit": false,
            "emotionValence": null,
            "emotionIntensity": null,
            "quotes": [
                "maybe it's not even about individuality. It's about that eudaimonic happiness that I don't really feel anymore",
                "The real question is: is this information actually helping me move toward my larger life objectives?"
            ]
        },
        {
            "id": "q_2",
            "type": "Question",
            "subtype": null,
            "label": "Should fiction be avoided too?",
            "description": "The writer raises a doubt about whether their media critique should extend to fiction, which they feel may be exempt, but leaves the question unresolved.",
            "confidence": 0.85,
            "importance": 0.4,
            "temporal": "present",
            "perspective": "self",
            "isImplicit": false,
            "emotionValence": null,
            "emotionIntensity": null,
            "quotes": [
                "But then what about reading fiction? I don't think that's something I should avoid…"
            ]
        },
        {
            "id": "bel_7",
            "type": "Belief",
            "subtype": null,
            "label": "Prefers self who solves hard problems",
            "description": "The writer concludes by stating a clear self-evaluation: they like the version of themselves in the mirror who solves hard problems more than the one who struggles.",
            "confidence": 0.95,
            "importance": 0.9,
            "temporal": "present",
            "perspective": "self",
            "isImplicit": false,
            "emotionValence": null,
            "emotionIntensity": null,
            "quotes": [
                "I like the person in the mirror who solves hard problems more than the one who struggles to do so"
            ]
        },
        {
            "id": "val_1",
            "type": "Value",
            "subtype": null,
            "label": "Eudaimonic happiness as a core value",
            "description": "The writer consistently treats eudaimonic happiness — deep fulfillment from meaningful, effortful engagement — as a guiding principle for evaluating how they spend their time and attention.",
            "confidence": 0.9,
            "importance": 0.9,
            "temporal": "atemporal",
            "perspective": "self",
            "isImplicit": false,
            "emotionValence": null,
            "emotionIntensity": null,
            "quotes": [
                "I often use the term 'eudaimonic happiness'",
                "It's about that eudaimonic happiness that I don't really feel anymore"
            ]
        },
        {
            "id": "val_2",
            "type": "Value",
            "subtype": null,
            "label": "Authentic self-definition over mass-produced identity",
            "description": "The writer values having a self-definition that arises from genuine interests and effort rather than from passively absorbing whatever is trending.",
            "confidence": 0.85,
            "importance": 0.8,
            "temporal": "atemporal",
            "perspective": "self",
            "isImplicit": false,
            "emotionValence": null,
            "emotionIntensity": null,
            "quotes": [
                "our self-definition is highly skewed by the content we consume",
                "it's also the surest way to end up with a mass-produced identity"
            ]
        },
        {
            "id": "ass_1",
            "type": "Assumption",
            "subtype": null,
            "label": "Content consumed shapes identity rather than reflecting it",
            "description": "An unstated premise underlying the writer's argument: media consumption does not merely reflect pre-existing identity but actively constructs or distorts it. The writer never explicitly states this causal direction but relies on it throughout.",
            "confidence": 0.6,
            "importance": 0.8,
            "temporal": "atemporal",
            "perspective": "self",
            "isImplicit": true,
            "emotionValence": null,
            "emotionIntensity": null,
            "quotes": []
        },
        {
            "id": "ass_2",
            "type": "Assumption",
            "subtype": null,
            "label": "Eudaimonic happiness requires effortful, meaningful work",
            "description": "The writer assumes without stating that eudaimonic happiness is specifically tied to arduous intellectual engagement (like maths and physics) and cannot be achieved through passive consumption of entertainment media.",
            "confidence": 0.55,
            "importance": 0.7,
            "temporal": "atemporal",
            "perspective": "self",
            "isImplicit": true,
            "emotionValence": null,
            "emotionIntensity": null,
            "quotes": []
        },
        {
            "id": "dec_1",
            "type": "Decision",
            "subtype": "plan",
            "label": "Taking a break from the reflection",
            "description": "The writer signals a decision to pause their line of thinking, suggesting they recognize the need to step away from the topic for now.",
            "confidence": 0.8,
            "importance": 0.3,
            "temporal": "present",
            "perspective": "self",
            "isImplicit": false,
            "emotionValence": null,
            "emotionIntensity": null,
            "quotes": [
                "Okay, I should probably take a break"
            ]
        }
    ],
    "edges": [
        {
            "id": "e_1",
            "source": "ev_1",
            "target": "bel_1",
            "type": "supports",
            "confidence": 0.92,
            "strength": 0.85,
            "bidirectional": false,
            "explanation": "The writer's observation that their current interests in relationships and divorce themes may be driven by consumed content directly supports the belief that popular media skews self-definition.",
            "quotes": [
                "Sure, I'm a bit more interested now in relationships and marriages and divorces… but am I, though? Or is it just that I've been consuming content with that underlying theme?"
            ]
        },
        {
            "id": "e_2",
            "source": "bel_3",
            "target": "bel_1",
            "type": "supports",
            "confidence": 0.95,
            "strength": 0.9,
            "bidirectional": false,
            "explanation": "The belief that self-definition changes based on consumed content is a restatement and elaboration of the core belief that popular media skews self-definition.",
            "quotes": [
                "The answer to questions like \"Who am I? What do I like?\" changes based on the kind of content I consume."
            ]
        },
        {
            "id": "e_3",
            "source": "emo_2",
            "target": "bel_2",
            "type": "supports",
            "confidence": 0.9,
            "strength": 0.85,
            "bidirectional": false,
            "explanation": "The feeling of eudaimonic happiness from solving hard problems provides emotional evidence for the belief that the earlier self focused on maths and physics was happier.",
            "quotes": [
                "Those days were excruciatingly arduous, but I felt a certain kind of happiness that I don't seem to feel now that those days are over."
            ]
        },
        {
            "id": "e_4",
            "source": "emo_3",
            "target": "bel_4",
            "type": "causes",
            "confidence": 0.88,
            "strength": 0.8,
            "bidirectional": false,
            "explanation": "Apathy and boredom are presented as causal drivers that lead to media consumption, which in turn causes more misery than relief.",
            "quotes": [
                "It's especially hard in moments of almost hellish apathy and boredom, not to open that app where the quickest relief is just one tap away. But more than just a quick dopamine hit, that seemingly innocuous action actually puts me in more misery."
            ]
        },
        {
            "id": "e_5",
            "source": "bel_4",
            "target": "ev_2",
            "type": "supports",
            "confidence": 0.85,
            "strength": 0.75,
            "bidirectional": false,
            "explanation": "The belief that media consumption causes misery motivates and is evidenced by the writer's attempt to withdraw from the digital world.",
            "quotes": [
                "I've tried to remove myself from the digital world as much as I can."
            ]
        },
        {
            "id": "e_6",
            "source": "bel_5",
            "target": "bel_1",
            "type": "supports",
            "confidence": 0.9,
            "strength": 0.8,
            "bidirectional": false,
            "explanation": "The claim that mass media produces a mass-produced identity is a specific consequence that supports the broader belief that popular media skews self-definition.",
            "quotes": [
                "Mass media is the easiest thing to consume, but it's also the surest way to end up with a mass-produced identity."
            ]
        },
        {
            "id": "e_7",
            "source": "q_1",
            "target": "bel_5",
            "type": "questions",
            "confidence": 0.95,
            "strength": 0.7,
            "bidirectional": false,
            "explanation": "The question 'What is wrong with identifying with the masses?' directly challenges the belief that mass media producing a mass-produced identity is problematic.",
            "quotes": [
                "You might ask: what's wrong with identifying with the masses?"
            ]
        },
        {
            "id": "e_8",
            "source": "bel_6",
            "target": "q_1",
            "type": "supports",
            "confidence": 0.88,
            "strength": 0.8,
            "bidirectional": false,
            "explanation": "The belief that the real issue is eudaimonic happiness rather than individuality serves as the writer's answer to the question about identifying with the masses.",
            "quotes": [
                "And I'd argue, where does individuality go? Well… maybe it's not even about individuality. It's about that eudaimonic happiness that I don't really feel anymore."
            ]
        },
        {
            "id": "e_9",
            "source": "val_1",
            "target": "bel_6",
            "type": "supports",
            "confidence": 0.9,
            "strength": 0.85,
            "bidirectional": false,
            "explanation": "Eudaimonic happiness being a core value underpins the belief that the real issue is eudaimonic happiness rather than individuality.",
            "quotes": [
                "It's about that eudaimonic happiness that I don't really feel anymore."
            ]
        },
        {
            "id": "e_10",
            "source": "q_2",
            "target": "bel_1",
            "type": "questions",
            "confidence": 0.85,
            "strength": 0.65,
            "bidirectional": false,
            "explanation": "The question of whether fiction should be avoided probes the boundaries of the belief that popular media skews self-definition, testing whether it applies to all content.",
            "quotes": [
                "But then what about reading fiction? I don't think that's something I should avoid…"
            ]
        },
        {
            "id": "e_11",
            "source": "bel_7",
            "target": "val_2",
            "type": "supports",
            "confidence": 0.85,
            "strength": 0.8,
            "bidirectional": false,
            "explanation": "Preferring the self who solves hard problems reflects the value placed on authentic self-definition over a mass-produced identity.",
            "quotes": [
                "The point is, I like the person in the mirror who solves hard problems more than the one who struggles to do so."
            ]
        },
        {
            "id": "e_12",
            "source": "bel_7",
            "target": "emo_2",
            "type": "supports",
            "confidence": 0.8,
            "strength": 0.75,
            "bidirectional": false,
            "explanation": "The preference for the self who solves hard problems is grounded in the eudaimonic happiness that such work produces.",
            "quotes": [
                "I like the person in the mirror who solves hard problems more than the one who struggles to do so."
            ]
        },
        {
            "id": "e_13",
            "source": "ass_1",
            "target": "bel_1",
            "type": "supports",
            "confidence": 0.9,
            "strength": 0.9,
            "bidirectional": false,
            "explanation": "The assumption that content shapes identity rather than reflecting it is the underlying mechanism supporting the belief that popular media skews self-definition.",
            "quotes": [
                "our self-definition is highly skewed by the content we consume"
            ]
        },
        {
            "id": "e_14",
            "source": "ass_2",
            "target": "emo_2",
            "type": "supports",
            "confidence": 0.85,
            "strength": 0.8,
            "bidirectional": false,
            "explanation": "The assumption that eudaimonic happiness requires effortful, meaningful work explains why solving hard problems produces that specific kind of happiness.",
            "quotes": [
                "Those days were excruciatingly arduous, but I felt a certain kind of happiness"
            ]
        },
        {
            "id": "e_15",
            "source": "val_1",
            "target": "val_2",
            "type": "tradeoff",
            "confidence": 0.6,
            "strength": 0.5,
            "bidirectional": true,
            "explanation": "The writer frames eudaimonic happiness and authentic self-definition as aligned values that are both threatened by mass media consumption, but the tension arises because media offers quick relief at the cost of both.",
            "quotes": [
                "Mass media is the easiest thing to consume, but it's also the surest way to end up with a mass-produced identity."
            ]
        },
        {
            "id": "e_16",
            "source": "emo_1",
            "target": "dec_1",
            "type": "enables",
            "confidence": 0.7,
            "strength": 0.5,
            "bidirectional": false,
            "explanation": "Recovering from the slump provides the emotional stability needed for the writer to engage in this reflection and eventually decide to take a break.",
            "quotes": [
                "just as I've recovered from a slump (downcast the whole day, just starting to feel a bit upbeat)"
            ]
        },
        {
            "id": "e_17",
            "source": "bel_4",
            "target": "val_2",
            "type": "supports",
            "confidence": 0.8,
            "strength": 0.75,
            "bidirectional": false,
            "explanation": "The belief that media consumption causes more misery than relief supports the value placed on authentic self-definition over a mass-produced identity.",
            "quotes": [
                "that seemingly innocuous action actually puts me in more misery"
            ]
        },
        {
            "id": "e_18",
            "source": "emo_3",
            "target": "ass_1",
            "type": "supports",
            "confidence": 0.75,
            "strength": 0.7,
            "bidirectional": false,
            "explanation": "The experience of apathy driving media use illustrates how consumed content shapes identity rather than reflecting a pre-existing self.",
            "quotes": [
                "It's especially hard in moments of almost hellish apathy and boredom, not to open that app"
            ]
        }
    ],
    "edgesStatus": "ok"
}