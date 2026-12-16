import Link from "next/link";

export default function Logo({ hell = false }: { hell?: boolean }) {
  return (
    <Link href="/" className="logo" aria-label="Nice Guys Dating Academy, zur Startseite">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={hell ? "/logo/lockup-cremeweiss.svg" : "/logo/lockup-schiefer.svg"}
        alt="Nice Guys Dating Academy"
        width={220}
        height={60}
      />
    </Link>
  );
}
