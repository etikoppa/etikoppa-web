import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  RefreshCw,
  Zap,
} from "lucide-react";
import {
  serviceOfferings,
  type ServiceIconKey,
} from "@/config/services";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

function ServiceIcon({ name }: { name: ServiceIconKey }) {
  const iconClass = "h-5 w-5 text-indigo-600 dark:text-indigo-400";
  switch (name) {
    case "zap":
      return <Zap className={iconClass} />;
    case "building":
      return <Building2 className={iconClass} />;
    case "refresh":
    default:
      return <RefreshCw className={iconClass} />;
  }
}

export function ServicesBento() {
  return (
    <section
      id="solutions"
      className="scroll-mt-20 border-t border-slate-200/80 py-20 dark:border-slate-800/80 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Badge variant="indigo">Service Offerings &amp; Engagement Models</Badge>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Production Dynamic UI Agents Built for Your Stack
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Whether you&apos;re launching an in-store QR shopping agent or
            migrating an enterprise mobile app, we ship in weeks—not quarters.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {serviceOfferings.map((offering) => (
            <Card
              key={offering.id}
              interactive
              className={cn(
                "flex flex-col justify-between p-6 sm:p-7",
                offering.highlighted &&
                  "border-indigo-500/50 ring-1 ring-indigo-500/20 dark:border-indigo-500/50"
              )}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10">
                    <ServiceIcon name={offering.icon} />
                  </div>
                  <Badge variant={offering.highlighted ? "indigo" : "default"}>
                    {offering.badge}
                  </Badge>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-slate-950 dark:text-white">
                  {offering.title}
                </h3>
                <p className="mt-1 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  Typical Delivery: {offering.timeline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {offering.description}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  {offering.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
                <div className="flex flex-wrap gap-1.5">
                  {offering.integrations.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <Link
                  href="/#contact"
                  className={cn(
                    buttonVariants({
                      variant: offering.highlighted ? "primary" : "outline",
                      size: "md",
                    }),
                    "mt-4 w-full"
                  )}
                >
                  <span>Scope {offering.title}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
