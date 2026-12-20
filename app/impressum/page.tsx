import { adressen } from "@/sprache";
import type { Metadata } from "next";
import { SITE } from "@/lib";

export const metadata: Metadata = {
  alternates: adressen("/impressum"),
  title: "Impressum", robots: { index: false },
};

export default function Impressum() {
  return (
    <section className="section">
      <div className="container recht">
        <h1>Impressum</h1>
        <hr className="strich" />
        <h2>Angaben gemäß § 5 DDG</h2>
        <p>
          Maxim Ott
          <br />
          Parlerstraße 11
          <br />
          89077 Ulm
          <br />
          Deutschland
        </p>
        <h2>Kontakt</h2>
        <p>
          E-Mail: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
        <h2>Bildnachweis</h2>
        <p>Die Illustrationen auf dieser Website wurden mit Hilfe von KI (ChatGPT) erstellt.</p>
      </div>
    </section>
  );
}
