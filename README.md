# 3050108 Cell Biology & Medical Biochemistry · Part I Cell Biology · Peer support 82 deck

Question-first peer-tutoring material for **3050108 Cell Biology & Medical Biochemistry — Part I: Cell Biology** (Year 1, MDCU): all 18 Part I lecture handouts (13 topic sections) plus Case Discussions 1–3.2 (TTX & Cholera/CFTR, Ehlers-Danlos Type III collagen, and α-Thalassemia multiplex gap-PCR).

Companion deck for Part II: **[metabolism-peer-tutoring](https://kaopunnawit.github.io/metabolism-peer-tutoring/)**

## Open it

| | Link |
|---|---|
| **Student deck** (shown in the video) | https://kaopunnawit.github.io/cellbio-peer-tutoring/student.html |
| **Tutor deck** (second screen: answers, Thai notes, script) | https://kaopunnawit.github.io/cellbio-peer-tutoring/tutor.html |
| **Student handout PDF** | https://kaopunnawit.github.io/cellbio-peer-tutoring/student.pdf?v=1e00b891 |

Open the student and tutor decks in the same browser and tick *Follow student* in the tutor deck: it jumps to whatever card the student deck shows.

**QR codes** for a shared screen or a printed page: the start card of each deck shows QR codes that open the student deck and download the PDF, and the cover of the PDF carries the same two QR codes.

## Sections (62 concepts · 112 questions · 340 cloze blanks · 87 figures)

| ID | Section | Source handout |
|---|---|---|
| M | Macromolecules of Life | Macromolecules of life (61 slides) |
| E | Chemical Foundation & Enzymes | Chemical foundation (19 slides) + Enzyme (53 slides) |
| O | Organelle Structure & Functions | Organelles (51 slides) |
| B | Cell Membrane, Transport & Case 1 | Cell membrane & transport Pt.1–2 (72 slides) + Case 1 (TTX & Cholera/CFTR) |
| K | Cytoskeleton & Cell Motility | Cytoskeleton & cell motility (68 slides) |
| S | Introduction to Cell Signaling | Introduction to cell signaling (71 slides) |
| A | Cell Adhesion, ECM & Case 2 (EDS) | Cell-cell & cell-matrix adhesion (41 slides) + Case 2 (Ehlers-Danlos) |
| G | Chromatin, DNA Replication & DNA Repair | Gene Expression I–II (66 slides) |
| R | Transcription, Processing, Translation & Case 3.2 | Gene Expression III–IV (41 slides) + Case 3.2 (α-Thalassemia gap-PCR) |
| C | Control of Gene Expression (Gene Expression V) | Control of Gene Expression (46 slides) |
| P | Protein Sorting & Membrane Trafficking | Protein sorting & trafficking (50 slides) |
| Y | Cell Cycle, Checkpoints, Cancer & Cell Death | Cell cycle (36 slides) + AC81 Ch XV |
| T | Molecular Technology I & II | Molecular Technology I–II (86 slides) |

## Where the questions come from

The problems come directly from the **past papers** (**AC81 / ACetaldehyde81 Part I** with the Peer Support 82 answer key, and the Part I items from **AC82 draft / ACetoacetate 82**) plus the official **Case 1** (TTX, Cholera, ORS, CFTR), **Case 2** (Ehlers-Danlos Type III collagen), and **Case 3.2** (α-Thalassemia multiplex gap-PCR) discussion problems. Each question sits right after the concept card it tests and is tagged with its source (`AC81`, `AC82 draft`, `Case 1`, `Case 2`, `Case 3.2` …).

- **Interactive flowcharts (5)**: clickable SVG solvers and decision maps on **E-C3** (Michaelis–Menten $k_{\text{cat}}$ & $K_m$ calculator), **B-C2** (Membrane transport & clinical toxins classifier), **G-C4** (DNA damage → BER/NER/MMR/HR/NHEJ selector), **P-C2** (Protein sorting & vesicular trafficking router), and **T-C3** (Molecular technology method selector). Click any box to read why that step matters, load a past-paper preset, or enter your own numbers and press *Next step*. The PDF prints static copies without the interactive controls.
- **Recall notes**: where a recalled answer key or draft note disagrees with the lecture slides (e.g., AC82 leukocyte firm adhesion integrin vs selectin, HbE cryptic 5' donor vs acceptor, AC81 CRISPR/Cas9 DNA vs mRNA wording), the item keeps the recalled wording and adds a *Recall note* teaching the exact principle.
- **Thai layers**: every concept card has Thai key points (`THAI_CONCEPT`), a 4-line Thai explanation (`THAI_EXPLAIN`, press `L` in the student deck), and Thai tutor notes (`TUTOR_NOTES`); every question has 1–3 Thai explanation bullets (`THAI_Q`).

## Pages

- **`student.html`** (also `index.html`, `dist/deck.html`): Present and Browse modes, *Core only* filter, cloze blanks on every concept card (`Space` = next blank, `Enter` = all, `R` = hide, click a blank to flip it), click an option to check the answer, click a figure to zoom, `L` opens the Thai explanation, `B` toggles Browse. Swipe on phones.
- **`tutor.html`** (also `dist/notes.html`): the same cards with every answer and blank revealed, Thai bullets, a SAY line on each concept card and core question, the 5-video recording plan on the start card, an "Understand it: the 80%" summary on each section card, and Thai tutor notes beyond the slides.
- **`student.pdf`**: A4 portrait handout. Cover with live QR codes and real TOC page numbers; each concept on one page with empty numbered blanks, followed by its two-column quiz (no answers); answer key with Thai explanations, numbered blank answers, and Thai concept summaries at the back.

## Building

```bash
node check.js          # IDs, answer keys, Thai/tutor layers, blanks, figures
node tools/flowtest.js # verify all 5 interactive flowcharts and presets
node build.js all      # student.html, index.html, tutor.html, dist/deck.html, dist/notes.html, dist/img/
tools/pdf.sh           # student.pdf (two headless-Chrome passes for real TOC & cross-reference page numbers)
```

Engine adapted from [rs-peer-tutoring](https://github.com/KAOPUNnawit/rs-peer-tutoring) and [cvs-peer-tutoring](https://github.com/KAOPUNnawit/cvs-peer-tutoring).

## Use

Educational, non-profit peer-tutoring use inside MDCU only. Lecture slide handouts are included in `handouts/`; past-paper PDFs are not committed to this repository.
