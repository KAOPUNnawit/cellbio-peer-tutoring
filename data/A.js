/* Section A: Cell-Cell & Cell-Matrix Adhesion + Case 2 (210869 Adhesion 41 pp. + Case 2 2 pp.) */
CVS.add({
  id: "A",
  short: "Adhesion",
  title: "Cell Adhesion, ECM & Case 2 (EDS)",
  kind: "Lecture + Case",
  blurb: "Adherens, desmosomes (pemphigus), tight junctions (claudins), gap junctions, leukocyte extravasation (selectins & integrins), ECM (collagen, elastin, GAGs), and Case 2 (Ehlers-Danlos).",
  items: [
    { t: "c", id: "A-C1", title: "Anchoring Junctions: Adherens & Desmosomes", src: "Adhesion slides p.7–13",
      html: CVS.fig("a-anchor", "Four transmembrane anchoring junctions linking cytoskeletons across cells or to matrix", "adh", 8) +
            CVS.fig("a-pemphigus", "Autoimmune mucosal and skin bullae caused by loss of keratinocyte cohesion", "adh", 13) },
    { t: "q", id: "A1", src: "AC81", core: true, keep: true,
      q: "Antibodies target protein in the epidermis in patients with autoimmune disease such as pemphigus vulgaris. Which protein is targeted?",
      o: [
        "Cadherin on desmosome",
        "Claudin on tight junction",
        "Connexins on gap junction",
        "Integrin on hemidesmosome",
        "Selectin on endothelium"
      ],
      a: 0,
      ex: "Pemphigus vulgaris is caused by autoantibodies against desmoglein 3 (and 1) — specialized cadherin-family adhesion proteins in epidermal desmosomes (Adhesion slide p.13)." },
    { t: "q", id: "A2", src: "AC82 draft", core: true, keep: true,
      q: "Which cell adhesion was disrupted in gastrocarcinoma cells?",
      o: [
        "Integrins to leukocytes",
        "E-cadherins to actin through catenins",
        "Connexins to connexins",
        "Cell to collagen IV",
        "Desmoglein to keratin through desmoplakin"
      ],
      a: 1,
      ex: "Loss of E-cadherin in epithelial adherens junctions (which link E-cadherin to actin filaments via α/β-catenins) promotes tumor invasiveness and metastasis in carcinomas (Adhesion slides p.9–10, 40)." },

    { t: "c", id: "A-C2", title: "Tight Junctions & Gap Junctions", src: "Adhesion slides p.14–17, 40",
      html: CVS.fig("a-tight", "Apical sealing strands separating lumen from basal space and maintaining polarity", "adh", 14) +
            CVS.fig("a-table", "Master summary table of all six cell–cell and cell–matrix junctions", "adh", 40) },
    { t: "q", id: "A3", src: "AC81", core: true, keep: true,
      q: "Which of the following is function of tight junction?",
      o: [
        "Paracellular junction",
        "Cell-cell adhesion",
        "Cell-matrix adhesion",
        "Intercellular ion transportation",
        "Intracellular vesicular transport"
      ],
      a: 1,
      flag: "Recall note: Tight junctions form a cell–cell barrier that prevents paracellular leakage (gate) and maintains apical–basolateral polarity (fence; Adhesion slide p.14). PS82 official key chose B ('Cell-cell adhesion') because choice A ('Paracellular junction') is not a function name.",
      ex: "Tight junctions (claudins, occludin, ZO-1/2/3) seal adjacent epithelial cells (cell–cell junction) to block paracellular leakage and maintain polarity. Intercellular ion passage (D) belongs to gap junctions (connexins)." },
    { t: "q", id: "A4", src: "AC82 draft", core: false, keep: true,
      q: "claudin พัง <span class=\"muted\">(Loss of claudin in tight junctions impairs which barrier/transport pathway?)</span>",
      o: [
        "Paracellular leakage / permeability control (e.g., BBB or gut barrier breakdown)",
        "Direct cytoplasmic ion coupling between adjacent cardiomyocytes",
        "Hemidesmosome anchorage to the basal lamina",
        "Transcellular GLUT2 glucose transport"
      ],
      a: 0,
      flag: "AC82 draft recalled 'claudin พัง → paracellular'; distractors B–D were added from Adhesion slides p.14–16.",
      ex: "Claudins and occludins form tight-junction strands that limit paracellular diffusion between epithelial/endothelial cells; claudin loss causes leaky gut (IBD) or blood–brain barrier breakdown (Adhesion p.15–16)." },

    { t: "c", id: "A-C3", title: "Leukocyte Extravasation (Selectins & Integrins)", src: "Adhesion slides p.18–21",
      html: CVS.fig("a-selectin", "Sequential endothelial rolling, activation, firm arrest, and transmigration", "adh", 18) },
    { t: "q", id: "A5", src: "AC81", core: true, keep: true,
      q: "Which of the following is the function of selectin?",
      o: [
        "Promote leukocyte binding to the endothelium",
        "Enable leukocyte rolling on endothelium",
        "Catalyze enzymatic reactions in carbohydrate metabolism",
        "Synthesize proteins through transcriptional regulation",
        "Transport ions across the endothelium"
      ],
      a: 1,
      ex: "Endothelial selectins bind weakly to oligosaccharides on leukocytes, mediating loose attachment and rolling along the vessel wall before integrin (LFA-1)–ICAM-1 firm adhesion and diapedesis (Adhesion slide p.18)." },
    { t: "q", id: "A6", src: "AC82 draft", core: true, keep: true,
      q: "ติดเชื้อบ่อย ,พบ WBC มากในพลาสมา คาดว่าเกิดจาก leukocyte จับ epithelium cell ไม่ได้ (firm adhesion) defect ที่ไหน <span class=\"muted\">(Recurrent infections with high blood WBC due to failure of leukocyte FIRM adhesion to endothelium — which adhesion molecule is defective?)</span>",
      o: ["Integrin", "Selectin", "Claudin", "Connexin"],
      a: 0,
      flag: "Recall note (DRAFT KEY CONFLICT): The raw AC82 draft table wrote 'selectin', which contradicts Adhesion slide p.18 ('selectin-mediated rolling → chemokine activation → integrin-mediated firm adhesion → diapedesis'). Failure of FIRM adhesion (leukocyte adhesion deficiency type 1) is an INTEGRIN (LFA-1 / β2-integrin) defect, whereas selectin mediates weak rolling.",
      ex: "Leukocyte extravasation requires selectins for weak rolling, followed by chemokine-activated INTEGRINS (LFA-1 binding endothelial ICAM-1) for FIRM adhesion and diapedesis (Adhesion slide p.18)." },

    { t: "c", id: "A-C4", title: "Extracellular Matrix: Basal Lamina, Collagen, Elastin & GAGs", src: "Adhesion slides p.22–38",
      html: CVS.fig("a-collagen", "Triple-helical fibrous protein architecture requiring vitamin C hydroxylation", "adh", 27) },
    { t: "tf", id: "A7", src: "Adhesion slides p.23–37", core: false,
      q: "Basal lamina contains laminin and Type IV collagen (defect in laminin-332 causes junctional epidermolysis bullosa), fibrillin-1 mutation causes Marfan syndrome, and negatively charged GAGs (e.g., aggrecan in cartilage) absorb water to resist compression.",
      a: true,
      ex: "True. Also note: elastin mutation → supravalvular aortic stenosis (Williams); hyaluronan is the only non-sulfated GAG; heparin has the highest negative charge; MMPs (Ca²⁺/Zn²⁺-dependent) remodel ECM." },

    { t: "c", id: "A-C5", title: "Case 2: Ehlers-Danlos Syndrome (Type III Collagen Defect)", src: "Case 2 p.1–2",
      html: "" },
    { t: "open", id: "A8", src: "Case 2 Q1–Q7", core: true,
      q: "(Case 2) A 5-year-old boy has easy bruising, hyperelastic skin, hyperextensible joints, flat feet, and a heterozygous amino-acid substitution in one allele of Type III collagen. (1) What is the diagnosis and why does he bruise easily? (2) Why is one normal allele NOT enough, and what fraction of Type III collagen trimers will be normal?",
      ans: "(1) Ehlers-Danlos syndrome (vascular/classical features; Type III collagen strengthens blood vessel walls and skin, so defective Type III collagen causes vessel fragility and easy bruising). (2) Type III collagen is a homotrimer of three identical α1(III) chains (dominant-negative effect): each chain has a 1/2 chance of being wild-type, so the probability of assembling a completely normal triple helix is (1/2)³ = 1/8 (12.5%), leaving 7/8 (87.5%) of trimers defective!" }
  ]
});
