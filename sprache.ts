// Zuordnung deutscher und englischer Seiten für den Sprachumschalter.
const PAARE: [string, string][] = [
  ["/", "/en"],
  ["/services", "/en/services"],
  ["/about", "/en/about"],
  ["/kennenlerngespraech", "/en/free-call"],
];

export function istEnglisch(pfad: string) {
  return pfad === "/en" || pfad.startsWith("/en/");
}

export function gegenstueck(pfad: string) {
  const en = istEnglisch(pfad);
  const paar = PAARE.find(([de, eng]) => (en ? eng === pfad : de === pfad));
  if (paar) return en ? paar[0] : paar[1];
  return en ? "/" : "/en";
}
