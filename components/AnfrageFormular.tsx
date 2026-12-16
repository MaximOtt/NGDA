"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE } from "@/lib";

type Status = "bereit" | "sendet" | "ok" | "fehler";

const T = {
  de: {
    danke: "Danke für deine Nachricht!",
    dankeText: "Ich melde mich in den nächsten Tagen mit ein paar Terminvorschlägen bei dir.",
    email: "E-Mail *",
    telefon: "Telefon (optional)",
    zeit: "Wann passt es dir in den nächsten Tagen?",
    wer: "Wer bist du?",
    ziel: "Was ist dein Ziel?",
    zustimmung: "Ich bin einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage verwendet werden. Mehr dazu in der",
    dse: "Datenschutzerklärung",
    fehler: "Das hat leider nicht geklappt. Schreib mir gerne direkt an",
    sendet: "Wird gesendet …",
    senden: "Anfrage senden",
  },
  en: {
    danke: "Thanks for your message!",
    dankeText: "I'll get back to you within the next few days with a few possible times.",
    email: "Email *",
    telefon: "Phone (optional)",
    zeit: "When would suit you in the next few days?",
    wer: "Who are you?",
    ziel: "What's your goal?",
    zustimmung: "I agree that my details will be used to handle my request. More in the",
    dse: "privacy policy (German)",
    fehler: "Sorry, that didn't work. Feel free to email me directly at",
    sendet: "Sending …",
    senden: "Send request",
  },
};

export default function AnfrageFormular({ en = false }: { en?: boolean }) {
  const t = en ? T.en : T.de;
  const [status, setStatus] = useState<Status>("bereit");
  const [grund, setGrund] = useState("");

  async function absenden(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sendet");
    const daten = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/anfrage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(daten),
      });
      if (!res.ok) setGrund((await res.json().catch(() => ({})))?.grund ?? `http-${res.status}`);
      setStatus(res.ok ? "ok" : "fehler");
    } catch {
      setStatus("fehler");
    }
  }

  if (status === "ok") {
    return (
      <div className="formular">
        <h3>{t.danke}</h3>
        <p style={{ margin: 0 }}>
          {t.dankeText}
        </p>
      </div>
    );
  }

  return (
    <form className="formular" onSubmit={absenden}>
      <div className="zeile">
        <label>
          Name *
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          {t.email}
          <input name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      <label>
        {t.telefon}
        <input name="telefon" type="tel" autoComplete="tel" />
      </label>
      <label>
        {t.zeit}
        <textarea name="zeit" rows={2} />
      </label>
      <label>
        {t.wer}
        <textarea name="wer" />
      </label>
      <label>
        {t.ziel}
        <textarea name="ziel" />
      </label>
      <input type="hidden" name="sprache" value={en ? "en" : "de"} />
      <label className="honig" aria-hidden="true">
        Nicht ausfüllen
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="check">
        <input type="checkbox" name="datenschutz" required />
        <span>
          {t.zustimmung} <Link href="/datenschutz">{t.dse}</Link>. *
        </span>
      </label>
      {status === "fehler" ? (
        <div className="meldung meldung--fehler">
          {t.fehler}{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          {grund ? <small style={{ display: "block", opacity: 0.6, marginTop: "0.4rem" }}>Code: {grund}</small> : null}
        </div>
      ) : null}
      <button className="btn btn--primaer" type="submit" disabled={status === "sendet"} style={{ justifySelf: "start" }}>
        {status === "sendet" ? t.sendet : t.senden}
      </button>
    </form>
  );
}
