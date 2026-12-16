export type Angebot = {
  id: string;
  name: string;
  preis: string;
  preisZusatz?: string;
  kurz: string;
  buddy?: boolean;
  hervorgehoben?: boolean;
  band?: string;
};

export const ANGEBOTE: Angebot[] = [
  {
    id: "starter-paket",
    name: "Starter Paket",
    preis: "200 €",
    preisZusatz: "für 3 Sessions",
    kurz: "Der Einstieg. Drei Coaching-Sessions mit Geld-zurück-Garantie.",
    buddy: true,
    hervorgehoben: true,
    band: "Für den Einstieg",
  },
  {
    id: "dating-paket",
    name: "Dating Paket",
    preis: "ab 260 €",
    kurz: "Vorbesprechung, Übungsdate mit meiner Kollegin, Debriefing. Üben, bevor es zählt.",
    hervorgehoben: true,
    band: "Besonders spannend",
  },
  {
    id: "alle-fuer-einen",
    name: "Alle für einen",
    preis: "ab 200 €",
    preisZusatz: "ab 3 Personen",
    kurz: "Coaching für eure Gruppe, bis 10 Leute. Mit Wunschthema oder frei.",
  },
  {
    id: "einzelstunde",
    name: "Einzelsession",
    preis: "100 €",
    preisZusatz: "pro Session",
    kurz: "Dranbleiben, Session für Session. Ohne Vertrag und ohne Abo.",
    buddy: true,
  },
  {
    id: "individuell",
    name: "Individuell",
    preis: "auf Anfrage",
    kurz: "Infield Coaching, Live-Support oder etwas ganz anderes. Sprich mich an.",
  },
];
