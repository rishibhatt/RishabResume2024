import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { play } from "tonette";
import { ASKS, CV, EMAIL, GITHUB_USER, JOBS, PRODUCTS, PROJECTS } from "./data";
import { GitHubActivity } from "@/components/ui/github-activity";
import { LivePill } from "./live";
import Me from "./Me";
import { DossierMark } from "./cases/Dossier";
import { LinksMark } from "./cases/Links";
import { ForgeMark } from "./cases/ApiForge";
import "./cases/cases.css";
import Sprite from "./sprites";
import { TextReveal } from "@/components/motion/text-reveal";

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ───────── Hero ───────── */

const BUILDS = ["AI tools.", "web apps.", "dashboards.", "products."];

/** Runs through the list once and rests on the last word, so nothing moves forever. */
function Swap() {
  const [i, set] = useState(() => (reduced() ? BUILDS.length - 1 : 0));
  useEffect(() => {
    if (i === BUILDS.length - 1) return;
    const t = setTimeout(() => set(i + 1), 1700);
    return () => clearTimeout(t);
  }, [i]);
  return <span key={i} className="swapword">{BUILDS[i]}</span>;
}

const CREW = [...PRODUCTS.map((p) => ({ id: p.id, name: p.name, says: p.says })), { id: "rishab", name: "Rishab", says: "Hi, that's me." }];

