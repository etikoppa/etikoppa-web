export const siteConfig = {
  name: "etikoppa Inc.",
  shortName: "etikoppa",
  domain: "etikoppa.in",
  url: "https://etikoppa.in",
  tagline: "Mobile Apps Are Obsolete. Build Dynamic AI Agents Instead.",
  description:
    "etikoppa Inc. builds custom Dynamic UI AI Agents and Generative UI experiences (web, QR codes, WhatsApp, and AR/VR spatial surfaces) that replace bloated mobile apps with instant, intent-driven interfaces.",
  hq: "Hyderabad, India",
  email: "hello@etikoppa.in",
  calBookingUrl: "https://cal.com/etikoppa/strategy-call",
  githubOrg: "https://github.com/etikoppa",
  githubRepo: "https://github.com/etikoppa/etikoppa-web",
  ogImage: "/opengraph-image",
  navLinks: [
    { label: "Live Demo", href: "/#demo" },
    { label: "Why Agents", href: "/#comparison" },
    { label: "Services", href: "/#solutions" },
    { label: "Architecture", href: "/#architecture" },
    { label: "ROI", href: "/#roi" },
    { label: "Get Quote", href: "/#contact" },
  ],
  mission:
    "To replace rigid, high-friction mobile apps with intelligent Dynamic UI AI Agents that assemble the exact interface each customer needs in milliseconds.",
  vision:
    "To power an interconnected agentic web where every QR code, link, chat thread, and AR/VR surface delivers personalized software on demand.",
  principles: [
    {
      title: "Zero-Install First",
      description:
        "Eliminate App Store drop-offs with instant web, QR, WhatsApp, and spatial entry points.",
    },
    {
      title: "Schema-Safe GenUI",
      description:
        "LLMs emit strictly validated JSON schemas (A2UI / Vercel AI SDK) mapped to brand-approved UI components.",
    },
    {
      title: "Sub-Second Streaming",
      description:
        "Edge-first architecture engineered for <800ms UI streaming latency and 100% Lighthouse scores.",
    },
    {
      title: "AR/VR Spatial Ready",
      description:
        "Progressive WebXR and 3D product previews built into the same component catalog without native bloat.",
    },
    {
      title: "Conversion Obsessed",
      description:
        "Every dynamic carousel, size selector, booking grid, and UPI/card checkout is tuned for revenue.",
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
