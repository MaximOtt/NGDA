import { adressen } from "@/sprache";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: adressen("/en/about"),
  title: "Maxim Ott, English-speaking dating coach in Ulm",
  description:
    "Probably the nerdiest dating coach in Germany: physicist, data scientist and former nerd who had to learn flirting himself.",
};

export default function AboutEn() {
  return (
    <>
      <section className="section">
        <div className="container ueber">
          <div className="ueber__oben">
            <div className="ueber__links">
              <span className="tag">Dating coach in Ulm</span>
              <h1>Who I am</h1>
              <hr className="strich" />
              <p className="lead">
                Probably the <span className="akzent">nerdiest</span> dating coach in Germany.
              </p>
              <div className="karte ueber__karte">
                <h2>Where it all started</h2>
                <p>
                  While others at school played sports or learned the guitar, I played Magic, gamed StarCraft and
                  solved physics problems for fun. Let&apos;s put it this way: my dating success back then was
                  limited.
                </p>
                <p>
                  But I was good at school otherwise, and so far too arrogant to admit that there was something I
                  didn&apos;t understand. So I looked for excuses instead of working on myself.
                </p>
              </div>
            </div>
            <figure className="ueber__bild">
              <Image
                src="/bilder/maxim-magic.jpg"
                alt="Maxim in a hoodie holding up red cards while playing Magic, the table with cards in front of him."
                width={1200}
                height={1600}
                priority
              />
            </figure>
          </div>
          <div className="karte ueber__karte">
            <h2>How that changed</h2>
            <p>
              A few semesters into my physics degree, I finally threw my pride overboard and let a friend help me. He
              gave me the kick up the backside I needed to finally work on myself.
            </p>
            <p>
              So I started to dig into it. Read a lot, tried a lot, got a lot wrong, and at some point I understood
              that social skills aren&apos;t a talent you either have or don&apos;t. <strong>You can learn them.</strong>
            </p>
            <p>
              I didn&apos;t suddenly become a completely different person. But I found my own style, and with it the
              success I&apos;d been looking for.
            </p>
          </div>
          <div className="karte ueber__karte">
            <h2>Why I do this today</h2>
            <p>
              During my studies and my PhD in behavioural economics, I taught a lot and learned how to explain complex
              things in a way people understand. I meet people where they are instead of just running through a
              programme.
            </p>
            <p>
              And that&apos;s exactly how I approach dating with you. It doesn&apos;t matter where you are right now. I
              don&apos;t care about tricks or memorised lines. What matters is that you understand:
            </p>
            <ul className="haken">
              <li>what you&apos;re doing</li>
              <li>why you&apos;re doing it</li>
              <li>and what&apos;s actually going on with the other person</li>
            </ul>
            <p>
              I coach in German and English. Dating in a new country comes with its own questions, and I&apos;m happy
              to help you find your way here.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--dunkel">
        <div className="container cta">
          <h2>We&apos;ll get on well if you …</h2>
          <p className="lead">
            … are an honest, thoughtful guy and ready to work on yourself, even when it sometimes hurts your ego a
            little.
          </p>
          <div className="btn-reihe">
            <Link href="/en/free-call" className="btn btn--primaer">
              Book a free intro call
            </Link>
            <Link href="/en/services" className="btn btn--sekundaer">
              See prices and packages
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
