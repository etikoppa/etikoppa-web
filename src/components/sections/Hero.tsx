import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  QrCode,
  Sparkles,
  MessageSquare,
  Box,
  Globe,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";

const deploymentSurfaces = [
  {
    icon: Globe,
    label: "Instant Web Links",
    detail: "Zero App Store friction",
  },
  {
    icon: QrCode,
    label: "In-Store QR Codes",
    detail: "Scan & shop in <2s",
  },
  {
    icon: MessageSquare,
    label: "WhatsApp & Chat",
    detail: "Rich interactive widgets",
  },
  {
    icon: Box,
    label: "AR / VR Spatial",
    detail: "Live 3D product preview",
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80">
      {/* Minimal Grid & Radial Glow Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern bg-grid-48 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/20"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-22 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2">
            <Badge variant="indigo" className="px-3.5 py-1 text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Generative UI Studio • {siteConfig.hq}</span>
            </Badge>
            <Badge variant="live" className="px-3 py-1 text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>A2UI • Vercel AI SDK • WebXR Ready</span>
            </Badge>
          </div>

          <h1 className="mt-7 font-display text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-6xl sm:leading-[1.06]">
            Mobile Apps Are Obsolete.{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-sky-400">
              Build Dynamic AI Agents Instead.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            Stop spending \$50k+ on native iOS &amp; Android apps that customers
            uninstall.{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              {siteConfig.name}
            </strong>{" "}
            builds intent-driven AI agents that generate interactive product
            carousels, size selectors, booking calendars, AR/VR previews, and
            instant UPI/card checkouts on the fly.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/#contact"
              className={buttonVariants({ variant: "primary", size: "lg" })}
            >
              <span>Get an Agent Estimate</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/#demo"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              <span>Try the Live Demo</span>
            </Link>
            <a
              href={siteConfig.calBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "ghost", size: "lg" })}
            >
              <Calendar className="h-4 w-4" />
              <span>Book a Strategy Call</span>
            </a>
          </div>
        </div>

        {/* Minimal Omnichannel Surface Strip */}
        <div className="mx-auto mt-14 max-w-5xl">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {deploymentSurfaces.map((surface) => {
              const Icon = surface.icon;
              return (
                <div
                  key={surface.label}
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white/80 p-4 backdrop-blur-sm dark:border-slate-800/80 dark:bg-slate-900/60"
                >
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {surface.label}
                    </p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {surface.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
