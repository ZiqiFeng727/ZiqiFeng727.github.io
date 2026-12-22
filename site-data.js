/* Content for the site. Edit text here; the pages update automatically.
   In author strings, ** marks your name (bold) and # marks equal contribution. */

const PROFILE = {
  name: "Ziqi Feng",
  role: "PhD student, Biological and Biomedical Sciences",
  place: "Scripps Research, La Jolla, California",
  email: "zfeng@scripps.edu",
  orcid: "0000-0001-5046-9788",
  scholar: "https://scholar.google.com/citations?user=Te6MzmAAAAAJ&hl=en",
  /* paste your LinkedIn profile URL between the quotes; the link appears automatically */
  linkedin: "https://www.linkedin.com/in/ziqifeng727/"
};

/* Publications. "key" links a paper to its PDB entries in structures-data.js.
   "date" is the publication date (Crossref; for preprints, the posting date; month-only
   records use the first of the month). The Structures page orders projects by it. */
const PUBS = [
  { key: "n370", group: "first", year: 2026,
    authors: "**Feng Z**, Baboo S, Messmer T, Fernandez-Quintero ML, Zhang D, Loeffler JR, Diedrich JK, Parlikar N, Johnson MC, Wu NC, Briney B, Yates JR, Burton DR, Bangaru S, Yuan M, Wilson IA, Ward AB.",
    title: "Structural and functional insights into a common sarbecovirus N-glycan introduced into the SARS-CoV-2 spike through a deletion",
    journal: "bioRxiv", cite: "2026", doi: "10.64898/2026.12.11.773438", date: "2026-12-14" },
  { key: "nj", group: "first", year: 2026,
    authors: "**Feng Z**#, Teo QW#, Ibrahim BA, Liu W, Zhang D, Lv H, Mao KJ, Tong M, Shao EK, Gregory DA, Wilson IA, Johnson MC, Yuan M, Wu NC.",
    title: "A highly divergent cryptic SARS-CoV-2 lineage exhibits strong receptor binding and altered antigenicity",
    journal: "Nat Commun", cite: "2026", doi: "10.1038/s41467-026-79917-4", date: "2026-12-07" },
  { key: "hku1", group: "first", year: 2026,
    authors: "**Feng Z**#, Kose N#, Moreira FR, Kimpel ALM, Chapman NS, Catanzaro NJ, Copps J, Suryadevara N, Jackson DJ, Frey ZD, Gern JE, Wilson IA, Li S, de Vries RP, Baric RS, Bangaru S#, Crowe JE, Ward AB.",
    title: "Antibody-mediated human coronavirus HKU1 neutralization by glycan receptor mimicry",
    journal: "Nat Commun", cite: "2026", doi: "10.1038/s41467-026-81179-z", date: "2026-12-21" },
  { key: "kp311", group: "first", year: 2025,
    authors: "**Feng Z**, Huang J, Baboo S, Diedrich JK, Bangaru S, Paulson JC, Yates JR, Yuan M, Wilson IA, Ward AB.",
    title: "Structural and functional insights into the evolution of SARS-CoV-2 KP.3.1.1 spike protein",
    journal: "Cell Rep", cite: "2025;44(7):115941", doi: "10.1016/j.celrep.2025.115941", date: "2025-07-01" },
  { key: "cr3022", group: "first", year: 2026,
    authors: "Fu Y#, **Feng Z**#, Erickson SA#, Halfmann PJ, Li L, Chervin JC, Troxell CA, Sun J, Yasuhara A, Changrob S, Huang M, Zheng NY, Yuan M, Kawaoka Y, Wilson IA, Wilson PC.",
    title: "In vivo evolution of antibody CR3022 expands cross-neutralization of SARS-CoV-2 variants and informs pan-sarbecovirus immunity",
    journal: "Cell Rep", cite: "2026;45(4):117137", doi: "10.1016/j.celrep.2026.117137", date: "2026-04-01" },
  { key: "hb148", group: "first", year: 2026,
    authors: "Lv H#, **Feng Z**#, Teo QW#, Chen C, Gopal AB, Choi D, Tan TJC, Tang YS, Siu L, Nourmohammad A, Bruzzone R, Wilson IA, Yuan M, Wu NC, Mok CKP.",
    title: "Somatic evolution of a germline antibody expands its breadth to neutralize early SARS-CoV-2 Omicron variants",
    journal: "Adv Sci (Weinh)", cite: "2026:e76522", doi: "10.1002/advs.76522", date: "2026-07-13" },
  { key: "nhp", group: "first", year: 2026,
    authors: "Dueker K#, Capozzola T#, **Feng Z**#, Lin RN#, Hurtado J, Bangaru S, Yuan M, Beutler N, Garcia E, He WT, Callaghan S, Avillion G, Vo L, Li X, Torres JL, Musharrafieh R, Song G, Mishra N, Sharma P, Yong P, Anzanello F, Kaczmarek Michaels K, Ben-Akiva E, Silva M, Melo M, Makhdoomi M, Westfall-Gomez E, Rinaldi W, Ferguson M, Safonova Y, Crotty S, Irvine DJ, Rogers T, Ward AB, Briney B, Wilson IA, Burton DR, Andrabi R.",
    title: "Heterologous betacoronavirus spike immunization in non-human primates elicits antibodies that neutralize both sarbeco- and merbecoviruses",
    journal: "Cell Rep", cite: "2026;45(6):117439", doi: "10.1016/j.celrep.2026.117439", date: "2026-06-01" },
  { key: "panbeta", group: "first", year: 2026,
    authors: "Zhou P#, **Feng Z**#, He WT#, Zhu Y, Yuan M, Li X, Zhang Y, Vo L, Capozzola T, Callaghan S, Mishra N, Avillion G, Dueker K, Liang B, Roy Chowdhury R, Nedellec R, Lee WH, Allen JD, Walsh A, Melo M, McAnarney ET, Kumar NA, Rinaldi W, Ferguson M, Crispin MM, Ward AB, Irvine DJ, Alameh MG, Weissman D, Baric RS, Gralinski LE, Wilson IA, Burton DR, Andrabi R.",
    title: "Protective pan-betacoronavirus neutralizing antibodies by vaccination",
    journal: "bioRxiv", cite: "2026", doi: "10.64898/2026.08.06.743418", date: "2026-08-07" },
  { key: "jem", group: "first", year: 2025,
    authors: "Nair U#, **Feng Z**#, Akauliya M#, Esposito AG, Crain CR, Lamperti ED, Prum T, Warner JE, Madungwe L, Dale GA, Boucau J, Gaiha GD, Yuan M, Wilson IA, Batista FD.",
    title: "In vivo antibody diversification targeting a conserved coronavirus epitope",
    journal: "J Exp Med", cite: "2025;222(10):e20241563", doi: "10.1084/jem.20241563", date: "2025-07-17" },
  { group: "co", year: 2026,
    authors: "Joshi S#, Hoh R#, Fernandez-Quintero ML, Haraguchi E, Stanford A, **Feng Z**, Gibson G, Loeffler J, van Tienen P, Folkerts J, Lee JY, Lavi LC, Tsai M, Tam SY, Sindher S, Nadeau K, Chinthrajah S, Galli S, Ward AB, Bangaru S#, Boyd SD.",
    title: "Peanut-specific IgE epitopes and cooperativity drive mast cell degranulation potency",
    journal: "bioRxiv", cite: "2026", doi: "10.64898/2026.11.30.770275", date: "2026-12-01" },
  { group: "co", year: 2026,
    authors: "Zhang D, Fantin RF, Zhu X, **Feng Z**, Park SC, Laghlali G, Clark JJ, Nobrega GM, Kottkamp AC, Samanovic MI, Mulligan MJ, Lim JK, Schotsaert M, Yuan M, Coelho CH, Wilson IA.",
    title: "Antibodies to distinct epitopes on MPXV enveloped virion provide additive and complete protection",
    journal: "Sci Immunol", cite: "2026;11(124):eaee7011", doi: "10.1126/sciimmunol.aee7011", date: "2026-10-30" },
  { group: "co", year: 2026,
    authors: "Yuan M, West BR, Foreman WB, Powers C, **Feng Z**, Taylor AL, Yu X, Wang G, Walker L, Starr TN, Allen R, Wilson IA.",
    title: "Structural and functional analysis of VYD222: a broadly neutralizing antibody against SARS-CoV-2 variants",
    journal: "PLoS Pathog", cite: "2026;22(11):e1014613", doi: "10.1371/journal.ppat.1014613", date: "2026-11-20" },
  { group: "co", year: 2025,
    authors: "Song G#, Yuan M#, Liu H#, Capozzola T#, Lin RN, Torres JL, He WT, Musharrafieh R, Dueker K, Zhou P, Callaghan S, Mishra N, Yong P, Anzanello F, Avillion G, Vo AL, Li X, Zhang Y, Makhdoomi M, **Feng Z**, Zhu X, Peng L, Nemazee D, Safonova Y, Briney B, Ward AB, Burton DR, Wilson IA, Andrabi R.",
    title: "Broadly neutralizing antibodies targeting a conserved silent face of spike RBD resist extreme SARS-CoV-2 antigenic drift",
    journal: "Cell Rep", cite: "2025;44(7):115948", doi: "10.1016/j.celrep.2025.115948", date: "2025-07-01" },
  { group: "co", year: 2024,
    authors: "Yuan M#, Peng L#, Huang D#, Gavin A, Luan F, Tran J, **Feng Z**, Zhu X, Matteson J, Wilson IA, Nemazee D.",
    title: "Structural and mechanistic insights into disease-associated endolysosomal exonucleases PLD3 and PLD4",
    journal: "Structure", cite: "2024;32(6):766-779.e7", doi: "10.1016/j.str.2024.02.019", date: "2024-06-01" },
  { group: "co", year: 2023,
    authors: "Yuan M, **Feng Z**, Lv H, So N, Shen IR, Tan TJC, Teo QW, Ouyang WO, Talmage L, Wilson IA, Wu NC.",
    title: "Widespread impact of immunoglobulin V-gene allelic polymorphisms on antibody reactivity",
    journal: "Cell Rep", cite: "2023;42(10):113194", doi: "10.1016/j.celrep.2023.113194", date: "2023-10-01" },
  { group: "co", year: 2022,
    authors: "Yi Z#, Qu L#, Tang H#, Liu Z, Liu Y, Tian F, Wang C, Zhang X, **Feng Z**, Yu Y, Yuan P, Yi Z, Zhao Y, Wei W.",
    title: "Engineered circular ADAR-recruiting RNAs increase the efficiency and fidelity of RNA editing in vitro and in vivo",
    journal: "Nat Biotechnol", cite: "2022;40(6):946-955", doi: "10.1038/s41587-021-01180-3", date: "2022-02-10" }
];

