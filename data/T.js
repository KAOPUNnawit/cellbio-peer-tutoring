/* Section T: Molecular Technology I & II (mt1 46 pp. + mt2 40 pp.) */
CVS.add({
  id: "T",
  short: "Mol Tech",
  title: "Molecular Technology I & II",
  kind: "Lecture",
  blurb: "PCR variants (RT-qPCR, PCR-RFLP, multiplex), blots & microarrays, Sanger (ddNTP) vs NGS (PacBio/Illumina/Nanopore), protein chromatography & SDS-PAGE, ELISA, recombinant DNA cloning, CRISPR/Cas9, and Casgevy gene therapy.",
  items: [
    { t: "c", id: "T-C1", title: "PCR Variants: RT-PCR, Multiplex, PCR-RFLP & Real-Time qPCR", src: "Molecular Technology I slides p.1–19",
      html: CVS.fig("t-pcr", "Three thermal cycling steps exponentially amplifying a target DNA segment", "mt1", 8) +
            CVS.fig("t-rflp", "Amplification followed by restriction digestion to separate normal and variant alleles", "mt1", 15) +
            CVS.fig("t-qpcr", "Fluorescent amplification curve quantifying transcript abundance cycle by cycle", "mt1", 16) },
    { t: "q", id: "T1", src: "AC81", core: true, keep: true,
      q: "A researcher wants to determine the expression pattern of 3 target genes in liver cells with optimal efficiency and cost-effectiveness. Which technique is most appropriate?",
      o: [
        "DNA microarray",
        "Real-time RT-PCR",
        "Western blot",
        "ELISA",
        "Southern blot"
      ],
      a: 1,
      ex: "Real-time RT-PCR (RT-qPCR) converts mRNA to cDNA and quantitatively measures expression of a small panel of specific genes (such as 3 targets) quickly and cheaply. Microarrays are reserved for profiling thousands of genes at once; Western/ELISA measure proteins (MT I slides p.16–24)." },
    { t: "q", id: "T2", src: "AC81 · AC82 draft", core: true, keep: true,
      q: "Which technique is best suited to distinguish a mutant allele from a normal allele in an inherited disease by detecting gain or loss of a restriction site?",
      o: [
        "Northern blot",
        "Western blot",
        "PCR-RFLP",
        "ELISA",
        "SDS-PAGE"
      ],
      a: 2,
      ex: "PCR-RFLP amplifies the region surrounding a known mutation and digests it with a restriction enzyme; if the mutation creates or abolishes a recognition site, normal and mutant alleles yield distinct band patterns on electrophoresis (MT I slide p.15)." },

    { t: "c", id: "T-C2", title: "Hybridization (Blots, Microarray) & Sequencing (Sanger vs NGS)", src: "Molecular Technology I slides p.20–29",
      html: CVS.fig("t-array", "Competitive two-color cDNA hybridization comparing tumor and reference expression", "mt1", 24) +
            CVS.fig("t-sanger", "Dideoxynucleotide chain-termination sequencing separated by capillary electrophoresis", "mt1", 25) +
            CVS.fig("t-ngs", "Comparison of short-read and long-read next-generation platforms by length and accuracy", "mt1", 28) },
    { t: "q", id: "T3", src: "AC77 · AC78 · AC82 draft", core: true, keep: true,
      q: "DNA microarray: Cy5 (red) = adenocarcinoma (tumor), Cy3 (green) = normal tissue. A gene spot appears bright RED. What does this indicate?",
      o: [
        "The gene is expressed equally in tumor and normal cells",
        "The gene is deleted in adenocarcinoma",
        "Normal tissue expresses this gene more than adenocarcinoma",
        "Adenocarcinoma expresses this gene more than normal tissue",
        "Neither tissue expresses this gene"
      ],
      a: 3,
      ex: "In a two-color cDNA microarray (MT I slide p.24), red (Cy5) = upregulated in tumor, green (Cy3) = higher in normal, yellow = equal expression, black = no expression in either. AC77 and AC78 showed a Cy3 (normal, green) / Cy5 (tumour, red) image of 40 genes and asked which spots are tumour-suppressor genes (green) or which gene is expressed about equally (yellow)." },
    { t: "q", id: "T4", src: "AC82 draft", core: false, keep: true,
      q: "เทคนิค blot ใดใช้ตรวจ mRNA expression <span class=\"muted\">(Which blotting technique detects specific mRNA transcripts?)</span>",
      o: ["Northern blot", "Southern blot", "Western blot", "Southwestern blot"],
      a: 0,
      ex: "SNoW DRoP mnemonic: Southern = DNA, Northern = RNA (mRNA), Western = Protein (MT I slides p.21, 39)." },
    { t: "q", id: "T5", src: "AC76 · AC78 · AC79 · AC82 draft", core: true, keep: true,
      q: "Sanger sequencing ยับยั้งการต่อสายยังไง โมเลกุลที่ใช้ (ddNTP) มีลักษณะพิเศษยังไง <span class=\"muted\">(How does Sanger sequencing terminate DNA strand elongation — what special feature defines ddNTPs?)</span>",
      o: [
        "Lacks a 3'-OH group (so no phosphodiester bond can form with the next nucleotide)",
        "Lacks a 5'-triphosphate group",
        "Contains uracil instead of thymine",
        "Covalently crosslinks the two DNA strands"
      ],
      a: 0,
      ex: "Dideoxynucleoside triphosphates (ddNTPs) lack both the 2'-OH and 3'-OH groups on the ribose ring; once incorporated, DNA polymerase cannot form a 3'→5' phosphodiester bond with the next dNTP, terminating chain extension (MT I slide p.25). AC76 asked which component Sanger sequencing needs but standard PCR does not (ddNTPs), and AC78 and AC79 showed a dideoxynucleotide structure and asked which method uses it (Sanger sequencing)." },
    { t: "q", id: "T6", src: "AC81", core: true, keep: true,
      q: "Which next-generation sequencing (NGS) method is best for BOTH high accuracy and long read length?",
      o: [
        "PacBio",
        "Illumina",
        "Oxford Nanopore",
        "Sanger sequencing",
        "Microarray"
      ],
      a: 0,
      ex: "MT I slide p.28 specifically highlights PacBio (HiFi / SMRT) for combining long reads with ultra-high accuracy. Illumina provides high accuracy with short reads; Oxford Nanopore gives ultra-long reads with higher homopolymer error rates; Sanger is first-generation (not NGS)." },

    { t: "c", id: "T-C3", title: "Protein Separation (Chromatography, SDS-PAGE) & Immunodetection", src: "Molecular Technology I slides p.30–46",
      html: CVS.fig("t-chrom", "Column methods separating proteins by net charge, hydrodynamic size, or ligand specificity", "mt1", 31) +
            CVS.fig("t-sds", "Denaturing gel electrophoresis sorting polypeptides strictly by molecular weight", "mt1", 36) +
            CVS.fig("t-elisa", "High-throughput 96-well microplate immunoassay quantifying antigen or antibody", "mt1", 42) },
    { t: "q", id: "T7", src: "AC81", core: true, keep: true,
      q: "Which chromatographic method is best to separate HbA1c (glycated hemoglobin) from normal hemoglobin?",
      o: [
        "Size-exclusion chromatography",
        "Affinity chromatography",
        "Ion exchange chromatography",
        "Hydrophobic interaction chromatography",
        "Paper chromatography"
      ],
      a: 2,
      flag: "Note: PS82 key summary table and checkmarks confirm C (Ion exchange chromatography), although one sentence at the top of the key explanation had a typo writing 'ข้อ B.'.",
      ex: "Glycation of the N-terminal valine of the β-chain alters the net surface charge of HbA1c with negligible change in molecular weight, so Ion exchange chromatography separates HbA1c from normal HbA cleanly (MT I slide p.32)." },
    { t: "q", id: "T8", src: "AC82 draft", core: false, keep: true,
      q: "A researcher wants to purify a positively charged protein at pH 7.4 using negatively charged resin beads. Which method is this?",
      o: [
        "Anion exchange chromatography",
        "Size-exclusion chromatography",
        "Cation exchange chromatography",
        "Isoelectric focusing"
      ],
      a: 2,
      ex: "Ion exchangers are named after the charge of the COUNTER-ION (protein) they bind: negatively charged beads bind positively charged proteins (cations) → Cation exchange chromatography (MT I slide p.32)." },
    { t: "q", id: "T9", src: "AC76 · AC81", core: true, keep: true,
      q: "A diagnostic lab needs to detect and quantify HIV antigen/antibody across thousands of patient samples within a few hours. Which assay is most appropriate?",
      o: ["ELISA", "Western blot", "Southern blot", "SDS-PAGE", "2D gel electrophoresis"],
      a: 0,
      ex: "ELISA runs in 96-well (or 384-well) plates with enzymatic colorimetric/fluorescent readout, enabling fast, quantitative, high-throughput screening of thousands of samples (MT I slides p.42–44). Western blot is used for confirmation, not mass screening. AC76 asked the best method to detect antibodies against SARS-CoV-2: ELISA." },

    { t: "c", id: "T-C4", title: "Recombinant DNA Technology & Gene Cloning", src: "Molecular Technology II slides p.1–21",
      html: CVS.fig("t-vector", "Plasmid essentials: origin of replication, selectable antibiotic marker, and multiple cloning site", "mt2", 16) },
    { t: "q", id: "T10", src: "AC81 · AC82 draft", core: true, keep: true,
      q: "Which step is NOT involved in producing recombinant viral proteins in bacteria when starting from a viral DNA gene?",
      o: [
        "Cutting the vector and target DNA with restriction enzymes",
        "Joining target DNA and plasmid vector with DNA ligase",
        "Undergoing reverse transcription of mRNA to cDNA",
        "Transforming the recombinant plasmid into competent bacteria",
        "Selecting transformed colonies using an antibiotic resistance marker"
      ],
      a: 2,
      flag: "Recall note: Official PS82 key (AC81) and AC82 draft both choose C (no reverse transcription when cloning a DNA gene directly, MT II p.7–9). Note biologically that cloning an RNA virus or a eukaryotic intron-containing gene into bacteria DOES require RT to make intron-free cDNA.",
      ex: "Standard bacterial DNA cloning (MT II slides p.7–19) requires restriction digestion, ligation into a plasmid vector (ori + MCS + antibiotic marker), bacterial transformation, and antibiotic/blue-white selection; reverse transcription is only needed when starting from RNA/mRNA." },

    { t: "c", id: "T-C5", title: "CRISPR/Cas9 Genome Editing", src: "Molecular Technology II slides p.22–30",
      html: CVS.fig("t-crispr", "Guide RNA directing a bacterial endonuclease adjacent to a PAM motif to introduce a double-strand break", "mt2", 25) },
    { t: "q", id: "T11", src: "AC81 · AC82 draft", core: true, keep: true,
      q: "Which component of the CRISPR/Cas9 system specifically cleaves the target DNA?",
      o: ["gRNA", "Cas9", "PAM sequence", "DNA ligase", "Reverse transcriptase"],
      a: 1,
      ex: "Guide RNA (gRNA) recognizes the complementary 20-nt target sequence next to a PAM motif (5'-NGG-3' for SpCas9), while the Cas9 endonuclease acts as the molecular scissors cutting both DNA strands (MT II slide p.25)." },
    { t: "q", id: "T12", src: "AC81 · AC82 draft", core: true, keep: true,
      q: "What is the natural role of CRISPR/Cas9 in bacteria?",
      o: [
        "Cleaving mRNA of virus as an adaptive immune system in bacteria",
        "Digesting viral DNA as genetic scissors",
        "Synthesizing bacterial plasmid origins",
        "Promoting homologous recombination during binary fission",
        "Methylating bacterial CpG islands"
      ],
      a: 0,
      flag: "Recall note (IMPORTANT KEY CONFLICT): Official PS82 key chose A ('adaptive immune system in bacteria') over B. Biologically, Cas9 is a DNA endonuclease (not an RNase — Cas13 cleaves RNA), and MT II slides p.25–26 describe CRISPR/Cas9 as a bacterial adaptive immune system that cleaves invading viral DNA! AC82 draft separated '1. Adaptive immune' from '3. ตัด RNA', confirming that 'bacterial adaptive immune system' is the intended exam concept.",
      ex: "In bacteria, CRISPR/Cas functions as an adaptive immune system that stores fragments of invading bacteriophage DNA as spacers and uses gRNA-guided Cas9 to cleave matching viral DNA upon re-infection (MT II slides p.25–26)." },

    { t: "c", id: "T-C6", title: "Clinical Gene Therapy (Casgevy) & SHERLOCK Diagnostics", src: "Molecular Technology II slides p.31–40",
      html: CVS.fig("t-therapy", "Ex vivo editing of patient hematopoietic stem cells to reactivate fetal hemoglobin in sickle cell disease", "mt2", 32) },
    { t: "tf", id: "T13", src: "Molecular Technology II slides p.31–39", core: false,
      q: "Casgevy (the first FDA-approved CRISPR gene therapy for sickle cell disease) edits patient hematopoietic stem cells ex vivo to disrupt the erythroid enhancer of BCL11A (a fetal hemoglobin repressor), reactivating HbF; SHERLOCK uses Cas13 collateral RNA cleavage for rapid nucleic-acid diagnostics.",
      a: true,
      ex: "True. Ex vivo CRISPR editing removes patient HSCs, edits them to switch HbF back on (bypassing defective βˢ-globin), and re-infuses them after myeloablation (MT II slides p.32–36). SHERLOCK uses Cas13a collateral cleavage of a fluorescent RNA reporter (MT II slide p.39)." }
  ]
});
