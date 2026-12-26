export type Angebot = {
  id: string;
  name: string;
  preis: string;
  preisZusatz?: string;
  kurz: string; // für Google (Firmeninfo)
  nutzen: string; // Karte: was sich für dich ändert und warum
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
    nutzen: "Du verstehst, was dich beim Dating zurückhält. Nicht zufrieden? Geld zurück.",
    buddy: true,
    hervorgehoben: true,
    band: "Für den Einstieg",
  },
  {
    id: "dating-paket",
    name: "Dating Paket",
    preis: "ab 260 €",
    kurz: "Vorbesprechung, Übungsdate mit meiner Kollegin, Debriefing. Üben, bevor es zählt.",
    nutzen: "Dein nächstes Date ist kein Probelauf mehr. Den machst du mit meiner Kollegin.",
    hervorgehoben: true,
    band: "Besonders spannend",
  },
  {
    id: "alle-fuer-einen",
    name: "Alle für einen",
    preis: "ab 200 €",
    preisZusatz: "ab 3 Personen",
    kurz: "Coaching für eure Gruppe, bis 10 Leute. Mit Wunschthema oder frei.",
    nutzen: "Ihr redet offen über Dating und lernt voneinander. Für 3 bis 10 Leute.",
  },
  {
    id: "einzelstunde",
    name: "Einzelsession",
    preis: "100 €",
    preisZusatz: "pro Session",
    kurz: "Dranbleiben, Session für Session. Ohne Vertrag und ohne Abo.",
    nutzen: "Du findest Session für Session deinen eigenen Stil. Ohne Vertrag, ohne Abo.",
    buddy: true,
  },
  {
    id: "individuell",
    name: "Individuell",
    preis: "auf Anfrage",
    kurz: "Infield Coaching, Live-Support oder etwas ganz anderes. Sprich mich an.",
    nutzen: "Du bekommst Hilfe genau da, wo du gerade hängst. Sprich mich an.",
  },
];

export const ANGEBOTE_EN: Angebot[] = [
  {
    id: "starter-paket",
    name: "Starter Package",
    preis: "€200",
    preisZusatz: "for 3 sessions",
    kurz: "The way in. Three coaching sessions with a money-back guarantee.",
    nutzen: "You understand what's holding you back in dating. Not happy? Money back.",
    buddy: true,
    hervorgehoben: true,
    band: "Start here",
  },
  {
    id: "dating-paket",
    name: "Dating Package",
    preis: "from €260",
    kurz: "Prep talk, practice date with my colleague, debrief. Practise before it counts.",
    nutzen: "Your next date is no longer the trial run. You do that with my colleague.",
    hervorgehoben: true,
    band: "Most exciting",
  },
  {
    id: "alle-fuer-einen",
    name: "All for One",
    preis: "from €200",
    preisZusatz: "3+ people",
    kurz: "Coaching for your group, up to 10 people. Pick a topic or keep it open.",
    nutzen: "You talk openly about dating and learn from each other. For 3 to 10 people.",
  },
  {
    id: "einzelstunde",
    name: "Single Session",
    preis: "€100",
    preisZusatz: "per session",
    kurz: "Keep going, session by session. No contract, no subscription.",
    nutzen: "You find your own style, session by session. No contract, no subscription.",
    buddy: true,
  },
  {
    id: "individuell",
    name: "Custom",
    preis: "on request",
    kurz: "Infield coaching, live support or something completely different. Just ask.",
    nutzen: "You get help exactly where you're stuck. Just ask.",
  },
];
