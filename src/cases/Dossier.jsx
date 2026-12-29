import { useEffect, useRef, useState } from "react";
import { ArrowRight, RotateCcw, Shuffle, Upload } from "lucide-react";
import { Chapter, Compare, Decision, contrast, reduced, useSeen } from "./parts";

/** Ten of Dossier's looks, with the stage and text colours its own home page gives them. The people are samples. */
const LOOKS = [
  ["true-north", "True North", "Sam Okafor", "#2148d9", "#ffffff"],
  ["sugar-rush", "Sugar Rush", "Lily Chen", "#ffb7da", "#2a0716"],
  ["big-noise", "Big Noise", "Arjun Mehta", "#ffd84a", "#1a1303"],
  ["paper-trail", "Paper Trail", "Meera Iyer", "#14432f", "#ffffff"],
  ["zero-g", "Zero G", "Kai Tanaka", "#c3cde0", "#10141c"],
  ["night-shift", "Night Shift", "Dev Malhotra", "#17181b", "#ffffff"],
  ["driftglass", "Driftglass", "Nora Lind", "#f4b09a", "#1d1210"],
  ["silver-hour", "Silver Hour", "Theo Laurent", "#3a0f0b", "#ffffff"],
  ["soft-signal", "Soft Signal", "Priya Nair", "#f3cfd0", "#2b0f14"],
  ["slow-sunday", "Slow Sunday", "Elena Rossi", "#b8202b", "#ffffff"],
].map(([id, name, person, stage, ink]) => ({ id, name, person, stage, ink }));

export const LANES = ["M3.5 3.5H15.5a12.5 12.5 0 0 1 0 25H3.5", "M3.5 10H15.5a6 6 0 0 1 0 12H3.5", "M3.5 16H15.5"];

export function DossierMark({ grid }) {
  return (
    <svg className="lanes" viewBox="0 0 32 32" aria-hidden="true">
      {grid && <path className="lanes__grid" d={Array.from({ length: 9 }, (_, i) => `M${i * 4} 0V32M0 ${i * 4}H32`).join("")} />}
      <g fill="none" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round">
        {LANES.map((d) => <path key={d} d={d} pathLength="1" />)}
      </g>
      {grid && <g className="lanes__spine">{LANES.map((d) => <path key={d} d={d} />)}</g>}
    </svg>
  );
}

export const DossierLogo = () => <span className="ds-logo"><DossierMark />dossier</span>;

const shot = (id, kind) => `/work/looks/${id}-${kind}.webp`;

/** The home page idea, working: tap a look and its colour floods the stage from that point. */
export function DossierStage() {
  const { ref, live } = useSeen(0.3);
  const touched = useRef(false);
  const [on, setOn] = useState({ look: LOOKS[0], from: LOOKS[0], x: "70%", y: "60%" });
  const { look, from, x, y } = on;

  useEffect(() => {
    if (reduced()) return;
    const t = setInterval(() => {
      if (touched.current || !live.current || document.hidden) return;
      setOn((s) => ({ look: LOOKS[(LOOKS.indexOf(s.look) + 1) % LOOKS.length], from: s.look, x: "70%", y: "60%" }));
    }, 3800);
    return () => clearInterval(t);
  }, [live]);

  const wear = (e, next) => {
    touched.current = true;
    if (next === look) return;
    const box = ref.current.getBoundingClientRect();
    const r = e.currentTarget.getBoundingClientRect();
    setOn({ look: next, from: look, x: `${r.left + r.width / 2 - box.left}px`, y: `${r.top + r.height / 2 - box.top}px` });
  };

  return (
    <div ref={ref} className="ds-stage" style={{ background: from.stage, color: look.ink }}>
      <i key={look.id} className="ds-flood" style={{ background: look.stage, "--x": x, "--y": y }} />
      <div className="ds-stage__copy">
        <DossierLogo />
        <p className="ds-head">Turn your resume into a website.</p>
        <div className="ds-dock" role="group" aria-label="Try a look on this page">
          {LOOKS.map((l) => (
            <button key={l.id} type="button" aria-label={l.name} aria-pressed={l === look} onClick={(e) => wear(e, l)}>
              <img src={shot(l.id, "phone")} alt="" width="480" height="1039" />
            </button>
          ))}
        </div>
        <p>{look.name}, on a sample resume</p>
      </div>
      <div className="ds-devices">
        {["desk", "phone"].map((k) => (
          <div key={k} className={`ds-${k}`}>
            <img src={shot(from.id, k)} alt="" />
            <img key={look.id} className="ds-wipe" src={shot(look.id, k)} alt={k === "phone" ? `${look.person}'s sample site in the ${look.name} look` : ""} />
          </div>
        ))}
      </div>
    </div>
  );
}

