"use client";

import * as React from "react";
import {
  Box,
  Calendar,
  Check,
  CheckCircle2,
  Code2,
  CreditCard,
  QrCode,
  RotateCw,
  Send,
  ShoppingBag,
  Sparkles,
  Store,
  Utensils,
  Scissors,
  Eye,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

type PresetId = "retail" | "restaurant" | "salon" | "ar-showroom";

interface PresetConfig {
  id: PresetId;
  label: string;
  surface: string;
  prompt: string;
  suggestions: string[];
  latencyMs: number;
  schemaName: string;
}

const PRESETS: PresetConfig[] = [
  {
    id: "retail",
    label: "Retail Store",
    surface: "In-Store QR Scan",
    prompt: "Find running shoes under ₹8,000 in size 9",
    suggestions: [
      "Find running shoes under ₹8,000 in size 9",
      "Show me trail runners with AR preview",
    ],
    latencyMs: 260,
    schemaName: "a2ui.retail.product_carousel_checkout",
  },
  {
    id: "restaurant",
    label: "Restaurant / Cafe",
    surface: "Table QR / WhatsApp",
    prompt: "Book a table for 4 tonight and pre-order starters",
    suggestions: [
      "Book a table for 4 tonight and pre-order starters",
      "Reserve patio seating at 8:30 PM for 4",
    ],
    latencyMs: 240,
    schemaName: "a2ui.hospitality.booking_preorder",
  },
  {
    id: "salon",
    label: "Salon / Clinic",
    surface: "SMS / Web Link",
    prompt: "Reschedule my appointment to Friday",
    suggestions: [
      "Reschedule my appointment to Friday",
      "Show afternoon slots with Dr. Rao",
    ],
    latencyMs: 210,
    schemaName: "a2ui.appointments.reschedule_grid",
  },
  {
    id: "ar-showroom",
    label: "AR / VR Showroom",
    surface: "Spatial WebXR",
    prompt: "Preview minimalist lounge chair in AR and check delivery",
    suggestions: [
      "Preview minimalist lounge chair in AR and check delivery",
      "Switch finish to Walnut & Oak in 3D",
    ],
    latencyMs: 290,
    schemaName: "a2ui.spatial.ar_product_viewer",
  },
];

const SHOE_PRODUCTS = [
  {
    id: "aero-stride",
    name: "AeroStride Pro",
    price: 6499,
    tag: "Best Seller",
    colors: [
      { name: "Indigo", hex: "#4f46e5" },
      { name: "Obsidian", hex: "#0f172a" },
      { name: "Volt", hex: "#10b981" },
    ],
  },
  {
    id: "tempo-knit",
    name: "Tempo Knit v2",
    price: 7299,
    tag: "Ultra-Light",
    colors: [
      { name: "Slate", hex: "#475569" },
      { name: "Crimson", hex: "#e11d48" },
      { name: "Indigo", hex: "#6366f1" },
    ],
  },
];

const STARTERS = [
  { id: "truffle-fries", name: "Truffle Herb Fries", price: 340 },
  { id: "paneer-tikka", name: "Smoked Tandoori Bites", price: 420 },
  { id: "crispy-lotus", name: "Crispy Lotus Stem", price: 380 },
];

function detectPresetFromQuery(query: string, fallback: PresetId): PresetId {
  const q = query.toLowerCase();
  if (q.includes("shoe") || q.includes("upi") || q.includes("size") || q.includes("buy")) {
    return "retail";
  }
  if (q.includes("table") || q.includes("book") || q.includes("starter") || q.includes("dinner")) {
    return "restaurant";
  }
  if (q.includes("reschedule") || q.includes("friday") || q.includes("salon") || q.includes("clinic") || q.includes("slot")) {
    return "salon";
  }
  if (q.includes("ar") || q.includes("vr") || q.includes("3d") || q.includes("chair") || q.includes("spatial")) {
    return "ar-showroom";
  }
  return fallback;
}

export function DynamicAgentSandbox() {
  const [activePreset, setActivePreset] = React.useState<PresetId>("retail");
  const [query, setQuery] = React.useState<string>(PRESETS[0].prompt);
  const [isStreaming, setIsStreaming] = React.useState(false);
  const [viewMode, setViewMode] = React.useState<"ui" | "schema">("ui");

  // Interactive widget states
  const [selectedShoe, setSelectedShoe] = React.useState("aero-stride");
  const [selectedColor, setSelectedColor] = React.useState("Indigo");
  const [selectedSize, setSelectedSize] = React.useState("UK 9");
  const [arMode, setArMode] = React.useState(false);
  const [checkoutDone, setCheckoutDone] = React.useState(false);

  const [guests, setGuests] = React.useState(4);
  const [diningTime, setDiningTime] = React.useState("8:00 PM");
  const [selectedStarters, setSelectedStarters] = React.useState<string[]>(["truffle-fries"]);
  const [tableBooked, setTableBooked] = React.useState(false);

  const [selectedDay, setSelectedDay] = React.useState("Fri, Dec 18");
  const [selectedSlot, setSelectedSlot] = React.useState("4:30 PM");
  const [apptConfirmed, setApptConfirmed] = React.useState(false);

  const [chairAngle, setChairAngle] = React.useState(24);
  const [chairFinish, setChairFinish] = React.useState("Walnut");
  const [arLaunched, setArLaunched] = React.useState(false);

  const currentPreset = PRESETS.find((p) => p.id === activePreset) ?? PRESETS[0];

  const triggerStream = React.useCallback((nextPreset: PresetId, nextQuery: string) => {
    setActivePreset(nextPreset);
    setQuery(nextQuery);
    setIsStreaming(true);
    setCheckoutDone(false);
    setTableBooked(false);
    setApptConfirmed(false);
    setArLaunched(false);

    window.setTimeout(() => {
      setIsStreaming(false);
    }, 280);
  }, []);

  const handlePresetClick = (preset: PresetConfig) => {
    trackEvent("demo_preset_selected", { preset: preset.id });
    triggerStream(preset.id, preset.prompt);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    const matched = detectPresetFromQuery(trimmed, activePreset);
    trackEvent("demo_prompt_submitted", { preset: matched, queryLength: trimmed.length });
    triggerStream(matched, trimmed);
  };

  const activeJsonSchema = React.useMemo(() => {
    return JSON.stringify(
      {
        protocol: "A2UI/1.0",
        surface: currentPreset.surface,
        intent: query,
        schema: currentPreset.schemaName,
        renderTimeMs: currentPreset.latencyMs,
        components:
          activePreset === "retail"
            ? [
                { type: "ProductCarousel", count: 2, maxPriceINR: 8000, size: selectedSize },
                { type: "VariantSelector", color: selectedColor, arPreview: arMode },
                { type: "PaymentWidget", methods: ["UPI", "Card"], pciCompliant: true },
              ]
            : activePreset === "restaurant"
            ? [
                { type: "ReservationPicker", guests, time: diningTime },
                { type: "MenuChecklist", selectedItems: selectedStarters },
                { type: "BookingConfirmAction" },
              ]
            : activePreset === "salon"
            ? [
                { type: "CalendarSlotGrid", day: selectedDay, slot: selectedSlot },
                { type: "AppointmentConfirmCard", instantSync: true },
              ]
            : [
                { type: "SpatialWebXRViewer", format: "glTF/USDZ", rotationDeg: chairAngle },
                { type: "MaterialSwatch", finish: chairFinish },
                { type: "ExpressDeliveryQuote", eta: "48 hrs" },
              ],
      },
      null,
      2
    );
  }, [
    activePreset,
    arMode,
    chairAngle,
    chairFinish,
    currentPreset.latencyMs,
    currentPreset.schemaName,
    currentPreset.surface,
    diningTime,
    guests,
    query,
    selectedColor,
    selectedDay,
    selectedSize,
    selectedSlot,
    selectedStarters,
  ]);

  return (
    <section
      id="demo"
      className="scroll-mt-20 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Badge variant="indigo">Interactive Live Sandbox</Badge>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Experience Generative UI in Real Time
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              Switch industries or type a customer intent below. Watch our agent
              assemble interactive, schema-validated UI widgets in under 300ms—no
              app download required.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-slate-800 dark:bg-slate-900/80">
            <button
              type="button"
              onClick={() => setViewMode("ui")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all",
                viewMode === "ui"
                  ? "bg-white text-indigo-600 shadow-sm dark:bg-indigo-600 dark:text-white"
                  : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
              )}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Rendered UI</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode("schema");
                trackEvent("demo_widget_interacted", { widget: "json_schema_tab" });
              }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all",
                viewMode === "schema"
                  ? "bg-white text-indigo-600 shadow-sm dark:bg-indigo-600 dark:text-white"
                  : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
              )}
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>A2UI JSON Schema</span>
            </button>
          </div>
        </div>

        {/* Industry Preset Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {PRESETS.map((preset) => {
            const active = preset.id === activePreset;
            const Icon =
              preset.id === "retail"
                ? Store
                : preset.id === "restaurant"
                ? Utensils
                : preset.id === "salon"
                ? Scissors
                : Box;

            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handlePresetClick(preset)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all",
                  active
                    ? "border-indigo-500 bg-indigo-600 text-white shadow-sm shadow-indigo-500/25"
                    : "border-slate-200 bg-white text-slate-700 hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-indigo-500/50"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{preset.label}</span>
                <span
                  className={cn(
                    "hidden rounded-md px-1.5 py-0.5 text-[10px] sm:inline-block",
                    active
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                  )}
                >
                  {preset.surface}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Sandbox Frame */}
        <Card className="mt-6 overflow-hidden border-slate-200/90 shadow-xl shadow-slate-900/5 dark:border-slate-800/90 dark:shadow-black/40">
          {/* Prompt Input Header */}
          <div className="border-b border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800/80 dark:bg-slate-950/60 sm:p-5">
            <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Sparkles className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-indigo-500" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Customer intent query"
                  placeholder="Ask the agent anything (e.g. Find running shoes under ₹8,000 in size 9)..."
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-950 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <Button type="submit" size="md" className="shrink-0">
                <span>Generate UI</span>
                <Send className="h-3.5 w-3.5" />
              </Button>
            </form>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-slate-500 dark:text-slate-400">Try:</span>
                {currentPreset.suggestions.map((sug) => (
                  <button
                    key={sug}
                    type="button"
                    onClick={() => triggerStream(activePreset, sug)}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-indigo-400"
                  >
                    &ldquo;{sug}&rdquo;
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span>Streamed in {currentPreset.latencyMs}ms</span>
              </div>
            </div>
          </div>

          {/* Sandbox Output Body */}
          <div className="p-5 sm:p-8">
            {isStreaming ? (
              <div className="flex min-h-[280px] flex-col items-center justify-center gap-3 text-center">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  Validating {currentPreset.schemaName} &amp; assembling widgets...
                </p>
              </div>
            ) : viewMode === "schema" ? (
              <div className="rounded-xl border border-slate-200 bg-slate-950 p-4 text-xs text-indigo-200 dark:border-slate-800">
                <div className="mb-2 flex items-center justify-between border-b border-slate-800 pb-2 font-mono text-[11px] text-slate-400">
                  <span>Validated Generative UI Payload (Zero Raw HTML/JS)</span>
                  <span className="text-emerald-400">Zod Verified ✓</span>
                </div>
                <pre className="overflow-x-auto font-mono leading-relaxed">
                  {activeJsonSchema}
                </pre>
              </div>
            ) : (
              <>
                {/* PRESET 1: RETAIL STORE */}
                {activePreset === "retail" && (
                  <div className="grid gap-6 lg:grid-cols-12">
                    <div className="space-y-4 lg:col-span-7">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                          <QrCode className="h-3.5 w-3.5 text-indigo-500" />
                          <span>Showing in-stock matches under ₹8,000 • {selectedSize}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setArMode((v) => !v);
                            trackEvent("demo_widget_interacted", { widget: "retail_ar_toggle" });
                          }}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors",
                            arMode
                              ? "border-indigo-500 bg-indigo-500/15 text-indigo-600 dark:text-indigo-300"
                              : "border-slate-200 text-slate-600 hover:border-indigo-400 dark:border-slate-700 dark:text-slate-300"
                          )}
                        >
                          <Box className="h-3.5 w-3.5" />
                          <span>{arMode ? "AR View Active" : "3D / AR Try-On"}</span>
                        </button>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        {SHOE_PRODUCTS.map((shoe) => {
                          const isSelected = selectedShoe === shoe.id;
                          return (
                            <div
                              key={shoe.id}
                              onClick={() => setSelectedShoe(shoe.id)}
                              className={cn(
                                "cursor-pointer rounded-2xl border p-4 transition-all",
                                isSelected
                                  ? "border-indigo-500 bg-indigo-50/50 ring-2 ring-indigo-500/20 dark:bg-indigo-950/25"
                                  : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60"
                              )}
                            >
                              <div className="flex items-center justify-between">
                                <Badge variant="indigo">{shoe.tag}</Badge>
                                <span className="font-display text-sm font-bold text-slate-950 dark:text-white">
                                  ₹{shoe.price.toLocaleString("en-IN")}
                                </span>
                              </div>

                              {/* Lightweight CSS 3D / Spatial Shoe Preview Box */}
                              <div className="mt-3 flex h-24 items-center justify-center rounded-xl bg-gradient-to-br from-slate-100 to-slate-200/70 dark:from-slate-800 dark:to-slate-900">
                                <div
                                  className={cn(
                                    "flex flex-col items-center gap-1 transition-transform duration-500",
                                    arMode && "scale-110 -rotate-6"
                                  )}
                                >
                                  <ShoppingBag className="h-8 w-8 text-indigo-500" />
                                  <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                                    {arMode ? "WebXR Spatial Ready" : "In-Stock • Aisle 4"}
                                  </span>
                                </div>
                              </div>

                              <h4 className="mt-3 font-display text-base font-bold text-slate-950 dark:text-white">
                                {shoe.name}
                              </h4>

                              <div className="mt-2.5 flex items-center gap-2">
                                {shoe.colors.map((c) => (
                                  <button
                                    key={c.name}
                                    type="button"
                                    aria-label={`Select color ${c.name}`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedShoe(shoe.id);
                                      setSelectedColor(c.name);
                                      trackEvent("demo_widget_interacted", { widget: "color_swatch" });
                                    }}
                                    style={{ backgroundColor: c.hex }}
                                    className={cn(
                                      "h-5 w-5 rounded-full border-2 transition-transform",
                                      isSelected && selectedColor === c.name
                                        ? "scale-110 border-indigo-400 ring-2 ring-indigo-500/40"
                                        : "border-white dark:border-slate-800"
                                    )}
                                  />
                                ))}
                                <span className="ml-auto text-[11px] text-slate-500 dark:text-slate-400">
                                  {isSelected ? selectedColor : shoe.colors[0].name}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Instant Size + UPI Checkout Widget */}
                    <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-950/60 lg:col-span-5">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Generated Checkout Widget
                        </p>
                        <div className="mt-3">
                          <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                            Select Size
                          </span>
                          <div className="mt-2 grid grid-cols-4 gap-2">
                            {["UK 8", "UK 9", "UK 10", "UK 11"].map((sz) => (
                              <button
                                key={sz}
                                type="button"
                                onClick={() => setSelectedSize(sz)}
                                className={cn(
                                  "rounded-lg border py-1.5 text-xs font-semibold transition-colors",
                                  selectedSize === sz
                                    ? "border-indigo-500 bg-indigo-600 text-white"
                                    : "border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                                )}
                              >
                                {sz}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm dark:border-slate-800">
                          <div className="flex justify-between text-slate-600 dark:text-slate-400">
                            <span>Item</span>
                            <span className="font-medium text-slate-900 dark:text-white">
                              {SHOE_PRODUCTS.find((s) => s.id === selectedShoe)?.name} ({selectedSize})
                            </span>
                          </div>
                          <div className="flex justify-between text-slate-600 dark:text-slate-400">
                            <span>Instant Pickup / Delivery</span>
                            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                              Free
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-5">
                        {checkoutDone ? (
                          <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                            <CheckCircle2 className="h-4 w-4 shrink-0" />
                            <span>Order confirmed via UPI! Ready at Counter 2.</span>
                          </div>
                        ) : (
                          <Button
                            type="button"
                            size="lg"
                            className="w-full"
                            onClick={() => {
                              setCheckoutDone(true);
                              trackEvent("demo_widget_interacted", { widget: "upi_checkout" });
                            }}
                          >
                            <CreditCard className="h-4 w-4" />
                            <span>
                              Pay ₹
                              {SHOE_PRODUCTS.find((s) => s.id === selectedShoe)?.price.toLocaleString(
                                "en-IN"
                              )}{" "}
                              via UPI / Card
                            </span>
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* PRESET 2: RESTAURANT / CAFE */}
                {activePreset === "restaurant" && (
                  <div className="grid gap-6 lg:grid-cols-12">
                    <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/60 lg:col-span-6">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        1. Table Reservation Picker
                      </p>
                      <div>
                        <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                          Guests
                        </span>
                        <div className="mt-2 flex gap-2">
                          {[2, 4, 6, 8].map((g) => (
                            <button
                              key={g}
                              type="button"
                              onClick={() => setGuests(g)}
                              className={cn(
                                "rounded-lg border px-4 py-1.5 text-xs font-semibold",
                                guests === g
                                  ? "border-indigo-500 bg-indigo-600 text-white"
                                  : "border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                              )}
                            >
                              {g} Guests
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                          Tonight&apos;s Available Seating
                        </span>
                        <div className="mt-2 grid grid-cols-3 gap-2">
                          {["7:30 PM", "8:00 PM", "8:30 PM"].map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() => setDiningTime(t)}
                              className={cn(
                                "rounded-lg border py-2 text-xs font-semibold",
                                diningTime === t
                                  ? "border-indigo-500 bg-indigo-600 text-white"
                                  : "border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                              )}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60 lg:col-span-6">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          2. Pre-Order Starters
                        </p>
                        <div className="mt-3 space-y-2.5">
                          {STARTERS.map((item) => {
                            const checked = selectedStarters.includes(item.id);
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() =>
                                  setSelectedStarters((prev) =>
                                    prev.includes(item.id)
                                      ? prev.filter((id) => id !== item.id)
                                      : [...prev, item.id]
                                  )
                                }
                                className={cn(
                                  "flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors",
                                  checked
                                    ? "border-indigo-500 bg-indigo-50/60 dark:bg-indigo-950/30"
                                    : "border-slate-200 dark:border-slate-800"
                                )}
                              >
                                <span className="flex items-center gap-2.5 font-medium text-slate-900 dark:text-white">
                                  <span
                                    className={cn(
                                      "flex h-4 w-4 items-center justify-center rounded border",
                                      checked
                                        ? "border-indigo-600 bg-indigo-600 text-white"
                                        : "border-slate-300 dark:border-slate-700"
                                    )}
                                  >
                                    {checked && <Check className="h-3 w-3" />}
                                  </span>
                                  {item.name}
                                </span>
                                <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-300">
                                  ₹{item.price}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="mt-5">
                        {tableBooked ? (
                          <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                            <CheckCircle2 className="h-4 w-4 shrink-0" />
                            <span>
                              Table for {guests} booked at {diningTime} with {selectedStarters.length} starter(s) queued!
                            </span>
                          </div>
                        ) : (
                          <Button
                            type="button"
                            size="lg"
                            className="w-full"
                            onClick={() => {
                              setTableBooked(true);
                              trackEvent("demo_widget_interacted", { widget: "table_booking" });
                            }}
                          >
                            <Calendar className="h-4 w-4" />
                            <span>Confirm Table &amp; Pre-Order</span>
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* PRESET 3: SALON / CLINIC */}
                {activePreset === "salon" && (
                  <div className="grid gap-6 lg:grid-cols-12">
                    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/60 lg:col-span-7">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Available Reschedule Slots
                      </p>
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        {["Thu, Dec 17", "Fri, Dec 18", "Sat, Dec 19"].map((day) => (
                          <button
                            key={day}
                            type="button"
                            onClick={() => setSelectedDay(day)}
                            className={cn(
                              "rounded-xl border py-2.5 text-xs font-semibold",
                              selectedDay === day
                                ? "border-indigo-500 bg-indigo-600 text-white"
                                : "border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                            )}
                          >
                            {day}
                          </button>
                        ))}
                      </div>

                      <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
                        {["11:30 AM", "2:00 PM", "4:30 PM", "6:15 PM"].map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={cn(
                              "rounded-lg border py-2 text-xs font-medium",
                              selectedSlot === slot
                                ? "border-indigo-500 bg-indigo-500/15 font-semibold text-indigo-600 dark:text-indigo-300"
                                : "border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                            )}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60 lg:col-span-5">
                      <div>
                        <Badge variant="indigo">Instant Calendar Sync</Badge>
                        <h4 className="mt-3 font-display text-lg font-bold text-slate-950 dark:text-white">
                          Consultation / Styling Session
                        </h4>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                          New time: <strong className="text-slate-900 dark:text-white">{selectedDay} at {selectedSlot}</strong>
                        </p>
                      </div>

                      <div className="mt-6">
                        {apptConfirmed ? (
                          <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                            <CheckCircle2 className="h-4 w-4 shrink-0" />
                            <span>Rescheduled to {selectedDay} ({selectedSlot}). WhatsApp pass sent.</span>
                          </div>
                        ) : (
                          <Button
                            type="button"
                            size="lg"
                            className="w-full"
                            onClick={() => {
                              setApptConfirmed(true);
                              trackEvent("demo_widget_interacted", { widget: "appointment_reschedule" });
                            }}
                          >
                            <Check className="h-4 w-4" />
                            <span>Confirm New Time</span>
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* PRESET 4: AR / VR SHOWROOM */}
                {activePreset === "ar-showroom" && (
                  <div className="grid gap-6 lg:grid-cols-12">
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-100 via-white to-indigo-50/60 p-6 dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-indigo-950/30 lg:col-span-7">
                      <div className="flex w-full items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1.5 font-mono">
                          <Box className="h-3.5 w-3.5 text-indigo-500" />
                          <span>WebXR / USDZ Spatial Preview</span>
                        </span>
                        <span>82cm × 76cm × 78cm</span>
                      </div>

                      {/* Lightweight Interactive 3D Perspective Object */}
                      <div className="my-6 flex h-36 w-full items-center justify-center [perspective:700px]">
                        <div
                          style={{
                            transform: `rotateY(${chairAngle}deg) rotateX(10deg)`,
                          }}
                          className={cn(
                            "flex h-28 w-40 flex-col items-center justify-center rounded-2xl border-2 shadow-xl transition-transform duration-200",
                            chairFinish === "Walnut"
                              ? "border-amber-700/60 bg-gradient-to-br from-amber-800 to-amber-950 text-amber-100"
                              : chairFinish === "Oak"
                              ? "border-amber-300 bg-gradient-to-br from-amber-200 to-amber-400 text-amber-950"
                              : "border-slate-600 bg-gradient-to-br from-slate-700 to-slate-900 text-white"
                          )}
                        >
                          <Box className="h-8 w-8" />
                          <span className="mt-1.5 font-mono text-[11px] font-semibold">
                            Lounge Chair • {chairFinish}
                          </span>
                        </div>
                      </div>

                      <div className="flex w-full items-center gap-3">
                        <RotateCw className="h-4 w-4 text-indigo-500" />
                        <input
                          type="range"
                          min={-45}
                          max={45}
                          value={chairAngle}
                          aria-label="Rotate 3D model angle"
                          onChange={(e) => setChairAngle(Number(e.target.value))}
                          className="w-full accent-indigo-600"
                        />
                        <span className="font-mono text-xs text-slate-500">{chairAngle}°</span>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60 lg:col-span-5">
                      <div>
                        <Badge variant="live">In Stock • 48h Delivery</Badge>
                        <h4 className="mt-3 font-display text-lg font-bold text-slate-950 dark:text-white">
                          Minimalist Lounge Chair
                        </h4>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                          ₹24,900 • Zero-app WebXR room placement
                        </p>

                        <div className="mt-4">
                          <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                            Finish Material
                          </span>
                          <div className="mt-2 flex gap-2">
                            {["Walnut", "Oak", "Charcoal"].map((finish) => (
                              <button
                                key={finish}
                                type="button"
                                onClick={() => setChairFinish(finish)}
                                className={cn(
                                  "rounded-lg border px-3 py-1.5 text-xs font-semibold",
                                  chairFinish === finish
                                    ? "border-indigo-500 bg-indigo-600 text-white"
                                    : "border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                                )}
                              >
                                {finish}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="mt-6">
                        {arLaunched ? (
                          <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                            <CheckCircle2 className="h-4 w-4 shrink-0" />
                            <span>AR Camera Session &amp; 48h Delivery Quote Ready!</span>
                          </div>
                        ) : (
                          <Button
                            type="button"
                            size="lg"
                            className="w-full"
                            onClick={() => {
                              setArLaunched(true);
                              trackEvent("demo_widget_interacted", { widget: "ar_room_launch" });
                            }}
                          >
                            <Box className="h-4 w-4" />
                            <span>View in Your Room (AR)</span>
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </Card>
      </div>
    </section>
  );
}
