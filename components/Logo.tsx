import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Nice Guys Dating Academy, zur Startseite">
      <span className="logo__mark" aria-hidden="true">NG</span>
      <span className="logo__text">
        Nice Guys
        <small>Dating Academy</small>
      </span>
    </Link>
  );
}
