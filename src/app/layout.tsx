import type { Metadata, Viewport } from "next";
import "@fontsource-variable/outfit";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { site } from "@/lib/site";
import { AppProvider } from "@/lib/store";

/**
 * Optional: set NEXT_PUBLIC_SITE_URL when deploying so the Open Graph image is
 * resolved against your real domain. Nothing else needs an environment variable.
 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: `${site.shortName} — Flights, Tours, Visas & Travel Packages`,
    template: `%s · ${site.shortName}`,
  },
  description: site.description,
  keywords: [
    "travel agency Lagos",
    "flight tickets Nigeria",
    "Umrah packages Lagos",
    "visa assistance Nigeria",
    "tour booking",
    "Dubai travel package",
    "WTM Travels and Tours",
    "Wabillahi Taofeeq Moboluwaduro",
  ],
  openGraph: {
    title: `${site.shortName} — ${site.tagline}`,
    description: site.description,
    type: "website",
    locale: "en_NG",
    images: [
      {
        url: "/images/hero-travel.jpg",
        width: 1536,
        height: 1024,
        alt: "An airliner above golden sunset clouds — WTM Travels & Tours",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.shortName} — ${site.tagline}`,
    description: site.description,
    images: ["/images/hero-travel.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1f38",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className="js" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
