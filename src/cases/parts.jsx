import { useEffect, useRef, useState } from "react";
import { TextReveal } from "@/components/motion/text-reveal";

export const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One idea: heading on the left, the reasoning on the right, the proof underneath. */
export function Chapter({ title, text, children }) {
  return (
    <section className="chap wrap">
      <div className="chap__head">
        <TextReveal as="h2" whileInView stagger={0.05} text={title} />
        <div className="chap__text">{text.map((t) => <p key={t}>{t}</p>)}</div>
      </div>
      {children}
    </section>
  );
}

/** An interface decision: the working piece on one side, the reason on the other. */
export function Decision({ title, what, why, flip, children }) {
  return (
    <div className="dec" data-flip={flip || undefined}>
      <div className="dec__demo">{children}</div>
      <div className="dec__text">
        <h3>{title}</h3>
        <p>{what}</p>
        <p className="dec__why"><b>Why</b> {why}</p>
      </div>
    </div>
  );
}

/** Two identities on one plate. The range input is the wipe, so it works with a mouse, a finger or arrow keys. */
export function Compare({ before, after, label, side = "old identity" }) {
  const [at, setAt] = useState(50);
  return (
    <div className="cmp" style={{ "--at": `${at}%` }}>
      <div className="cmp__side">{after}</div>
      <div className="cmp__side cmp__side--before">{before}</div>
      <i className="cmp__bar" aria-hidden="true" />
      <input type="range" min="0" max="100" value={at} aria-label={label} aria-valuetext={`${at}% ${side}`} data-sound="none" onChange={(e) => setAt(+e.target.value)} />
    </div>
  );
}

/** True once the element has been on screen; `live` follows whether it still is. */
export function useSeen(threshold = 0.35) {
  const ref = useRef(null);
  const live = useRef(false);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      live.current = e.isIntersecting;
      if (e.isIntersecting) setSeen(true);
    }, { threshold });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, seen, live };
}

/** WCAG 2 contrast ratio of two #rrggbb colours. */
export function contrast(a, b) {
  const lum = (hex) => {
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
