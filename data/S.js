/* Section S: Introduction to Cell Signaling (250869 Introduction to cell signaling - for students.pdf, 71 pp.) */
CVS.add({
  id: "S",
  short: "Signaling",
  title: "Introduction to Cell Signaling",
  kind: "Lecture",
  blurb: "Signaling modes (juxtacrine/paracrine/endocrine/autocrine), hydrophilic vs hydrophobic ligands, GPCRs (GEF) & cAMP/PKA, RTKs & Ras, and second messengers (PI/IP₃/DAG).",
  items: [
    { t: "c", id: "S-C1", title: "Signaling Modes, Ligands & Receptor Classes", src: "Signaling slides p.8–26",
      html: CVS.fig("s-receptors", "Three major plasma-membrane receptor families for water-soluble ligands", "sig", 25) +
            CVS.fig("s-nuclear", "Intracellular transcription-factor receptors activated by small lipid-soluble hormones", "sig", 26) },
    { t: "q", id: "S1", src: "AC81", core: true, keep: true,
      q: "What is NOT the step of basic cell signaling pathway?",
      o: [
        "Direct translocation into the nucleus",
        "Presence of secondary messengers",
        "Signal molecule binds to the receptor on the cell surface",
        "Activate transcription regulation",
        "Amplification of signal molecules"
      ],
      a: 0,
      ex: "Most extracellular ligands are hydrophilic and bind cell-surface receptors → signal transduction (second messengers + amplification) → cellular response (including transcription regulation). Direct translocation into the nucleus applies only to a minority of small hydrophobic signals such as steroid hormones (Signaling slides p.9, 20, 26)." },
    { t: "q", id: "S2", src: "AC82 draft", core: false, keep: true,
      q: "Which statement about signaling molecule is correct?",
      o: [
        "Hydrophilic ligands bind to receptors on the cell membrane",
        "Hydrophobic signaling molecules travel freely in plasma without carriers",
        "Hydrophilic ligands cross the lipid bilayer freely to enter the nucleus",
        "All signaling molecules trigger identical responses in every target cell"
      ],
      a: 0,
      flag: "AC82 draft listed both (1) 'hydrophilic binds to receptor on cell membrane' and (2) 'Majority of signaling molecule is hydrophilic' (both are verbatim true on Signaling slide p.20!). Choice 3 ('Hydrophobic travel freely in plasma') is false because hydrophobic ligands require plasma carrier proteins.",
      ex: "Most signaling molecules are hydrophilic and bind cell-surface receptors, whereas hydrophobic signals diffuse through the plasma membrane and travel in blood bound to carrier proteins (Signaling slide p.20)." },

    { t: "c", id: "S-C2", title: "Molecular Switches, GPCRs (GEF) & cAMP–PKA Cascade", src: "Signaling slides p.31–55",
      html: CVS.fig("s-gpcrgef", "Guanine nucleotide exchange activation versus hydrolysis inactivation of trimeric G proteins", "sig", 46) },
    { t: "q", id: "S3", src: "AC81", core: true, keep: true,
      q: "According to the figure, which of the following is NOT true?",
      fig: CVS.fig("s-ac81gpcr", "GPCR → G-protein → Adenylyl cyclase → Y → Z signaling cascade from AC81", "ac81", 12),
      o: [
        "A binds to an adrenergic receptor and is used in paracrine signaling.",
        "B acts as GTPase-activating protein (GAP) for X.",
        "X is a heteromeric protein with 3 subunits.",
        "Y acts as a secondary messenger.",
        "B is a receptor on the plasma membrane."
      ],
      a: 1,
      ex: "An activated GPCR (B) promotes GDP release and GTP binding on Gα — so a GPCR acts as a GEF (guanine nucleotide exchange factor), NOT a GAP (Signaling slides p.46, 48). Here X = heterotrimeric G protein (α, β, γ), Y = cAMP (second messenger), Z = PKA." },
    { t: "q", id: "S4", src: "AC82 draft", core: true, keep: true,
      q: "cAMP ทำหน้าที่อะไรใน cell signaling <span class=\"muted\">(What is the direct downstream function of cAMP in cell signaling?)</span>",
      o: [
        "Open nuclear pore",
        "Activation of G-protein",
        "Activate protein kinase A",
        "Gene silencing"
      ],
      a: 2,
      ex: "Adenylyl cyclase produces the second messenger cAMP, which binds the regulatory subunits of Protein Kinase A (PKA) to release active catalytic subunits that phosphorylate target proteins (Signaling slides p.53–55)." },

    { t: "c", id: "S-C3", title: "Receptor Tyrosine Kinases (RTKs) & Monomeric Ras", src: "Signaling slides p.60–65",
      html: CVS.fig("s-rtk", "Ligand-induced receptor pairing and cross-phosphorylation of cytoplasmic tails", "sig", 62) +
            CVS.fig("s-ras", "Adaptor recruitment of Sos activating a monomeric GTPase switch", "sig", 63) },
    { t: "q", id: "S5", src: "AC81 · AC82 draft", core: true, keep: true,
      q: "Which of the following best distinguishes receptor tyrosine kinases (RTKs) from steroid hormone receptors?",
      o: [
        "RTKs undergo dimerization and autophosphorylation upon ligand binding",
        "RTKs reside inside the nucleus and bind DNA directly as transcription factors",
        "RTKs cleave their own extracellular dimers to activate trimeric G proteins",
        "RTKs only bind hydrophobic lipid-soluble steroid hormones"
      ],
      a: 0,
      flag: "AC81 recalled only choice A (ไม่มีข้อมูลตัวเลือกอื่น); AC82 draft also recalled 'RTK ทำงานยังไงต่อ → auto-phosphorylation and dimerization / Cleave dimer / Activate G protein'.",
      ex: "Upon binding hydrophilic growth factors on the plasma membrane, RTK monomers dimerize and trans-autophosphorylate cytoplasmic tyrosines to recruit SH2-domain adaptors (e.g., Grb2–Sos → Ras), whereas steroid receptors are intracellular ligand-gated transcription factors (Signaling p.26, 62–63)." },

    { t: "c", id: "S-C4", title: "Second Messengers, Phosphatidylinositol & Cholera Toxin", src: "Signaling slides p.51–58, 67–68",
      html: "" },
    { t: "q", id: "S6", src: "AC82 draft", core: false, keep: true,
      q: "phosphatidilinositol ทำหน้าที่อะไร <span class=\"muted\">(What is the primary cellular function of phosphatidylinositol in the inner plasma membrane?)</span>",
      o: [
        "Lung surfactant",
        "Cell signaling",
        "Controls fluidity of cell membrane",
        "Energy storage",
        "Steroid hormone synthesis"
      ],
      a: 1,
      ex: "Phosphatidylinositol (PI) in the cytosolic leaflet is phosphorylated to PIP₂ (substrate for PLC → IP₃ + DAG) and PIP₃ (recruits Akt to the membrane, Signaling p.58) — a central mediator of intracellular cell signaling." },
    { t: "tf", id: "S7", src: "Signaling slides p.67–68", core: false,
      q: "Cholera toxin mimics ARF6-GTP / ADP-ribosylates Gsα so it cannot hydrolyze GTP to GDP, locking adenylyl cyclase ON and keeping intracellular cAMP persistently elevated.",
      a: true,
      ex: "True. Inactivation of Gα GTPase activity keeps Gα-GTP permanently active → continuous cAMP production → persistent PKA activation → hyperactive CFTR Cl⁻ secretion." }
  ]
});
