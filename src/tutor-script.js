/* English recording script for the Cell Biology tutor deck: 5-video plan, per-section opening + 5–8 "Understand it: the 80%" points,
   and a SAY line for every concept card and every core question. */
window.TUTOR_SCRIPT = {
  plan: [
    ["Video 1", ["M", "E", "O"], "Foundations: Macromolecules of Life, Chemical Foundation &amp; Enzymes (Glycine pI, kcat, inhibitors), and Organelle Structure (mitochondria, RER/Golgi, M6P, peroxisomes).", "40&#8211;50 min"],
    ["Video 2", ["B", "K"], "Membranes &amp; Mechanics: Lipid asymmetry (PS/flippase), Membrane Transport &amp; Case 1 (Omeprazole, ORS/GLUT2, TTX, Cholera/CFTR), and Cytoskeleton (motors, cilia, EBS, crawling).", "35&#8211;45 min"],
    ["Video 3", ["S", "A"], "Cell Communication &amp; Architecture: Cell Signaling (GPCR as GEF, cAMP/PKA, RTK/Ras, PI) and Cell Adhesion, ECM &amp; Case 2 (pemphigus, claudin, selectin vs integrin, Ehlers-Danlos 1/8 math).", "35&#8211;45 min"],
    ["Video 4", ["G", "R", "C"], "Gene Expression I–V &amp; Case 3.2: Chromatin, Replication &amp; Repair (BER/NER/HR), Transcription/Splicing/Translation (HbE, Kozak, proteasome), α-Thalassemia gap-PCR, and Gene Control (lac operon, epigenetics, IRE-BP).", "50&#8211;60 min"],
    ["Video 5", ["P", "Y", "T"], "Trafficking, Division &amp; Tools: Protein Sorting (gated PEX, TOM, COPII, PCSK9/CME, retrograde), Cell Cycle &amp; Death (G0, Palbociclib, Rb–E2F, Taxol, Meiosis I), and Molecular Technology I–II (RT-qPCR, RFLP, PacBio, IEC, ELISA, CRISPR/Cas9).", "45&#8211;55 min"]
  ],
  sec: {
    M: {
      part: "Video 1", time: "12&#8211;15 min",
      open: "Macromolecules gives you fast, reliable points if you separate prokaryote vs eukaryote rules, backbone hydrogen bonds vs side-chain ionic bonds, carbohydrate glycosidic links, and lipid insulation.",
      u: [
        "<b>Prokaryote vs eukaryote</b>: Prokaryotes have circular naked DNA (NO histones), polycistronic mRNA, and coupled transcription–translation; BOTH prokaryotes and eukaryotes form polyribosomes.",
        "<b>Secondary vs tertiary forces</b>: α-helices and β-sheets rely on backbone N–H···O=C hydrogen bonds; active-site mutations like Glu → Ala disrupt ionic salt bridges.",
        "<b>Carbohydrates &amp; GAGs</b>: Repeating sugar polymers—including heparin—are linked by glycosidic bonds; nucleic acids use 3'→5' phosphodiester bonds.",
        "<b>Lipid vs protein roles</b>: Electrical insulation (myelin) and thermal/mechanical insulation are lipid roles, whereas fasting muscle proteins still supply amino acids for hepatic gluconeogenesis.",
        "<b>Supramolecular assembly</b>: Ribosomes, chromatin, and membranes hold subunits together via non-covalent interactions."
      ],
      say: {
        "M-C1": "Start with the prokaryote-versus-eukaryote split: no nuclear wall means coupled transcription and translation, no histones—but watch out, polyribosomes exist in BOTH.",
        "M1": "Quick elimination: prokaryotes have circular DNA, polysomes, coupling, and polycistronic mRNA—only histones are missing.",
        "M2": "Flip the question around: coupling transcription and translation is uniquely prokaryotic because there is no nuclear envelope.",
        "M-C2": "Keep two bond levels straight: backbone hydrogen bonds build α-helices and β-sheets, while charged side chains like glutamate form ionic salt bridges.",
        "M4": "Inside a β-pleated sheet itself, it is always backbone hydrogen bonding.",
        "M-C3": "Don't let clinical drug names fool you: heparin is a sulfated glycosaminoglycan—a carbohydrate polymer—so it carries glycosidic bonds.",
        "M6": "Spot the polysaccharide hiding in plain sight: heparin.",
        "M-C4": "Contrast protein jobs with lipid jobs: myelin electrical insulation and fat pads belong to lipids, whereas proteins still back up blood glucose during prolonged fasting.",
        "M7": "Students often get tricked by choice E, but fasting muscle proteins truly feed gluconeogenesis—electrical and mechanical insulation is strictly a lipid function."
      }
    },
    E: {
      part: "Video 1", time: "18&#8211;22 min",
      open: "Chemical Foundation and Enzymes repeat the exact same math templates every year: Henderson–Hasselbalch on glycine, EC classes from reaction arrows, kcat = Vmax / [E]total, and the 3 reversible inhibitor signatures.",
      u: [
        "<b>Henderson–Hasselbalch &amp; glycine</b>: At pH = pKa₁ (2.34), protonated and zwitterionic glycine are 50:50; between pKa₁ and pKa₂ (pI ≈ 5.97), the zwitterion dominates.",
        "<b>β-Amyloid stacking</b>: Hydrogen bonds stabilize strands within one β-sheet, while hydrophobic interactions stack sheets together into insoluble amyloid fibrils.",
        "<b>Cofactors &amp; EC classes</b>: Apoenzyme + organic coenzyme (e.g., vitamin B1) = holoenzyme; H₂O cleavage = Hydrolase (arginase); NADPH redox = Oxidoreductase.",
        "<b>Michaelis–Menten math</b>: Read Vmax from the plateau (2 × velocity at Km) and divide by [E]total to get kcat (AC81: 3000/3 = 1000 s⁻¹; AC82: 3000/5 = 600 s⁻¹).",
        "<b>Reversible inhibition</b>: Competitive raises Km only; pure noncompetitive lowers Vmax only; uncompetitive binds ES only and lowers BOTH Vmax and Km."
      ],
      say: {
        "E-C1": "Pair the Henderson–Hasselbalch equation with glycine's two pKa values—and separate intra-sheet H-bonds from inter-sheet hydrophobic stacking in β-amyloid.",
        "E1": "Average 2.34 and 9.60 to get pI ≈ 5.97—so 5.86 puts almost all glycine in the zwitterion state.",
        "E2": "The instant pH equals pKa₁ (2.34), think 50:50 split between the fully protonated form and the zwitterion.",
        "E3": "Careful contrast with M4: stacking multiple β-sheets into amyloid fibrils is driven by hydrophobic interactions.",
        "E-C2": "Enzymes lower activation energy only; remember vitamin-derived organic helpers like B1 are coenzymes, and match the reaction arrow to its EC class.",
        "E4": "Vitamin B1 becomes TPP—classic organic coenzyme turning an apoenzyme into a holoenzyme.",
        "E6": "See H₂O entering to split arginine into urea and ornithine? Cleavage with water is always a hydrolase.",
        "E-C3": "Walk through the interactive kinetics solver here—both AC81 and AC82 reuse the exact same velocity table and only change [E]total.",
        "E8": "Plateau Vmax is 3,000 mM/sec, divided by 3 mM enzyme gives a turnover number of 1,000 sec⁻¹.",
        "E-C4": "Own the three-row inhibitor table: competitive shifts Km up, noncompetitive drops Vmax, and uncompetitive locks onto ES to drop both.",
        "E10": "ES-only binding plus drops in both Vmax and Km uniquely identifies an uncompetitive inhibitor.",
        "E-C5": "Wrap up with physiological control: isozymes for tissue tuning, irreversible proteolysis for zymogens, and sigmoidal allostery."
      }
    },
    O: {
      part: "Video 1", time: "10&#8211;13 min",
      open: "Organelles tests clean structure-to-function pairings: cholesterol's dual fluidity buffer, mitochondria for ATP and apoptosis, SER/SR for muscle calcium, Golgi for plasma-cell secretion and M6P tagging, and peroxisomes for VLCFAs.",
      u: [
        "<b>Membrane classes &amp; cholesterol</b>: Double-membrane (nucleus, mitochondria), single-membrane (ER, Golgi, lysosome, peroxisome), non-membranous (nucleolus, ribosome, proteasome, centrosome); cholesterol buffers fluidity at both cold and hot temperatures.",
        "<b>Mitochondria</b>: Cristae/matrix generate ~90% of ATP; outer-membrane BAX/BAK releases cytochrome c to assemble the apoptosome.",
        "<b>RER, SER (SR) &amp; Golgi</b>: SER becomes sarcoplasmic reticulum storing Ca²⁺ in muscle; antibody-secreting plasma cells amplify both RER and Golgi.",
        "<b>Lysosomes &amp; M6P</b>: Precursor acid hydrolases receive their M6P tag in the cis-Golgi (missing in I-cell disease); glucocerebrosidase deficiency causes Gaucher macrophages.",
        "<b>Peroxisomes</b>: Oxidize VLCFAs and decompose toxic H₂O₂ with catalase."
      ],
      say: {
        "O-C1": "Sort every organelle by membrane count first, then lock in cholesterol as a two-way temperature buffer.",
        "O1": "Increases fluidity in the cold and decreases it in the heat—that bidirectional buffer is always cholesterol.",
        "O-C2": "Mitochondria wear two hats: ~90% of cellular ATP plus releasing cytochrome c to trigger intrinsic apoptosis.",
        "O2": "Point straight to structure B—double membrane with cristae—the mitochondrion.",
        "O-C3": "Match each ER domain to its signature cell: smooth ER stores calcium in muscle, while rough ER and Golgi explode in antibody-secreting plasma cells.",
        "O3": "Same diagram, structure D: smooth ER—called sarcoplasmic reticulum in muscle—stores Ca²⁺.",
        "O4": "Plasma cells expand both RER and Golgi; since RER is not in the options, pick Golgi with confidence.",
        "O-C4": "Remember the exact postal stamp for lysosomes: cis-Golgi adds mannose 6-phosphate (M6P).",
        "O5": "Where is M6P added? Right in the cis-Golgi—not the ER and not the lysosome.",
        "O-C5": "Flag peroxisomes for VLCFA shortening and catalase—we will come right back to peroxisomal PEX transport in Protein Sorting."
      }
    },
    B: {
      part: "Video 2", time: "20&#8211;25 min",
      open: "Cell Membrane and Case 1 tie basic transport physics directly to bedside medicine: apoptotic PS flip, omeprazole, ORS sodium-glucose cotransport, pufferfish TTX, and cholera vs cystic fibrosis.",
      u: [
        "<b>Lipid asymmetry</b>: Flippase (ATP) keeps phosphatidylserine (PS) on the inner leaflet; scramblase (Ca²⁺) flips PS outward as an apoptotic 'Eat Me' signal bound by annexin V / Tim4.",
        "<b>Passive vs active transport</b>: Simple/facilitated run downhill without ATP; primary active hydrolyzes ATP directly (H⁺/K⁺-ATPase blocked by omeprazole = antiport); secondary rides the Na⁺ gradient.",
        "<b>Polarized enterocyte &amp; ORS</b>: Apical SGLT1 (secondary active Na⁺/glucose symport) pulls glucose in; basolateral GLUT2 (facilitated uniport) exports glucose into blood.",
        "<b>Tetrodotoxin (TTX)</b>: Blocks voltage-gated Na⁺ channels (facilitated diffusion), preventing depolarization and action potentials.",
        "<b>Cholera &amp; CFTR</b>: Cholera locks Gsα-GTP ON → ↑ cAMP → opens apical CFTR Cl⁻ uniport → secretory diarrhea; defective CFTR in cystic fibrosis protects against cholera fluid loss."
      ],
      say: {
        "B-C1": "Use the memory hook: flIppase pulls phosphatidylserine Inward; during apoptosis scramblase flips PS outside as the 'Eat Me' flag.",
        "B1": "Annexin V binds exposed phosphatidylserine on the outer leaflet of apoptotic cells.",
        "B2": "Keeping PS tucked on the inner leaflet is the ATP-dependent job of flippase.",
        "B-C2": "Step through our interactive transport classifier—two questions separate every single toxin and drug in this chapter.",
        "B3": "Omeprazole blocks gastric H⁺/K⁺-ATPase: direct ATP split pumping H⁺ out and K⁺ in equals primary active antiport.",
        "B-C3": "Trace glucose across BOTH faces of the enterocyte: uphill entry on top via SGLT1, downhill exit into blood below via GLUT2.",
        "B4": "Read the exact destination in the stem—from enterocyte into the bloodstream—that is basolateral GLUT2.",
        "B-C4": "Contrast the two Case 1 toxins side by side: TTX plugs voltage-gated Na⁺ channels, while cholera locks open CFTR Cl⁻ channels.",
        "B6": "Sodium rushes downhill through a protein channel without ATP—so TTX blocks facilitated diffusion.",
        "B-C5": "Pull all of Case 1 together: why equimolar ORS works, why sugary sports drinks backfire osmotically, and why a cystic fibrosis patient resists cholera.",
        "B7": "Once PKA opens CFTR, chloride exits alone down its gradient—pure Cl⁻ uniport.",
        "B9": "Walk through both Case 1 explanations clearly: SGLT1 stays intact for 1:1 ORS, and broken CFTR stops cholera chloride secretion."
      }
    },
    K: {
      part: "Video 2", time: "15&#8211;20 min",
      open: "Cytoskeleton is a high-yield comparison table: know the three filament widths, that ALL motors burn ATP, that cilia are microtubules (not actin!), and how Arp2/3 drives crawling.",
      u: [
        "<b>Three filaments &amp; motors</b>: Actin (7 nm, ATP, myosin), intermediate filaments (10 nm, no nucleotide/motors, tensile strength), microtubules (25 nm, GTP, kinesin + / dynein −); ALL motors hydrolyze ATP.",
        "<b>Microtubules</b>: Grow from MTOC; build 9+2 motile cilia/flagella; stabilized by Taxol; neuronal MAP Tau abnormality causes Alzheimer's dementia.",
        "<b>Intermediate filaments</b>: Keratin defects cause fragile keratinocytes and skin blistering (EBS); nuclear lamin defects impair nuclear integrity and chromatin but spare cytoplasmic vesicle transport.",
        "<b>Actin arrays &amp; phalloidin</b>: Fluorescent phalloidin stains F-actin (cortex, stress fibers, pseudopodia) but NOT 9+2 microtubule cilia.",
        "<b>Cell crawling</b>: Arp2/3 nucleates branched actin at the leading edge to protrude lamellipodia, while myosin II contracts the rear."
      ],
      say: {
        "K-C1": "Start with the master comparison table and hammer one rule: tubulin uses GTP to assemble, but EVERY motor protein burns ATP to walk.",
        "K1": "Straight to choice A: motor proteins hydrolyze ATP to move along cytoskeletal tracks.",
        "K-C2": "Anchor three microtubule facts: 9+2 axonemal cilia, Taxol blocking depolymerization, and Tau stabilizing axonal microtubules.",
        "K-C3": "Intermediate filaments are nonpolar tensile ropes with no motors—keratin breaks give EBS blisters, while nuclear lamins guard the nucleus, not cytosolic vesicles.",
        "K4": "Lamins live inside the nucleus, so cytoplasmic intracellular vesicle transport is least affected.",
        "K5": "Mechanical skin blistering in basal keratinocytes points directly to the keratin intermediate filament network.",
        "K-C4": "Contrast F-actin arrays stained by phalloidin against microtubule cilia, and trace Arp2/3 branching at the leading edge.",
        "K6": "Cilia are built of 9+2 microtubules, so fluorescent phalloidin cannot stain them (flag the G-actin nuance briefly too).",
        "K7": "At the leading edge, Arp2/3 builds the branched actin mesh that pushes lamellipodia forward."
      }
    },
    S: {
      part: "Video 3", time: "15&#8211;20 min",
      open: "Cell Signaling comes down to four clean checkpoints: hydrophilic surface binding vs steroid nuclear entry, GPCR acting as a GEF (never a GAP!), RTK dimerization/autophosphorylation, and phosphatidylinositol lipids.",
      u: [
        "<b>Ligand classes</b>: Most ligands are hydrophilic and bind cell-surface receptors (triggering second messengers &amp; amplification); hydrophobic steroids travel on plasma carriers and bind intracellular/nuclear receptors.",
        "<b>GPCR–cAMP–PKA</b>: Ligand-bound GPCR acts as a GEF (swapping GDP → GTP on Gα), NOT a GAP; Gsα-GTP activates adenylyl cyclase → ↑ cAMP → activates PKA.",
        "<b>RTK–Ras–MAPK</b>: Ligand induces RTK dimerization and trans-autophosphorylation → recruits Grb2–Sos (GEF) → activates monomeric Ras-GTP → MAPK cascade.",
        "<b>Phosphatidylinositol (PI)</b>: Inner-leaflet lipid phosphorylated to PIP₂ (cleaved by PLC into IP₃ + DAG) and PIP₃ (recruits Akt)—dedicated to cell signaling.",
        "<b>Cholera toxin link</b>: ADP-ribosylates Gsα so it cannot hydrolyze GTP, locking cAMP persistently high."
      ],
      say: {
        "S-C1": "Separate the majority hydrophilic pathway on the cell surface from the minority hydrophobic steroid pathway inside the nucleus.",
        "S1": "Direct nuclear translocation is only for small hydrophobic hormones—not a basic step of general cell signaling.",
        "S-C2": "Highlight the biggest AC81 trap right here: GPCR acts as a GEF to swap GDP for GTP on Gα, NEVER a GAP.",
        "S3": "Scan choice B immediately: calling a GPCR a GAP is flatly false—GPCR is a GEF.",
        "S4": "cAMP's direct downstream partner is Protein Kinase A (PKA).",
        "S-C3": "Contrast RTKs with steroid receptors in one breath: RTKs sit on the plasma membrane, dimerize, and autophosphorylate tyrosines.",
        "S5": "Dimerization plus autophosphorylation cleanly separates RTKs from nuclear steroid receptors.",
        "S-C4": "Close signaling with phosphatidylinositol—remember PIP₂ splits into IP₃ and DAG, making PI's main job cell signaling."
      }
    },
    A: {
      part: "Video 3", time: "20&#8211;25 min",
      open: "Cell Adhesion and Case 2 pack huge clinical yield: pair every junction with its protein and disease, separate selectin rolling from integrin firm arrest, and master the 1/8 homotrimer math of Ehlers-Danlos.",
      u: [
        "<b>Anchoring junctions</b>: Adherens (E-cadherin–catenin–actin; lost in invasive gastrocarcinoma); desmosomes (desmoglein cadherin–keratin; targeted in pemphigus vulgaris); hemidesmosomes (integrin to basal lamina).",
        "<b>Tight vs gap junctions</b>: Tight junctions (claudins/occludin) seal cells against paracellular leakage and preserve polarity; gap junctions (connexins) pass ions directly between cells.",
        "<b>Leukocyte extravasation</b>: Endothelial selectins mediate weak rolling; chemokine-activated leukocyte integrins (LFA-1) bind ICAM-1 for firm adhesion (defective in LAD-1).",
        "<b>ECM essentials</b>: Basal lamina = laminin + Type IV collagen; fibrillar collagen needs vitamin C hydroxylation; fibrillin-1 defect = Marfan; sulfated GAGs resist compression.",
        "<b>Case 2 Ehlers-Danlos</b>: Heterozygous Type III collagen mutation acts dominant-negatively in a homotrimer—only (½)³ = 1/8 (12.5%) of trimers are normal, causing fragile vessels and easy bruising."
      ],
      say: {
        "A-C1": "Pair the two cadherin anchoring junctions with their two classic exam diseases: adherens E-cadherin in stomach cancer and desmosomal cadherin in pemphigus vulgaris.",
        "A1": "Pemphigus vulgaris blisters come from autoantibodies attacking desmoglein—a cadherin on desmosomes.",
        "A2": "Invasive gastrocarcinoma breaks epithelial cohesion by losing E-cadherin linked via catenins to actin.",
        "A-C2": "Contrast tight junctions sealing the paracellular gap with gap junctions passing ions through connexin channels.",
        "A3": "Flag the PS82 key wording here: pick cell-cell adhesion over 'paracellular junction', and eliminate D because ion passage belongs to gap junctions.",
        "A-C3": "Draw the leukocyte cascade cleanly: selectin = loose rolling, integrin = firm arrest.",
        "A5": "Selectin's signature job is enabling loose leukocyte rolling on the endothelium.",
        "A6": "Highlight the AC82 draft correction here: failure of FIRM adhesion with recurrent infections and high blood WBC is an INTEGRIN defect (LAD-1), not selectin.",
        "A-C4": "Hit the high-yield ECM list: Type IV + laminin in basal lamina, vitamin C for collagen hydroxylation, fibrillin-1 for Marfan, and GAGs for water cushioning.",
        "A-C5": "Walk through Case 2's dominant-negative homotrimer math—coin-flipping three identical α1(III) chains gives just 1/8 normal collagen!",
        "A8": "State both parts crisply: Ehlers-Danlos vascular/skin fragility from Type III collagen, and (1/2)³ = 1/8 normal versus 7/8 defective trimers."
      }
    },
    G: {
      part: "Video 4", time: "18&#8211;22 min",
      open: "Gene Expression I and II give clear mechanistic questions: chromosome counts and heterochromatin, DNA polymerase exonuclease directions, telomere attrition, and matching each DNA lesion to BER, NER, HR, or NHEJ.",
      u: [
        "<b>Genome &amp; chromatin</b>: Normal human somatic cells = 46 (Down syndrome = 47); tightly packed heterochromatin blocks transcription factors, while euchromatin is active.",
        "<b>Replication enzymes</b>: 3'→5' exonuclease = proofreading (loss spikes mutation rate); 5'→3' exonuclease removes RNA primers; DNA ligase seals Okazaki fragments.",
        "<b>Telomerase</b>: Extends chromosome 3' ends using an internal RNA template; inactive in somatic fibroblasts → telomere attrition → replicative senescence.",
        "<b>Single-strand repair</b>: Deamination (C→U, seen as G→A) and depurination (AP site) → BER; UV pyrimidine dimers → NER (XP); replication mismatches → MMR.",
        "<b>DSB repair</b>: Ionizing radiation causes double-strand breaks; S/G2 uses error-free Homologous Recombination (HR, sister chromatid, BRCA1/2; also drives meiotic diversity), while G1 relies on error-prone NHEJ."
      ],
      say: {
        "G-C1": "Quick warm-up on chromosome counts and chromatin packing: 47 in Down syndrome, and dense heterochromatin shuts out transcription factors.",
        "G1": "Trisomy 21 adds one extra chromosome to the diploid 46, giving 47.",
        "G2": "Dense chromatin blocking transcription factor binding is classic heterochromatin.",
        "G-C2": "Keep the two exonuclease arrows straight: 3'→5' backs up to proofread, 5'→3' clears primers ahead, and DNA ligase glues Okazaki fragments together.",
        "G3": "Losing 3'→5' exonuclease means losing proofreading—mutation rates skyrocket.",
        "G4": "Replication completes but leaves unjoined DNA fragments—the drug inhibited DNA ligase.",
        "G-C3": "Explain why cultured fibroblasts stop dividing: without active telomerase, lagging-strand ends shorten every round until senescence.",
        "G5": "Inactive telomerase drives progressive telomere attrition and permanent arrest.",
        "G-C4": "Step through our interactive DNA repair selector to lock in BER vs NER vs MMR vs HR vs NHEJ.",
        "G6": "A G→A transition traces back to cytosine deamination (C→U pairing with A next round), repaired by BER.",
        "G-C5": "For double-strand breaks from ionizing radiation, check the cell-cycle clock: S and G2 have a sister chromatid for error-free HR.",
        "G8": "In meiosis, homologous recombination exchanges segments between homologs to increase genetic diversity.",
        "G9": "Ionizing radiation plus repair during S and G2 phase points straight to Homologous Recombination (HR)."
      }
    },
    R: {
      part: "Video 4", time: "22&#8211;26 min",
      open: "Gene Expression III, IV, and Case 3.2 connect molecular genetics to Thailand's most important genetic disorder: mRNA capping/poly-A/HbE splicing, Kozak scanning, peptidyl transferase, proteasome inhibition, and reading an α-thalassemia gap-PCR gel.",
      u: [
        "<b>Prokaryote vs eukaryote transcription</b>: Eukaryotic RNA Pol II carries a CTD tail that coordinates co-/post-transcriptional processing; prokaryotes use sigma factors and coupled polycistronic mRNA.",
        "<b>mRNA processing &amp; HbE</b>: 5' m⁷G cap aids stability and translation initiation; AAUAAA directs 3' polyadenylation; HbE (codon 26) activates a cryptic 5' donor inside Exon 1 → shorter Exon 1.",
        "<b>Translation initiation &amp; fidelity</b>: Kozak sequence guides start AUG recognition; aminoacyl-tRNA synthetase controls amino-acid accuracy—a mischarged tRNA still inserts the wrong amino acid.",
        "<b>Elongation &amp; proteasome</b>: Peptidyl transferase (large subunit) transfers the chain P→A; translocation (A→P) occurs in both prokaryotes and eukaryotes; proteasome inhibitors accumulate polyubiquitinated proteins.",
        "<b>Case 3.2 α-Thalassemia gap-PCR</b>: 4 α-globin copies on chr 16; 2.5-min extension amplifies ≤2.5 kb → normal 1,800 bp, −α³·⁷ ~2,000 bp, −α⁴·² ~1,700 bp → Lane 4 (single ~2,000 bp band) is the homozygous −α³·⁷/−α³·⁷ husband."
      ],
      say: {
        "R-C1": "Contrast prokaryotic coupled transcription with eukaryotic Pol II's CTD tail coordinating mRNA processing.",
        "R1": "Eliminate the four prokaryotic hallmarks—only post-transcriptional mRNA processing belongs strictly to eukaryotes.",
        "R-C2": "Cover all three mRNA edits plus the HbE thalassemia diagram: a cryptic 5' donor inside Exon 1 chops the tail off Exon 1.",
        "R2": "Mutating AAUAAA wipes out the polyadenylation signal, blocking poly-A tail addition.",
        "R4": "Show the HbE slide figure directly—cryptic 5' donor activation inside Exon 1 yields a SHORTER Exon 1 (and note the donor-vs-acceptor recall slip in the draft).",
        "R-C3": "Separate 5' cap ribosome recruitment from Kozak start-codon recognition, and remind students that the ribosome trusts whatever amino acid synthetase attached.",
        "R5": "Defect in Kozak sequence means leaky scanning and incorrect recognition of the start codon.",
        "R-C4": "Follow one elongation cycle (peptidyl transferase P→A, translocation A→P) and finish with polyubiquitin tagging into the 26S proteasome.",
        "R8": "Transferring the polypeptide chain from P site to A site is peptidyl transferase on the large subunit.",
        "R9": "Blocking the proteasome traps polyubiquitinated proteins inside myeloma cells until apoptosis (flag the minor 'Ubiquinone' typo in the PS82 note).",
        "R-C5": "Teach the 15-second gap-PCR trick for Case 3.2: 2.5-minute extension means anything over ~2.5 kb disappears, leaving 1,800 (normal), ~2,000 (−α³·⁷), and ~1,700 (−α⁴·²).",
        "R10": "Walk across Lanes 1 to 4 right on the gel image—Lane 4 shows only the ~2,000 bp band, proving the husband is homozygous −α³·⁷/−α³·⁷."
      }
    },
    C: {
      part: "Video 4", time: "12&#8211;15 min",
      open: "Control of Gene Expression tests four clean switches from bacteria to humans: lac operon catabolite repression, CpG methylation vs histone acetylation, alternative splicing, and iron regulation of ferritin vs TfR.",
      u: [
        "<b>lac operon dual control</b>: Lactose removes the lac repressor; low glucose boosts adenylate cyclase → ↑ cAMP → CAP-cAMP activates transcription; high glucose + lactose triggers catabolite repression (low cAMP).",
        "<b>Epigenetic chromatin control</b>: CpG island DNA methylation silences promoters without sequence mutation (e.g., HCC tumor suppressors); histone acetylation opens euchromatin to raise transcription.",
        "<b>Alternative splicing &amp; RNA editing</b>: One gene generates tissue-specific isoforms (e.g., tropomyosin in muscle vs brain); RNA editing creates ApoB-48 in intestine.",
        "<b>mRNA stability</b>: Cytoplasmic mRNA degradation rapidly clears defective transcripts such as mutated CFTR.",
        "<b>Iron regulation (IRE-BP)</b>: In LOW iron, active IRE-BP binds 5'-UTR of ferritin mRNA (blocks translation → less storage) and 3'-UTR of transferrin receptor mRNA (stabilizes mRNA → more uptake)."
      ],
      say: {
        "C-C1": "Always check BOTH switches on the lac operon: lactose flips the repressor off, while glucose controls adenylate cyclase and cAMP.",
        "C1": "Both broths contain lactose so the repressor is off in both—high glucose in Broth A lowers adenylate cyclase and cAMP, blocking lacZ expression.",
        "C-C2": "Use the two-word memory pair: Methylation Mutes (CpG islands), Acetylation Activates (histone lysines).",
        "C2": "Silenced tumor suppressor with zero DNA mutation is the textbook signature of promoter CpG island methylation.",
        "C3": "Opening chromatin to boost transcription is histone acetylation.",
        "C-C3": "One gene making different isoforms in muscle and brain is classic alternative splicing; rapid elimination of mutant CFTR mRNA is mRNA degradation.",
        "C4": "Tissue-specific protein isotypes from a single gene always point to alternative splicing of pre-mRNA.",
        "C-C4": "Think physiologically about low iron: stop making storage cages (block 5' ferritin translation) and keep iron doors open (stabilize 3' TfR mRNA).",
        "C6": "Low iron activates IRE-BP to bind the 5' end of ferritin mRNA and block translation—note choices C and D cleverly drop 'receptor' from transferrin receptor."
      }
    },
    P: {
      part: "Video 5", time: "14&#8211;18 min",
      open: "Protein Sorting has two huge course-specific gems you will not want to miss: this lecture places peroxisomes under Gated transport (alongside the nucleus) and highlights the malaria apicoplast—followed by TOM, COPII, clathrin CME, and retrograde routes.",
      u: [
        "<b>Apicoplast &amp; gated transport</b>: P. falciparum apicoplast is selectively targeted by fosmidomycin; this lecture classifies BOTH nucleus (NLS/importin/Ran) and peroxisome (PEX13 phase) as Gated transport.",
        "<b>Transmembrane transport</b>: Unfolded precursors cross translocons—Arg/Lys-rich mitochondrial signals enter outer TOM then TIM23; ER secretory proteins use co-translational SRP + Sec61.",
        "<b>Vesicular coats</b>: COPII runs ER → cis-Golgi (defect traps procollagen in ER); COPI runs Golgi → ER (KDEL retrieval); clathrin buds from TGN and plasma membrane.",
        "<b>Endocytosis &amp; retrograde pathway</b>: PCSK9 inhibitors preserve LDLR to increase clathrin-mediated endocytosis of LDL; PM → endosome → Golgi is retrograde transport.",
        "<b>SNAREs &amp; accumulation diseases</b>: Botulinum toxin cleaves SNAREs blocking fusion; α1-antitrypsin Z polymerizes in hepatocyte ER causing cirrhosis plus emphysema."
      ],
      say: {
        "P-C1": "Flag two instant exam winners from the opening slides: fosmidomycin hits the malaria apicoplast, and peroxisomal PEX import is classified under Gated transport.",
        "P1": "Because peroxisomal PEX13 forms a nuclear-pore-like phase for folded proteins, VLCFA accumulation from a PEX defect is a Gated transport defect.",
        "P2": "Human RBCs and hepatocytes lack an apicoplast, so fosmidomycin spares host cells while killing Plasmodium.",
        "P-C2": "Walk through the interactive sorting router here—covering PEX, TOM, COPII, PCSK9, and retrograde traffic in one unified map.",
        "P3": "Outer mitochondrial translocon binding positively charged Arg/Lys targeting signals is the TOM complex.",
        "P-C3": "Keep the coat mnemonic crisp: COP-Two goes To the Golgi; COP-One goes back to square One (ER).",
        "P4": "Procollagen stuck inside the ER means the ER-to-Golgi coat—COPII—is broken.",
        "P-C4": "Tie PCSK9 inhibitors to clathrin-mediated endocytosis of LDL, and note the inward PM-to-Golgi route is retrograde transport.",
        "P5": "Saving LDL receptors from lysosomal destruction directly boosts clathrin-mediated endocytosis of LDL.",
        "P6": "Plasma membrane inward to Golgi runs backward against secretion—that is retrograde transport.",
        "P-C5": "Close trafficking with SNARE zippering (cleaved by botulinum toxin) and α1-antitrypsin Z polymers clogging hepatocyte ER."
      }
    },
    Y: {
      part: "Video 5", time: "16&#8211;20 min",
      open: "Cell Cycle pairs every checkpoint with an oncology drug or genetic defect: G0 neurons surviving chemo, prometaphase, palbociclib at G1/S, Rb–E2F, Taxol at anaphase, Meiosis I nondisjunction, and a quick check on DISC vs necrosis.",
      u: [
        "<b>Phases &amp; G0</b>: Mature neurons exit permanently into G0 (spared by conventional chemo), while marrow precursors divide continuously; prometaphase = nuclear envelope breakdown + kinetochore attachment before equatorial alignment.",
        "<b>Checkpoints &amp; Rb–E2F</b>: Cyclin D–Cdk4/6 phosphorylates Rb to release E2F for S phase; palbociclib (Cdk4/6 inhibitor) causes G1/S arrest (NOT G2/M); p53 induces p21 after DNA damage.",
        "<b>Oncogenes vs tumor suppressors &amp; Taxol</b>: Rb and p53 are tumor suppressors (brakes); Cyclin D, Cdk2, Myc, and E2F are proto-oncogenes; Taxol stabilizes microtubules and blocks anaphase.",
        "<b>Mitosis vs meiosis</b>: Both share the same 3 checkpoints; Meiosis I nondisjunction of chr 21 produces 100% abnormal gametes (two n+1 and two n−1).",
        "<b>Cell death (AC81 bonus)</b>: Extrinsic DISC = Fas + FADD + procaspase-8; toxic acetaminophen swelling + membrane rupture + inflammation = necrosis (note struck out in MDCU82 PS82 TOC)."
      ],
      say: {
        "Y-C1": "Link G0 straight to clinical oncology—neurons sit safely in G0 while marrow precursors cycle nonstop—and pinpoint prometaphase right between prophase and metaphase.",
        "Y1": "Conventional chemo kills actively dividing cells, sparing permanently G0-arrested neurons.",
        "Y2": "Fragmented nuclear envelope plus kinetochore attachment before equatorial alignment defines prometaphase.",
        "Y-C2": "Draw the G1/S gate: Cdk4/6 phosphorylates Rb to free E2F—block Cdk4/6 with palbociclib or lock Rb onto E2F and the cell arrests before S phase.",
        "Y3": "Palbociclib blocks Cdk4/6 at G1/S, so G2/M arrest (choice C) is NOT a result.",
        "Y4": "If Rb cannot let go of E2F, S-phase genes stay silent and the cell cannot enter S phase.",
        "Y-C3": "Separate brakes (Rb, p53) from gas pedals (E2F, Cyclin D, Myc, Cdk2), and picture Taxol gluing microtubules so anaphase chromatids cannot pull apart.",
        "Y5": "Rb is the sole tumor suppressor among the five choices.",
        "Y6": "Taxol prevents microtubule depolymerization, freezing chromatid separation at anaphase.",
        "Y-C4": "Contrast mitosis and meiosis cleanly: they differ in divisions, ploidy, and diversity, but share the same 3 checkpoints—and Meiosis I nondisjunction spoils all four gametes.",
        "Y7": "Number of checkpoints (3) is the shared feature between mitosis and meiosis.",
        "Y8": "Meiosis I failure puts both chr 21 homologs on one side: 2 gametes end up with 2 copies (n+1) and 2 get 0 copies.",
        "Y-C5": "Take two quick minutes on AC81 Cell Death (noting it was crossed out in PS82's TOC): Fas builds extrinsic DISC, and swollen ruptured inflamed liver cells mean necrosis.",
        "Y9": "Fas is the death receptor anchoring DISC; Apaf-1, cyt c, and procaspase-9 belong to the intrinsic apoptosome."
      }
    },
    T: {
      part: "Video 5", time: "16&#8211;20 min",
      open: "Molecular Technology I and II are all about matching the right lab tool to the clinical question: RT-qPCR vs microarray, PCR-RFLP, Sanger ddNTPs, PacBio NGS, ion exchange for HbA1c, ELISA for mass HIV screening, cloning, and CRISPR/Cas9.",
      u: [
        "<b>PCR selection</b>: Real-time RT-PCR quantifies a small panel of mRNA targets (e.g., 3 liver genes) cheaply; PCR-RFLP distinguishes normal vs mutant alleles by restriction cut pattern.",
        "<b>Blots, microarray &amp; sequencing</b>: Northern blot = mRNA; microarray Cy5 red = higher in tumor; Sanger ddNTPs lack a 3'-OH to halt elongation; PacBio combines long reads with high accuracy.",
        "<b>Protein methods</b>: Ion exchange separates HbA1c by charge (negatively charged beads = cation exchange); SDS-PAGE sorts by MW; ELISA screens thousands of HIV samples rapidly.",
        "<b>Recombinant cloning</b>: Plasmid needs ori, antibiotic marker, and MCS; cloning a viral DNA gene into bacteria skips reverse transcription.",
        "<b>CRISPR/Cas9 &amp; Casgevy</b>: Bacterial adaptive immune system where gRNA + PAM guide Cas9 to cleave target DNA; Casgevy edits patient HSCs ex vivo to disrupt BCL11A and reactivate HbF."
      ],
      say: {
        "T-C1": "Match the PCR variant to the job: 3 genes of mRNA expression means RT-qPCR, while telling mutant and normal alleles apart means PCR-RFLP.",
        "T1": "For just 3 liver genes, Real-time RT-PCR beats microarrays on both efficiency and cost.",
        "T2": "Gain or loss of a restriction site between normal and mutant alleles is textbook PCR-RFLP.",
        "T-C2": "Cover four rapid-fire facts: Northern for mRNA, red Cy5 for upregulated tumor genes, missing 3'-OH on Sanger ddNTPs, and PacBio for long plus accurate NGS.",
        "T3": "Cy5 red labels adenocarcinoma, so a bright red spot means higher expression in tumor than normal.",
        "T5": "Without a 3'-OH group on ddNTP, DNA polymerase cannot form the next phosphodiester bond—chain elongation halts.",
        "T6": "PacBio is the slide's answer for BOTH long read length and ultra-high accuracy.",
        "T-C3": "Walk through the interactive Molecular Technology selector here—covering RT-qPCR, RFLP, PacBio, Ion Exchange for HbA1c, and ELISA for HIV.",
        "T7": "Glycation shifts charge, not size—so pick Ion exchange chromatography (and note the minor 'ข้อ B' typo in the PS82 text while the table confirms C).",
        "T9": "Thousands of HIV samples in a few hours demands 96-well quantitative ELISA.",
        "T-C4": "Review the four plasmid cloning steps and highlight why reverse transcription is skipped when starting directly from DNA.",
        "T10": "Cloning a DNA gene into bacteria needs restriction cut, ligation, transformation, and selection—no reverse transcription.",
        "T-C5": "Nail CRISPR/Cas9's two parts—gRNA guides, Cas9 cuts DNA next to PAM—and clearly explain the AC81 key nuance on bacterial adaptive immunity.",
        "T11": "Cas9 is the endonuclease scissor that specifically cleaves the target DNA.",
        "T12": "Flag the AC81 key conflict transparently: PS82 keyed A for bacterial adaptive immunity, while biologically Cas9 cuts viral DNA (Cas13 cuts RNA).",
        "T-C6": "Finish the entire Part I course on a clinical high note: Casgevy reactivating fetal hemoglobin by editing BCL11A ex vivo, plus Cas13 SHERLOCK diagnostics."
      }
    }
  }
};
