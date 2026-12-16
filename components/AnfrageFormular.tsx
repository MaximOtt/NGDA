"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE } from "@/lib";

type Status = "bereit" | "sendet" | "ok" | "fehler";

export default function AnfrageFormular() {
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
        <h3>Danke für deine Nachricht!</h3>
        <p style={{ margin: 0 }}>
          Ich melde mich in den nächsten Tagen mit ein paar Terminvorschlägen bei dir.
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
          E-Mail *
          <input name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      <label>
        Telefon (optional)
        <input name="telefon" type="tel" autoComplete="tel" />
      </label>
      <label>
        Wann passt es dir in den nächsten Tagen?
        <textarea name="zeit" rows={2} />
      </label>
      <label>
        Wer bist du?
        <textarea name="wer" />
      </label>
      <label>
        Was ist dein Ziel?
        <textarea name="ziel" />
      </label>
      <label className="honig" aria-hidden="true">
        Nicht ausfüllen
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="check">
        <input type="checkbox" name="datenschutz" required />
        <span>
          Ich bin einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage verwendet werden. Mehr dazu in
          der <Link href="/datenschutz">Datenschutzerklärung</Link>. *
        </span>
      </label>
      {status === "fehler" ? (
        <div className="meldung meldung--fehler">
          Das hat leider nicht geklappt. Schreib mir gerne direkt an{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          {grund ? <small style={{ display: "block", opacity: 0.6, marginTop: "0.4rem" }}>Code: {grund}</small> : null}
        </div>
      ) : null}
      <button className="btn btn--primaer" type="submit" disabled={status === "sendet"} style={{ justifySelf: "start" }}>
        {status === "sendet" ? "Wird gesendet …" : "Anfrage senden"}
      </button>
    </form>
  );
}
