import Firmeninfo from "@/components/Firmeninfo";
import { adressen } from "@/sprache";
import Link from "next/link";
import type { Metadata } from "next";
import { ZAHLUNGSLINKS } from "@/zahlung";

export const metadata: Metadata = {
  alternates: adressen("/services"),
  title: "Preise und Angebote",
  description:
    "Starter Paket mit drei Coaching-Sessions für 200 € inklusive Geld-zurück-Garantie, Dating Paket mit Übungsdate, Gruppencoaching und Einzelsessions für 100 €. Ohne Abo, ohne Vertragsbindung.",
};

function Cta({ text = "Kennenlerngespräch vereinbaren", hell = false }: { text?: string; hell?: boolean }) {
  return (
    <Link href="/kennenlerngespraech" className={`btn ${hell ? "btn--primaer" : "btn--sekundaer"}`}>
      {text}
    </Link>
  );
}

function Buchen({ href, text = "Jetzt buchen", hell = false }: { href: string; text?: string; hell?: boolean }) {
  return (
    <a href={href} className={`btn ${hell ? "btn--primaer" : "btn--sekundaer"}`} target="_blank" rel="noopener noreferrer">
      {text}
    </a>
  );
}

export default function Services() {
  return (
    <>
      <Firmeninfo />
      {/* EINSTIEG */}
      <section className="section" style={{ paddingBottom: "2rem" }}>
        <div className="container">
          <span className="tag">Preise und Angebote</span>
          <h1>
            Was kostet <span className="akzent">das Ganze?</span>
          </h1>
          <hr className="strich" />
          <p className="lead">
            Ich will, dass du genau weißt, worauf du dich einlässt. Deshalb gibt es bei mir keine Abos, keine
            Verträge und keine versteckten Kosten. Du suchst dir aus, was gerade zu dir passt.
          </p>
          <p className="lead">Und wenn du unsicher bist: Das Kennenlerngespräch ist kostenlos. Du kannst direkt hier buchen und sicher über Stripe bezahlen, oder wir sprechen erst und ich schicke dir danach den Link.</p>
          <p className="hinweis">Alle Preise sind Endpreise. Als Kleinunternehmer berechne ich gemäß § 19 UStG keine Umsatzsteuer. Infos zu deinem <Link href="/widerruf">Widerrufsrecht</Link>.</p>
        </div>
      </section>

      {/* STARTER + EINZELSTUNDE */}
      <section className="section" style={{ paddingTop: "1.5rem" }}>
        <div className="container grid-2" style={{ alignItems: "stretch" }}>
          <div id="starter-paket" className="angebot preis-karte preis-karte--hervor">
            <span className="badge">Für den Einstieg</span>
            <h2 className="karten-titel">Starter Paket</h2>
            <div className="preis">
              200 € <small>für 3 Sessions</small>
            </div>
            <p style={{ opacity: 0.85 }}>mit Geld-zurück-Garantie</p>
            <p>
              Drei Sessions, in denen wir uns anschauen, wo du stehst und wo du hinwillst. Nicht nur Theorie: Wir
              nehmen echte Situationen aus deinem Leben auseinander und probieren erste Übungen gemeinsam aus.
            </p>
            <ul className="haken">
              <li>Wir klären deine Ziele und deine aktuelle Situation.</li>
              <li>Wir finden heraus, was dich beim Dating bisher zurückhält.</li>
              <li>Wir arbeiten an einer konkreten Situation, zum Beispiel Ansprechen, Chatten oder das Date selbst.</li>
              <li>Du bekommst zwischen den Sessions eine kleine Aufgabe zum Ausprobieren.</li>
            </ul>
            <p>
              <strong>Meine Garantie:</strong> Wenn du nach den drei Sessions nicht zufrieden bist, bekommst du dein
              Geld zurück. Ohne Diskussion. Auch wenn wir alle drei Sessions zusammen gearbeitet haben.
            </p>
            <div className="btn-reihe">
              <Buchen hell href={ZAHLUNGSLINKS.starter} text="Starter Paket buchen" />
              <Cta text="Erst kennenlernen" />
            </div>
          </div>

          <div id="einzelstunde" className="angebot preis-karte">
            <span className="tag">Danach</span>
            <h2 className="karten-titel">Einzelsession</h2>
            <div className="preis">
              100 € <small>pro Session</small>
            </div>
            <p className="hinweis">Für alle, die dranbleiben wollen.</p>
            <p>
              Dating lernt man nicht an einem Wochenende. Genauso wenig wie Tanzen. Mit Einzelsessions machen wir da
              weiter, wo du gerade stehst. Session für Session, in deinem Tempo.
            </p>
            <ul className="haken">
              <li>Keine Vertragsbindung</li>
              <li>Keine Mindestanzahl an Terminen</li>
              <li>Jede Session wird einzeln abgerechnet</li>
              <li>Pause machen? Jederzeit okay.</li>
            </ul>
            <div className="btn-reihe">
              <Buchen hell href={ZAHLUNGSLINKS.einzelsession} text="Sessions buchen" />
              <Cta />
            </div>
          </div>
        </div>
      </section>

      {/* BUDDY */}
      <section className="section" style={{ paddingTop: 0, paddingBottom: "2.5rem" }}>
        <div className="container">
          <p id="buddy" className="angebot buddy-zeile">
            <span aria-hidden="true">🤝</span>
            <span>
              <strong>Buddy-System, +20 %:</strong> Beim Starter Paket und bei Einzelsessions kannst du einen Freund
              mitbringen. Sein Blick von außen ist oft Gold wert. Beim Bezahlen setzt du dafür einfach ein Häkchen.
            </span>
          </p>
        </div>
      </section>

      {/* DATING PAKET */}
      <section className="section section--dunkel dp-alt">
        <div className="container grid-2" style={{ alignItems: "start" }}>
          <div>
            <span className="tag">Üben, bevor es zählt</span>
            <h2>Dating Paket</h2>
            <hr className="strich" />
            <p className="lead">
              Reden und Analysieren ist gut. Aber irgendwann muss man es auch ausprobieren. Am besten dort, wo nichts
              auf dem Spiel steht.
            </p>
            <ol className="ablauf">
              <li>
                <span><strong>Vorbesprechung mit mir.</strong> Was willst du üben? Worauf achten wir? Wir legen fest, wie
                das Date laufen soll.</span>
              </li>
              <li>
                <span><strong>Das Übungsdate.</strong> Du triffst eine meiner Kolleginnen und führst ein möglichst
                natürliches Gespräch. Oder ihr spielt gezielt Situationen durch.</span>
              </li>
              <li>
                <span><strong>Debriefing mit mir.</strong> Wir gehen alles durch: Was lief gut, was probierst du beim
                nächsten Mal anders?</span>
              </li>
            </ol>
            <p className="hinweis" style={{ marginTop: "1.2rem" }}>
              Es geht um Rollenspiel und gezieltes Üben. Nicht um Matchmaking und nicht um echte Dates.
            </p>
          </div>
          <div id="dating-paket" className="angebot preis-karte preis-karte--spannend">
            <span className="badge">Besonders spannend</span>
            <h3>Zwei Varianten</h3>
            <p className="hinweis">Wie beim Klettern: mit Sicherung oder ohne.</p>
            <div className="optionen">
              <div className="option">
                <h4>Top Rope</h4>
                <div className="option__preis">360 €</div>
                <p style={{ margin: 0 }}>Ich bin beim Übungsdate dabei, gebe dir direkt Feedback und greife ein, wenn du hängst.</p>
                <Buchen href={ZAHLUNGSLINKS.topRope} text="Top Rope buchen" />
              </div>
              <div className="option">
                <h4>Free Solo</h4>
                <div className="option__preis">260 €</div>
                <p style={{ margin: 0 }}>Nur du und meine Kollegin. Näher an der echten Situation. Das Feedback kommt danach.</p>
                <Buchen href={ZAHLUNGSLINKS.freeSolo} text="Free Solo buchen" />
              </div>
            </div>
            <p className="hinweis">Vorbesprechung und Debriefing mit mir sind in beiden Varianten enthalten.</p>
            <Cta hell text="Dating Paket anfragen" />
          </div>
        </div>
      </section>

      {/* GRUPPE */}
      <section className="section">
        <div className="container grid-2" style={{ alignItems: "center" }}>
          <div id="alle-fuer-einen" className="angebot preis-karte preis-karte--hervor">
            <span className="tag">Für Gruppen von 3 bis 10 Personen</span>
            <h2 className="karten-titel">Alle für einen</h2>
            <div className="preis">
              ab 200 € <small>ab 3 Personen</small>
            </div>
            <p style={{ opacity: 0.85 }}>200 € für 3 Personen, + 10 € für jede weitere. Die Zahl weiterer Personen wählst du beim Bezahlen.</p>
            <p>
              Ihr seid ein paar Freunde, eine WG oder ein Team, und das Thema Dating beschäftigt euch alle? Dann
              machen wir das zusammen.
            </p>
            <p>
              Ihr könnt vorher ein Thema anfragen, zum Beispiel Ansprechen, Online-Dating oder das erste Date. Oder
              wir lassen es offen und schauen, was euch gerade beschäftigt.
            </p>
            <div className="btn-reihe">
              <Buchen hell href={ZAHLUNGSLINKS.gruppe} text="Für eure Gruppe buchen" />
              <Cta text="Gruppe anfragen" />
            </div>
          </div>
          <div>
            <h2>Gemeinsam lernt es sich leichter</h2>
            <p className="lead">
              Wenn die anderen dieselben Fragen haben, fällt das Fragen gleich leichter. Und man lacht mehr dabei.
            </p>
            <p>
              Rechenbeispiel: Zu dritt zahlt ihr 200 €. Zu fünft sind es 220 €, zu zehnt 270 €. Wie ihr das unter euch
              aufteilt, ist eure Sache.
            </p>
          </div>
        </div>
      </section>

      {/* INDIVIDUELL */}
      <section className="section section--creme">
        <div className="container">
          <div id="individuell" className="angebot">
            <span className="tag">Individuelle Angebote</span>
            <h2>Du brauchst etwas anderes?</h2>
            <hr className="strich" />
            <p className="lead">Kein Problem. Sprich mich an, und wir finden etwas, das passt. Zum Beispiel:</p>
            <div className="grid-3" style={{ marginTop: "1.5rem", alignItems: "stretch" }}>
              <div className="karte">
                <h3>Infield Coaching</h3>
                <p style={{ marginBottom: 0 }}>
                  Wir gehen zusammen raus. Ich zeige dir, wie ich Gespräche anfange. Dann probierst du es selbst, und ich gebe dir direkt Feedback.
                </p>
              </div>
              <div className="karte">
                <h3>Live-Support</h3>
                <p style={{ marginBottom: 0 }}>
                  Du sitzt vor einer Nachricht und weißt nicht weiter? Schreib mir per WhatsApp, und ich antworte, so
                  schnell ich kann.
                </p>
              </div>
              <div className="karte">
                <h3>Etwas ganz anderes?</h3>
                <p style={{ marginBottom: 0 }}>
                  Egal, wo deine Schwierigkeiten liegen: Sprich mit mir, und wir finden eine Lösung.
                </p>
              </div>
            </div>
            <p className="hinweis" style={{ marginTop: "1.2rem" }}>Preis und Umfang besprechen wir vorher.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section--dunkel">
        <div className="container cta">
          <h2>Noch Fragen?</h2>
          <p className="lead">
            Lass uns erst einmal unverbindlich reden. Was stellst du dir vor? Passt mein Coaching zu dir? Du musst
            dich zu nichts verpflichten.
          </p>
          <div className="btn-reihe">
            <Link href="/kennenlerngespraech" className="btn btn--primaer">
              Kennenlerngespräch vereinbaren
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
