import type { Metadata } from "next";
import Link from "next/link";
import { CampCountdown } from "@/components/Countdown";
import { StartForm } from "@/components/StartForm";
import { camp, site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "90-Day Lock-in Camp",
  description: `${camp.fullName}. ${camp.datesShort}. Training program, nutrition plan, weekly check-ins, group workouts and a travel camp. First round ${camp.price}.`,
  openGraph: {
    title: `${camp.fullName} — ${camp.datesShort}`,
    description: `First round ${camp.price}. Lock in for 90 days and become Superhuman.`,
    images: ["/images/omar-winners.jpg"],
  },
};

const timeline = [
  { n: "Prep", title: "Prep week", text: "The week before Day 1: your training plan and nutrition are set up so you start ready." },
  { n: "Day 1", title: camp.startLabel, text: "Lock in. Training, nutrition and weekly check-ins start together." },
  { n: "Weekly", title: "Check-ins", text: "Omar reviews your progress every week and adjusts the plan." },
  { n: "Day 90", title: camp.endLabel, text: "Look back at Day 1 and see who you became." },
];

const problems = [
  "You start strong every January, then life takes over by February.",
  "You train, but without a plan, so the results stop coming.",
  "You eat “clean” but you don’t know if it fits your goal.",
  "You train alone, with nobody to hold you to it.",
];

export default function CampPage() {
  return (
    <>
      <section className="hero camp-hero">
        <div className="hero-bg" style={{ backgroundImage: "url(/images/omar-winners.jpg)" }} aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="wrap hero-content">
          <p className="kicker">First round · Applications open</p>
          <h1>
            90 days.
            <br />
            Locked in.
          </h1>
          <p className="lead">
            The {camp.fullName}. {camp.datesShort}. Training, nutrition, weekly check-ins and the Superhuman crew. One
            goal: the version of you that shows up on Day 90.
          </p>
          <CampCountdown />
          <div className="camp-price-row">
            <span className="camp-price">{camp.price}</span>
            <span className="muted">{camp.priceNote}</span>
          </div>
          <div className="btn-row">
            <a className="btn btn-solid" href="#apply">
              Apply for the Camp
            </a>
            <a className="btn" href={whatsappHref(camp.whatsappText)} target="_blank" rel="noreferrer">
              Ask Coach Omar
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="kicker">The problem</p>
            <h2>Motivation doesn&apos;t last. Systems do.</h2>
            <ul className="quiet-list">
              {problems.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="kicker">The promise</p>
            <h2>Give Omar 90 days.</h2>
            <p>
              For 90 days you follow one plan, eat for your goal, check in every week and train next to people who are
              chasing their own goals as hard as you. Day 90 is where it shows, in what you can do and in the mirror.
            </p>
            <div className="pillars">
              {camp.tracks.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap">
          <p className="kicker">What&apos;s inside</p>
          <h2>Everything you need for 90 days</h2>
          <p>{camp.format}.</p>
          <div className="grid-3" style={{ marginTop: "1.4rem" }}>
            {camp.includes.map((item, i) => (
              <article className="card" key={item.title}>
                <p className="muted">{String(i + 1).padStart(2, "0")}</p>
                <h3>{item.title}</h3>
                <p style={{ marginBottom: 0 }}>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker">Timeline</p>
          <h2>{camp.datesShort}</h2>
          <div className="grid-4" style={{ marginTop: "1.2rem" }}>
            {timeline.map((s) => (
              <div className="card" key={s.n}>
                <p className="muted">{s.n}</p>
                <h3>{s.title}</h3>
                <p style={{ marginBottom: 0 }}>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap split">
          <div className="photo-frame tall ken">
            <img className="photo" src="/images/omar-first-place.jpg" alt="Omar Zoromba on the first-place podium" />
            <span className="badge">Head Coach</span>
          </div>
          <div>
            <p className="kicker">Your coach</p>
            <h2>{site.founder}</h2>
            <p>
              Finswimming world champion. Hybrid athlete. HYROX coach. Omar has coached more than 300 people and built
              Superhuman on one idea: health is what your body can do, not just how it looks.
            </p>
            <div className="btn-row">
              <a className="btn btn-solid" href="#apply">
                Lock in with Omar
              </a>
              <Link className="btn" href="/about">
                The story
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="apply">
        <div className="wrap" style={{ maxWidth: 920 }}>
          <p className="kicker">Apply · {camp.price}</p>
          <h2 className="metal">Apply for the 90-Day Lock-in Camp</h2>
          <p>
            Four short steps. Omar reviews every application. After approval you pay {camp.price} on InstaPay and get
            your prep-week instructions. Medical details stay private and are never shown on the website.
          </p>
          <StartForm campMode />
        </div>
      </section>
    </>
  );
}
