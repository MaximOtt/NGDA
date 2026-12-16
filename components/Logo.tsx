import Link from "next/link";
import LogoSvg from "./LogoSvg";

export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Nice Guys Dating Academy, zur Startseite">
      <LogoSvg />
    </Link>
  );
}