/* Short names for each paper's group of structures. */
const PROJECTS = {
  kp311:  "SARS-CoV-2 KP.3.1.1 and JN.1.11 spikes",
  n370:   "The N370 glycan restored by an A372 deletion",
  jem:    "Diversified antibodies on a conserved RBD epitope",
  hku1:   "HKU1 spike and neutralizing antibodies",
  hb148:  "Germline antibody HB148 and variant HB148-M4",
  cr3022: "Antibodies from in vivo evolution of CR3022",
  nj:     "NJ, a cryptic SARS-CoV-2 lineage",
  nhp:    "Stem-helix antibody from immunized non-human primates",
  panbeta:"Stem-helix antibodies from a pan-betacoronavirus vaccine"
};

/* One-line blurb per project, shown in the Structures section. */
const PROJECT_NOTE = {
  kp311:  "Full spikes, local refinements and ACE2 complexes mapping how KP.3.1.1 and JN.1.11 Omicron lineages reshape the receptor-binding domain.",
  n370:   "Thirty-seven cryo-EM maps across SARS-CoV-2, RaTG13, pangolin-GD and WIV1 spikes, with and without hACE2 or antibody CV38-142, tracking what the re-introduced N370 glycan does \u2014 deposited and on hold for release.",
  jem:    "Ten crystal structures of a CR3022 engineered antibody panel bound to a conserved epitope on the receptor-binding domain.",
  hku1:   "Cryo-EM structures of the HKU1 spike bound by antibodies HKU1-2 and HKU1-11, showing neutralization by glycan receptor mimicry.",
  hb148:  "A germline antibody and its somatically matured variant HB148-M4 captured on wild-type and BA.1 receptor-binding domains.",
  cr3022: "Crystal structures of antibodies from in vivo CR3022 evolution, broadening cross-neutralization across sarbecoviruses.",
  nj:     "The receptor-binding domain of the cryptic NJ lineage with ACE2 and with antibody CC25.4.",
  nhp:    "A stem-helix peptide of the spike S2 fusion machinery bound by macaque antibody CHM-16.",
  panbeta:"Vaccine-elicited stem-helix antibodies on SARS-CoV-2, MERS-CoV and OC43 peptides — deposited and on hold for release.",
};

