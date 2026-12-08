/* Section K: Cytoskeleton & Cell Motility (180869 Cytoskeleton and cell motility 2026 - for students.pdf, 68 pp.) */
CVS.add({
  id: "K",
  short: "Cytoskeleton",
  title: "Cytoskeleton & Cell Motility",
  kind: "Lecture",
  blurb: "Microtubules (tubulin, kinesin/dynein, cilia 9+2, taxol/colchicine, Tau), intermediate filaments (keratin/EBS, nuclear lamins), actin filaments (Arp2/3, cell crawling, phalloidin).",
  items: [
    { t: "c", id: "K-C1", title: "Three Cytoskeletal Filaments & Molecular Motors", src: "Cytoskeleton slides p.10–15, 67",
      html: CVS.fig("k-force", "Compression resistance versus stretch resistance across the three filament classes", "cyto", 14) +
            CVS.fig("k-table", "Comprehensive comparison of microfilaments, microtubules, and intermediate filaments", "cyto", 67) },
    { t: "q", id: "K1", src: "AC81", core: true, keep: true,
      q: "What is true about cell movement?",
      o: [
        "ATP hydrolysis is used by motor proteins to move on the cytoskeleton.",
        "Actin stress fibers decrease cell migration.",
        "Microtubules are not involved in cell motility.",
        "Actin filaments are used for cell swimming.",
        "Arp2/3 complexes help branch Intermediate filaments in lamellipodium formation."
      ],
      a: 0,
      ex: "Motor proteins (myosin on actin; kinesin/dynein on microtubules) convert ATP hydrolysis into mechanical force (Cytoskeleton p.15, 31). Swimming uses microtubules (cilia/flagella), and Arp2/3 branches ACTIN filaments, not intermediate filaments." },
    { t: "q", id: "K2", src: "AC76 · AC82 draft", core: false, keep: true,
      q: "What is correct about molecular motors?",
      o: [
        "Can be activated by GTP",
        "Hydrolyze ATP to move independently in cytosol without filaments",
        "Transport of vesicle along the cytoskeleton",
        "Convert movement into energy",
        "Generate energy for the cell"
      ],
      a: 2,
      ex: "Molecular motors hydrolyze ATP (not GTP) to convert chemical energy into mechanical movement along cytoskeletal tracks, transporting vesicles and organelles (kinesin toward + end, dynein toward − end; Cytoskeleton p.15, 31). AC76 asked for the incorrect statement about motor proteins and keyed “helps in actin polymerization”; motors use ATP to move along filaments (Cytoskeleton p.15)." },

    { t: "c", id: "K-C2", title: "Microtubules: MTOC, Cilia/Flagella, Motors & Drugs", src: "Cytoskeleton slides p.18–34",
      html: CVS.fig("k-cilia", "9+2 motile axoneme anchored by a 9+0 basal body", "cyto", 28) },
    { t: "q", id: "K3", src: "AC82 draft", core: false, keep: true,
      q: "alzheimer <span class=\"muted\">(Which microtubule-associated protein abnormality contributes to dementia in Alzheimer's disease?)</span>",
      o: [
        "Tau (microtubule-associated protein)",
        "Keratin (type I/II intermediate filament)",
        "Arp2/3 complex",
        "Nuclear lamin A/C"
      ],
      a: 0,
      flag: "AC82 draft only recorded the keyword 'alzheimer' under Ch 5 Cytoskeleton; stem and choices were constructed directly from Cytoskeleton slide p.34.",
      ex: "Per Cytoskeleton slide p.34, Alzheimer's disease dementia is associated with abnormalities of the microtubule-associated protein (MAP) Tau, which normally stabilizes neuronal microtubules." },

    { t: "c", id: "K-C3", title: "Intermediate Filaments: Keratin (EBS) & Nuclear Lamins", src: "Cytoskeleton slides p.35–43",
      html: "" },
    { t: "q", id: "K4", src: "AC76 · AC78 · AC81", core: true, keep: true,
      q: "Laminopathies are a group of diseases with defects in nuclear lamin. Which of the following is LEAST likely to be affected?",
      o: [
        "Nuclear envelope formation",
        "Chromatin condensation",
        "Nuclear structural integrity",
        "Response to mechanical strength",
        "Intracellular transport"
      ],
      a: 4,
      ex: "Nuclear lamins (type V IFs) form the nuclear lamina supporting nuclear shape, chromatin organization, mechanical strength, and nuclear envelope breakdown/reformation. Intracellular vesicle transport occurs in the cytoplasm along microtubules via kinesin/dynein. AC76 (nuclear lamin deficiency) and AC78 (Emery–Dreifuss muscular dystrophy from an LMNA mutation) asked what is expected and keyed nuclear distortion." },
    { t: "q", id: "K5", src: "AC82 draft", core: true, keep: true,
      q: "Skin blistering เกิดจากความผิดปกติของอะไร <span class=\"muted\">(Fragile basal epidermal keratinocytes rupturing to cause skin blistering in epidermolysis bullosa simplex result from a defect in which cytoskeletal network?)</span>",
      o: [
        "Keratin intermediate filament network",
        "Actin stress fibers",
        "Axonemal microtubule doublets",
        "Nuclear lamin meshwork"
      ],
      a: 0,
      flag: "AC82 draft recalled 'Skin blistering เกิดจากความผิดปกติของอะไร → keratin network…'; distractors B–D were added from Cytoskeleton slide p.42–43.",
      ex: "Mutations in epithelial keratin genes (Type I & II IFs) disrupt the keratin network so basal keratinocytes rupture under mechanical stress, causing skin blistering (epidermolytic syndromes / EBS; Cytoskeleton p.42–43)." },

    { t: "c", id: "K-C4", title: "Actin Arrays, Cell Crawling & Actin Toxins", src: "Cytoskeleton slides p.45–63",
      html: CVS.fig("k-actin", "Four structural arrangements of microfilaments inside animal cells", "cyto", 46) +
            CVS.fig("k-crawl", "Four-step mesenchymal migration cycle from leading-edge protrusion to rear contraction", "cyto", 59) },
    { t: "q", id: "K6", src: "AC77 · AC81", core: true, keep: true,
      q: "Scientists use fluorescent phalloidin, which binds to F-actin, to detect intracellular structure. Which of the following is not detectable with fluorescent phalloidin?",
      o: ["Pseudopodium", "Cilia", "Cell cortex", "Stress fiber", "Globular actin"],
      a: 1,
      flag: "PS82 official key chose B (Cilia — built from 9+2 microtubules, not actin). Note also that phalloidin binds the subunit interface of polymeric F-actin rather than monomeric globular actin (G-actin, choice E), so keep B as the intended structural contrast on this exam.",
      ex: "Pseudopodia, cell cortex, and stress fibers are all F-actin arrays stained by phalloidin, whereas cilia are built from 9+2 microtubules (Cytoskeleton p.28, 46, 62). AC77 asked the same with microvilli, cell cortex, lamellipodia, stress fibre and globular actin as options and keyed globular actin, since phalloidin binds F-actin (Cytoskeleton p.62)." },
    { t: "q", id: "K7", src: "AC82 draft", core: true, keep: true,
      q: "การเคลื่อนที่แบบ Actin-based cell crawling ตรง Leading edge <span class=\"muted\">(Which event drives protrusion at the leading edge during actin-based cell crawling?)</span>",
      o: [
        "Arp2/3 complex สร้าง branched network ยื่นออกเป็น Lamellipodia",
        "Focal adhesion และ actin depolymerization ที่ leading edge",
        "Myosin contract at leading edge",
        "Dynein slides microtubules forward at leading edge"
      ],
      a: 0,
      ex: "At the leading edge of a crawling cell, Arp2/3 nucleates a branched actin network pushing the membrane forward as lamellipodia (Cytoskeleton p.48, 56, 59). Myosin contraction pulls the cell body/rear forward." }
  ]
});
