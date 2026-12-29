import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Sounds } from "tonette";
import { PRODUCTS, SITE } from "./data";
import { PlushFilter } from "./sprites";
import Nav from "./Nav";
import Home from "./Home";
import CaseStudy from "./CaseStudy";
import Board from "./Board";
import Contact from "./Contact";
import NotFound from "./NotFound";

// Kept outside the component so tonette doesn't see a new object on every render.
const sounds = { all: { preset: "Soft" } };

const TITLE = "Rishab Bhatt | Design engineer and product engineer";
const DESC = "Design engineer in Mohali, India. I draw the brand, design the interface and ship the code. Dossier, Links and APIForge are live, and Velvet is in progress.";

function useMeta(pathname) {
  useEffect(() => {
    const p = PRODUCTS.find((x) => pathname === `/work/${x.id}`);
    const title = p ? `${p.name} case study | Rishab Bhatt` : pathname === "/" ? TITLE : "Page not found | Rishab Bhatt";
    const desc = p ? `${p.tagline} ${p.intro ?? p.built}`.slice(0, 158) : DESC;
    const url = `${SITE}${p ? pathname : "/"}`;
    document.title = title;
    const set = (sel, value, attr = "content") => document.head.querySelector(sel)?.setAttribute(attr, value);
    set('link[rel="canonical"]', url, "href");
    set('meta[property="og:url"]', url);
    for (const k of ['property="og:title"', 'name="twitter:title"']) set(`meta[${k}]`, title);
    for (const k of ['name="description"', 'property="og:description"', 'name="twitter:description"']) set(`meta[${k}]`, desc);
  }, [pathname]);
}

/** Characters look at the pointer. */
function useEyes() {
  useEffect(() => {
    let frame;
    const look = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        for (const el of document.querySelectorAll(".sprite .eyes")) {
          const r = el.getBoundingClientRect();
          const a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2);
          el.style.transform = `translate(${Math.cos(a) * 0.6}px, ${Math.sin(a) * 0.4}px)`;
        }
      });
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => {
      window.removeEventListener("pointermove", look);
      cancelAnimationFrame(frame);
    };
  }, []);
}

export default function App() {
  const { pathname, hash, key } = useLocation();
  useMeta(pathname);
  useEyes();

  useEffect(() => {
    const el = hash && document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, key]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <PlushFilter />
      <Nav />
      <main id="main" key={pathname} className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:id" element={<CaseStudy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Contact />
      <Board />
      <Sounds changes={sounds} />
    </>
  );
}
