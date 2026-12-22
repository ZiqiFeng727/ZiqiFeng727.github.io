/* Shared renderer for every page. Each block runs only if its container
   exists on the current page, so one script drives index / structures /
   publications / cv. */
{
const S = STRUCTURES;
const pubByKey = Object.fromEntries(PUBS.filter(p => p.key).map(p => [p.key, p]));
const byProj = {};
S.forEach(s => (byProj[s.paper] = byProj[s.paper] || []).push(s));
/* Projects on the Structures page: newest paper first, groups that are still
   entirely on hold last. Driven by each paper's `date`, so a new project sorts
   itself in; a project with no dated paper falls to the end of its half. */
const allOnHold = k => byProj[k].every(s => s.status === "unreleased");
const pubDate   = k => (pubByKey[k] && pubByKey[k].date) || "";
const ORDER = Object.keys(byProj).sort((a, b) =>
  (allOnHold(a) - allOnHold(b)) || pubDate(b).localeCompare(pubDate(a)));
const nEM = S.filter(s => s.method === "Cryo-EM").length;
const withRes = S.filter(s => typeof s.res === "number");
const $ = id => document.getElementById(id);

/* ---------------- hero micrograph (index) ---------------- */
const field = $("field");
if (field) {
  // models only (no density maps), released
  const particles = S.filter(s => s.status === "released" && s.kind !== "map");
  let seed = 20260101;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const picks = particles.map(s => ({ s, r: rnd(), rot: (rnd() * 360) | 0 })).sort((a, b) => a.r - b.r);
  const rectIn = sel => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const a = el.getBoundingClientRect(), b = field.getBoundingClientRect();
    if (!a.width) return null;
    return { x: a.left - b.left - 20, y: a.top - b.top - 20, w: a.width + 40, h: a.height + 40 };
  };
  function place() {
    const W = field.clientWidth, H = field.clientHeight;
    if (!W || !H) return;
    const keep = [rectIn(".mg-text"), rectIn(".mg-note")].filter(Boolean);
    const k = Math.min(1.05, Math.max(.5, W / 1500));
    const done = [];
    const cap = Math.min(particles.length, Math.floor(W * H / (24000 * k * k)));
    seed = 4242;
    const items = picks.slice(0, cap);
    let html = "";
    items.forEach(({ s, rot }) => {
      // RBD / Fab (X-ray) larger, spike (cryo-EM) smaller — per request
      const d = Math.round((s.method === "Cryo-EM" ? 120 + rnd() * 44 : 150 + rnd() * 52) * k);
      for (let t = 0; t < 110; t++) {
        const x = rnd() * (W - d * .5) - d * .25, y = rnd() * (H - d * .5) - d * .25;
        const cx = x + d / 2, cy = y + d / 2;
        const hit = keep.some(r => cx + d * .34 > r.x && cx - d * .34 < r.x + r.w && cy + d * .34 > r.y && cy - d * .34 < r.y + r.h)
          || done.some(o => Math.hypot(o.cx - cx, o.cy - cy) < (o.d + d) * .40);
        if (hit) continue;
        done.push({ cx, cy, d });
        html += `<a class="pt" href="structure.html?id=${esc(s.id)}" style="left:${x|0}px;top:${y|0}px;width:${d}px;height:${d}px;--r:${rot}deg" aria-label="${esc(s.id)}: ${esc(s.title)}"><img src="${coverURL(s.id, s.status)}" alt="" loading="lazy" decoding="async"><span class="tag">${esc(s.id)}</span></a>`;
        return;
      }
    });
    field.innerHTML = html;
    // 8 evenly-spread red particle-picking circles over placed particles
    const placed = [...field.querySelectorAll(".pt")];
    if (placed.length) {
      const cols = 4, rows = 2, ring = 8;
      const chosen = [];
      for (let gy = 0; gy < rows; gy++) for (let gx = 0; gx < cols; gx++) {
        const tx = (gx + .5) / cols * W, ty = (gy + .5) / rows * H;
        let bi = -1, bd = 1e9;
        placed.forEach((el, i) => {
          if (chosen.includes(i)) return;
          const r = el.getBoundingClientRect(), f = field.getBoundingClientRect();
          const ex = r.left - f.left + r.width / 2, ey = r.top - f.top + r.height / 2;
          const dd = Math.hypot(ex - tx, ey - ty);
          if (dd < bd) { bd = dd; bi = i; }
        });
        if (bi >= 0) chosen.push(bi);
      }
      chosen.slice(0, ring).forEach(i => placed[i].classList.add("picked"));
    }
  }
  let lastW = 0;
  new ResizeObserver(() => { if (Math.abs(field.clientWidth - lastW) > 40) { lastW = field.clientWidth; place(); } }).observe(field);
  const cnt = $("count");
  if (cnt) cnt.textContent = `${S.length} structures in the PDB and EMDB`;
}

