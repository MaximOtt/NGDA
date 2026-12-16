import type { MetadataRoute } from "next";
import { SITE } from "@/lib";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/services", "/about", "/kennenlerngespraech"].map((p) => ({
    url: `${SITE.url}${p}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.8,
  }));
}
