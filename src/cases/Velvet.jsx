import { useState } from "react";
import { MotionConfig, motion } from "motion/react";

const PLANS = [["all", "Everything"], ["trip", "Lisbon trip"], ["room", "Living room"], ["wedding", "Wedding"]];

/** Sample saves. Each one names the app it came from. */
const SAVES = [
  { plan: "trip", text: "Arches to walk through", from: "Instagram", img: "/work/velvet-trip.webp" },
  { plan: "wedding", text: "Seating plan", from: "Note", bg: "#ffdad2" },
  { plan: "room", text: "Hang a heavy mirror", from: "YouTube", bg: "#e6dccf" },
  { plan: "room", text: "Dried flowers for the shelf", from: "Instagram", img: "/work/velvet-room.webp" },
  { plan: "trip", text: "Late ferry times", from: "Screenshot", bg: "#c9b6e4" },
  { plan: "wedding", text: "Table for ten", from: "Google Maps", bg: "#e8b4b8" },
  { plan: "trip", text: "Tram 28 before 9am", from: "YouTube", bg: "#f4a896" },
  { plan: "room", text: "Linen curtains", from: "Website", bg: "#f3e3d6" },
  { plan: "wedding", text: "First dance songs", from: "YouTube", bg: "#d8c2bd" },
  { plan: "trip", text: "Dinner by the river", from: "Google Maps", bg: "#ffd9b8" },
];

/** Velvet's idea, working: pick a plan and its saves move to the front, whichever app they came from. */
export default function VelvetStage() {
  const [plan, setPlan] = useState("all");
  const mine = (s) => plan === "all" || s.plan === plan;
  const saves = [...SAVES].sort((a, b) => mine(b) - mine(a));
  return (
    <MotionConfig reducedMotion="user">
      <div className="vl-stage">
        <p className="vl-brand"><img src="/work/velvet.png" alt="" />Velvet</p>
        <div className="vl-plans" role="group" aria-label="Show saves for one plan">
          {PLANS.map(([id, label]) => <button key={id} type="button" aria-pressed={id === plan} data-sound="select" onClick={() => setPlan(id)}>{label}</button>)}
        </div>
        <ul className="vl-board">
          {saves.map((s) => (
            <motion.li key={s.text} layout transition={{ type: "spring", stiffness: 260, damping: 32 }} aria-hidden={!mine(s)} data-off={!mine(s) || undefined}
              data-photo={!!s.img || undefined} style={{ background: s.img ? `url(${s.img}) center / cover` : s.bg }}>
              <span>{s.text}<small>{s.from}</small></span>
            </motion.li>
          ))}
        </ul>
      </div>
    </MotionConfig>
  );
}
