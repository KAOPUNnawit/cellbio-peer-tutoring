/* Section M: Macromolecules of Life (170869 Macromolecules of life lecture-Aug26.pdf, 61 pp.) */
CVS.add({
  id: "M",
  short: "Macromol",
  title: "Macromolecules of Life",
  kind: "Lecture",
  blurb: "Prokaryote vs eukaryote organization, covalent vs non-covalent bonds, protein folding, carbohydrates & glycosidic bonds, nucleic acids, lipids, and supramolecular assembly.",
  items: [
    { t: "c", id: "M-C1", title: "Prokaryotic vs Eukaryotic Cells & Central Dogma", src: "Macro slides p.9–14",
      html: CVS.fig("m-prokeuk", "Genetic information flow in bacteria versus nucleated cells", "macro", 12) },
    { t: "q", id: "M1", src: "AC78 · AC81", core: true, keep: true,
      q: "Which of the following is NOT found in prokaryote?",
      o: [
        "Circular DNA",
        "Polyribosome",
        "Coupling of transcription and translation",
        "Polycistronic mRNA",
        "Histone proteins"
      ],
      a: 4,
      ex: "Prokaryotes have circular naked DNA, polyribosomes, coupled transcription–translation, and polycistronic mRNA, but lack true histone-packaged chromatin and membrane-bound nuclei (Macro slides p.10–14)." },
    { t: "q", id: "M2", src: "AC79 · AC82 draft", core: true, keep: true,
      q: "prokaryote มี eukaryote ไม่มี <span class=\"muted\">(Which feature is present in prokaryotes but absent in eukaryotes?)</span>",
      o: [
        "Coupling of transcription and translation",
        "5' cap on mRNA",
        "Histone-bound nuclear chromatin",
        "Intron splicing by spliceosomes"
      ],
      a: 0,
      flag: "AC82 draft recalled choices 1–2 ('coupling transcription translation', '5' cap'); distractors C–D were added from Macro slides p.11–14.",
      ex: "Because prokaryotes lack a nuclear envelope, ribosomes translate mRNA simultaneously as RNA polymerase transcribes it (coupled transcription–translation). 5' capping, splicing, and histones belong to eukaryotes. AC79 asked the reverse (which structure isn’t found in eukaryotic cells?), keyed coupling of transcription and translation, with monocistronic mRNA, circular DNA, polysome and 70S ribosome as distractors." },
    { t: "q", id: "M3", src: "AC76 · AC77 · AC82 draft", core: false, keep: true,
      q: "Which process occurs in both eukaryote and prokaryote?",
      o: [
        "Polycistronic DNA",
        "Polyribosome",
        "Coupling of transcription and translation",
        "Glycosylation",
        "RNA Splicing"
      ],
      a: 1,
      ex: "Polyribosomes (polysomes — strings of multiple ribosomes translating one mRNA simultaneously) occur in BOTH prokaryotes and eukaryotes (Macro slide p.13). Coupling is prokaryotic; RNA splicing and extensive ER/Golgi glycosylation are eukaryotic. AC76 and AC77 asked the same with coupling of transcription and translation, 7-methylguanosine capping, RNA maturation and glycosylation as distractors." },

    { t: "c", id: "M-C2", title: "Chemical Bonds & Protein Folding", src: "Macro slides p.25–36",
      html: CVS.fig("m-bonds", "Strong covalent linkages versus weak non-covalent macromolecular interactions", "macro", 26) +
            CVS.fig("m-secstr", "Polypeptide backbone folding motifs stabilized without side chains", "macro", 35) },
    { t: "q", id: "M4", src: "AC81 · AC82 draft", core: true, keep: true,
      q: "What interaction is present in β-pleated sheets? <span class=\"muted\">(AC82 draft: Which force is associated with formation of α-helix and β-pleated motifs?)</span>",
      o: [
        "Ionic bond",
        "Covalent bond",
        "Disulfide bond",
        "Hydrogen bond",
        "Dipole-dipole interaction"
      ],
      a: 3,
      ex: "Secondary structures (α-helices and β-pleated sheets) are stabilized by hydrogen bonds between backbone N–H and C=O groups without involving amino acid side chains (Macro slide p.35)." },
    { t: "q", id: "M5", src: "AC82 draft", core: false, keep: true,
      q: "ใน active site of enz เกิด mutate จาก glutamate เป็น alanine ทำให้ amino acid เปลี่ยน แรงอะไรที่เปลี่ยน แล้วจับกับ substance ไม่ได้ <span class=\"muted\">(An enzyme active-site mutation changes glutamate to alanine, abolishing substrate binding; which interaction is lost?)</span>",
      o: [
        "Sulfide bond",
        "Ionic bond",
        "Covalent bond",
        "Hydrogen bond"
      ],
      a: 1,
      ex: "Glutamate has a negatively charged carboxylate side chain (−COO⁻) that forms electrostatic/ionic bonds with positively charged groups on a substrate; mutating it to nonpolar, uncharged alanine eliminates the ionic bond." },

    { t: "c", id: "M-C3", title: "Carbohydrates, Glycosidic Bonds & Nucleic Acids", src: "Macro slides p.40–48",
      html: "" },
    { t: "q", id: "M6", src: "AC81", core: true, keep: true,
      q: "Which of the following substances has glycosidic bonds?",
      o: ["Heparin", "Estrogen", "Collagen", "mRNA", "Glycerol"],
      a: 0,
      ex: "Heparin is a sulfated glycosaminoglycan (carbohydrate polymer of repeating disaccharides) whose sugar units are joined by O-glycosidic bonds. Estrogen (steroid), collagen (peptide bonds), mRNA (phosphodiester backbone), and glycerol (trihydric alcohol) are not carbohydrate polymers." },

    { t: "c", id: "M-C4", title: "Lipids, Protein Functions & Supramolecular Assembly", src: "Macro slides p.37–38, 49–60",
      html: CVS.fig("m-myelin", "Lipid-rich axonal wrapping enabling rapid saltatory nerve conduction", "macro", 53) },
    { t: "q", id: "M7", src: "AC75 · AC81 · AC82 draft", core: true, keep: true,
      q: "Which of the following is NOT the basic function of proteins?",
      o: [
        "Electrical and mechanical insulator",
        "Cell signal receptors",
        "Reaction catalysts",
        "Transport intracellular vesicles",
        "Reserve energy for liver to maintain blood glucose levels"
      ],
      a: 0,
      ex: "Electrical insulation (myelin sheath lipids) and mechanical/thermal insulation (adipose triacylglycerols) are signature functions of LIPIDS, not proteins (Macro slides p.37, 52–53). During fasting after glycogen runs out, muscle proteins do provide amino acids for hepatic gluconeogenesis to maintain blood glucose. AC75 asked the same idea and keyed “primary source of energy”, with cell movement, regulation of metabolism, catalysis and defence against bacteria as true protein functions." },
    { t: "tf", id: "M8", src: "Macro slides p.58–60", core: false,
      q: "Supramolecular complexes such as ribosomes, chromatin, membranes, and cytoskeletal filaments self-assemble primarily via non-covalent interactions.",
      a: true,
      ex: "True. While individual monomers join by covalent bonds (peptide, glycosidic, ester, phosphodiester), large supramolecular assemblies hold their subunits together through non-covalent bonds." }
  ]
});
