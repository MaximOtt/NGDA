import type { Metadata } from "next";
import "@fontsource-variable/montserrat";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/lib";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Nice Guys Dating Academy | Dating-Coaching in Ulm, München und online",
    template: "%s | Nice Guys Dating Academy",
  },
  description: SITE.description,
  alternates: { languages: { de: "/", en: "/en" } },
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: SITE.name,
    images: ["/bilder/maxim.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        {/* Vercel-Statistik nur auf Vercel laden, nicht auf Cloudflare */}
        {process.env.NEXT_PUBLIC_HOSTING !== "cloudflare" && <Analytics />}
      </body>
    </html>
  );
}
