/* Hand-built scientific illustrations for the research themes.
   Pure inline SVG — no external assets except the two ray-traced particle
   renders in covers/art, which were made in PyMOL from deposited coordinates. */

const INK = "#20303a", GREY = "#5b6b73", RED = "#c0392b";
const GREEN = "#A6D1B5", GREEN_D = "#6FAE88",
      BLUE = "#99C7E0", BLUE_D = "#5f9ec2",
      PURPLE = "#B0A3D1", PURPLE_D = "#8577B5",
      ORANGE = "#F7B07D", YELLOW = "#FADE8C",
      ENV_A = "#eef4f7", ENV_B = "#cfdfe7", MEMB = "#9db6c2";

const lab = (x, y, t, o = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}" font-family="'Instrument Sans',system-ui,sans-serif"
    font-size="${o.s || 17}" font-weight="${o.w || 600}" fill="${o.c || INK}" letter-spacing="-.01em">${t}</text>`;

/* ---- a surface spike: slim stalk + a small trefoil head, flat colour ---- */
function spike(cx, cy, R, ang, tone, mutant) {
  const r = ang * Math.PI / 180, dx = Math.cos(r), dy = Math.sin(r);
  const px = -dy, py = dx;
  const b = [cx + dx * (R - 2.5), cy + dy * (R - 2.5)];          // base, on the membrane
  const h = [cx + dx * (R + 13.5), cy + dy * (R + 13.5)];        // head centre
  const C = tone ? { head: "#A6D1B5", stalk: "#86BFA2" } : { head: "#4E8E73", stalk: "#4E8E73" };
  let g = `<line x1="${b[0].toFixed(1)}" y1="${b[1].toFixed(1)}" x2="${h[0].toFixed(1)}" y2="${h[1].toFixed(1)}"
      stroke="${C.stalk}" stroke-width="2.8" stroke-linecap="round"/>`;
  const lobes = [[-3.3, -0.5], [0, 3.0], [3.3, -0.5]].map(([u, v]) =>
    [h[0] + px * u + dx * v, h[1] + py * u + dy * v]);
  lobes.forEach(q =>
    g += `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="4" fill="${C.head}"/>`);
  if (mutant) lobes.forEach(q => {                               // mutation on the outer tip
    const n = Math.hypot(q[0] - cx, q[1] - cy);
    g += `<circle cx="${(q[0] + (q[0] - cx) / n * 1.9).toFixed(1)}" cy="${(q[1] + (q[1] - cy) / n * 1.95).toFixed(1)}" r="1.5" fill="${RED}"/>`;
  });
  return g;
}

/* ---- the genome: fine, even strands with optional point mutations ---- */
function rnaSVG(cx, cy, R, hot = []) {
  const rows = [-1.55, -0.78, 0, 0.78, 1.55], out = [];
  let g = "";
  rows.forEach(k => {
    const y = cy + k * R * 0.19;
    const w = R * (0.66 - Math.abs(k) * 0.10);
    const pts = [];
    for (let i = 0; i <= 56; i++) {
      const t = i / 56;
      pts.push([cx - w + 2 * w * t, y + Math.sin(t * Math.PI * 4) * R * 0.058]);
    }
    out.push(pts);
    g += `<path d="${pts.map((q, n) => `${n ? "L" : "M"}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(" ")}"
      fill="none" stroke="#2b4a6b" stroke-width="1.5" stroke-linecap="round"/>`;
  });
  hot.forEach(([row, t]) => {
    const q = out[row][Math.round(t * 56)];
    g += `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="2.3" fill="${RED}"/>`;
  });
  return g;
}

/* ---- an enveloped virion: pale membrane, dotted nucleocapsid ring, genome ---- */
function virion(cx, cy, R, o = {}) {
  const n = o.n || 18, mut = !!o.mut;
  const angs = Array.from({ length: n }, (_, i) => -90 + i * 360 / n);
  const sp = a => spike(cx, cy, R, a, (Math.round((a + 90) / (360 / n)) % 3) !== 0, mut);
  const back = angs.filter(a => Math.sin(a * Math.PI / 180) < -0.22);
  const front = angs.filter(a => Math.sin(a * Math.PI / 180) >= -0.22);
  let g = back.map(sp).join("");
  g += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#f4f7f8" stroke="#8fa8b4" stroke-width="1.6"/>`;
  g += `<circle cx="${cx}" cy="${cy}" r="${R - 8}" fill="#ffffff" stroke="#b9ccd4" stroke-width="1.2"/>`;
  const nd = Math.round(R * 0.95);
  for (let i = 0; i < nd; i++) {
    const a = i * 2 * Math.PI / nd;
    g += `<circle cx="${(cx + Math.cos(a) * (R - 4)).toFixed(1)}" cy="${(cy + Math.sin(a) * (R - 4)).toFixed(1)}" r="1.25" fill="#8fa8b4"/>`;
  }
  g += o.rna || "";
  g += front.map(sp).join("");
  return g;
}

const ILLUS = {};

/* ============================ 1 · viral evolution ============================ */
ILLUS.evolution = () => {
  const R = 50;
  return `<svg viewBox="0 0 440 250" xmlns="http://www.w3.org/2000/svg" role="img"
      aria-label="A coronavirus particle accumulates mutations in its genome and on every spike, becoming a new variant">
    ${virion(90, 110, R, { n: 18, rna: rnaSVG(90, 110, R) })}
    ${virion(350, 110, R, { n: 18, mut: true, rna: rnaSVG(350, 110, R, [[0, .30], [2, .54], [4, .74]]) })}
    <g>
      ${lab(220, 94, "accumulation", { s: 15, w: 600 })}
      ${lab(220, 110, "of mutations", { s: 15, w: 600 })}
      <path d="M176 121 L246 118 L246 112.5 L264 121 L246 129.5 L246 124 Z" fill="${INK}"/>
    </g>
    ${lab(90, 208, "old variant", { s: 18 })}
    ${lab(350, 208, "new variant", { s: 18 })}
    ${lab(220, 234, "stronger receptor binding · antibody escape", { s: 14, w: 500, c: GREY })}
  </svg>`;
};

