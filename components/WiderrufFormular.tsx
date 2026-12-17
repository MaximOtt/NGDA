"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE } from "@/lib";

type Status = "bereit" | "sendet" | "ok" | "fehler";

const T = {
  de: {
    name: "Dein Name *",
    vertrag: "Welchen Vertrag willst du widerrufen? *",
    vertragHilfe: "Zum Beispiel: Starter Paket, gebucht am 12.01.2027, oder die Rechnungsnummer",
    email: "E-Mail-Adresse für die Eingangsbestätigung *",
    hinweis: "Deine Angaben nutze ich nur, um deinen Widerruf zu bearbeiten. Mehr dazu in der",
    dse: "Datenschutzerklärung",
    senden: "Widerruf bestätigen",
    sendet: "Wird gesendet …",
    ok: "Dein Widerruf ist eingegangen.",
    okText: "Du bekommst gleich eine Eingangsbestätigung per E-Mail mit dem Inhalt deines Widerrufs sowie Datum und Uhrzeit des Eingangs.",
    fehler: "Das hat leider nicht geklappt. Bitte schick deinen Widerruf per E-Mail an",
  },
  en: {
    name: "Your name *",
    vertrag: "Which contract do you want to cancel? *",
    vertragHilfe: "For example: Starter Package, booked on 12 Jan 2027, or the invoice number",
    email: "Email address for the confirmation of receipt *",
    hinweis: "I only use your details to process your withdrawal. More in the",
    dse: "privacy policy (German)",
    senden: "Confirm withdrawal",
    sendet: "Sending …",
    ok: "Your withdrawal has been received.",
    okText: "You'll shortly receive a confirmation of receipt by email with the content of your withdrawal and the date and time it was received.",
    fehler: "Sorry, that didn't work. Please send your withdrawal by email to",
  },
};

export default function WiderrufFormular({ en = false }: { en?: boolean }) {
  const t = en ? T.en : T.de;
  const [status, setStatus] = useState<Status>("bereit");

  async function absenden(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sendet");
    const daten = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/widerruf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(daten),
      });
      setStatus(res.ok ? "ok" : "fehler");
    } catch {
      setStatus("fehler");
    }
  }

  if (status === "ok") {
    return (
      <div className="formular" role="status">
        <h3>{t.ok}</h3>
        <p style={{ margin: 0 }}>{t.okText}</p>
      </div>
    );
  }

  return (
    <form className="formular" onSubmit={absenden}>
      <label>
        {t.name}
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        {t.vertrag}
        <input name="vertrag" required aria-describedby="vertrag-hilfe" />
        <small id="vertrag-hilfe" style={{ fontWeight: 400, opacity: 0.75 }}>{t.vertragHilfe}</small>
      </label>
      <label>
        {t.email}
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <input type="hidden" name="sprache" value={en ? "en" : "de"} />
      <label className="honig" aria-hidden="true">
        Nicht ausfüllen
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <p className="hinweis" style={{ margin: 0 }}>
        {t.hinweis} <Link href="/datenschutz">{t.dse}</Link>.
      </p>
      {status === "fehler" ? (
        <div className="meldung meldung--fehler">
          {t.fehler} <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </div>
      ) : null}
      <button className="btn btn--primaer" type="submit" disabled={status === "sendet"} style={{ justifySelf: "start" }}>
        {status === "sendet" ? t.sendet : t.senden}
      </button>
    </form>
  );
}
