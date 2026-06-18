"use client"

import { useState, useCallback } from "react"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { CONTENT_TYPE_CONFIG } from "@/lib/content-types"
import {
  Sparkles, Layers, Kanban, GitFork, FolderDown,
  FolderInput, Download, Brain, Zap, Globe, Search, Check, Mail,
  ArrowRight
} from "lucide-react"
import { useModKey } from "@/lib/utils"

interface AboutPanelProps {
  open: boolean
  onClose: () => void
}

function CopyEmailButton() {
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText("mskayyali@me.com").then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }, [])

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest border px-2 py-0.5 rounded-sm transition-all duration-300 cursor-pointer"
      style={{
        color:       copied ? "var(--color-emerald-400, #34d399)" : "color-mix(in oklch, var(--primary) 60%, transparent)",
        borderColor: copied ? "color-mix(in oklch, var(--color-emerald-400, #34d399) 35%, transparent)" : "color-mix(in oklch, var(--primary) 25%, transparent)",
      }}
    >
      <span className="relative flex items-center" style={{ width: "12px", height: "12px" }}>
        <Mail
          className="absolute inset-0 transition-all duration-300"
          style={{ width: "12px", height: "12px", opacity: copied ? 0 : 1, transform: copied ? "scale(0.6)" : "scale(1)" }}
        />
        <Check
          className="absolute inset-0 transition-all duration-300"
          style={{ width: "12px", height: "12px", opacity: copied ? 1 : 0, transform: copied ? "scale(1)" : "scale(0.6)" }}
        />
      </span>
      <span className="transition-all duration-300" style={{ opacity: copied ? 0.7 : 1 }}>
        {copied ? "Copied!" : "Copy email"}
      </span>
    </button>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <h2 className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground/50 border-b border-border pb-2">
        {title}
      </h2>
      {children}
    </div>
  )
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 flex h-6 w-6 items-center justify-center rounded-sm bg-primary/10 border border-primary/20 font-mono text-[10px] font-black text-primary">
        {n}
      </div>
      <div className="space-y-1 pt-0.5">
        <p className="text-sm font-semibold text-foreground">{title}</p>
        <p className="text-sm text-muted-foreground leading-relaxed">{children}</p>
      </div>
    </div>
  )
}

function Shortcut({ keys, label }: { keys: string[]; label: string }) {
  return (
    <div className="flex items-center justify-between py-1.5 border-b border-border/40 last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="flex items-center gap-1">
        {keys.map((k, i) => (
          <kbd key={i} className="px-1.5 py-0.5 rounded-sm bg-secondary border border-border font-mono text-[10px] text-foreground">
            {k}
          </kbd>
        ))}
      </div>
    </div>
  )
}

const CONTENT_TYPE_HIGHLIGHTS = [
  "claim", "question", "idea", "task", "thesis", "quote", "entity", "reference"
] as const

