import { Link } from "react-router-dom";
import Sprite from "./sprites";

export default function NotFound() {
  return (
    <section className="lost wrap">
      <Sprite name="dossier" />
      <h1>This page isn't here.</h1>
      <p className="lede">The link may be old or mistyped.</p>
      <Link className="btn" to="/">Go to the home page</Link>
    </section>
  );
}
