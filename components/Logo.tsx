import Link from "next/link";
import LogoSvg from "./LogoSvg";

export default function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="logo" aria-label={href === "/" ? "Nice Guys Dating Academy, zur Startseite" : "Nice Guys Dating Academy, home"}>
      <LogoSvg />
    </Link>
  );
}
