import {
  Globe,
  Zap,
  HelpCircle,
  CheckSquare,
  Lightbulb,
  Link,
  Quote,
  BookOpen,
  MessageCircle,
  Sparkles,
  ScrollText,
  Scale,
  FileText,
  type LucideIcon,
} from "lucide-react"


export const EDGE_TYPES = [
  "supports",
  "contradicts",
  "causes",
  "enables",
  "blocks",
  "questions",
  "tradeoff",
] as const;
export type EdgeType = (typeof EDGE_TYPES)[number];

export const EDGE_ID_PATTERN = /^e_[0-9]+$/;

export interface ExtractedEdge {
  id: string;
  source: string;
  target: string;
  type: EdgeType;
  confidence: number;
  strength: number;
  bidirectional: boolean;
  explanation: string;
  quotes: string[];
}

export interface UsageInfo{
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

export const EDGES_STATUS_VALUES = ["ok", "failed"] as const;
export type EdgesStatus = (typeof EDGES_STATUS_VALUES)[number];

export interface EdgeExtractionOutcome {
  edges: ExtractedEdge[];
  edgesStatus: EdgesStatus;
  usage: UsageInfo | null;
}

export interface ExtractedNode {
  id: string;
  type: NodeType;
  subtype: string | null;
  label: string;
  description: string;
  confidence: number;
  importance: number;
  temporal: Temporal;
  perspective: Perspective;
  isImplicit: boolean;
  emotionValence: EmotionValence | null;
  emotionIntensity: number | null;
  quotes: string[];
}

export const NODE_TYPES = [
  "Belief",
  "Evidence",
  "Goal",
  "Value",
  "Emotion",
  "Assumption",
  "Question",
  "Decision",
  "Constraint",
  "Outcome",
] as const;
export type NodeType = (typeof NODE_TYPES)[number];

export const TEMPORAL_VALUES = [
  "past",
  "present",
  "future",
  "hypothetical",
  "atemporal",
] as const;
export type Temporal = (typeof TEMPORAL_VALUES)[number];

export const PERSPECTIVE_VALUES = [
  "self",
  "other",
  "imagined_other",
  "general",
] as const;
export type Perspective = (typeof PERSPECTIVE_VALUES)[number];

export const EMOTION_VALENCE_VALUES = [
  "positive",
  "negative",
  "mixed",
  "neutral",
] as const;
export type EmotionValence = (typeof EMOTION_VALENCE_VALUES)[number];

interface ChatCompletionChoice{
  message?: { content?: string | null };
  finish_reason? : string
}
export interface ChatCompletionResponse {
  choices?: ChatCompletionChoice[];
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  }
}

export interface FinalGraph {
  title: string;
  summary: string;
  dominantTheme: string;
  // centralNodeIds: string[];
  nodes: ExtractedNode[];
  edges: ExtractedEdge[];
  edgesStatus: EdgesStatus;
}




export type ContentType =
  | "entity"
  | "claim"
  | "question"
  | "task"
  | "idea"
  | "reference"
  | "quote"
  | "definition"
  | "opinion"
  | "reflection"
  | "narrative"
  | "comparison"
  | "thesis"
  | "general"

export interface ContentTypeConfig {
  label: string
  icon: LucideIcon
  accentVar: string
  bodyStyle?: "blockquote" | "italic" | "checkbox" | "confidence" | "muted-italic"
}

export const CONTENT_TYPE_CONFIG: Record<ContentType, ContentTypeConfig> = {
  entity: {
    label: "Entity",
    icon: Globe,
    accentVar: "var(--type-entity)",
  },
  claim: {
    label: "Claim",
    icon: Zap,
    accentVar: "var(--type-claim)",
    bodyStyle: "confidence",
  },
  question: {
    label: "Question",
    icon: HelpCircle,
    accentVar: "var(--type-question)",
  },
  task: {
    label: "Task",
    icon: CheckSquare,
    accentVar: "var(--type-task)",
    bodyStyle: "checkbox",
  },
  idea: {
    label: "Idea",
    icon: Lightbulb,
    accentVar: "var(--type-idea)",
  },
  reference: {
    label: "Reference",
    icon: Link,
    accentVar: "var(--type-reference)",
  },
  quote: {
    label: "Quote",
    icon: Quote,
    accentVar: "var(--type-quote)",
    bodyStyle: "blockquote",
  },
  definition: {
    label: "Definition",
    icon: BookOpen,
    accentVar: "var(--type-definition)",
    bodyStyle: "blockquote",
  },
  opinion: {
    label: "Opinion",
    icon: MessageCircle,
    accentVar: "var(--type-opinion)",
    bodyStyle: "italic",
  },
  reflection: {
    label: "Reflection",
    icon: Sparkles,
    accentVar: "var(--type-reflection)",
    bodyStyle: "muted-italic",
  },
  narrative: {
    label: "Narrative",
    icon: ScrollText,
    accentVar: "var(--type-narrative)",
  },
  comparison: {
    label: "Comparison",
    icon: Scale,
    accentVar: "var(--type-comparison)",
  },
  general: {
    label: "Note",
    icon: FileText,
    accentVar: "var(--type-general)",
  },
  thesis: {
    label: "Thesis",
    icon: Sparkles,
    accentVar: "var(--thesis-accent)", // Unique accent for synthesized thesis
  },
}

export const ALL_CONTENT_TYPES = Object.keys(CONTENT_TYPE_CONFIG) as ContentType[]


export const NODE_TYPE_CONFIG: Record<NodeType, ContentTypeConfig> = {
  Belief: {
    label: "Belief",
    icon: Sparkles,
    accentVar: "var(--type-belief)",
  },
  Evidence: {
    label: "Evidence",
    icon: BookOpen,
    accentVar: "var(--type-evidence)",
  },
  Goal: {
    label: "Goal",
    icon: CheckSquare,
    accentVar: "var(--type-goal)",
    bodyStyle: "checkbox",
  },
  Value: {
    label: "Value",
    icon: Scale,
    accentVar: "var(--type-value)",
  },
  Emotion: {
    label: "Emotion",
    icon: MessageCircle,
    accentVar: "var(--type-emotion)",
    bodyStyle: "italic",
  },
  Assumption: {
    label: "Assumption",
    icon: HelpCircle,
    accentVar: "var(--type-assumption)",
  },
  Question: {
    label: "Question",
    icon: HelpCircle,
    accentVar: "var(--type-question)",
  },
  Decision: {
    label: "Decision",
    icon: Zap,
    accentVar: "var(--type-decision)",
    bodyStyle: "confidence",
  },
  Constraint: {
    label: "Constraint",
    icon: Link,
    accentVar: "var(--type-constraint)",
  },
  Outcome: {
    label: "Outcome",
    icon: Lightbulb,
    accentVar: "var(--type-outcome)",
  },
}



// export interface TextBlock {
//   id: string
//   text: string
//   timestamp: number
//   contentType: ContentType
//   graphData?: FinalGraph
//   category?: string
//   isEnriching?: boolean
//   statusText?: string
//   isError?: boolean
//   annotation?: string
//   confidence?: number | null
//   sources?: { url: string; title: string; siteName: string }[]
//   influencedBy?: string[]
//   isUnrelated?: boolean
//   isPinned?: boolean
//   subTasks?: { id: string; text: string; isDone: boolean; timestamp: number }[]
// }