/* ---------------- profile links beside the portrait (index) ---------------- */
if ($("profileLinks")) {
  const L = [
    ["Email", `mailto:${PROFILE.email}`],
    ["Google Scholar", PROFILE.scholar],
    ["ORCID", `https://orcid.org/${PROFILE.orcid}`],
    ["LinkedIn", PROFILE.linkedin]
  ].filter(([, h]) => h);
  $("profileLinks").innerHTML = L.map(([t, h]) => `<a href="${esc(h)}">${t}</a>`).join("");
}

/* ---------------- about facts (index) ---------------- */
if ($("facts")) {
  const firstN = PUBS.filter(p => p.group === "first").length;
  $("facts").innerHTML = [
    ["Structures deposited", S.length],
    ["Cryo-EM / X-ray", `${nEM} / ${S.length - nEM}`],
    ["Publications", PUBS.length],
    ["First or co-first author", firstN]
  ].map(([l, v]) => `<div><span>${l}</span><b class="nowrap">${v}</b></div>`).join("");
}

/* ---------------- research themes (index) ---------------- */
if ($("themes")) {
  $("themes").innerHTML = THEME_PAGES.map(th => {
    const n = th.keys.reduce((a, k) => a + (byProj[k] || []).length, 0);
    return `<a class="theme" href="research.html#${th.id}"><span class="theme-art">${ILLUS[th.art]()}</span><h3>${esc(th.h)}</h3><p>${esc(th.sum)}</p><span class="go">Read more · ${n} structures →</span></a>`;
  }).join("");
}

/* ---------------- research page ---------------- */
if ($("themePages")) {
  const pubsOf = th => {
    const want = new Set(th.dois || []);
    return PUBS.filter(p => (p.key && th.keys.includes(p.key)) || want.has(p.doi))
               .slice().sort((a, b) => b.year - a.year);
  };
  $("themePages").innerHTML = THEME_PAGES.map(th => {
    const strs = th.keys.flatMap(k => byProj[k] || []);
    const pl = pubsOf(th);
    return `<section class="rtheme" id="${th.id}">
      <div class="art">${ILLUS[th.art]()}</div>
      <div class="body">
        <h2>${esc(th.h)}</h2>
        <p class="copy">${esc([th.intro, ...th.body].join(" "))}</p>
        ${pl.length ? `<h3 class="rsub">Related publications</h3>${pl.map(p => `<div class="rpub">
            <a href="https://doi.org/${esc(p.doi)}">${esc(p.title)}</a>
            <div class="m">${fmtAuthors(p.authors.split(",").slice(0, 3).join(",") + (p.authors.split(",").length > 3 ? ", et al." : ""))} · <i>${esc(p.journal)}</i> ${esc(p.cite)}</div>
          </div>`).join("")}` : ""}
        ${strs.length ? `<h3 class="rsub">Related structures · ${strs.length}</h3><div class="rstr">${
            strs.map(s => s.status === "unreleased"
              ? `<span class="hold" title="${esc(s.title)} — deposited, on hold">${esc(s.id)}</span>`
              : `<a href="structure.html?id=${esc(s.id)}" title="${esc(s.title)}">${esc(s.id)}</a>`).join("")
          }</div>` : ""}
      </div>
    </section>`;
  }).join("");
}