const Before = () => (
  <div className="old-ds">
    <span className="old-ds__logo">
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="10" fill="#0d0e14" />
        <g stroke="#f5f3ff" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeWidth="2.75">
          <path d="M20 8.2 31.6 13.1 20 18 8.4 13.1 20 8.2Z" fill="#f5f3ff" strokeWidth="1.6" /><path d="M8.4 20.1 20 25l11.6-4.9" /><path d="M8.4 27.3 20 32.2l11.6-4.9" />
        </g>
      </svg>
      <span>Doss<i>ı</i>er</span>
    </span>
    <p className="old-ds__head">Your resume, set as a <mark>website.</mark></p>
    <p className="old-ds__data"><span>No. 014</span><span>Display 32 / 20 / 14</span></p>
  </div>
);
const After = () => (
  <div className="new-ds">
    <DossierLogo />
    <p className="ds-head">Turn your resume into a website.</p>
    <span className="ds-btn">Upload my resume <i><Upload /></i></span>
  </div>
);

function Mark() {
  const [run, setRun] = useState(0);
  return (
    <div className="ds-mark">
      <button type="button" className="ds-mark__big" aria-label="Draw the mark again" onClick={() => setRun(run + 1)}><DossierMark key={run} grid /></button>
      <div className="ds-mark__uses">
        {[LOOKS[0], LOOKS[1], LOOKS[3], LOOKS[2]].map((l) => <span key={l.id} style={{ background: l.stage, color: l.ink }}><DossierLogo /></span>)}
      </div>
    </div>
  );
}

const NEUTRALS = [["Page", "#ffffff"], ["Quiet section", "#f3f3f4"], ["Second text", "#5c5c62"], ["Ink", "#0b0b0c"]];

function Colour() {
  return (
    <div className="ds-colour">
      <ul className="ds-neutral">{NEUTRALS.map(([n, c]) => <li key={c} style={{ background: c, color: contrast(c, "#ffffff") > 4 ? "#fff" : "#0b0b0c" }}><b>{n}</b><span>{c}</span></li>)}</ul>
      <ul className="ds-stages">
        {LOOKS.map((l) => (
          <li key={l.id} style={{ background: l.stage, color: l.ink }}><b>{l.name}</b><span>{l.stage}</span><span>{contrast(l.stage, l.ink).toFixed(1)} to 1</span></li>
        ))}
      </ul>
    </div>
  );
}

const SCALE = [
  ["Pick a look", "Page heading", "52 to 104px", "Funnel Display 600, tracked -0.045em", "h1"],
  ["Your words stay the same", "Section heading", "38 to 76px", "Funnel Display 600, tracked -0.04em", "h2"],
  ["Upload the PDF you already have, pick a look and share the link.", "Lead", "18 to 21px", "Funnel Sans 400", "lead"],
  ["PDF, up to 4 MB", "Small print", "15px, the smallest size", "Funnel Sans 400", "small"],
];

