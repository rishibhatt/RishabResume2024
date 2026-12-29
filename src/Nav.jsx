import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Briefcase, FileText, FolderClosed, Github, GalleryHorizontalEnd, Image, Mail, MessageCircle, Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { useMuted } from "tonette";
import { ArcDock } from "@/components/motion/arc-dock";
import { CV, EMAIL, SOCIALS } from "./data";
import Me from "./Me";
import { openBoard } from "./lib/board";

const LINKS = [
  { id: "products", label: "Products", Icon: FolderClosed },
  { id: "projects", label: "Projects", Icon: GalleryHorizontalEnd },
  { id: "experience", label: "Experience", Icon: Briefcase },
  { id: "github", label: "GitHub", Icon: Github },
  { id: "contact", label: "Contact" },
];

// Phones: four sections on the bar, and the ways to reach me behind the plus.
const DOCK = LINKS.filter((l) => l.Icon).map(({ id, label, Icon }) => ({ id, label, icon: <Icon />, href: `/#${id}` }));
const REACH = [
  { id: `mailto:${EMAIL}`, label: "Email me", icon: <Mail /> },
  { id: CV, label: "Open my resume", icon: <FileText /> },
  { id: SOCIALS.find((s) => s.name === "WhatsApp").url, label: "Chat on WhatsApp", icon: <MessageCircle /> },
];
const reach = (url) => (url.startsWith("mailto:") ? location.assign(url) : window.open(url, "_blank", "noopener"));

/** The last section whose top has passed the upper third of the screen. */
function useActive(pathname) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const check = () => {
      let now = pathname.startsWith("/work/") ? "products" : "";
      for (const { id } of LINKS) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top < innerHeight / 3) now = id;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 40) now = "contact";
      setActive(now);
    };
    check();
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, [pathname]);
  return active;
}

function ThemeButton() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const flip = () => {
    document.documentElement.classList.toggle("dark", !dark);
    try { localStorage.setItem("theme", dark ? "light" : "dark"); } catch { /* private mode: the choice lasts for this visit */ }
    setDark(!dark);
  };
  return (
    <button type="button" role="switch" aria-checked={dark} aria-label="Dark theme" data-tip={dark ? "Lights on" : "Lights off"} onClick={flip}>
      <span className="swap" data-on={dark}><Moon /><Sun /></span>
    </button>
  );
}

function SoundButton() {
  const [muted, setMuted] = useMuted();
  return (
    <button type="button" role="switch" aria-checked={!muted} aria-label="Sounds" data-tip={muted ? "Sound on" : "Sound off"} onClick={() => setMuted(!muted)}>
      <span className="swap" data-on={muted}><Volume2 /><VolumeX /></span>
    </button>
  );
}

export default function Nav() {
  const { pathname } = useLocation();
  const active = useActive(pathname);
  const links = useRef(null);
  const dot = useRef(null);

  useLayoutEffect(() => {
    const place = () => {
      const a = links.current.querySelector("[aria-current]");
      dot.current.style.opacity = a ? 1 : 0;
      if (a) dot.current.style.transform = `translateX(${a.offsetLeft + a.offsetWidth / 2}px)`;
    };
    place();
    document.fonts?.ready.then(place);
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, [active]);

  return (
    <>
      <header className="nav">
        <Link to="/" className="nav__me" aria-label="Rishab Bhatt, home"><Me /></Link>
        <nav className="nav__links" aria-label="Main" ref={links}>
          {LINKS.map((l) => (
            <Link key={l.id} to={`/#${l.id}`} aria-current={active === l.id ? "true" : undefined}>{l.label}</Link>
          ))}
          <i className="nav__dot" ref={dot} />
        </nav>
        <div className="nav__tools">
          <button type="button" aria-haspopup="dialog" aria-label="Open my photo board" data-tip="Photos" onClick={openBoard}><Image /></button>
          <SoundButton /><ThemeButton /></div>
      </header>

      <ArcDock className="dock" items={DOCK} actions={REACH} value={active} onAction={reach}
        labels={{ dock: "Sections", create: "Contact me" }} renderLink={({ href, ...p }) => <Link to={href} {...p} />} />
    </>
  );
}
