import { useState } from "react";
import { ArrowRight, Github, Instagram, Link2, Youtube } from "lucide-react";
import { play } from "tonette";
import { Chapter, Compare, Decision } from "./parts";
import { DossierLogo, LANES } from "./Dossier";

const TURNED = ["M3.5 3.5V16a14 14 0 0 0 14 14h11", "M10 3.5V16a7.5 7.5 0 0 0 7.5 7.5h11", "M16.5 3.5V16a1 1 0 0 0 1 1h11"];
export const LinksMark = () => (
  <svg className="lk-mark" viewBox="0 0 32 32" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round">{TURNED.map((d) => <path key={d} d={d} pathLength="1" />)}</g>
  </svg>
);
const LinksLogo = () => <span className="lk-logo"><LinksMark /><span>links</span></span>;

const handle = (s) => s.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 20);

/** Six of the product's looks with their own colours, button style and face. The person is a sample. */
const LOOKS = [
  { id: "Blush", bg: "#f8dfe5", ink: "#2b1219", btn: "#fff", btnInk: "#2b1219", accent: "#e8344a" },
  { id: "Paper", bg: "#fff", ink: "#121214", btnInk: "#121214", accent: "#e8344a", rows: true, serif: true },
  { id: "Ink", bg: "#0c0c0e", ink: "#f4f4f5", btnInk: "#f4f4f5", accent: "#f4f4f5", line: "#f4f4f560" },
  { id: "Field", bg: "#2148d9", ink: "#fff", btn: "#fff", btnInk: "#0b0b0c", accent: "#0b0b0c" },
  { id: "Carpet", bg: "#6b1824", ink: "#fbf5ee", btn: "#fbf5ee", btnInk: "#3a0b13", accent: "#e7b443", serif: true },
  { id: "Jaipur", bg: "#1c2a5c", ink: "#f8f4ec", btn: "#f8f4ec", btnInk: "#1c2a5c", accent: "#e7b443", serif: true },
];

