import Link from "next/link";
import { ANGEBOTE } from "@/angebote";

export default function AngebotsLeiste() {
  return (
    <section className="leiste" aria-labelledby="leiste-titel">
      <div className="container leiste__kopf">
        <div>
          <span className="tag">Angebote</span>
          <h2 id="leiste-titel">Such dir aus, wie du starten willst</h2>
        </div>
        <Link href="/services" className="leiste__alle">
          Alle Details →
        </Link>
      </div>
      <div className="leiste__spur" tabIndex={0} aria-label="Angebote, seitlich scrollbar">
        {ANGEBOTE.map((a) => (
          <Link
            key={a.id}
            href={`/services#${a.id}`}
            className={`mini-karte ${a.hervorgehoben ? "mini-karte--hervor" : ""}`}
          >
            {a.hervorgehoben ? <span className="mini-karte__band">Für den Einstieg</span> : null}
            <h3>{a.name}</h3>
            <div className="mini-karte__preis">
              {a.preis}
              {a.preisZusatz ? <small> {a.preisZusatz}</small> : null}
            </div>
            <p>{a.kurz}</p>
            {a.buddy ? <span className="mini-karte__buddy">Buddy möglich</span> : null}
            <span className="mini-karte__mehr">Mehr erfahren →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
