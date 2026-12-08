/* Tutor-only Thai notes beyond the slide (2–3 bullets + optional ASCII diagrams per concept card). */
window.TUTOR_NOTES = {
  "M-C1": { b: [
    "ย้ำให้น้องแยก <b>Polyribosome</b> (มีทั้ง Prok & Euk) ออกจาก <b>Polycistronic mRNA</b> และ <b>Coupling</b> (เฉพาะ Prok) เพราะออกสลับกันทั้ง AC81 และ AC82",
    "จำง่าย ๆ: แบคทีเรียไม่มี 'กำแพงห้องนิวเคลียส' ไรโบโซมเลยวิ่งมาเกาะแปลรหัสตั้งแต่สาย mRNA ยังถอดไม่จบ"
  ], d: [
    "Prokaryote : DNA --(transcribe)--> mRNA --(ribosomes IMMEDIATELY translate)--> Protein",
    "Eukaryote  : [Nucleus: DNA -> pre-mRNA -> 5'cap/splice/poly-A] ---> [Cytosol: translate]"
  ] },
  "M-C2": { b: [
    "ชี้ให้น้องเห็นความต่างระหว่าง <b>H-bond ของ backbone</b> (secondary structure) กับ <b>Ionic / Hydrophobic ของ side chain</b> (tertiary & active site)",
    "AC82 ออกเรื่องกลายพันธุ์ Glu (ลบ) → Ala (ไร้ประจุ) ต้องตีโจทย์ให้ทันว่าเป็น Ionic bond"
  ] },
  "M-C3": { b: [
    "AC81 M6 หลอกด้วยคำว่า Heparin ที่หลายคนคิดว่าเป็นยาฉีด/โปรตีน ย้ำว่า Heparin คือ GAG (พอลิเมอร์น้ำตาล) จึงมี glycosidic bond เสมอ"
  ] },
  "M-C4": { b: [
    "ข้อ E ของ AC81 M7 ('Reserve energy for liver to maintain blood glucose') น้องหลายคนเกือบกาผิด! อธิบายว่ายามอดอาหารนาน ๆ กล้ามเนื้อสลายโปรตีนส่ง alanine ไปทำ gluconeogenesis ได้จริง ส่วนฉนวนไฟฟ้า (myelin) คือไขมันชัดเจน"
  ] },

  "E-C1": { b: [
    "เทียบ AC81 E1 (pH 5.86 → zwitterion) กับ AC82 E2 (pH = pKa₁ = 2.34 → เท่ากัน 50:50) คู่กันบนกระดาน จะช่วยให้น้องทำโจทย์กรดอะมิโนได้ทุกรูปแบบ",
    "ย้ำความต่าง β-sheet ภายในแผ่น (H-bond, M4) vs การซ้อนหลายแผ่นเป็น β-amyloid fibril (Hydrophobic, E3)"
  ], d: [
    "pH < 2.34 : NH3+-CH2-COOH (+1)  |  pH = 2.34 : 50:50 (+1 & 0)  |  pH ~5.97 : Zwitterion (0)"
  ] },
  "E-C2": { b: [
    "สอนเทคนิคดูรูปปฏิกิริยา AC81 E6 (Arginase):\n- เห็น H₂O เข้าไปตัดพันธะ → Hydrolase ทันที\n- เห็น NADPH/NADH → Oxidoreductase ทันที",
    "แยก 4 คำที่หน้าตาคล้ายกัน:\n- Apoenzyme (ยังไม่จับ cofactor)\n- Holoenzyme (จับครบ)\n- Proenzyme/Zymogen (รอตัดสาย)\n- Isozyme (คนละสูตรแต่ทำงานเดียวกัน)"
  ] },
  "E-C3": { b: [
    "เปิด Flowchart <b>kinetics</b> ให้ดูทั้ง AC81 ([E]=3 → 1,000 s⁻¹) และ AC82 ([E]=5 → 600 s⁻¹) น้องจะเห็นว่าข้อสอบเปลี่ยนแค่เลข [E]total แต่อย่าหลงเอา 2,970 มาหารแล้วหาช้อยส์ไม่เจอ — ใช้ Vmax = 3,000 จาก 2 × 1,500"
  ] },
  "E-C4": { b: [
    "จำตาราง 3 แถวแบบสั้นที่สุด:\n- Comp = Km ↑\n- Noncomp = Vmax ↓\n- Uncomp = <b>ทั้งคู่ ↓</b> (จับ ES ตัวเดียว)"
  ] },
  "E-C5": { b: [
    "ชี้ให้เห็นว่าความต่าง Km ของ Hexokinase (ต่ำ) กับ Glucokinase (สูง) จะถูกใช้ต่อใน Part II Metabolism บทคาร์โบไฮเดรตด้วย"
  ] },

  "O-C1": { b: [
    "อธิบาย Cholesterol ด้วยคำว่า 'ตัวกันหนาวและกันร้อน':\n- เย็นจัดแทรกไม่ให้ไขมันแข็งตัว\n- ร้อนจัดรั้งไม่ให้ไขมันเหลวเกินไป"
  ] },
  "O-C2": { b: [
    "เตือนว่าไมโทคอนเดรียไม่ได้มีแค่สร้าง ATP แต่เป็นศูนย์บัญชาการ <b>Intrinsic apoptosis</b> ด้วย (ปล่อย cytochrome c ไปสร้าง apoptosome)"
  ] },
  "O-C3": { b: [
    "AC82 O4 ถาม plasma cell ที่หลั่ง antibody เยอะมาก — บอกน้องว่าปกติคู่หูคือ RER + Golgi พอช้อยส์ไม่มี RER ก็เลือก Golgi ได้เลยอย่างมั่นใจ"
  ] },
  "O-C4": { b: [
    "M6P (Mannose 6-phosphate) เติมที่ <b>cis-Golgi</b> นะ ไม่ใช่ที่ ER หรือ Lysosome — ออกตรง ๆ ใน AC82 O5",
    "Gaucher disease มีคีย์เวิร์ด 'crinkled tissue paper' macrophage จำคู่กับเอนไซม์ glucocerebrosidase"
  ] },
  "O-C5": { b: [
    "เชื่อมโยง Peroxisome ตรงนี้เข้ากับบท Protein Sorting (P1): PEX defect ทำให้ VLCFA คั่ง และสไลด์จัด peroxisomal import เป็น Gated transport"
  ] },

  "B-C1": { b: [
    "ช่วยน้องจำ Flippase vs Floppase:\n- Fl<b>i</b>ppase = <b>I</b>nward (เอา PS เข้าข้างใน)\n- Fl<b>o</b>ppase = <b>O</b>utward",
    "Scramblase = ปนกันสองทางตอนเซลล์ตาย"
  ] },
  "B-C2": { b: [
    "กดเดิน Flowchart <b>transport</b> ให้ครบ 4 เคส (Omeprazole, ORS/GLUT2, TTX, Cholera) น้องจะเห็นภาพรวมบท Membrane Pt.2 และ Case 1 ในแผ่นเดียว"
  ] },
  "B-C3": { b: [
    "AC81 B4 และ AC82 B5 ถามฝั่ง <b>basolateral (เข้าเลือด)</b> เหมือนกัน 2 ปีติด! ย้ำให้น้องอ่านโจทย์ดี ๆ ว่าถามฝั่ง apical (SGLT1) หรือ basolateral (GLUT2)"
  ], d: [
    "Lumen --[SGLT1: 2Na+ + Glu, 2° active]--> Enterocyte --[GLUT2: Glu, facilitated]--> Blood"
  ] },
  "B-C4": { b: [
    "TTX ปิดช่อง Na⁺ ซึ่งไอออนไหลลงตาม gradient โดยไม่ใช้ ATP → จึงต้องตอบ <b>Facilitated diffusion</b> (อย่ารีบไปกา Simple diffusion เพราะไอออนมีประจุผ่านชั้นไขมันตรง ๆ ไม่ได้)"
  ] },
  "B-C5": { b: [
    "เล่า Case 1 แบบสนุก ๆ: ทำไมคนเป็น Cystic fibrosis กินอาหารปนเปื้อนอหิวาต์แล้วไม่ท้องเสีย? เพราะ cholera สั่งเปิดประตู CFTR แต่ประตูของคนไข้ CF พังล็อกตายไปแล้ว!"
  ] },

  "K-C1": { b: [
    "ย้ำจุดตาย AC81/82: เส้นใย Microtubule ใช้ GTP ในการต่อสาย แต่ <b>Motor proteins</b> (kinesin, dynein, myosin) ใช้ <b>ATP เสมอ</b>!"
  ] },
  "K-C2": { b: [
    "ชี้ให้น้องจำ 9+2 (motile cilia/flagella) กับ 9+0 (basal body/centriole) และโปรตีน Tau ที่เชื่อมโยงกับ Alzheimer's ใน AC82 K3"
  ] },
  "K-C3": { b: [
    "AC81 K4 (Laminopathy) ตัดช้อยส์ง่ายมาก: อะไรที่อยู่ในนิวเคลียส (envelope, chromatin, nuclear strength) โดนหมด เหลือ intracellular transport ในไซโทพลาซึมที่ไม่เกี่ยว"
  ] },
  "K-C4": { b: [
    "ชี้แจง AC81 K6 อย่างโปร่งใส: เฉลย PS82 ตอบ Cilia (B) เพราะเป็น microtubule ไม่ใช่ actin แต่จริง ๆ Phalloidin ก็ไม่จับ G-actin (E) เหมือนกัน — ให้น้องยึด contrast ระดับโครงสร้าง (Cilia) ตามเฉลย"
  ] },

  "S-C1": { b: [
    "ชี้ให้เห็นว่าสารสื่อสัญญาณส่วนใหญ่เป็น hydrophilic → ต้องมีรีเซพเตอร์ผิวเซลล์และ second messenger เสมอ ส่วน steroid เป็นข้อยกเว้น"
  ] },
  "S-C2": { b: [
    "AC81 S3 เป็นข้อที่คนพลาดบ่อยถ้าไม่แยก <b>GEF vs GAP</b>: จำว่า <b>G</b>PCR = <b>G</b>EF (กระตุ้นแลก GDP→GTP) ส่วน GAP คือตัวปิดสวิตช์!"
  ], d: [
    "GPCR (GEF) --> Galpha-GTP --> Adenylyl cyclase --> cAMP --> PKA"
  ] },
  "S-C3": { b: [
    "ท่องสเต็ป RTK สั้น ๆ 4 คำ: <b>Ligand → Dimer → Auto-P → Grb2–Sos–Ras</b>"
  ] },
  "S-C4": { b: [
    "AC82 S6 ถามตรง ๆ ว่า Phosphatidylinositol ทำหน้าที่อะไร → Cell signaling (เพราะเป็นแม่ของ PIP₂ → IP₃/DAG และ PIP₃)"
  ] },

  "A-C1": { b: [
    "จำคู่โรคให้แม่น:\n- <b>Pemphigus vulgaris</b> = Desmosome (Desmoglein/Cadherin)\n- <b>Gastrocarcinoma metastasis</b> = Adherens junction (E-cadherin–catenin–actin)"
  ] },
  "A-C2": { b: [
    "เล่าจุดระวังของ AC81 A3: หลายคนเห็นคำว่า 'Paracellular junction' ในช้อยส์ A แล้วรีบกา แต่เฉลย PS82 ตอบ B (Cell-cell adhesion) เพราะ Tight junction คุม paracellular permeability ไม่ได้เรียกว่า 'paracellular junction'"
  ] },
  "A-C3": { b: [
    "เตือนเสียงดังสำหรับ AC82 A6: ร่างบันทึกของรุ่น 82 จดเฉลยไว้ว่า selectin แต่สไลด์หน้า 18 เขียนชัดว่า <b>Selectin = rolling</b> และ <b>Integrin = firm adhesion</b>! ให้ยึดตามสไลด์อาจารย์"
  ], d: [
    "Selectin (weak rolling) --> Chemokine --> Integrin LFA-1 + ICAM-1 (FIRM adhesion) --> Diapedesis"
  ] },
  "A-C4": { b: [
    "ชี้จุดเด่นแต่ละตัวใน ECM:\n- Basal lamina = Laminin + Type IV\n- Scurvy = ขาด Vit C → คอลลาเจนไม่เสถียร\n- Marfan = Fibrillin-1"
  ] },
  "A-C5": { b: [
    "อธิบายเลข <b>1/8</b> ใน Case 2 บนกระดาน: เหมือนโยนเหรียญ 3 เหรียญ (สาย α1(III) 3 สาย) ให้ขึ้นหัว (ปกติ) พร้อมกันทั้ง 3 เหรียญ = ½ × ½ × ½ = 1/8!"
  ] },

  "G-C1": { b: [
    "ทวนเลขโครโมโซม Down = 47 และคู่คำตรงข้าม Euchromatin (เปิด) vs Heterochromatin (แน่น, ปิดยีน)"
  ] },
  "G-C2": { b: [
    "แยกทิศ exonuclease ให้ขาด:\n- <b>3'→5' = ถอยหลังแก้คำผิด (proofreading)</b>\n- <b>5'→3' = เดินหน้าลบ RNA primer</b>",
    "เหลือเป็น fragment = ขาด <b>DNA ligase</b>"
  ] },
  "G-C3": { b: [
    "เชื่อมโยง Telomerase กับ 2 ฝั่ง:\n- ปิดในเซลล์ปกติ (fibroblast แก่และหยุดแบ่งตัว)\n- เปิดใหม่ในเซลล์มะเร็ง (แบ่งตัวเป็นอมตะ)"
  ] },
  "G-C4": { b: [
    "เปิด Flowchart <b>repair</b> ไล่เคส AC81 G6 (G→A deamination → BER), AC82 G7 (เบสหาย depurination → BER), UV dimer (NER) และ AC82 G9 (รังสีไอออไนซ์ใน S/G2 → HR)"
  ] },
  "G-C5": { b: [
    "AC82 G9 ใจดีให้คีย์เวิร์ด <b>S phase and G2 phase</b> มาชัดมาก → เพราะมี sister chromatid แล้วจึงใช้ <b>HR</b> เสมอ (ถ้า G1 จึงเป็น NHEJ)"
  ] },

  "R-C1": { b: [
    "เน้นบทบาทหาง CTD ของ RNA Pol II ในยูคาริโอตที่เป็นตัวควบคุม 5' cap, splicing และ poly-A ทันทีขณะถอดรหัส"
  ] },
  "R-C2": { b: [
    "ชี้รูปสไลด์ HbE (r-thal) ให้ชัดสำหรับ AC82 R4: กลายพันธุ์ที่ codon 26 ใน Exon 1 เปิด <b>cryptic 5' donor</b> ทำให้ตัดปลาย Exon 1 ทิ้ง → <b>Exon 1 สั้นลง</b> (ย้ำว่าในร่าง AC82 นิสิตจำคำว่า donor สลับเป็น acceptor)"
  ] },
  "R-C3": { b: [
    "ย้ำความต่าง 5' cap (เรียก 40S มาจับ) vs <b>Kozak sequence</b> (หาตำแหน่ง start AUG ให้ตรง) และเน้นว่าไรโบโซมไม่ตรวจกรดอะมิโนบน tRNA ที่ชาร์จผิด"
  ] },
  "R-C4": { b: [
    "แอบชี้จุดพิมพ์ผิดในเฉลย PS82 ข้อ R9: คำอธิบายพิมพ์คำว่า Ubiquinone (CoQ) แทนที่จะเป็น <b>Ubiquitin</b> แต่ตัวเลือก A (polyubiquitinated proteins) ถูกต้องแน่นอน"
  ] },
  "R-C5": { b: [
    "สอนสูตรคิดเลข Case 3.2 Gap-PCR ภายใน 15 วินาที: extension 2.5 นาที → ขยายได้แค่ ≤2.5 kb!\n- ปกติ 1,800 bp\n- ลบ 3.7 kb จาก 5,722 → ~2,000 bp\n- ลบ 4.2 kb จาก 5,828 → ~1,700 bp\n- → ดู Lane 4 แถบเดี่ยว 2,000 bp = สามี (−α³·⁷/−α³·⁷)"
  ], d: [
    "Lane 1: 2000 + 1700 (-a3.7/-a4.2) | Lane 2: 2000 + 1800 (-a3.7/aa)",
    "Lane 3: 1800 only   (aa/aa)       | Lane 4: 2000 only   (-a3.7/-a3.7 = Husband!)"
  ] },

  "C-C1": { b: [
    "AC82 C1 เป็นข้อที่สวยมาก: น้องมักรีบไปตอบเรื่อง lac repressor แต่ทั้ง Broth A และ C มี lactose ทั้งคู่! ตัวที่ต่างจริง ๆ คือ <b>glucose ใน Broth A ที่กด adenylate cyclase</b>"
  ] },
  "C-C2": { b: [
    "จำง่าย ๆ 2 คู่ตรงข้าม:\n- <b>Methylation = Mute (ปิดยีน)</b>\n- <b>Acetylation = Activate (เปิดยีน)</b>"
  ] },
  "C-C3": { b: [
    "ชี้ให้น้องเห็นภาพสไลด์ tropomyosin (c-splice) ว่า alternative splicing คือเหตุผลที่มนุษย์มียีนแค่ ~20,000 ยีนแต่สร้างโปรตีนได้นับแสนชนิด"
  ] },
  "C-C4": { b: [
    "สอนหลักคิดแบบมีเหตุผล ไม่ต้องท่องจำ: เมื่อ<b>เหล็กต่ำ</b> เซลล์ต้อง <b>(1) หยุดเก็บเหล็ก</b> (ปิด Ferritin ที่ 5' end) และ <b>(2) เร่งดูดเหล็กเข้า</b> (รักษา TfR ที่ 3' end)!"
  ], d: [
    "Low Iron -> IRE-BP ACTIVE -> [5'-UTR Ferritin: BLOCK translation] + [3'-UTR TfR: STABILIZE mRNA]"
  ] },

  "P-C1": { b: [
    "ไฮไลต์ตัวโต ๆ สำหรับ AC82 P1: ตำราเก่าบางเล่มอาจเรียก peroxisome ต่างออกไป แต่สไลด์อาจารย์หน้า 12, 21–22, 29 ระบุชัดว่า <b>Peroxisome = Gated transport</b>! ออกสอบตรงนี้เลย",
    "Fosmidomycin → Apicoplast ของมาลาเรีย (สไลด์หน้า 8) เป็นจุดออกสอบที่ถ้าไม่เปิดสไลด์จะเดายากมาก"
  ] },
  "P-C2": { b: [
    "กดเดิน Flowchart <b>sorting</b> ครบ 5 เคส (PEX, TOM, COPII, PCSK9/CME, Retrograde) จะกวาดคะแนนบทนี้ได้เกือบเต็ม"
  ] },
  "P-C3": { b: [
    "จำทิศ COP แบบคำพ้อง:\n- <b>COPII = Two = To Golgi (ER → Golgi)</b>\n- <b>COPI = One = Back to square one (Golgi → ER)</b>"
  ] },
  "P-C4": { b: [
    "เชื่อม PCSK9 กับบท Lipid Part II: ยาต้าน PCSK9 (เช่น evolocumab) ช่วยรักษา LDLR ให้ดูด LDL กลับเข้าตับผ่าน Clathrin-mediated endocytosis"
  ] },
  "P-C5": { b: [
    "α1-antitrypsin deficiency (Z variant) เกิดโรค 2 อวัยวะจากกลไกคนละแบบ:\n- ตับแข็งจากโปรตีนคั่งใน ER (toxic gain)\n- ถุงลมโป่งพองจากขาดตัวกัน elastase ในปอด (loss of function)"
  ] },

  "Y-C1": { b: [
    "เชื่อมโยงคลินิก: ทำไมคนทำคีโมถึงเม็ดเลือดขาวต่ำและผมร่วงแต่ความจำจาก neuron ยังอยู่? เพราะ neuron พักถาวรที่ G0!"
  ] },
  "Y-C2": { b: [
    "วาดลูกศร Cdk4/6 → P-Rb → ปล่อย E2F → S phase: ถ้า Palbociclib บล็อก Cdk4/6 หรือกลายพันธุ์ทำให้ Rb ไม่ปล่อย E2F ก็จะติดค้างที่ G1/S ทั้งคู่!"
  ] },
  "Y-C3": { b: [
    "จำยา Taxol ง่าย ๆ: Taxol = 'ติดกาว' microtubule → พอถึง Anaphase ที่ต้องหดสายดึงโครมาทิดแยกกันเลยหดไม่ได้!"
  ] },
  "Y-C4": { b: [
    "ย้ำความต่าง Nondisjunction:\n- พลาด <b>Meiosis I</b> = พังหมด 100% (2 ตัวเกิน + 2 ตัวขาด)\n- พลาด <b>Meiosis II</b> = รอดครึ่งหนึ่ง (ปกติ 2, เกิน 1, ขาด 1)"
  ] },
  "Y-C5": { b: [
    "แจ้งน้องว่าสารบัญเฉลย PS82 รุ่น 82 ขีดฆ่าบท Cell Death ออก แต่ทวน DISC (Fas) กับ Necrosis ไว้แค่ 2 นาทีเผื่อโผล่เชื่อมกับบท Organelles"
  ] },

  "T-C1": { b: [
    "สอนวิธีเลือกเทคนิคตามจำนวนยีน:\n- 1–10 ยีน (เช่น 3 ยีนใน AC81 T1) → <b>Real-time RT-PCR</b>\n- นับพันยีนพร้อมกัน → <b>Microarray</b>"
  ] },
  "T-C2": { b: [
    "จำสี Microarray:\n- <b>Red (Cy5) = มะเร็ง</b>\n- <b>Green (Cy3) = ปกติ</b>",
    "ส่วน Sanger หยุดสายเพราะ ddNTP <b>ไม่มี 3'-OH</b>",
    "PacBio เด่นทั้งยาวและแม่น"
  ] },
  "T-C3": { b: [
    "กดเดิน Flowchart <b>moltech</b> ไล่ทวน 5 เคสออกสอบบ่อย และเตือนจุดพิมพ์ผิดในเฉลย PS82 ข้อ T7 (บรรทัดบนพิมพ์ข้อ B แต่ตารางและเนื้อหาคือ <b>C: Ion exchange</b>)",
    "เทคนิคจำ Cation vs Anion exchange: ตั้งชื่อตามประจุ<b>สิ่งที่เราอยากจับ</b> (เม็ดลบจับโปรตีนบวก = Cation exchange)"
  ] },
  "T-C4": { b: [
    "อธิบาย nuance ของ AC81/82 T10: โจทย์ตั้งต้นจากยีน DNA จึงไม่ต้องทำ Reverse transcription (C) แต่ถ้าเป็น RNA virus หรือยีนยูคาริโอตที่มี intron จะต้องใช้ RT สร้าง cDNA ก่อน"
  ] },
  "T-C5": { b: [
    "อธิบายความขัดแย้งใน AC81 T12 อย่างตรงไปตรงมา: เฉลย PS82 เลือก A เพราะมีคำว่า <b>adaptive immune system in bacteria</b> (ซึ่ง AC82 ก็ออกแยกคำนี้ออกมาตรง ๆ) แต่ทางชีววิทยา <b>Cas9 ตัด DNA</b> ไม่ใช่ mRNA (Cas13 ต่างหากที่ตัด RNA)"
  ] },
  "T-C6": { b: [
    "ปิดท้ายด้วย Casgevy ที่กำลังฮิตในวงการแพทย์: แทนที่จะไปซ่อมยีน β-globin โดยตรง เขาใช้วิธีตัด 'ตัวเบรก' (BCL11A) เพื่อปลุก HbF กลับมาแทน!"
  ] }
};
