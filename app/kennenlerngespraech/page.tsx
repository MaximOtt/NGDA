import { adressen } from "@/sprache";
import type { Metadata } from "next";
import AnfrageFormular from "@/components/AnfrageFormular";

export const metadata: Metadata = {
  alternates: adressen("/kennenlerngespraech"),
  title: "Kostenloses Kennenlerngespräch mit deinem Dating-Coach",
  description:
    "Erzähl mir kurz, worum es geht. Ich melde mich mit Terminen für ein kurzes Telefonat oder einen Videocall. Kostenlos und unverbindlich.",
};

export default function Kennenlerngespraech() {
  return (
    <section className="section">
      <div className="container grid-2" style={{ alignItems: "start" }}>
        <div>
          <span className="tag">Unverbindlich und kostenlos</span>
          <h1>
            Kennenlerngespräch <span className="akzent">vereinbaren</span>
          </h1>
          <hr className="strich" />
          <p className="lead">
            Erzähl mir kurz, worum es bei dir geht und was du beim Dating gerne verändern möchtest. Du musst dabei
            noch keine intimen oder ausführlichen Details teilen.
          </p>
          <h3 style={{ marginTop: "2rem" }}>Was nach deiner Anfrage passiert</h3>
          <ol className="ablauf">
            <li>Ich melde mich mit einigen Terminvorschlägen bei dir.</li>
            <li>In einem kurzen Telefonat oder Videocall schauen wir uns an, ob wir gut zusammen passen.</li>
            <li>Wenn wir beide das Gefühl haben, dass es gut passt, buchst du deine gewünschten Produkte und wir vereinbaren die Termine.</li>
            <li>Wenn es nicht passen sollte, lösche ich alle deine persönlichen Daten wieder.</li>
          </ol>
        </div>
        <AnfrageFormular />
      </div>
    </section>
  );
}
