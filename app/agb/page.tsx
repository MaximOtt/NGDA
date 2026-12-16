import type { Metadata } from "next";

export const metadata: Metadata = { title: "AGB", robots: { index: false } };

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
      "Mein Angebot dient der Wissensvermittlung, persönlichen Weiterentwicklung und praktischen Übung. Es handelt sich nicht um eine psychotherapeutische oder medizinische Behandlung. Ich bin kein Therapeut.",
      "Ich schulde eine fachgerechte Beratung und Unterstützung, jedoch keinen bestimmten persönlichen oder zwischenmenschlichen Erfolg. Insbesondere kann ich nicht garantieren, dass der Kunde dadurch eine Beziehung eingeht, eine bestimmte Person kennenlernt oder andere konkrete Dating-Ergebnisse erzielt.",
    ],
  },
  {
    titel: "3. Vertragsschluss",
    absaetze: [
      "Das erste Kennenlerngespräch ist unverbindlich und begründet keine Verpflichtung zur Buchung weiterer Leistungen.",
      "Ein Vertrag über Coaching oder andere Leistungen kommt zustande, sobald beide Seiten das jeweilige Angebot vereinbart haben.",
      "Die vereinbarten Leistungen, Preise und Zahlungsbedingungen werden vor Vertragsschluss festgehalten. Mit seiner Unterschrift bestätigt der Kunde, dass er die vereinbarten Bedingungen sowie diese AGB zur Kenntnis genommen hat und ihnen zustimmt.",
    ],
  },
  {
    titel: "4. Preise und Zahlungsbedingungen",
    absaetze: [
      "Für die ersten drei Coachingstunden gilt ein Gesamtpreis von 199 €. Dieser Betrag ist im Voraus und vor Beginn des Coachings zu bezahlen.",
      "Nach den ersten drei Coachingstunden kostet jede weitere vereinbarte Coachingstunde 99 €. Diese Stunden werden einzeln abgerechnet.",
      "Für zusätzliche Leistungen gelten folgende Konditionen:",
      [
        "Übungsdates: Die Zeit meiner Associates kostet 59 € pro Stunde. Eine etwaige zusätzliche Teilnahme meinerseits wird gesondert vereinbart.",
        "Infield Coaching: Preis und Umfang werden individuell vor der Buchung vereinbart.",
        "Live-Support: Die Nutzung wird minutengenau zu einem erhöhten, individuell vereinbarten Tarif abgerechnet. Der Preis wird vor Beginn der Unterstützung mitgeteilt.",
      ],
      "Die Zahlung erfolgt per Überweisung, PayPal oder – sofern ein entsprechendes SEPA-Lastschriftmandat erteilt wurde – per Lastschrift.",
      "Rechnungen für weitere Coachingstunden und zusätzliche Leistungen sind spätestens innerhalb von 14 Tagen nach Rechnungsdatum zu bezahlen. Wird vor Ablauf dieser Frist eine weitere Sitzung vereinbart, muss die offene Rechnung spätestens vor dieser Sitzung beglichen sein.",
    ],
  },
  {
    titel: "5. Zufriedenheitsgarantie für die ersten drei Coachingstunden",
    absaetze: [
      "Für das erste Coachingangebot über drei Stunden gilt eine freiwillige Zufriedenheitsgarantie.",
      "Wenn der Kunde mit dem Coaching nicht zufrieden ist, kann er die Rückerstattung des vollständigen Kaufpreises von 199 € verlangen. Dies gilt auch dann, wenn bereits alle drei Coachingstunden stattgefunden haben.",
      "Eine Begründung ist hierfür nicht erforderlich.",
      "Die Zufriedenheitsgarantie gilt ausschließlich für das erste Coachingangebot über drei Stunden. Sie gilt nicht automatisch für weitere Einzelstunden oder zusätzliche Leistungen.",
      "Gesetzliche Widerrufs- und sonstige Verbraucherrechte bleiben hiervon unberührt.",
    ],
  },
  {
    titel: "6. Gültigkeit der ersten drei Coachingstunden",
    absaetze: [
      "Die drei im ersten Coachingangebot enthaltenen Stunden sind ab dem Kaufdatum zwölf Monate gültig.",
      "Nicht innerhalb dieses Zeitraums in Anspruch genommene Stunden verfallen nach Ablauf der Gültigkeitsdauer, soweit dies gesetzlich zulässig ist.",
      "Die Zufriedenheitsgarantie gemäß Abschnitt 5 bleibt hiervon unberührt.",
    ],
  },
  {
    titel: "7. Eigenverantwortung",
    absaetze: [
      "Coaching kann persönliche Entwicklung und Veränderung unterstützen. Die Umsetzung der besprochenen Inhalte und Empfehlungen liegt jedoch in der Verantwortung des Kunden.",
      "Der Kunde entscheidet selbst, welche Vorschläge er umsetzt und welche Erfahrungen er machen möchte.",
    ],
  },
  {
    titel: "8. Haftung",
    absaetze: [
      "Ich hafte unbeschränkt für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit sowie für Schäden, die auf vorsätzlichem oder grob fahrlässigem Verhalten beruhen.",
      "Bei leicht fahrlässiger Verletzung wesentlicher Vertragspflichten ist die Haftung auf den vertragstypischen, vorhersehbaren Schaden begrenzt.",
      "Im Übrigen ist die Haftung für leicht fahrlässig verursachte Schäden ausgeschlossen, soweit dies gesetzlich zulässig ist.",
      "Die Haftung nach zwingenden gesetzlichen Vorschriften bleibt unberührt.",
    ],
  },
  {
    titel: "9. Schlussbestimmungen",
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
