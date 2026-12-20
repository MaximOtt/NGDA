import { adressen } from "@/sprache";
import Link from "next/link";
import type { Metadata } from "next";
import WiderrufFormular from "@/components/WiderrufFormular";

export const metadata: Metadata = {
  alternates: adressen("/vertrag-widerrufen"),
  title: "Vertrag widerrufen", robots: { index: false },
};

export default function VertragWiderrufen() {
  return (
    <section className="section">
      <div className="container grid-2" style={{ alignItems: "start" }}>
        <div className="recht">
          <h1>Vertrag widerrufen</h1>
          <hr className="strich" />
          <p className="lead">
            Du hast ein Angebot online gebucht und möchtest den Vertrag widerrufen? Dann füll einfach das Formular
            aus und klick auf „Widerruf bestätigen“. Einen Grund musst du nicht angeben.
          </p>
          <p>
            Alles Wichtige zu Frist und Folgen steht in der <Link href="/widerruf">Widerrufsbelehrung</Link>. Du
            kannst mir deinen Widerruf natürlich auch per E-Mail oder Brief schicken.
          </p>
        </div>
        <WiderrufFormular />
      </div>
    </section>
  );
}
