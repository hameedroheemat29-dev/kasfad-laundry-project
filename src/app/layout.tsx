import type { Metadata, Viewport } from "next";
import "@fontsource-variable/outfit";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://kasfadlaundry.com"),
  title: {
    default: `${site.name} — Laundry pickup & delivery in Lagos`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "laundry Lagos",
    "wash and fold",
    "dry cleaning Lagos",
    "laundry pickup and delivery Lagos",
    "Kasfad Laundry",
  ],
  openGraph: {
    title: `${site.name} — Laundry pickup & delivery in Lagos`,
    description: site.description,
    type: "website",
    locale: "en_NG",
    images: ["/images/hero-laundry.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Fresh laundry, delivered`,
    description: site.description,
  },
  icons: {
    apple: "/images/logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a2c3d",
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
        {children}
      </body>
    </html>
  );
}