/* Representative structure shown as each paper's thumbnail in Publications.
   Keys without an entry fall back to a typographic tile. */
const PUB_THUMB = {
  nj: "9Z1G", hku1: "9YYY", kp311: "9ELH", jem: "9CPT", n370: "_stem_placeholder",
  cr3022: "9PSN", hb148: "9ZBX", nhp: "8TMY", panbeta: "_stem_placeholder",
  "10.1126/sciimmunol.aee7011": "9Z4P",
  "10.1371/journal.ppat.1014613": "9PMU",
  "10.1016/j.celrep.2025.115948": "8SDF",
  "10.1016/j.str.2024.02.019": "8V05"
};

/* Publication thumbnails. If a real journal-issue cover is available it is used;
   otherwise a typographic nameplate tile is drawn, tinted with the journal's accent. */
const JOURNAL_COVER = {
  /* nj          */ "10.1038/s41467-026-79917-4":   { f: "covers/journal/natcommun-logo.png",   logo: true },
  /* hku1        */ "10.1038/s41467-026-81179-z":   { f: "covers/journal/natcommun-logo.png",   logo: true },
  /* kp311       */ "10.1016/j.celrep.2025.115941": { f: "covers/journal/cellrep-44-7.png" },
  /* cr3022      */ "10.1016/j.celrep.2026.117137": { f: "covers/journal/cellrep-45-4.png" },
  /* hb148       */ "10.1002/advs.76522":           { f: "covers/journal/advsci-logo.png",      logo: true },
  /* nhp         */ "10.1016/j.celrep.2026.117439": { f: "covers/journal/cellrep-45-6.png" },
  /* panbeta     */ "10.64898/2026.08.06.743418":   { f: "covers/journal/biorxiv-logo.png",     logo: true },
  /* peanut IgE  */ "10.64898/2026.11.30.770275":   { f: "covers/journal/biorxiv-logo.png",     logo: true },
  /* N370 glycan */ "10.64898/2026.12.11.773438":   { f: "covers/journal/biorxiv-logo.png",     logo: true },
  /* jem         */ "10.1084/jem.20241563":         { f: "covers/journal/jem-222-10.webp" },
  /* MPXV        */ "10.1126/sciimmunol.aee7011":   { f: "covers/journal/sciimmunol-2026-10.webp" },
  /* VYD222      */ "10.1371/journal.ppat.1014613": { f: "covers/journal/plospath-logo.png",    logo: true },
  /* silent face */ "10.1016/j.celrep.2025.115948": { f: "covers/journal/cellrep-44-7.png" },
  /* PLD3/PLD4   */ "10.1016/j.str.2024.02.019":    { f: "covers/journal/structure-32-6.png" },
  /* V-gene      */ "10.1016/j.celrep.2023.113194": { f: "covers/journal/cellrep-42-10.png" },
  /* ADAR        */ "10.1038/s41587-021-01180-3":   { f: "covers/journal/natbiotech-40-6.png" }
};
const JOURNAL_ACCENT = {
  "Nat Commun":      "#4f7fa6",
  "Cell Rep":        "#c77f45",
  "Adv Sci (Weinh)": "#8c6fb0",
  "J Exp Med":       "#9c4747",
  "bioRxiv":         "#bc3a2e",
  "Sci Immunol":     "#b1141c",
  "PLoS Pathog":     "#e08a2e",
  "Structure":       "#3f9d8b",
  "Nat Biotechnol":  "#3c7a4e"
};


