import Firmeninfo from "@/components/Firmeninfo";
import { adressen } from "@/sprache";
import Link from "next/link";
import type { Metadata } from "next";
import { ZAHLUNGSLINKS } from "@/zahlung";

export const metadata: Metadata = {
  alternates: adressen("/en/services"),
  title: "Dating coaching in English: prices and packages",
  description:
    "Starter Package with three coaching sessions for €200 including a money-back guarantee, Dating Package with a practice date, group coaching and single sessions for €100. In English. No subscription, no contract.",
};

function Cta({ text = "Book a free intro call", hell = false }: { text?: string; hell?: boolean }) {
  return (
    <Link href="/en/free-call" className={`btn ${hell ? "btn--primaer" : "btn--sekundaer"}`}>
      {text}
    </Link>
  );
}

function Buchen({ href, text = "Book now", hell = false }: { href: string; text?: string; hell?: boolean }) {
  return (
    <a href={href} className={`btn ${hell ? "btn--primaer" : "btn--sekundaer"}`} target="_blank" rel="noopener noreferrer">
      {text}
    </a>
  );
}

export default function ServicesEn() {
  return (
    <>
      <Firmeninfo en />
      {/* INTRO */}
      <section className="section" style={{ paddingBottom: "2rem" }}>
        <div className="container">
          <span className="tag">Prices and packages</span>
          <h1>
            What does it <span className="akzent">cost?</span>
          </h1>
          <hr className="strich" />
          <p className="lead">
            I want you to know exactly what you're getting into. That's why there are no subscriptions, no contracts
            and no hidden costs. You pick whatever suits you right now. All sessions are available in English.
          </p>
          <p className="lead">And if you're not sure yet: the intro call is free. You can book and pay securely via Stripe right here, or we talk first and I send you the link afterwards.</p>
          <p className="hinweis">All prices are final. As a small business (§ 19 UStG) I do not charge VAT. Info on your <Link href="/widerruf" hrefLang="de">right of withdrawal (German)</Link>.</p>
        </div>
      </section>

      {/* STARTER + EINZELSTUNDE */}
      <section className="section" style={{ paddingTop: "1.5rem" }}>
        <div className="container grid-2" style={{ alignItems: "stretch" }}>
          <div id="starter-paket" className="angebot preis-karte preis-karte--hervor">
            <span className="badge">Start here</span>
            <h2 className="karten-titel">Starter Package</h2>
            <div className="preis">
              €200 <small>for 3 sessions</small>
            </div>
            <p style={{ opacity: 0.85 }}>with a money-back guarantee</p>
            <p>
              Three sessions in which we look at where you are and where you want to go. Not just theory: we take apart
              real situations from your life and try out the first exercises together.
            </p>
            <ul className="haken">
              <li>We clarify your goals and your current situation.</li>
              <li>We find out what has been holding you back in dating.</li>
              <li>We work on a specific situation, for example approaching someone, texting or the date itself.</li>
              <li>Between sessions you get a small task to try out.</li>
            </ul>
            <p>
              <strong>My guarantee:</strong> If you're not happy after the three sessions, you get your money back. No
              discussion. Even if we've done all three sessions together.
            </p>
            <div className="btn-reihe">
              <Buchen hell href={ZAHLUNGSLINKS.starter} text="Book the Starter Package" />
              <Cta text="Free intro call first" />
            </div>
          </div>

          <div id="einzelstunde" className="angebot preis-karte">
            <span className="tag">After that</span>
            <h2 className="karten-titel">Single Session</h2>
            <div className="preis">
              €100 <small>per session</small>
            </div>
            <p className="hinweis">For everyone who wants to keep going.</p>
            <p>
              You don't learn dating in a weekend. Just like you don't learn dancing in a weekend. With single sessions
              we carry on from wherever you are. Session by session, at your pace.
            </p>
            <ul className="haken">
              <li>No contract</li>
              <li>No minimum number of sessions</li>
              <li>Each session is billed separately</li>
              <li>Need a break? Always fine.</li>
            </ul>
            <div className="btn-reihe">
              <Buchen hell href={ZAHLUNGSLINKS.einzelsession} text="Book sessions" />
              <Cta />
            </div>
          </div>
        </div>
      </section>

      {/* BUDDY */}
      <section className="section" style={{ paddingTop: 0, paddingBottom: "2.5rem" }}>
        <div className="container">
          <p id="buddy" className="angebot buddy-zeile">
            <span aria-hidden="true">🤝</span>
            <span>
              <strong>Buddy system, +20%:</strong> For the Starter Package and single sessions you can bring a friend.
              An outside view is often worth its weight in gold. Just tick the box when you pay.
            </span>
          </p>
        </div>
      </section>

      {/* DATING PAKET */}
      <section className="section section--dunkel dp-alt">
        <div className="container grid-2" style={{ alignItems: "start" }}>
          <div>
            <span className="tag">Practise before it counts</span>
            <h2>Dating Package</h2>
            <hr className="strich" />
            <p className="lead">
              Talking and analysing is good. But at some point you have to try it out. Ideally somewhere nothing is at
              stake.
            </p>
            <ol className="ablauf">
              <li>
                <span><strong>Prep talk with me.</strong> What do you want to practise? What do we look out for? We
                decide how the date should go.</span>
              </li>
              <li>
                <span><strong>The practice date.</strong> You meet one of my female colleagues and have a conversation
                that's as natural as possible. Or you play through specific situations.</span>
              </li>
              <li>
                <span><strong>Debrief with me.</strong> We go through everything: what went well, what will you try
                differently next time?</span>
              </li>
            </ol>
            <p className="hinweis" style={{ marginTop: "1.2rem" }}>
              This is about role play and focused practice. Not matchmaking and not real dates.
            </p>
          </div>
          <div id="dating-paket" className="angebot preis-karte preis-karte--spannend">
            <span className="badge">Most exciting</span>
            <h3>Two options</h3>
            <p className="hinweis">Like climbing: with a rope or without.</p>
            <div className="optionen">
              <div className="option">
                <h4>Top Rope</h4>
                <div className="option__preis">€360</div>
                <p style={{ margin: 0 }}>I'm there during the practice date, give you feedback on the spot and step in if you get stuck.</p>
                <Buchen href={ZAHLUNGSLINKS.topRope} text="Book Top Rope" />
              </div>
              <div className="option">
                <h4>Free Solo</h4>
                <div className="option__preis">€260</div>
                <p style={{ margin: 0 }}>Just you and my colleague. Closer to the real thing. The feedback comes afterwards.</p>
                <Buchen href={ZAHLUNGSLINKS.freeSolo} text="Book Free Solo" />
              </div>
            </div>
            <p className="hinweis">The prep talk and debrief with me are included in both options.</p>
            <Cta hell text="Ask about the Dating Package" />
          </div>
        </div>
      </section>

      {/* GRUPPE */}
      <section className="section">
        <div className="container grid-2" style={{ alignItems: "center" }}>
          <div id="alle-fuer-einen" className="angebot preis-karte preis-karte--hervor">
            <span className="tag">For groups of 3 to 10 people</span>
            <h2 className="karten-titel">All for One</h2>
            <div className="preis">
              from €200 <small>3+ people</small>
            </div>
            <p style={{ opacity: 0.85 }}>€200 for 3 people, + €10 for each additional person. You choose the number of extra people when you pay.</p>
            <p>
              You're a group of friends, flatmates or a team, and dating is on all your minds? Then let's do it
              together.
            </p>
            <p>
              You can ask for a topic in advance, for example approaching people, online dating or the first date. Or
              we keep it open and see what's on your mind.
            </p>
            <div className="btn-reihe">
              <Buchen hell href={ZAHLUNGSLINKS.gruppe} text="Book for your group" />
              <Cta text="Ask about a group" />
            </div>
          </div>
          <div>
            <h2>Learning is easier together</h2>
            <p className="lead">
              When the others have the same questions, asking gets a lot easier. And you laugh more.
            </p>
            <p>
              Example: three of you pay €200. Five pay €220, ten pay €270. How you split it is up to you.
            </p>
          </div>
        </div>
      </section>

      {/* INDIVIDUELL */}
      <section className="section section--creme">
        <div className="container">
          <div id="individuell" className="angebot">
            <span className="tag">Custom offers</span>
            <h2>Need something else?</h2>
            <hr className="strich" />
            <p className="lead">No problem. Talk to me and we'll find something that fits. For example:</p>
            <div className="grid-3" style={{ marginTop: "1.5rem", alignItems: "stretch" }}>
              <div className="karte">
                <h3>Infield Coaching</h3>
                <p style={{ marginBottom: 0 }}>
                  We go out together. I show you how I start conversations. Then you try it yourself, and I give you feedback on the spot.
                </p>
              </div>
              <div className="karte">
                <h3>Live support</h3>
                <p style={{ marginBottom: 0 }}>
                  You're staring at a message and don't know what to reply? Text me on WhatsApp and I'll answer as fast
                  as I can.
                </p>
              </div>
              <div className="karte">
                <h3>Something completely different?</h3>
                <p style={{ marginBottom: 0 }}>
                  Whatever you're struggling with: talk to me and we'll find a solution.
                </p>
              </div>
            </div>
            <p className="hinweis" style={{ marginTop: "1.2rem" }}>We agree on price and scope beforehand.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section--dunkel">
        <div className="container cta">
          <h2>Any questions?</h2>
          <p className="lead">
            Let's just have a chat first, no strings attached. What do you have in mind? Is my coaching right for
            you? You don't have to commit to anything.
          </p>
          <div className="btn-reihe">
            <Link href="/en/free-call" className="btn btn--primaer">
              Book a free intro call
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
