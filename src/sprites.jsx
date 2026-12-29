/* Every character and icon on the site is a small bitmap: one letter per pixel, "." is empty. */
const S = {
  dossier: {
    colors: { Y: "#ffd23f", O: "#e0a800", L: "#b98700" },
    eyes: [4, 9, 6],
    px: `.YYYYYYYYY....
.YYYYYYYYYO...
.YYYYYYYYYOO..
.YYYYYYYYYYYY.
.YYYYYYYYYYYY.
.YYYYYYYYYYYY.
.YYYYYYYYYYYY.
YYYYYYYYYYYYYY
YYYYYYYYYYYYYY
.YYYYYYYYYYYY.
.YYLLLLLLLLYY.
.YYYYYYYYYYYY.
.YYLLLLLYYYYY.
.YYYYYYYYYYYY.
...YY....YY...
...YY....YY...`,
  },
  // The hand a cursor turns into over a link.
  links: {
    colors: { R: "#e8344a", D: "#a3172c", P: "#ffc2cd" },
    eyes: [4, 9, 8],
    px: `...RRR........
...RRR........
...RRR........
...RRR.RR.....
...RRRDRRDRR..
...RRRDRRDRRDR
RR.RRRDRRDRRDR
RRRRRRRRRRRRRR
RRRRRRRRRRRRRR
RRRRRRRRRRRRRR
.RRRRRRRRRRRRR
..RRRRRRRRRRR.
..PPPPPPPPPP..
..PPPPPPPPPP..
...RR....RR...
...RR....RR...`,
  },
  apiforge: {
    colors: { O: "#f2703a", A: "#ffc46b" },
    eyes: [4, 9, 8],
    px: `.......O......
......OO......
.....OOO..O...
..O..OOOO.OO..
..OO.OOOOOOO..
..OOOOOOOOOO..
.OOOOOOOOOOOO.
.OOOOOOOOOOOO.
OOOOOOOOOOOOOO
OOOOOOOOOOOOOO
.OOOOAAAAOOOO.
.OOOAAAAAAOOO.
..OOAAAAAAOO..
...OOAAAAOO...
...OO....OO...
...OO....OO...`,
  },
  velvet: {
    colors: { R: "#d9607c", P: "#f4a3b4" },
    eyes: [4, 9, 5],
    px: `..RRR....RRR..
.RPPRR..RRRRR.
RPPRRRRRRRRRRR
RPRRRRRRRRRRRR
RRRRRRRRRRRRRR
RRRRRRRRRRRRRR
RRRRRRRRRRRRRR
RRRRRRRRRRRRRR
.RRRRRRRRRRRR.
..RRRRRRRRRR..
...RRRRRRRR...
....RRRRRR....
....RR..RR....
....RR..RR....`,
  },
  ziosk: {
    colors: { W: "#fff", L: "#a9c4ff", D: "#1b43b0" },
    px: `WWWWWWWWWWWW
WDDDDDDDDDDW
WDLLLDDDDDDW
WDLLLDLLLLDW
WDLLLDDDDDDW
WDDDDDLLLDDW
WDLDDDDDDDDW
WDLDLDDLDDDW
WDLDLDLLDLDW
WDDDDDDDDDDW
WWWWWWWWWWWW`,
  },
  hcp: {
    colors: { W: "#fff", L: "#0f8f83" },
    px: `....WWWW....
....WWWW....
....WWWW....
....WWWW....
WWWWWLWWWWWW
WWWWLLWWWWWW
LLLLLWLWLLLL
WWWWWWLLWWWW
....WWLW....
....WWWW....
....WWWW....
....WWWW....`,
  },
  rva: {
    colors: { W: "#fff", L: "#c3b0ff", O: "#ffb13d", B: "#33148f" },
    px: `.....WW.....
....WWWW....
....WWWW....
...WWBBWW...
...WWBBWW...
...WWWWWW...
...WWWWWW...
..LWWWWWWL..
.LLWWWWWWLL.
.LL.WWWW.LL.
....OOOO....
.....OO.....
.....OO.....`,
  },
  ecash: {
    colors: { G: "#ffd23f", D: "#b98700" },
    px: `....GGGG....
..GGGGGGGG..
.GGGGGGGGGG.
.GGDDDDDDGG.
GGGDGGGGGGGG
GGGDDDDDGGGG
GGGDGGGGGGGG
GGGDGGGGGGGG
.GGDDDDDDGG.
.GGGGGGGGGG.
..GGGGGGGG..
....GGGG....`,
  },
  prc: {
    colors: { G: "#ffe08a", D: "#8f2c05" },
    px: `......GGGGG.
......GGGGG.
......DDDDD.
......GGGGG.
......DDDDD.
GGGGG.GGGGG.
GGGGG.DDDDD.
DDDDD.GGGGG.
GGGGG.DDDDD.
DDDDD.GGGGG.
GGGGG.GGGGG.`,
  },
  difoi: {
    colors: { G: "#e4e7ee", D: "#3d4350" },
    px: `.....GG.....
.GG.GGGG.GG.
.GGGGGGGGGG.
..GGGGGGGG..
.GGGGDDGGGG.
GGGGDDDDGGGG
GGGGDDDDGGGG
.GGGGDDGGGG.
..GGGGGGGG..
.GGGGGGGGGG.
.GG.GGGG.GG.
.....GG.....`,
  },
  akaal: {
    colors: { W: "#fff", O: "#ff6a2b" },
    px: `.....WW.....
....WWWW....
....WWWW....
...WWWWWW...
...WW..WW...
..WWW..WWW..
..WW....WW..
.OOOOOOOOOO.
.OOOOOOOOOO.
.WW......WW.
WWW......WWW
WWW......WWW`,
  },
};

