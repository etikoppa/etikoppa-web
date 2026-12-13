export type ServiceIconKey =
  | "zap"
  | "building"
  | "refresh"
  | "cube";

export interface ServiceOffering {
  id: string;
  title: string;
  badge: string;
  timeline: string;
  idealFor: string;
  description: string;
  icon: ServiceIconKey;
  highlighted?: boolean;
  capabilities: string[];
  integrations: string[];
}

export const serviceOfferings: ServiceOffering[] = [
  {
    id: "starter-agent",
    title: "Starter Agent",
    badge: "Retail & Local Business",
    timeline: "2–3 Weeks",
    idealFor: "D2C Brands, Retail Stores, Restaurants & Clinics",
    description:
      "Pre-built Dynamic UI component catalog (product carousels, size/color swatches, booking calendars, UPI/card checkout) wired directly to your store or POS.",
    icon: "zap",
    capabilities: [
      "In-store QR code & web-link instant launch",
      "Dynamic product cards, filters & variant selectors",
      "Interactive table/appointment booking & UPI checkout",
      "WhatsApp & mobile-web omnichannel handoff",
    ],
    integrations: ["Shopify", "WooCommerce", "Razorpay / UPI", "Cal.com"],
  },
  {
    id: "custom-enterprise-agent",
    title: "Custom Enterprise Agent",
    badge: "Bespoke & Omnichannel",
    timeline: "4–6 Weeks",
    idealFor: "Enterprises, Multi-Brand Retailers & Innovation Teams",
    description:
      "Bespoke Generative UI design system, multi-agent orchestration, strict schema guardrails, and deep CRM/ERP integration across web, kiosks, and AR/VR.",
    icon: "building",
    highlighted: true,
    capabilities: [
      "Custom React / Flutter GenUI & A2UI component library",
      "Multi-agent routing with role-based permissions & audit logs",
      "AR/VR spatial product preview & in-store kiosk mode",
      "SOC2-ready schema validation & PCI-DSS payment widgets",
    ],
    integrations: ["Salesforce", "SAP / Zoho", "Vercel AI SDK", "WebXR"],
  },
  {
    id: "app-to-agent-migration",
    title: "App-to-Agent Migration",
    badge: "Modernization",
    timeline: "3–5 Weeks",
    idealFor: "Teams Paying $50k+/yr to Maintain Native iOS/Android Apps",
    description:
      "We audit your existing mobile app's top user journeys and convert them into a single lightweight Dynamic UI Agent—cutting maintenance by up to 75%.",
    icon: "refresh",
    capabilities: [
      "Full UX & API audit of legacy iOS/Android screens",
      "Conversion of static menus into intent-driven UI flows",
      "Unified backend API + single component catalog",
      "Zero-downtime rollout via web links & lightweight wrappers",
    ],
    integrations: ["Existing REST/GraphQL", "iOS/Android Wrappers", "SSO / OAuth"],
  },
];

// Keep backwards-compatible export for Footer/sitemap references if needed
export const serviceDivisions = serviceOfferings;
