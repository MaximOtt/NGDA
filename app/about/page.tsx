import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Trenner from "@/components/Trenner";

export const metadata: Metadata = {
  title: "Über mich",
  description:
    "Der wahrscheinlich nerdigste Dating-Coach Deutschlands: Physiker, Verhaltensökonom und ehemaliger Nerd, der Flirten selbst lernen musste.",
};

export default function About() {
  return (
    <>
      <section className="section section--nacht">
        <div className="container grid-2">
          <div>
            <span className="tag">Über mich</span>
            <h1>Wer ich bin?</h1>
            <hr className="strich" />
            <p className="lead">
              Der wahrscheinlich <span className="akzent">nerdigste</span> Dating-Coach Deutschlands.
            </p>
          </div>
          <div className="hero__bild" style={{ maxWidth: 440, justifySelf: "end" }}>
            <Image
              src="/bilder/maxim-portrait.jpg"
              alt="Schwarz-weiß-Porträt von Maxim, lachend, mit verschränkten Armen vor hellem Hintergrund."
              width={800}
              height={1000}
              priority
            />
          </div>
        </div>
      </section>

      <Trenner von="nacht" nach="creme" />
      <section className="section section--creme">
        <div className="container grid-3" style={{ alignItems: "stretch" }}>
          <div className="karte">
            <span className="karte__nr">01</span>
            <h3>Wo alles begann</h3>
            <p>
              Während andere in der Schule Sport gemacht oder Gitarre gelernt haben, habe ich Magic gespielt,
              StarCraft gezockt und zum Spaß Physikaufgaben gelöst. Sagen wir mal so: Meine Dating-Erfolge
              hielten sich damals in Grenzen.
            </p>
            <p>
              Aber in der Schule war ich ansonsten gut und darum viel zu arrogant, mir einzugestehen, dass ich
              etwas nicht verstehe. Also habe ich Ausreden gesucht, statt an mir zu arbeiten.
            </p>
          </div>
          <div className="karte">
            <span className="karte__nr">02</span>
            <h3>Wie sich das geändert hat</h3>
            <p>
              Nach einigen Semestern meines Physikstudiums habe ich meinen Stolz endlich über Bord geworfen und
              mir von einem Freund helfen lassen. Er hat mir den Arschtritt gegeben, den ich gebraucht habe, um
              endlich an mir zu arbeiten.
            </p>
            <p>
              Also habe ich angefangen, mich damit zu beschäftigen. Viel gelesen, viel ausprobiert, viel falsch
              gemacht, und irgendwann verstanden, dass soziale Kompetenz kein Talent ist, das man entweder hat
              oder nicht. <strong>Man kann es lernen.</strong>
            </p>
            <p>
              Ich wurde nicht plötzlich ein komplett anderer Mensch, aber ich habe meinen Stil und damit auch
              endlich den gewünschten Erfolg gefunden.
            </p>
          </div>
          <div className="karte">
            <span className="karte__nr">03</span>
            <h3>Warum ich das heute mache</h3>
            <p>
              Während meines Studiums und der späteren Promotion in Verhaltensökonomie habe ich viel unterrichtet
              und gelernt, komplexe Dinge verständlich zu erklären. Ich hole Leute dort ab, wo sie stehen, anstatt
              einfach ein Programm abzuspulen.
            </p>
            <p>
              Und genau so gehe ich auch das Thema Dating mit dir an. Es ist egal, wo du gerade stehst, denn mir
              geht es nicht um irgendwelche Tricks oder auswendig gelernte Sprüche, sondern darum, dass du
              verstehst:
            </p>
            <ul className="haken">
              <li>was du tust</li>
              <li>warum du es tust</li>
              <li>und was bei deinem Gegenüber eigentlich passiert</li>
            </ul>
          </div>
        </div>
      </section>

      <Trenner von="creme" nach="schiefer" form="ecke" />
      <section className="section section--dunkel">
        <div className="container cta">
          <h2>Wir werden uns verstehen, wenn du …</h2>
          <p className="lead">
            … ein ehrlicher, reflektierter Typ bist und bereit bist, an dir zu arbeiten, auch wenn es manchmal
            dem eigenen Ego weh tut.
          </p>
          <div className="btn-reihe">
            <Link href="/kennenlerngespraech" className="btn btn--primaer">
              Kennenlerngespräch vereinbaren
            </Link>
            <Link href="/services" className="btn btn--sekundaer">
              Preise und Angebote ansehen
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