/** Merge equal neighbours into one rect so a sprite is a few dozen nodes, and overlap by a hair to hide seams. */
for (const s of Object.values(S)) {
  const rows = s.px.split("\n");
  s.h = rows.length;
  s.w = rows[0].length;
  s.rects = rows.flatMap((row, y) =>
    [...row.matchAll(/([A-Z])\1*/g)].map((m) => ({ x: m.index, y, w: m[0].length, c: s.colors[m[1]] }))
  );
}

export default function Sprite({ name, className = "" }) {
  const s = S[name];
  return (
    <svg className={`sprite ${className}`} viewBox={`-0.5 -0.5 ${s.w + 1} ${s.h + 1}`} aria-hidden="true">
      <g filter={s.eyes ? "url(#plush)" : undefined}>
        {s.rects.map((r) => (
          <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={r.w + 0.03} height="1.03" fill={r.c} />
        ))}
      </g>
      {s.eyes && (
        <g className="eyes">
          {s.eyes.slice(0, 2).map((x) => (
            <g key={x} className="eye">
              <rect x={x} y={s.eyes[2] - 0.5} width="1.2" height="2" rx="0.25" fill="#17120f" />
              <rect x={x + 0.7} y={s.eyes[2] - 0.2} width="0.35" height="0.45" fill="#fff" />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

/** One shared felt texture for the characters. Rendered once in App. */
export const PlushFilter = () => (
  <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
    <filter id="plush" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="3.2" numOctaves="2" seed="4" result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale="0.6" xChannelSelector="R" yChannelSelector="G" result="d" />
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.9 0 0 0 -0.34" result="fuzz" />
      <feComposite in="fuzz" in2="d" operator="in" result="f" />
      <feGaussianBlur in="SourceAlpha" stdDeviation="0.7" />
      <feOffset dx="-0.5" dy="-0.8" result="lit" />
      <feFlood floodColor="#1a0a00" floodOpacity="0.3" />
      <feComposite in2="d" operator="in" />
      <feComposite in2="lit" operator="out" result="shade" />
      <feMerge>
        <feMergeNode in="d" />
        <feMergeNode in="f" />
        <feMergeNode in="shade" />
      </feMerge>
    </filter>
  </svg>
);
