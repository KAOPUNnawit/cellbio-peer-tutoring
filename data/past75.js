/* AC75–79 past-paper items (MDCU 75–79 recall, compiled with key): placed after the concept each tests by CVS.after.
   Only items whose topic the current lectures surely teach; repeats of existing deck questions are merged into those questions' src instead. */

CVS.after("M-C1", [
    { id: "M9", src: "AC76 · AC77", core: false,
      q: "What makes eukaryotic cells vary in their functions?",
      o: ["Size", "Cell morphology", "Expression of genes", "Pattern of DNA sequences", "Plasma membrane compositions"],
      a: 2,
      ex: "All cells of one organism carry the same genetic information (identical DNA); which genes are expressed decides the cellular phenotype, i.e. shape, function and behaviour (Macro slides p.9). Size, morphology and membrane composition are results of gene expression, and the DNA sequence pattern is the same in every cell." },
    { id: "M10", src: "AC78 · AC79", core: false,
      q: "Which of the following characteristics is common for all cells?",
      o: ["DNA is the only genetic material", "Genetic material is surrounded by nuclear membrane", "Protein is produced by transcription", "Cytoplasm is surrounded by plasma membrane", "Energy production relies on mitochondria"],
      a: [0, 3],
      ex: "Common features of all cells are a plasma membrane around the cytoplasm, DNA, and ribosomes; prokaryotes and eukaryotes both have DNA as their genetic material and are both membrane bound (Macro slides p.10, 14). Prokaryotes have no nucleus or membrane-bound organelles such as mitochondria, and protein is made by translation, not transcription.",
      flag: "AC79 key marks D only and AC78 key marked B. B is wrong: prokaryotes lack a nucleus (Macro slides p.10, 14). Macro slide p.14 also lists \"they both have DNA as their genetic material\", so A is accepted together with D." }
]);

CVS.after("M-C2", [
    { id: "M11", src: "AC76 · AC77 · AC78 · AC79", core: false,
      q: "Which of the following is NOT found in all amino acids?",
      o: ["Amino group", "Methyl group", "Carboxyl group", "Alpha carbon", "Alpha hydrogen"],
      a: 1,
      ex: "Every amino acid has an alpha carbon carrying an amino group, a carboxyl group, a hydrogen and a side chain (R group); amino acids differ only in their R groups (Macro slides p.33–34). A methyl group is just one possible R group (alanine), so it is not universal. AC76 asked the reverse (\"found in all amino acids\") and keyed carboxyl group." },
    { id: "M12", src: "AC75 · AC76", core: false,
      q: "An enzyme used in hydrolysis from C terminus with Lysine and Arginine residue. What is the most likely amino acid in binding site pocket of this enzyme?",
      o: ["Alanine", "Histidine", "Tyrosine", "Asparagine", "Glutamic acid"],
      a: 4,
      ex: "Lys and Arg carry positively charged (basic) side chains, so the pocket that holds them needs a negatively charged (acidic) side chain to form an ionic bond, i.e. glutamic acid (Macro slides p.26–27 ionic bonds, p.34 amino acid classes). Histidine is basic, alanine nonpolar, and tyrosine and asparagine are uncharged polar." },
    { id: "M13", src: "AC76", core: false,
      q: "If mutation occurs, Arg is changed to which amino acid that will be considered to be least harmful?",
      o: ["Histidine", "Leucine", "Serine", "Valine", "Threonine"],
      a: 0,
      ex: "The least harmful change keeps the same side-chain class. Arg is a basic, positively charged amino acid, and histidine is the only other basic amino acid in the list (Macro slides p.34). Leu and Val are nonpolar; Ser and Thr are uncharged polar." },
    { id: "M14", src: "AC76", core: false,
      q: "Which group in Glutathione gives its antioxidant property?",
      o: ["Methyl", "Amides", "Sulfhydryl", "Hydril group", "Carboxyl group"],
      a: 2,
      ex: "Glutathione is a tripeptide with a cysteine whose sulfhydryl (–SH) group can be oxidised: two reduced glutathione molecules give up electrons and join by a disulfide bond to form oxidised glutathione, GSSG (Macro slides p.36)." },
    { id: "M15", src: "AC77 · AC78 · AC79", core: false,
      q: "The SARS-CoV-2 Omicron variant has rapidly displaced the Delta variant and spread across the world. It has been reported that L452R mutation in the spike protein increases SARS-CoV-2 infectivity. Which of the following properties of amino acid side chain is altered by L452R mutation, causing changes in the receptor-binding domain of SARS-CoV-2 spike protein?",
      o: ["Side chain charge", "Chirality", "Reactivity with Ninhydrin", "Reactivity with Xanthoproteic test", "Solubility"],
      a: 0,
      ex: "Leucine (L) has a nonpolar side chain, while arginine (R) has a basic, positively charged side chain, so L452R adds a positive charge to the receptor-binding domain (Macro slides p.33–34: amino acids differ only in their R groups). Both are L-amino acids, so chirality does not change, and both still react with ninhydrin. An undated AC75–79 variant used E484K (Glu → Lys, negative to positive) with the same key." }
]);

CVS.after("M-C3", [
    { id: "M16", src: "AC78", core: false,
      q: "Why can humans digest starch but not cellulose?",
      o: ["The branching subunits", "The number of monosaccharides in the chains", "The type of glycosidic bond", "The functional group of carbohydrate", "The type of attached protein to polysaccharide"],
      a: 2,
      ex: "Starch is a polymer of α-glucose and cellulose is an unbranched polymer of β-glucose; human digestive enzymes can hydrolyze the α-glycosidic bonds in starch but not the β-glycosidic bonds in cellulose (Macro slides p.42)." },
    { id: "M17", src: "AC77", core: false,
      q: "How is glycogen different from amylose?",
      o: ["Glycogen is found only in plants.", "β-1,4-glycosidic bond is found only in amylose.", "α-1,6-glycosidic bond is found only in glycogen.", "α-1,4-glycosidic bond is found only in amylose.", "β-1,6-glycosidic bond is found only in glycogen."],
      a: 2,
      ex: "Glycogen is a very long, highly branched α-glucose polymer, the storage carbohydrate of animal cells; amylose is the unbranched form of plant starch (Macro slides p.42). Branch points are α-1,6 bonds, so only glycogen has them, while both use α-1,4 bonds in their chains. Neither contains β bonds." },
    { id: "M18", src: "AC78", core: false,
      q: "Which of the following reactions joins two glucose molecules to form maltose?",
      o: ["Glycation synthesis", "Dehydration synthesis", "Hydration synthesis", "Hybridization synthesis", "Glycosylation synthesis"],
      a: 1,
      ex: "Macromolecules are built from monomers by condensation (dehydration) reactions; two glucoses join by an O-glycosidic bond and release one H₂O to form maltose (Macro slides p.25, 41). Adding water (hydrolysis) is the reverse reaction." }
]);

CVS.after("M-C4", [
    { id: "M19", src: "AC75 · AC76", core: false,
      q: "Which of the following protein pairs has the same function?",
      o: ["Actin – keratin", "Thrombin – ovalbumin", "Immunoglobulin – prion", "Rhodopsin – Na⁺/K⁺ pump", "Epidermal growth factor receptor – insulin"],
      a: 0,
      ex: "Actin and keratin are both structural proteins: actin forms actin filaments and keratin forms intermediate filaments (Macro slides p.37 structural function; Cytoskeleton slides p.12–13). The other pairs mix functions: enzyme vs storage, defence vs misfolded protein, receptor vs pump, receptor vs ligand." },
    { id: "M20", src: "AC77 · AC78", core: false,
      q: "Which are the components of sphingomyelin?",
      o: ["Sphingosine, fatty acids, alcohol", "Sphingosine, fatty acids, phosphoric acid, alcohol", "Sphingosine, fatty acids, phosphoric acid, choline", "Glycerol, fatty acids, phosphoric acid", "Glycerol, fatty acids"],
      a: 2,
      ex: "Sphingomyelin is built on sphingosine: sphingosine + one fatty acid gives ceramide, and adding phosphate + choline gives sphingomyelin (Macro slides p.54–55; Membrane Pt.1 p.6–7). Glycerol is the backbone of glycerophospholipids and triglycerides. AC77 asked the components of a (glycero)phospholipid, keyed glycerol, fatty acid, phosphoric acid." }
]);

CVS.after("E-C1", [
    { id: "E12", src: "AC75 · AC76 · AC77", core: false,
      q: "Which property is NOT belonged to water?",
      o: ["Increasing fluidity in plasma membrane", "Dipole-dipole force", "Separating hydrophobic substance and hydrophilic substance", "Creating H-bond with high EN elements", "Form aqueous environment and hydrolysis"],
      a: 0,
      ex: "Water is a polar molecule held together by hydrogen bonds (dipole–dipole interaction), dissolves polar molecules, is the aqueous medium for most reactions and drives hydrophobic molecules together (Chem slides p.3–4; Macro slides p.26–28). Membrane fluidity is set by fatty-acid tails and cholesterol, not by water." },
    { id: "E13", src: "AC76 · AC79", core: false,
      q: "Which of the following acid can be diffused to the blood and excreted through the respiratory system?",
      o: ["Hydrochloric acid", "Carbonic acid", "Lactic acid", "Beta-hydroxybutyric acid", "Phosphoric acid"],
      a: 1,
      ex: "Carbonic acid is in equilibrium with CO₂ via carbonic anhydrase (CO₂ + H₂O ⇌ H₂CO₃ ⇌ HCO₃⁻ + H⁺), so it can leave the body as CO₂ through the lungs (Chem slides p.15). Lactic, beta-hydroxybutyric, phosphoric and hydrochloric acids cannot be turned into a gas and must be buffered or excreted by the kidney." }
]);

