"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Calculator, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

export function RoiCalculator() {
  const [currency, setCurrency] = React.useState<"USD" | "INR">("USD");
  const [appBuildCost, setAppBuildCost] = React.useState(60000);
  const [annualMaint, setAnnualMaint] = React.useState(36000);
  const [mau, setMau] = React.useState(25000);

  const handleCurrencySwitch = (next: "USD" | "INR") => {
    if (next === currency) return;
    setCurrency(next);
    if (next === "INR") {
      setAppBuildCost(4500000);
      setAnnualMaint(2400000);
    } else {
      setAppBuildCost(60000);
      setAnnualMaint(36000);
    }
    trackEvent("roi_calculator_updated", { currency: next });
  };

  // Conservative model: ~65% build savings, ~70% maintenance savings, +28% conversion uplift from zero-install
  const buildSavings = Math.round(appBuildCost * 0.65);
  const maintSavings = Math.round(annualMaint * 0.7);
  const totalYearOneSavings = buildSavings + maintSavings;
  const recoveredUsers = Math.round(mau * 0.35);

  const formatMoney = (amount: number) => {
    if (currency === "INR") {
      if (amount >= 100000) {
        return `₹${(amount / 100000).toFixed(1)}L`;
      }
      return `₹${amount.toLocaleString("en-IN")}`;
    }
    return `$${amount.toLocaleString("en-US")}`;
  };

  const buildMin = currency === "INR" ? 1000000 : 15000;
  const buildMax = currency === "INR" ? 12000000 : 150000;
  const buildStep = currency === "INR" ? 250000 : 5000;

  const maintMin = currency === "INR" ? 500000 : 10000;
  const maintMax = currency === "INR" ? 6000000 : 80000;
  const maintStep = currency === "INR" ? 100000 : 2000;

  return (
    <section
      id="roi"
      className="scroll-mt-20 border-t border-slate-200/80 py-20 dark:border-slate-800/80 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <Badge variant="indigo">ROI &amp; Cost Savings Calculator</Badge>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Calculate Your App-to-Agent Savings
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              See how much engineering budget and lost App Store traffic you
              recover by replacing native iOS/Android builds with a Dynamic UI
              Agent.
            </p>
          </div>

          <div className="flex rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-slate-800 dark:bg-slate-900/80">
            {(["USD", "INR"] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => handleCurrencySwitch(c)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-semibold transition-all",
                  currency === c
                    ? "bg-white text-indigo-600 shadow-sm dark:bg-indigo-600 dark:text-white"
                    : "text-slate-600 dark:text-slate-400"
                )}
              >
                {c === "USD" ? "USD ($)" : "INR (₹)"}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Sliders */}
          <Card className="space-y-6 p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between text-sm">
                <label
                  htmlFor="roi-build"
                  className="font-semibold text-slate-800 dark:text-slate-200"
                >
                  Estimated Native App Build Cost
                </label>
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  {formatMoney(appBuildCost)}
                </span>
              </div>
              <input
                id="roi-build"
                type="range"
                min={buildMin}
                max={buildMax}
                step={buildStep}
                value={appBuildCost}
                onChange={(e) => {
                  setAppBuildCost(Number(e.target.value));
                  trackEvent("roi_calculator_updated", { field: "build_cost" });
                }}
                className="mt-3 w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-sm">
                <label
                  htmlFor="roi-maint"
                  className="font-semibold text-slate-800 dark:text-slate-200"
                >
                  Annual App Maintenance Budget
                </label>
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  {formatMoney(annualMaint)}/yr
                </span>
              </div>
              <input
                id="roi-maint"
                type="range"
                min={maintMin}
                max={maintMax}
                step={maintStep}
                value={annualMaint}
                onChange={(e) => {
                  setAnnualMaint(Number(e.target.value));
                  trackEvent("roi_calculator_updated", { field: "maint_cost" });
                }}
                className="mt-3 w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-sm">
                <label
                  htmlFor="roi-mau"
                  className="font-semibold text-slate-800 dark:text-slate-200"
                >
                  Monthly Active Visitors / Shoppers
                </label>
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  {mau.toLocaleString("en-US")}/mo
                </span>
              </div>
              <input
                id="roi-mau"
                type="range"
                min={5000}
                max={200000}
                step={5000}
                value={mau}
                onChange={(e) => {
                  setMau(Number(e.target.value));
                  trackEvent("roi_calculator_updated", { field: "mau" });
                }}
                className="mt-3 w-full accent-indigo-600"
              />
            </div>
          </Card>

          {/* Outputs */}
          <Card className="flex flex-col justify-between border-indigo-500/30 bg-gradient-to-br from-indigo-50/80 via-white to-white p-6 dark:border-indigo-500/30 dark:from-indigo-950/40 dark:via-slate-900/70 dark:to-slate-900/60 sm:p-8 lg:col-span-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                <Calculator className="h-4 w-4" />
                <span>Projected Year-1 Impact</span>
              </div>

              <p className="mt-4 font-display text-4xl font-extrabold text-slate-950 dark:text-white sm:text-5xl">
                {formatMoney(totalYearOneSavings)}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Estimated Year-1 build &amp; maintenance savings
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-200/80 pt-6 dark:border-slate-800/80">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Time-to-Market Saved
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-slate-950 dark:text-white">
                    4+ Months Faster
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Recovered Drop-Offs
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 font-display text-xl font-bold text-emerald-600 dark:text-emerald-400">
                    <TrendingUp className="h-4 w-4" />
                    <span>+{recoveredUsers.toLocaleString("en-US")}/mo</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <Link
                href="/#contact"
                className={cn(
                  buttonVariants({ variant: "primary", size: "lg" }),
                  "w-full"
                )}
              >
                <span>Lock In Your Custom Estimate</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
