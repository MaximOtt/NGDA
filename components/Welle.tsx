export default function Welle({ farbe = "var(--schiefer)" }: { farbe?: string }) {
  return (
    <svg className="welle" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" style={{ color: farbe }}>
      <path d="M0 120V70c180 40 360 50 560 20S1000-10 1200 20c100 15 180 35 240 50v50z" fill="currentColor" />
    </svg>
  );
}