CVS.after("E-C2", [
    { id: "E14", src: "AC76 · AC77 · AC78", core: false,
      q: "Which of the following regarding enzyme catalytic mechanism is incorrect?",
      o: ["Enzyme can reduce Ea of the reaction.", "The reaction reaches equilibrium point faster.", "The reaction has higher initial rate.", "Reaction with enzyme can produce more product at the equilibrium.", "Reaction with enzyme has the same level of Gibbs free energy as the one without enzyme."],
      a: 3,
      ex: "An enzyme lowers the activation energy of the transition state, so the reaction starts faster and reaches equilibrium sooner, but the free energy of reactants and products (ΔG) is unchanged (Enzyme slides p.4–5). Since ΔG is the same, the equilibrium position and the amount of product at equilibrium are the same. AC76 asked the \"correct\" version, keyed \"increase rate of the reaction without altering the equilibrium\".",
      flag: "AC75–79 key marks E (\"same Gibbs free energy as without enzyme\"), but that statement is true (Enzyme slide p.5: ΔG released by the reaction is unchanged; only the activation energy falls). The incorrect statement is D, so a is set to D." },
    { id: "E15", src: "AC76", core: false,
      q: "Carbonic anhydrase (CA) enzyme catalyzes the following reversible reaction: H₂CO₃ ⇌ CO₂ + H₂O. Add an equal amount of CO₂ and H₂CO₃ into two sealed test tubes labeled 1 and 2. CA enzyme is added into tube 2 and the tubes are left to equilibrate in the same conditions. What is the result when both tubes are in equilibrium?",
      o: ["Tube 1 has no CO₂ left", "Tube 2 has no H₂CO₃ left", "Two tubes are identical", "Tube 1 has CO₂ left but in a smaller amount than that of in tube 2", "Tube 2 has H₂CO₃ left but in a smaller amount than that of in tube 1"],
      a: 2,
      ex: "An enzyme only lowers the activation energy; the free-energy difference between reactants and products is unchanged (Enzyme slides p.4–5). So CA lets tube 2 reach equilibrium faster, but once both tubes are at equilibrium their compositions are identical." },
    { id: "E16", src: "AC76", core: false,
      q: "Which enzyme requires energy to combine molecules in the process?",
      o: ["Lyase", "Oxidoreductase", "Ligase", "Isomerase", "Transferase"],
      a: 2,
      ex: "Ligases (synthetases) form a bond between two molecules using energy from ATP, e.g. DNA ligase and DNA polymerase (Enzyme slide p.12). Synthases also join molecules but without ATP, and are grouped as transferases or lyases." },
    { id: "E17", src: "AC78", core: false,
      q: "The breakdown of fructose-1,6-bisphosphate into DHAP and PGAL requires the use of an enzyme. Which type of enzyme is used in this reaction?",
      o: ["Oxidoreductase", "Hydrolase", "Lyase", "Ligase", "Synthase"],
      a: 2,
      ex: "Splitting fructose-1,6-bisphosphate into DHAP and glyceraldehyde-3-phosphate (PGAL) breaks a C–C bond without water and without oxidation, which defines a lyase (Enzyme slide p.12)." }
]);

CVS.after("E-C3", [
    { id: "E18", src: "AC76", core: false,
      q: "What is the turnover number?",
      o: ["k₋₁", "k₁", "kcat", "Vmax", "Km"],
      a: 2,
      ex: "kcat, the turnover number, shows how fast the active site turns ES into product; kcat = Vmax/[E]total, unit s⁻¹ (Enzyme slide p.18). AC76 also asked which constant reflects the catalytic mechanism of the enzyme, with the same answer, kcat." },
    { id: "E19", src: "AC76", core: false,
      q: "At a fixed concentration of enzyme, if the substrate concentration is increased to 50 times the Km value, how is the apparent Vmax affected?",
      o: ["Unaffected", "Increase 25 folds", "Increase 50 folds", "Decrease 50 folds", "Increase 100 folds"],
      a: 0,
      ex: "Vmax is set by the amount of enzyme (kcat = Vmax/[E]total; Vmax doubles only when [E] doubles, Enzyme slide p.18). Raising [S] to 50 × Km just brings v₀ close to Vmax; Vmax itself does not change.",
      flag: "Stem recalled garbled (\"what if the substrate concentration increases as 50-time as Km value affects the apparent Vmax?\"). It is read here as raising [S] to 50 × Km at fixed [E]." }
]);

CVS.after("E-C4", [
    { id: "E20", src: "AC75–79", core: false,
      q: "Oseltamivir is a drug for treating influenza virus as an analog of which molecule?",
      o: ["Glucocerebroside", "Hemagglutinin", "N-acetylmuramic acid", "Neuraminidase", "N-acetylneuraminic acid"],
      a: 4,
      ex: "Influenza neuraminidase (sialidase) cleaves N-acetylneuraminic acid (sialic acid) from glycosides; neuraminidase inhibitors are competitive inhibitors that mimic this substrate (Enzyme slides p.28, zanamivir example; oseltamivir works the same way). Neuraminidase is the enzyme being blocked, not the molecule copied; N-acetylmuramic acid is a bacterial cell-wall sugar." },
    { id: "E21", src: "AC76", core: false,
      q: "Which of the following is correct regarding competitive enzyme inhibition?",
      o: ["Bind covalently to the enzyme", "Bind reversibly to the active site", "Bind to several different sites of the enzyme", "Bind to the enzyme-substrate complex", "Bind to both free enzyme and the enzyme-substrate complex"],
      a: 1,
      ex: "A competitive inhibitor is a reversible inhibitor that competes with the substrate for the active site, so high [S] can outcompete it (Vmax same, Km up) (Enzyme slides p.26–27, 35). Binding only ES is uncompetitive, binding E and ES is noncompetitive/mixed, and covalent binding is irreversible inhibition." },
    { id: "E22", src: "AC77 · AC78", core: false,
      q: "A chemical from plant is shown to be an inhibitor of α-glucosidase. This chemical doesn’t look like disaccharide, substrate for glucosidase. Upon Michaelis-Menten curve, higher substrate concentration can’t bring Vmax to the same level as Vmax in the reaction without inhibitor. In addition, higher inhibitor can’t change Km level. Based on this information, what is type of this inhibitor?",
      o: ["Mixed-type inhibitor", "Irreversible inhibitor", "Competitive inhibitor", "Uncompetitive inhibitor", "Non-competitive inhibitor"],
      a: 4,
      ex: "Vmax down with Km unchanged, and no rescue by more substrate, is noncompetitive inhibition: the inhibitor binds E and ES equally at a site other than the active site, so it does not resemble the substrate (Enzyme slides p.32, 35). Uncompetitive lowers both Vmax and Km; mixed changes Km as well. AC78 used the same data with cyanide as the inhibitor." }
]);

CVS.after("O-C1", [
    { id: "O8", src: "AC78 · AC79", core: false,
      q: "Which of the following individuals have X-inactivation?<br><span class=\"muted\">1) 46,XY male<br>2) 47,XXY male<br>3) 47,XXX female<br>4) 47,XX+21 female<br>5) 45,X female</span>",
      o: ["2 3 4", "2 3 5", "1 2 3", "2 3", "3 4"],
      a: 0,
      ex: "All X chromosomes beyond one are inactivated as Barr bodies (facultative heterochromatin): an XX female has one, Klinefelter 47,XXY shows a Barr body, Turner 45,X shows none and 49,XXXXY has three (Organelles slide p.13). So 47,XXY, 47,XXX and 47,XX+21 (two X) all have X-inactivation, while 46,XY and 45,X do not. AC79 asked the same item but without the karyotypes, so everyone got the point." },
    { id: "O9", src: "AC76", core: false,
      q: "Which organelle has a double unit membrane?",
      o: ["Nucleus", "Nucleolus", "Golgi apparatus", "Peroxisome", "Lysosome"],
      a: 0,
      ex: "The nucleus is surrounded by the nuclear envelope, two lipid bilayers (inner and outer nuclear membranes) with nuclear pores and a perinuclear space between them (Organelles slide p.11). The nucleolus has no membrane, and the Golgi, peroxisomes and lysosomes have a single membrane." }
]);

CVS.after("O-C2", [
    { id: "O10", src: "AC76", core: false,
      q: "Which of the following molecules regulate mitochondrial outer membrane permeabilization?",
      o: ["Bak/Bid", "Bax/Bak", "Bak/Bad", "Bax/Bcl2", "Bid/Bcl2"],
      a: 1,
      ex: "Bax and Bak are the death-promoting Bcl2-family proteins that, once activated, release cytochrome c from the mitochondrial intermembrane space to build the apoptosome with procaspase-9 (Organelles slide p.20)." }
]);

CVS.after("O-C3", [
    { id: "O11", src: "AC77 · AC79", core: false,
      q: "Which organelle is involved in glycosylation?",
      o: ["Mitochondria", "Golgi body", "RER", "SER", "Free ribosome"],
      a: [1, 2],
      ex: "N-linked glycosylation is initiated in the RER, together with lipid anchors and disulfide bonds (Organelles slide p.22), and the Golgi then modifies the oligosaccharides, adding complex branched chains (Organelles slide p.27; Protein Sorting slide p.35).",
      flag: "AC75–79 key marks B (Golgi body) only. Organelles slide p.22 states that initiation of N-linked glycosylation occurs in the RER, so C is accepted too." }
]);

CVS.after("O-C4", [
    { id: "O12", src: "AC77 · AC79", core: false,
      q: "A baby boy was born with coarse facial features, abnormal skeletal development, and restricted joint movement. A lysosomal protein was present in high concentrations in blood. What is the cause of the defect?",
      o: ["Defect in Pex receptor synthesis", "Defect in the Phenylalanine-Glycine repeat synthesis", "Mutation in Lysine-Aspartic acid-Glutamic acid-Leucine coding sequence", "Mutation in Asparagine-X-Serine glycosylation", "Mannose 6-phosphate glycan enzyme deficiency"],
      a: 4,
      ex: "This is I-cell disease: the enzyme that adds mannose-6-phosphate to lysosomal enzymes in the Golgi is defective, so the enzymes are not sorted to lysosomes and are secreted instead, giving high serum lysosomal enzyme activity (Protein Sorting slides p.35–37). AC79 gave the same case and asked where acid hydrolase ends up in cultured cells: it is secreted into the culture medium." }
]);

