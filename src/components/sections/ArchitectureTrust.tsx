import {
  ArrowRight,
  Box,
  Cpu,
  FileJson2,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

const pipelineSteps = [
  {
    step: "01",
    title: "Customer Intent",
    subtitle: "Web, QR, WhatsApp, or AR",
    detail:
      "Natural-language query or tap arrives from any zero-install surface.",
    icon: Sparkles,
  },
  {
    step: "02",
    title: "Fast LLM + Tools",
    subtitle: "Gemini Flash / Vercel AI SDK",
    detail:
      "Queries live inventory, POS, CRM, or calendar APIs in <300ms.",
    icon: Cpu,
  },
  {
    step: "03",
    title: "Validated JSON Schema",
    subtitle: "A2UI / Zod Protocol",
    detail:
      "LLM emits strictly typed component descriptors—never raw HTML or unverified code.",
    icon: FileJson2,
  },
  {
    step: "04",
    title: "Brand UI & Spatial AR",
    subtitle: "React / Flutter GenUI / WebXR",
    detail:
      "Renders pixel-perfect, PCI-safe widgets & 3D AR previews natively.",
    icon: Box,
  },
];

const guardrails = [
  {
    title: "Zero Hallucinated UI",
    description:
      "Every generated widget maps 1:1 to your audited React, Flutter GenUI, or WebXR component registry via strict Zod/JSON schemas.",
  },
  {
    title: "PCI-DSS Compliant Payments",
    description:
      "Checkout cards, UPI intents, and tokenized card flows are isolated inside verified payment provider frames.",
  },
  {
    title: "Enterprise Data Privacy",
    description:
      "PII redaction, role-based tool access, and zero model-training guarantees on your catalog or customer data.",
  },
];

export function ArchitectureTrust() {
  return (
    <section
      id="architecture"
      className="scroll-mt-20 border-t border-slate-200/80 bg-slate-50/70 py-20 dark:border-slate-800/80 dark:bg-slate-900/30 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Badge variant="indigo">Technical Architecture &amp; Trust</Badge>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Deterministic, Schema-Safe Generative UI
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Engineered for CTOs and VPs of Engineering: the LLM orchestrates
            structured JSON protocols (A2UI, Vercel AI SDK, Flutter GenUI)
            that safely hydrate your brand-approved component catalog.
          </p>
        </div>

        {/* 4-Step Visual Architecture Flow */}
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {pipelineSteps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Card key={item.step} className="relative p-5">
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-400">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-slate-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                  {item.subtitle}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.detail}
                </p>
                {idx < pipelineSteps.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden lg:block absolute -right-3 top-1/2 z-10 h-5 w-5 -translate-y-1/2 rounded-full bg-white p-0.5 text-indigo-500 shadow dark:bg-slate-900"
                  />
                )}
              </Card>
            );
          })}
        </div>

        {/* Security & Guardrails Strip */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {guardrails.map((g, idx) => (
            <Card key={g.title} className="p-6">
              <div className="flex items-center gap-2.5 text-emerald-600 dark:text-emerald-400">
                {idx === 1 ? (
                  <Lock className="h-4 w-4 shrink-0" />
                ) : (
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                )}
                <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                  {g.title}
                </h3>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {g.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
