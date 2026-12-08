/* Section G: Gene Expression I & II — Chromatin, DNA Replication & DNA Repair (ge1 36 pp. + ge2 30 pp.) */
CVS.add({
  id: "G",
  short: "DNA & Repair",
  title: "Chromatin, DNA Replication & DNA Repair",
  kind: "Lecture",
  blurb: "Genome organization, nucleosomes, euchromatin vs heterochromatin, replisome & exonuclease proofreading, telomerase, DNA damage types, BER/NER/MMR, and HR vs NHEJ.",
  items: [
    { t: "c", id: "G-C1", title: "Human Genome, Nucleosomes & Chromatin States", src: "Gene Expression I slides p.1–36",
      html: "" },
    { t: "q", id: "G1", src: "AC81", core: true, keep: true,
      q: "How many chromosomes are present in the somatic cells of an individual with Down syndrome?",
      o: ["23", "44", "45", "46", "47"],
      a: 4,
      ex: "Normal human somatic cells are diploid (2n = 46: 22 pairs of autosomes + 1 pair of sex chromosomes). Down syndrome (trisomy 21) has an extra copy of chromosome 21, giving 47 chromosomes (GE I slide p.11)." },
    { t: "q", id: "G2", src: "AC82 draft", core: true, keep: true,
      q: "dense chromosome แล้ว hard for transcription factor to attach / สาย DNA ขดตัวแน่นพร้อมเข้า cell cycle <span class=\"muted\">(Tightly condensed chromatin that blocks transcription factor binding is called what?)</span>",
      o: ["Heterochromatin", "Euchromatin", "Nucleosome core particle", "CpG island"],
      a: 0,
      flag: "AC82 draft recalled 'dense chromosome → hard for transcription factor to attach → Heterochromatin'; distractors B–D added from GE I slides p.22–28.",
      ex: "Heterochromatin is densely compacted and transcriptionally inactive (inaccessible to transcription factors and RNA polymerase), whereas euchromatin is loosely packed and transcriptionally active (GE I slide p.27)." },

    { t: "c", id: "G-C2", title: "DNA Replication Machinery & Exonuclease Activities", src: "Gene Expression II slides p.1–15",
      html: CVS.fig("g-replisome", "Semi-discontinuous synthesis on leading and lagging strands at the replication fork", "ge2", 6) +
            CVS.fig("g-exo", "Incorrect nucleotide removal on the newly synthesized strand before extension resumes", "ge2", 13) },
    { t: "q", id: "G3", src: "AC79 · AC81", core: true, keep: true,
      q: "A mutation in DNA polymerase eliminates its 3'→5' exonuclease activity. What is the most likely consequence?",
      o: [
        "Inability to initiate DNA synthesis",
        "Failure to synthesize the lagging strand",
        "Inability to unwind the DNA helix",
        "Increased mutation rate due to loss of proofreading ability",
        "Failure to remove RNA primers during replication"
      ],
      a: 3,
      ex: "3'→5' exonuclease activity mediates proofreading (excising misincorporated nucleotides in the reverse direction), so losing it markedly raises the mutation rate. Removing RNA primers (E) uses 5'→3' exonuclease activity (GE II slide p.13). AC79 asked what is crucial for the high fidelity of DNA replication: the 3′ exonuclease of DNA polymerase." },
    { t: "q", id: "G4", src: "AC82 draft", core: true, keep: true,
      q: "กินยาแล้ว DNA replication เกิดได้แต่ตอนสุดท้ายเป็น DNA fragment ยาทำปฏิกิริยากับเอนไซม์ไหน <span class=\"muted\">(After taking a drug, DNA synthesis proceeds but ends up as unjoined DNA fragments — which enzyme does the drug inhibit?)</span>",
      o: ["DNA ligase", "DNA helicase", "DNA primase", "Topoisomerase II", "Telomerase"],
      a: 0,
      flag: "AC82 draft recalled the stem and answer (DNA ligase); distractors B–E were added from GE II slides p.5–18.",
      ex: "Okazaki fragments on the lagging strand remain separated by sugar-phosphate nicks until DNA ligase catalyzes the final phosphodiester bond to seal them into a continuous strand (GE II slide p.6)." },

    { t: "c", id: "G-C3", title: "End-Replication Problem & Telomerase", src: "Gene Expression II slides p.16–19",
      html: CVS.fig("g-telomere", "Ribonucleoprotein reverse transcriptase extending the 3' overhang at chromosome ends", "ge2", 18) },
    { t: "q", id: "G5", src: "AC77 · AC78 · AC81", core: true, keep: true,
      q: "Fibroblasts cultured in vitro divide normally at first, but after repeated divisions they enter permanent cell cycle arrest (replicative senescence). What is the most likely mechanism?",
      o: [
        "Inactive telomerase leads to telomere attrition",
        "Overactive DNA helicase breaks chromosome arms",
        "Hyperactive DNA ligase fuses sister chromatids",
        "Constitutive mismatch repair degrades coding exons",
        "Excessive topoisomerase I relaxes centromeres"
      ],
      a: 0,
      flag: "Recall note: AC81 only recalled the correct option (A); distractors B–E were added from GE II slides p.16–19.",
      ex: "Most somatic cells (like fibroblasts) have little or no telomerase activity, so removal of the terminal RNA primer on the lagging strand shortens chromosome ends each cycle until critical telomere attrition triggers senescence (GE II slides p.17–19). AC77 asked which factor induces cell senescence (telomere shortening; distractors Rb activation, p16 activation, pro-apoptotic proteins, growth-factor receptors); in the AC78 version the key highlights Rb activation, p16 activation and telomere shortening together." },

    { t: "c", id: "G-C4", title: "DNA Damage & Single-Strand Repair (BER, NER, MMR)", src: "Gene Expression II slides p.20–25",
      html: CVS.fig("g-damage", "Major endogenous and exogenous DNA lesions matched with their repair pathways", "ge2", 20) +
            CVS.fig("g-ber", "Single-base excision pathway using glycosylase and AP endonuclease", "ge2", 22) +
            CVS.fig("g-ner", "Bulky distortion removal cutting a short oligonucleotide tract", "ge2", 23) },
    { t: "q", id: "G6", src: "AC81", core: true, keep: true,
      q: "A 45-year-old man is diagnosed with a genetic disorder. Sanger sequencing of his DNA revealed that the 220th base in a specific gene was altered from G to A. What is the most likely mechanism responsible for this change?",
      o: [
        "Oxidative stress",
        "UV radiation",
        "Ionizing radiation",
        "Deamination from deaminating agents",
        "Depurination"
      ],
      a: 3,
      ex: "Deamination converts C→U (pairing with A in the next round → C:G to T:A transition, read as G→A on the opposite strand). Oxidative stress causes 8-oxoG, UV causes pyrimidine dimers, ionizing radiation causes SSB/DSB, and depurination removes a purine leaving an AP site (GE II slide p.20)." },
    { t: "q", id: "G7", src: "AC82 draft", core: false, keep: true,
      q: "ให้กราฟ/รูปที่ base หาย ถามว่าเป็นกลไกอะไร <span class=\"muted\">(A diagram shows a nitrogenous base cleaved off the sugar-phosphate backbone, leaving an abasic AP site — which lesion is this?)</span>",
      o: [
        "Depurination / depyrimidination",
        "Deamination",
        "Pyrimidine dimer",
        "Ethidium bromide intercalation"
      ],
      a: 0,
      ex: "Spontaneous hydrolysis of the N-glycosidic bond removes a purine (depurination) or pyrimidine (depyrimidination), leaving an abasic (AP) site repaired by Base Excision Repair (GE II slides p.20–22)." },

    { t: "c", id: "G-C5", title: "Double-Strand Break Repair: HR vs NHEJ", src: "Gene Expression II slides p.26–30",
      html: CVS.fig("g-dsb", "Error-free sister-chromatid pathway versus rapid direct end-joining", "ge2", 26) },
    { t: "q", id: "G8", src: "AC81", core: true, keep: true,
      q: "What is the purpose of homologous recombination in meiosis?",
      o: [
        "To increase genetic diversity by exchanging DNA between homologous chromosomes",
        "To prevent chromosomal mutations by repairing double-strand breaks",
        "To align sister chromatids during mitosis",
        "To eliminate damaged alleles from the gene pool",
        "To ensure identical genetic material in daughter cells"
      ],
      a: 0,
      ex: "During meiosis I (prophase I), homologous recombination (crossing over) exchanges segments between homologous chromosomes to generate genetic diversity in gametes (GE II slide p.29)." },
    { t: "q", id: "G9", src: "AC82 draft", core: true, keep: true,
      q: "Facing ionizing radiation causes DNA damage. The damaged DNA is later repaired during S phase and G2 phase. Which repair pathway is responsible?",
      o: [
        "Homologous recombination (HR)",
        "Non-homologous end joining (NHEJ)",
        "Base excision repair (BER)",
        "Nucleotide excision repair (NER)",
        "Mismatch repair (MMR)"
      ],
      a: 0,
      ex: "Ionizing radiation produces double-strand breaks (DSBs). During S and G2 phases, an intact sister chromatid is available as a template, so error-free Homologous Recombination (HR; involving BRCA1/2) repairs the break; NHEJ dominates in G1 (GE II slides p.26–28)." }
  ]
});
