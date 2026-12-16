import Link from "next/link";
import { ANGEBOTE, ANGEBOTE_EN } from "@/angebote";

export default function AngebotsLeiste({ en = false }: { en?: boolean }) {
  const liste = en ? ANGEBOTE_EN : ANGEBOTE;
  const basis = en ? "/en/services" : "/services";
  return (
    <section className="leiste" aria-labelledby="leiste-titel">
      <div className="container leiste__kopf">
        <div>
          <span className="tag">{en ? "Packages" : "Angebote"}</span>
          <h2 id="leiste-titel">{en ? "Pick how you want to start" : "Such dir aus, wie du starten willst"}</h2>
        </div>
        <Link href={basis} className="leiste__alle">
          {en ? "All details →" : "Alle Details →"}
        </Link>
      </div>
      <div className="leiste__spur" tabIndex={0} aria-label={en ? "Packages, scroll sideways" : "Angebote, seitlich scrollbar"}>
        {liste.map((a) => (
          <Link
            key={a.id}
            href={`${basis}#${a.id}`}
            className={`mini-karte ${a.hervorgehoben ? "mini-karte--hervor" : ""}`}
          >
            {a.band ? <span className="mini-karte__band">{a.band}</span> : null}
            <h3>{a.name}</h3>
            <div className="mini-karte__preis">
              {a.preis}
              {a.preisZusatz ? <small> {a.preisZusatz}</small> : null}
            </div>
            <p>{a.kurz}</p>
            {a.buddy ? <span className="mini-karte__buddy">{en ? "Bring a buddy" : "Buddy möglich"}</span> : null}
            <span className="mini-karte__mehr">{en ? "Learn more →" : "Mehr erfahren →"}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
