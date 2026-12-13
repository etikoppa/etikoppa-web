"use client";

import * as React from "react";
import { useActionState } from "react";
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Github,
  Loader2,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import {
  submitContactInquiry,
  type ContactActionState,
} from "@/app/actions/contact";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

const INDUSTRIES = [
  "Retail & D2C",
  "Restaurant / Hospitality",
  "Salon / Healthcare Clinic",
  "Enterprise / SaaS",
];

const STACKS = [
  "Shopify / WooCommerce",
  "Custom REST / GraphQL API",
  "Salesforce / Zoho / HubSpot",
  "POS / ERP System",
];

const FEATURES = [
  { id: "carousel-upi", label: "Product Carousels & UPI/Card Cart", weeks: 1 },
  { id: "booking", label: "Booking & Calendar Widgets", weeks: 1 },
  { id: "ar-vr", label: "AR / VR 3D Product Preview", weeks: 1.5 },
  { id: "omnichannel", label: "WhatsApp / QR Omnichannel", weeks: 1 },
];

const initialState: ContactActionState = {
  status: "idle",
  message: "",
};

export function AgentQuoteFlow() {
  const [industry, setIndustry] = React.useState(INDUSTRIES[0]);
  const [stack, setStack] = React.useState(STACKS[0]);
  const [selectedFeatures, setSelectedFeatures] = React.useState<string[]>([
    "carousel-upi",
    "omnichannel",
  ]);
  const [notes, setNotes] = React.useState("");

  const [state, formAction, isPending] = useActionState(
    submitContactInquiry,
    initialState
  );
  const formRef = React.useRef<HTMLFormElement>(null);

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      trackEvent("quote_step_completed", { featureCount: next.length });
      return next;
    });
  };

  // Dynamic estimate calculation
  const isEnterprise =
    industry === "Enterprise / SaaS" ||
    stack === "Salesforce / Zoho / HubSpot" ||
    selectedFeatures.length >= 3;

  const estimatedTier = isEnterprise
    ? "Custom Enterprise Agent"
    : "Starter Agent";

  const minWeeks = isEnterprise ? 4 : 2;
  const maxWeeks = isEnterprise ? 6 : 4;

  const featureLabels = FEATURES.filter((f) =>
    selectedFeatures.includes(f.id)
  ).map((f) => f.label);

  const compiledMessage = [
    `Industry: ${industry}`,
    `Existing Tech Stack: ${stack}`,
    `Selected Capabilities: ${featureLabels.join(", ") || "Standard Dynamic UI"}`,
    `Recommended Tier: ${estimatedTier} (${minWeeks}–${maxWeeks} Weeks)`,
    notes.trim() ? `Additional Notes: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  React.useEffect(() => {
    if (state.status === "success") {
      trackEvent("quote_submitted", { tier: estimatedTier, industry });
      formRef.current?.reset();
      setNotes("");
    }
  }, [estimatedTier, industry, state.status]);

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-slate-200/80 bg-slate-50/70 py-20 dark:border-slate-800/80 dark:bg-slate-900/30 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Scoping Summary & Direct Metadata */}
          <div className="lg:col-span-5">
            <Badge variant="indigo">Agent-Driven Scoping</Badge>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Get Your Dynamic UI Agent Estimate
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Configure your industry, stack, and capabilities on the right—our
              scoping widget generates a live delivery timeline before you even
              hit send.
            </p>

            {/* Live Generated Estimate Card */}
            <Card className="mt-6 border-indigo-500/30 bg-gradient-to-br from-indigo-50/90 via-white to-white p-5 dark:border-indigo-500/30 dark:from-indigo-950/40 dark:via-slate-900/80 dark:to-slate-900/60">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Live Agent Estimate</span>
                </span>
                <Badge variant="live">
                  {minWeeks}–{maxWeeks} Weeks
                </Badge>
              </div>
              <p className="mt-3 font-display text-xl font-bold text-slate-950 dark:text-white">
                {estimatedTier}
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                Tailored for <strong>{industry}</strong> on{" "}
                <strong>{stack}</strong>
              </p>
              <div className="mt-4 border-t border-slate-200/80 pt-3 dark:border-slate-800/80">
                <a
                  href={siteConfig.calBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "w-full"
                  )}
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Or Book a 15-Min Strategy Call</span>
                </a>
              </div>
            </Card>

            {/* Direct Metadata */}
            <div className="mt-6 space-y-2.5 text-xs">
              <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white/80 px-4 py-3 dark:border-slate-800/80 dark:bg-slate-900/70">
                <MapPin className="h-4 w-4 text-indigo-500" />
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {siteConfig.hq}
                </span>
              </div>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white/80 px-4 py-3 transition-colors hover:border-indigo-500/40 dark:border-slate-800/80 dark:bg-slate-900/70"
              >
                <Mail className="h-4 w-4 text-indigo-500" />
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {siteConfig.email}
                </span>
              </a>
              <a
                href={siteConfig.githubOrg}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white/80 px-4 py-3 transition-colors hover:border-indigo-500/40 dark:border-slate-800/80 dark:bg-slate-900/70"
              >
                <Github className="h-4 w-4 text-indigo-500" />
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  github.com/etikoppa
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Scoping Agent Form */}
          <Card className="p-6 sm:p-8 lg:col-span-7">
            <form ref={formRef} action={formAction} className="space-y-6" noValidate>
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <input type="hidden" name="interest" value={`${estimatedTier} (${industry})`} />
              <input type="hidden" name="message" value={compiledMessage} />

              {/* Step 1: Industry */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  1. Select Your Industry
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {INDUSTRIES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setIndustry(item);
                        trackEvent("quote_step_completed", { industry: item });
                      }}
                      className={cn(
                        "rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all",
                        industry === item
                          ? "border-indigo-500 bg-indigo-600 text-white shadow-sm"
                          : "border-slate-200 bg-white text-slate-700 hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                      )}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Tech Stack */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  2. Existing Tech Stack / API
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {STACKS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setStack(item);
                        trackEvent("quote_step_completed", { stack: item });
                      }}
                      className={cn(
                        "rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all",
                        stack === item
                          ? "border-indigo-500 bg-indigo-500/15 text-indigo-700 dark:text-indigo-300"
                          : "border-slate-200 bg-white text-slate-700 hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                      )}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Capabilities */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  3. Dynamic UI &amp; Spatial Capabilities
                </p>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {FEATURES.map((feat) => {
                    const active = selectedFeatures.includes(feat.id);
                    return (
                      <button
                        key={feat.id}
                        type="button"
                        onClick={() => toggleFeature(feat.id)}
                        className={cn(
                          "flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition-colors",
                          active
                            ? "border-indigo-500 bg-indigo-50/70 text-slate-900 dark:bg-indigo-950/30 dark:text-white"
                            : "border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
                        )}
                      >
                        <span
                          className={cn(
                            "flex h-4 w-4 shrink-0 items-center justify-center rounded border",
                            active
                              ? "border-indigo-600 bg-indigo-600 text-white"
                              : "border-slate-300 dark:border-slate-700"
                          )}
                        >
                          {active && <Check className="h-3 w-3" />}
                        </span>
                        <span>{feat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Contact Details */}
              <div className="grid gap-4 border-t border-slate-200/80 pt-5 dark:border-slate-800/80 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                  >
                    Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="quote-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Priya Sharma"
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-950 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                  {state.fieldErrors?.name && (
                    <p className="mt-1 text-xs text-rose-500">{state.fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                  >
                    Work Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="quote-email"
                    name="email"
                    type="email"
                    required
                    placeholder="priya@brand.com"
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-950 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                  {state.fieldErrors?.email && (
                    <p className="mt-1 text-xs text-rose-500">{state.fieldErrors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-company"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                  >
                    Company <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="quote-company"
                    name="company"
                    type="text"
                    required
                    placeholder="Acme Retail"
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-950 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                  {state.fieldErrors?.company && (
                    <p className="mt-1 text-xs text-rose-500">{state.fieldErrors.company}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                  >
                    Phone / WhatsApp (Optional)
                  </label>
                  <input
                    id="quote-phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 98xxx xxxxx"
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-950 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-notes"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                >
                  Additional Notes (Optional)
                </label>
                <textarea
                  id="quote-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any specific POS, ERP, or target launch date?"
                  className="mt-1.5 block w-full resize-y rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-950 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              {state.status === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                  <p>{state.message}</p>
                </div>
              )}

              {state.status === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-800 dark:text-rose-300"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                  <p>{state.message}</p>
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                disabled={isPending}
                className="w-full"
              >
                {isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Scoped Estimate...</span>
                  </>
                ) : (
                  <>
                    <span>Send Scoped Estimate &amp; Book Call</span>
                    <Send className="h-4 w-4" />
                  </>
                )}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