CVS.after("B-C1", [
    { id: "B10", src: "AC76 · AC77 · AC78 · AC79", core: false,
      q: "Based on their solubility, which of the following is an amphipathic molecule in the cell?",
      o: ["Sphingomyelin", "Sodium ion", "Hyaluronic acid", "Cholesterol ester", "tRNA"],
      a: 0,
      ex: "Phospholipids, including the sphingolipid sphingomyelin, are amphipathic: a hydrophilic head plus hydrophobic tails (Membrane Pt.1 p.5–6). Na⁺, hyaluronic acid and tRNA are hydrophilic, and cholesterol ester is fully hydrophobic because its only polar –OH is esterified to a fatty acid (Macro slides p.55)." },
    { id: "B11", src: "AC76", core: false,
      q: "What are substances that are soluble in both polar and nonpolar solvent called?",
      o: ["Zwitterion", "Buffer", "Amphipathic", "Amphoteric", "Nucleophilic"],
      a: 2,
      ex: "Amphipathic molecules contain both hydrophobic and hydrophilic regions, like membrane phospholipids (Membrane Pt.1 p.5; Macro slides p.26). Amphoteric/zwitterion describe molecules that act as both acid and base or carry both charges (e.g., amino acids). AC76 also asked which property of bile salt helps emulsify lipids into droplets, with the same answer: amphipathic." },
    { id: "B12", src: "AC76 · AC78", core: false,
      q: "Why does cell membrane with higher unsaturated fatty acid content have higher fluidity?",
      o: ["Unsaturated fatty acids have higher polarity than saturated fatty acids.", "Unsaturated fatty acids have a kink structure which prevents tight packing.", "Double bonds in unsaturated fatty acids block hydrophilic head interaction.", "Unsaturated fatty acids have more cholesterol content.", "Unsaturated fatty acids have shorter tails, so the cell membrane is thinner."],
      a: 1,
      ex: "A cis double bond puts a kink (about a 30° bend) in the hydrocarbon tail, so the tails cannot pack tightly and the membrane stays fluid; saturated tails pack straight and make it viscous (Membrane Pt.1 p.16; Macro slides p.56). AC76 asked the same idea (\"how do unsaturated fatty acids increase fluidity?\") with distractors about shorter tails, tighter packing and lower molecular weight." },
    { id: "B13", src: "AC77 · AC78 · AC79", core: false,
      q: "Which of following carbohydrates are involved in cell-to-cell recognition?",
      o: ["Glycoproteins and glycolipid", "Glycoproteins and cellulose", "Glycoproteins and starch", "Peptidoglycan and proteoglycan", "Peptidoglycan and glycosaminoglycan"],
      a: 0,
      ex: "Membrane carbohydrates sit on the extracellular face as glycoproteins and glycolipids, and serve as attachment and recognition points for other cells and particles (Membrane Pt.1 p.19–20, e.g. CD4/CCR5 for HIV). Cellulose and starch are plant polysaccharides and peptidoglycan is a bacterial cell-wall polymer. AC77 asked which carbohydrates are found on the cell membrane (glycoprotein, glycolipid) and AC79 asked which is most important for cell-to-cell communication (glycoprotein)." },
    { id: "B14", src: "AC76", core: false,
      q: "Which one is correct about the mosaic model?",
      o: ["Proteins move laterally faster than phospholipids.", "Proteins can have a flip-flop movement but phospholipids can move laterally only.", "Proteins and phospholipids normally move laterally.", "All proteins move laterally, while phospholipids mostly have flip-flop movement.", "Lipid and proteins on the membrane are brought together by both covalent and non-covalent interactions."],
      a: 2,
      ex: "Most lipids and some proteins drift laterally within the bilayer (about 10⁷ times per second for lipids), while flip-flop across the membrane is rare, about once per month (Membrane Pt.1 p.15). The membrane is held together by non-covalent interactions, not covalent bonds." },
    { id: "B15", src: "AC77", core: false,
      q: "What is the main macromolecule found in the inner leaflet of a cell membrane?",
      o: ["Hydrocarbon", "N-linked glycan", "Phosphatidylcholine", "Phosphatidylserine", "Glycosylphosphatidylinositol-anchored protein"],
      a: 3,
      ex: "Phospholipids are distributed asymmetrically: the outer leaflet holds phosphatidylcholine and sphingomyelin, and the inner leaflet holds phosphatidylserine, phosphatidylethanolamine and phosphatidylinositol (Organelles slide p.10; Membrane Pt.1 p.7–8). Glycans and GPI-anchored proteins face the outside of the cell." }
]);

CVS.after("B-C2", [
    { id: "B16", src: "AC75 · AC76 · AC77", core: false,
      q: "Which of the following can pass through plasma membrane?",
      o: ["H₂O", "Na⁺", "Insulin", "Estrogen", "Glucose"],
      a: [0, 3],
      ex: "Hydrophobic molecules and small uncharged polar molecules dissolve in the lipid bilayer and cross it directly, while ions and polar sugars do not cross easily (Membrane Pt.1 p.26). Estrogen is a lipid-soluble steroid, and water is small, polar and uncharged (water also moves fast through aquaporins, Pt.2 p.5). Na⁺ needs channels, glucose needs carriers, and insulin is a large protein.",
      flag: "AC75–79 key marks D (estrogen) only. Membrane Pt.1 slide p.26 lists small polar but uncharged molecules as able to pass the bilayer, so H₂O (A) is accepted too." },
    { id: "B17", src: "AC76", core: false,
      q: "Which is the similar characteristic between simple diffusion and facilitated diffusion?",
      o: ["Both require carrier protein.", "Both do not use metabolic energy.", "Both transport chemicals against concentration gradient.", "Both depend on Na⁺ concentration.", "Both have saturation property."],
      a: 1,
      ex: "Simple and facilitated diffusion are both passive transport: substances move down their concentration gradient (high → low) with no ATP (Membrane Pt.2 p.2). Only facilitated diffusion needs a transport protein (Pt.2 p.6), so only it can saturate." },
    { id: "B18", src: "AC77", core: false,
      q: "Which one is INCORRECT about facilitated diffusion?",
      o: ["Carrier protein binds to a specific substance.", "Facilitated diffusion has a maximum rate.", "Facilitated diffusion doesn’t use any metabolic energy.", "Carrier protein needs to interact with substance and change conformation.", "Carrier protein is in the same shape when working."],
      a: 4,
      ex: "Carrier proteins bind a specific solute and change shape to shuttle it across the membrane (Membrane Pt.1 p.29); facilitated diffusion is passive and uses no metabolic energy (Pt.2 p.2, 6). A carrier that never changes shape could not move the solute." },
    { id: "B19", src: "AC77", core: false,
      q: "Solution A is 260 mOsm/L. Given that the red blood cell’s osmotic pressure is greater than Solution A’s osmotic pressure. If we add red blood cells to solution A, which of the following statements is correct?",
      o: ["No change", "RBC are crenate.", "Water moves into RBC.", "Water flows out of RBC.", "RBC changes to be redder."],
      a: 2,
      ex: "Water diffuses from the side with lower solute concentration to the side with higher solute concentration (Membrane Pt.2 p.5). Solution A is hypotonic to the RBC, so water moves into the cells, which swell and may lyse; crenation happens in hypertonic solution." }
]);

CVS.after("B-C3", [
    { id: "B20", src: "AC76", core: false,
      q: "Amino acid is transported through membrane by which of the following processes?",
      o: ["Primary and secondary active transport", "Facilitated diffusion and primary active transport", "Facilitated diffusion and secondary active transport", "Simple diffusion and facilitated diffusion", "Simple diffusion and primary active transport"],
      a: 2,
      ex: "Intestinal amino acid absorption works like glucose absorption: Na⁺-coupled secondary active transport across the apical membrane, then facilitated diffusion (uniport) out across the basolateral membrane into the blood (Membrane Pt.2 p.13, \"same as amino acid absorption\")." },
    { id: "B21", src: "AC78", core: false,
      q: "The figure demonstrates a mechanism for glucose absorption in small intestine. What is the transport of Na⁺ and glucose across SGLT2 called?",
      o: ["Passive, simple diffusion", "Passive, facilitated diffusion", "Active, primary active transport", "Active, secondary active transport", "Active, facilitated diffusion"],
      a: 3,
      ex: "The Na⁺–glucose symporter (SGLT) uses the Na⁺ gradient made by the Na⁺/K⁺ pump to move glucose against its gradient without using ATP directly, i.e. secondary active transport (Membrane Pt.2 p.12–13). Glucose then leaves through GLUT2 by facilitated diffusion.",
      flag: "Recalled stem says SGLT2; the intestinal apical transporter on Membrane Pt.2 slide p.13 is SGLT-1. The answer is the same, since both SGLTs are Na⁺–glucose symporters (p.12)." }
]);

CVS.after("B-C4", [
    { id: "B22", src: "AC77", core: false,
      q: "What do the SARS-CoV-2 viruses do when they enter human body?",
      o: ["A spike glycoprotein on the viral envelope can bind to ACE2 receptor.", "A spike glycoprotein on the viral envelope can cause gene mutation.", "An ACE2 glycoprotein on the viral envelope can bind to a receptor.", "An ACE2 glycoprotein on the viral envelope can cause gene mutation.", "Penetration"],
      a: 0,
      ex: "SARS-CoV-2 enters by receptor-mediated endocytosis: the spike (S) glycoprotein on the viral envelope binds the host-cell receptor ACE2 (Membrane Pt.2 p.25). ACE2 belongs to the host cell, not the virus." },
    { id: "B23", src: "AC78", core: false,
      q: "What is the cell transport mechanism that involves changes in cell membrane structure to engulf bacteria called?",
      o: ["Pinocytosis", "Exocytosis", "Receptor-mediated endocytosis", "Phagocytosis", "Facilitated diffusion"],
      a: 3,
      ex: "Phagocytosis (\"cellular eating\") extends pseudopodia around a large particle such as a bacterium and encloses it in a food vacuole (Membrane Pt.2 p.17). Pinocytosis takes in fluid, and receptor-mediated endocytosis takes in specific ligands in coated vesicles." }
]);