/* ========================== 2 · antibody evolution ========================== */
function igg(x, y, s, col, dark, dots) {
  const w = 10 * s, L = 42 * s, stem = 46 * s, A = 32;   // arm angle from vertical
  let g = `<g stroke-linejoin="round">`;
  // Fc stem
  g += `<rect x="${(x - w / 2).toFixed(1)}" y="${(y - w * .3).toFixed(1)}" width="${w.toFixed(1)}" height="${stem.toFixed(1)}" rx="${(w / 2).toFixed(1)}" fill="${col}"/>`;
  [-1, 1].forEach(sg => {
    // heavy-chain arm, hinged at (x, y)
    g += `<g transform="translate(${x} ${y}) rotate(${sg * A})">
        <rect x="${(-w / 2).toFixed(1)}" y="${(-L).toFixed(1)}" width="${w.toFixed(1)}" height="${(L + w * .5).toFixed(1)}" rx="${(w / 2).toFixed(1)}" fill="${col}"/>
        <rect x="${(sg * w * .88 - w * .36).toFixed(1)}" y="${(-L + w * .12).toFixed(1)}" width="${(w * .72).toFixed(1)}" height="${(L * .58).toFixed(1)}" rx="${(w * .35).toFixed(1)}" fill="${dark}"/>
      </g>`;
  });
  g += `</g>`;
  // somatic mutations: red dots on the variable domains (distal half of each arm)
  dots.forEach(([sg, v, o]) => {
    const r = sg * A * Math.PI / 180;
    const ax = Math.sin(r), ay = -Math.cos(r);               // along the arm
    const off = sg * o * w;                     // +o is always the outer (light-chain) side
    const px = x + ax * (L * v) + (-ay) * off;
    const py = y + ay * (L * v) + (ax) * off;
    g += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(2.25 * s).toFixed(1)}" fill="${RED}"/>`;
  });
  return g;
}
ILLUS.maturation = () => {
  const xs = [66, 170, 274, 378], y = 86, s = 1.14;
  // (side, position along the arm 0..1, offset across the arm) — all inside the V domains
  /* [side, distance along the arm 0..1, 0 = heavy-chain centre line, .88 = light-chain
     centre line].  v is capped at .82, which is where the rounded tip of each bar
     starts, so every dot lands inside a bar. */
  const sets = [
    [],
    [[-1, .80, 0], [1, .78, .88], [-1, .70, .88]],
    [[-1, .82, 0], [1, .80, .88], [-1, .74, .88], [1, .72, 0], [-1, .64, 0], [1, .62, .88]],
    [[-1, .82, 0], [1, .81, .88], [-1, .76, .88], [1, .74, 0], [-1, .70, 0],
     [1, .68, .88], [-1, .62, .88], [1, .60, 0], [-1, .56, .88]]
  ];
  const names = ["original", "early", "matured", "broad"];
  let g = "";
  xs.forEach((x, i) => {
    g += igg(x, y, s, BLUE, BLUE_D, sets[i]);
    g += lab(x, 168, names[i], { s: 17 });
  });
  return `<svg viewBox="0 0 440 250" xmlns="http://www.w3.org/2000/svg" role="img"
      aria-label="Four antibodies accumulating somatic mutations in their variable domains, with breadth and potency increasing from left to right">
    <defs>
      <linearGradient id="agrad" x1="0" x2="1">
        <stop offset="0" stop-color="#9FC6DE"/><stop offset=".45" stop-color="${PURPLE_D}"/>
        <stop offset="1" stop-color="#4E9B74"/>
      </linearGradient>
      <linearGradient id="agloss" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity=".30"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/>
      </linearGradient>
    </defs>
    ${g}
    <g>
      <path d="M22 190 H376 V176 l42 29 -42 29 V220 H22 a10 10 0 0 1 -10 -10 V200 a10 10 0 0 1 10 -10 z"
            fill="url(#agrad)"/>
      <path d="M22 190 H376 V176 l42 29 -42 29 V220 H22 a10 10 0 0 1 -10 -10 V200 a10 10 0 0 1 10 -10 z"
            fill="url(#agloss)"/>
      <text x="200" y="212" text-anchor="middle" font-family="'Instrument Sans',system-ui,sans-serif"
            font-size="19" font-weight="600" fill="#ffffff" letter-spacing="-.01em">breadth and potency</text>
    </g>
  </svg>`;
};

/* ========================== 3 · beyond SARS-CoV-2 ========================== */
ILLUS.breadth = () => `<svg viewBox="0 0 440 250" xmlns="http://www.w3.org/2000/svg" role="img"
    aria-label="Ray-traced particles of a human coronavirus HKU1 and an alphavirus">
  <image href="covers/art/hku1-virion.png" x="6" y="2" width="212" height="212" preserveAspectRatio="xMidYMid meet"/>
  <image href="covers/art/alphavirus.png" x="222" y="2" width="212" height="212" preserveAspectRatio="xMidYMid meet"/>
  ${lab(112, 232, "coronavirus HKU1")}
  ${lab(328, 232, "alphavirus")}
</svg>`;
