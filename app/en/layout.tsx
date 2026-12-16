import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Nice Guys Dating Academy | Dating coaching in English, in Ulm, Munich and online",
    template: "%s | Nice Guys Dating Academy",
  },
  description:
    "Dating coaching in English for nice guys and internationals in Germany. In Ulm, Munich or online. No pickup tricks, no macho stuff. Your way.",
  openGraph: { locale: "en_US" },
  alternates: { languages: { de: "/", en: "/en" } },
};

export default function EnglischLayout({ children }: { children: React.ReactNode }) {
  return <div lang="en">{children}</div>;
}