CVS.after("K-C1", [
    { id: "K8", src: "AC76 · AC77 · AC78", core: false,
      q: "Which action doesn’t require ATP hydrolysis?",
      o: ["Vesicle transport", "Binding of actin to myosin", "GTP cap rescue", "Actin polymerization", "Movement of flagella and cilia"],
      a: 2,
      ex: "Motor proteins (kinesin, dynein, myosin) run vesicle transport, myosin–actin contraction and ciliary/flagellar beating on ATP hydrolysis (Cytoskeleton slides p.15), and actin subunits carry ATP (p.45). Microtubule growth and \"rescue\" depend on GTP bound to tubulin, not ATP (p.21–22). AC76 asked the same idea as \"microtubule stability doesn’t require ATP\", and AC78 reversed it: cilia and flagella movement is the one that does not involve GTP hydrolysis." },
    { id: "K9", src: "AC76", core: false,
      q: "Which are cytoskeleton monomers?",
      o: ["Myosin, nestin", "Actin, gamma-tubulin", "Actinin, alpha-tubulin", "Beta-tubulin, troponin", "Alpha-tubulin, vimentin"],
      a: 4,
      ex: "Microtubules are polymers of α- and β-tubulin (Cytoskeleton slide p.18), and intermediate filaments are built from IF proteins such as keratin, vimentin, desmin, lamins and nestin (p.39). Myosin is a motor, actinin and troponin are actin-binding proteins, and γ-tubulin is part of the MTOC, not the filament wall." },
    { id: "K10", src: "AC78", core: false,
      q: "Which of the following is common in every cytoskeleton?",
      o: ["Cell motility", "The ability to dissociate and form new filament", "Polarity", "Resistance of stretching force", "Cellular migration"],
      a: 1,
      ex: "All cytoskeletal polymers are dynamic: filaments form and dissociate within seconds as they gain and lose subunits (Cytoskeleton slides p.8, 20). Intermediate filaments are apolar and not directly involved in cell movement (p.36–37), and resistance to stretching is a property of intermediate filaments (p.38)." }
]);

CVS.after("K-C2", [
    { id: "K11", src: "AC77", core: false,
      q: "What is NOT related to the microtubule?",
      o: ["Tau", "Dynein", "Myosin", "Centrioles", "Kinesin"],
      a: 2,
      ex: "Kinesin and dynein are the microtubule motors, while myosin is the actin motor; intermediate filaments have none (Cytoskeleton slide p.15). Tau is a microtubule-associated protein and centrioles are built from microtubule triplets (p.24)." },
    { id: "K12", src: "AC77", core: false,
      q: "What is LEAST likely to be affected by taxol?",
      o: ["Formation of mitotic spindle", "Neurotransmitter transportation", "Cytokinesis", "Cells in anaphase stage", "Cells in metaphase stage"],
      a: 2,
      ex: "Taxol makes microtubules too stable to depolymerize, arresting dividing cells in mitosis (Cytoskeleton slide p.33), so the spindle, chromosome movement and microtubule-based vesicle transport are all hit. Cytokinesis is driven by the actin–myosin contractile ring (Cell Cycle slide p.19), not by microtubules." },
    { id: "K13", src: "AC78", core: false,
      q: "A cell is treated with colchicine. Which of the following is most likely to be affected?",
      o: ["Cells in metaphase", "Cells with vesicular transport", "Cells in cytokinesis", "Cells in G0 phase", "Cells replicating DNA"],
      a: 0,
      ex: "Colchicine binds tubulin and blocks polymerization, so the mitotic spindle of dividing cells breaks down (Cytoskeleton slide p.32); cells cannot line chromosomes up at metaphase. Cytokinesis uses actin–myosin, and G0 or S-phase cells have no spindle to lose." },
    { id: "K14", src: "AC78", core: false,
      q: "Which of the following cannot be visualized with fluorescent-labeled antibody against α-tubulin?",
      o: ["Vesicular track", "Neuronal axon", "Cell cortex", "Cilia", "Centrosome"],
      a: 2,
      ex: "Microtubules (α/β-tubulin) form vesicle tracks, axonal microtubules, the axoneme of cilia and the centrioles of the centrosome (Cytoskeleton slides p.18, 24, 31). The cell cortex under the plasma membrane is an actin network (p.47), so anti-tubulin does not stain it." }
]);

CVS.after("K-C4", [
    { id: "K15", src: "AC76", core: false,
      q: "To visualize a network of microfilament, scientists add fluorescent phalloidin. Antibody that binds to which protein will be the most helpful in this assay?",
      o: ["Arp2/3", "Kinesin", "Tubulin", "Dynactin", "Vimentin"],
      a: 0,
      ex: "Phalloidin labels F-actin (Cytoskeleton slide p.62), and the Arp2/3 complex nucleates actin and forms branched actin networks (p.48), so an anti-Arp2/3 antibody marks the same microfilament network. Kinesin, dynactin and tubulin belong to microtubules, and vimentin to intermediate filaments." },
    { id: "K16", src: "AC76", core: false,
      q: "Which of the following is not associated with the cellular organization of the actin filament?",
      o: ["Fimbrin", "Filamin", "Fascin", "Nestin", "Spectrin"],
      a: 3,
      ex: "Fimbrin and fascin bundle actin, and filamin and spectrin crosslink actin into networks (Cytoskeleton slide p.47). Nestin is an intermediate-filament protein of nerve cells and neuronal stem cells (p.39)." },
    { id: "K17", src: "AC76", core: false,
      q: "\"It is one of a member of natural products and toxins family produced by certain sponges, whence the name is derived. Its mechanism of action is that it binds to actin monomers near the nucleotide binding cleft with a 1:1 stoichiometry and prevents them from being polymerized. Administered in vivo, this effect results in disruption of the actin filaments of the cytoskeleton.\" From the text given, what should this toxin be?",
      o: ["Phalloidin", "Formin", "Cytochalasin", "Latrunculin", "Thymosin"],
      a: 3,
      ex: "Latrunculin is a sponge toxin that binds G-actin, stopping it from joining filaments and disrupting actin dynamics (Cytoskeleton slides p.62–63). Phalloidin (mushroom) locks F-actin, and cytochalasin (fungal) caps the plus end of F-actin." },
    { id: "K18", src: "AC77", core: false,
      q: "Which of the following is correct according to cytoskeletons?",
      o: ["Cell contraction is essential in cell crawling.", "Microscopic beads coated with dynein would move toward the plus end of the microtubule.", "The formation of lamellipodia and the attachment of plasma membranes to a surface area are involved in cilia movement.", "A structure containing 2 barrel-shaped centrioles surrounded by amorphous, electron-dense material is called a spindle.", "Intermediate filaments are polymers that have polar properties."],
      a: 0,
      ex: "Cells crawl by actin assembly at the front, cell adhesion and myosin contraction that pulls the cell forward (Cytoskeleton slide p.57). Dynein walks toward the minus end (p.31), lamellipodia belong to crawling not cilia, two centrioles in pericentriolar material form the centrosome (p.24), and intermediate filaments are apolar (p.37)." },
    { id: "K19", src: "AC78", core: false,
      q: "Which of the following proteins is not associated with cell protrusion?",
      o: ["Arp2/3", "Filamin", "Dynein", "Spectrin", "Formin"],
      a: 2,
      ex: "Protrusion at the leading edge is built by actin assembly: Arp2/3 and formins nucleate filaments, and filamin and spectrin crosslink the actin network (Cytoskeleton slides p.47–48, 57). Dynein is a microtubule motor (p.15)." }
]);

CVS.after("S-C1", [
    { id: "S8", src: "AC76", core: false,
      q: "If we use fluorescent tags to detect cortisol receptors when there is no cortisol in the cell, which of the following areas will have the highest concentration of fluorescent colors?",
      o: ["Cytosol", "Cell membrane", "Nuclear membrane", "Cell membrane and cytosol", "Cytosol and nuclear membrane"],
      a: 0,
      ex: "Steroid hormones are small and hydrophobic and bind intracellular receptors that act as transcription factors; the unbound steroid receptor waits in the cytoplasm held by an inhibitor complex and moves into the nucleus only after hormone binding (Signaling slide p.26)." },
    { id: "S9", src: "AC76", core: false,
      q: "Which of the following statements is correct regarding nitric oxide?",
      o: ["It can be synthesized using asparagine, oxygen, and NADPH.", "It gets into cells by binding to the nitric oxide receptor.", "Endothelial nitric oxide can be induced by cytokines.", "Neuronal nitric oxide is the only type which is calcium-independent.", "It can cause erection of the penis and lowers the blood pressure."],
      a: 4,
      ex: "NO from endothelial cells diffuses into neighbouring smooth muscle and relaxes it, widening blood vessels (Signaling slide p.24). NO is made by nitric oxide synthase with Ca²⁺/calmodulin input and acts through cGMP made by guanylyl cyclase (p.52). It crosses membranes by diffusion, not through a surface receptor." }
]);

CVS.after("S-C2", [
    { id: "S10", src: "AC76", core: false,
      q: "Which of the following is the substrate for Gα protein?",
      o: ["GTP", "GDP", "GMP", "cGMP", "cAMP"],
      a: 0,
      ex: "Gα is a GTP-binding switch: the GPCR acts as a GEF to load GTP, GTP-bound Gα binds its effector, and Gα then hydrolyses GTP to GDP to switch off, helped by GAP (Signaling slides p.44, 46)." }
]);

CVS.after("S-C3", [
    { id: "S11", src: "AC76 · AC77", core: false,
      q: "Which of the following is an adaptor protein that binds to a tyrosine kinase receptor to initiate MAP kinase pathway?",
      o: ["Ras", "Raf", "GEF", "SOS", "Grb2"],
      a: 4,
      ex: "The phosphotyrosines of an activated RTK are docked by the adaptor Grb2, which brings SOS (a Ras-GEF) to the membrane to load Ras with GTP; active Ras then starts the Raf → Mek → Erk MAP-kinase cascade (Signaling slides p.62–64)." },
    { id: "S12", src: "AC77", core: false,
      q: "Fluorescence is added to visualize phosphorylated Erk. Which area will show the highest fluorescence?",
      o: ["ER", "Nucleus", "Plasma membrane", "Mitochondria", "Lysosome"],
      a: 1,
      ex: "Phosphorylated (active) Erk, the MAP kinase at the end of the Ras–Raf–Mek cascade, phosphorylates transcription regulatory proteins to change gene expression, so it is concentrated in the nucleus (Signaling slide p.64)." },
    { id: "S13", src: "AC78", core: false,
      q: "What happens when insulin receptors are stimulated?",
      o: ["Activation of PKA", "Phosphorylation of tyrosine kinase domain", "Receptor dimerization", "Activation of Gs", "Disulfide bond reduction"],
      a: 1,
      ex: "The insulin receptor is an RTK that already exists as a disulfide-linked dimer, so insulin binding triggers trans-autophosphorylation of its tyrosine kinase domains rather than dimerization (Signaling slides p.60, 62). PKA and Gs belong to GPCR–cAMP signalling." }
]);

