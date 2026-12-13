import { Check, X } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

const comparisonRows = [
  {
    metric: "Onboarding Friction",
    traditional: "App Store search, 60MB+ download, OTP & forced account login",
    agent: "Instant zero-install access via Web link, in-store QR, or WhatsApp",
  },
  {
    metric: "Maintenance Cost",
    traditional: "Separate iOS, Android & Web teams ($50k–$150k+/yr)",
    agent: "Single API + Brand-Approved Component Catalog (up to 75% savings)",
  },
  {
    metric: "User Experience",
    traditional: "Rigid, one-size-fits-all menus and 6-step filter trees",
    agent: "Hyper-personalized UI widgets generated per customer intent",
  },
  {
    metric: "Development Timeline",
    traditional: "4–6 months to launch + App Store review bottlenecks",
    agent: "3–5 weeks from kickoff to live omnichannel deployment",
  },
  {
    metric: "AR / VR & Spatial",
    traditional: "Heavy native SDKs bloating app binary size",
    agent: "On-demand WebXR & USDZ spatial previews streamed in browser",
  },
];

export function WhyAppsAreDying() {
  return (
    <section
      id="comparison"
      className="scroll-mt-20 border-t border-slate-200/80 bg-slate-50/70 py-20 dark:border-slate-800/80 dark:bg-slate-900/30 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Badge variant="indigo">The Paradigm Shift</Badge>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Why Traditional Mobile Apps Are Dying
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Customers refuse to download another single-brand app. Dynamic UI
            Agents meet them where they already are—converting intent directly
            into checkout.
          </p>
        </div>

        <Card className="mt-10 overflow-hidden">
          <div className="grid grid-cols-1 border-b border-slate-200/80 bg-slate-100/80 px-6 py-4 text-xs font-semibold uppercase tracking-wider dark:border-slate-800/80 dark:bg-slate-950/70 md:grid-cols-12">
            <div className="text-slate-500 dark:text-slate-400 md:col-span-3">
              Business Metric
            </div>
            <div className="mt-1 text-rose-600 dark:text-rose-400 md:col-span-4 md:mt-0">
              Traditional Mobile Apps
            </div>
            <div className="mt-1 text-emerald-600 dark:text-emerald-400 md:col-span-5 md:mt-0">
              etikoppa Dynamic UI Agents
            </div>
          </div>

          <div className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
            {comparisonRows.map((row) => (
              <div
                key={row.metric}
                className="grid grid-cols-1 items-center gap-4 px-6 py-5 md:grid-cols-12"
              >
                <div className="font-display text-sm font-bold text-slate-950 dark:text-white md:col-span-3">
                  {row.metric}
                </div>
                <div className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400 md:col-span-4">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                  <span>{row.traditional}</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm font-medium text-slate-900 dark:text-slate-100 md:col-span-5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{row.agent}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}
