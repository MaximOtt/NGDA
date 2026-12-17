# Nice Guys Dating Academy – Website

Next.js-Website für niceguysdatingacademy.de, gehostet auf Vercel.

- Inhalte der Seiten: `app/*/page.tsx`
- Farben und Design: `app/globals.css`
- Bilder: `public/bilder/`
- Kontaktformular: `app/api/anfrage/route.ts` (Versand über Resend, braucht `RESEND_API_KEY` in Vercel)

Lokal starten: `npm install` und dann `npm run dev`.

## Testbetrieb auf Cloudflare Workers (Branch `cloudflare`)
- Build-Befehl: `npm run cf:build`, Deploy-Befehl: `npx wrangler deploy`
- Geheimnis `RESEND_API_KEY` im Cloudflare-Dashboard unter Settings → Variables and Secrets eintragen.
