import { useRef } from "react";
import { X } from "lucide-react";

/** Oldest first, so the board reads as a story. Dates come from the photo files. */
const PRINTS = [
  { id: "flex", when: "Oct 2024", note: "Peak mirror confidence.", alt: "Flexing an arm in the mirror" },
  { id: "mirror", when: "Nov 2024", note: "The month I joined Debut Infotech.", alt: "Mirror selfie in a striped shirt" },
  { id: "pink", when: "Dec 2024", note: "Nearly matched the backdrop.", alt: "Laughing in sunglasses in front of a pink printed cloth" },
  { id: "scarf", when: "Dec 2024", note: "Same day, more scarf.", alt: "In profile, wearing a patterned scarf and glasses" },
  { id: "roof", when: "Dec 2024", note: "Puffer jacket weather.", alt: "Leaning on a rooftop wall in a black puffer jacket" },
  { id: "beach", when: "Aug 2026", note: "Ha Long Bay. Trousers rolled, still wet.", alt: "Knee-deep in the sea, laughing" },
  { id: "boat", when: "Aug 2026", note: "An hour later, back on the boat.", alt: "On a boat deck at dusk" },
];
const TILT = [-3, 2.5, 3, -2, -2.5, 3, 2];

/** Hidden until the photo button in the nav slides it in. */
export default function Board() {
  const board = useRef(null);
  // A click that lands on the dialog itself is a click on the backdrop.
  return (
    <dialog ref={board} id="board" className="board" aria-labelledby="board-title" onClick={(e) => e.target === board.current && board.current.close()}>
      <div className="board__in">
        <h2 id="board-title">Between commits.</h2>
        <button type="button" className="board__x" aria-label="Close the board" onClick={() => board.current.close()}><X /></button>
        <ol>
          {PRINTS.map((p, i) => (
            <li key={p.id} style={{ "--i": i, "--tilt": `${TILT[i]}deg` }}>
              <figure>
                <i className="clip" />
                <img src={`/me/${p.id}.webp`} alt={p.alt} width="480" height="640" loading="lazy" />
                <figcaption>{p.note}<time>{p.when}</time></figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </div>
    </dialog>
  );
}
