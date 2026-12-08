/* Section R: Gene Expression III & IV — Transcription, RNA Processing, Translation & Case 3.2 (ge3 21 pp. + ge4 20 pp. + case3 p.3–4) */
CVS.add({
  id: "R",
  short: "RNA & Protein",
  title: "Transcription, Processing, Translation & Case 3.2",
  kind: "Lecture + Case",
  blurb: "Cis/trans transcriptional elements, prokaryotic vs eukaryotic RNA polymerases, 5' cap/poly-A/splicing (HbE thalassemia), Kozak vs Shine-Dalgarno, elongation/peptidyl transferase, proteasome, and Case 3.2 α-thalassemia gap-PCR.",
  items: [
    { t: "c", id: "R-C1", title: "Transcription: Cis/Trans Elements & Prokaryote vs Eukaryote", src: "Gene Expression III slides p.1–12",
      html: "" },
    { t: "q", id: "R1", src: "AC81", core: true, keep: true,
      q: "Which of the following is present in transcription of eukaryotes and absent in prokaryotes?",
      o: [
        "Polycistronic mRNA",
        "Sigma factor subunit for promoter recognition",
        "Post-transcriptional processing of mRNA by RNA polymerase",
        "Coupling of transcription and translation",
        "Direct binding of RNA polymerase to promoter"
      ],
      a: 2,
      ex: "Eukaryotic RNA polymerase II carries a C-terminal domain (CTD) tail that coordinates co-/post-transcriptional mRNA processing (5' capping, splicing, polyadenylation), which is absent in prokaryotes. Choices A, B, D, and E are prokaryotic features (GE III slides p.8–13)." },

    { t: "c", id: "R-C2", title: "Post-Transcriptional mRNA Processing & Thalassemia Splicing", src: "Gene Expression III slides p.13–21",
      html: CVS.fig("r-mrnaproc", "Three covalent modifications converting eukaryotic pre-mRNA into mature cytoplasmic transcript", "ge3", 13) +
            CVS.fig("r-thal", "HbE codon 26 GAG→AAG substitution activating a cryptic splice site inside exon 1", "ge3", 18) },
    { t: "q", id: "R2", src: "AC81", core: true, keep: true,
      q: "A mutation occurs in the AAUAAA sequence of a pre-mRNA molecule. What is the most likely consequence?",
      o: [
        "Inability to undergo mRNA polyadenylation",
        "Failure to splice introns from pre-mRNA",
        "Disruption of 5' capping",
        "Accumulation of unedited RNA in the nucleus",
        "Increased degradation of RNA polymerase"
      ],
      a: 0,
      ex: "AAUAAA is the conserved 3' polyadenylation signal sequence recognized by cleavage and polyadenylation specificity factor (CPSF) to cleave the transcript and recruit poly(A) polymerase (GE III slide p.15)." },
    { t: "q", id: "R3", src: "AC78 · AC82 draft", core: false, keep: true,
      q: "Defects of 5' Capping lead to which consequence?",
      o: [
        "Impaired initiation of translation (and reduced mRNA stability)",
        "Failure to unwind DNA during replication",
        "Loss of aminoacyl-tRNA charging",
        "Inhibition of rRNA transcription by RNA polymerase I"
      ],
      a: 0,
      flag: "Recall note: AC82 draft typed 'Infected of initiation of translation' (likely recall typo for 'Impaired / Defective initiation of translation'). The 5' 7-methylguanosine cap protects mRNA from 5'→3' exonucleases and recruits the 40S ribosome via eIF4E.",
      ex: "The 5' 7-methylguanosine (m⁷G) cap is essential for nuclear export, protection against 5' exonuclease degradation, and recruitment of the translation initiation complex (eIF4E / 40S subunit; GE III slide p.14 & GE IV slide p.9). AC78 asked the role of the 5′ 7-methylguanosine cap: protecting the RNA against degradation by cellular exonucleases." },
    { t: "q", id: "R4", src: "AC82 draft", core: true, keep: true,
      q: "mutation at codon 19 / upstream of splice site ... เหมือนที่จารย์สอน thalassemia <span class=\"muted\">(A point mutation inside Exon 1 activates an abnormal cryptic splice site, as in the HbE thalassemia slide — what happens to the spliced mRNA?)</span>",
      o: [
        "Exon 1 becomes shorter",
        "Exon 1 becomes longer",
        "Intron 1 is completely retained in every transcript",
        "Poly-A tail cannot be added"
      ],
      a: 0,
      flag: "Recall note (SLIDE VS DRAFT TERMINOLOGY): GE III slide p.18 shows the HbE mutation (codon 26 GAG→AAG) creating an abnormal cryptic 5' splice DONOR site inside Exon 1 → downstream portion of Exon 1 is spliced out → Exon 1 becomes SHORTER. The student draft misremembered 'donor' as 'acceptor' (note: a cryptic 3' acceptor upstream in an intron would lengthen Exon 2 instead).",
      ex: "In HbE β-thalassemia (GE III slide p.18), a point mutation inside Exon 1 activates a cryptic 5' donor splice site upstream of the normal exon–intron boundary, truncating Exon 1 (shorter Exon 1) and causing a frameshift / reduced β-globin mRNA." },

    { t: "c", id: "R-C3", title: "Translation: Ribosome, tRNA Wobble & Initiation", src: "Gene Expression IV slides p.1–9",
      html: CVS.fig("r-init", "Scanning from the 5' cap to recognize the start AUG in eukaryotic translation", "ge4", 9) },
    { t: "q", id: "R5", src: "AC81", core: true, keep: true,
      q: "A defect in the Kozak sequence of an mRNA molecule would most likely result in which of the following?",
      o: [
        "Failure to recruit the small ribosomal subunit",
        "Incorrect recognition of the start codon",
        "Impaired binding of initiation factors",
        "Premature termination of translation",
        "Inability to form peptide bonds"
      ],
      a: 1,
      flag: "Note: AC81 listed this item under Ch X (GE III), though Kozak sequence is taught in GE IV slide p.9.",
      ex: "In eukaryotes, the 5' cap recruits the 40S small ribosomal subunit, which then scans downstream until it recognizes the AUG start codon embedded in the Kozak consensus sequence (5'-GCCACCAUGG-3'); a defective Kozak sequence causes leaky scanning / incorrect start-codon recognition (GE IV slide p.9)." },
    { t: "q", id: "R6", src: "AC79 · AC82 draft", core: false, keep: true,
      q: "aminoacyl-tRNA synthetase เติม amino acid ผิดตัวบน tRNA ในขั้นตอน translation จะเกิดอะไรขึ้น <span class=\"muted\">(If an aminoacyl-tRNA synthetase charges a tRNA with the wrong amino acid, what happens during translation?)</span>",
      o: [
        "Translation proceeds and inserts the wrong amino acid according to the tRNA anticodon",
        "The ribosome immediately rejects the mischarged tRNA at the A site",
        "Peptidyl transferase hydrolyzes the ester bond and releases the free amino acid",
        "Translation stalls permanently at the Shine-Dalgarno sequence"
      ],
      a: 0,
      flag: "AC82 draft recalled 'amino acyl transfer เติม amino ผิดตัวบน tRNA → แปลต่อใส่ผิดตัว'; distractors B–D added from GE IV slides p.4–10.",
      ex: "Accuracy of amino-acid selection depends on aminoacyl-tRNA synthetase (charging). Once charged, the ribosome only verifies base pairing between the mRNA codon and the tRNA anticodon — so a mischarged tRNA is incorporated normally, inserting the wrong amino acid. An undated AC75–79 item charged tRNA^Cys with alanine (it still binds the cysteine codon), and AC79 used an E. coli tRNA carrying isoleucine instead of leucine (the protein sequence changes)." },
    { t: "q", id: "R7", src: "AC79 · AC82 draft", core: false, keep: true,
      q: "ข้อใดพบทั้งใน prokaryotes และ eukaryotes <span class=\"muted\">(Which translation feature occurs in BOTH prokaryotes and eukaryotes?)</span>",
      o: [
        "Translocation of peptidyl-tRNA from the A site to the P site",
        "Initiation with N-formylmethionine (fMet)",
        "Recognition of the Shine-Dalgarno sequence",
        "Scanning from a 5' 7-methylguanosine cap",
        "Nuclear export of mature mRNA before translation"
      ],
      a: 0,
      ex: "Both prokaryotic (70S) and eukaryotic (80S) ribosomes translocate peptidyl-tRNA from the A site to the P site along mRNA (5'→3') during elongation. fMet and Shine-Dalgarno are prokaryotic; 5' cap scanning and nuclear export are eukaryotic (GE IV slides p.8–11). AC79 asked what is essential for protein synthesis in all cells: translocation of peptidyl-tRNA from the A site to the P site." },

    { t: "c", id: "R-C4", title: "Elongation, Termination, Folding & Proteasome", src: "Gene Expression IV slides p.10–20",
      html: CVS.fig("r-elong", "Sequential codon decoding, peptide bond formation, and 3-nucleotide ribosomal shift", "ge4", 10) },
    { t: "q", id: "R8", src: "AC81", core: true, keep: true,
      q: "A drug inhibits the transfer of the polypeptide chain from the P site to the A site during translation. What is the most likely mechanism of this drug?",
      o: [
        "Inhibits peptidyl-tRNA transferase on the large ribosomal subunit",
        "Blocks binding of tRNA to the A site",
        "Prevents translocation of the ribosome along mRNA",
        "Disrupts interaction between mRNA and the small ribosomal subunit",
        "Inhibits recognition of the stop codon"
      ],
      a: 0,
      ex: "Peptidyl transferase (ribozyme activity of 23S/28S rRNA in the large ribosomal subunit) catalyzes peptide bond formation by transferring the growing polypeptide chain from the P-site tRNA onto the amino acid on the A-site tRNA (GE IV slide p.10)." },
    { t: "q", id: "R9", src: "AC81", core: true, keep: true,
      q: "A patient with multiple myeloma is treated with proteasome inhibitors. What is the primary cellular consequence of this treatment?",
      o: [
        "Accumulation of polyubiquitinated proteins",
        "Increased translation of mRNA",
        "Inhibition of chaperone-mediated folding",
        "Decreased transcription of ribosomal RNA",
        "Degradation of normal proteins in lysosomes"
      ],
      a: 0,
      flag: "Note: PS82 key explanation had a minor typo writing 'Ubiquinone' instead of 'Ubiquitin'; answer A ('polyubiquitinated proteins') is exact.",
      ex: "Damaged or short-lived proteins are tagged with a polyubiquitin chain for degradation by the 26S proteasome. Blocking the proteasome causes toxic accumulation of polyubiquitinated proteins, triggering apoptosis in myeloma cells (GE IV slide p.19)." },

    { t: "c", id: "R-C5", title: "Case 3.2: α-Thalassemia Multiplex Gap-PCR", src: "Case Discussion 3 p.3–4",
      html: CVS.fig("r-case3gel", "Agarose gel electrophoresis of husband's multiplex gap-PCR with 2.5 min extension", "case3", 3) },
    { t: "open", id: "R10", src: "Case 3.2 Q1–Q4", core: true,
      q: "(Case 3.2) A couple undergoes prenatal thalassemia screening (wife: HbE trait + α-thal 1 trait; husband: α-thalassemia carrier). (1) Contrast thalassemia vs hemoglobinopathy (like HbE) and give chromosome/copy numbers of α- vs β-globin genes. (2) With a 2.5-min PCR extension (max ~2.5 kb), calculate the amplified fragments for normal (αα), −α³·⁷, and −α⁴·², and identify Lanes 1–4 (which lane is the husband, homozygous −α³·⁷/−α³·⁷?).",
      ans: "(1) Thalassemia = quantitative defect (decreased rate of globin synthesis); hemoglobinopathy (e.g., HbE β26 Glu→Lys) = qualitative structural change in globin. α-globin = 4 copies on chr 16 (αα/αα); β-globin = 2 copies on chr 11 (β/β). (2) Normal allele: 2F–3R gives 1,800 bp (longer amplicons 5.7–7.5 kb fail to amplify in 2.5 min). −α³·⁷ deletion removes 3.7 kb between 2F–2R → 5722 − 3700 ≈ 2,022 bp (~2,000 bp band). −α⁴·² deletion removes 4.2 kb between 1F–1R → 5828 − 4200 ≈ 1,628 bp (~1,700 bp band). Gel interpretation: Lane 1 (~2000 + 1700 bp) = compound het −α³·⁷/−α⁴·²; Lane 2 (~2000 + 1800 bp) = het −α³·⁷/αα; Lane 3 (1800 bp only) = normal αα/αα; Lane 4 (~2000 bp only) = homozygous −α³·⁷/−α³·⁷ (the husband!)." }
  ]
});
