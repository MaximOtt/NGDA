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

export const ANGEBOTE_EN: Angebot[] = [
  {
    id: "starter-paket",
    name: "Starter Package",
    preis: "€200",
    preisZusatz: "for 3 sessions",
    kurz: "The way in. Three coaching sessions with a money-back guarantee.",
    buddy: true,
    hervorgehoben: true,
    band: "Start here",
  },
  {
    id: "dating-paket",
    name: "Dating Package",
    preis: "from €260",
    kurz: "Prep talk, practice date with my colleague, debrief. Practise before it counts.",
    hervorgehoben: true,
    band: "Most exciting",
  },
  {
    id: "alle-fuer-einen",
    name: "All for One",
    preis: "from €200",
    preisZusatz: "3+ people",
    kurz: "Coaching for your group, up to 10 people. Pick a topic or keep it open.",
  },
  {
    id: "einzelstunde",
    name: "Single Session",
    preis: "€100",
    preisZusatz: "per session",
    kurz: "Keep going, session by session. No contract, no subscription.",
    buddy: true,
  },
  {
    id: "individuell",
    name: "Custom",
    preis: "on request",
    kurz: "Infield coaching, live support or something completely different. Just ask.",
  },
];
