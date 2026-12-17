import { NextResponse } from "next/server";

// Online-Widerrufsfunktion (§ 356a BGB). Schickt den Widerruf an Maxim und eine Eingangsbestätigung
// (Inhalt, Datum, Uhrzeit) an den Verbraucher. Gleiche Umgebungsvariablen wie /api/anfrage.

function sauber(wert: unknown, max = 1000) {
  return String(wert ?? "").slice(0, max).trim();
}

function html(text: string) {
  return text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
}

async function senden(key: string, mail: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(mail),
  });
  if (!res.ok) console.error("Resend-Fehler (Widerruf)", res.status, await res.text());
  return res.ok;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (sauber(body.website)) return NextResponse.json({ ok: true });

  const name = sauber(body.name, 200);
  const vertrag = sauber(body.vertrag);
  const email = sauber(body.email, 200);
  const en = sauber(body.sprache) === "en";
  if (!name || !vertrag || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("RESEND_API_KEY fehlt – Widerruf konnte nicht versendet werden");
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  const zeitpunkt = new Date().toLocaleString("de-DE", {
    timeZone: "Europe/Berlin",
    dateStyle: "long",
    timeStyle: "medium",
  });
  const absender = process.env.ANFRAGE_ABSENDER || "Nice Guys Dating Academy <anfrage@niceguysdatingacademy.de>";
  const inhalt: [string, string][] = [
    ["Name", name],
    ["Widerrufener Vertrag", vertrag],
    ["E-Mail", email],
    ["Eingegangen am", `${zeitpunkt} (deutsche Zeit)`],
  ];
  const textInhalt = inhalt.map(([k, v]) => `${k}: ${v}`).join("\n");
  const htmlInhalt = inhalt.map(([k, v]) => `<p><strong>${k}</strong><br>${html(v)}</p>`).join("");

  const anMaxim = await senden(key, {
    from: absender,
    to: [process.env.ANFRAGE_EMPFAENGER || "maxim.moloshenko@gmail.com"],
    reply_to: email,
    subject: `WIDERRUF eingegangen: ${name}`,
    text: `Über die Online-Widerrufsfunktion ist ein Widerruf eingegangen. Bitte innerhalb von 14 Tagen erstatten.\n\n${textInhalt}`,
    html: `<p>Über die Online-Widerrufsfunktion ist ein Widerruf eingegangen. Bitte innerhalb von 14 Tagen erstatten.</p>${htmlInhalt}`,
  });

  const einleitung =
    `Hallo ${name},\n\nhiermit bestätige ich den Eingang deines Widerrufs, den du über die Online-Widerrufsfunktion ` +
    `auf niceguysdatingacademy.de abgegeben hast.` +
    (en ? `\n\n(English: This confirms that your withdrawal, submitted via the online withdrawal function, has been received. Details below.)` : "");
  const schluss = `\n\nViele Grüße\nMaxim Ott, Nice Guys Dating Academy, Parlerstraße 11, 89077 Ulm`;
  const anKunde = await senden(key, {
    from: absender,
    to: [email],
    reply_to: "kontakt@ngda.info",
    subject: "Eingangsbestätigung deines Widerrufs / Confirmation of receipt",
    text: `${einleitung}\n\nInhalt deines Widerrufs:\n${textInhalt}${schluss}`,
    html:
      html(einleitung).replace(/\n/g, "<br>") +
      `<p><strong>Inhalt deines Widerrufs:</strong></p>${htmlInhalt}` +
      `<p>${html(schluss.trim()).replace(/\n/g, "<br>")}</p>`,
  });

  if (!anMaxim || !anKunde) return NextResponse.json({ ok: false }, { status: 502 });
  return NextResponse.json({ ok: true });
}
