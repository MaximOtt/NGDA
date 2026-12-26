import Firmeninfo from "@/components/Firmeninfo";
import Link from "next/link";
import Image from "next/image";
import Trenner from "@/components/Trenner";
import AngebotsLeiste from "@/components/AngebotsLeiste";
import SchwebeCta from "@/components/SchwebeCta";
import DatingHinweis from "@/components/DatingHinweis";
import type { Metadata } from "next";
import { adressen } from "@/sprache";

export const metadata: Metadata = {
  alternates: adressen("/en"),
  title: { absolute: "Dating coaching in English in Ulm, Munich and online | Nice Guys Dating Academy" },
};

const themen = [
  {
    titel: "Understanding social dynamics",
    bild: { src: "/bilder/weinprobe.jpg", alt: "People at a wine tasting around a table with bottles, glasses and a game, seen from above." },
    text: [
      "There is no Easter Bunny, there is no Tooth Fairy, and there is no method that works on every woman. Understanding how people tick matters more than any routine. Believe it or not, both sexes feel equally lonely. They just have different problems. I want to change your mindset so that flirting feels as easy as asking a colleague what time it is.",
    ],
  },
  {
    titel: "Showing up with confidence",
    bild: { src: "/bilder/strasse.jpg", alt: "A busy business street, in the middle a confident man in a coat with a briefcase." },
    text: [
      "“Fake it till you make it” will be our motto.",
      "While we work together, you'll notice that a lot of the (often negative) things you believed about yourself simply aren't true. You'll also see that the world works quite differently than you thought, and that the other sex isn't that complicated or mysterious after all. Through these experiences and lots of practice, you become more confident almost automatically. And not just when flirting.",
    ],
  },
  {
    titel: "Attraction …",
    bild: { src: "/bilder/spiegel.jpg", alt: "A man in a suit stands in front of a mirror adjusting his tie." },
    text: [
      "… is more than muscles and a flat stomach. It's also how you carry yourself, your clothes, how you smell and a lot more. A few simple tweaks can change a lot.",
    ],
  },
  {
    titel: "Spotting and taking chances",
    bild: { src: "/bilder/aufzug.jpg", alt: "A man and a woman talking in a lift." },
    text: [
      "Maybe you see someone on the street. Maybe you meet someone at the gym or at an event. Or maybe someone holds the door so you still catch the train.",
      "Chances to meet someone new aren't magic coincidences from fairy-tale films. You can find them every day. I'll show you how to spot them and how to create them.",
    ],
  },
  {
    titel: "The first contact",
    bild: { src: "/bilder/bibliothek.jpg", alt: "A man and a woman greet each other with a handshake in a library." },
    text: [
      "You see someone you'd like to talk to and have no idea how? Or you have a match on an app and you're completely lost about what to say? Don't worry, with a bit of practice it really isn't that hard. I'll show you the exercises I used myself to get over my fear, we'll go through different kinds of openers, and we'll practise together.",
    ],
  },
  {
    titel: "Communication",
    bild: { src: "/bilder/sonnenschirm.jpg", alt: "A man and a woman sitting together under a parasol, flirting." },
    zitate: [
      "Help, what am I supposed to reply to that?!",
      "I probably shouldn't have said that …",
      "But that's not what I meant!?",
    ],
    text: [
      "If you sometimes have thoughts like these while texting or on a date, or you never know what to do with that awkward silence, I can definitely help. You'll become a more interesting person to talk to, whether you're approaching someone, chatting or on a date. You'll learn to be playful and charming without being pushy.",
    ],
  },
  {
    titel: "What comes next",
    bild: { src: "/bilder/paar-haus.jpg", alt: "A couple leaving a house at sunset, followed by cats, while a woman watches from the window." },
    text: [
      "You've had a date or two and you have a good feeling. But how do you take it further? Relax, you don't have to wait until the wedding for the first kiss. I'll help you find your own style for the next steps without being pushy.",
      "This is also where we work on turning a flirt into a relationship.",
    ],
  },
];

const kultur = [
  "You don't know whether that blunt answer was rude or just German.",
  "You wonder why nobody ever starts a conversation at the bar.",
  "You can't tell whether she's not interested or just reserved.",
  "You're not sure whether to pay for her or split the bill.",
  "You don't know whether “we should meet up sometime” actually means anything.",
  "People keep telling you to not bring flowers to dates.",
];

