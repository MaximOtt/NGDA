import { adressen } from "@/sprache";
import type { Metadata } from "next";
import { SITE } from "@/lib";
import { AUF_CLOUDFLARE } from "@/statistik";

export const metadata: Metadata = {
  alternates: adressen("/datenschutz"),
  title: "Datenschutzerklärung", robots: { index: false },
};

// ENTWURF – bitte vor dem Livegang prüfen (z. B. mit einem Generator wie e-recht24 oder einem Anwalt).

export default function Datenschutz() {
  return (
    <section className="section">
      <div className="container recht">
        <h1>Datenschutzerklärung</h1>
        <hr className="strich" />

        <h2>1. Verantwortlicher</h2>
        <p>
          Maxim Ott, Parlerstraße 11, 89077 Ulm, Deutschland
          <br />
          E-Mail: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>

        <h2>2. Hosting</h2>
        {AUF_CLOUDFLARE ? (
          <p>
            Diese Website wird bei Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA gehostet. Beim
            Aufruf der Website verarbeitet Cloudflare technisch notwendige Daten (z. B. IP-Adresse, Datum und
            Uhrzeit, aufgerufene Seite, Browser-Informationen), um die Seite auszuliefern und vor Angriffen und
            Missbrauch zu schützen. Rechtsgrundlage ist mein berechtigtes Interesse an einem sicheren und stabilen
            Betrieb der Website (Art. 6 Abs. 1 lit. f DSGVO). Cloudflare ist unter dem EU-US Data Privacy Framework
            zertifiziert; zusätzlich besteht ein Vertrag zur Auftragsverarbeitung mit Standardvertragsklauseln.
          </p>
        ) : (
          <p>
            Diese Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA gehostet. Beim
            Aufruf der Website verarbeitet Vercel technisch notwendige Daten (z. B. IP-Adresse, Datum und Uhrzeit,
            aufgerufene Seite, Browser-Informationen), um die Seite auszuliefern und vor Missbrauch zu schützen.
            Rechtsgrundlage ist unser berechtigtes Interesse an einem sicheren und stabilen Betrieb der Website
            (Art. 6 Abs. 1 lit. f DSGVO). Vercel ist unter dem EU-US Data Privacy Framework zertifiziert; zusätzlich
            besteht ein Vertrag zur Auftragsverarbeitung mit Standardvertragsklauseln.
          </p>
        )}

        <h2>3. Keine Cookies, keine Werbung, anonyme Besucherstatistik</h2>
        <p>
          Diese Website setzt keine Cookies und verwendet keine Werbe- oder Tracking-Tools. Die verwendete Schrift
          wird direkt von unserem Server geladen, es werden dafür keine Daten an Google oder andere Anbieter
          übertragen.
        </p>
        <p>
          Im Footer gibt es einen Link zu meinem Instagram-Profil. Es handelt sich um einen einfachen Link, kein
          eingebettetes Plugin. Erst wenn du darauf klickst, wirst du zu Instagram weitergeleitet. Dort gilt die
          Datenschutzerklärung von Meta.
        </p>

        {AUF_CLOUDFLARE ? (
          <p>
            Um zu verstehen, welche Seiten besucht werden, nutze ich Cloudflare Web Analytics. Dafür lädt die Seite
            ein kleines Skript von Cloudflare. Es setzt keine Cookies, speichert keine Daten in deinem Browser und
            erstellt keinen digitalen Fingerabdruck. Erfasst werden nur allgemeine Angaben wie die aufgerufene
            Seite, die verweisende Website, Land, Browser, Betriebssystem, Gerätetyp und Ladezeiten. Deine
            IP-Adresse wird nicht genutzt, um dich wiederzuerkennen. Ein Rückschluss auf deine Person ist mir nicht möglich, und es
            entstehen keine seitenübergreifenden Profile. Rechtsgrundlage ist mein berechtigtes Interesse an einer
            Statistik über die Nutzung meiner Website (Art. 6 Abs. 1 lit. f DSGVO).
          </p>
        ) : (
          <p>
            Um zu verstehen, welche Seiten besucht werden, nutze ich Vercel Web Analytics. Dabei werden keine Cookies
            gesetzt und keine Daten in deinem Browser gespeichert. Erfasst werden nur allgemeine Angaben wie die
            aufgerufene Seite, die verweisende Website, Land, Browser, Betriebssystem und Gerätetyp. Um Besuche zu
            zählen, bildet Vercel aus den Daten deines Seitenaufrufs einen anonymen Hashwert, der nach 24 Stunden
            verworfen wird. Ein Rückschluss auf deine Person ist mir nicht möglich, und es entstehen keine
            seitenübergreifenden Profile. Rechtsgrundlage ist mein berechtigtes Interesse an einer Statistik über die
            Nutzung meiner Website (Art. 6 Abs. 1 lit. f DSGVO).
          </p>
        )}

        <h2>4. Kontaktformular und E-Mail</h2>
        <p>
          Wenn du mir über das Formular oder per E-Mail schreibst, verarbeite ich deine Angaben (z. B. Name,
          E-Mail-Adresse, Telefonnummer und deine Nachricht), um deine Anfrage zu beantworten und ein
          Kennenlerngespräch zu vereinbaren. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Anbahnung eines
          Vertrags) sowie deine Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO.
        </p>
        <p>
          Für den Versand der Formularnachrichten nutze ich den Dienst Resend (Resend, Inc., USA). Deine Angaben
          werden dabei an Resend übertragen und von dort als E-Mail an mich zugestellt. Mit Resend besteht ein
          Vertrag zur Auftragsverarbeitung mit Standardvertragsklauseln.
        </p>
        <p>
          Wenn nach dem Kennenlerngespräch keine Zusammenarbeit zustande kommt, lösche ich deine Daten. Kommt
          eine Zusammenarbeit zustande, speichere ich sie so lange, wie es für die Zusammenarbeit und gesetzliche
          Aufbewahrungspflichten nötig ist.
        </p>

        <h2>5. Online-Zahlung über Stripe</h2>
        <p>
          Wenn du ein Angebot online buchst, bezahlst du über den Zahlungsdienstleister Stripe Payments Europe, Ltd.,
          1 Grand Canal Street Lower, Grand Canal Dock, Dublin, D02 H210, Irland. Die Zahlungsseite wird von Stripe
          betrieben. Dort gibst du deinen Namen, deine E-Mail-Adresse, deine Telefonnummer, deine Rechnungsadresse und
          deine Zahlungsdaten ein. Die Telefonnummer nutze ich, um mit dir die Termine abzustimmen. Stripe verarbeitet diese Daten, um die Zahlung abzuwickeln und dir eine Rechnung zu schicken. Ich sehe
          deinen Namen, deine E-Mail-Adresse, deine Telefonnummer, deine Adresse und den bezahlten Betrag, aber nicht deine vollständigen
          Karten- oder Kontodaten.
        </p>
        <p>
          Rechtsgrundlage ist die Erfüllung des Vertrags (Art. 6 Abs. 1 lit. b DSGVO). Stripe kann Daten auch in die
          USA übermitteln. Mehr dazu in der Datenschutzerklärung von Stripe:{" "}
          <a href="https://stripe.com/de/privacy" target="_blank" rel="noopener noreferrer">stripe.com/de/privacy</a>.
          Auf der Zahlungsseite von Stripe können Cookies von Stripe eingesetzt werden. Auf dieser Website selbst
          werden dadurch keine Cookies gesetzt.
        </p>

        <p>
          Wenn du auf der Zahlungsseite PayPal wählst, wirst du zu PayPal (Europe) S.à r.l. et Cie, S.C.A.,
          22-24 Boulevard Royal, L-2449 Luxemburg, weitergeleitet. PayPal verarbeitet dann deine Zahlungsdaten
          in eigener Verantwortung. Mehr dazu:{" "}
          <a href="https://www.paypal.com/de/legalhub/privacy-full" target="_blank" rel="noopener noreferrer">paypal.com/de/legalhub/privacy-full</a>.
        </p>

        <h2>6. Online-Widerruf</h2>
        <p>
          Wenn du einen Vertrag über die Online-Widerrufsfunktion widerrufst, verarbeite ich deinen Namen, deine
          E-Mail-Adresse, deine Angaben zum Vertrag sowie Datum und Uhrzeit des Eingangs. Ich nutze sie, um den
          Widerruf zu bearbeiten, dir eine Eingangsbestätigung zu schicken und die Erstattung durchzuführen. Der
          Versand läuft wie beim Kontaktformular über Resend. Rechtsgrundlage ist Art. 6 Abs. 1 lit. c DSGVO
          (gesetzliche Pflicht zur Eingangsbestätigung) und Art. 6 Abs. 1 lit. b DSGVO. Ich speichere die Daten,
          solange gesetzliche Aufbewahrungspflichten bestehen.
        </p>

        <h2>7. Deine Rechte</h2>
        <p>
          Du hast das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung deiner Daten,
          auf Datenübertragbarkeit sowie das Recht, der Verarbeitung zu widersprechen. Eine erteilte Einwilligung
          kannst du jederzeit mit Wirkung für die Zukunft widerrufen. Schreib mir dazu einfach eine E-Mail.
        </p>
        <p>
          Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim
          Landesbeauftragten für den Datenschutz und die Informationsfreiheit Baden-Württemberg.
        </p>

        <p className="hinweis" style={{ marginTop: "2.5rem" }}>Stand: Dezember 2026</p>
      </div>
    </section>
  );
}
