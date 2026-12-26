"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// Handy: schwebender Button unten. Sichtbar, solange der Button im Hero nicht zu sehen ist,
// und ausgeblendet am Footer, damit er die Rechtslinks nicht verdeckt.
// Auf /en hat der Hinweis „Trouble dating in Germany?“ Vorrang (siehe .schwebe-cta in globals.css).
export default function SchwebeCta({ en = false }: { en?: boolean }) {
  const [heroSichtbar, setHeroSichtbar] = useState(true);
  const [footerSichtbar, setFooterSichtbar] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".hero .btn-reihe");
    const footer = document.querySelector(".footer");
    const io = new IntersectionObserver((eintraege) => {
      for (const e of eintraege) {
        if (e.target === hero) setHeroSichtbar(e.isIntersecting);
        if (e.target === footer) setFooterSichtbar(e.isIntersecting);
      }
    });
    // EN: erst nach dem Hinweis starten (kommt nach 1,5 s), sonst blitzt der Button kurz auf
    const t = setTimeout(() => {
      if (hero) io.observe(hero);
      if (footer) io.observe(footer);
    }, en ? 1700 : 0);
    return () => {
      clearTimeout(t);
      io.disconnect();
    };
  }, [en]);

  const an = !heroSichtbar && !footerSichtbar;
  return (
    <div className={`schwebe-cta${an ? " schwebe-cta--an" : ""}`}>
      <Link href={en ? "/en/free-call" : "/kennenlerngespraech"} className="btn btn--primaer">
        {en ? "Book a free intro call" : "Kostenloses Kennenlerngespräch"}
      </Link>
    </div>
  );
}
