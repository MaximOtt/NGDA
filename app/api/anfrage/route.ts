import { NextResponse } from "next/server";

// Versand per Resend (https://resend.com). Benötigte Umgebungsvariablen in Vercel:
//   RESEND_API_KEY      – API-Schlüssel aus Resend
//   ANFRAGE_EMPFAENGER  – wohin die Anfragen gehen (Standard: maxim.moloshenko@gmail.com)
//   ANFRAGE_ABSENDER    – verifizierte Absenderadresse in Resend (Standard: anfrage@niceguysdatingacademy.de, Domain in Resend verifiziert)

const felder = ["name", "email", "telefon", "zeit", "wer", "ziel", "sprache"] as const;

function sauber(wert: unknown, max = 4000) {
  return String(wert ?? "").slice(0, max).trim();
}

function html(text: string) {
  return text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Spam-Falle: echte Menschen füllen das versteckte Feld nicht aus
  if (sauber(body.website)) return NextResponse.json({ ok: true });

  const d = Object.fromEntries(felder.map((f) => [f, sauber(body[f])])) as Record<(typeof felder)[number], string>;
  if (!d.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email) || !body.datenschutz) {
    return NextResponse.json({ ok: false, fehler: "Pflichtfelder fehlen" }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("RESEND_API_KEY fehlt – Anfrage konnte nicht versendet werden");
    return NextResponse.json({ ok: false, grund: "kein-schluessel" }, { status: 503 });
  }

  const zeilen: [string, string][] = [
    ["Name", d.name],
    ["E-Mail", d.email],
    ["Telefon", d.telefon],
    ["Wann passt es?", d.zeit],
    ["Wer bist du?", d.wer],
    ["Was ist dein Ziel?", d.ziel],
    ["Sprache der Seite", d.sprache === "en" ? "Englisch" : "Deutsch"],
  ];

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ANFRAGE_ABSENDER || "Nice Guys Dating Academy <anfrage@niceguysdatingacademy.de>",
      to: [process.env.ANFRAGE_EMPFAENGER || "maxim.moloshenko@gmail.com"],
      reply_to: d.email,
      subject: `${d.sprache === "en" ? "[EN] " : ""}Neue Anfrage Kennenlerngespräch: ${d.name}`,
      text: zeilen.map(([k, v]) => `${k}: ${v || "-"}`).join("\n\n"),
      html: zeilen
        .map(([k, v]) => `<p><strong>${k}</strong><br>${html(v || "-").replace(/\n/g, "<br>")}</p>`)
        .join(""),
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    console.error("Resend-Fehler", res.status, text);
    let grund = `resend-${res.status}`;
    try {
      const j = JSON.parse(text);
      if (j?.name) grund += `-${j.name}`;
    } catch {}
    return NextResponse.json({ ok: false, grund }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