function Crew() {
  const [who, setWho] = useState(null);
  const poke = (i) => {
    setWho(i);
    play("tap", { transpose: i * 4 });
  };
  return (
    <div className="crew" onMouseLeave={() => setWho(null)}>
      {CREW.map((c, i) => (
        <button key={c.id} type="button" data-sound="none" data-plays="tap" aria-label={`${c.name} says: ${c.says}`}
          data-on={who === i || undefined} style={{ "--i": i }} onMouseEnter={() => setWho(i)} onFocus={() => setWho(i)} onBlur={() => setWho(null)}
          onClick={(e) => {
            poke(i);
            if (!reduced()) e.currentTarget.firstChild.animate(
              [{ transform: "none" }, { transform: "translateY(-46%) scale(.96,1.06)", offset: 0.4 }, { transform: "scale(1.08,.9)", offset: 0.8 }, { transform: "none" }],
              { duration: 520, easing: "cubic-bezier(.22,1,.36,1)" }
            );
          }}>
          {c.id === "rishab" ? <Me /> : <Sprite name={c.id} />}
          {who === i && <span className="bubble" aria-hidden="true">{c.says}</span>}
        </button>
      ))}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero wrap">
      <div className="hero__text">
        <h1 aria-label="Hi, I'm Rishab. I build products.">
          <span aria-hidden="true"><TextReveal text="Hi, I'm Rishab." /><span className="grey">I build <Swap /></span></span>
        </h1>
        <TextReveal as="p" className="lede" delay={0.4} stagger={0.03} blur={6} yOffset="20%"
          text="I'm a design engineer. I draw the brand, design the interface and ship the code. By day I'm a senior frontend engineer at Netsmartz in Mohali, India." />
        <div className="actions">
          <a className="btn" href={`mailto:${EMAIL}`}>Email me</a>
          <a className="btn btn--soft" href={CV} target="_blank" rel="noopener noreferrer">Resume <ArrowUpRight /></a>
        </div>
      </div>
      <div className="hero__panel">
        <Crew />
        <div className="panel">
          <h2>My products</h2>
          <ul>
            {PRODUCTS.map((p) => (
              <li key={p.id}>
                <Link to={`/work/${p.id}`}>
                  <Sprite name={p.id} />
                  <span className="panel__name">{p.name}<small>{p.kind}</small></span>
                  <LivePill product={p} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────── Products: the folders from Dossier's dashboard, each one leads to a case study ───────── */

/** The sheets standing in each folder, front one first. Only the front one is readable. */
const FOLDERS = {
  dossier: { mark: <DossierMark />, sheets: [["Arjun Mehta", "#fff"], ["", "#ffd84a"], ["", "#0b0b0c"]] },
  links: { mark: <LinksMark />, sheets: [["dossier-cv.com/@mirasol", "#fff"], ["", "#f8dfe5"], ["", "#160c10"]] },
  apiforge: { mark: <ForgeMark />, sheets: [["GET /pet/{petId}", "#fffdf9"], ["", "#f6ebdc"], ["", "#ef9a4e"]] },
  velvet: { mark: <img src="/work/velvet.png" alt="" />, sheets: [["Lisbon in four days", "#fffcf8"], ["", "#c9b6e4"], ["", "#f4a896"]] },
};

function Products() {
  return (
    <section id="products" className="wrap">
      <TextReveal as="h2" whileInView stagger={0.06} text="Three products live, one on the way." />
      <ol className="folders">
        {PRODUCTS.map((p) => (
          <li key={p.id}>
            <Link to={`/work/${p.id}`} className="folder" data-tint={p.id}>
              <span className="folder__band" aria-hidden="true" />
              <span className="folder__peek" aria-hidden="true">
                {FOLDERS[p.id].sheets.map(([label, bg], i) => <span key={bg} style={{ background: bg, "--i": i }}>{label}</span>)}
              </span>
              <span className="folder__front">
                <svg className="folder__tab" viewBox="0 0 40 22" aria-hidden="true"><path d="M0 22C11 22 13 0 26 0H40V22Z" /></svg>
                <span className="folder__mark" aria-hidden="true">{FOLDERS[p.id].mark}</span><ArrowUpRight />
                <span className="folder__text"><strong>{p.name}</strong><span>{p.tagline}</span></span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ───────── Client projects: one card in focus, its neighbours behind it ───────── */

function Projects() {
  const n = PROJECTS.length;
  const [at, setAt] = useState(3);
  const start = useRef(null);
  const go = (i) => setAt((i + n) % n);
  const swipe = (d) => { go(at + d); play("swipe"); };

  return (
    <section id="projects" className="projects">
      <div className="wrap">
        <TextReveal as="h2" whileInView stagger={0.06} text="Work I shipped with teams." />
      </div>
      <div className="deck" role="group" aria-label="Projects" onKeyDown={(e) => {
        const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
        if (d) swipe(d);
      }}
        onPointerDown={(e) => { start.current = e.clientX; }}
        onPointerUp={(e) => {
          const dx = e.clientX - (start.current ?? e.clientX);
          start.current = null;
          if (Math.abs(dx) > 40) swipe(dx < 0 ? 1 : -1);
        }}
        onPointerCancel={() => { start.current = null; }}
      >
        {PROJECTS.map((p, i) => {
          let d = (i - at + n) % n;
          if (d > n / 2) d -= n;
          return (
            <article key={p.id} className="poster" data-on={d === 0} aria-hidden={d !== 0}
              style={{ "--d": d, "--a": Math.abs(d), background: p.bg }}
              onClick={() => d !== 0 && swipe(d)}>
              <Sprite name={p.id} />
              <div className="poster__text">
                <h3>{p.name}</h3>
                <small>{p.at}</small>
                <p>{p.text}</p>
                {p.url
                  ? <a href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={d ? -1 : 0}>Open <ArrowUpRight /></a>
                  : <span className="poster__private">Private client work</span>}
              </div>
            </article>
          );
        })}
      </div>
      <div className="dots">
        <button type="button" aria-label="Previous project" data-sound="swipe" onClick={() => go(at - 1)}><ChevronLeft /></button>
        {PROJECTS.map((p, i) => (
          <button key={p.id} type="button" className="dot" aria-label={p.name} aria-current={i === at} data-sound="select" onClick={() => go(i)}><i /></button>
        ))}
        <button type="button" aria-label="Next project" data-sound="swipe" onClick={() => go(at + 1)}><ChevronRight /></button>
      </div>
      <p className="sr" role="status">{PROJECTS[at].name}</p>
    </section>
  );
}

/* ───────── What I can do: pick a request, I answer ───────── */

function Ask() {
  const [i, set] = useState(0);
  const { q, a, link } = ASKS[i];
  return (
    <section id="ask" className="wrap ask">
      <div>
        <TextReveal as="h2" whileInView stagger={0.06} text="What can I do for you?" />
        <div className="chips">
          {ASKS.map((x, n) => (
            <button key={x.q} type="button" aria-pressed={n === i} data-sound="select" onClick={() => set(n)}>{x.q}</button>
          ))}
        </div>
      </div>
      <div className="reply" aria-live="polite">
        <Me />
        <div className="reply__bubble" key={q}>
          <p aria-label={a}>{a.split(" ").map((w, n) => <span key={n} aria-hidden="true" style={{ "--i": n }}>{w} </span>)}</p>
          {link[1].endsWith(".pdf")
            ? <a href={link[1]} target="_blank" rel="noopener noreferrer">{link[0]} <ArrowUpRight /></a>
            : <Link to={link[1]}>{link[0]} <ArrowUpRight /></Link>}
        </div>
      </div>
    </section>
  );
}

/* ───────── Experience ───────── */

function Radio() {
  const [on, setOn] = useState(false);
  const air = () => {
    if (on) return;
    setOn(true);
    [0, 4, 7, 12, 7, 9, 4, 0].forEach((transpose, i) => setTimeout(() => play("select", { transpose }), i * 180));
    setTimeout(() => setOn(false), 2600);
  };
  return (
    <button type="button" className="radio" data-sound="none" data-plays="select" data-on={on} onClick={air}>
      <span className="radio__bars" aria-hidden="true"><i /><i /><i /><i /></span>{on ? "On air" : "Play a jingle"}
    </button>
  );
}

function Experience() {
  return (
    <section id="experience" className="wrap">
      <TextReveal as="h2" whileInView stagger={0.06} text="Where I've worked." />
      <ul className="firms">
        {JOBS.map((j) => <li key={j.company}><span><img src={`/logos/${j.logo}`} alt="" loading="lazy" style={{ height: j.h }} /></span>{j.company}</li>)}
      </ul>
    </section>
  );
}

function Extras() {
  return (
    <section className="wrap">
      <TextReveal as="h2" whileInView stagger={0.06} text="Outside of work." />
      <ul className="facts">
        <li><b>90.8 MHz</b><span>I hosted shows on my college radio station.</span><Radio /></li>
        <li><b>First place</b><span>I won Idea Hunt, a startup competition run by GradCapital.</span></li>
        <li><b>B.Tech, 2021</b><span>Computer science at Guru Nanak Dev Engineering College, Ludhiana.</span></li>
      </ul>
    </section>
  );
}

/* ───────── GitHub: my portrait slides along the card, under your pointer ───────── */

const GREENS = ["var(--l1)", "var(--l2)", "var(--l3)", "var(--l4)"];

function GitHub() {
  const [x, setX] = useState(88);
  // Smaller days on phones, so about half a year fits.
  const [cell] = useState(() => (matchMedia("(max-width: 700px)").matches ? 11 : 17));
  const walk = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setX(Math.min(95, Math.max(5, ((e.clientX - r.left) / r.width) * 100)));
  };
  return (
    <section id="github" className="wrap">
      <TextReveal as="h2" whileInView stagger={0.06} text="What I've pushed lately." />
      <div className="graph" onPointerMove={walk} onPointerDown={walk}>
        <div className="walker" style={{ left: `${x}%` }}><Me /></div>
        <GitHubActivity username={GITHUB_USER} accent={GREENS} cellSize={cell} showMonths label="Most pushes lately"
          className="bg-card dark:bg-card" style={{ width: "100%" }} />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Products />
      <Projects />
      <Ask />
      <Experience />
      <Extras />
      <GitHub />
    </>
  );
}
