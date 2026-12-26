import { SITE } from "@/lib";
import { ANGEBOTE, ANGEBOTE_EN } from "@/angebote";

// Unsichtbare Infos für Google (strukturierte Daten nach schema.org):
// wer die Nice Guys Dating Academy ist, wo sie arbeitet und was die Angebote kosten.
// Die Preise kommen direkt aus angebote.ts, damit sie nie veralten.

function betrag(preis: string) {
  const zahl = preis.match(/\d+/);
  return zahl ? Number(zahl[0]) : null;
}

export default function Firmeninfo({ en = false }: { en?: boolean }) {
  const angebote = en ? ANGEBOTE_EN : ANGEBOTE;
  const start = en ? `${SITE.url}/en` : SITE.url;
  const preise = `${SITE.url}${en ? "/en/services" : "/services"}`;

  const daten = {
    "@context": "https://schema.org",
    "@graph": [
      {
        // Schlägt Google den Namen über dem Suchtreffer vor (statt der Domain)
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        name: SITE.name,
        alternateName: "NGDA",
        url: `${SITE.url}/`,
        publisher: { "@id": `${SITE.url}/#firma` },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE.url}/#firma`,
        name: SITE.name,
        url: start,
        logo: `${SITE.url}/logo/ngda-logo.png`,
        image: `${SITE.url}/og/vorschau${en ? "-en" : ""}.jpg`,
        description: en
          ? "Dating coaching in English and German for honest, thoughtful men. In Ulm, Munich or online."
          : SITE.description,
        email: SITE.email,
        address: {
          "@type": "PostalAddress",
          postalCode: "89077",
          addressLocality: "Ulm",
          addressRegion: "Baden-Württemberg",
          addressCountry: "DE",
        },
        areaServed: [
          { "@type": "City", name: "Ulm" },
          { "@type": "City", name: "München" },
          { "@type": "Country", name: "Deutschland" },
        ],
        availableLanguage: ["de", "en"],
        priceRange: "100 € – 260 €",
        founder: { "@id": `${SITE.url}/#maxim` },
        sameAs: ["https://www.instagram.com/niceguysdatingacademy/"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: en ? "Coaching packages" : "Coaching-Angebote",
          itemListElement: angebote.map((a) => {
            const wert = betrag(a.preis);
            const ab = /^(ab|from)\b/i.test(a.preis);
            return {
              "@type": "Offer",
              url: preise,
              itemOffered: { "@type": "Service", name: a.name, description: a.kurz },
              ...(wert === null
                ? {}
                : ab
                  ? { priceSpecification: { "@type": "PriceSpecification", minPrice: wert, priceCurrency: "EUR" } }
                  : { price: wert, priceCurrency: "EUR" }),
            };
          }),
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE.url}/#maxim`,
        name: "Maxim Ott",
        jobTitle: en ? "Dating coach" : "Dating-Coach",
        url: `${SITE.url}${en ? "/en/about" : "/about"}`,
        image: `${SITE.url}/bilder/maxim-portrait.jpg`,
        worksFor: { "@id": `${SITE.url}/#firma` },
        sameAs: ["https://www.instagram.com/niceguysdatingacademy/"],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify mit "<" maskiert, damit nichts aus dem Script ausbrechen kann
      dangerouslySetInnerHTML={{ __html: JSON.stringify(daten).replace(/</g, "\\u003c") }}
    />
  );
}
