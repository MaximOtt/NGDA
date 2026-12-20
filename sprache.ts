// Zuordnung deutscher und englischer Seiten für den Sprachumschalter und für Google (hreflang).
export const PAARE: [string, string][] = [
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

// Für Google: Hauptadresse der Seite (canonical) und, falls vorhanden, die Version in der anderen Sprache.
export function adressen(pfad: string) {
  const paar = PAARE.find(([de, en]) => de === pfad || en === pfad);
  if (!paar) return { canonical: pfad };
  return { canonical: pfad, languages: { de: paar[0], en: paar[1], "x-default": paar[0] } };
}
