"use client";

import { useEffect, useRef, useState } from "react";

// Einmal pro Besuch: Wert lebt nur im Arbeitsspeicher (kein Cookie, kein Storage).
// Bei Navigation innerhalb der Seite bleibt er erhalten, ein Neuladen setzt ihn zurück.
let schonGezeigt = false;

export default function DatingHinweis({ ziel = "dating-in-germany" }: { ziel?: string }) {
  const [sichtbar, setSichtbar] = useState(false);
  const [weg, setWeg] = useState(false);
  const startY = useRef<number | null>(null);
  const [zug, setZug] = useState(0);

  useEffect(() => {
    if (schonGezeigt) return;
    schonGezeigt = true;
    const t = setTimeout(() => setSichtbar(true), 1500);
    // Verschwindet nach 7 Sekunden von selbst, damit der schwebende Button frei wird
    const ende = setTimeout(schliessen, 1500 + 7000);
    // Wer den Abschnitt schon selbst erreicht, braucht den Hinweis nicht mehr
    const abschnitt = document.getElementById(ziel);
    const io = abschnitt
      ? new IntersectionObserver(([e]) => e.isIntersecting && schliessen(), { threshold: 0.2 })
      : null;
    if (abschnitt && io) io.observe(abschnitt);
    return () => {
      clearTimeout(t);
      clearTimeout(ende);
      io?.disconnect();
    };
  }, [ziel]);

  function schliessen() {
    setWeg(true);
    setTimeout(() => setSichtbar(false), 350);
  }

  function hinspringen() {
    schliessen();
    document.getElementById(ziel)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (!sichtbar) return null;

  return (
    <div
      className={`dating-hinweis${weg ? " dating-hinweis--weg" : ""}`}
      style={zug > 0 ? { transform: `translate(-50%, ${zug}px)`, transition: "none" } : undefined}
      role="complementary"
      aria-label="Dating in Germany"
      onTouchStart={(e) => (startY.current = e.touches[0].clientY)}
      onTouchMove={(e) => {
        if (startY.current === null) return;
        setZug(Math.max(0, e.touches[0].clientY - startY.current));
      }}
      onTouchEnd={() => {
        if (zug > 40) schliessen();
        setZug(0);
        startY.current = null;
      }}
    >
      <button type="button" className="dating-hinweis__haupt" onClick={hinspringen}>
        <span className="dating-hinweis__frage">Trouble dating in Germany?</span>
        <span className="dating-hinweis__mehr">See what&apos;s different here ↓</span>
      </button>
      <button type="button" className="dating-hinweis__x" aria-label="Close" onClick={schliessen}>
        ×
      </button>
    </div>
  );
}