function Type() {
  return (
    <ul className="spec ds-type">
      {SCALE.map(([sample, role, size, face, k]) => (
        <li key={k}><p className={`ds-t-${k}`}>{sample}</p><p className="spec__meta"><b>{role}</b><span>{size}</span><span>{face}</span></p></li>
      ))}
    </ul>
  );
}

const SCHEMES = [["Paper", "#ffffff", "#0b0b0c"], ["Sun", "#ffd84a", "#1a1303"], ["Cobalt", "#2148d9", "#ffffff"], ["Night", "#17181b", "#ffffff"], ["Candy", "#ffb7da", "#2a0716"], ["Forest", "#14432f", "#ffffff"]];
const FACES = ['"Funnel Display", sans-serif', "Georgia, serif", '"JetBrains Mono", monospace'];
const START = { headline: 100, corners: 18, face: 0, scheme: 2 };

/** The Design panel from Dossier's studio, cut down to the controls that make the point. */
function Studio() {
  const [s, setS] = useState(START);
  const set = (patch) => setS((v) => ({ ...v, ...patch }));
  const [, bg, ink] = SCHEMES[s.scheme];
  const changed = Object.keys(START).some((k) => s[k] !== START[k]);
  return (
    <div className="ds-studio">
      <div className="ds-canvas" style={{ background: bg, color: ink, fontFamily: FACES[s.face] }}>
        <p style={{ fontSize: `${0.46 * s.headline}px` }}>Kai Tanaka</p>
        <p>I build sites that float a little.</p>
        <div>{["zero-g", "sugar-rush"].map((id) => <img key={id} src={shot(id, "desk")} alt="" loading="lazy" style={{ borderRadius: s.corners }} />)}</div>
      </div>
      <div className="ds-sheet">
        <div className="ds-sheet__row"><b>Design</b><button type="button" disabled={!changed} onClick={() => setS(START)}><RotateCcw /> Reset</button></div>
        <div className="ds-schemes" role="group" aria-label="Colour scheme">
          {SCHEMES.map(([n, b, c], i) => <button key={n} type="button" aria-label={n} aria-pressed={i === s.scheme} style={{ background: b, color: c }} onClick={() => set({ scheme: i })}>Aa</button>)}
        </div>
        <label><span>Headline <output>{s.headline}%</output></span><input type="range" data-sound="none" min="60" max="130" step="5" value={s.headline} onChange={(e) => set({ headline: +e.target.value })} /></label>
        <label><span>Corners <output>{s.corners ? `${s.corners}px` : "Square"}</output></span><input type="range" data-sound="none" min="0" max="40" step="2" value={s.corners} onChange={(e) => set({ corners: +e.target.value })} /></label>
        <button type="button" className="ds-shuffle" onClick={() => set({ scheme: (s.scheme + 1) % SCHEMES.length, face: (s.face + 1) % FACES.length })}><Shuffle /> Shuffle</button>
      </div>
    </div>
  );
}

const Buttons = () => (
  <div className="ds-buttons">
    <button type="button" className="ds-btn">Upload my resume <i><Upload /></i></button>
    <button type="button" className="ds-btn ds-btn--line">Use this look</button>
    <button type="button" className="ds-btn ds-btn--text">See prices <ArrowRight /></button>
  </div>
);

const DATA = [["name", "Meera Iyer"], ["role", "Senior Accountant"], ["line", "I close the books and catch what does not add up."]];
const SETS = [
  { name: "Paper Trail", font: '600 1.9rem/1 "Zilla Slab", Georgia, serif', bg: "#F5F8F2", ink: "#14241E", hot: "#B3271E", r: 0 },
  { name: "Big Noise", font: '400 2.4rem/.95 Anton, Impact, sans-serif', bg: "#FF5B3A", ink: "#1B0710", hot: "#1B0710", r: 0 },
  { name: "Driftglass", font: '500 1.9rem/1.06 "Hanken Grotesk", sans-serif', bg: "#FBFCFC", ink: "#16211F", hot: "#1C6B68", r: 16 },
];

