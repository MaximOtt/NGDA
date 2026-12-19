// Cloudflare Web Analytics (cookielos). Der Token ist öffentlich und steht später
// ohnehin im Quelltext der Seite. Leer lassen = Statistik aus.
export const CLOUDFLARE_ANALYTICS_TOKEN = "20b93cc73b334b539055a3355216702a";

// true, wenn die Seite für Cloudflare gebaut wird (npm run cf:build)
export const AUF_CLOUDFLARE = process.env.NEXT_PUBLIC_HOSTING === "cloudflare";
