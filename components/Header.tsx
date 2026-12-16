"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { gegenstueck, istEnglisch } from "@/sprache";

export default function Header() {
  const [offen, setOffen] = useState(false);
  const [fremd, setFremd] = useState(false);
  const pfad = usePathname();
  const en = istEnglisch(pfad);
  const anderer = gegenstueck(pfad);

  // Hinweis für Besucher, deren Browser nicht auf Deutsch eingestellt ist. Es wird nichts gespeichert.
  useEffect(() => {
    const sprachen = navigator.languages?.length ? navigator.languages : [navigator.language];
    setFremd(!sprachen.some((s) => s?.toLowerCase().startsWith("de")));
  }, []);

  const umschalter = (
    <Link href={anderer} className="sprache" hrefLang={en ? "de" : "en"} lang={en ? "de" : "en"}>
      {en ? "Deutsch" : "English"}
    </Link>
  );

  return (
    <>
      {!en && fremd ? (
        <div className="sprach-hinweis" lang="en">
          <div className="container">
            New in Germany? This site is also available in English. <Link href={anderer}>Switch to English →</Link>
          </div>
        </div>
      ) : null}
      <header className="header">
        <div className="container header__inner">
          <Logo href={en ? "/en" : "/"} />
          <div className="header__rechts">
            <span className="sprache--mobil">{umschalter}</span>
            <button
              className="menu-btn"
              aria-label={en ? (offen ? "Close menu" : "Open menu") : offen ? "Menü schließen" : "Menü öffnen"}
              aria-expanded={offen}
              onClick={() => setOffen(!offen)}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {offen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
          <nav className={`nav ${offen ? "offen" : ""}`} onClick={() => setOffen(false)} key={pfad}>
            {en ? (
              <>
                <Link href="/en/services">Prices and packages</Link>
                <Link href="/en/about">About me</Link>
                <span className="sprache--desktop">{umschalter}</span>
                <Link href="/en/free-call" className="btn btn--primaer">
                  Free intro call
                </Link>
              </>
            ) : (
              <>
                <Link href="/services">Preise und Angebote</Link>
                <Link href="/about">Über mich</Link>
                <span className="sprache--desktop">{umschalter}</span>
                <Link href="/kennenlerngespraech" className="btn btn--primaer">
                  Kennenlerngespräch
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>
    </>
  );
}
