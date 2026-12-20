import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Nice Guys Dating Academy | Dating coaching in English, in Ulm, Munich and online",
    template: "%s | Nice Guys Dating Academy",
  },
  description:
    "Dating coaching in English for nice guys and internationals in Germany. In Ulm, Munich or online. No pickup tricks, no macho stuff. Your way.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Nice Guys Dating Academy",
    images: [{ url: "/og/vorschau-en.jpg", width: 1200, height: 630, alt: "Nice Guys Dating Academy: Flirting is a skill. And you can learn it." }],
  },
};

export default function EnglischLayout({ children }: { children: React.ReactNode }) {
  return <div lang="en">{children}</div>;
}
