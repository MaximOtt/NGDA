import { adressen } from "@/sprache";
import type { Metadata } from "next";
import AnfrageFormular from "@/components/AnfrageFormular";

export const metadata: Metadata = {
  alternates: adressen("/en/free-call"),
  title: "Free intro call with an English-speaking dating coach",
  description:
    "Free, no-strings intro call in English: tell me briefly what it's about. I'll get back to you with a few times for a short phone or video call.",
};

export default function FreeCall() {
  return (
    <section className="section">
      <div className="container grid-2" style={{ alignItems: "start" }}>
        <div>
          <span className="tag">Free and no strings attached</span>
          <h1>
            Book a free <span className="akzent">intro call</span>
          </h1>
          <hr className="strich" />
          <p className="lead">
            Tell me briefly what&apos;s going on and what you&apos;d like to change about dating. You don&apos;t have to
            share anything intimate or go into detail yet.
          </p>
          <h3 style={{ marginTop: "2rem" }}>What happens after your request</h3>
          <ol className="ablauf">
            <li>I&apos;ll get back to you with a few possible times.</li>
            <li>In a short phone or video call, we see whether we&apos;re a good fit.</li>
            <li>If we both feel it&apos;s a good match, you book the packages you want and we schedule the sessions.</li>
            <li>If it&apos;s not a fit, I delete all your personal data.</li>
          </ol>
        </div>
        <AnfrageFormular en />
      </div>
    </section>
  );
}
