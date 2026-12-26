import Firmeninfo from "@/components/Firmeninfo";
import Link from "next/link";
import Image from "next/image";
import Trenner from "@/components/Trenner";
import AngebotsLeiste from "@/components/AngebotsLeiste";
import SchwebeCta from "@/components/SchwebeCta";
import type { Metadata } from "next";
import { adressen } from "@/sprache";

export const metadata: Metadata = { alternates: adressen("/") };

const themen = [
  {
    titel: "Soziale Dynamiken verstehen",
    bild: { src: "/bilder/weinprobe.jpg", alt: "Menschen bei einer Weinprobe im Kreis um einen Tisch mit Weinflaschen, Gläsern und einem Spiel, von oben betrachtet." },
    text: [
      "Es gibt keinen Osterhasen, es gibt keine Zahnfee und es gibt keine Methode, mit der man jede Frau rumkriegt. Wichtiger als jede Routine ist es zu verstehen, wie Menschen ticken. Ob du es glaubst oder nicht, beide Geschlechter fühlen sich gleich einsam, nur haben sie unterschiedliche Probleme. Ich will dein Mindset so ändern, dass dir Flirten so leicht fällt, wie deine Kollegen nach der Uhrzeit zu fragen.",
    ],
      },
  {
    titel: "Selbstbewusst auftreten",
    bild: { src: "/bilder/strasse.jpg", alt: "Eine belebte Geschäftsstraße, in der Mitte ein Mann im Mantel mit Aktenkoffer, der selbstbewusst aussieht." },
    text: [
      "„Fake it ’till you make it“ wird unser Motto sein.",
      "Während wir zusammen arbeiten, wirst du merken, dass viele (oft negative) Dinge, die du über dich selbst vielleicht geglaubt hast, gar nicht stimmen. Auch wirst du erleben, dass die Welt ganz anders funktioniert als du dachtest, und dass das andere Geschlecht gar nicht so kompliziert und mysteriös ist. Durch diese Erlebnisse und viel Praxis wirst du fast automatisch selbstbewusster, und das nicht nur beim Flirten.",
    ],
  },
  {
    titel: "Attraktivität …",
    bild: { src: "/bilder/spiegel.jpg", alt: "Ein Mann in einem Anzug steht vor einem Spiegel und richtet seine Krawatte." },
    text: [
      "… ist mehr als Muskeln und ein flacher Bauch. Es ist auch dein Auftreten, deine Garderobe, dein Geruch und noch viel mehr. Mit ein paar einfachen Kniffen lässt sich viel verändern.",
    ],
      },
  {
    titel: "Gelegenheiten erkennen und ergreifen",
    bild: { src: "/bilder/aufzug.jpg", alt: "Ein Mann und eine Frau unterhalten sich im Aufzug." },
    text: [
      "Vielleicht siehst du jemanden auf der Straße. Vielleicht begegnet dir jemand beim Sport oder auf einer Veranstaltung. Oder vielleicht hält dir jemand die Tür auf, damit du die Bahn doch noch bekommst.",
      "Gelegenheiten, um jemand Neuen kennenzulernen, sind nicht nur magische Zufälle aus Märchenfilmen, sondern lassen sich täglich finden. Ich zeige dir, wie du lernst, sie zu erkennen und zu kreieren.",
    ],
  },
  {
    titel: "Der erste Kontakt",
    bild: { src: "/bilder/bibliothek.jpg", alt: "Ein Mann und eine Frau begrüßen sich in einer Bibliothek mit einem Handschlag." },
    text: [
      "Du siehst eine Person, die du ansprechen möchtest, und weißt nicht wie? Oder du hast ein Match auf einer App und bist völlig ratlos, was du sagen sollst? Keine Sorge, mit etwas Übung ist es gar nicht so schwer. Ich zeige dir die Übungen, die ich selbst benutzt habe, um meine Angst abzubauen, wir besprechen verschiedene Arten der „Opener“ und üben gemeinsam.",
    ],
      },
  {
    titel: "Kommunikation",
    bild: { src: "/bilder/sonnenschirm.jpg", alt: "Ein Mann und eine Frau sitzen zusammen unter einem Sonnenschirm und unterhalten sich flirtend." },
    zitate: [
      "Hilfe, was soll ich denn da jetzt drauf antworten?!",
      "Das hätte ich wohl besser nicht sagen sollen …",
      "Aber das hab ich doch gar nicht so gemeint!?",
    ],
    text: [
      "Wenn du solche Gedanken manchmal beim Schreiben oder auf einem Date hast, oder nicht weißt, was du mit der peinlichen Stille wieder mal anfangen sollst, kann ich dir sicher helfen. Du wirst zu einem interessanteren Gesprächspartner, egal ob beim Ansprechen, beim Chatten oder bei einem Date. Du lernst, spielerisch und charmant zu sein, ohne aufdringlich zu wirken.",
    ],
      },
  {
    titel: "Wie es weitergeht",
    bild: { src: "/bilder/paar-haus.jpg", alt: "Ein Paar verlässt ein Haus bei Sonnenuntergang, begleitet von Katzen, während eine Frau im Fenster zuschaut." },
    text: [
      "Du hattest das eine oder andere Date und hast ein gutes Gefühl. Aber wie geht es nun weiter? Keine Sorge, du musst nicht bis zur Hochzeit mit dem ersten Kuss warten. Ich helfe dir dabei, deinen eigenen Stil für die nächsten Schritte zu finden, ohne dabei aufdringlich zu werden.",
      "An dieser Stelle werden wir auch daran arbeiten, aus einem Flirt eine Beziehung zu entwickeln.",
    ],
      },
];

