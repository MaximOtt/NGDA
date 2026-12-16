import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Preise und Angebote",
  description:
    "Starter Paket mit drei Coachingstunden für 200 € inklusive Geld-zurück-Garantie, Dating Paket mit Übungsdate, Gruppencoaching und Einzelstunden für 100 €. Ohne Abo, ohne Vertragsbindung.",
};

function Cta({ text = "Kennenlerngespräch vereinbaren", hell = false }: { text?: string; hell?: boolean }) {
  return (
    <Link href="/kennenlerngespraech" className={`btn ${hell ? "btn--primaer" : "btn--sekundaer"}`}>
      {text}
    </Link>
  );
}

export default function Services() {
  return (
    <>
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
          <p className="lead">Und wenn du unsicher bist: Das Kennenlerngespräch ist kostenlos.</p>
        </div>
      </section>

      {/* STARTER + EINZELSTUNDE */}
      <section className="section" style={{ paddingTop: "1.5rem" }}>
        <div className="container grid-2" style={{ alignItems: "stretch" }}>
          <div id="starter-paket" className="angebot preis-karte preis-karte--hervor">
            <span className="badge">Für den Einstieg</span>
            <h2 style={{ fontSize: "1.8rem", margin: 0 }}>Starter Paket</h2>
            <div className="preis">
              200 € <small>für 3 Stunden</small>
            </div>
            <p style={{ opacity: 0.85 }}>mit Geld-zurück-Garantie</p>
            <p>
              Drei Stunden, in denen wir uns anschauen, wo du stehst und wo du hinwillst. Nicht nur Theorie: Wir
              nehmen echte Situationen aus deinem Leben auseinander und probieren erste Übungen gemeinsam aus.
            </p>
            <ul className="haken">
              <li>Wir klären deine Ziele und deine aktuelle Situation.</li>
              <li>Wir finden heraus, was dich beim Dating bisher zurückhält.</li>
              <li>Wir arbeiten an einer konkreten Situation, zum Beispiel Ansprechen, Chatten oder das Date selbst.</li>
              <li>Du bekommst zwischen den Stunden eine kleine Aufgabe zum Ausprobieren.</li>
            </ul>
            <p>
              <strong>Meine Garantie:</strong> Wenn du nach den drei Stunden nicht zufrieden bist, bekommst du dein
              Geld zurück. Ohne Diskussion. Auch wenn wir alle drei Stunden zusammen gearbeitet haben.
            </p>
            <Cta hell text="Mit dem Starter Paket loslegen" />
          </div>

          <div id="einzelstunde" className="angebot preis-karte">
            <span className="tag">Danach</span>
            <h2 style={{ fontSize: "1.8rem", margin: 0 }}>Einzelstunde</h2>
            <div className="preis">
              100 € <small>pro Stunde</small>
            </div>
            <p className="hinweis">Für alle, die dranbleiben wollen.</p>
            <p>
              Dating lernt man nicht an einem Wochenende. Genauso wenig wie Tanzen. Mit Einzelstunden machen wir da
              weiter, wo du gerade stehst. Stunde für Stunde, in deinem Tempo.
            </p>
            <ul className="haken">
              <li>Keine Vertragsbindung</li>
              <li>Keine Mindestanzahl an Terminen</li>
              <li>Jede Stunde wird einzeln abgerechnet</li>
              <li>Pause machen? Jederzeit okay.</li>
            </ul>
            <Cta />
          </div>
        </div>
      </section>

      {/* BUDDY */}
      <section className="section" style={{ paddingTop: 0, paddingBottom: "2.5rem" }}>
        <div className="container">
          <p id="buddy" className="angebot buddy-zeile">
            <span aria-hidden="true">🤝</span>
            <span>
              <strong>Buddy-System, +20 %:</strong> Beim Starter Paket und bei Einzelstunden kannst du einen Freund
              mitbringen. Sein Blick von außen ist oft Gold wert.
            </span>
          </p>
        </div>
      </section>

      {/* DATING PAKET */}
      <section id="dating-paket" className="section section--terra angebot dp">
        <div className="container">
          <div className="dp__kopf">
            <span className="badge dp__badge">Besonders spannend</span>
            <span className="tag">Üben, bevor es zählt</span>
            <h2>Dating Paket</h2>
            <div className="dp__ab">ab <strong>260 €</strong></div>
            <p className="lead">
              Reden und Analysieren ist gut. Aber irgendwann muss man es auch ausprobieren. Am besten dort, wo nichts
              auf dem Spiel steht.
            </p>
          </div>

          <ol className="dp__schritte">
            <li>
              <span className="dp__nr">1</span>
              <h3>Vorbesprechung</h3>
              <p>Mit mir. Was willst du üben? Worauf achten wir? Wir legen fest, wie das Date laufen soll.</p>
            </li>
            <li>
              <span className="dp__nr">2</span>
              <h3>Das Übungsdate</h3>
              <p>Du triffst eine meiner Kolleginnen und führst ein möglichst natürliches Gespräch. Oder ihr spielt gezielt Situationen durch.</p>
            </li>
            <li>
              <span className="dp__nr">3</span>
              <h3>Debriefing</h3>
              <p>Mit mir. Wir gehen alles durch: Was lief gut, was probierst du beim nächsten Mal anders?</p>
            </li>
          </ol>

          <p className="dp__metapher">Zwei Varianten. Wie beim Klettern: mit Sicherung oder ohne.</p>
          <div className="dp__varianten">
            <div className="dp__variante">
              <h3>Top Rope</h3>
              <div className="dp__preis">360 €</div>
              <p>Ich bin beim Übungsdate dabei, gebe dir direkt Feedback und greife ein, wenn du hängst.</p>
              <Cta text="Top Rope anfragen" />
            </div>
            <div className="dp__variante">
              <h3>Free Solo</h3>
              <div className="dp__preis">260 €</div>
              <p>Nur du und meine Kollegin. Näher an der echten Situation. Das Feedback kommt danach.</p>
              <Cta text="Free Solo anfragen" />
            </div>
          </div>
          <p className="dp__hinweis">
            Vorbesprechung und Debriefing sind in beiden Varianten enthalten. Es geht um Rollenspiel und gezieltes Üben.
            Nicht um Matchmaking und nicht um echte Dates.
          </p>
        </div>
      </section>

      {/* GRUPPE */}
      <section className="section">
        <div className="container grid-2" style={{ alignItems: "center" }}>
          <div id="alle-fuer-einen" className="angebot preis-karte preis-karte--hervor">
            <span className="tag">Für Gruppen von 3 bis 10 Personen</span>
            <h2 style={{ fontSize: "1.8rem", margin: 0 }}>Alle für einen</h2>
            <div className="preis">
              ab 200 € <small>ab 3 Personen</small>
            </div>
            <p style={{ opacity: 0.85 }}>200 € für 3 Personen, + 10 € für jede weitere</p>
            <p>
              Ihr seid ein paar Freunde, eine WG oder ein Team, und das Thema Dating beschäftigt euch alle? Dann
              machen wir das zusammen.
            </p>
            <p>
              Ihr könnt vorher ein Thema anfragen, zum Beispiel Ansprechen, Online-Dating oder das erste Date. Oder
              wir lassen es offen und schauen, was euch gerade beschäftigt.
            </p>
            <Cta hell text="Gruppe anfragen" />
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
            <div className="grid-2" style={{ marginTop: "1.5rem", alignItems: "stretch" }}>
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
