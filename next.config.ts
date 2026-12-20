import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Auf Cloudflare (Test) Bilder ohne Vercel-Bildoptimierung ausliefern.
  ...(process.env.NGDA_CLOUDFLARE ? { images: { unoptimized: true } } : {}),
  async redirects() {
    return [
      // Nur eine Adresse für Google: ohne "www" immer auf "www" umleiten
      {
        source: "/:pfad*",
        has: [{ type: "host", value: "niceguysdatingacademy.de" }],
        destination: "https://www.niceguysdatingacademy.de/:pfad*",
        permanent: true,
      },
      // Alte Squarespace-Adressen, damit Google und alte Links weiter funktionieren
      { source: "/datenschutzerklrung", destination: "/datenschutz", permanent: true },
      { source: "/datenschutzerklaerung", destination: "/datenschutz", permanent: true },
      { source: "/cart", destination: "/", permanent: true },
      { source: "/preise", destination: "/services", permanent: true },
      { source: "/ueber-mich", destination: "/about", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/start", destination: "/", permanent: true },
      { source: "/angebote", destination: "/services", permanent: true },
      { source: "/coaching", destination: "/services", permanent: true },
      { source: "/kontakt", destination: "/kennenlerngespraech", permanent: true },
      { source: "/contact", destination: "/kennenlerngespraech", permanent: true },
      { source: "/termin", destination: "/kennenlerngespraech", permanent: true },
      { source: "/datenschutzerklarung", destination: "/datenschutz", permanent: true },
      { source: "/privacy-policy", destination: "/datenschutz", permanent: true },
      { source: "/terms", destination: "/agb", permanent: true },
    ];
  },
};

export default nextConfig;
