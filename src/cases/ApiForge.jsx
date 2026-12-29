import { useEffect, useRef, useState } from "react";
import { ArrowUp, Check, Play, X } from "lucide-react";
import { Chapter, Compare, Decision, reduced, useSeen } from "./parts";
import { FIRST_LOGO, PARTS, WORDMARK } from "./marks";
import Orb from "./Orb";

export const ForgeMark = () => <svg className="af-mark" viewBox="0 0 64 64" aria-hidden="true">{PARTS.map((d) => <path key={d} d={d} />)}</svg>;
export const ForgeLogo = () => (
  <span className="af-logo"><ForgeMark /><svg className="af-word" viewBox="0 -72 387 95" role="img" aria-label="APIForge"><path d={WORDMARK} /></svg></span>
);

const PHASES = { fetching: ["Fetching the spec", "parsing", 1100], parsing: ["Reading the endpoints", "done", 1100], done: ["Found 20 endpoints"] };

/** APIForge's first screen. The Petstore run is acted out; any other valid link is pointed at the real product. */
export function ForgeStage() {
  const [url, setUrl] = useState("");
  const [phase, setPhase] = useState("idle");
  const frame = useRef(null);
  const busy = phase in PHASES;

  useEffect(() => {
    const [, next, ms] = PHASES[phase] ?? [];
    if (!next) return;
    const t = setTimeout(() => setPhase(next), ms);
    return () => clearTimeout(t);
  }, [phase]);

  const submit = (link) => {
    setUrl(link);
    if (/^https?:\/\/petstore\.swagger\.io/i.test(link)) return setPhase("fetching");
    if (/^https?:\/\/[^\s/]+\.[^\s]+$/i.test(link)) return setPhase("elsewhere");
    setPhase("error");
    if (!reduced()) frame.current.animate([0, -6, 6, -4, 4, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 320, easing: "ease-out" });
  };

  return (
    <div className="af-stage">
      <ForgeLogo />
      <p className="af-head">Test an API straight from its Swagger link</p>
      <form className="af-form" noValidate onSubmit={(e) => { e.preventDefault(); if (!PHASES[phase]?.[1]) submit(url.trim()); }}>
        <div ref={frame} className="af-field" data-phase={phase}>
          <div>
            <Orb state={phase === "fetching" || phase === "parsing" ? "thinking" : "idle"} />
            <input type="url" value={url} placeholder="Paste your API docs link" aria-label="API docs link" aria-invalid={phase === "error"} aria-describedby="af-hint" spellCheck="false"
              onChange={(e) => { setUrl(e.target.value); setPhase("idle"); }} />
            <button type="submit" aria-label="Open spec" data-ready={!!url || undefined}>{phase === "done" ? <Check /> : <ArrowUp />}</button>
          </div>
        </div>
        <p id="af-hint" className="af-hint" role="status">
          {phase === "error" ? <><b>That isn't a valid URL.</b> Include the scheme and host, like https://api.example.com/openapi.json.</>
            : phase === "elsewhere" ? <>This demo only knows Petstore. <a href="https://apiforge.info" target="_blank" rel="noopener noreferrer">Open your link in APIForge</a></>
            : busy ? PHASES[phase][0] : "Takes a Swagger UI page, or a direct link to JSON or YAML."}
        </p>
        <div className="af-chips">
          <button type="button" onClick={() => submit("https://petstore.swagger.io/")}><Orb size={18} still />Try Swagger Petstore</button>
          <button type="button" onClick={() => submit("petstore")}><Orb size={18} still />Try a broken link</button>
        </div>
      </form>
    </div>
  );
}

