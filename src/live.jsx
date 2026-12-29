import { useEffect, useState } from "react";

/** One request per URL per visit, shared by every component that asks. */
const cache = new Map();
const load = (url) => {
  if (!cache.has(url)) {
    cache.set(
      url,
      fetch(url, { signal: AbortSignal.timeout?.(12000) }).then(async (r) => {
        if (!r.ok) throw new Error(r.status);
        const text = await r.text();
        // A missing proxy rule serves this site's own HTML with a 200, which must not count as "Online".
        if (text.trimStart().startsWith("<")) throw new Error("not proxied");
        return text.startsWith("{") ? JSON.parse(text) : {};
      })
    );
  }
  return cache.get(url);
};

function useLive(url) {
  const [state, set] = useState({ status: "loading" });
  useEffect(() => {
    let on = true;
    load(url).then(
      (data) => on && set({ status: "ok", data }),
      () => on && set({ status: "error" })
    );
    return () => { on = false; };
  }, [url]);
  return state;
}

function Signal({ url }) {
  const { status } = useLive(url);
  if (status === "error") return <span className="pill">No signal</span>;
  if (status === "loading") return <span className="pill pill--wait">Checking</span>;
  return <span className="pill pill--on">Online</span>;
}

/** "Online" only when the product answers, and "In progress" when there is nothing live to ask yet. */
export const LivePill = ({ product }) =>
  product.live ? <Signal url={product.live.url} /> : <span className="pill pill--build">In progress</span>;
