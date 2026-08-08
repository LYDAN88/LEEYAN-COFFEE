import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/language-provider";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const SITE_URL = "https://leeyancoffee.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "LEEYAN COFFEE — Premium Vietnamese Coffee Exporter",
    template: "%s · LEEYAN COFFEE",
  },
  description:
    "LEEYAN COFFEE sources, processes and exports premium Robusta and Arabica green beans from Vietnam — traceable to origin, certified (ISO 22000, HACCP, Rainforest Alliance), shipped to 30+ countries.",
  keywords: [
    "Vietnam coffee exporter",
    "Robusta green beans",
    "Arabica green beans",
    "coffee supplier Vietnam",
    "green coffee wholesale",
    "instant coffee manufacturer",
    "LEEYAN COFFEE",
  ],
  authors: [{ name: "LEEYAN COFFEE" }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "LEEYAN COFFEE — Premium Vietnamese Coffee Exporter",
    description:
      "Premium Robusta & Arabica green beans from the Vietnamese highlands. Traceable, certified, and exported to 30+ countries.",
    siteName: "LEEYAN COFFEE",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "LEEYAN COFFEE — Premium Vietnamese Coffee Exporter",
    description: "Premium Robusta & Arabica green beans from Vietnam. Traceable, certified, exported worldwide.",
  },
  alternates: {
    canonical: SITE_URL,
    languages: { "en-US": SITE_URL, "vi-VN": SITE_URL },
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#2A1C12",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "LEEYAN COFFEE",
  url: SITE_URL,
  description: "Premium Vietnamese coffee exporter — Robusta & Arabica green beans, roasted and instant coffee.",
  email: "sales@leeyancoffee.com",
  address: {
    "@type": "PostalAddress",
    addressCountry: "VN",
    addressRegion: "Lam Dong",
    addressLocality: "Da Lat",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
