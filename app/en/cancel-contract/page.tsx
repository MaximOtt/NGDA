import { adressen } from "@/sprache";
import Link from "next/link";
import type { Metadata } from "next";
import WiderrufFormular from "@/components/WiderrufFormular";

export const metadata: Metadata = {
  alternates: adressen("/en/cancel-contract"),
  title: "Cancel contract", robots: { index: false },
};

export default function CancelContract() {
  return (
    <section className="section">
      <div className="container grid-2" style={{ alignItems: "start" }}>
        <div className="recht">
          <h1>Cancel contract</h1>
          <hr className="strich" />
          <p className="lead">
            You booked something online and want to withdraw from the contract? Just fill in the form and click
            “Confirm withdrawal”. You don’t need to give a reason.
          </p>
          <p>
            As a consumer you can withdraw within 14 days of booking. If you asked me to start the sessions within
            these 14 days, you pay a proportionate amount for the sessions already held. The legally binding
            details are in the{" "}
            <Link href="/widerruf" hrefLang="de">
              Widerrufsbelehrung (German)
            </Link>
            . You can of course also send me your withdrawal by email or letter.
          </p>
        </div>
        <WiderrufFormular en />
      </div>
    </section>
  );
}