export const faqs = [
  {
    frage: "Wer steckt hinter der Nice Guys Dating Academy?",
    antwort: [
      "Ich, Maxim Ott. Physiker, Data Scientist und wahrscheinlich der nerdigste Dating-Coach Deutschlands. Ich coache nette, ehrliche Männer in Ulm, München und online, auf Deutsch und auf Englisch. Das Kennenlerngespräch ist kostenlos.",
    ],
  },
  {
    frage: "Wie läuft das Coaching ab?",
    antwort: [
      "Wir starten mit einem unverbindlichen Kennenlerngespräch, in dem wir deine aktuelle Situation und deine Ziele besprechen. Wenn wir beschließen, dass wir gut zusammenarbeiten können, erstellen wir gemeinsam einen individuellen Plan, der Einzelcoachings, praktische Übungen und fortlaufende Unterstützung beinhaltet.",
    ],
  },
  {
    frage: "Sehen wir uns immer live oder ist auch remote möglich?",
    antwort: [
      "Selbstverständlich können wir uns sowohl online als auch live treffen, vorausgesetzt, du wohnst nicht zu weit weg von Ulm oder München. Für manche Übungen wäre es besser, wenn wir uns persönlich treffen, aber darüber sprechen wir, wenn es so weit ist.",
    ],
  },
  {
    frage: "Ist es auch für Anfänger geeignet?",
    antwort: [
      "Auf jeden Fall! Egal, ob du neu im Dating bist oder auf deinen bisherigen Erfahrungen aufbauen möchtest, ich passe mich deinem Erfahrungsstand an.",
    ],
  },
  {
    frage: "Wie lange dauert es ungefähr?",
    antwort: [
      "NaCh zWei wOcHeN bISt dU EiN cAsAnOva!",
      "Das ist natürlich Quatsch. Klar kann ich dir alles, was ich weiß, an einem Wochenende sehr schnell zusammenfassen (das sind in etwa die Seminare, die viele Coaches anbieten), aber davon hast du nichts. Stell dir das wie bei einem Tanzkurs vor: Auch da geht man immer wieder hin, bis man das gewünschte Level erreicht hat, und lernt nicht alles an einem Wochenende. Realistisch solltest du einige Monate einplanen.",
    ],
  },
  {
    frage: "Hilfst du nur Männern?",
    antwort: [
      "Nein, ich lege mich da nicht kategorisch fest. Ich kenne die Probleme der Männer definitiv besser und habe mehr Erfahrung darin, Männer zu beraten, aber wenn du als Frau von meinem Profil so überzeugt bist, dass du es probieren willst: Ich werde mein Bestes geben!",
    ],
  },
  {
    frage: "Was, wenn ich zu beschäftigt für regelmäßige Sessions bin?",
    antwort: [
      "Ob du regelmäßige Sessions oder sporadische Einzelsessions möchtest, liegt ganz bei dir. Wir können uns also so häufig oder selten sehen, wie du möchtest. Allerdings empfehle ich, dass wir uns mindestens ein Mal im Monat sehen.",
    ],
  },
];

