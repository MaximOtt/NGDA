import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Preise und Angebote",
  description:
    "Die ersten drei Coachingstunden für 199 € mit Zufriedenheitsgarantie, danach 99 € pro Stunde. Keine Abos, keine Vertragsbindung.",
};

export default function Services() {
  return (
    <>
      <section className="section">
        <div className="container">
          <span className="tag">Preise und Angebote</span>
          <h1>
            Was kostet <span className="akzent">das Ganze?</span>
          </h1>
          <hr className="strich" />
          <p className="lead">
            Ich will, dass du genau weißt, worauf du dich einlässt. Deshalb gibt es bei mir keine teuren
            Komplettpakete, keine Abos und keine langfristigen Verpflichtungen.
          </p>
          <p className="lead">
            Du weißt von Anfang an, was es kostet. Für die ersten drei Stunden zahlst du einmalig 199 €. Wenn du
            nicht zufrieden bist, bekommst du dein Geld zurück, auch wenn wir bereits alle drei Stunden
            miteinander gearbeitet haben.
          </p>

          <div className="grid-2" style={{ alignItems: "stretch", marginTop: "3rem" }}>
            <div className="preis-karte preis-karte--hervor">
              <span className="tag">Der Einstieg</span>
              <h3>Die ersten drei Stunden</h3>
              <div className="preis">
                199 € <small>einmalig</small>
              </div>
              <p style={{ opacity: 0.85 }}>inklusive Zufriedenheitsgarantie</p>
              <p>
                Die ersten drei Stunden bilden den Einstieg in unsere gemeinsame Arbeit. Wir schauen uns an, wo
                du gerade stehst, was du bisher ausprobiert hast und an welchen konkreten Situationen du
                arbeiten möchtest.
              </p>
              <p>
                Dabei geht es nicht nur um Theorie. Wir analysieren echte Situationen, besprechen mögliche
                nächste Schritte und probieren erste Übungen gemeinsam aus.
              </p>
              <Link href="/kennenlerngespraech" className="btn btn--primaer">
                Kennenlerngespräch vereinbaren
              </Link>
            </div>
            <div className="preis-karte">
              <span className="tag">Danach</span>
              <h3>Einzelstunden</h3>
              <div className="preis">
                99 € <small>pro Stunde</small>
              </div>
              <p className="hinweis">Wenn du weitermachen möchtest, kostet jede weitere Stunde 99 €.</p>
              <ul className="haken">
                <li>Keine Vertragsbindung</li>
                <li>Keine Mindestanzahl an Terminen</li>
                <li>Keine verpflichtenden Folgetermine</li>
                <li>Jede Stunde wird einzeln abgerechnet</li>
              </ul>
              <p>
                Du entscheidest selbst, wann und wie oft wir uns treffen. Wenn du eine Pause machen möchtest, ist
                das genauso in Ordnung.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--creme">
        <div className="container grid-2" style={{ alignItems: "start" }}>
          <div>
            <span className="tag">Typischer Ablauf</span>
            <h2>So laufen die ersten drei Stunden ab</h2>
            <ol className="ablauf">
              <li>Wir klären deine Ziele und deine aktuelle Situation.</li>
              <li>Wir analysieren, was dich beim Dating bisher zurückhält.</li>
              <li>
                Wir arbeiten an einer konkreten Situation, zum Beispiel Ansprechen, Chatten oder wie man sich bei
                einem Date verhält.
              </li>
              <li>Du bekommst eine überschaubare Aufgabe, die du zwischen den Sitzungen ausprobieren kannst.</li>
              <li>
                Beim nächsten Treffen schauen wir uns gemeinsam an, was funktioniert hat und was du daraus
                gelernt hast.
              </li>
            </ol>
            <p style={{ marginTop: "1.5rem" }}>
              Am Ende der ersten drei Stunden hast du ein klares Verständnis dafür, woran du arbeiten kannst und
              welche nächsten Schritte für dich sinnvoll sind.
            </p>
          </div>
          <div className="karte">
            <span className="tag">Versprochen</span>
            <h3>Meine Zufriedenheitsgarantie</h3>
            <p>
              Wenn du nach den ersten drei Stunden nicht zufrieden bist, bekommst du dein Geld zurück. Ohne
              Diskussionen, auch wenn wir bereits alle drei Stunden miteinander gearbeitet haben.
            </p>
            <p style={{ marginBottom: 0 }}>Danach entscheidest du selbst, ob und wie du weitermachen möchtest.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="tag">Noch mehr Praxis</span>
          <h2>Ausprobieren statt nur reden</h2>
          <hr className="strich" />
          <p className="lead">
            Reden und Analysieren ist gut. Aber irgendwann muss man die Dinge auch ausprobieren. Dafür gibt es
            ein paar zusätzliche Möglichkeiten.
          </p>
          <p className="hinweis">
            Diese Angebote stehen dir nach den ersten drei Coachingstunden zur Verfügung. Sie hängen von meiner
            Verfügbarkeit und den jeweiligen Umständen ab.
          </p>
          <div className="grid-3" style={{ marginTop: "2.5rem", alignItems: "stretch" }}>
            <div className="preis-karte">
              <h3>Übungsdates</h3>
              <div className="preis" style={{ fontSize: "2rem" }}>
                59 € <small>pro Stunde</small>
              </div>
              <p>
                Manchmal hilft es, Dinge nicht nur zu besprechen, sondern direkt auszuprobieren. Bei einem
                persönlichen Treffen mit einer meiner Associates, auf Wunsch auch mit mir, kannst du
                verschiedene Situationen und Gesprächsverläufe üben:
              </p>
              <ul className="haken">
                <li>
                  <strong>Das Date durchspielen:</strong> Du führst ein möglichst natürliches Gespräch und bekommst
                  anschließend ausführliches Feedback.
                </li>
                <li>
                  <strong>Aktiv üben:</strong> Du probierst verschiedene Situationen aus, bekommst direkt Feedback
                  und kannst es gleich noch einmal versuchen.
                </li>
                <li>
                  <strong>Mit oder ohne mich:</strong> Je nachdem, was du üben möchtest, kann ich dabei sein und
                  dich unterstützen oder du übst direkt mit einer meiner Associates.
                </li>
              </ul>
              <p className="hinweis">
                Der Preis gilt für die Zeit meiner Associates. Dabei geht es um Rollenspiele und gezieltes Üben,
                nicht um Matchmaking oder echte Dates.
              </p>
            </div>
            <div className="preis-karte">
              <h3>Infield Coaching</h3>
              <div className="preis" style={{ fontSize: "2rem" }}>
                <small>Preis nach Absprache</small>
              </div>
              <p>Manchmal versteht man etwas am besten, wenn man es direkt in der Praxis erlebt.</p>
              <p>
                Wir gehen gemeinsam in eine reale soziale Umgebung, zum Beispiel in eine Bar, auf eine
                Veranstaltung oder auch in dein Fitnessstudio. Ich zeige dir bei Bedarf, wie ich auf Menschen
                zugehe und Gespräche beginne. Anschließend probierst du es selbst aus und bekommst direktes
                Feedback.
              </p>
              <p>
                So kannst du das Gelernte Schritt für Schritt in einer natürlichen Umgebung umsetzen. Gestaltung
                und Dauer stimmen wir individuell ab.
              </p>
            </div>
            <div className="preis-karte">
              <h3>Live-Support</h3>
              <div className="preis" style={{ fontSize: "2rem" }}>
                <small>Konditionen nach Absprache</small>
              </div>
              <p>
                Falls du gerade mal wirklich nicht weiter weißt, kannst du dich per WhatsApp melden und ich gebe
                dir, so bald ich kann, eine Antwort.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dunkel">
        <div className="container cta">
          <h2>Noch Fragen?</h2>
          <p className="lead">
            Wir können gerne erst einmal unverbindlich darüber sprechen, was du dir vorstellst und ob mein
            Coaching zu dir passt. Du musst dich zu nichts verpflichten.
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