const Before = () => (
  <div className="old-af">
    <span className="old-af__logo"><svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="af-old" x2="0" y2="1"><stop stopColor="#a87af7" /><stop offset="1" stopColor="#7741dc" /></linearGradient></defs><path fill="url(#af-old)" fillRule="evenodd" d={FIRST_LOGO} /></svg>APIForge</span>
    <p className="old-af__head">Forge your <span>API Workspace.</span></p>
    <span className="old-af__btn">Forge Code</span>
  </div>
);
const After = () => (
  <div className="new-af"><ForgeLogo /><p className="af-head">Test an API straight from its Swagger link</p><span className="af-btn">Open a spec</span></div>
);

function Joint() {
  const [apart, setApart] = useState(false);
  return (
    <div className="af-joint">
      <button type="button" aria-pressed={apart} data-apart={apart || undefined} onClick={() => setApart(!apart)}>
        <svg viewBox="-14 0 92 64" aria-hidden="true"><path className="af-slash" d="M50.4 -4L22 68" />{PARTS.map((d) => <path key={d} d={d} />)}</svg>
        <span>{apart ? "Put it together" : "Pull it apart"}</span>
      </button>
      <div>
        <span className="af-joint__light"><ForgeLogo /></span>
        <span className="af-joint__dark"><ForgeLogo /></span>
      </div>
    </div>
  );
}

const COLOURS = [
  ["Paper", "The page. Warm, so long sessions feel softer than pure white.", "oklch(0.985 0.006 85)", "ink"],
  ["Ink", "Text, and the one main button in each area.", "oklch(0.21 0.008 70)"],
  ["Blue", "Links, focus and selection. It never fills a large area.", "oklch(0.45 0.085 252)"],
  ["Ember", "The AI, spec fields, scores, Roast and support. Nothing else gets it.", "linear-gradient(100deg, oklch(0.85 0.13 85), oklch(0.74 0.16 58) 50%, oklch(0.6 0.17 42))", "ink"],
];
const METHODS = [["GET", "0.4 0.095 158"], ["POST", "0.44 0.115 48"], ["PUT", "0.42 0.13 255"], ["PATCH", "0.42 0.12 330"], ["DELETE", "0.45 0.165 28"]];

const Colour = () => (
  <div className="af-colour">
    <ul>{COLOURS.map(([n, use, bg, ink]) => <li key={n} data-ink={ink} style={{ background: bg }}><b>{n}</b><span>{use}</span></li>)}</ul>
    <div className="af-methods">
      <p>HTTP methods keep their own colours, because developers already read them that way. Each one is set to pass 4.5 to 1 on its own 12% tint.</p>
      <p>{METHODS.map(([m, c]) => <code key={m} style={{ color: `oklch(${c})`, background: `oklch(${c} / .12)` }}>{m}</code>)}</p>
    </div>
  </div>
);

const Type = () => (
  <ul className="spec af-type">
    <li><p className="af-t-serif">Add a new pet to the store</p><p className="spec__meta"><b>Newsreader 400</b><span>Headings and large numbers</span></p></li>
    <li><p className="af-t-sans">Every response is checked against the schema.</p><p className="spec__meta"><b>Hanken Grotesk 400 to 600</b><span>Everything you read or press</span></p></li>
    <li><p className="af-t-mono">/store/order/{"{orderId}"}</p><p className="spec__meta"><b>JetBrains Mono</b><span>Paths, code and method names only</span></p></li>
  </ul>
);

const STATES = [["idle", "Idle", "Smoke drifts. It is there if you need it."], ["thinking", "Thinking", "Smoke winds up around the centre."], ["streaming", "Answering", "The light breathes while words arrive."]];

function OrbStates() {
  const [state, setState] = useState("thinking");
  return (
    <div className="af-orbs">
      <Orb size={200} state={state} />
      <p role="status">{STATES.find((s) => s[0] === state)[2]}</p>
      <div className="af-seg" role="group" aria-label="Orb state">{STATES.map(([id, label]) => <button key={id} type="button" aria-pressed={id === state} onClick={() => setState(id)}>{label}</button>)}</div>
    </div>
  );
}

