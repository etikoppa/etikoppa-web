export type AnalyticsEventName =
  | "demo_preset_selected"
  | "demo_prompt_submitted"
  | "demo_widget_interacted"
  | "roi_calculator_updated"
  | "quote_step_completed"
  | "quote_submitted";

export function trackEvent(
  name: AnalyticsEventName,
  properties?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;

  try {
    // Dispatch custom DOM event for any attached analytics listener
    window.dispatchEvent(
      new CustomEvent("etikoppa:analytics", {
        detail: { name, properties, timestamp: Date.now() },
      })
    );

    // Forward to Google Analytics / gtag if present
    const win = window as unknown as {
      gtag?: (...args: unknown[]) => void;
      va?: { track?: (eventName: string, data?: Record<string, unknown>) => void };
    };
    if (typeof win.gtag === "function") {
      win.gtag("event", name, properties ?? {});
    }
    if (win.va && typeof win.va.track === "function") {
      win.va.track(name, properties);
    }
  } catch {
    // Never let analytics interrupt user interactions
  }
}
