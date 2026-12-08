/* Short concept cards for 3050108 Part I: Cell Biology (62 concepts across 13 sections).
   Loaded last (data/sections.json), rebuilding every concept card's body around its figures.
   Block syntax:
     '> A → B → C'      cause → effect chain          '- text'   bullet
     '## Heading'        small group label            '! text'   exam trap / past-paper note
     '| a | b |'         table row (first row = head)  '= text'   centered equation
     '@F1' '@F2'         inline figure placement      {{...}}    cloze blank (3–8 per card)
     '@flow:name'        interactive SVG flowchart    '---'      full-width section below 
     Sub-points: 'Head:\n- point\n- point' in any block or table cell puts each point on its own line under the head.
     One fact per line: never join separate facts with ' · ' (node check.js rejects it). */
(function () {
  var C = window.CVS, byId = {};
  C.sections.forEach(function (s) { s.items.forEach(function (it) { byId[it.id] = it; }); });
  function inl(t) { return C.sub(C.cloze(String(t)).replace(/(→|↔|⇄)/g, '<span class="lt-ar">$1</span>')); }
  function render(blocks, F, X) {
    var out = [], main = out, below = null, ul = null, tb = null, used = {};
    function flush() {
      if (ul) { out.push('<ul class="lt-pts">' + ul.join('') + '</ul>'); ul = null; }
      if (tb) {
        out.push('<div class="tblwrap"><table class="lt-tbl"><thead><tr>' + tb[0].map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead><tbody>' +
          tb.slice(1).map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + inl(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>');
        tb = null;
      }
    }
    blocks.forEach(function (b) {
      b = b.replace(/<(?![A-Za-z\/!])/g, '&lt;');
      var k = b.slice(0, 2), t = b.slice(2);
      if (k === '- ') { if (tb) flush(); (ul = ul || []).push('<li>' + inl(t) + '</li>'); return; }
      if (b[0] === '|') { if (ul) flush(); (tb = tb || []).push(b.replace(/^\| *| *\| *$/g, '').split(/ *\| */)); return; }
      flush();
      if (b === '---') { below = []; out = below; return; }
      if (k === '> ') out.push('<div class="lt-chain">' + inl(t) + '</div>');
      else if (b.slice(0, 3) === '## ') out.push('<h4 class="lt-h">' + b.slice(3) + '</h4>');
      else if (k === '! ') out.push('<div class="lt-trap">' + inl(t) + '</div>');
      else if (k === '= ') out.push('<div class="eqn">' + inl(t) + '</div>');
      else if (/^@F\d+$/.test(b)) { var i = +b.slice(2) - 1; if (!F[i]) throw new Error('no figure ' + b); used[i] = 1; out.push(F[i]); }
      else if (/^@flow:\w+$/.test(b)) out.push('<div class="flowx" data-flow="' + b.slice(6) + '"></div>');
      else if (/^@X\d+$/.test(b)) { var j = +b.slice(2) - 1; if (!X[j]) throw new Error('no flow ' + b); out.push(X[j]); }
      else out.push('<div class="lt-p">' + inl(b) + '</div>');
    });
    flush();
    var rest = F.filter(function (f, i) { return !used[i]; });
    var text = '<div class="lt">' + main.join('') + '</div>';
    var top = rest.length ? '<div class="two lt-two">' + text + '<div class="lt-figs">' + rest.join('') + '</div></div>' : text;
    return below ? '<div class="lt">' + top + below.join('') + '</div>' : top;
  }
  C.short = function (id, blocks, opt) {
    var it = byId[id];
    if (!it || it.t !== 'c') throw new Error('short(): no concept ' + id);
    var F = [], X = [];
    String(it.html).replace(/<details\b[\s\S]*?<\/details>|<figure\b[\s\S]*?<\/figure>/g, function (m) { if (/^<figure/.test(m) || /<figure\b/.test(m)) F.push(m); return m; });
    String(it.html).replace(/<div class="flowx"[^>]*><\/div>/g, function (m) { X.push(m); return m; });
    if (opt && opt.drop) F = F.filter(function (f, i) { return opt.drop.indexOf(i + 1) < 0; });
    it.html = render(blocks, F, X);
  };
})();
var S_ = CVS.short;

/* ---------- M · Macromolecules of Life ---------- */
S_('M-C1', [
  '| Feature | Prokaryote | Eukaryote |',
  '| DNA | {{circular}} naked (no {{histones}}) | linear chromatin |',
  '| mRNA | \n- {{polycistronic}}\n- no introns | \n- monocistronic\n- 5\' cap + splicing |',
  '| Expression | {{coupled}} (same compartment) | nucleus then cytosol |',
  '! {{Polyribosomes}} (multiple ribosomes per mRNA) exist in BOTH prokaryotes &amp; eukaryotes'
]);
S_('M-C2', [
  '- Covalent: peptide (proteins), {{disulfide}} (Cys–Cys), glycosidic, ester, phosphodiester',
  '> α-helix &amp; β-pleated sheet → backbone N–H···O=C {{hydrogen bonds}} (no R-groups)',
  '- Tertiary/quaternary: {{hydrophobic}} core, {{ionic}} salt bridges (e.g., Glu⁻···Lys⁺), van der Waals',
  '! Mutating Glu → Ala at an active site destroys an electrostatic salt bridge'
]);
S_('M-C3', [
  '| Polymer | Monomer | Linkage | Example |',
  '| Polysaccharide | monosaccharide | {{glycosidic}} | starch, glycogen, {{heparin}} |',
  '| Nucleic acid | nucleotide | 3\'→5\' {{phosphodiester}} | DNA (dNTP), RNA (NTP) |',
  '- Glycosaminoglycans (GAGs) are repeating disaccharide chains → always sugar-linked',
  '! Estrogen (steroid), collagen (protein), and glycerol have NO sugar-to-sugar links'
]);
S_('M-C4', [
  '- Protein roles: catalysts, receptors, transporters, structure, fasting {{gluconeogenesis}} amino-acid reserve',
  '- Lipid roles: membrane barrier, energy depot, hormones, {{electrical}} ({{myelin}}) &amp; thermal {{insulation}}',
  '> Supramolecular complexes (ribosomes, membranes, chromatin) → self-assemble via {{non-covalent}} forces',
  '! Axon shielding and fat-pad cushioning are signature LIPID roles, NOT protein roles'
]);

/* ---------- E · Chemical Foundation & Enzymes ---------- */
S_('E-C1', [
  '= pH = pKa + log([A⁻] / [HA])',
  '> pH = pKa → {{50:50}} equal [HA] and [A⁻] (peak buffering within {{pKa ± 1}})',
  '> Glycine (pKa₁ 2.34, pKa₂ 9.60) → {{zwitterion}} (NH₃⁺-CH₂-COO⁻) peaks near pI ≈ {{5.97}}',
  '- Within a β-sheet: H-bonds',
  '- Stacking sheets into β-amyloid fibrils: {{hydrophobic}} forces'
]);
S_('E-C2', [
  '> Enzyme → lowers {{activation energy}} (ΔG‡) → speeds rate with unchanged ΔG',
  '- Inactive {{apoenzyme}} + organic vitamin {{coenzyme}} (e.g., B1 TPP) → active {{holoenzyme}}',
  '| EC Class | Reaction | Exam Example |',
  '| 1 {{Oxidoreductase}} | e⁻ / H transfer (NADPH) | glutathione reductase |',
  '| 3 {{Hydrolase}} | cleavage with H₂O | arginase (Arg → urea + Orn) |'
]);
S_('E-C3', [
  '= v₀ = (Vmax [S]) / (Km + [S])',
  '= kcat = Vmax / [E]total',
  '- {{Km}} = [S] giving ½ Vmax → lower Km means {{higher affinity}}',
  '- {{Turnover number}} (sec⁻¹) = molecules converted per active site per second',
  '- Bell-shaped pH curve:\n- pepsin ~2\n- salivary amylase ~7\n- alkaline phosphatase ~9',
  '---',
  '@flow:kinetics'
]);
S_('E-C4', [
  '| Type | Binds | Apparent Vmax | Apparent Km | High [S] rescue? |',
  '| {{Competitive}} | free E (active site) | unchanged | {{↑}} | Yes |',
  '| {{Noncompetitive}} | E or ES (allosteric) | {{↓}} | unchanged | No |',
  '| {{Uncompetitive}} | {{ES complex}} only | ↓ | {{↓}} | No |',
  '! Irreversible inhibitors form covalent active-site bonds (e.g., aspirin, organophosphates)'
]);
S_('E-C5', [
  '- {{Isozymes}}: distinct sequences catalyzing the same reaction (e.g., hexokinase vs glucokinase)',
  '- {{Zymogens}} (proenzymes): inactive precursors activated by irreversible {{proteolysis}} (trypsinogen → trypsin)',
  '- Reversible control: covalent {{phosphorylation}} (kinases/phosphatases) &amp; {{allosteric}} feedback (PFK-1)',
  '! Cooperative regulatory enzymes show a {{sigmoidal}} v₀ vs [S] curve instead of hyperbolic'
]);

/* ---------- O · Organelle Structure & Functions ---------- */
S_('O-C1', [
  '- Membranes:\n- double: nucleus &amp; mitochondria\n- single: ER, Golgi, lysosome, peroxisome\n- none: nucleolus, ribosome',
  '- {{Euchromatin}} (loose, active) vs {{heterochromatin}} (dense, silent; e.g., female inactive X {{Barr body}})',
  '> {{Cholesterol}} buffers bilayer fluidity →\n- low temp: fluidity {{↑}}\n- high temp: fluidity {{↓}}',
  '! Nucleus stores DNA &amp; transcribes mRNA; nucleolus assembles rRNA + ribosomal subunits'
]);
S_('O-C2', [
  '> Cristae (inner membrane, ETC) + matrix (TCA, mtDNA) → generates ~90% of cellular {{ATP}}',
  '- Outer membrane has porins; inner membrane is impermeable &amp; rich in {{cardiolipin}}',
  '> Intrinsic apoptosis: BAX/BAK pore → releases {{cytochrome c}} → {{apoptosome}} (Apaf-1 + caspase-9)',
  '! Mitochondria carry maternal circular DNA &amp; 70S-like ribosomes (endosymbiosis)'
]);
S_('O-C3', [
  '| Compartment | Primary Functions | Specialized Cell Example |',
  '| {{Rough ER}} | secretory &amp; membrane protein synthesis | antibody-secreting {{plasma cell}} |',
  '| {{Smooth ER}} | \n- lipid/steroid synthesis\n- detox\n- {{Ca²⁺}} depot | muscle {{sarcoplasmic reticulum}} |',
  '| {{Golgi}} | glycosylation, sulfation, sorting &amp; packaging | amplified in plasma cells |'
]);
S_('O-C4', [
  '> V-type H⁺-ATPase → keeps lumen at {{pH 4.5–5}} → activates ~40 acid hydrolases',
  '> RER synthesis → {{cis-Golgi}} adds {{M6P}} tag → TGN receptor → late endosome → lysosome',
  '- Missing M6P phosphotransferase → {{I-cell disease}} (hydrolases secreted into blood)',
  '- Missing {{glucocerebrosidase}} → {{Gaucher}} macrophages ("crinkled tissue paper")'
]);
S_('O-C5', [
  '- {{Peroxisomes}} (single membrane): β-oxidation of {{VLCFAs}}, plasmalogen &amp; bile-acid synthesis',
  '> Oxidases generate toxic H₂O₂ → {{catalase}} decomposes H₂O₂ → H₂O + ½ O₂',
  '- Non-membranous: {{nucleolus}}, ribosomes (80S euk / 70S prok), {{proteasome}}, centrosome (9×3)',
  '! Zellweger spectrum (PEX defect) → empty peroxisome ghosts + very-long-chain fat buildup'
]);

/* ---------- B · Cell Membrane, Transport & Case 1 ---------- */
S_('B-C1', [
  '| Lipid Translocator | Direction | Energy | Clinical / Functional Role |',
  '| {{Flippase}} | outer → {{inner}} | ATP | keeps {{PS}} &amp; PE cytosolic |',
  '| {{Floppase}} | cytosolic → outer | ATP | moves PC &amp; sphingomyelin outward |',
  '| {{Scramblase}} | bidirectional | Ca²⁺ (no ATP) | exposes PS "{{Eat Me}}" (annexin V / Tim4) |',
  '! Cholesterol inserts its rigid ring between tails to prevent freezing (cold) or melting (hot)'
]);
S_('B-C2', [
  '- Passive (downhill, no ATP): simple diffusion (O₂, CO₂, steroids) &amp; {{facilitated}} (channels/carriers)',
  '> {{Primary active}}: direct ATP hydrolysis →\n- Na⁺/K⁺-ATPase (3 Na⁺ out / 2 K⁺ in)\n- gastric {{H⁺/K⁺-ATPase}}',
  '> {{Secondary active}}: rides Na⁺ gradient → {{symport}} (SGLT1) or {{antiport}} (NCX)',
  '! Omeprazole (PPI) blocks the gastric proton pump (direct ATP exchange of H⁺ out for K⁺ in)',
  '---',
  '@flow:transport'
]);
S_('B-C3', [
  '> Basolateral {{Na⁺/K⁺-ATPase}} → keeps cytosolic [Na⁺] low → powers apical uptake',
  '> Apical {{SGLT1}} (2 Na⁺ : 1 glucose symport) → concentrates glucose inside enterocyte',
  '> Basolateral {{GLUT2}} ({{facilitated}} uniport) → exports glucose downhill into portal blood',
  '! {{ORS}} uses equimolar NaCl + glucose so apical cotransport pulls Na⁺, glucose &amp; water back in'
]);
S_('B-C4', [
  '- Bulk transport: phagocytosis, pinocytosis, receptor-mediated endocytosis (LDL/LDLR regulated by {{PCSK9}})',
  '> {{Tetrodotoxin}} (pufferfish) → plugs voltage-gated {{Na⁺ channel}} → blocks depolarization (facilitated diffusion)',
  '> {{Cholera toxin}} → ADP-ribosylates Gsα → cAMP ↑↑ → PKA opens apical {{CFTR}} Cl⁻ uniport',
  '! Defective ΔF508 chloride channels → impaired airway Cl⁻ export → thick mucus (cystic fibrosis)'
]);
S_('B-C5', [
  '- TTX (pufferfish / horseshoe crab): blocks nerve {{action potential}} → perioral numbness &amp; respiratory paralysis',
  '> Cholera: CFTR Cl⁻ {{uniport}} efflux → pulls Na⁺ + H₂O into lumen → rice-water diarrhea',
  '- Why hypertonic 50 g glucose or sports drinks worsen diarrhea → {{osmotic}} water drag into lumen',
  '! Cystic fibrosis patients (non-functional CFTR) are {{protected}} from cholera fluid secretion'
]);

/* ---------- K · Cytoskeleton & Cell Motility ---------- */
S_('K-C1', [
  '| Filament | Subunit | Diameter | Nucleotide | Motors &amp; Strength |',
  '| Microfilaments | {{G-actin}} | 7 nm | ATP | myosin (tension/crawling) |',
  '| Microtubules | {{α/β-tubulin}} | 25 nm | {{GTP}} | \n- {{kinesin}} (+) &amp; {{dynein}} (−)\n- compression |',
  '| Intermediate | keratin, lamins | 10 nm | none | \n- no motors\n- {{tensile}} rope strength |',
  '! ALL molecular motors hydrolyze {{ATP}} (never GTP) to walk along cytoskeletal tracks'
]);
S_('K-C2', [
  '> Nucleated at centrosome ({{MTOC}}, − end) → grow outward (+ end) with {{dynamic instability}}',
  '- Motile cilia/flagella: {{9+2}} axoneme (axonemal {{dynein}} sliding) anchored by 9+0 basal body',
  '- Drugs:\n- colchicine/vincristine block assembly\n- {{Taxol}} stabilizes (blocks depolymerization)',
  '! Abnormal neuronal MAP {{Tau}} causes microtubule collapse &amp; Alzheimer\'s dementia'
]);
S_('K-C3', [
  '- Non-polar 10 nm ropes (no +/− ends, no nucleotide, no motor proteins) → resist mechanical shear',
  '> Cytoplasmic {{keratin}} (Type I/II) defect → fragile basal keratinocytes → {{skin blistering}} (EBS)',
  '> Nuclear {{lamins}} (Type V) → support envelope assembly, {{chromatin}} organization &amp; nuclear strength',
  '! Laminopathies do NOT directly impair cytoplasmic vesicle transport (microtubule/motor job)'
]);
S_('K-C4', [
  '- F-actin arrays: cell cortex, microvilli, stress fibers, filopodia, pseudopodia (stained by {{phalloidin}})',
  '> Cell crawling: {{Arp2/3}} branches actin at leading edge → pushes {{lamellipodia}} forward',
  '> Focal adhesion attachment → {{myosin II}} rear contraction → tail detachment',
  '! This fluorescent fungal toxin does NOT stain {{cilia}} (built from 9+2 microtubules, not actin)'
]);

/* ---------- S · Introduction to Cell Signaling ---------- */
S_('S-C1', [
  '- Modes: contact-dependent (juxtacrine), paracrine (local), synaptic, endocrine (blood), autocrine',
  '> {{Hydrophilic}} ligands (majority) → cannot cross bilayer → bind {{cell-surface}} receptors → cascades',
  '> Small {{hydrophobic}} ligands (steroids, T₃) → travel on plasma {{carriers}} → bind intracellular/nuclear receptors',
  '! Direct nuclear translocation is NOT a universal step of basic water-soluble cell signaling'
]);
S_('S-C2', [
  '- Molecular switches: phosphorylation (kinase ON / phosphatase OFF) &amp; GTP-binding ({{GEF}} ON / {{GAP}} OFF)',
  '> Ligand + {{GPCR}} (acts as exchange factor) → Gα swaps GDP for GTP → activates adenylyl cyclase',
  '> Adenylyl cyclase → ↑ {{cAMP}} (second messenger) → activates {{PKA}} → phosphorylates targets',
  '! Exam trap: 7-TM surface receptors always act as exchange factors, NEVER a GTPase-activating protein'
]);
S_('S-C3', [
  '> Growth factor binds {{RTK}} → receptor {{dimerization}} → trans-{{autophosphorylation}} of tyrosines',
  '> Phospho-tyrosines recruit SH2 adaptors (Grb2–{{Sos}} GEF) → activates monomeric {{Ras}}-GTP',
  '> Ras-GTP → Raf → MEK → {{MAPK}} (ERK) → enters nucleus to drive proliferation genes',
  '! Steroid receptors act directly as nuclear transcription factors without dimerizing a surface kinase'
]);
S_('S-C4', [
  '- Second messengers: cAMP, cGMP, Ca²⁺, and membrane {{phosphatidylinositol}} lipids (PIP₂ → IP₃ + DAG; PIP₃)',
  '> Gq → PLCβ cleaves PIP₂ →\n- {{IP₃}} releases ER Ca²⁺\n- {{DAG}} + Ca²⁺ activate {{PKC}}',
  '> {{Cholera toxin}} → ADP-ribosylates Gsα → blocks GTP hydrolysis → constitutive cAMP ↑↑',
  '! PI\'s core role is cell signaling (not surfactant, fluidity, or energy storage)'
]);

/* ---------- A · Cell Adhesion, ECM & Case 2 ---------- */
S_('A-C1', [
  '| Junction | Transmembrane Protein | Cytoskeleton Link | Clinical Defect |',
  '| {{Adherens}} | {{E-cadherin}} (+ catenins) | actin belt | lost in {{gastrocarcinoma}} metastasis |',
  '| {{Desmosome}} | desmoglein/desmocollin | {{keratin}} IFs | {{pemphigus vulgaris}} (anti-cadherin) |',
  '| Hemidesmosome | α₆β₄ {{integrin}} | cytokeratin IFs | bullous pemphigoid (to basal lamina) |'
]);
S_('A-C2', [
  '> {{Tight junction}} ({{claudins}} + occludin + ZO) → apical cell–cell seal blocking {{paracellular}} leak (gate) &amp; preserving polarity (fence)',
  '- Claudin loss → leaky gut (IBD) or blood–brain barrier breakdown',
  '> {{Gap junction}} (hexameric {{connexins}}) → direct cell–cell passage of ions &amp; small signals (<1 kDa)',
  '! AC81 key note: Tight junctions mediate cell–cell sealing; ion coupling belongs to gap junctions'
]);
S_('A-C3', [
  '> Endothelial {{selectins}} bind leukocyte sugars → {{loose capture}} &amp; rolling along vessel wall',
  '> Chemokines activate leukocyte {{integrins}} (LFA-1) → bind endothelial ICAM-1 → {{firm adhesion}}',
  '> Firmly arrested leukocyte squeezes between endothelial cells → {{diapedesis}} (extravasation)',
  '! Exam trap:\n- rolling = selectin\n- firm arrest (LAD-1: recurrent infections + ↑ WBC) = integrin'
]);
S_('A-C4', [
  '- Basal lamina: {{laminin}} (defect → junctional EB) + non-fibrillar {{Type IV}} collagen',
  '- Fibrillar collagen ({{Gly-X-Y}} triple helix): hydroxylates Pro/Lys (ascorbate deficiency = {{scurvy}})',
  '- {{Elastin}} + {{fibrillin-1}} (Marfan syndrome) give recoil; sulfated {{GAGs}} bind water to resist compression',
  '! Hyaluronan is the ONLY non-sulfated GAG; heparin carries the highest negative charge'
]);
S_('A-C5', [
  '> {{Ehlers-Danlos}} (Case 2): heterozygous mutation in one α1(III) allele of {{Type III collagen}}',
  '- This fibrillar subtype reinforces blood vessel walls &amp; skin → fragility, easy bruising, hyperelasticity',
  '> {{Homotrimer}} of 3 α1(III) chains → {{dominant-negative}} assembly (each chain ½ normal)',
  '= Normal trimers = (½)³ = {{1/8 (12.5%)}}',
  '= Defective trimers = {{7/8 (87.5%)}}'
]);

/* ---------- G · Chromatin, DNA Replication & Repair ---------- */
S_('G-C1', [
  '- Human diploid somatic genome: 2n = {{46}} (22 autosome pairs + XX/XY)',
  '- Down syndrome (trisomy 21) = {{47}}',
  '- Nucleosome core: ~147 bp DNA wrapped around {{histone octamer}} (2 each of H2A, H2B, H3, H4) + H1 linker',
  '- {{Euchromatin}} (loose, transcriptionally active) vs {{heterochromatin}} (dense, blocks transcription factors)',
  '! ~1.5% of the human genome codes for proteins; most is non-coding/repetitive DNA'
]);
S_('G-C2', [
  '- Semi-conservative synthesis:\n- helicase unwinds\n- primase lays RNA primer\n- topoisomerase relieves supercoils',
  '- Leading strand (continuous) vs lagging strand ({{Okazaki}} fragments sealed by {{DNA ligase}})',
  '> {{3\'→5\' exonuclease}} = {{proofreading}} (loss → ↑↑ mutation rate)',
  '> {{5\'→3\' exonuclease}} = removes {{RNA primers}} during lagging-strand maturation'
]);
S_('G-C3', [
  '> Lagging-strand terminal RNA primer removed → no upstream 3\'-OH → chromosome ends {{shorten}} each cycle',
  '- {{Telomerase}} (reverse transcriptase with internal RNA template) extends 3\' G-rich TTAGGG repeats',
  '- Active in germ, stem &amp; cancer cells',
  '- Inactive in adult somatic cells (e.g., {{fibroblasts}})',
  '> Inactive enzyme → progressive {{telomere attrition}} → permanent arrest ({{replicative senescence}})'
]);
S_('G-C4', [
  '| Lesion | Cause | Repair Pathway |',
  '| {{Deamination}} (C→U, G→A) / {{depurination}} (AP site) | spontaneous / ROS | {{BER}} (glycosylase) |',
  '| Bulky {{pyrimidine dimer}} | UV light | {{NER}} (XP defect) |',
  '| Replication base mismatch | Pol error | {{MMR}} (HNPCC/Lynch) |',
  '---',
  '@flow:repair'
]);
S_('G-C5', [
  '> Ionizing radiation → {{double-strand breaks}} (DSBs) → repaired by two distinct pathways',
  '| Pathway | Cell-Cycle Phase | Template | Fidelity &amp; Key Proteins |',
  '| {{HR}} | {{S &amp; G2}} | sister chromatid | \n- exact\n- {{BRCA1/2}} (also meiosis diversity) |',
  '| {{NHEJ}} | mainly G1 | none | quick, {{error-prone}} (indels) |',
  '! Meiotic crossing over uses homologous recombination to boost genetic diversity'
]);

/* ---------- R · Transcription, Processing, Translation & Case 3.2 ---------- */
S_('R-C1', [
  '- Cis elements (DNA: promoter, enhancer, silencer) vs trans factors (proteins: RNA Pol, transcription factors)',
  '| Feature | Prokaryotes | Eukaryotes |',
  '| RNA Pol | 1 holoenzyme + {{sigma factor}} | Pol I (rRNA), {{Pol II}} (mRNA), Pol III (tRNA) |',
  '| mRNA | \n- polycistronic\n- {{coupled}} | \n- monocistronic\n- {{CTD}} coordinates processing |'
]);
S_('R-C2', [
  '- {{5\' m⁷G cap}}: blocks 5\' exonucleases, aids export &amp; recruits 40S for {{translation initiation}}',
  '- {{3\' poly-A tail}}: cleavage &amp; addition signaled by conserved {{AAUAAA}} motif',
  '- Splicing: spliceosome (snRNPs) removes introns (GU–AG) and joins exons',
  '> HbE (codon 26 GAG→AAG) creates cryptic {{5\' donor}} inside Exon 1 → {{shorter Exon 1}} (β-thalassemia)'
]);
S_('R-C3', [
  '- Genetic code: triplet, degenerate ({{wobble}} at 3rd codon base), non-overlapping, unambiguous',
  '- Prokaryotes: Shine-Dalgarno + {{fMet}}',
  '- Eukaryotes: 5\' cap scanning → {{Kozak}} sequence recognizes start {{AUG}}',
  '> {{Aminoacyl-tRNA synthetase}} guarantees fidelity — ribosome only checks codon–anticodon pairing',
  '! Mischarged tRNA is NOT rejected by the ribosome → inserts the {{wrong amino acid}}'
]);
S_('R-C4', [
  '> Elongation (both prok &amp; euk): aminoacyl-tRNA enters A → {{peptidyl transferase}} (large subunit rRNA) transfers chain P→A → {{translocation}} A→P',
  '- Termination: stop codons (UAA, UAG, UGA) bound by release factors (no tRNA)',
  '- Chaperones (Hsp70/Hsp60) fold proteins; misfolded proteins get {{polyubiquitin}} tags → degraded by {{26S proteasome}}',
  '! Proteasome inhibitors (multiple myeloma) → toxic buildup of polyubiquitinated proteins → apoptosis'
]);
S_('R-C5', [
  '- Thalassemia = {{quantitative}} (↓ globin synthesis) vs {{hemoglobinopathy}} = {{qualitative}} (e.g., HbE)',
  '- α-globin = {{4 copies}} on chr 16 (αα/αα)',
  '- β-globin = {{2 copies}} on chr 11',
  '> Gap-PCR (2.5 min extension, max ~2.5 kb):\n- normal αα = {{1,800 bp}}\n- −α³·⁷ = {{2,022 bp}} (~2 kb)\n- −α⁴·² = 1,628 bp (~1.7 kb)',
  '! Gel Lanes:\n- L1 = −α³·⁷/−α⁴·²\n- L2 = −α³·⁷/αα\n- L3 = normal\n- L4 (2 kb only) = husband {{−α³·⁷/−α³·⁷}}'
]);

/* ---------- C · Control of Gene Expression ---------- */
S_('C-C1', [
  '> No lactose → active {{lac repressor}} binds operator → blocks transcription (negative control)',
  '> \n- Lactose present → allolactose removes repressor\n- Low glucose → ↑ {{adenylate cyclase}} → ↑ cAMP → {{CAP-cAMP}} boosts Pol',
  '> High glucose + lactose → ↓ cAMP → {{catabolite repression}} keeps lacZ (β-galactosidase) minimal',
  '! Broth A (Glu + Lac) vs Broth C (Lac only): repressor is OFF in BOTH; difference is low cAMP in A'
]);
S_('C-C2', [
  '- Basal promoter + distant {{enhancers}} (activators via Mediator loop) or silencers',
  '> {{DNA methylation}} at promoter {{CpG islands}} → shuts off {{tumor suppressors}} (no base mutation; e.g., HCC)',
  '> {{Histone acetylation}} (HATs) → neutralizes Lys⁺ tails → loosens nucleosomes → {{↑ transcription}}',
  '! Histone deacetylases (HDACs) reverse the open state and compact chromatin'
]);
S_('C-C3', [
  '> {{Alternative splicing}} → selects tissue-specific {{exon sets}} → multiple proteins from one gene (e.g., tropomyosin)',
  '- {{RNA editing}}: ApoB-100 (liver) vs ApoB-48 (intestine, C→U creates premature stop codon)',
  '- Cytoplasmic {{mRNA stability}} / {{degradation}} (e.g., rapid decay of mutant CFTR transcripts)',
  '! Non-coding RNAs (miRNA / siRNA) bind 3\'-UTR to block translation or trigger mRNA cleavage'
]);
S_('C-C4', [
  '| Iron State | IRE-BP Status | Ferritin (5\'-UTR IRE) | TfR (3\'-UTR IRE) |',
  '| {{Low iron}} | active (binds IRE) | {{blocks translation}} (↓ storage) | {{stabilizes mRNA}} (↑ uptake) |',
  '| High iron | inactive (unbound) | translates freely (↑ storage) | {{endonuclease}} degrades (↓ uptake) |',
  '! AC81 trap: iron scarcity blocks storage translation at the {{5\' end}}; TfR is transferrin RECEPTOR (not transferrin)'
]);

/* ---------- P · Protein Sorting & Membrane Trafficking ---------- */
S_('P-C1', [
  '- Secondary endosymbiosis in P. falciparum → {{apicoplast}} (absent in humans; target of {{fosmidomycin}})',
  '> {{Gated transport}} ({{folded cargo}}): nucleus ({{NLS}} + importin + Ran-GTP) AND {{peroxisome}} (PEX13 phase)',
  '! Peroxisomal PEX defect (VLCFA buildup) is classified under this nuclear-pore-like mechanism in this lecture'
]);
S_('P-C2', [
  '> Mitochondria (post-translational, unfolded): Arg/Lys-rich MTS → outer {{TOM}} → inner {{TIM23}}/TIM22',
  '> ER (co-translational): N-terminal {{hydrophobic signal}} → {{SRP}} pauses translation → docks at Sec61',
  '- ER retention signal = C-terminal {{KDEL}} (retrieved back from Golgi)',
  '---',
  '@flow:sorting'
]);
S_('P-C3', [
  '| Vesicle Coat | Route | Key Cargo / Defect |',
  '| {{COPII}} | ER → cis-Golgi ({{anterograde}}) | defect traps {{procollagen}} inside ER |',
  '| {{COPI}} | Golgi → ER (retrograde) | retrieves KDEL-tagged ER residents |',
  '| {{Clathrin}} | TGN → endosome/lysosome &amp; PM → endosome | \n- M6P receptors\n- LDL uptake |'
]);
S_('P-C4', [
  '> \n- LDL binds LDLR → {{clathrin-mediated}} endocytosis (CME)\n- {{PCSK9}} targets LDLR to lysosomes',
  '> Blocking this protease → spares LDLR → more LDLR recycles → ↑ LDL clearance via CME',
  '- Clathrin-independent uptake: {{FEME}} (fast endophilin) &amp; {{CLIC/GEEC}} (GPI-anchored cargo)',
  '> {{Retrograde}} pathway: PM → early endosome → Golgi → ER (hijacked by Shiga/cholera toxins)'
]);
S_('P-C5', [
  '> {{v-SNARE}} + {{t-SNARE}} zippering → drives vesicle–target membrane fusion',
  '- {{Botulinum}} &amp; tetanus neurotoxins cleave SNAREs → block neurotransmitter exocytosis',
  '> {{α1-antitrypsin}} (Z mutant) → polymerizes inside hepatocyte ER → {{cirrhosis}} + lung {{emphysema}}',
  '! Aberrant FEME endocytosis &amp; altered trafficking also promote cancer cell invasion'
]);

/* ---------- Y · Cell Cycle, Checkpoints & Cell Death ---------- */
S_('Y-C1', [
  '- Interphase: G1 (growth) → S (DNA replication) → G2 (prep)',
  '- {{G0}} = quiescent exit (permanent in {{neurons}})',
  '> Chemotherapy hits actively cycling cells (marrow precursors), largely sparing non-dividing G0 nerve cells',
  '- Mitosis: Prophase → {{Prometaphase}} (envelope breaks, {{kinetochores}} attach) → Metaphase → Anaphase → Telophase',
  '! Metaphase aligns chromosomes at the equator; earlier migration occurs right after envelope breakdown'
]);
S_('Y-C2', [
  '- 3 checkpoints: G1/S (restriction point), G2/M (DNA replication complete), and M (spindle attachment)',
  '> Cyclin D–{{Cdk4/6}} → phosphorylates {{Rb}} → releases {{E2F}} → transcribes S-phase genes',
  '- {{Palbociclib}} (kinase blocker) → keeps Rb bound to E2F → {{G1/S arrest}} (NOT G2/M)',
  '> DNA damage → activates {{p53}} → induces {{p21}} (Cdk inhibitor) → halts cycle for repair or apoptosis'
]);
S_('Y-C3', [
  '- {{Proto-oncogenes}} ("gas pedals", gain-of-function): Cyclin D, Cdk2, {{Myc}}, {{E2F}}, Ras',
  '- {{Tumor suppressors}} ("brakes", loss-of-function): {{Rb}}, p53, p21, BRCA1/2',
  '> {{Taxol}} (paclitaxel) stabilizes microtubules (blocks depolymerization) → arrests {{anaphase}} chromatid separation',
  '! Oncogene mutation is dominant (1 hit); tumor suppressor typically requires 2 hits'
]);
S_('Y-C4', [
  '| Feature | Mitosis | Meiosis |',
  '| Divisions / Daughters | 1 division → 2 identical (2n) | 2 divisions → 4 diverse ({{n}}) |',
  '| Shared feature | {{3 checkpoints}} (G1/S, G2/M, M) | same {{3 checkpoints}} |',
  '> {{Meiosis I nondisjunction}} (chr 21) → 100% abnormal gametes: {{two (n+1)}} &amp; {{two (n−1)}}',
  '! Meiosis II nondisjunction gives 2 normal (n), 1 (n+1), and 1 (n−1)'
]);
S_('Y-C5', [
  '| Feature | Apoptosis (programmed) | Necrosis (accidental) |',
  '| Morphology &amp; Tissue | \n- shrinkage\n- intact membrane\n- {{no inflammation}} | \n- {{swelling}}\n- rupture\n- {{inflammation}} |',
  '> Extrinsic pathway: FasL → {{Fas}} + FADD + procaspase-8 = {{DISC}}',
  '> Intrinsic pathway: cyt c + Apaf-1 + procaspase-9 = {{apoptosome}} (note: struck out in MDCU82 TOC)'
]);

/* ---------- T · Molecular Technology I & II ---------- */
S_('T-C1', [
  '- Conventional PCR: {{denaturation}} (~95°C) → {{annealing}} (50–65°C) → {{extension}} (72°C, Taq)',
  '- {{Real-time RT-PCR}} (RT-qPCR): mRNA → cDNA → quantifies a few specific genes (e.g., 3 targets) cheaply',
  '- {{PCR-RFLP}}: amplifies region + restriction digest → separates normal vs mutant alleles by cut pattern',
  '- Multiplex PCR: multiple primer pairs in one tube (e.g., α-thalassemia gap-PCR)'
]);
S_('T-C2', [
  '- Blots (SNoW DRoP):\n- Southern = DNA\n- {{Northern}} = mRNA\n- Western = protein',
  '- Two-color {{microarray}}: Cy5 (red = tumor) vs Cy3 (green = normal) → red spot = {{↑ in tumor}}',
  '> {{Sanger}} sequencing: {{ddNTPs}} lack a {{3\'-OH}} → terminate elongation → read base by size',
  '- NGS:\n- Illumina (short, accurate)\n- {{PacBio}} ({{long + ultra-accurate}})\n- Nanopore (ultra-long, homopolymer errors)'
]);
S_('T-C3', [
  '- Chromatography:\n- size-exclusion (large elutes first)\n- affinity (ligand)\n- {{ion exchange}} (separates {{HbA1c}} vs HbA)',
  '- {{Cation exchange}}: negatively charged beads bind {{positively charged}} proteins',
  '- {{SDS-PAGE}} sorts denatured proteins purely by MW',
  '- IEF separates by isoelectric point (pI)',
  '- {{ELISA}} (96-well plate): rapid, quantitative, high-throughput screening (e.g., thousands of HIV samples)',
  '---',
  '@flow:moltech'
]);
S_('T-C4', [
  '> Cloning DNA into bacteria: restriction cut → {{DNA ligase}} into plasmid → {{transformation}} → drug selection',
  '- Plasmid essentials: origin of replication ({{ori}}), {{selectable resistance}}, multiple cloning site ({{MCS}})',
  '- Blue-white screening ({{lacZ}}): recombinant insert disrupts β-galactosidase → colorless colony',
  '! Starting from a viral DNA gene does NOT need {{reverse transcription}} (needed only for RNA/intronless cDNA)'
]);
S_('T-C5', [
  '- Natural bacterial role: {{adaptive immune system}} storing phage spacers to destroy re-invading viral DNA',
  '> {{gRNA}} guides complex next to {{PAM}} (5\'-NGG-3\') → {{Cas9}} endonuclease cuts both DNA strands (DSB)',
  '> Cell repairs DSB via {{NHEJ}} (knockout indels) or {{HDR}} (precise knock-in with donor template)',
  '! AC81 key note: know BOTH bacterial immunity AND that this scissor cuts DNA (Cas13 cuts RNA)'
]);
S_('T-C6', [
  '- Gene therapy delivery: viral vectors (AAV, lentivirus) vs non-viral (lipid nanoparticles)',
  '> {{Casgevy}} (first FDA-approved CRISPR therapy): edits patient {{HSCs}} outside the body',
  '> Disrupts erythroid {{BCL11A}} enhancer (repressor) → reactivates {{HbF}} to replace βˢ-globin',
  '- {{SHERLOCK}} diagnostics: uses {{Cas13}} collateral RNA cleavage of a fluorescent reporter'
]);
