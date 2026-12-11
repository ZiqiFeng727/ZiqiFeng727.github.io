# Ziqi Feng — personal research website

A static site: plain HTML, CSS and JavaScript, no build step and no dependencies.
Open `index.html` in a browser to view it locally.

| Page | What it holds |
|---|---|
| `index.html` | Micrograph hero, about, three research themes |
| `research.html` | Research themes in full, with three ray-traced binding animations |
| `structures.html` | Deposited structures by project, with a resolution chart |
| `publications.html` | Publications with journal covers |
| `cv.html` | CV, with a PDF download |

Structure renders and animations were ray-traced in PyMOL from coordinates
deposited in the RCSB PDB.

`.nojekyll` is required: GitHub Pages would otherwise drop
`covers/_stem_placeholder.png`, whose name begins with an underscore.