CVS.after("S-C4", [
    { id: "S14", src: "AC76", core: false,
      q: "Which of the following leads to an increase in the amount of activated protein kinase C?",
      o: ["Level of IP₃ in cytosol increases", "Level of cAMP in cytosol decreases", "Level of calcium in cytosol decreases", "Level of calcium in ER lumen increases", "Level of DAG in inner leaflet of cell membrane decreases"],
      a: 0,
      ex: "Phospholipase C makes IP₃ and DAG; IP₃ opens Ca²⁺ channels to release Ca²⁺ from the ER into the cytosol, and Ca²⁺ with membrane-bound DAG activates PKC (Signaling slides p.52, 65). Less cytosolic Ca²⁺, Ca²⁺ kept in the ER or less DAG would all lower PKC activity." },
    { id: "S15", src: "AC78", core: false,
      q: "Which of the following is not involved in the phosphoinositide signaling pathway?",
      o: ["Phosphorylation of protein", "Increased IP₃ concentration by phosphatase", "Increased Ca²⁺ concentration in cytosol", "Activation of PKC", "Release of DAG from cell membrane"],
      a: [1, 4],
      ex: "In the phosphoinositide pathway phospholipase C cleaves PIP₂ into IP₃ (made by PLC and removed by dephosphorylation) and DAG, which stays restricted to the membrane; IP₃ raises cytosolic Ca²⁺ and DAG activates PKC, which phosphorylates proteins (Signaling slide p.52)." },
    { id: "S16", src: "AC76 · AC77", core: false,
      q: "Cholera toxin can inhibit phosphatase activity of Gs protein causing diarrhea. Which of the following methods can be used to relieve the symptom?",
      o: ["Inhibit Gi protein", "Inhibit adenylyl cyclase", "Activate protein kinase A", "Increase function of GPCR", "Increase the process of ADP-ribosylation"],
      a: 1,
      ex: "Cholera toxin keeps adenylyl cyclase switched on, so cAMP rises, PKA opens CFTR and Cl⁻ and water pour into the gut (Signaling slides p.53, 67–68). Inhibiting adenylyl cyclase cuts cAMP; activating PKA, boosting GPCRs or more ADP-ribosylation would worsen it. AC77 asked the same about pertussis toxin, also keyed \"inhibit adenylyl cyclase\"." }
]);

CVS.after("A-C4", [
    { id: "A9", src: "AC76", core: false,
      q: "Which of the following is least likely to be found in connective tissues?",
      o: ["Glycolipid", "Proteoglycan", "Glycoprotein", "Hyaluronan", "Glycosaminoglycan"],
      a: 0,
      ex: "The ECM of connective tissue is made of fibrous proteins (collagen, elastin), proteoglycans with their GAGs (including hyaluronan), and glycoproteins such as laminin and fibronectin (Adhesion slides p.22, 33–36). Glycolipids are lipids that stay in the plasma membrane (Membrane Pt.1 p.19), not ECM components. AC76 asked this twice." },
    { id: "A10", src: "AC76", core: false,
      q: "Which sugar derivatives have high water absorption property?",
      o: ["Chondroitin phosphate", "Heparan sulfate", "Glucuronic acid", "D-sorbitol", "L-sorbitol"],
      a: 1,
      ex: "Glycosaminoglycans are polyanionic (carboxyl ± sulfate), so they hold large amounts of water, giving lubrication and resistance to compression (Adhesion slides p.33). Heparan sulfate is the only GAG listed (p.34–35); chondroitin is sulfated, not phosphorylated, and glucuronic acid and sorbitol are single sugar derivatives." },
    { id: "A11", src: "AC76", core: false,
      q: "Which of the following is correct regarding glycosaminoglycans?",
      o: ["Hyaluronan is one of the sulfated GAGs.", "Heparin is polyanionic at physiological pH.", "Dermatan sulfate can be used to treat osteoporosis.", "Chondroitin sulfate provides resistance to tensile force.", "Hyaluronan has higher negative charge density than any other known biological compound."],
      a: 1,
      ex: "GAGs are polyanionic, and heparin has the highest negative charge, being more sulfated than heparan sulfate (Adhesion slides p.33, 35). Hyaluronan is non-sulfated, so it neither is a sulfated GAG nor has the highest charge density; chondroitin sulfate gives compression resistance and shock absorption (p.35), while tensile strength comes from collagen.",
      flag: "AC75–79 key highlights both B and D. Adhesion slide p.35 says chondroitin sulfate provides compression resistance and shock absorption, not tensile resistance, so only B (heparin polyanionic, p.33, 35) is kept as the answer." }
]);

CVS.after("G-C1", [
    { id: "G10", src: "AC78", core: false,
      q: "Which of the following is a unique sequence in human genome?",
      o: ["LINEs", "SINEs", "Intron", "Tandem repeated sequence", "Telomere region"],
      a: 2,
      ex: "In the human genome map, about half is repeated sequence (LINEs, SINEs, retroviral-like elements, DNA transposons, simple sequence repeats, segmental duplications), and the unique-sequence half includes introns, protein-coding exons and other nonrepetitive DNA (GE I slide p.7, Fig. 4–63). Telomeres are tandem repeats." },
    { id: "G11", src: "AC78 · AC79", core: false,
      q: "What is the correct sequence of the following parts of gene structure?<br><span class=\"muted\">1. 3′ UTR<br>2. Start codon<br>3. Stop codon<br>4. Promoter<br>5. Exon<br>6. Intron<br>7. Enhancer</span>",
      o: ["4 2 6 5 3 1 7", "4 2 5 6 1 3 7", "7 4 2 5 6 1 3", "7 4 2 5 6 3 1", "7 4 1 2 5 3 6"],
      a: 3,
      ex: "A protein-coding gene runs: enhancer → promoter → transcription start site → 5′ UTR → (start codon) exons and introns → stop codon → 3′ UTR → polyadenylation signal (GE I slide p.8). So 7 → 4 → 2 → 5 → 6 → 3 → 1." }
]);

CVS.after("G-C2", [
    { id: "G12", src: "AC78", core: false,
      q: "Which of the following is incorrect about DNA replication?",
      o: ["It occurs before karyokinesis.", "Initiation requires a promoter.", "Leading strand is synthesized continuously.", "Okazaki fragments are formed in the direction of 5′ to 3′.", "DNA replication is a semiconservative model."],
      a: 1,
      ex: "DNA replication is semiconservative, happens in S phase before nuclear division, and starts at an origin of replication (ORI), not a promoter; promoters start transcription (GE II slide p.4; GE III slide p.6). DNA polymerase only works 5′→3′, so the leading strand is continuous and Okazaki fragments are also made 5′→3′." },
    { id: "G13", src: "AC79", core: false,
      q: "What is the direct consequence of treatment for viral infection with acyclovir?",
      o: ["Block RNA replication", "Termination of DNA replication", "Block the initiation of transcription", "Block the elongation of transcription", "Block the movement of RNA polymerase"],
      a: 1,
      ex: "Acyclovir is a nucleotide analogue that inhibits viral DNA polymerase (GE II slide p.12 clinical pearl). DNA polymerase can only add onto an existing 3′-OH, so once the analogue (which lacks a 3′-OH) is built in, the chain cannot be extended and viral DNA replication stops." }
]);

CVS.after("G-C4", [
    { id: "G14", src: "AC78", core: false,
      q: "A 5-year-old boy has severe sunburn with blisters, dry skin and freckles in sun-exposed areas. Which of the following repair mechanisms of this boy may be ineffective?",
      o: ["Mismatch repair", "Base excision repair", "Nucleotide excision repair", "Homology-directed repair", "Non-homologous end joining"],
      a: 2,
      ex: "This is the GE II opening case: severe sunburn after little sunlight because DNA repair fails (GE II slide p.2). UV light makes pyrimidine dimers, bulky lesions that are fixed by nucleotide excision repair (p.23). Mismatch repair fixes replication errors (p.24)." },
    { id: "G15", src: "AC78", core: false,
      q: "Which of the following is correct about DNA repair?",
      o: ["DNA damaged by chemicals cannot be repaired.", "Insertion mutation can be repaired using nucleotide excision repair.", "Replication errors can be repaired by mismatch repair.", "Heavily damaged DNA can be repaired in the proofreading by DNA polymerase II.", "Non-homologous end joining has more accuracy than homologous recombination."],
      a: 2,
      ex: "Mismatch repair works during DNA replication: it recognises the wrong base on the new (unmethylated, nicked) daughter strand, cuts it out and resynthesises it from the old strand (GE II slide p.24). Chemical damage is repaired (e.g. BER/NER), and NHEJ is fast but error-prone while homologous recombination is accurate (GE I slides p.14–17)." }
]);

CVS.after("G-C5", [
    { id: "G16", src: "AC78 · AC79", core: false,
      q: "Which of the following is true about gene recombination?",
      o: ["Crossing over during mitosis only.", "Gene recombination is a main part of nucleotide excision repair.", "V(D)J recombination in B lymphocytes creates antibodies.", "A plasmid could be formed by transferring bacterial genes into the human genome.", "Gene recombination makes chromosomes more stable and reactive."],
      a: 2,
      ex: "V(D)J recombination in B cells generates B-cell receptors and antibodies (in T cells it generates T-cell receptors, not antibodies) (GE I slide p.16). Crossing over happens in meiosis, and NER is an excision–resynthesis pathway, not recombination." },
    { id: "G17", src: "AC75–79", core: false,
      q: "What is the most common cancer resulting from abnormal homologous recombination repair?",
      o: ["Skin cancer", "Lymphoma", "Colon cancer", "Breast cancer", "Neurological degeneration"],
      a: 3,
      ex: "BRCA1/2 help load RAD51 for homologous recombination; loss of BRCA function impairs accurate DSB repair and is associated with breast/ovarian cancer (GE I slide p.12). Skin cancer is the picture of failed UV-damage repair (NER), not HR (GE II slide p.2)." }
]);