const OPS = [["GET", "/pet/{petId}"], ["POST", "/pet"], ["PUT", "/pet"], ["DELETE", "/pet/{petId}"], ["GET", "/store/inventory"]];
/** Faults follow Petstore's real schema: photoUrls is required, and status is available, pending or sold. */
const CHECKS = [["id", "integer", true], ["name", "string", true], ["photoUrls", "Required, missing", false], ["status", "“lost” isn't in the enum", false]];

function Workspace() {
  const { ref, seen } = useSeen();
  const [run, setRun] = useState("idle");
  useEffect(() => { if (seen) setRun("sending"); }, [seen]);
  useEffect(() => {
    if (run !== "sending") return;
    const t = setTimeout(() => setRun("done"), 1000);
    return () => clearTimeout(t);
  }, [run]);
  return (
    <div ref={ref} className="af-ws" data-run={run}>
      <ul aria-hidden="true">{OPS.map(([m, p]) => <li key={m + p}><b data-m={m}>{m}</b>{p}</li>)}</ul>
      <div className="af-ws__main">
        <p className="af-ws__title">Find a pet by ID</p>
        <div className="af-ws__req"><b data-m="GET">GET</b><code>/v2/pet/9</code><button type="button" disabled={run === "sending"} onClick={() => setRun("sending")}><Play />{run === "sending" ? "Sending" : "Send"}</button></div>
        <pre>{'{\n  "id": 9,\n  "name": "Biscuit",\n'}<mark>{'  "status": "lost"'}</mark>{"\n}"}</pre>
        <p className="af-ws__sum" role="status">{run === "done" ? "200 OK, but 2 fields break the contract" : run === "sending" ? "Waiting for the server" : "Ready to send"}</p>
        <ul className="af-ws__checks">{CHECKS.map(([f, why, ok], i) => <li key={f} data-bad={!ok || undefined} style={{ "--i": i }}>{ok ? <Check /> : <X />}<code>{f}</code><span>{why}</span></li>)}</ul>
      </div>
    </div>
  );
}

const FAULTS = [
  ["POST", "/orders/create", "POST", "/orders", "Verb in the path"],
  ["GET", "/search", "POST", "/search", "Request body on a GET"],
  ["DELETE", "/pet/{id}", "DELETE", "/pets/{id}", "Singular beside plural"],
  ["GET", "/api/pets", "GET", "/v1/pets", "No version in any path"],
  ["PUT", "/users/{id}", "PUT", "/users/{id}", "No error responses"],
];
/** Output of APIForge's own scorer for all 32 combinations. Bit i of the index means fault i is fixed. */
const SCORES = [65.5, 69.5, 69.5, 73.5, 73, 77, 77, 81, 74.5, 78.5, 78.5, 82.5, 82, 86, 86, 90, 75.5, 79.5, 79.5, 83.5, 83, 87, 87, 91, 84.5, 88.5, 88.5, 92.5, 92, 96, 96, 100];

