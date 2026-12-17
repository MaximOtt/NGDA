import type { Metadata } from "next";
import "@fontsource-variable/montserrat";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/lib";
import { Analytics } from "@vercel/analytics/next";
import { AUF_CLOUDFLARE, CLOUDFLARE_ANALYTICS_TOKEN } from "@/statistik";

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
        {/* Besucherstatistik ohne Cookies: auf Vercel die von Vercel, auf Cloudflare die von Cloudflare */}
        {!AUF_CLOUDFLARE && <Analytics />}
        {AUF_CLOUDFLARE && CLOUDFLARE_ANALYTICS_TOKEN && (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: CLOUDFLARE_ANALYTICS_TOKEN })}
          />
        )}
      </body>
    </html>
  );
}