CVS.after("R-C1", [
    { id: "R11", src: "AC78", core: false,
      q: "Which of the following incorrectly matches trans-acting factor with its function?",
      o: ["Repressor has a negative effect on gene expression.", "Activator binds to promoter to turn on gene expression.", "Transcription factors bind to promoter and promote transcription.", "Mediator acts as a transcriptional coactivator that allows activator to communicate with RNA polymerase and transcription factor.", "Repressor binds to an operator sequence to turn off gene expression."],
      a: 1,
      ex: "General transcription factors bind the promoter, while activators bind enhancers, which can lie far (~10 kb) from the gene, and reach RNA polymerase through Mediator (GE III slide p.5; GE V slide p.25). Repressors inhibit expression, and in prokaryotes they bind the operator." },
    { id: "R12", src: "AC79", core: false,
      q: "A 5-year-old boy has been diagnosed with Duchenne muscular dystrophy. Genetic analysis shows that the gene for muscle dystrophin has a mutation in its promoter region. Which of the following defect is most likely to be affected by this mutation?",
      o: ["Initiation of transcription", "Termination of transcript", "Capping of mRNA", "Splicing of mRNA", "Tailing of mRNA"],
      a: 0,
      ex: "The promoter guides the direction of transcription and is where RNA polymerase and transcription factors bind to initiate it (GE III slides p.5–6). A promoter mutation therefore changes the amount of RNA made (p.17), not capping, splicing or tailing." }
]);

CVS.after("R-C2", [
    { id: "R13", src: "AC78", core: false,
      q: "Which of the following is the component of coding mRNA in cytosol of eukaryotic cells?",
      o: ["snRNA", "miRNA", "Intron", "Poly A tail", "Anticodon"],
      a: 3,
      ex: "Mature eukaryotic mRNA leaving the nucleus carries a 5′ m7G cap and a 3′ poly A tail, which stabilizes it and helps it bind the ribosome; introns have already been spliced out in the nucleus (GE III slides p.13–14). snRNA and miRNA are separate RNAs, and the anticodon belongs to tRNA." },
    { id: "R14", src: "AC79", core: false,
      q: "Which statement is correct regarding mRNA processing in eukaryotes?",
      o: ["Cleaves the 5′ end of the mRNA to add an amino acid corresponding to the bases at the 5′ end", "Adding 5-methylguanosine at the 3′ end of the mRNA", "Cleaving and degradation of transcribed spacers by endonucleases", "The replacement of bases at the 3′ end to be \"CCA\"", "Splicing of introns and joining of exons by spliceosome"],
      a: 4,
      ex: "Eukaryotic mRNA processing is 5′ capping with 7-methylguanosine, 3′ polyadenylation and splicing, in which the spliceosome removes introns as a lariat and joins exons (GE III slides p.13–14). The cap goes on the 5′ end; spacer removal is rRNA processing and the CCA end belongs to tRNA." },
    { id: "R15", src: "AC78", core: false,
      q: "Which is incorrect about reverse transcription?",
      o: ["mRNA acts as a template", "gDNA-cDNA hybrid forms intron loops", "Reverse transcriptase requires poly A primer", "Reverse transcription generates complementary DNA", "Reverse transcriptase is an RNA-dependent DNA polymerase"],
      a: 2,
      ex: "Reverse transcriptase is an RNA-dependent DNA polymerase that copies mRNA into complementary DNA (cDNA). Its primer is an oligo dT DNA primer that pairs with the mRNA poly A tail, so the primer is not poly A. Because cDNA has no introns, a gDNA–cDNA hybrid leaves the introns as loops (GE III slide p.16)." }
]);

CVS.after("R-C3", [
    { id: "R16", src: "AC78", core: false,
      q: "Which of the following examples best describes degeneracy?",
      o: ["Inosine (I) can bind with either uracil or cytosine.", "The first two bases of a codon alone can determine the amino acid of the peptide.", "Inosine is the base in the first position of an anticodon.", "One amino acid can pair with more than one codon.", "One codon can pair with more than one amino acid."],
      a: 3,
      ex: "Degeneracy means multiple codons can encode the same amino acid: 61 codons specify only 20 amino acids (GE IV slides p.5, 7). Inosine pairing at the anticodon first position is wobble base pairing, which explains how one tRNA reads several codons. One codon never codes for more than one amino acid." },
    { id: "R17", src: "AC79", core: false,
      q: "A DNA template strand with the base sequence 5′–TGC–3′ is going through the process of transcription. Which anticodon is able to complement with the mRNA strand transcribed?",
      o: ["3′–CGT–5′", "3′–CGU–5′", "3′–ACG–5′", "3′–UCG–5′", "3′–UGC–5′"],
      a: 1,
      ex: "RNA polymerase reads the template 3′→5′ and makes RNA 5′→3′ (GE III slide p.4): template 5′-TGC-3′ gives mRNA 5′-GCA-3′. The anticodon pairs antiparallel with the codon (GE IV slide p.7), so it reads 3′-CGU-5′ (RNA has U, not T), the same bases as the template strand with U for T." }
]);

CVS.after("R-C4", [
    { id: "R18", src: "AC79", core: false,
      q: "A 30-year-old man comes to the hospital with signs of anemia. After analyzing the amino acid sequence of the beta globin chain of hemoglobin, his beta globin chain has 188 amino acids instead of the usual 147 amino acids. Which mutation may be the cause of this phenotypic change? <span class=\"muted\">(A codon chart was given in the exam.)</span>",
      o: ["UAA → CAA", "UGA → UAG", "GGA → UGA", "CUU → CUA", "UAU → AAU"],
      a: 0,
      ex: "A longer protein means the stop codon was lost. UAA, UAG and UGA are stop codons recognised by release factors (GE IV slides p.5, 11); UAA → CAA (Gln) turns the stop into a sense codon, so translation reads on into the 3′ UTR until the next stop. UGA → UAG is still a stop, GGA → UGA creates an early stop (shorter chain), and the others are missense or silent changes." },
    { id: "R19", src: "AC76", core: false,
      q: "Which of the following is incorrect about chaperones?",
      o: ["Found mainly in heat shock protein families.", "Bind to hydrophobic regions of unfolded protein.", "Quality check mechanism of protein that are misfolded.", "Mostly involve ATPase activity.", "Found only in the ER lumen."],
      a: 4,
      ex: "Chaperones are mainly heat-shock proteins: newly made proteins fold with Hsp70 and, if folding goes wrong, Hsp60 helps correct it (GE IV slide p.15). They work wherever proteins are made or imported, so they are not limited to the ER lumen." }
]);

CVS.after("C-C1", [
    { id: "C7", src: "AC78", core: false,
      q: "Which of the following occurs when E. coli is transferred from catabolite repression to a high glucose medium?",
      o: ["cAMP increase / CAP-cAMP complex increase / transcription activated", "cAMP increase / CAP-cAMP complex increase / transcription repressed", "cAMP increase / CAP-cAMP complex decrease / transcription activated", "cAMP decrease / CAP-cAMP complex decrease / transcription activated", "cAMP decrease / CAP-cAMP complex decrease / transcription repressed"],
      a: 4,
      ex: "When glucose is present, cAMP falls, so too little CAP–cAMP forms to help RNA polymerase bind the lac promoter, and transcription stays off or very low (GE V slides p.13–14)." }
]);

CVS.after("C-C2", [
    { id: "C8", src: "AC79", core: false,
      q: "You designed a transgenic human beta-globin gene to be edited into mice. You included all of the exons including the 3′ and 5′-related areas in the designed gene. However, when the gene is edited into mice, the transcriptional activity of the human beta-globin gene is 10-times higher than the endogenous mice beta-globin gene. Which part is mismatch from transgenic gene, thereby explaining the reducing transcription?",
      o: ["Silencer", "Promoter", "Enhancer", "mRNA splicing", "mRNA capping"],
      a: 0,
      ex: "Silencers bind repressors and inhibit transcription, and like enhancers they can sit about 10 kb up- or downstream of the start site (GE V slide p.25). A construct carrying only the exons and nearby 5′/3′ regions can miss this distant silencer, so the transgene is transcribed more than the native gene. Splicing and capping act after transcription.",
      flag: "Stem wording recalled garbled: the scenario is a 10-times higher transcription, yet the last line says \"explaining the reducing transcription\". Read it as \"which element that normally reduces transcription is missing from the transgene?\", which gives silencer (GE V slide p.25)." },
    { id: "C9", src: "AC78", core: false,
      q: "Which of the following is not an outcome of epigenetics?",
      o: ["Heterochromatin and euchromatin", "DNA repair and recombination", "Histone remodeling", "X inactivation", "DNA methylation"],
      a: 1,
      ex: "Epigenetics changes gene expression without changing the DNA sequence, through DNA methylation, noncoding RNA and histone modification, which set chromatin as condensed heterochromatin or open euchromatin; the inactive X (Barr body) is facultative heterochromatin (GE V slides p.27–30; Organelles slides p.13). DNA repair and recombination act on the DNA sequence itself." },
    { id: "C10", src: "AC79", core: false,
      q: "Which statement is correct?",
      o: ["Epigenetics is an irreversible process of DNA modification", "DNA methylation is the process of removing the methyl group from the DNA", "Genes in the euchromatin area are more active than genes in the heterochromatin area", "DNA acetylation always causes gene inactivation", "Epigenetic procedures aren’t involved in cell differentiation"],
      a: 2,
      ex: "Euchromatin is less condensed and accessible to transcription factors, so its genes are transcriptionally active; heterochromatin is condensed and inactive (GE V slide p.27). DNA methylation adds methyl groups, and it is histone acetylation that loosens chromatin and turns genes on (GE V slides p.26–30).",
      flag: "AC75–79 key highlights no answer for this item; C is the only statement that matches GE V slide p.27." }
]);

CVS.after("C-C3", [
    { id: "C11", src: "AC78", core: false,
      q: "A 40-year-old patient had butterfly rash on her face. She complained of having fatigue, fevers and pain in the joints. She was diagnosed with Systemic Lupus Erythematosus (SLE), which is caused by production of autoantibodies to U1 snRNP. Which of the following processes is affected in this patient?",
      o: ["RNA processing", "Translation", "Transcription", "mRNA degradation", "mRNA transport"],
      a: 0,
      ex: "snRNPs (\"snurps\") are the small nuclear ribonucleoproteins of the spliceosome, which removes introns (GE III slide p.14; Protein Sorting slide p.13). GE V slide p.33 lists SLE (autoantibodies to U1 snRNP) under defects of RNA processing." }
]);