/** Same three fields, three sets of rules. */
function Engine() {
  const [i, setI] = useState(0);
  const t = SETS[i];
  return (
    <div className="ds-engine">
      <dl>{DATA.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <div key={i} className="ds-engine__out" style={{ background: t.bg, color: t.ink, borderRadius: t.r }}>
        <p style={{ font: t.font }}>{DATA[0][1]}</p><p style={{ color: t.hot }}>{DATA[1][1]}</p><p>{DATA[2][1]}</p>
      </div>
      <button type="button" className="ds-btn ds-btn--line" onClick={() => setI((i + 1) % SETS.length)}>Try another look <Shuffle /></button>
    </div>
  );
}

export default function Dossier() {
  return (
    <>
      <Chapter title="The first identity got in the way." text={[
        "In October 2026 Dossier looked like a type foundry's specimen sheet. It had warm paper, a hairline grid, numbered looks, a script wordmark and one violet accent. Every part had a written rule.",
        "The looks are the strongest thing Dossier makes, and that design showed them as small cells in a table. In December I replaced the whole identity. Drag the bar to compare the two.",
      ]}>
        <Compare before={<Before />} after={<After />} label="Compare the old and new Dossier identity" />
      </Chapter>

      <Chapter title="Black and white, until you pick a look." text={[
        "Letting the work bring the colour is the whole brand. Dossier's own interface is black, white and one grey, and every colour on the page comes from the look on stage.",
        "I studied four resume builders before settling on it. All four used a sans-serif, one bright button colour and an anonymous document. On Dossier, a visitor changes the design of the page before signing up, so the brand and the demo are the same thing.",
      ]}>
        <Colour />
        <div className="notes">
          <p>A stage colour fills a whole section or it isn't used. That keeps tints and gradients out.</p>
          <p>A page gets three stage sections at most, so the colour still feels like an event.</p>
          <p>Each stage has its own text colour. The ratios above are worked out live from the two hex values.</p>
        </div>
      </Chapter>

      <Chapter title="Three pages that bend into a D." text={[
        "The mark is three lanes that run to the right and turn back on themselves. Read it as a stack of pages or as the first letter of the name.",
        "It sits on a 32-unit grid with one round 4.2 stroke, so the browser tab and the share card use the same drawing. It has no colour of its own and takes the text colour of whatever it stands on.",
      ]}>
        <Mark />
      </Chapter>

      <Chapter title="One steady voice among many loud ones." text={[
        "Each look brings its own typefaces. Big Noise shouts in Anton and Slow Sunday is set in Bodoni. The interface sits right beside them, so it uses one plain family: Funnel Display for headings and Funnel Sans for everything else.",
        "Headings are set large and tight. Small print stops at 15px, because many people do this on a phone.",
      ]}>
        <Type />
      </Chapter>

      <section className="wrap decs">
        <h2>Interface decisions, and why.</h2>
        <Decision title="Edit it with a thumb" what="The studio's controls sit under the page, in reach of one hand. Every change shows on your own words straight away. Try it here."
          why="The people Dossier is for are often on a phone and rarely designers. Reset is always in view, so trying something costs nothing."><Studio /></Decision>
        <Decision flip title="One filled button per screen" what="Everything else is an outline or a text link. The label says what you get: “Upload my resume”, “Use this look”, “Publish”."
          why="The old home page had four actions in its hero, and none of them led. The press shrinks in 80ms and springs back in 350ms. iPhones have no web vibration, so there the movement is the feedback."><Buttons /></Decision>
        <Decision title="The AI reads. The code designs." what="The model pulls your details out of the PDF and tidies the wording. Rules pick the type, colour and layout."
          why="An early version let the model write the page itself. Now it only fills in fields, so a new look is instant and can't come back broken."><Engine /></Decision>
      </section>
    </>
  );
}