const faqs = [
  {
    frage: "Who is behind the Nice Guys Dating Academy?",
    antwort: [
      "Me, Maxim Ott. Physicist, data scientist and probably the nerdiest dating coach in Germany. I coach nice, honest men in Ulm, Munich and online, in English and in German. The intro call is free.",
    ],
  },
  {
    frage: "Do you coach in English?",
    antwort: [
      "Yes. All sessions can be in English, online or in person in Ulm or Munich. If you want to practise a bit of German along the way, we can do that too.",
    ],
  },
  {
    frage: "How does the coaching work?",
    antwort: [
      "We start with a free, no-strings intro call where we talk about your current situation and your goals. If we decide we can work well together, we put together a plan just for you: one-to-one coaching, practical exercises and ongoing support.",
    ],
  },
  {
    frage: "Do we always meet in person or is online possible?",
    antwort: [
      "Of course we can meet online or in person, as long as you don't live too far from Ulm or Munich. Some exercises work better face to face, but we'll talk about that when we get there.",
    ],
  },
  {
    frage: "Is it suitable for beginners?",
    antwort: [
      "Absolutely! Whether you're new to dating or want to build on what you already know, I adapt to where you are.",
    ],
  },
  {
    frage: "How long does it take?",
    antwort: [
      "AfTeR tWo WeEkS yOu'Ll Be A cAsAnOvA!",
      "Nonsense, of course. Sure, I could sum up everything I know in one weekend (that's roughly what a lot of coaches' seminars are), but it wouldn't help you much. Think of it like a dance class: you keep going back until you reach the level you want. You don't learn it all in one weekend. Realistically, plan for a few months.",
    ],
  },
  {
    frage: "Do you only help men?",
    antwort: [
      "No, I'm not strict about that. I definitely know men's problems better and have more experience coaching men. But if you're a woman and my profile convinces you enough to give it a try: I'll do my best!",
    ],
  },
];

