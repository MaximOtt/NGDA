import type { MetadataRoute } from "next";
import { SITE } from "@/lib";
import { adressen } from "@/sprache";

const SEITEN = ["/", "/services", "/about", "/kennenlerngespraech", "/widerruf", "/en", "/en/services", "/en/about", "/en/free-call"];

export default function sitemap(): MetadataRoute.Sitemap {
  return SEITEN.map((p) => {
    const a = adressen(p);
    return {
      url: `${SITE.url}${p === "/" ? "" : p}`,
      changeFrequency: "monthly",
      priority: p === "/" ? 1 : 0.8,
      ...("languages" in a && a.languages
        ? { alternates: { languages: { de: `${SITE.url}${a.languages.de === "/" ? "" : a.languages.de}`, en: `${SITE.url}${a.languages.en}` } } }
        : {}),
    };
  });
}