/** The product's promise, working: type a name, pick a look, and the page on the phone is yours. */
export function LinksStage() {
  const [name, setName] = useState("");
  const [look, setLook] = useState(LOOKS[0]);
  const at = handle(name) || "mirasol";
  return (
    <div className="lk-stage lk-sky">
      <div className="lk-stage__copy">
        <LinksLogo />
        <p className="lk-head">All your work behind one link.</p>
        <label className="lk-claim"><span>dossier-cv.com/@</span><input value={name} placeholder="yourname" aria-label="Your name on the sample page" autoCapitalize="none" autoComplete="off" spellCheck="false" onChange={(e) => setName(handle(e.target.value))} /></label>
        <div className="lk-looks" role="group" aria-label="Try a look on the sample page">
          {LOOKS.map((l) => <button key={l.id} type="button" aria-pressed={l === look} data-sound="select" onClick={() => setLook(l)}>{l.id}</button>)}
        </div>
      </div>
      <div className="lk-phone" data-rows={look.rows} data-serif={look.serif} style={{ background: look.bg, color: look.ink, "--bg-look": look.bg, "--btn": look.btn ?? "transparent", "--btn-ink": look.btnInk, "--accent": look.accent, "--edge": look.line ?? "transparent" }}>
        <div key={look.id}>
          <i aria-hidden="true">{at[0].toUpperCase()}</i>
          <p className="lk-phone__name">@{at}</p>
          <p>Illustrator. Picture books and posters.</p>
          <ul>{["The Night Garden", "Print shop", "Commissions open", "Process videos"].map((t, i) => <li key={t} style={{ "--i": i }}>{t}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}

const Parent = () => <div className="new-ds"><DossierLogo /><p className="ds-head">Turn your resume into a website.</p><span className="ds-btn">Upload my resume</span></div>;
const Child = () => <div className="lk-plate lk-sky"><LinksLogo /><p className="lk-head">All your work behind one link.</p><span className="lk-btn">Claim your link</span></div>;

function Sibling() {
  const [ghost, setGhost] = useState(true);
  return (
    <div className="lk-sib">
      <button type="button" aria-pressed={ghost} onClick={() => setGhost(!ghost)}>
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path className="lk-sib__grid" d={Array.from({ length: 9 }, (_, i) => `M${i * 4} 0V32M0 ${i * 4}H32`).join("")} />
          <g fill="none" strokeWidth="4.2" strokeLinecap="round"><g className="lk-sib__ghost">{LANES.map((d) => <path key={d} d={d} />)}</g><g stroke="#e8344a">{TURNED.map((d) => <path key={d} d={d} />)}</g></g>
        </svg>
        <span>{ghost ? "Hide the Dossier mark" : "Show the Dossier mark"}</span>
      </button>
      <div>{["sky", "ink", "white", "blush"].map((g) => <span key={g} className={g === "sky" ? "lk-sky" : undefined} data-ground={g}><LinksLogo /></span>)}</div>
    </div>
  );
}

const COLOURS = [["Links red", "#e8344a", "Whole grounds and the main button", "#160c10"], ["Red deep", "#c61f36", "The same button, under a pointer", "#fff"], ["Ink", "#160c10", "Text and dark tiles", "#fff"], ["Blush", "#f8dfe5", "Quiet cards", "#160c10"], ["Mist", "#f4f2f3", "Quieter cards", "#160c10"]];

const Colour = () => <ul className="lk-colour">{COLOURS.map(([n, c, use, ink]) => <li key={n} style={{ background: c, color: ink }}><b>{n}</b><span>{use}</span><span>{c}</span></li>)}</ul>;

const Type = () => (
  <ul className="spec">
    <li><p className="lk-head">All your work, one link</p><p className="spec__meta"><b>Bricolage Grotesque 800</b><span>Headlines, squeezed to 86% width</span></p></li>
    <li><p className="lk-t-logo">links</p><p className="spec__meta"><b>Fraunces 600</b><span>The logo, and names in the serif looks</span></p></li>
    <li><p className="lk-t-ui">Book a 20-minute call</p><p className="spec__meta"><b>Inter 400 to 600</b><span>Buttons and body text</span></p></li>
  </ul>
);

const KNOWN = [[/(^|\.)github\.com$/, "GitHub", Github], [/(^|\.)youtube\.com$/, "YouTube", Youtube], [/(^|\.)instagram\.com$/, "Instagram", Instagram]];
/** Names a pasted link by its host. Anything that isn't a web address returns null. */
function read(raw) {
  let url;
  try { url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`); } catch { return null; }
  if (!/\.[a-z]{2,}$/i.test(url.hostname)) return null;
  const [, title, Icon] = KNOWN.find(([host]) => host.test(url.hostname)) ?? [null, url.hostname.replace(/^www\./, ""), Link2];
  return { title, Icon };
}

function Paste() {
  const [raw, setRaw] = useState("github.com/mirasol");
  const link = read(raw.trim());
  return (
    <div className="lk-paste">
      <label><span>Paste a link</span><input value={raw} inputMode="url" autoCapitalize="none" autoComplete="off" spellCheck="false" onChange={(e) => setRaw(e.target.value)} /></label>
      <p role="status">{link ? <span key={link.title} className="lk-row"><link.Icon />{link.title}</span> : <span className="lk-row lk-row--empty">Waiting for a web address</span>}</p>
      <div className="lk-looks" role="group" aria-label="Sample links">{["youtube.com/@mirasol", "instagram.com/mirasol", "mirasol.com/shop"].map((u) => <button key={u} type="button" aria-pressed={u === raw} onClick={() => setRaw(u)}>{u.split("/")[0]}</button>)}</div>
    </div>
  );
}

/** A range input does the dragging, so a mouse, a finger and arrow keys all work. Letting go early sends it back. */
function Slide() {
  const [at, setAt] = useState(0);
  const [name, setName] = useState("");
  const [held, setHeld] = useState(false);
  const done = at >= 85;
  const letGo = () => { setHeld(false); if (done) { setAt(100); play("success"); } else setAt(0); };
  return (
    <div className="lk-slidebox lk-sky">
      <p className="lk-head">Your page is a slide away.</p>
      <label className="lk-claim"><span>@</span><input value={name} placeholder="yourname" aria-label="Your username" autoCapitalize="none" autoComplete="off" spellCheck="false" onChange={(e) => { setName(handle(e.target.value)); setAt(0); }} /></label>
      <div className="lk-slide" data-held={held || undefined} data-done={done || undefined} style={{ "--at": at / 100 }}>
        <span aria-hidden="true">{done ? `dossier-cv.com/@${handle(name) || "yourname"}` : "Slide to claim"}</span>
        <i aria-hidden="true"><ArrowRight /></i>
        <input type="range" min="0" max="100" step="5" value={at} data-sound="none" aria-label="Slide to claim the name" aria-valuetext={done ? "Claimed" : `${at}%`}
          onPointerDown={() => setHeld(true)} onPointerUp={letGo} onPointerCancel={letGo} onChange={(e) => setAt(+e.target.value)} />
      </div>
      <p>A demo. Nothing is claimed.</p>
    </div>
  );
}

const ADDRESSES = [
  ["dossier-cv.com/@mira", "Picked. It reads as a profile straight away, and no other page on the site starts with @."],
  ["dossier-cv.com/l/mira", "The first version. The l means nothing to a visitor. These links still work and forward to the new address."],
  ["dossier-cv.com/mira", "The shortest, but every page I add later could collide with someone's name."],
  ["mira.dossier-cv.com", "Looks smart, but search engines partly treat a subdomain as a separate site."],
];

function Address() {
  const [i, setI] = useState(0);
  return (
    <div className="lk-address">
      <div role="group" aria-label="Address options">{ADDRESSES.map(([a], n) => <button key={a} type="button" aria-pressed={n === i} data-sound="select" onClick={() => setI(n)}>{a}</button>)}</div>
      <p role="status">{ADDRESSES[i][1]}</p>
    </div>
  );
}

export default function Links() {
  return (
    <>
      <Chapter title="Same account, its own face." text={[
        "Links started in November 2026 as a tool page inside Dossier. In December I gave it a name, a mark, templates and a marketing site of its own.",
        "Dossier talks to people looking for work and keeps its interface black and white. Links talks to illustrators, musicians and shop owners, so it could be loud. Drag the bar to see the two side by side.",
      ]}>
        <Compare before={<Parent />} after={<Child />} label="Compare Dossier and Links" side="Dossier" />
      </Chapter>

      <Chapter title="The same three lanes, turned." text={[
        "Dossier's mark is three lanes that bend into a D. Turn the lanes to run down and then right, and they make an l: three link rows heading somewhere.",
        "Both marks use a 32-unit grid and a round 4.2 stroke, so they look related when they share a footer. The word is set in Fraunces, a soft serif, because it should feel closer to a creator's page than a dashboard.",
      ]}>
        <Sibling />
      </Chapter>

      <Chapter title="One red, used on whole grounds." text={[
        "Dossier rations its colour. Links does the opposite and fills whole sections with a single red. The ink is a near-black that leans warm, so it never looks cold beside it.",
        "The clouds are drawn in code. An SVG noise filter makes them, so the hero has no picture to download.",
      ]}>
        <Colour />
      </Chapter>

      <Chapter title="Loud headlines, plain buttons." text={[
        "Headlines are heavy and narrow, like a poster. They have to stop someone who arrived from a social app and is about to leave again.",
        "Everything you tap is set in Inter, because a link label has to read at a glance on a phone.",
      ]}>
        <Type />
      </Chapter>

      <section className="wrap decs">
        <h2>Interface decisions, and why.</h2>
        <Decision title="Paste a link, get a button" what="The title and logo fill themselves in. Every link on a page is a pill, so every button in the product is a pill too. Paste one of your own."
          why="Filling in a title, an icon and an address for each link is the dull part of making a link page. One paste does all three."><Paste /></Decision>
        <Decision flip title="Claim a name by sliding" what="Type a name and drag the knob across. It uncovers the real address. If you let go early, it slides back."
          why="Taking a name is the one moment that makes the page yours, so it gets its own gesture. On the live site a tap or the Enter key does the same thing."><Slide /></Decision>
        <Decision title="The address is part of the design" what="It goes in a bio, on a business card and on a café table. I compared four formats before choosing. Press each one to see why."
          why="People will read this line more often than they see the logo, and changing it later means forwarding every link already shared."><Address /></Decision>
      </section>
    </>
  );
}