function Score() {
  const [mask, setMask] = useState(0);
  const score = SCORES[mask];
  return (
    <div className="af-score">
      <div className="af-gauge">
        <svg viewBox="0 0 240 126" aria-hidden="true">
          {Array.from({ length: 51 }, (_, i) => <line key={i} x1="8" x2="24" y1="120" y2="120" data-on={i * 2 <= score || undefined} style={{ "--v": `${i * 2}%`, rotate: `${i * 3.6}deg` }} />)}
        </svg>
        <p role="status"><b key={score}>{score}</b><span>out of 100</span></p>
      </div>
      <ul>
        {FAULTS.map(([m, p, m2, p2, rule], i) => {
          const fixed = !!(mask >> i & 1);
          return (
            <li key={rule}>
              <button type="button" aria-pressed={fixed} onClick={() => setMask(mask ^ (1 << i))}>
                <b data-m={fixed ? m2 : m}>{fixed ? m2 : m}</b><code>{fixed ? p2 : p}</code><span>{rule}</span><i>{fixed ? "Fixed" : "Fix"}</i>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const Roast = () => (
  <div className="af-roast">
    <p><b>Swagger Petstore</b><span>petstore.swagger.io</span></p>
    <div><Orb size={230} /><p><b>86</b>Healthy</p></div>
    <p className="af-roast__who">The Cliffhanger</p>
    <p>11 endpoints that never say how it ends.</p>
    <ForgeLogo />
  </div>
);

export default function ApiForge() {
  return (
    <>
      <Chapter title="It started out violet, like everything else." text={[
        "The first design system was called The Kinetic Terminal. It was near-black and violet, with heavy sans headings, gradient text and a gradient logo.",
        "That look suits a launch video. APIForge is a tool people keep open for hours, so in December 2026 I rebuilt it around calm. The design file now rules out violet, neon, gradient text and glow. Drag the bar to compare.",
      ]}>
        <Compare before={<Before />} after={<After />} label="Compare the old and new APIForge identity" />
      </Chapter>

      <Chapter title="Colour comes from the paintings." text={[
        "The interface is warm paper and near-black ink. Colour arrives in paintings: a quiet sky behind the pages where you read, and embers behind the parts that judge you.",
        "I wrote a script that paints them. It lays out a smooth scene, then samples it with thousands of brush strokes. When a page needs new art, I change the scene and run it again.",
      ]}>
        <div className="af-art">{[["dawn", "Dawn"], ["dusk", "Dusk"], ["ember", "Ember"]].map(([f, n]) => <figure key={f}><img src={`/work/${f}.webp`} alt={`${n}, one of the paintings the script makes`} loading="lazy" /><figcaption>{n}</figcaption></figure>)}</div>
      </Chapter>

      <Chapter title="Two parts that have to fit." text={[
        "An API is a joint. Two teams build their sides separately, and the sides have to meet. The mark is one bent bar and one cut bar with an even gap between them.",
        "The gap leans like the slash that starts every endpoint path. The whole shape reads as an A, and the left side with its crossbar reads as an F. In the wordmark, the F is redrawn with the same bend and cut.",
      ]}>
        <Joint />
      </Chapter>

      <Chapter title="Every colour has one job." text={[
        "Ember is the loudest colour in the system, so it has a short, fixed list of places it may appear. You learn once that it means the AI or a score, and that holds on every page.",
        "The workspace starts dark and the reading pages start light. The dark theme is the same room at night, in warm charcoal.",
      ]}>
        <Colour />
      </Chapter>

      <Chapter title="Three typefaces, three jobs." text={[
        "A light serif for headings is unusual in a developer tool. It slows the page down and tells you which line to read first.",
        "Monospace is kept for things you could paste into a terminal. Labels, counts and dates use the sans, so a path always stands out as a path.",
      ]}>
        <Type />
      </Chapter>

      <section className="wrap decs">
        <h2>Interface decisions, and why.</h2>
        <Decision title="One orb shows what the AI is doing" what="It's a small shader, a glass ball with smoke inside. It winds up while the model thinks and breathes while it answers. Switch the states."
          why="AI features tend to scatter spinners, badges and sparkles. One object with three states does all of that. The rule is one live orb per view, with a single exception on the home page."><OrbStates /></Decision>
        <Decision flip title="A 200 can still be wrong" what="Send a request and every field is checked against the schema. This example response has two faults in it."
          why="A green status code hides a missing field until something breaks later. The result names the field and the reason right under the response."><Workspace /></Decision>
        <Decision title="Rules set the score" what="Fix a route and watch the number move. These are real results from APIForge's scorer on a five-route example."
          why="If a model gave the score, it could change between runs and nobody could argue with it. Seven fixed rules share 100 points, so the same spec always gets the same score."><Score /></Decision>
        <Decision flip title="The same score, less polite" what="Roast My API turns the report into one tall card with a persona for the API's worst habit."
          why="Few people share a lint report. The card uses the same numbers as the serious page, so the joke still tells you what to fix."><Roast /></Decision>
      </section>
    </>
  );
}
