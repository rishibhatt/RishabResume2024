import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "./data";
import { LivePill } from "./live";
import Sprite from "./sprites";
import { TextReveal } from "@/components/motion/text-reveal";
import Dossier, { DossierStage } from "./cases/Dossier";
import ApiForge, { ForgeStage } from "./cases/ApiForge";
import Links, { LinksStage } from "./cases/Links";
import VelvetStage from "./cases/Velvet";
import NotFound from "./NotFound";
import "./cases/cases.css";

/** Each product's opening piece, and the brand story when it has one. */
const DEEP = { dossier: [DossierStage, Dossier], apiforge: [ForgeStage, ApiForge], links: [LinksStage, Links], velvet: [VelvetStage] };

export default function CaseStudy() {
  const { id } = useParams();
  const i = PRODUCTS.findIndex((p) => p.id === id);
  if (i < 0) return <NotFound />;
  const p = PRODUCTS[i];
  const next = PRODUCTS[(i + 1) % PRODUCTS.length];

  const [Stage, Story] = DEEP[p.id];

  return (
    <article className="case" data-tint={p.id}>
      <div className="wrap">
      <Link to="/#products" className="back"><ArrowLeft /> All products</Link>
      <header className="case__head">
        <div>
          <p className="case__name"><Sprite name={p.id} /> {p.name} <LivePill product={p} /></p>
          <TextReveal as="h1" whileInView stagger={0.06} text={p.idea ?? p.tagline} />
          {p.intro && <p className="lede case__intro">{p.intro}</p>}
        </div>
        <div className="actions">
          {p.live && <a className="btn" href={p.url} target="_blank" rel="noopener noreferrer">Visit {p.name} <ArrowUpRight /></a>}
          <a className="btn btn--soft" href={p.repo} target="_blank" rel="noopener noreferrer">Read the code</a>
        </div>
      </header>
      <Stage />
      {p.facts && <dl className="brief">{p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
      <section className="case__row"><h2>The problem</h2><p>{p.problem}</p></section>
      {p.why && <section className="case__row"><h2>The idea</h2><p>{p.why}</p></section>}
      <section className="case__row"><h2>{p.live ? "What I built" : "What I'm building"}</h2><p>{p.built}</p></section>
      </div>
      {Story && <Story />}
      <div className="wrap">
      <section className="case__row">
        <h2>{Story ? "Under the hood" : "Decisions that mattered"}</h2>
        <div>{p.decisions.map((d) => <div key={d.t} className="decision"><h3>{d.t}</h3><p>{d.d}</p></div>)}</div>
      </section>
      <section className="case__row"><h2>Made with</h2><p>{p.stack.join(", ")}</p></section>
      <Link to={`/work/${next.id}`} className="next"><Sprite name={next.id} /><span>Next: {next.name}</span><ArrowRight /></Link>
      </div>
    </article>
  );
}
