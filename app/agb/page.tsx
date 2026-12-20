import { adressen } from "@/sprache";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: adressen("/agb"),
  title: "AGB", robots: { index: false },
};

const abschnitte: { titel: string; absaetze: (string | string[])[] }[] = [
  {
    titel: "1. Geltungsbereich",
    absaetze: [
      "Diese Allgemeinen Geschäftsbedingungen gelten für alle Coaching- und Beratungsleistungen der Nice Guys Dating Academy gegenüber ihren Kunden.",
      "Abweichende Vereinbarungen zwischen mir und dem Kunden haben Vorrang vor diesen AGB, sofern sie ausdrücklich vereinbart wurden.",
    ],
  },
  {
    titel: "2. Art und Umfang der Leistungen",
    absaetze: [
      "Ich biete individuelles Dating-Coaching und Beratung zur persönlichen Weiterentwicklung und Verbesserung sozialer Kompetenzen an.",
      "Die konkreten Inhalte, der Umfang und die Termine der Zusammenarbeit werden individuell mit dem Kunden vereinbart.",
      "Eine Session dauert 45 Minuten, sofern nichts anderes vereinbart wurde.",
      "Mein Angebot dient der Wissensvermittlung, persönlichen Weiterentwicklung und praktischen Übung. Es handelt sich nicht um eine psychotherapeutische oder medizinische Behandlung. Ich bin kein Therapeut.",
      "Ich schulde eine fachgerechte Beratung und Unterstützung, jedoch keinen bestimmten persönlichen oder zwischenmenschlichen Erfolg. Insbesondere kann ich nicht garantieren, dass der Kunde dadurch eine Beziehung eingeht, eine bestimmte Person kennenlernt oder andere konkrete Dating-Ergebnisse erzielt.",
    ],
  },
  {
    titel: "3. Vertragsschluss",
    absaetze: [
      "Das erste Kennenlerngespräch ist unverbindlich und begründet keine Verpflichtung zur Buchung weiterer Leistungen.",
      "Ein Vertrag über Coaching oder andere Leistungen kommt zustande, sobald beide Seiten das jeweilige Angebot vereinbart haben.",
      "Bucht der Kunde ein Angebot online über einen Zahlungslink, kommt der Vertrag mit Abschluss der Zahlung zustande. Die Termine vereinbaren wir anschließend gemeinsam.",
      "Die vereinbarten Leistungen, Preise und Zahlungsbedingungen werden vor Vertragsschluss in Textform festgehalten, zum Beispiel auf der Website, auf der Zahlungsseite oder per E-Mail. Vor einer Online-Buchung kann der Kunde diese AGB und die Widerrufsbelehrung jederzeit unter niceguysdatingacademy.de/agb und niceguysdatingacademy.de/widerruf abrufen, speichern und ausdrucken. Mit Abschluss der Buchung erkennt der Kunde diese AGB an.",
      "Nach Vertragsschluss erhält der Kunde eine Bestätigung des Vertrags mit dessen Inhalt per E-Mail.",
    ],
  },
  {
    titel: "4. Widerrufsrecht für Verbraucher",
    absaetze: [
      "Verbrauchern steht bei Verträgen, die online, per E-Mail oder auf anderem Weg ohne gleichzeitige Anwesenheit geschlossen werden, ein gesetzliches Widerrufsrecht von 14 Tagen zu. Die Einzelheiten stehen in der Widerrufsbelehrung unter niceguysdatingacademy.de/widerruf. Der Widerruf kann auch online unter niceguysdatingacademy.de/vertrag-widerrufen erklärt werden.",
      "Bei einer Online-Buchung verlangt der Kunde mit dem Setzen des entsprechenden Häkchens ausdrücklich, dass die Sessions schon vor Ablauf der Widerrufsfrist beginnen können, und bestätigt, dass ihm bekannt ist, dass er bei einem Widerruf die bis dahin erbrachten Sessions anteilig bezahlt und sein Widerrufsrecht erlischt, sobald alle gebuchten Sessions stattgefunden haben. Diese Erklärung wird ihm auf der Rechnung bestätigt.",
    ],
  },
  {
    titel: "5. Preise und Zahlungsbedingungen",
    absaetze: [
      "Es gelten die Preise, die zum Zeitpunkt der Buchung auf der Website unter niceguysdatingacademy.de/services angegeben sind, bzw. die vor der Buchung individuell vereinbarten Preise. Die vereinbarten Preise werden vor Vertragsschluss festgehalten.",
      "Das Starter Paket ist im Voraus und vor Beginn des Coachings zu bezahlen. Weitere Leistungen werden einzeln abgerechnet.",
      "Leistungen, deren Preis individuell vereinbart wird (zum Beispiel Infield Coaching oder Live-Support), werden vor der Buchung bzw. vor Beginn der Unterstützung mitgeteilt. Live-Support wird minutengenau abgerechnet.",
      "Die Zahlung erfolgt per Überweisung, PayPal, online über den Zahlungsdienstleister Stripe oder – sofern ein entsprechendes SEPA-Lastschriftmandat erteilt wurde – per Lastschrift.",
      "Rechnungen für weitere Coaching-Sessions und zusätzliche Leistungen sind spätestens innerhalb von 14 Tagen nach Rechnungsdatum zu bezahlen. Wird vor Ablauf dieser Frist eine weitere Session vereinbart, muss die offene Rechnung spätestens vor dieser Session beglichen sein.",
    ],
  },
  {
    titel: "6. Zufriedenheitsgarantie für das Starter Paket",
    absaetze: [
      "Für das Starter Paket (die ersten drei Coaching-Sessions) gilt eine freiwillige Zufriedenheitsgarantie.",
      "Wenn der Kunde mit dem Coaching nicht zufrieden ist, kann er die Rückerstattung des vollständigen für das Starter Paket gezahlten Preises verlangen. Dies gilt auch dann, wenn bereits alle drei Coaching-Sessions stattgefunden haben.",
      "Eine Begründung ist hierfür nicht erforderlich.",
      "Die Zufriedenheitsgarantie gilt ausschließlich für das Starter Paket. Sie gilt nicht automatisch für Einzelsessions oder weitere Leistungen.",
      "Gesetzliche Widerrufs- und sonstige Verbraucherrechte bleiben hiervon unberührt.",
    ],
  },
  {
    titel: "7. Gültigkeit des Starter Pakets",
    absaetze: [
      "Die drei im Starter Paket enthaltenen Sessions sind ab dem Kaufdatum zwölf Monate gültig.",
      "Nicht innerhalb dieses Zeitraums in Anspruch genommene Sessions verfallen nach Ablauf der Gültigkeitsdauer, soweit dies gesetzlich zulässig ist.",
      "Die Zufriedenheitsgarantie gemäß Abschnitt 6 bleibt hiervon unberührt.",
    ],
  },
  {
    titel: "8. Eigenverantwortung",
    absaetze: [
      "Coaching kann persönliche Entwicklung und Veränderung unterstützen. Die Umsetzung der besprochenen Inhalte und Empfehlungen liegt jedoch in der Verantwortung des Kunden.",
      "Der Kunde entscheidet selbst, welche Vorschläge er umsetzt und welche Erfahrungen er machen möchte.",
    ],
  },
  {
    titel: "9. Haftung",
    absaetze: [
      "Ich hafte unbeschränkt für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit sowie für Schäden, die auf vorsätzlichem oder grob fahrlässigem Verhalten beruhen.",
      "Bei leicht fahrlässiger Verletzung wesentlicher Vertragspflichten ist die Haftung auf den vertragstypischen, vorhersehbaren Schaden begrenzt.",
      "Im Übrigen ist die Haftung für leicht fahrlässig verursachte Schäden ausgeschlossen, soweit dies gesetzlich zulässig ist.",
      "Die Haftung nach zwingenden gesetzlichen Vorschriften bleibt unberührt.",
    ],
  },
  {
    titel: "10. Schlussbestimmungen",
    absaetze: [
      "Es gilt deutsches Recht. Gegenüber Verbrauchern gilt diese Rechtswahl nur insoweit, als dadurch nicht der Schutz zwingender Bestimmungen des Staates eingeschränkt wird, in dem der Verbraucher seinen gewöhnlichen Aufenthalt hat.",
      "Sollten einzelne Bestimmungen dieser AGB unwirksam sein oder werden, bleiben die übrigen Bestimmungen davon unberührt. An die Stelle der unwirksamen Bestimmung treten die gesetzlichen Vorschriften.",
    ],
  },
];

export default function Agb() {
  return (
    <section className="section">
      <div className="container recht">
        <h1>Allgemeine Geschäftsbedingungen (AGB)</h1>
        <p className="lead">Nice Guys Dating Academy</p>
        <hr className="strich" />
        {abschnitte.map((a) => (
          <div key={a.titel}>
            <h2>{a.titel}</h2>
            {a.absaetze.map((p, i) =>
              Array.isArray(p) ? (
                <ul key={i}>
                  {p.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              ) : (
                <p key={i}>{p}</p>
              ),
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
