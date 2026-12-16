"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

export default function Header() {
  const [offen, setOffen] = useState(false);
  const pfad = usePathname();

  return (
    <header className="header">
      <div className="container header__inner">
        <Logo orte />
        <button
          className="menu-btn"
          aria-label={offen ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={offen}
          onClick={() => setOffen(!offen)}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {offen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        <nav className={`nav ${offen ? "offen" : ""}`} onClick={() => setOffen(false)} key={pfad}>
          <Link href="/services">Preise und Angebote</Link>
          <Link href="/about">Über mich</Link>
          <Link href="/kennenlerngespraech" className="btn btn--primaer">
            Kennenlerngespräch
          </Link>
        </nav>
      </div>
    </header>
  );
}
