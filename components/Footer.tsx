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
          <a
            href="https://www.instagram.com/niceguysdatingacademy/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__insta"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            @niceguysdatingacademy
          </a>
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
          <Link href="/agb">AGB</Link>
        </nav>
        <span className="footer__copy">© {new Date().getFullYear()} {SITE.name}</span>
      </div>
    </footer>
  );
}