/* Long-form research themes, shown on research.html and summarised on the homepage.
   `keys` link each theme to its papers and PDB entries. `dois` adds papers that
   have no deposited structures of mine. */
const THEME_PAGES = [
  {
    id: "evolution", art: "evolution", h: "Viral evolution",
    sum: "Almost all of SARS-CoV-2's evolution happens on one protein. Structures show what each new set of spike mutations does to receptor binding, antibody escape and stability.",
    keys: ["kp311", "nj", "n370"], dois: [],
    intro: "SARS-CoV-2 has not stopped evolving. Almost all of that evolution happens on one protein, the spike on the virus surface, which binds the receptor and lets the virus enter the cell.",
    body: [
      "Every new variant brings a new set of mutations there. We use structures to ask what those mutations actually do. Some change how tightly the spike engages the receptor. Some let the virus escape antibodies that people already carry. Some change how stable the spike itself is.",
      "These pressures pull in different directions, and a mutation survives only if it strikes a workable balance between them. Reading the structures this way explains why a given change gave the virus an advantage.",
      "It also shows which positions on the spike are still free to move, which is where a forward looking view of the virus begins."
    ]
  },
  {
    id: "maturation", art: "maturation", h: "Antibody evolution",
    sum: "Antibodies can be made stronger and broader. High-resolution structures show why a given mutation worked — at the interface, or from behind it.",
    keys: ["jem", "cr3022", "hb148"], dois: [],
    intro: "How antibodies improve has been a central question in immunology for decades. The goal is to make them better in two ways at once. Stronger means more potent neutralization. Broader means effective against more variants.",
    body: [
      "Antibodies can be engineered toward that goal by several methods, including mouse immunoglobulin knock-in models, yeast display, and computational design. These methods tell you which antibodies came out better. They do not tell you why. That is where structure comes in.",
      "From high resolution structures of antibodies bound to their antigens, we can see the mechanism behind the gain. Some mutations reach the antigen directly and build new contacts across the interface. Others never touch the antigen at all. They work from behind, making the antibody itself more rigid so that the binding site holds its shape.",
      "Understanding improvement at this level turns antibody evolution from something we observe into something we can design. That is the structural basis for engineering the next generation of therapeutic antibodies."
    ]
  },
  {
    id: "breadth", art: "breadth", h: "Beyond SARS-CoV-2",
    sum: "The conserved S2 stem helix, the overlooked seasonal coronaviruses HKU1 and OC43, and a new start on the alphaviruses.",
    keys: ["hku1", "nhp", "panbeta"], dois: [],
    intro: "Coronaviruses are a large family. Their glycoproteins share enough architecture that what we learn from one virus can be carried to the others.",
    body: [
      "We apply the same structural approach across that family and beyond it, solving complexes between viral glycoproteins and the antibodies that neutralize them. One focus is the stem helix of S2. It is one of the few sites conserved across the whole betacoronavirus genus, which makes it a natural target for a pan-betacoronavirus vaccine.",
      "Another is the seasonal coronaviruses such as HKU1 and OC43. They circulate in people every year and are routinely overlooked. More recently we have started work on an entirely different family, the alphaviruses.",
      "The question stays the same in each case. How does a protective antibody work, and can the site it recognizes be built into a vaccine on purpose."
    ]
  }
];

