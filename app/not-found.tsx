import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container cta">
        <span className="tag">404</span>
        <h1>Diese Seite gibt es nicht</h1>
        <p className="lead">Vielleicht hat sich die Adresse geändert. Auf der Startseite findest du alles Wichtige.</p>
        <div className="btn-reihe">
          <Link href="/" className="btn btn--primaer">Zur Startseite</Link>
        </div>
      </div>
    </section>
  );
}
