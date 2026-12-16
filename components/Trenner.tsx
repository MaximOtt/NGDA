// Trennkante zwischen zwei farbigen Abschnitten: sanfte Welle oder die schräge Ecke der NGDA-Visitenkarte.
export type Farbe = "nacht" | "schiefer" | "terra" | "beige" | "creme";

const HEX: Record<Farbe, string> = {
  nacht: "var(--text)",
  schiefer: "var(--schiefer)",
  terra: "var(--terrakotta)",
  beige: "var(--beige)",
  creme: "var(--creme)",
};

export default function Trenner({
  von,
  nach,
  form = "welle",
  gespiegelt = false,
}: {
  von: Farbe;
  nach: Farbe;
  form?: "welle" | "ecke" | "ecke-unten";
  gespiegelt?: boolean;
}) {
  const pfad =
    form === "welle"
      ? "M0 120V70c180 40 360 50 560 20S1000-10 1200 20c100 15 180 35 240 50v50z"
      : form === "ecke-unten"
      ? // Visitenkarte umgedreht: obere Farbe zeigt mit der Spitze nach unten
        "M0 0L0 10L375 100L1440 15L1440 120L0 120z"
      : // Visitenkarte: links tief, Spitze bei ca. 26 %, dann flach nach rechts abfallend
        "M0 120L0 110L375 20L1440 105L1440 120z";
  return (
    <div className="trenner" style={{ background: HEX[von] }} aria-hidden="true">
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        style={gespiegelt ? { transform: "scaleX(-1)" } : undefined}
      >
        <path d={pfad} fill={HEX[nach]} />
      </svg>
    </div>
  );
}
