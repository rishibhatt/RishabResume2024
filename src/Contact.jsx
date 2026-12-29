import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { play } from "tonette";
import { CV, EMAIL, PRODUCTS, SOCIALS } from "./data";
import Me from "./Me";
import Sprite from "./sprites";
import { TextReveal } from "@/components/motion/text-reveal";

export default function Contact() {
  const [note, setNote] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      play("copy");
      setNote("Copied. Talk soon.");
    } catch {
      play("failure");
      setNote("Your browser blocked copying. Select the address instead.");
    }
    setTimeout(() => setNote(""), 3000);
  };

  return (
    <footer id="contact" className="contact wrap">
      <TextReveal as="h2" whileInView stagger={0.06} text="Say hello." />
      <p className="lede">I take on freelance projects and I'm open to full-time roles.</p>
      <button type="button" className="contact__mail" data-sound="none" data-plays="copy failure" onClick={copy}>{EMAIL}</button>
      <p className="contact__note" role="status">{note || "Press the address to copy it."}</p>
      <ul className="socials">
        {SOCIALS.map((s) => (
          <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}<ArrowUpRight /></a></li>
        ))}
        <li><a href={CV} target="_blank" rel="noopener noreferrer">Resume<ArrowUpRight /></a></li>
      </ul>
      <div className="crowd" aria-hidden="true">
        {PRODUCTS.map((p) => <Sprite key={p.id} name={p.id} />)}
        <Me />
      </div>
    </footer>
  );
}