const EDUCATION = [
  { what: "PhD, Biological and Biomedical Sciences", where: "Scripps Research, La Jolla, California", when: "2022 – present",
    note: "Advisors: Ian A. Wilson and Andrew B. Ward" },
  { what: "B.S., Biological Sciences", where: "School of Life Sciences, Peking University, Beijing", when: "2018 – 2022", note: "" }
];

const RESEARCH = [
  { what: "Structure determination of neutralizing antibodies with viral surface glycoproteins", role: "Graduate researcher",
    where: "Wilson and Ward labs, Scripps Research", when: "2022 – present" },
  { what: "Development and optimization of novel gene-editing tools", role: "Undergraduate researcher",
    where: "Wensheng Wei lab, Peking University", when: "2020 – 2022" },
  { what: "Effect of Complex A on the differentiation of CD34<sup>+</sup> cells", role: "Undergraduate researcher",
    where: "Hsiang-Ying Lee lab, Peking University", when: "2021" }
];

const TALKS = [
  { kind: "Poster", event: "PEGS Boston Summit, Boston, MA", year: 2026,
    title: "Structural insights into in vivo antibody diversification: how CR3022 evolves to target conserved epitopes for pan-sarbecovirus neutralization" }
];

const SKILLS = {
  "Structural biology": "Cryo-EM (negative-stain and single-particle), X-ray crystallography",
  "Biophysics": "SPR, BLI, nanoDSF, ELISA",
  "Protein and cell": "Protein expression and purification, cell culture, transfection, transformation, FACS",
  "Molecular biology": "PCR, RT-PCR, qPCR, electrophoresis, Western blot",
  "Computation": "ChimeraX, PyMOL, Python, R, C, FlowJo"
};

/* helpers shared by both pages */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtAuthors = a => esc(a).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/#/g, "<sup>#</sup>");
/* covers rendered locally (PyMOL macaron cartoons; EMDB density maps; a placeholder
   for unreleased stem-helix entries). Unreleased models with no cover use the placeholder. */
const coverURL = (id, status) =>
  (status === "unreleased") ? "covers/_stem_placeholder.png" : `covers/${id}.png`;
const fmtDate = d => new Date(d + "T12:00:00").toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
const RCSB3D = id => `https://www.rcsb.org/3d-view/${id}`;
