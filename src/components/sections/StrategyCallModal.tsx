"use client";

import * as React from "react";
import { useActionState } from "react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  X,
} from "lucide-react";
import {
  submitContactInquiry,
  type ContactActionState,
} from "@/app/actions/contact";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const DAYS = ["Mon, Dec 14", "Tue, Dec 15", "Wed, Dec 16", "Thu, Dec 17"];
const SLOTS = ["11:00 AM IST", "2:30 PM IST", "5:00 PM IST", "7:30 PM IST"];

const initialState: ContactActionState = {
  status: "idle",
  message: "",
};

interface StrategyCallTriggerProps {
  label?: string;
  variant?: "ghost" | "outline" | "primary";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function StrategyCallTrigger({
  label = "Book a Strategy Call",
  variant = "ghost",
  size = "lg",
  className,
}: StrategyCallTriggerProps) {
  const [open, setOpen] = React.useState(false);
  const [selectedDay, setSelectedDay] = React.useState(DAYS[0]);
  const [selectedSlot, setSelectedSlot] = React.useState(SLOTS[1]);

  const [state, formAction, isPending] = useActionState(
    submitContactInquiry,
    initialState
  );

  // If the user configured a real external Cal.com / Calendly URL via env, link directly to it
  const externalBookingUrl = process.env.NEXT_PUBLIC_CAL_BOOKING_URL;
  if (externalBookingUrl) {
    return (
      <a
        href={externalBookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(buttonVariants({ variant, size }), className)}
      >
        <Calendar className="h-4 w-4" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(buttonVariants({ variant, size }), className)}
      >
        <Calendar className="h-4 w-4" />
        <span>{label}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="strategy-call-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge variant="indigo">15-Min Discovery Call</Badge>
                <h3
                  id="strategy-call-title"
                  className="mt-2 font-display text-xl font-bold text-slate-950 dark:text-white"
                >
                  Schedule Your Dynamic UI Strategy Call
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Pick a preferred slot—we&apos;ll send a Google Meet / calendar
                  invite from {siteConfig.email}.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form action={formAction} className="mt-5 space-y-4">
              <div className="hidden" aria-hidden="true">
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              <input
                type="hidden"
                name="interest"
                value={`Strategy Call (${selectedDay} at ${selectedSlot})`}
              />
              <input
                type="hidden"
                name="message"
                value={`Requested 15-minute Dynamic UI Strategy Call for ${selectedDay} at ${selectedSlot}.`}
              />

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  1. Preferred Day
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {DAYS.map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setSelectedDay(day)}
                      className={cn(
                        "rounded-xl border py-2 text-xs font-semibold transition-colors",
                        selectedDay === day
                          ? "border-indigo-500 bg-indigo-600 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                      )}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  <Clock className="h-3.5 w-3.5 text-indigo-500" />
                  <span>2. Preferred Time</span>
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={cn(
                        "rounded-xl border py-2 text-xs font-semibold transition-colors",
                        selectedSlot === slot
                          ? "border-indigo-500 bg-indigo-500/15 text-indigo-700 dark:text-indigo-300"
                          : "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                      )}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="call-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Name *
                  </label>
                  <input
                    id="call-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Priya Sharma"
                    className="mt-1 block w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="call-company"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Company *
                  </label>
                  <input
                    id="call-company"
                    name="company"
                    type="text"
                    required
                    placeholder="Acme Retail"
                    className="mt-1 block w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="call-email"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Work Email (for calendar invite) *
                </label>
                <input
                  id="call-email"
                  name="email"
                  type="email"
                  required
                  placeholder="priya@company.com"
                  className="mt-1 block w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              {state.status === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Slot requested for {selectedDay} at {selectedSlot}. We&apos;ll
                    send your invite shortly!
                  </span>
                </div>
              )}

              {state.status === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs font-medium text-rose-700 dark:text-rose-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{state.message}</span>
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
                    <span>Confirming Slot...</span>
                  </>
                ) : (
                  <>
                    <Calendar className="h-4 w-4" />
                    <span>
                      Confirm {selectedDay} • {selectedSlot}
                    </span>
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
