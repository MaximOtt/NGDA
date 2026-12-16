import Link from "next/link";
import Logo from "./Logo";
import { SITE } from "@/lib";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Logo hell />
            <p style={{ marginTop: "1rem", opacity: 0.8, maxWidth: "34ch" }}>
              Dating-Coaching für ehrliche, reflektierte Typen. Online oder in Ulm und München.
            </p>
          </div>
          <div style={{ display: "grid", gap: "0.6rem" }}>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <Link href="/kennenlerngespraech">Kennenlerngespräch vereinbaren</Link>
          </div>
        </div>
        <div className="footer__unten footer__links">
          <span>© {new Date().getFullYear()} {SITE.name}</span>
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
          <Link href="/agb">AGB</Link>
        </div>
      </div>
    </footer>
  );
}