export default function Home() {
  return (
    <>
      <Firmeninfo />
      {/* HERO */}
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <span className="tag">Dating-Coaching für nette Jungs</span>
            <h1>
              Niemand schämt sich für einen <span className="akzent">Kochkurs</span>
            </h1>
            <hr className="strich" />
            <p className="lead">
              Wir nehmen Tanzstunden, gehen ins Fitnessstudio, buchen Sprachkurse. Aber wenn es ums Flirten,
              Ansprechen und Dating geht, soll man das irgendwie „von Natur aus“ können? Das ist Quatsch.
              Flirten ist eine Fähigkeit, und wie jede Fähigkeit kann man sie lernen. Ohne Macho-Gehabe, ohne
              auswendig gelernte Anmachsprüche. Auf deine Art.
            </p>
            <div className="btn-reihe">
              <Link href="/kennenlerngespraech" className="btn btn--primaer">
                Kostenloses Kennenlerngespräch
              </Link>
              <Link href="/about" className="btn btn--sekundaer nur-desktop">
                Wer ich bin
              </Link>
            </div>
          </div>
          <div className="hero__bild">
            <Image
              src="/bilder/maxim.jpg"
              alt="Maxim steht lächelnd mit verschränkten Armen draußen vor Bäumen."
              width={800}
              height={1000}
              priority
            />
            <Link href="/about" className="btn btn--primaer hero__ueber nur-mobil">
              Wer ich bin
            </Link>
            <div className="hero__badge nur-desktop">
              <strong>Geld-zurück-Garantie</strong>
              auf das Starter Paket
            </div>
          </div>
        </div>
      </section>

      <Trenner von="beige" nach="schiefer" form="ecke-unten" />
      {/* ANGEBOTE (Miniansicht) */}
      <AngebotsLeiste />

      <Trenner von="schiefer" nach="beige" form="ecke" gespiegelt />
      {/* MISSION */}
      <section className="section">
        <div className="container grid-2">
          <div>
            <span className="tag">Warum ich das mache</span>
            <h2>Nette Leute sollen in der Liebe nicht auf der Strecke bleiben</h2>
          </div>
          <p className="lead" style={{ margin: 0 }}>
            Ich habe das Abenteuer Coaching gewagt, weil ich es unfair finde, dass nette Leute in der Liebe oft
            auf der Strecke bleiben. Wenn du einfach keine Frauen kennenlernst, die Chats immer wieder
            einschlafen oder es nie zum zweiten Date kommt, biete ich dir praktische und umsetzbare Ratschläge.
            Gemeinsam arbeiten wir daran, dein bestes Selbst zu zeigen, um die richtige Partnerin zu finden und
            eine erfüllende, langfristige Beziehung aufzubauen.
          </p>
        </div>
      </section>

      {/* FÜR WEN */}
      <section className="section section--terra">
        <div className="container grid-2 fuer-wen">
          <div className="fuer-wen__kopf">
            <span className="tag">Für wen</span>
            <h2>Für wen das Coaching geeignet ist</h2>
          </div>
          <div>
            <p style={{ marginTop: 0 }}>
              Mein Coaching ist für dich geeignet, wenn du ein ehrlicher, reflektierter und vielleicht eher
              ruhiger Typ bist, es in der Liebe aber einfach irgendwie nicht läuft.
            </p>
            <p>
              Vielleicht kannst du im Beruf total souverän auftreten, aber sobald es ans Dating geht, fühlst du
              dich unsicher. Vielleicht weißt du nicht, wie du ein Gespräch anfangen oder dein Interesse
              signalisieren kannst, oder was du bei einem Date machen sollst.
            </p>
            <p style={{ marginBottom: 0 }}>
              <strong>
                Wenn du bereit bist, dir Dinge einzugestehen, Neues auszuprobieren und an dir zu arbeiten,
                werden wir uns bestens verstehen.
              </strong>
            </p>
          </div>
        </div>
      </section>

      {/* WAS SICH ÄNDERT */}
      <section className="section themen-leiste">
        <div className="container">
          <span className="tag">Was du lernst</span>
          <h2>Was sich für dich ändert</h2>
          <hr className="strich" />
          <div className="themen nur-gross">
          {themen.map((t, i) => (
            <div key={t.titel} className={i % 2 === 1 ? "thema thema--gedreht" : "thema"}>
              {t.bild ? (
                <div className="thema__bild">
                  <Image src={t.bild.src} alt={t.bild.alt} width={900} height={675} />
                </div>
              ) : null}
              <div className={t.bild ? "" : "thema__text-only"}>
                <h3>{t.titel}</h3>
                {t.zitate ? (
                  <ul className="zitate">
                    {t.zitate.map((z) => (
                      <li key={z}>„{z}“</li>
                    ))}
                  </ul>
                ) : null}
                {t.text.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
          </div>
        </div>
        <div className="themen-leiste__spur nur-klein" tabIndex={0} aria-label="Themen, seitlich scrollbar">
          {themen.map((t) => (
            <article key={t.titel} className="themen-karte">
              {t.bild ? (
                <div className="themen-karte__bild">
                  <Image src={t.bild.src} alt={t.bild.alt} width={600} height={600} />
                </div>
              ) : null}
              <h3>{t.titel}</h3>
              {t.zitate ? (
                <ul className="zitate">
                  {t.zitate.map((z) => (
                    <li key={z}>„{z}“</li>
                  ))}
                </ul>
              ) : null}
              {t.text.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </article>
          ))}
        </div>
      </section>

      {/* ZUSAMMENARBEIT */}
      <section className="section section--creme">
        <div className="container">
          <span className="tag">Zusammenarbeit</span>
          <h2>So arbeiten wir zusammen</h2>
          <hr className="strich" />
          <div className="grid-3">
            <div className="karte">
              <span className="karte__nr">01</span>
              <h3>Dein Weg</h3>
              <p>
                Jeder Mensch ist anders, mit anderen Stärken und Schwächen. Darum findest du bei mir auch keine
                generischen Videos und Seminare, sondern auf dich zugeschnittene Beratung. Am Ende sollst du
                deinen eigenen Stil entwickeln, der sich für dich ganz natürlich anfühlt.
              </p>
            </div>
            <div className="karte">
              <span className="karte__nr">02</span>
              <h3>Dein Tempo</h3>
              <p>
                Du bestimmst, wann und wie wir uns sehen, Session für Session. Keine Vertragsbindung, keine
                verpflichtenden Seminare, keine versteckten Gebühren.
              </p>
            </div>
            <div className="karte">
              <span className="karte__nr">03</span>
              <h3>Zufriedenheitsgarantie</h3>
              <p>
                Ich glaube an mein Angebot. Deshalb bekommst du bei den ersten drei Coaching-Sessions dein Geld
                zurück, wenn du nicht zufrieden bist, auch wenn wir bereits alle drei Sessions miteinander
                gearbeitet haben. Danach entscheidest du selbst, ob du weitermachen möchtest.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SITZUNG */}
      <section className="section section--dunkel">
        <div className="container grid-2">
          <div>
            <span className="tag">Eine Session</span>
            <h2>So könnte eine typische Session aussehen</h2>
            <ol className="ablauf">
              <li>Wir schauen uns an, was seit unserem letzten Treffen passiert ist.</li>
              <li>Wir analysieren eine konkrete Situation, die nicht so gelaufen ist, wie du es dir gewünscht hast.</li>
              <li>Wir entwickeln eine realistische Alternative und üben, wie du sie beim nächsten Mal ausprobieren kannst.</li>
              <li>Du bekommst eine konkrete Aufgabe für die Zeit bis zu unserem nächsten Treffen.</li>
            </ol>
          </div>
          <div className="bild-rund">
            <Image
              src="/bilder/paar-haus.jpg"
              alt="Ein Paar verlässt bei Sonnenuntergang ein Haus, begleitet von Katzen."
              width={900}
              height={675}
            />
          </div>
        </div>
      </section>

      {/* PREIS */}
      <section className="section" style={{ padding: "3.5rem 0" }}>
        <div className="container cta">
          <span className="tag">Preise</span>
          <h2>Was kostet das Ganze?</h2>
          <p className="lead">
            Keine Überraschungen, keine versteckten Preise. Alle Angebote und Preise findest du auf einen Blick <Link href="/services">auf der Preisseite</Link>.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--creme">
        <div className="container">
          <span className="tag">FAQ</span>
          <h2>Häufige Fragen</h2>
          <hr className="strich" />
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.frage}>
                <summary>{f.frage}</summary>
                {f.antwort.map((a) => (
                  <p key={a}>{a}</p>
                ))}
              </details>
            ))}
          </div>
        </div>
      </section>
      <SchwebeCta />
    </>
  );
}