/* ---------------- resolution histogram (structures) ---------------- */
const resHost = $("resChart");
if (resHost) {
  if ($("resCap")) $("resCap").textContent = `· ${withRes.length} structures with a reported resolution`;
  // continuous axis: 1.0 Å, 0.5 steps, final open bin > 4.0
  const EDGES = [1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0];   // plus a trailing >4.0 bin
  const BINS = [];
  for (let i = 0; i < EDGES.length; i++) {
    if (i < EDGES.length - 1) BINS.push([EDGES[i], EDGES[i + 1], false]);
    else BINS.push([EDGES[i], Infinity, true]);        // >4.0
  }
  const SERIES = [
    { key: "X-ray",   col: "#B0A3D1" },
    { key: "Cryo-EM", col: "#A6D1B5" }
  ];
  function drawRes() {
    const W = resHost.clientWidth, H = resHost.clientHeight;
    if (!W || !H) return;
    const mL = 34, mR = 12, mT = 36, mB = 44;   // mT holds the legend band
    // stacked counts per bin (X-ray bottom, Cryo-EM on top) -> continuous histogram
    const counts = BINS.map(([lo, hi]) => SERIES.map(s =>
      withRes.filter(d => d.method === s.key && d.res >= lo && d.res < hi).length));
    const totals = counts.map(c => c[0] + c[1]);
    const maxV = Math.max(1, ...totals);
    const iw = W - mL - mR, ih = H - mT - mB;
    const bw = iw / BINS.length;
    const ink = "#141512", mut = "#585b55";
    let g = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="'Instrument Sans',sans-serif">`;
    for (let v = 0; v <= maxV; v += Math.ceil(maxV / 4) || 1) {
      const y = mT + ih - (v / maxV) * ih;
      g += `<line x1="${mL}" y1="${y.toFixed(1)}" x2="${W - mR}" y2="${y.toFixed(1)}" stroke="${mut}" stroke-opacity="0.22" stroke-width="1"/>`;
      g += `<text x="${mL - 6}" y="${y + 4}" text-anchor="end" font-size="11" fill="${mut}">${v}</text>`;
    }
    BINS.forEach(([lo, hi, open], i) => {
      const x = mL + i * bw;
      let yTop = mT + ih;
      SERIES.forEach((s, j) => {
        const c = counts[i][j];
        const h = (c / maxV) * ih;
        if (c > 0) {
          g += `<rect x="${x.toFixed(1)}" y="${(yTop - h).toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" fill="${s.col}" stroke="${ink}" stroke-width="1.1"/>`;
          yTop -= h;
        }
      });
      if (totals[i] > 0)
        g += `<text x="${(x + bw / 2).toFixed(1)}" y="${(mT + ih - (totals[i] / maxV) * ih - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${ink}">${totals[i]}</text>`;
      // tick label at the left edge of each bin
      g += `<text x="${x.toFixed(1)}" y="${H - mB + 18}" text-anchor="middle" font-size="11" fill="${mut}">${lo.toFixed(1)}</text>`;
    });
    // final right edge label 4.0 and the >4 marker is the last bin's own area
    g += `<text x="${(mL + iw).toFixed(1)}" y="${H - mB + 18}" text-anchor="middle" font-size="11" fill="${mut}">&gt;4</text>`;
    g += `<text x="${(mL + iw / 2).toFixed(1)}" y="${H - 6}" text-anchor="middle" font-size="12" fill="${mut}">resolution (Å)</text>`;
    let lx = mL;
    SERIES.forEach(s => {
      g += `<rect x="${lx}" y="4" width="11" height="11" fill="${s.col}" stroke="${ink}" stroke-width="1.1"/><text x="${lx + 15}" y="13.5" font-size="12" fill="${ink}">${s.key}</text>`;
      lx += 15 + s.key.length * 7 + 20;
    });
    g += `</svg>`;
    resHost.innerHTML = g;
  }
  new ResizeObserver(drawRes).observe(resHost);
}

/* ---------------- structures by project (structures) ---------------- */
if ($("projects")) {
  const meta = s => {
    if (s.status === "unreleased")
      return `<span class="nowrap">${s.kind === "map" ? "Cryo-EM map" : s.method}</span> · <span class="nowrap">${s.res.toFixed(2)} Å</span> · <span class="badge hold">on hold</span>`;
    if (s.kind === "map")
      return `<span class="nowrap">Cryo-EM map</span> · <span class="nowrap">${s.res.toFixed(2)} Å</span> · <span class="nowrap">${fmtDate(s.released)}</span>`;
    return `<span class="nowrap">${s.method}</span> · <span class="nowrap">${s.res.toFixed(2)} Å</span> · <span class="nowrap">${fmtDate(s.released)}</span>`;
  };
  const cardsFor = list => list.map(s => `<a class="card" href="structure.html?id=${esc(s.id)}">
      <figure><img src="${coverURL(s.id, s.status)}" alt="Structure ${esc(s.id)}" loading="lazy" decoding="async">${s.kind === 'map' ? '<span class="corner">map</span>' : ''}</figure>
      <span class="id">${esc(s.id)}</span><span class="t">${esc(s.title)}</span>
      <span class="m">${meta(s)}</span></a>`).join("");
  // on-hold entries as a table instead of placeholder cards
  const holdTable = list => `<div class="holdtab"><table>
      <thead><tr><th>Entry</th><th>Construct</th><th>Method</th><th>Resolution</th><th>Status</th></tr></thead>
      <tbody>${list.map(s => `<tr><td class="mono">${esc(s.id)}</td><td>${esc(s.title)}</td><td class="meth">${s.kind === "map" ? "Cryo-EM map" : s.method}</td><td class="mono">${s.res.toFixed(2)} Å</td><td><span class="badge hold">on hold</span></td></tr>`).join("")}</tbody>
    </table></div>`;
  function drawProjects(m) {
    $("projects").innerHTML = ORDER.map(k => {
      const list = byProj[k].filter(s => m === "all" || s.method === m);
      if (!list.length) return "";
      const p = pubByKey[k];
      const paper = p ? `<p class="paper"><a href="https://doi.org/${esc(p.doi)}">${esc(p.title)}</a>. <i>${esc(p.journal)}</i> ${esc(p.cite)}.</p>` : "";
      const nm = list.filter(s => s.kind === 'map').length, nh = list.filter(s => s.status === 'unreleased').length;
      const sub = [list.length + (list.length > 1 ? " entries" : " entry"), nm ? `${nm} map${nm > 1 ? 's' : ''}` : "", nh ? `${nh} on hold` : ""].filter(Boolean).join(" · ");
      const allHold = list.every(s => s.status === 'unreleased');
      const body = allHold ? holdTable(list) : `<div class="cards">${cardsFor(list)}</div>`;
      return `<article class="proj" id="p-${k}"><div class="proj-info"><h3>${esc(PROJECTS[k] || k)}</h3>${paper}<p class="pnote">${esc(PROJECT_NOTE[k] || "")}</p><p class="n">${sub}</p></div>${body}</article>`;
    }).join("");
  }
  drawProjects("all");
  document.querySelectorAll(".filters button").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach(o => o.setAttribute("aria-pressed", o === b));
    drawProjects(b.dataset.m);
  }));
}

/* ---------------- publications (publications) ---------------- */
if ($("pubFirst") || $("pubCo")) {
  const thumb = p => {
    const cov = JOURNAL_COVER[p.doi];
    if (cov) return cov.logo
      ? `<span class="pthumb logo"><img src="${esc(cov.f)}" alt="${esc(p.journal)}" loading="lazy"><b>${p.year}</b></span>`
      : `<span class="pthumb cover"><img src="${esc(cov.f)}" alt="${esc(p.journal)} cover" loading="lazy"></span>`;
    const acc = JOURNAL_ACCENT[p.journal] || "#8a8d86";
    return `<span class="pthumb tile" style="--ja:${acc}"><i class="jbar"></i><b>${esc(p.journal)}</b><span>${p.year}</span></span>`;
  };
  const pubHTML = p => {
    const n = p.key && byProj[p.key] ? byProj[p.key].length : 0;
    return `<article class="pub">
      ${thumb(p)}
      <div class="pbody">
        <div class="ti">${esc(p.title)}</div>
        <div class="au">${fmtAuthors(p.authors)}</div>
        <div class="jr"><span class="yr">${p.year}</span> · <i>${esc(p.journal)}</i>${String(p.cite) === String(p.year) ? "" : " " + esc(p.cite)}</div>
        <div class="row"><a href="https://doi.org/${esc(p.doi)}">doi:${esc(p.doi)}</a>${n ? `<a class="chip" href="structures.html#p-${p.key}">${n} structure${n > 1 ? "s" : ""} →</a>` : ""}</div>
      </div></article>`;
  };
  // newest first, by the publication date each entry carries; year is only a fallback
  const byDateDesc = (a, b) => String(b.date || b.year).localeCompare(String(a.date || a.year)) || b.year - a.year;
  if ($("pubFirst"))
    $("pubFirst").innerHTML = PUBS.filter(p => p.group === "first").slice().sort(byDateDesc).map(pubHTML).join("");
  if ($("pubCo"))
    $("pubCo").innerHTML = PUBS.filter(p => p.group === "co").slice().sort(byDateDesc).map(pubHTML).join("");
}

/* ---------------- cv (cv) ---------------- */
if ($("edu")) {
  $("edu").innerHTML = EDUCATION.map(e => `<div class="item"><span class="w">${esc(e.what)}</span><span class="d nowrap">${esc(e.when)}</span><span class="s">${esc(e.where)}${e.note ? `<br>${esc(e.note)}` : ""}</span></div>`).join("");
  $("res").innerHTML = RESEARCH.map(e => `<div class="item"><span class="w">${e.what}</span><span class="d nowrap">${esc(e.when)}</span><span class="s">${esc(e.role)}, ${esc(e.where)}</span></div>`).join("");
  $("talks").innerHTML = TALKS.map(e => `<div class="item"><span class="w">${esc(e.title)}</span><span class="d nowrap">${e.year}</span><span class="s">${esc(e.kind)}, ${esc(e.event)}</span></div>`).join("");
  $("skills").innerHTML = Object.entries(SKILLS).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("");
}
}