export function AboutPanel({ open, onClose }: AboutPanelProps) {
  const mod = useModKey()
  return (
    <Sheet open={open} onOpenChange={(v) => { if (!v) onClose() }}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-2xl flex flex-col gap-0 p-0 bg-card border-l border-border z-[200] overflow-hidden"
      >
        <SheetTitle className="sr-only">About oesis</SheetTitle>

        {/* Header */}
        <div className="flex-shrink-0 px-8 pt-8 pb-6 border-b border-border">
          <div className="flex items-center gap-3 mb-3">
            <div className="relative h-5 w-5">
              <div className="absolute inset-0 rounded-full border-primary/70" />
              <div className="absolute top-1 left-1 h-1.5 w-1.5 rounded-full bg-primary" />
              <div className="absolute right-1 top-1 h-1 w-1 rounded-full bg-primary/50" />
              <div className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary/30" />
            </div>
            <h1 className="font-mono text-xl font-black text-foreground tracking-tight">oesis</h1>
          </div>
          {/* <p className="text-base text-muted-foreground leading-relaxed max-w-lg">
            A thinking partner for making sense of yourself, not just getting answers.
            For thoughts that don't fit into a chat window.
            Built from the frustration of having thoughts scattered across chats and journals.
          </p> */}
          <ul className="text-base text-muted-foreground max-w-lg">
            <li>A thinking partner for making sense of yourself, not just getting answers.</li>
            <li>Built from the frustration of having thoughts scattered across chats and journals.</li>
          </ul>
          <p className="mt-2 text-xs font-mono text-primary/60 uppercase tracking-widest">
            No chat · No prompts · AI that augments your thinking
          </p>
          {/* <p className="mt-3 text-xs text-muted-foreground/50 flex items-center gap-3 flex-wrap">
            <span>
              A design experiment by{" "}
              <a
                href="http://mskayyali.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground/70 hover:text-foreground underline underline-offset-2 transition-colors"
              >
                Saleh Kayyali
              </a>
            </span>
            <a
              href="https://github.com/mskayyali/oesis"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground/50 hover:text-foreground border border-white/10 hover:border-white/25 px-2 py-0.5 rounded-sm transition-colors"
            >
              Source code ↗
            </a>
            <CopyEmailButton />
          </p>
          <p className="mt-1.5 text-xs text-muted-foreground/35">
            This app uses anonymous analytics (Umami) to track feature interactions — views switched, exports, synthesis events. No note content, no personal data, no cross-site tracking.
          </p> */}
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-8">

          {/* Intro video
          <Section title="Watch the intro">
            <div className="relative w-full rounded-sm overflow-hidden border border-border/50" style={{ paddingBottom: "56.25%" }}>
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube-nocookie.com/embed/nCLY7rHAjWE?rel=0&modestbranding=1&color=white"
                title="oesis introduction"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </Section> */}

          {/* The idea */}
         <Section title="The idea">
          <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
            <p>
              <span className="text-foreground font-medium">
                The predominant interaction with AI is sequential. But how we think is not.
              </span>
            </p>

            <p>
              Whenever we ask AI to help us make sense of our situation, it has to make
              assumptions that are necessary to arrive at an answer. Sometimes those
              assumptions are right, sometimes they are not. If the foundation is wrong,
              the judgment built upon it will also be wrong.
            </p>

            <p>
              One of the ideas behind Oesis is simple: make those assumptions visible.
              Instead of treating AI's answers as something delivered on a platter, I
              want a way to inspect the foundations they stand on. Thoughts are messy
              and interconnected, not linear. Beliefs, emotions, evidence, assumptions,
              and questions all influence each other.
            </p>

            <p>
              Flavell's work on metacognition distinguishes between monitoring and
              regulation. Effective metacognition requires monitoring before regulation.
              A tool that immediately says, "Here is what is wrong with your thinking,"
              skips the opportunity to first understand what is actually being thought.
              Sometimes simply seeing your own thoughts externalized is enough to reveal
              patterns you didn't notice before.
            </p>

            <p>
              Oesis exists to augment self-understanding. The long-term vision is to
              help people and AI arrive at better judgments together, by making
              assumptions explicit and building conclusions upon foundations that can be
              examined and refined.
            </p>

            <p>
              It's designed for researchers, writers, and deep thinkers who want a
              thinking partner, not a chatbot. The goal is to reduce the friction
              between a raw thought and a structured insight.
            </p>
          </div>
        </Section>

           {/* The idea */}
         {/* <Section title="Future Directions">
          <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
            <p>
              <span className="text-foreground font-medium">
                Assumption Clarification
              </span><span className="text-foreground font-medium">
                Socratic Questioning
              </span><span className="text-foreground font-medium">
                Longitudnal Memory
              </span>
            </p>
          </div>
        </Section> */}
        <Section title="Future Directions">
          <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">

            <div>
              <h4 className="text-foreground font-medium">
                Assumption Clarification
              </h4>
              <p className="mt-1">
                Let users correct the wrong assumptions.
              </p>
            </div>

            <div>
              <h4 className="text-foreground font-medium">
                Socratic Questioning
              </h4>
              <p className="mt-1">
                Encourage understanding through targeted questions.
              </p>
            </div>

            <div>
              <h4 className="text-foreground font-medium">
                Longitudinal Memory
              </h4>
              <p className="mt-1">
                Learn from thoughts accumulated across journals.
              </p>
            </div>

          </div>
        </Section>

          {/* Quick start */}
          <Section title="Quick start">
            <div className="space-y-4">
              <Step n={1} title="Add your API key">
                Open the sidebar (☰ top-left) → Settings. The default provider is OpenRouter — create a free account at openrouter.ai and paste your key. You can use <strong className="text-foreground/80">free models</strong> (Nemotron 30B or 120B) with no credits, or add credits to access GPT-4o, Claude Sonnet, Gemini 2.5 Pro, and DeepSeek. OpenAI and Z.ai are also supported as direct providers.
              </Step>
              <Step n={2} title="Capture anything">
                Put your journal entry into the input bar at the bottom and press Enter. 
              </Step>
              <Step n={3} title="Watch it enrich">
                Your note is sent to the AI, which extracts beliefs, emotions, evidence, assumptions, goals, questions, and other concepts into a structured graph
              </Step><Step n={4} title="See Graph">
                Navigate the relationships between ideas, inspect individual nodes, and see how different parts of your thinking connect. Sometimes simply seeing your thoughts externalized reveals patterns you didn't notice before.
              </Step>
            </div>
          </Section>

          {/* Content types */}
          {/* <Section title="Content types">
            <p className="text-sm text-muted-foreground mb-3">
              oesis recognises 14 types of thinking. Each node is classified into one automatically, and given a colour to match.
            </p>
            <div className="grid grid-cols-2 gap-2">
              {CONTENT_TYPE_HIGHLIGHTS.map((type) => {
                const config = CONTENT_TYPE_CONFIG[type]
                const Icon = config.icon
                return (
                  <div key={type} className="flex items-center gap-2.5 px-3 py-2 rounded-sm bg-secondary/50 border border-border/50">
                    <Icon className="h-3.5 w-3.5 flex-shrink-0" style={{ color: config.accentVar }} />
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider" style={{ color: config.accentVar }}>
                        {config.label}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
            <p className="text-xs text-muted-foreground/60 mt-2">
              Also: definition, opinion, reflection, narrative, comparison, general.
            </p>
          </Section> */}

          {/* Views */}
          {/* <Section title="Views">
            <div className="space-y-3">
              <div className="flex gap-3 p-3 rounded-sm bg-secondary/30 border border-border/50">
                <Layers className="h-4 w-4 flex-shrink-0 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground mb-0.5">Tiling <span className="font-mono text-[10px] text-muted-foreground/50 ml-1">{mod}1</span></p>
                  <p className="text-sm text-muted-foreground">Default. Nodes are laid out in a Binary Space Partition grid — each new node splits the available space. Navigate pages horizontally. A minimap in the bottom-right shows your spatial position.</p>
                </div>
              </div>
              <div className="flex gap-3 p-3 rounded-sm bg-secondary/30 border border-border/50">
                <Kanban className="h-4 w-4 flex-shrink-0 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground mb-0.5">Kanban <span className="font-mono text-[10px] text-muted-foreground/50 ml-1">{mod}2</span></p>
                  <p className="text-sm text-muted-foreground">Nodes grouped into columns by content type. Good for reviewing your thinking by category. Tasks always appear first.</p>
                </div>
              </div>
              <div className="flex gap-3 p-3 rounded-sm bg-secondary/30 border border-border/50">
                <GitFork className="h-4 w-4 flex-shrink-0 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground mb-0.5">Graph <span className="font-mono text-[10px] text-muted-foreground/50 ml-1">{mod}3</span></p>
                  <p className="text-sm text-muted-foreground">An interactive force-directed graph of all your nodes. Connections between them become the focus — highly-connected nodes drift toward the centre, isolated ones settle at the periphery. Click any node to open its full detail panel. Hover to dim unrelated nodes.</p>
                </div>
              </div>
            </div>
          </Section> */}

          {/* AI features */}
          {/* <Section title="AI features">
            <div className="space-y-3">
              {[
                { icon: Brain, title: "Auto-classification", desc: "Every node is classified into one of 14 content types based on its meaning, not just its keywords." },
                { icon: Zap, title: "Contextual annotation", desc: "The AI reads your whole canvas and writes a 2–4 sentence annotation for each node that explains it in the context of everything else." },
                { icon: Search, title: "Connection mapping", desc: "Hover the dot indicator on any tile header to dim unrelated nodes and reveal which nodes are semantically connected. In Graph view, the same connections drive the layout — connected nodes pull toward each other." },
                { icon: Globe, title: "Web grounding", desc: "Enable web grounding in settings to have claims, questions, and references verified against live sources. Citations appear inline." },
                { icon: Sparkles, title: "Synthesis", desc: "After ≥3 nodes, oesis quietly generates an emergent thesis — a 15–25 word synthesis of what you're actually thinking about. Solidify it to keep it, or dismiss." },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex gap-3">
                  <Icon className="h-4 w-4 flex-shrink-0 text-primary/70 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-0.5">{title}</p>
                    <p className="text-sm text-muted-foreground">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section> */}

          {/* Export & data */}
          {/* <Section title="Export & your data">
            <div className="space-y-3">
              <div className="flex gap-3">
                <FolderDown className="h-4 w-4 flex-shrink-0 text-primary/70 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground mb-0.5">Export .oesis</p>
                  <p className="text-sm text-muted-foreground">Save your full research space as a <code className="px-1 rounded bg-secondary font-mono text-xs">.oesis</code> file. Import it on any device to pick up where you left off.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Download className="h-4 w-4 flex-shrink-0 text-primary/70 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground mb-0.5">Export Markdown</p>
                  <p className="text-sm text-muted-foreground">Export a richly formatted Markdown document with YAML front matter, a table of contents, grouped sections, confidence tables for claims, and cited sources.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <FolderInput className="h-4 w-4 flex-shrink-0 text-primary/70 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground mb-0.5">Your data, locally</p>
                  <p className="text-sm text-muted-foreground">Everything is stored in your browser's localStorage — no account, no cloud sync. Notes are sent to the AI provider of your choice (OpenRouter, OpenAI, or Z.ai) using your own API key. Nothing is stored server-side.</p>
                </div>
              </div>
            </div>
          </Section> */}

          {/* Keyboard shortcuts */}
          {/* <Section title="Keyboard shortcuts">
            <div className="rounded-sm border border-border overflow-hidden">
              <div className="px-3 divide-y divide-border/40">
                <Shortcut keys={[mod, "K"]} label="Command menu" />
                <Shortcut keys={[mod, "Z"]} label="Undo last action" />
                <Shortcut keys={["Enter"]} label="Submit a new node" />
                <Shortcut keys={["Esc"]} label="Close command menu / deselect" />
              </div>
            </div>
          </Section> */}

          {/* Tips */}
          {/* <Section title="Tips">
            <ul className="space-y-2">
              {[
                "Write in fragments — oesis handles the structure. You don't need to write in full sentences.",
                "Mix types freely. A canvas with claims, questions, and quotes is richer than one with only one type.",
                "Switch to Graph view (via ⌘K → Graph) to understand which nodes are central to your thinking and which are peripheral.",
                "The canvas index (⌘K → Index) groups nodes by category — hovering a title in the index highlights the matching node in any view.",
                "Pin important nodes with the pin icon in Tiling view so they stand out visually.",
                "Tasks added to the canvas become a sub-task list — add sub-tasks by nesting them in the tile.",
                "Use multiple projects (sidebar) to keep separate research threads isolated.",
              ].map((tip, i) => (
                <li key={i} className="flex gap-2.5 text-sm text-muted-foreground">
                  <span className="flex-shrink-0 font-mono text-[10px] text-primary/50 mt-0.5 pt-px">→</span>
                  {tip}
                </li>
              ))}
            </ul>
          </Section> */}

          {/* Footer */}
          <div className="flex items-center gap-2">
            <div className="relative h-5 w-5">
              <div className="absolute inset-0 rounded-full border-primary/70" />
              <div className="absolute top-1 left-1 h-1.5 w-1.5 rounded-full bg-primary" />
              <div className="absolute right-1 top-1 h-1 w-1 rounded-full bg-primary/50" />
              <div className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary/30" />
            </div>

            <span className="font-mono text-xs font-semibold">
              Oesis
            </span>
          </div>

        </div>
      </SheetContent>
    </Sheet>
  )
}