CVS.after("C-C4", [
    { id: "C12", src: "AC78", core: false,
      q: "A 20-year-old man had pale skin and brittle nails. He complained of experiencing extreme fatigue, chest pain and fast heartbeat. He was diagnosed with iron deficiency. How will cells in his body respond to iron deficiency?",
      o: ["Increase transcription of ferritin", "Increase translation of ferritin", "Decrease degradation of transferrin mRNA", "Decrease transcription of transferrin mRNA", "Decrease polyadenylation of transferrin mRNA"],
      a: 2,
      ex: "Iron is controlled after transcription by IRE-BP (GE V slides p.41–43). With low iron, IRE-BP binds the IREs of transferrin-receptor (TfR) mRNA and protects it from degradation, so more TfR is made to take up iron; it also blocks translation of ferritin mRNA, so less iron is stored.",
      flag: "Recalled option C says \"transferrin mRNA\"; GE V slide p.41 regulates transferrin-receptor (TfR) mRNA, so read C as TfR mRNA." },
    { id: "C13", src: "AC79", core: false,
      q: "A mutation causes loss of function of the iron regulatory element-binding protein (IRE-BP), which affects the transferrin-receptor mRNA (TfR) in which way?",
      o: ["Decreases stability of mRNA", "Increases mRNA degradation when high iron", "Decreases mRNA degradation when high iron", "Increases mRNA degradation when low iron", "Decreases mRNA degradation when low iron"],
      a: 3,
      ex: "IRE-BP binds TfR mRNA only when iron is low, shielding its AU-rich 3′ UTR from degradation (GE V slide p.41). With IRE-BP lost, TfR mRNA is degraded even when iron is low. At high iron IRE-BP is off anyway, so nothing changes there." }
]);

CVS.after("P-C1", [
    { id: "P8", src: "AC76 · AC77", core: false,
      q: "Which of the following has a nuclear localization signal?",
      o: ["Ribosome 60S", "Histone deacetylase", "Peptidyl transferase", "Aminoacyl-tRNA synthetase", "Aconitase"],
      a: 1,
      ex: "Proteins that work in the nucleus, such as histones and transcription factors, carry an NLS rich in positively charged amino acids and enter through the nuclear pore (Protein Sorting slide p.14). Histone deacetylase acts on histones in the nucleus; peptidyl transferase and aminoacyl-tRNA synthetase work in cytosolic translation, and the 60S subunit is exported from the nucleus. AC77 asked which protein uses the pore with FG-repeat domains, keyed helicase, also a nuclear protein." },
    { id: "P9", src: "AC76", core: false,
      q: "Which of the following facilitates the transportation of exportin into nucleus?",
      o: ["Binding with Ran-GTP", "Binding with Ran-GDP", "Binding with Ran-GAP", "Interacting with FG repeat sequence", "All are incorrect"],
      a: 3,
      ex: "Importins and exportins cross the nuclear pore by interacting with the FG-repeat (low-complexity) domains of the channel nucleoporins (Protein Sorting slide p.13). Exportin binds Ran-GTP together with its cargo inside the nucleus for export, and returns to the nucleus empty, without Ran-GTP (p.16)." },
    { id: "P10", src: "AC77", core: false,
      q: "Which organelle synthesizes proteins for peroxisomes?",
      o: ["Mitochondria", "Golgi body", "RER", "SER", "Free ribosome"],
      a: 4,
      ex: "Peroxisomal enzymes are made on free ribosomes in the cytosol and imported by gated transport, so when Pex proteins are mutated the newly made enzymes stay in the cytosol and are degraded (Protein Sorting slides p.12, 22, 29)." }
]);

CVS.after("P-C2", [
    { id: "P11", src: "AC76 · AC78", core: false,
      q: "Which of the following proteins is post-translationally transported?",
      o: ["Lysosomal protein", "Mitochondrial protein", "Extracellular protein", "Integral membrane protein", "Endoplasmic reticulum protein"],
      a: 1,
      ex: "Mitochondrial proteins are finished in the cytosol and then imported unfolded through TOM/TIM (Protein Sorting slides p.24–25, 29). Secretory (extracellular), lysosomal, ER and plasma-membrane proteins enter the ER co-translationally via SRP (p.26–28). AC78 asked which transmembrane protein is produced in the cytosol, keyed mitochondrial protein.",
      flag: "AC75–79 key highlights both B and C. Extracellular (secretory) proteins enter the ER co-translationally (Protein Sorting slides p.26, 28), so only B is kept." },
    { id: "P12", src: "AC76", core: false,
      q: "Which of the following is correct about protein targeting to mitochondria?",
      o: ["It is co-translationally transported.", "Matrix targeting sequence is cleaved by matrix protease.", "It is translocated via preformed pore.", "Protein translocons are only located on outer membrane.", "It is properly folded before transported to mitochondria."],
      a: 1,
      ex: "The precursor binds import receptors, crosses TOM in the outer membrane and TIM23 in the inner membrane, and its signal sequence is then cut off by signal peptidase in the matrix (Protein Sorting slide p.25). Import is post-translational and the protein is unfolded; transport of folded proteins through pores is gated transport into the nucleus or peroxisome (p.29)." },
    { id: "P13", src: "AC77", core: false,
      q: "Which protein is co-translationally transported?",
      o: ["Protein related to plasmalogen", "Protein targeting mitochondrial matrix", "Na⁺–glucose cotransport protein", "Protein that carries intermembrane space-targeting sequence", "Extracellular protein that goes through exocytosis"],
      a: [2, 4],
      ex: "Proteins that go into the ER lumen (secretory proteins, lysosomal enzymes) or stay in the ER membrane (channels/carriers such as SGLT, receptors) are inserted co-translationally via SRP and the translocon (Protein Sorting slides p.26–28). Plasmalogen synthesis is a peroxisome job and mitochondrial proteins are imported after translation (p.22, 24–25)." }
]);

CVS.after("P-C3", [
    { id: "P14", src: "AC78", core: false,
      q: "Which of the following is not required in transport from cis-Golgi apparatus to endoplasmic reticulum lumen?",
      o: ["Microtubule", "Vesicle", "Dynein", "KDEL sequence", "COP II"],
      a: [2, 4],
      ex: "Golgi → ER (retrograde) vesicles are coated with COPI; COPII coats ER → Golgi vesicles (Protein Sorting slide p.38). Over long distances vesicles ride microtubules with kinesin toward the plus end or dynein toward the minus end (p.42). The Golgi sits near the nucleus at the cell centre (Organelles slide p.26) and dynein moves cargo toward the centre (Cytoskeleton slide p.31), so carriers going out from the Golgi to the ER use kinesin, not dynein." }
]);

CVS.after("P-C5", [
    { id: "P15", src: "AC76 · AC77 · AC78", core: false,
      q: "What is the direct effect of the botulinum toxin?",
      o: ["Cleave SNARE protein", "Cleave coat protein", "Destroy acetylcholine", "Inhibit sodium channel", "Inhibit ATP hydrolysis"],
      a: 0,
      ex: "Botulinum toxin is a protease that cleaves SNARE proteins, so synaptic vesicles cannot dock and fuse to release acetylcholine (Protein Sorting slides p.43–46). AC77 asked which process is directly affected (vesicle tethering and docking) and AC78 recalled the answer as docking of v-SNARE and t-SNARE." }
]);

CVS.after("Y-C1", [
    { id: "Y11", src: "AC76", core: false,
      q: "Which of the following statements is incorrect?",
      o: ["Contractile ring is composed mainly of microfilament", "Microtubule polymerization/depolymerization are essential for DNA replication process", "To activate Cdk protein, it depends on cyclin interaction and phosphorylation of Cdk complex", "Sister chromatids are formed during the DNA replication process and will be separated from one another only during the early anaphase", "All of the statements are true"],
      a: 1,
      ex: "Chromosomes are duplicated in S phase by DNA replication, which needs no microtubules; microtubule dynamics are needed later for the mitotic spindle (Cell Cycle slides p.4, 15). The contractile ring is actin and myosin (p.19), and Cdks need cyclin binding plus activating phosphorylation by CAK (p.22–23)." },
    { id: "Y12", src: "AC76", core: false,
      q: "Which of the following will most likely happen if cells undergo continuous mitotic cell division without cytokinesis?",
      o: ["Cells show cancerous property.", "Cells have fewer chromosomes.", "Cells have multiple nuclei.", "Cells have a large nucleus area.", "Cells will undergo apoptosis."],
      a: 2,
      ex: "Mitosis splits the duplicated chromosomes into two daughter nuclei, and cytokinesis then divides the cytoplasm (Cell Cycle slides p.4, 19). Without cytokinesis each round adds nuclei to the same cytoplasm, giving a multinucleated cell." }
]);

CVS.after("Y-C2", [
    { id: "Y13", src: "AC76", core: false,
      q: "What is correct regarding p16?",
      o: ["It is a normal gene that can slow down the cell division.", "It helps cells escape from the cell cycle when terminally differentiated.", "It can be inhibited by an expression of APC/C gene by the process of ubiquitination.", "It can be stimulated by a phosphorylation of Rb protein by G1-Cdk in response to extracellular mitogens.", "It is essential for transcription of genes that lead to cell cycle arrest or apoptosis in response to cell stress such as DNA damage."],
      a: 0,
      ex: "p16 is a CKI that suppresses G1-Cdk activity in G1, so it slows cell division (Cell Cycle slides p.25, 30). The other statements describe other proteins in the p.30 table: p27 (withdrawal on terminal differentiation), E2F (stimulated when G1-Cdk phosphorylates Rb) and p53 (transcription in response to DNA damage).",
      flag: "AC75–79 key marks E, but E describes p53 (\"promotes transcription of p21 in response to DNA damage or other cell stress\", Cell Cycle slide p.30). The same table lists p16 as a CKI that suppresses G1-Cdk activity, so a is set to A." },
    { id: "Y14", src: "AC76", core: false,
      q: "M-cyclin is dramatically reduced during telophase. This event happens because of the activation/inactivation of which of the following proteins?",
      o: ["Activation of Wee1", "Activation of Cdc20", "Inactivation of securin", "Inactivation of cyclin A", "Phosphorylation of Cdk1"],
      a: 1,
      ex: "APC/C ubiquitinates securin and M-cyclins for destruction at the exit from mitosis, and Cdc20 is the APC-activating subunit switched on at the metaphase-to-anaphase transition (Cell Cycle slides p.29–30). Wee1 phosphorylation only inhibits Cdk activity; it does not destroy cyclin." },
    { id: "Y15", src: "AC78", core: false,
      q: "Which of the following does not induce cells to enter S-phase?",
      o: ["Activation of Cdk4/6", "Degradation of p16", "Phosphorylation of Rb", "Ubiquitination of cyclin B", "Mitogen-induced Myc"],
      a: 3,
      ex: "Mitogens activate G1-Cdk (Cdk4/6); p16 normally suppresses G1-Cdk, and G1-Cdk phosphorylates Rb to free E2F, which turns on S-phase genes (Cell Cycle slides p.24–27, 30); Myc is a growth-promoting oncogenic protein (p.31). Ubiquitination of cyclin B (M-cyclin) by APC/C happens at the exit from mitosis (p.30)." },
    { id: "Y16", src: "AC78", core: false,
      q: "Which of the following inhibits cells from passing the G1/S checkpoint?",
      o: ["DNA damage", "Unreplicated DNA", "Re-replicated DNA", "Unattached chromosome", "Defect in spindle fiber assembly"],
      a: 0,
      ex: "The G1/S checkpoint stops entry into S phase when the environment is unfavourable or DNA is damaged; unreplicated DNA is checked at G2/M, and spindle-assembly defects or unattached chromosomes block the metaphase-to-anaphase transition (Cell Cycle slides p.20, 26)." }
]);

