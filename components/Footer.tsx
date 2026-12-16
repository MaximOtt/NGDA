import Link from "next/link";
import { SITE } from "@/lib";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__zeile">
        <Link href="/" aria-label="Zur Startseite" className="footer__icon">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo/icon-cremeweiss.svg" alt="" width={40} height={40} />
        </Link>
        <nav className="footer__links" aria-label="Rechtliches">
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
          <Link href="/agb">AGB</Link>
        </nav>
        <span className="footer__copy">© {new Date().getFullYear()} {SITE.name}</span>
      </div>
    </footer>
  );
}
