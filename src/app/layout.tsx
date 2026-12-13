import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/config/site";
import { verticals } from "@/config/verticals";
import { serviceOfferings } from "@/config/services";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Dynamic UI AI Agents",
    "Generative UI Studio",
    "etikoppa Inc.",
    "etikoppa.in",
    "A2UI protocol",
    "Vercel AI SDK Generative UI",
    "Flutter GenUI",
    "App to Agent migration",
    "QR code AI shopping agent",
    "AR VR spatial commerce",
    "AI automation Hyderabad",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — Dynamic UI AI Agents`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

function buildStructuredData() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/logos/etikoppa.svg`,
      email: siteConfig.email,
      description: siteConfig.description,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        addressCountry: "IN",
      },
      sameAs: [siteConfig.githubOrg],
      owns: verticals.map((v) => ({
        "@type": "SoftwareApplication",
        name: v.name,
        applicationCategory: v.category,
        operatingSystem: "Web",
        url: v.url,
        description: v.valueProposition,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType: "Dynamic UI AI Agent Development",
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      areaServed: "Worldwide",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Dynamic UI Agent Offerings",
        itemListElement: serviceOfferings.map((offering) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: offering.title,
            description: offering.description,
          },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How do Dynamic UI AI Agents replace traditional mobile apps?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Instead of forcing customers to download a 60MB+ native iOS/Android app, Dynamic UI AI Agents launch instantly from web links, in-store QR codes, WhatsApp, or AR/VR surfaces and assemble interactive product carousels, booking calendars, and UPI/card checkouts in real time.",
          },
        },
        {
          "@type": "Question",
          name: "Is Generative UI safe from LLM hallucinations?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Our agents emit strictly validated JSON schemas (via A2UI, Zod, and Vercel AI SDK) mapped to your brand-approved React, Flutter GenUI, or WebXR components—never raw, unverified HTML or JavaScript.",
          },
        },
      ],
    },
  ];
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildStructuredData();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakarta.variable}`}
    >
      <body className="min-h-screen font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
