/* Section Y: Cell Cycle & Cell Death (cyc 36 pp. + AC81 Ch XV) */
CVS.add({
  id: "Y",
  short: "Cell Cycle",
  title: "Cell Cycle, Checkpoints, Cancer & Cell Death",
  kind: "Lecture",
  blurb: "Interphase & G0 (neurons vs marrow), mitosis phases, G1/S & G2/M checkpoints, Cyclin-Cdks (palbociclib), Rb–E2F & p53–p21, oncogenes vs tumor suppressors, Taxol, meiosis nondisjunction, and apoptosis (DISC) vs necrosis.",
  items: [
    { t: "c", id: "Y-C1", title: "Cell Cycle Phases, G0 & Mitosis Stages", src: "Cell Cycle slides p.1–19",
      html: CVS.fig("y-phases", "Interphase growth/replication stages, quiescent exit, and M-phase nuclear division", "cyc", 6) },
    { t: "q", id: "Y1", src: "AC82 draft", core: true, keep: true,
      q: "เหตุใด conventional chemotherapy จึงไม่ค่อยทำลาย neuron แต่ทำลาย bone marrow precursors <span class=\"muted\">(Why does conventional chemotherapy largely spare mature neurons while damaging bone marrow precursor cells?)</span>",
      o: [
        "Neurons lack DNA polymerase in mitochondria",
        "Bone marrow precursors lack p53 tumor suppressor",
        "Neurons remain arrested in G0 whereas marrow precursors divide continuously",
        "Neurons have extra telomerase activity",
        "Marrow precursors divide by meiosis"
      ],
      a: 2,
      ex: "Mature neurons exit the cell cycle permanently into G0 (quiescent/non-dividing), whereas bone marrow hematopoietic precursors actively cycle through S and M phases where cytotoxic chemotherapy drugs act (Cell Cycle slides p.6–8)." },
    { t: "q", id: "Y2", src: "AC82 draft", core: true, keep: true,
      q: "Nuclear envelope has fragmented, spindle microtubules attach to kinetochores, and chromosomes are moving toward (not yet aligned at) the equator. Which stage of mitosis is this?",
      o: ["Prophase", "Metaphase", "Prometaphase", "Anaphase", "Telophase"],
      a: 2,
      ex: "Prometaphase is defined by nuclear envelope breakdown and kinetochore microtubule attachment while chromosomes are still migrating before aligning at the metaphase plate (Cell Cycle slide p.13)." },

    { t: "c", id: "Y-C2", title: "Checkpoints, Cyclin-Cdks, Rb–E2F & p53–p21", src: "Cell Cycle slides p.20–29",
      html: CVS.fig("y-check", "Three major surveillance stops governing entry into S phase, mitosis, and chromatid separation", "cyc", 20) +
            CVS.fig("y-rb", "Phosphorylation of a tumor suppressor releasing the S-phase transcription factor", "cyc", 24) +
            CVS.fig("y-p53", "DNA-damage sensor inducing a Cdk inhibitor to halt progression", "cyc", 28) },
    { t: "q", id: "Y3", src: "AC77 · AC81", core: true, keep: true,
      q: "Palbociclib is a selective Cdk4/6 inhibitor used in breast cancer. Which of the following is NOT a result of palbociclib treatment?",
      o: [
        "Hypophosphorylation of Rb protein",
        "Inhibition of E2F-mediated transcription",
        "Induction of G2/M cell arrest",
        "Induction of G1/S cell arrest",
        "Decreased progression into S phase"
      ],
      a: 2,
      ex: "Cyclin D–Cdk4/6 phosphorylates Rb at the G1/S restriction point. Inhibiting Cdk4/6 keeps Rb hypophosphorylated and bound to E2F, causing G1/S arrest (not G2/M arrest, which is controlled by Cyclin B–Cdk1; Cell Cycle slides p.22–25). AC77 asked the same with E2F inactivation, blocked DNA replication, no S-cyclin transcription and no G1-Cdk complex as results, and keyed “phosphorylation of Rb” as the one that does not happen." },
    { t: "q", id: "Y4", src: "AC82 draft", core: true, keep: true,
      q: "Rb–E2F ถ้าผิดปกติทำให้ Rb แยกจาก E2F ไม่ได้ จะเกิดอะไรขึ้น <span class=\"muted\">(If a mutation prevents Rb from dissociating from E2F, what happens to the cell?)</span>",
      o: [
        "E2F activates S-phase genes prematurely, causing uncontrolled division",
        "E2F remains bound to Rb and cannot transcribe S-phase factors, so the cell cannot enter S phase",
        "The cell bypasses the G2/M checkpoint directly into cytokinesis",
        "p53 is immediately degraded by MDM2"
      ],
      a: 1,
      ex: "Active (hypophosphorylated) Rb sequesters E2F. If Rb cannot release E2F, E2F cannot transcribe Cyclin E and DNA-replication enzymes, arresting the cell in G1 before S phase (Cell Cycle slide p.24)." },

    { t: "c", id: "Y-C3", title: "Oncogenes vs Tumor Suppressors & Spindle Drugs (Taxol)", src: "Cell Cycle slides p.30–32",
      html: CVS.fig("y-onco", "Proto-oncogene gain-of-function drivers versus tumor suppressor brakes in cancer", "cyc", 31) },
    { t: "q", id: "Y5", src: "AC81", core: true, keep: true,
      q: "A cancer patient is found to have mutated tumor suppressor genes. Which of the following genes is a tumor suppressor gene?",
      o: ["Rb", "E2F", "Cyclin D", "Myc", "Cdk2"],
      a: 0,
      ex: "Rb (along with p53 and p21) is a tumor suppressor gene ('brake'). E2F, Cyclin D, Myc, and Cdk2 promote cell-cycle entry and act as proto-oncogenes ('gas pedals'; Cell Cycle slide p.31)." },
    { t: "q", id: "Y6", src: "AC81", core: true, keep: true,
      q: "Paclitaxel (Taxol) stabilizes microtubules and prevents their depolymerization. Which stage of mitosis is affected most?",
      o: ["Interphase", "Prophase", "Metaphase", "Telophase", "Anaphase"],
      a: 4,
      ex: "Sister chromatid separation in anaphase requires shortening (depolymerization) of kinetochore microtubules. Taxol locks microtubules in their polymerized state, blocking progression into/through anaphase (Cell Cycle slide p.15 & Cytoskeleton p.12)." },

    { t: "c", id: "Y-C4", title: "Mitosis vs Meiosis & Chromosomal Nondisjunction", src: "Cell Cycle slides p.33–36",
      html: CVS.fig("y-meiosis", "Comparison of somatic equational division and reductional germ-cell divisions", "cyc", 33) },
    { t: "q", id: "Y7", src: "AC78 · AC81", core: true, keep: true,
      q: "Which of the following is a similarity between mitosis and meiosis?",
      o: [
        "Number of daughter cells produced",
        "Genetic identity of daughter cells",
        "Number of checkpoints",
        "Occurrence of crossing over",
        "Ploidy of final daughter cells"
      ],
      a: 2,
      ex: "Both mitosis and meiosis use the same 3 core cell-cycle checkpoints (G1/S, G2/M, and Metaphase/Anaphase spindle checkpoint), whereas daughter cell count (2 vs 4), crossing over, genetic identity, and final ploidy (2n vs n) all differ (Cell Cycle slides p.20, 33). AC78 asked the same and keyed “number of DNA replications” (one S phase before both; Cell Cycle slide p.33), with homologous separation, parental cell type, daughter chromosome number and number of daughter cells as distractors." },
    { t: "q", id: "Y8", src: "AC82 draft", core: true, keep: true,
      q: "Nondisjunction of chromosome 21 occurs during Meiosis I. What are the chromosome-21 contents of the 4 resulting gametes?",
      o: [
        "All 4 gametes have 1 copy of chromosome 21",
        "2 gametes have 1 copy, 1 has 2 copies, 1 has 0 copies",
        "2 gametes have no chromosome 21 (0 copies) and 2 gametes have 2 copies of chromosome 21",
        "All 4 gametes have 2 copies of chromosome 21"
      ],
      a: 2,
      flag: "Recall note: AC82 draft wrote '2 gametes have triploid of 21th chromosome', meaning disomic gametes (n+1, two copies of chr 21) which form trisomy 21 upon fertilization. Meiosis I nondisjunction yields 100% abnormal gametes (two n+1 and two n−1); Meiosis II nondisjunction yields 2 normal (n), 1 (n+1), and 1 (n−1).",
      ex: "When homologous chromosome 21 fails to separate in Meiosis I, one secondary gametocyte gets both homologs and the other gets none; after Meiosis II, 2 gametes have 2 copies of chr 21 (n+1) and 2 gametes have 0 copies (n−1)." },

    { t: "c", id: "Y-C5", title: "Cell Death: Apoptosis (DISC vs Apoptosome) & Necrosis", src: "Organelles p.20 & AC81 Ch XV (struck out in MDCU82 PS82 TOC)",
      html: "" },
    { t: "q", id: "Y9", src: "AC76 · AC81", core: true, keep: true,
      q: "Which of the following is a component of the Death-Inducing Signaling Complex (DISC)?",
      o: ["Apaf-1", "Procaspase-9", "Cytochrome c", "Fas", "Bcl-2"],
      a: 3,
      flag: "Curriculum note: Cell Death was struck out in the MDCU82 PS82 key TOC and has no standalone PDF in the folder, but is kept here for AC81 completeness. DISC = Fas (CD95 death receptor) + FADD adaptor + procaspase-8.",
      ex: "Extrinsic apoptosis forms DISC at the plasma membrane from the death receptor Fas (activated by FasL), adaptor FADD, and procaspase-8. Apaf-1, cytochrome c, and procaspase-9 form the intrinsic apoptosome. AC76 asked the same with BID, BAX, FasL and procaspase-9 as distractors." },
    { t: "q", id: "Y10", src: "AC81", core: false, keep: true,
      q: "A patient suffers an acetaminophen overdose. Liver biopsy shows swollen hepatocytes, ruptured plasma membranes, and marked surrounding inflammation. Which type of cell death is this?",
      o: ["Necrosis", "Apoptosis", "Autophagy", "Senescence", "Anoikis"],
      a: 0,
      ex: "Acute toxic injury causing cellular swelling, plasma membrane rupture, leakage of intracellular contents, and an inflammatory response is classic necrosis — in contrast to apoptosis (cell shrinkage, intact membrane, apoptotic bodies, no inflammation)." }
  ]
});
