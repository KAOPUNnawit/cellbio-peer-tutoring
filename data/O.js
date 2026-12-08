/* Section O: Organelle Structure & Functions (170869 Organelles SL2026.pdf, 51 pp.) */
CVS.add({
  id: "O",
  short: "Organelles",
  title: "Organelle Structure & Functions",
  kind: "Lecture",
  blurb: "Double- vs single-membrane vs non-membranous organelles, nucleus/Barr body, mitochondria & intrinsic apoptosis, RER/SER/Golgi, lysosomes/M6P/Gaucher, and peroxisomes.",
  items: [
    { t: "c", id: "O-C1", title: "Organelle Classification, Plasma Membrane & Nucleus", src: "Organelle slides p.8–15",
      html: CVS.fig("o-mem", "Distribution of double- and single-membrane eukaryotic organelles", "org", 9) +
            CVS.fig("o-chrom", "Chromatin compaction states from DNA double helix to metaphase chromosome", "org", 12) },
    { t: "q", id: "O1", src: "AC76 · AC77 · AC78 · AC81", core: true, keep: true,
      q: "Which molecule is essential for maintaining the fluidity of the cell membrane, by increasing the fluidity when the temperature is low and decreasing the fluidity when the temperature is high?",
      o: ["Cholesterol", "Membrane protein", "Phospholipid", "Glycolipid", "Sphingolipid"],
      a: 0,
      ex: "Cholesterol buffers membrane fluidity bidirectionally: at low temperature it prevents tight phospholipid packing (antifreeze → ↑ fluidity), and at high temperature its rigid ring restrains tail motion (coolant → ↓ fluidity). AC77 asked how cholesterol affects membrane properties (↑ fluidity at low, ↓ at high temperature), AC76 what happens when cholesterol rises (fluidity decreases at high temperature) and AC78 when it falls (fluidity decreases at low temperature) (Membrane Pt.1 p.17). In the AC78 version “increased ion permeability” is also defensible, since cholesterol reduces membrane permeability (p.17)." },

    { t: "c", id: "O-C2", title: "Mitochondria: Energy & Intrinsic Apoptosis", src: "Organelle slides p.16–20",
      html: CVS.fig("o-mito", "Four structural compartments of the energy-producing double-membrane organelle", "org", 16) +
            CVS.fig("o-apop", "Outer-membrane permeabilization releasing an intermembrane protein into the cytosol", "org", 20) },
    { t: "q", id: "O2", src: "AC81", core: true, keep: true,
      q: "What organelle in the figure generates adenosine triphosphate?",
      fig: CVS.fig("o-ac81cell", "Labeled eukaryotic cell diagram from AC81 (A–E)", "ac81", 8),
      o: ["A", "B", "C", "D", "E"],
      a: 1,
      ex: "Structure B is the mitochondrion (double membrane with cristae infoldings), which generates ~90% of cellular ATP via oxidative phosphorylation (Organelles slides p.16–18)." },

    { t: "c", id: "O-C3", title: "Rough ER, Smooth ER (SR) & Golgi Apparatus", src: "Organelle slides p.21–27, 42",
      html: CVS.fig("o-er", "Continuous anastomosing cisternae with ribosome-studded and tubular domains", "org", 24) },
    { t: "q", id: "O3", src: "AC81", core: true, keep: true, figRef: "O2",
      q: "What organelle in the figure stores calcium in muscle cells?",
      o: ["A", "B", "C", "D", "E"],
      a: 3,
      ex: "Structure D is the smooth endoplasmic reticulum (SER), which in myocytes is specialized as the sarcoplasmic reticulum (SR) to store and release Ca²⁺ for muscle contraction (Organelles slides p.24–25, 42)." },
    { t: "q", id: "O4", src: "AC82 draft", core: true, keep: true,
      q: "เกิด defect อยู่ดีๆ มี antibody จาก plasma cell ในคนไข้เพิ่มขึ้นมากๆ organelle ไหนต้องพัฒนาหน้าที่ เพื่อให้รับมือกับการเปลี่ยนแปลงนี้ได้ <span class=\"muted\">(Antibody production by plasma cells surges; which listed organelle must expand its function to handle the load?)</span>",
      o: ["Mitochondria", "Lysosome", "Smooth ER", "Golgi", "Peroxisome"],
      a: 3,
      flag: "Organelles slides p.23, 27 & 42 emphasize that antibody-secreting plasma cells amplify BOTH Rough ER (synthesis) and Golgi apparatus (modification, sorting & packaging for secretion). Because RER is not among the 5 choices, Golgi is the correct answer.",
      ex: "Plasma cells secreting large amounts of antibodies develop prominent Rough ER and Golgi apparatus to synthesize, modify, package, and export immunoglobulins (Organelles slides p.27, 42)." },

    { t: "c", id: "O-C4", title: "Lysosomes, M6P Targeting & Gaucher Disease", src: "Organelle slides p.28–35",
      html: CVS.fig("o-lyso", "Acidic digestive compartment maintained by an ATP-driven proton pump", "org", 28) +
            CVS.fig("o-m6p", "Vesicular delivery of acid hydrolases from cis/trans cisternae to late endosomes", "org", 30) },
    { t: "q", id: "O5", src: "AC78 · AC82 draft", core: true, keep: true,
      q: "M6P สร้างจาก??? <span class=\"muted\">(In which organelle is the mannose 6-phosphate tag added to precursor lysosomal hydrolases?)</span>",
      o: ["Lysosome", "Golgi", "Peroxisome", "ER", "Mitochondria"],
      a: 1,
      ex: "Precursor lysosomal hydrolases are synthesized in the RER and receive their mannose 6-phosphate (M6P) tag in the cis-Golgi before binding M6P receptors in the trans-Golgi network for lysosomal delivery (Organelles slide p.30). Defect in M6P tagging causes I-cell disease. AC78 asked which organelle lets lysosomal enzymes be packed correctly into lysosomes (Golgi body), and gave an I-cell-type case with lysosomal enzymes in the extracellular matrix asking which organelle is affected (Golgi apparatus)." },
    { t: "q", id: "O6", src: "Organelle slides p.33–35", core: false,
      q: "A 35-year-old man has hepatosplenomegaly, easy bruising, pancytopenia, and bone marrow macrophages with a 'crinkled tissue paper' cytoplasm. Which lysosomal enzyme is deficient?",
      o: [
        "Glucocerebrosidase (β-glucosidase)",
        "Catalase",
        "Glucose-6-phosphatase",
        "Phosphotransferase (M6P tagging enzyme)"
      ],
      a: 0,
      ex: "Gaucher disease (GBA1 mutation) causes deficiency of lysosomal glucocerebrosidase → glucocerebroside accumulates inside RES macrophages ('crinkled tissue paper' Gaucher cells) causing pancytopenia, bone pain, and hepatosplenomegaly." },

    { t: "c", id: "O-C5", title: "Peroxisomes & Non-Membranous Organelles", src: "Organelle slides p.36–48",
      html: CVS.fig("o-perox", "Oxidative organelle performing VLCFA shortening, plasmalogen, and bile acid pathways", "org", 38) },
    { t: "tf", id: "O7", src: "Organelle slides p.8, 36–48", core: false,
      q: "Nucleoli, ribosomes, proteasomes, and centrosomes are non-membrane-bound organelles, while peroxisomes are single-membrane oxidative organelles containing catalase.",
      a: true,
      ex: "True. Double-membrane = nucleus & mitochondria; single-membrane = ER, Golgi, lysosomes, peroxisomes; non-membranous = nucleolus (rRNA/ribosome assembly), ribosomes (40S+60S euk / 30S+50S prok), proteasomes, and centrosomes (9×3 centrioles)." }
  ]
});
