import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Auf Cloudflare (Test) Bilder ohne Vercel-Bildoptimierung ausliefern.
  ...(process.env.NGDA_CLOUDFLARE ? { images: { unoptimized: true } } : {}),
  async redirects() {
    return [
      // Alte Squarespace-Adressen, damit Google und alte Links weiter funktionieren
      { source: "/datenschutzerklrung", destination: "/datenschutz", permanent: true },
      { source: "/datenschutzerklaerung", destination: "/datenschutz", permanent: true },
      { source: "/cart", destination: "/", permanent: true },
      { source: "/preise", destination: "/services", permanent: true },
      { source: "/ueber-mich", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