export default function HomeEn() {
  return (
    <>
      <Firmeninfo en />
      <DatingHinweis />
      {/* HERO */}
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <span className="tag">Dating coaching in English</span>
            <h1>
              Nobody is ashamed of taking a <span className="akzent">cooking class</span>
            </h1>
            <hr className="strich" />
            <p className="lead">
              We take dance lessons, go to the gym, book language courses. But when it comes to flirting, approaching
              someone and dating, we're supposed to just “naturally” know how? Nonsense. Flirting is a skill, and like
              any skill, you can learn it. No macho stuff, no memorised pickup lines. Your way.
            </p>
            <div className="btn-reihe">
              <Link href="/en/free-call" className="btn btn--primaer">
                Book a free intro call
              </Link>
            </div>
          </div>
          <div className="hero__bild">
            <Image
              src="/bilder/maxim.jpg"
              alt="Maxim standing outside in front of trees, smiling with his arms crossed."
              width={800}
              height={1000}
              priority
            />
            <Link href="/en/about" className="btn btn--primaer hero__ueber nur-mobil">
              Who I am
            </Link>
            <div className="hero__badge nur-desktop">
              <strong>Money-back guarantee</strong>
              on the Starter Package
            </div>
          </div>
        </div>
      </section>

      <Trenner von="beige" nach="schiefer" form="ecke-unten" />
      <AngebotsLeiste en />
      <Trenner von="schiefer" nach="beige" form="ecke" gespiegelt />

      {/* MISSION */}
      <section className="section">
        <div className="container grid-2">
          <div>
            <span className="tag">Why I do this</span>
            <h2>Nice people shouldn't miss out on love</h2>
          </div>
          <p className="lead" style={{ margin: 0 }}>
            I started coaching because I think it's unfair that nice people so often miss out on love. If you just
            don't meet women, your chats keep fizzling out or you never get to a second date, I'll give you practical
            advice you can actually use. Together we work on showing your best self, so you can find the right
            partner and build a fulfilling, long-term relationship.
          </p>
        </div>
      </section>

      {/* DATING IN GERMANY */}
      <section id="dating-in-germany" className="section section--dunkel">
        <div className="container">
          <span className="tag">For internationals</span>
          <h2>Dating in Germany: what's different?</h2>
          <hr className="strich" />
          <p className="lead">
            You moved here for your studies or your job. And at some point you noticed: dating doesn&apos;t work for
            you here. Something seems off. Maybe you know some of these:
          </p>
          <ul className="kultur-fragen lead">
            {kultur.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
          <p className="lead">
            Sound familiar? I&apos;m happy to answer these questions, explain what&apos;s going on behind them and, if
            you like, practise with you how to handle them.
          </p>
          <p className="hinweis-en" style={{ marginTop: "1.5rem" }}>
            Of course these are generalisations. Germans aren't all the same, and neither are you. In coaching we look
            at your situation, not at clichés.
          </p>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="section section--terra">
        <div className="container grid-2 fuer-wen">
          <div className="fuer-wen__kopf">
            <span className="tag">Who it's for</span>
            <h2>Who the coaching is for</h2>
          </div>
          <div>
            <p style={{ marginTop: 0 }}>
              My coaching is for you if you're an honest, thoughtful and maybe rather quiet guy, but somehow love just
              isn't working out.
            </p>
            <p>
              Maybe you're completely confident at work, but as soon as it comes to dating, you feel unsure. Maybe you
              don't know how to start a conversation or show that you're interested, or what to do on a date. And
              maybe a new country with new rules makes it all a bit harder.
            </p>
            <p style={{ marginBottom: 0 }}>
              <strong>
                If you're ready to admit things to yourself, try new things and work on yourself, we'll get on just
                fine.
              </strong>
            </p>
          </div>
        </div>
      </section>

      {/* WHAT CHANGES */}
      <section className="section themen-leiste">
        <div className="container">
          <span className="tag">What you'll learn</span>
          <h2>What changes for you</h2>
          <hr className="strich" />
          <div className="themen nur-gross">
          {themen.map((t, i) => (
            <div key={t.titel} className={i % 2 === 1 ? "thema thema--gedreht" : "thema"}>
              {t.bild ? (
                <div className="thema__bild">
                  <Image src={t.bild.src} alt={t.bild.alt} width={900} height={675} />
                </div>
              ) : null}
              <div className={t.bild ? "" : "thema__text-only"}>
                <h3>{t.titel}</h3>
                {t.zitate ? (
                  <ul className="zitate">
                    {t.zitate.map((z) => (
                      <li key={z}>“{z}”</li>
                    ))}
                  </ul>
                ) : null}
                {t.text.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
          </div>
        </div>
        <div className="themen-leiste__spur nur-klein" tabIndex={0} aria-label="Topics, scroll sideways">
          {themen.map((t) => (
            <article key={t.titel} className="themen-karte">
              <div className="themen-karte__bild">
                <Image src={t.bild.src} alt={t.bild.alt} width={600} height={600} />
              </div>
              <h3>{t.titel}</h3>
              {t.zitate ? (
                <ul className="zitate">
                  {t.zitate.map((z) => (
                    <li key={z}>“{z}”</li>
                  ))}
                </ul>
              ) : null}
              {t.text.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </article>
          ))}
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="section section--creme">
        <div className="container">
          <span className="tag">Working together</span>
          <h2>How we work together</h2>
          <hr className="strich" />
          <div className="grid-3">
            <div className="karte">
              <span className="karte__nr">01</span>
              <h3>Your way</h3>
              <p>
                Everyone is different, with different strengths and weaknesses. That's why you won't get generic videos
                and seminars from me, but advice tailored to you. In the end you should develop your own style, one
                that feels completely natural to you.
              </p>
            </div>
            <div className="karte">
              <span className="karte__nr">02</span>
              <h3>Your pace</h3>
              <p>
                You decide when and how we meet, session by session. No contract, no mandatory seminars, no hidden
                fees.
              </p>
            </div>
            <div className="karte">
              <span className="karte__nr">03</span>
              <h3>Satisfaction guarantee</h3>
              <p>
                I believe in what I offer. That's why you get your money back for the first three coaching sessions if
                you're not happy, even if we've already done all three. After that, you decide whether you want to
                keep going.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* A SESSION */}
      <section className="section section--dunkel">
        <div className="container grid-2">
          <div>
            <span className="tag">A session</span>
            <h2>What a typical session could look like</h2>
            <ol className="ablauf">
              <li>We look at what has happened since we last met.</li>
              <li>We analyse a specific situation that didn't go the way you wanted.</li>
              <li>We come up with a realistic alternative and practise how you can try it next time.</li>
              <li>You get a concrete task for the time until we meet again.</li>
            </ol>
          </div>
          <div className="bild-rund">
            <Image
              src="/bilder/paar-haus.jpg"
              alt="A couple leaving a house at sunset, followed by cats."
              width={900}
              height={675}
            />
          </div>
        </div>
      </section>

      {/* PRICES */}
      <section className="section" style={{ padding: "3.5rem 0" }}>
        <div className="container cta">
          <span className="tag">Prices</span>
          <h2>What does it cost?</h2>
          <p className="lead">
            No surprises, no hidden prices. You'll find all packages and prices at a glance{" "}
            <Link href="/en/services">on the prices page</Link>.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--creme">
        <div className="container">
          <span className="tag">FAQ</span>
          <h2>Frequently asked questions</h2>
          <hr className="strich" />
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.frage}>
                <summary>{f.frage}</summary>
                {f.antwort.map((a) => (
                  <p key={a}>{a}</p>
                ))}
              </details>
            ))}
          </div>
        </div>
      </section>
      <SchwebeCta en />
    </>
  );
}