CVS.after("Y-C3", [
    { id: "Y17", src: "AC76", core: false,
      q: "Which protein is overly expressed in malignant tumors?",
      o: ["Rb protein", "Wee1", "Cyclin D", "CKI", "p21"],
      a: 2,
      ex: "Oncogenic proteins that drive division, such as cyclins, Cdks and E2F, are the ones overexpressed in tumours, while Rb, Wee1 and CKIs such as p21 are tumour suppressors that brake the cycle (Cell Cycle slide p.31). Cyclin D is the G1 cyclin." },
    { id: "Y18", src: "AC77 · AC78", core: false,
      q: "Mutations that activate __________ cause an excessive increase in normal functions of encoded proteins or completely new functions (gain-of-function) that promote tumorigenesis. Choose the most appropriate word to fill in the blank.",
      o: ["Oncogene", "Tumor suppressor gene", "Retinoblastoma protein", "Cyclin-dependent kinase inhibitor", "Phosphatase and tensin homolog (PTEN) gene"],
      a: 0,
      ex: "Proto-oncogenes become oncogenes through gain-of-function mutations that over-drive division, whereas tumour suppressors (Rb, CKIs, PTEN) cause cancer by loss of function (Cell Cycle slide p.31). AC78 asked the same thing as a direct question." }
]);

CVS.after("Y-C4", [
    { id: "Y19", src: "AC77", core: false,
      q: "Which one is CORRECT about meiosis I?",
      o: ["Sister chromatids are similar to each other.", "Crossing over occurs during metaphase I.", "This procedure separates sister chromatids.", "This procedure reduces the number of chromosomes from diploid to haploid.", "Chromosomes arrange at the middle of the cell independently of homologous chromosomes."],
      a: 3,
      ex: "In meiosis I, homologous maternal and paternal chromosomes pair (with crossing over) before lining up at the metaphase plate and are then separated, halving the chromosome number from diploid to haploid; sister chromatids separate only in meiosis II (Cell Cycle slides p.33–34). Independent line-up of each chromosome is a feature of mitosis." }
]);

CVS.after("T-C1", [
    { id: "T14", src: "AC78", core: false,
      q: "A child presented with symptoms of COVID-19 but tested negative with a SARS-CoV-2 antigen test kit. Her mother, whom she contacted closely for the last few days, already tested positive for COVID-19. The most reliable technique for COVID-19 diagnosis in this patient involves which of the following procedures?",
      o: ["Detection of protein by fluorescent antibodies", "Cutting of SARS-CoV-2 DNA by restriction enzymes", "Conversion of mRNA to cDNA", "Gel electrophoresis", "Southern blotting"],
      a: 2,
      ex: "SARS-CoV-2 is an RNA virus, so it is detected by RT-PCR: reverse transcriptase first converts the RNA into cDNA, which PCR then amplifies (GE III slide p.16 clinical pearl; MT I slide p.11). Antigen tests detect viral protein and missed the infection here; the virus has no DNA to cut, and Southern blotting detects DNA." }
]);

CVS.after("T-C2", [
    { id: "T15", src: "AC76 · AC77", core: false,
      q: "Which of the following is the most proper method to compare 500 genes between normal and cancer cells?",
      o: ["Microarray", "Quantitative PCR", "Southern blot", "RT-PCR", "ELISA"],
      a: 0,
      ex: "DNA microarrays compare expression of many genes at once: cDNA from the two samples is labelled with different fluorophores, hybridized to the spotted slide and scanned (MT I slide p.24). qPCR and RT-PCR suit a few genes, Southern blot detects DNA and ELISA detects proteins. AC76 also asked how to compare the RNA activity from two sources (DNA microarray), and AC77 asked the advantage of DNA microarrays: comparing cDNA under two physiological conditions to see expression patterns." },
    { id: "T16", src: "AC76", core: false,
      q: "Which of the following is used to detect novel point mutation?",
      o: ["Western blot", "Dot blot", "ELISA", "TUNEL assay", "Next-generation sequencing"],
      a: 4,
      ex: "A new (unknown) point mutation can only be found by reading the DNA sequence, and NGS sequences DNA at high output (MT I slides p.25–29). Western blot and ELISA detect proteins, a dot blot needs a known probe, and TUNEL detects DNA fragmentation in apoptosis." }
]);

CVS.after("T-C3", [
    { id: "T17", src: "AC77 · AC78", core: false,
      q: "The tissue is frozen and crushed by mortar and pestle. Then the processed tissue is placed in buffer containing proteinase K and SDS. Which are types of cell extract preparation?",
      o: ["Physical", "Physical and chemical", "Physical and enzymatic", "Chemical and enzymatic", "Physical, chemical and enzymatic"],
      a: 4,
      ex: "Cell extract preparation uses physical methods (tissue grinder, homogenizer: here freezing and mortar-and-pestle), chemical methods (detergents such as Triton X or SDS) and enzymatic methods (protease, lipase, etc.: here proteinase K) (MT I slides p.2). This protocol uses all three." },
    { id: "T18", src: "AC76", core: false,
      q: "Which is the most cost-effective method to separate nucleus and organelles?",
      o: ["Differential centrifugation", "Gel filtration", "Ion exchange chromatography", "Liquid gas chromatography", "2D electrophoresis"],
      a: 0,
      ex: "Differential centrifugation spins the homogenate repeatedly at stepwise higher speeds, pelleting large, heavy components (nuclei) first and smaller organelles later (MT I slides p.3–4). Chromatography and electrophoresis separate molecules, not organelles." },
    { id: "T19", src: "AC75 · AC76 · AC78 · AC79", core: false,
      q: "A partially purified cell extract consists of mitochondria (1.19 g/cm³), lysosome (1.12 g/cm³), and peroxisome (1.23 g/cm³). If a researcher wants to purify lysosome by using density gradient centrifugation, which of the following fractions should be collected? <span class=\"muted\">(Tube in the exam picture: fraction A at the top, B in the middle, C at the bottom.)</span>",
      o: ["Fraction A", "Fraction B", "Fraction C", "Between fraction A and B", "Between fraction B and C"],
      a: 0,
      ex: "In density gradient centrifugation each component moves until it reaches medium of its own density and stops as a band (MT I slides p.5). Lysosomes are the least dense (1.12), so they band highest (fraction A), then mitochondria (1.19, B) and peroxisomes (1.23, C) at the bottom." },
    { id: "T20", src: "AC75 · AC76 · AC77", core: false,
      q: "To separate protein B out, which of these processes should be used? <span class=\"muted\">(A: 540 kDa, −4 charged; B: 300 kDa, +3 charged; C: 320 kDa, 0 charged)</span>",
      o: ["Gas liquid chromatography", "Agarose gel electrophoresis", "Paper chromatography", "Ion exchange chromatography", "Gel filtration chromatography"],
      a: 3,
      ex: "B (300 kDa) and C (320 kDa) are too close in size for gel filtration, but B is the only positively charged protein, so it binds a cation exchanger while A (−4) and C (0) flow through (MT I slides p.31 ion-exchange chromatography)." },
    { id: "T21", src: "AC75 · AC76 · AC78", core: false,
      q: "Which process differentiates protein by subunits and size?",
      o: ["Denaturing PAGE", "Isoelectric focusing", "Agarose gel electrophoresis", "Non-denaturing PAGE", "Differential centrifugation"],
      a: 0,
      ex: "Denaturing (SDS-) PAGE unfolds proteins and coats them with SDS so they separate by molecular weight; multimeric proteins split into their subunits (MT I slides p.36). Native PAGE keeps shape and charge, isoelectric focusing separates by pI. AC76 and AC78 asked \"which property can be distinguished via SDS-PAGE?\" with the answer molecular weight." }
]);

CVS.after("T-C4", [
    { id: "T22", src: "AC76", core: false,
      q: "In the gene cloning process, if a researcher wants to insert an 8,000 bp DNA fragment into a host cell, which of the following vectors should be used?",
      o: ["Plasmid", "Bacteriophage", "Cosmid", "Bacterial artificial chromosome vector", "Yeast artificial chromosome vector"],
      a: 0,
      ex: "E. coli plasmids (circular dsDNA) are the most frequently used vectors in recombinant DNA work (MT II slide p.9), and an 8 kb fragment fits a plasmid. YACs and BACs are reserved for large DNA fragments (MT II slide p.16)." },
    { id: "T23", src: "AC77", core: false,
      q: "Put the procedure of producing recombinant genes in order.<br><span class=\"muted\">I. Removing plasmid DNA from bacterial cell<br>II. Cleaving plasmid DNA using restriction enzyme<br>III. Transferring the recombinant DNA into bacteria<br>IV. Binding of target DNA to plasmid DNA by hydrogen bond<br>V. Forming phosphodiester bond using DNA ligase</span>",
      o: ["III, I, II, IV, V", "II, I, V, IV, III", "I, II, IV, V, III", "V, IV, II, III, I", "I, IV, V, II, III"],
      a: 2,
      ex: "Isolate the plasmid, cut it with a restriction enzyme, let the target fragment’s sticky ends base-pair with the vector, seal the backbone with DNA ligase, then transform the recombinant plasmid into bacteria and select (MT II slides p.7–9)." }
]);
