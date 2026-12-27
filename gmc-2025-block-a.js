// GMC (Gomal Medical College, MTI D.I. Khan) Block A, 1st Year MBBS - BLUE paper, 16 May 2022,
// 91 MCQs from 'GMC Block A 2022 - Solved MCQs with Explanations', filed under the 2025 Block A slot.
// Questions #14-#42 were absent from the source scan, so the guide covers #1-#13 and #43-#120.
// Answers and explanations are taken from the guide. Q.3's key (pH 02) was not among the printed
// options and has been added (one distractor dropped to keep five options); Q.93 and Q.114 are
// printed with only four options. Scan notes like '(printed as ...)' are kept verbatim.
const GMC_2025_A = [
 {
  "stem": "Which one of the following Glucose solutions is isotonic to Plasma?",
  "options": [
   "0.1%",
   "0.2%",
   "5.0%",
   "0.9%",
   "9.0%"
  ],
  "answer": 2,
  "explanation": "A) Wrong: 0.1% glucose is far hypotonic (cells would swell/haemolyse).\nB) Wrong: 0.2% glucose is still markedly hypotonic.\nC) Correct: 5% dextrose (D5W) has an osmolarity of ~278 mOsm/L, which closely matches normal plasma osmolarity (~285–295 mOsm/L), making it isotonic.\nD) Wrong: 0.9% is the isotonic strength for NaCl, not for glucose (0.9% glucose is hypotonic).\nE) Wrong: 9% glucose is strongly hypertonic.\nKey concept: 5% dextrose (D5W) is isotonic in the bag (~278 mOsm/L ≈ plasma), though once infused the glucose is metabolised leaving free water (physiologically hypotonic). Memory trick: Glucose 5% = isotonic; saline 0.9% = isotonic.",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Which one of the following NaCl solutions is isotonic to Plasma?",
  "options": [
   "0.1%",
   "0.2%",
   "5.0%",
   "0.9%",
   "9.0%"
  ],
  "answer": 3,
  "explanation": "A) Wrong: 0.1% NaCl is very hypotonic.\nB) Wrong: 0.2% NaCl is hypotonic.\nC) Wrong: 5% NaCl is hypertonic saline (used carefully for raised ICP/severe hyponatraemia).\nD) Correct: 0.9% NaCl (normal saline) provides ~308 mOsm/L, which is isotonic with human blood plasma.\nE) Wrong: 9% NaCl is extremely hypertonic, never routine.\nKey concept: 0.9% NaCl (normal saline, ~308 mOsm/L) is isotonic with plasma; 0.45% is hypotonic, 3–5% hypertonic. Memory trick: Normal saline = 0.9% NaCl.",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "What is the pH of 0.01 N HCl solution?",
  "options": [
   "01",
   "02",
   "06",
   "09",
   "10"
  ],
  "answer": 1,
  "explanation": "A) Wrong: pH 1 would need [H+] 0.1 N, ten times stronger.\nB) Correct: HCl is a strong acid that dissociates completely. [H+] = 0.01 N = 10−2 M. Therefore, pH = −log(10−2) = 2. The printed paper did not list 02 among its options; it has been added here.\nC) Wrong: pH 6 corresponds to 10^-6 M acid, far weaker.\nD) Wrong: pH 9 is alkaline, impossible for an HCl solution.\nE) Wrong: pH 10 is strongly alkaline — impossible here.\nKey concept: pH = −log[H+]; 0.01 N HCl fully dissociates to [H+] = 10^-2, so pH = 2 (options as printed originally omitted 02, added in this bank). Memory trick: 0.01 M strong acid → pH 2 (count the zeros).",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "A polysaccharide which acts as plasma expander?",
  "options": [
   "Inulin",
   "Dextran",
   "Amylose",
   "Glycogen",
   "Cellulose"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Inulin is the GFR marker polysaccharide (fructan), not a plasma expander.\nB) Correct: Dextran is a branched polymer of glucose produced by bacteria (Leuconostoc mesenteroides) and used clinically as an intravenous plasma volume expander.\nC) Wrong: Amylose is plant starch (food), rapidly digested, not infused.\nD) Wrong: Glycogen is the body's own storage polymer inside cells.\nE) Wrong: Cellulose is indigestible plant fibre (beta linkages).\nKey concept: Dextran, a bacterial glucose polymer (Leuconostoc), is a colloid plasma expander whose molecules stay intravascular and hold water oncotically until blood is available. Memory trick: Dextran expands plasma (colloid bridge to blood).",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Invert sugar is?",
  "options": [
   "Lactose",
   "Sucrose",
   "Mannose",
   "Fructose",
   "Hydrolytic products of sucrose"
  ],
  "answer": 4,
  "explanation": "A) Wrong: Lactose is milk sugar (glucose + galactose), not invert sugar.\nB) Wrong: Sucrose is the STARTING sugar; invert sugar is what its hydrolysis yields.\nC) Wrong: Mannose is a single monosaccharide (C-2 epimer of glucose).\nD) Wrong: Fructose alone is only half of the hydrolysis mixture (and its strong levorotation names the mix).\nE) Correct: Hydrolysis of dextrorotatory sucrose yields an equimolar mixture of glucose and fructose, which is levorotatory overall—hence called \"invert sugar.\"\nKey concept: Invert sugar = the glucose + fructose mixture from sucrose hydrolysis; fructose's levorotation outweighs glucose's dextrorotation, inverting the net rotation. Memory trick: Split sucrose and the polarimeter flips — invert sugar.",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "The carbohydrate reserve in human body is:",
  "options": [
   "Starch",
   "Cellulose",
   "Glucose",
   "Glycogen",
   "Inulin"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Starch is the PLANT storage carbohydrate.\nB) Wrong: Cellulose is plant structural fibre, indigestible to humans.\nC) Wrong: Free glucose is the circulating fuel, kept at gram quantities — not the reserve.\nD) Correct: Glycogen is the primary storage polysaccharide in humans, stored mainly in the liver and skeletal muscles.\nE) Wrong: Inulin is a plant fructan (used to measure GFR).\nKey concept: Glycogen is the human carbohydrate reserve (liver ~100 g for blood glucose, muscle ~400 g for local use), rapidly mobilised by glucagon/adrenaline. Memory trick: Animals store glycogen; plants store starch.",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "The repeating unit in hyaluronic acid is:",
  "options": [
   "Glucuronic acid and galactose",
   "Glucuronic acid and galactosamine",
   "Glucuronic acid and glucosamine",
   "Glucuronic acid and N-acetyl glucosamine",
   "Glucuronic acid and N-acetyl galactosamine"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Galactose does not enter hyaluronate's disaccharide.\nB) Wrong: Glucuronic acid + galactosamine (unspecified acetylation) is not the hyaluronate pair (galactosamine characterises other GAGs).\nC) Wrong: It must be the N-ACETYLATED glucosamine; plain glucosamine appears in heparin-type chemistry contexts rather than hyaluronate's repeating unit.\nD) Correct: Hyaluronic acid is an unsulfated glycosaminoglycan composed of repeating disaccharide units of D-glucuronic acid and N-acetyl-D-glucosamine.\nE) Wrong: Glucuronic acid + N-acetylGALACTOSamine (sulfated) = chondroitin sulfate of cartilage.\nKey concept: Hyaluronic acid repeats D-glucuronic acid + N-acetyl-D-glucosamine — the only unsulfated GAG, a joint/vitreous lubricant. Memory trick: Hyaluronate: glucuronate + GlcNAc (no sulfate).",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "A 30-year-old non-smoking woman presents with progressive shortness of breath; her sister had unexplained lung disease. Most likely etiology?",
  "options": [
   "Deficiency of proline hydroxylase",
   "Deficiency of α1-antitrypsin (printed as α2-antitrypsin)",
   "Deficiency in dietary vitamin C",
   "Decreased elastase activity",
   "Increased collagenase activity"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Proline hydroxylase deficiency (vitamin-C-dependent collagen step) would impair collagen (scurvy-like), not cause familial emphysema.\nB) Correct: Early-onset emphysema in a non-smoker with a family history is classic for α1-antitrypsin deficiency, which leads to unopposed neutrophil elastase destruction of alveolar walls.\nC) Wrong: Dietary vitamin C deficiency causes scurvy (bleeding gums, poor healing), not early emphysema.\nD) Wrong: Decreased elastase activity would PROTECT lungs; disease comes from EXCESS unopposed elastase.\nE) Wrong: Increased collagenase activity attacks collagen (joints/periodontium more than alveolar elastic walls in this family picture).\nKey concept: Alpha-1 antitrypsin deficiency (printed as alpha-2 in the paper) leaves neutrophil elastase unopposed, destroying alveolar walls → early panacinar emphysema in non-smokers with family history (plus liver disease from polymerised protein). Memory trick: Young non-smoker with emphysema + family history = alpha-1 antitrypsin.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Mucopolysaccharidoses are inherited storage diseases. They are caused by:",
  "options": [
   "An increased rate of synthesis of proteoglycans",
   "The synthesis of polysaccharides with an altered structure",
   "Defects in the degradation of proteoglycans",
   "The synthesis of abnormally small amounts of protein cores",
   "An insufficient amount of proteolytic enzymes"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Over-synthesis of proteoglycans is not the storage mechanism; degradation fails.\nB) Wrong: The polysaccharides synthesised are structurally normal; they accumulate because they cannot be broken down.\nC) Correct: Mucopolysaccharidoses result from inherited deficiencies of lysosomal enzymes required to degrade glycosaminoglycans (mucopolysaccharides).\nD) Wrong: Protein cores are made normally — the GAG chains attached to them are what pile up.\nE) Wrong: 'Proteolytic enzymes' vaguely names protein-cutters; the missing enzymes are specific lysosomal GAG-degrading enzymes (hydrolases/sulfatases).\nKey concept: Mucopolysaccharidoses = lysosomal enzyme deficiencies blocking glycosaminoglycan degradation (e.g., Hurler: alpha-L-iduronidase), so GAGs accumulate in lysosomes of many tissues. Memory trick: MPS: normal GAGs, missing lysosomal scissors.",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "In active transport through cell membrane:",
  "options": [
   "Only energy is needed",
   "Energy plus carrier is needed",
   "Only carrier is needed",
   "Neither energy nor carrier is needed",
   "None of the above"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Energy alone cannot move a solute uphill without a carrier protein.\nB) Correct: Active transport moves solutes against their electrochemical gradient and requires both a specific carrier protein and metabolic energy (ATP).\nC) Wrong: A carrier without energy only facilitates downhill diffusion (facilitated diffusion).\nD) Wrong: Neither energy nor carrier describes simple diffusion, not active transport.\nE) Wrong: 'None of the above' fails because B states both requirements exactly.\nKey concept: Active transport needs BOTH a specific carrier/pump and metabolic energy (ATP directly in primary, Na+ gradient in secondary transport). Memory trick: Uphill transport = carrier + energy (always two tickets).",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Which of the organelles is self-replicative?",
  "options": [
   "Lysosomes",
   "Golgi Apparatus",
   "Endoplasmic Reticulum",
   "Mitochondria",
   "Centrioles"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Lysosomes bud from Golgi/endosomal pathways; not self-replicative.\nB) Wrong: Golgi grows from ER vesicles; no independent replication.\nC) Wrong: ER extends from nuclear membrane/pre-existing ER; no genome.\nD) Correct: Mitochondria contain their own circular DNA and ribosomes, allowing them to replicate independently by binary fission.\nE) Wrong: Centrioles duplicate on a template but carry no DNA of their own — mitochondria own the title.\nKey concept: Mitochondria are self-replicative (own circular DNA, 70S ribosomes, fission; endosymbiotic, maternally inherited). Memory trick: Mitochondria replicate themselves (mum's gift).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "In dialysis, protein molecules are separated on the basis of:",
  "options": [
   "Molecular size",
   "Net molecular charge",
   "Dialysis coefficient",
   "Pressure across the semi-permeable membrane",
   "None of the above"
  ],
  "answer": 0,
  "explanation": "A) Correct: Dialysis uses a semi-permeable membrane that retains large molecules (like proteins) while allowing smaller solutes to diffuse through.\nB) Wrong: Charge-based separation is electrophoresis/ion-exchange, not dialysis.\nC) Wrong: 'Dialysis coefficient' is not the physical basis asked (size exclusion by pores is).\nD) Wrong: Pressure drives ultrafiltration/haemofiltration; classic dialysis separates by diffusion across size-selective pores.\nE) Wrong: 'None' fails — molecular size is precisely the basis.\nKey concept: Dialysis separates by molecular size: small solutes cross the semipermeable membrane, proteins and cells are retained. Memory trick: Dialysis = size sieve (small out, protein stays).",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Hyperviscosity Syndrome is due to increased plasma concentration of:",
  "options": [
   "Protein",
   "Phosphosphingosides",
   "Hyaluronic acid",
   "Chondroitin sulphate",
   "Lecithins"
  ],
  "answer": 0,
  "explanation": "A) Correct: Hyperviscosity syndrome is most commonly caused by elevated plasma proteins, especially paraproteins/immunoglobulins (e.g., IgM in Waldenström macroglobulinemia).\nB) Wrong: Phosphosphingosides (sphingomyelin etc.) do not raise plasma viscosity in this syndrome.\nC) Wrong: Hyaluronic acid excess is not the classic hyperviscosity cause (it thickens joint fluid locally).\nD) Wrong: Chondroitin sulfate is a cartilage GAG, not a plasma viscosity driver.\nE) Wrong: Lecithins (phosphatidylcholine) at high level do not produce hyperviscosity syndrome.\nKey concept: Hyperviscosity syndrome follows excess plasma PROTEIN — paraproteins, especially pentameric IgM (Waldenstrom), causing blurred vision, bleeding and neurological symptoms (treated by plasmapheresis). Memory trick: Thick blood = too much protein (IgM is the thickest).",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Majority of the erythropoietin is formed in?",
  "options": [
   "Kidneys",
   "Liver",
   "Bone marrow",
   "Lungs",
   "Yolk sac"
  ],
  "answer": 0,
  "explanation": "A) Correct: About 90% of erythropoietin (EPO) is produced by peritubular interstitial cells of the kidneys in response to hypoxia; the liver produces most of the remainder.\nB) Wrong: Liver makes ~10% of EPO (more in fetal life), not the majority in adults.\nC) Wrong: Bone marrow RESPONDS to EPO; it does not produce it.\nD) Wrong: Lungs do not secrete EPO.\nE) Wrong: Yolk sac is an early haematopoietic site, not the EPO source.\nKey concept: Kidneys (peritubular interstitial cells sensing hypoxia via HIF) produce ~90% of erythropoietin — hence anaemia of chronic kidney disease and EPO therapy. Memory trick: Kidneys make EPO; marrow obeys it.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "A 20-year-old patient has lethargy, pale skin/conjunctivae/nails, Hb 7.0 g/dL, and large RBCs on blood film. Diagnosis?",
  "options": [
   "Macrocytic anemia",
   "Microcytic anemia",
   "Iron deficiency anemia",
   "Polycythemia",
   "Sickle cell anemia"
  ],
  "answer": 0,
  "explanation": "A) Correct: Low hemoglobin with enlarged red blood cells (high MCV) defines macrocytic anemia (e.g., vitamin B12 or folate deficiency).\nB) Wrong: Microcytic anaemia has SMALL cells (iron deficiency) — this film shows large cells.\nC) Wrong: Iron deficiency anemia is microcytic hypochromic, opposite morphology here.\nD) Wrong: Polycythemia is EXCESS red cells/haemoglobin, not Hb 7.\nE) Wrong: Sickle cell anaemia shows sickled cells/haemolysis with normal-low size, not large RBCs.\nKey concept: Low Hb with LARGE red cells (high MCV) = macrocytic anaemia (B12/folate deficiency — impaired DNA synthesis, hypersegmented neutrophils). Memory trick: Big cells, low Hb = macrocytic (think B12/folate).",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "What are the fixed tissue macrophages of skin called?",
  "options": [
   "Kupffer cells",
   "Dendritic cells",
   "Alveolar cells",
   "Histiocytes",
   "Hepatocytes"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Kupffer cells are liver (sinusoidal) macrophages.\nB) Wrong: Dendritic cells are antigen-presenting cells (though skin Langerhans are dendritic, the CLASSIC fixed skin/connective tissue macrophage term asked is histiocyte).\nC) Wrong: 'Alveolar cells' names lung macrophages (dust cells) or pneumocytes, not skin.\nD) Correct: Fixed tissue macrophages in connective tissue and skin are classically called histiocytes (whereas Kupffer cells are in the liver).\nE) Wrong: Hepatocytes are liver parenchymal cells, not macrophages.\nKey concept: Fixed tissue macrophages of connective tissue/skin are histiocytes (organ variants: Kupffer–liver, dust cells–lung, microglia–brain). Memory trick: Histiocyte = stationary macrophage of connective tissue/skin.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "What is the first line of defense in inflammation?",
  "options": [
   "Mobile macrophages",
   "Neutrophils",
   "Fixed tissue macrophages",
   "Increased bone marrow production of WBCs",
   "Red blood cells"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Mobile (wandering) macrophages arrive later, recruited to the site.\nB) Wrong: Neutrophils are the SECOND line (first recruited blood cells, within hours).\nC) Correct: According to Guyton & Hall, tissue macrophages already present in the tissue form the first line of defense within minutes of inflammation.\nD) Wrong: Increased marrow WBC production is a late (days) reinforcement.\nE) Wrong: Red blood cells play no defence role.\nKey concept: Guyton's lines of defence: resident tissue macrophages fight within minutes (first line); neutrophil infiltration follows, then monocyte-macrophages, then marrow output. Memory trick: First line = macrophages already living there.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Which of the following cells are involved in allergic reactions?",
  "options": [
   "Basophils",
   "Eosinophils",
   "Mast cells",
   "Both a and c",
   "Neutrophils"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Basophils alone are only half the keyed pair (mast cells complete it) — as a single best answer 'both a and c' wins.\nB) Wrong: Eosinophils modulate/late-phase allergy and kill parasites (major basic protein) but are not the IgE-histamine trigger cells asked.\nC) Wrong: Mast cells alone likewise complete only with basophils per the key.\nD) Correct: Both basophils and mast cells carry IgE receptors and release histamine and other mediators during immediate allergic (type I hypersensitivity) reactions.\nE) Wrong: Neutrophils fight bacteria (pus), not the allergic mediator release asked.\nKey concept: Basophils AND mast cells bear high-affinity IgE receptors (FceRI) and discharge histamine in type I allergic reactions. Memory trick: Allergy's trigger cells: mast cells + basophils (IgE-loaded).",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Which of the following cells mediate cell-mediated immunity?",
  "options": [
   "T cells",
   "B cells",
   "Both a and b",
   "Macrophages",
   "Cytotoxic cells"
  ],
  "answer": 0,
  "explanation": "A) Correct: T lymphocytes (CD4+ helper and CD8+ cytotoxic T cells) mediate cell-mediated immunity, whereas B cells mediate humoral immunity.\nB) Wrong: B cells mediate HUMORAL immunity (antibodies).\nC) Wrong: 'Both' fails — only T cells are cellular arm.\nD) Wrong: Macrophages present antigen and phagocytose; they support but do not 'mediate' cell-mediated immunity as the named arm.\nE) Wrong: 'Cytotoxic cells' (NK/CD8 effectors exist) — the textbook mediator named is T cells broadly (helpers + cytotoxic).\nKey concept: Cell-mediated immunity is the T-lymphocyte arm (CD4 helpers orchestrating, CD8 cytotoxic killers), while B cells/plasma cells run humoral immunity. Memory trick: T = cellular, B = humoral (antibodies).",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "The preprocessing of T lymphocytes takes place in:",
  "options": [
   "Thymus",
   "Bone marrow",
   "Lungs",
   "Kidneys",
   "Liver"
  ],
  "answer": 0,
  "explanation": "A) Correct: T-cell precursors originate in bone marrow but migrate to the thymus for maturation, selection, and acquisition of immunocompetence.\nB) Wrong: Bone marrow is where T-cell precursors are BORN (and B cells mature), but T preprocessing/maturation needs the thymus.\nC) Wrong: Lungs play no lymphocyte-education role.\nD) Wrong: Kidneys play none either (they make EPO).\nE) Wrong: Liver is a fetal haematopoietic site, not adult T-cell school.\nKey concept: T lymphocytes are preprocessed (educated/selected) in the thymus — positive and negative selection conferring immunocompetence and self-tolerance ('T' for thymus). Memory trick: T cells graduate from the thymus.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Which of the following is true regarding passive immunity?",
  "options": [
   "Infusion of antibodies and active T-cells",
   "Injection of antigen",
   "Tetanus toxoid",
   "BCG",
   "Spleen"
  ],
  "answer": 0,
  "explanation": "A) Correct: Passive immunity provides immediate, temporary protection by transferring preformed antibodies (or sensitized T cells) rather than stimulating the host immune system with an antigen.\nB) Wrong: Injecting antigen stimulates ACTIVE immunity (slow, lasting).\nC) Wrong: Tetanus toxoid is an active-immunisation vaccine.\nD) Wrong: BCG is a live active vaccine (TB).\nE) Wrong: Spleen is an organ, not an immunity transfer.\nKey concept: Passive immunity = receiving preformed antibodies (immunoglobulin, antitoxin) or sensitised T cells: immediate but temporary, no memory. Memory trick: Passive = borrowed antibodies (instant, short-lived).",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "A 20-year-old presents with shortness of breath and wheezing, diagnosed with asthma. Asthma is an example of?",
  "options": [
   "Delayed type hypersensitivity",
   "Antigen-antibody mediated rapid type hypersensitivity",
   "Innate immunity",
   "Acquired immunity",
   "Infusion of suppressor cells"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Delayed-type (type IV, T-cell) hypersensitivity takes 24–72 h (Mantoux), not wheezy minutes.\nB) Correct: Allergic asthma is a classic Type I (immediate/rapid) hypersensitivity reaction mediated by IgE antibodies bound to mast cells and basophils.\nC) Wrong: Innate immunity is the non-specific first defence (barriers, phagocytes) — asthma is adaptive/antibody-driven.\nD) Wrong: 'Acquired immunity' is the umbrella containing this reaction but the specific mechanism asked is rapid antigen–antibody (IgE) hypersensitivity.\nE) Wrong: 'Infusion of suppressor cells' is not an asthma mechanism/category.\nKey concept: Allergic asthma is type I rapid (immediate) hypersensitivity: antigen meets IgE on mast cells → histamine/leukotriene bronchospasm within minutes. Memory trick: Asthma attack in minutes = type I (IgE) rapid hypersensitivity.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Communication is ______ of ideas, information, and feelings.",
  "options": [
   "Implementation",
   "Dictation",
   "Sharing",
   "Understanding",
   "Derivation"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Implementation means putting plans into action, not exchanging ideas.\nB) Wrong: Dictation is one-way speaking for transcription.\nC) Correct: Communication is formally defined as the two-way sharing or exchange of ideas, information, thoughts, and feelings.\nD) Wrong: Understanding is the RESULT hoped for, not the process definition asked.\nE) Wrong: Derivation means obtaining from a source, not sharing between people.\nKey concept: Communication is defined as the SHARING (two-way exchange) of ideas, information and feelings between sender and receiver. Memory trick: Communication = sharing (send + receive).",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Which feature of a system is unlikely to lead to a stable homeostatic system?",
  "options": [
   "Negative feedback",
   "Positive feedback",
   "Redundancy",
   "Complexity",
   "Humoral immunity"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Negative feedback STABILISES homeostasis (the core mechanism).\nB) Correct: Positive feedback amplifies the initial change away from baseline, causing instability or a vicious cycle unless terminated by an external mechanism.\nC) Wrong: Redundancy (backup pathways) protects stability.\nD) Wrong: Complexity with feedback networks generally buffers stability.\nE) Wrong: Humoral immunity is a defence system, not a feedback feature threatening stability.\nKey concept: Positive feedback amplifies deviations (vicious cycles — e.g., decompensated shock) and so destabilises homeostasis unless externally terminated (childbirth, clotting are controlled exceptions). Memory trick: Positive feedback = runaway; negative = stable.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Most common abundant cell membrane lipids are?",
  "options": [
   "Sphingolipids",
   "Phospholipids",
   "Cholesterol",
   "Triglycerides",
   "Nuclei"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Sphingolipids are important (myelin, signalling) but less abundant than phospholipids overall.\nB) Correct: Amphipathic phospholipids form the fundamental lipid bilayer matrix of all biological membranes.\nC) Wrong: Cholesterol stiffens/modulates membranes at lower molar amounts than the phospholipid bulk (except some membranes approach parity).\nD) Wrong: Triglycerides are storage fat, essentially absent from membranes.\nE) Wrong: 'Nuclei' are organelles, not lipids.\nKey concept: Phospholipids are the most abundant membrane lipids, their amphipathic bilayer forming every cell membrane's fabric. Memory trick: Membranes are mostly phospholipid bilayer.",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Organelles that neutralize drugs and toxins are?",
  "options": [
   "Nuclei",
   "Mitochondria",
   "Lysosomes",
   "Peroxisomes",
   "None of the above"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Nuclei house DNA/transcription; they do not neutralise toxins.\nB) Wrong: Mitochondria make ATP; some drug metabolism occurs via associated systems but detox is not their headline role.\nC) Wrong: Lysosomes digest microbes/organelles with acid hydrolases; toxin neutralisation is peroxisomal (and smooth ER in liver).\nD) Correct: Peroxisomes contain oxidative enzymes and catalase that detoxify alcohol, drugs, and hydrogen peroxide (H2O2).\nE) Wrong: 'None of the above' fails — peroxisomes (D) do neutralise drugs/toxins and peroxide.\nKey concept: Peroxisomes oxidise and neutralise drugs/toxins (alcohol) and hydrogen peroxide via catalase; Zellweger syndrome (absent peroxisomes) devastates infants. Memory trick: Peroxisomes peroxide-proof the cell (catalase cleans up).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Worn-out organelles are transferred to lysosomes by which of the following?",
  "options": [
   "Autophagosomes",
   "Granular endoplasmic reticulum",
   "Mitochondria",
   "Golgi Apparatus",
   "Both (a) and (b)"
  ],
  "answer": 0,
  "explanation": "A) Correct: Autophagy wraps damaged or worn-out organelles inside a double-membraned autophagosome, which then fuses with a lysosome for degradation.\nB) Wrong: Granular (rough) ER synthesises proteins; it does not ferry old organelles to lysosomes.\nC) Wrong: Mitochondria are themselves cargo (mitophagy) sometimes, not the transport vehicle.\nD) Wrong: Golgi packages secretions/lysosomal enzymes but does not deliver worn organelles for disposal.\nE) Wrong: The pair fails because rough ER is not the carrier; autophagosomes alone are.\nKey concept: Autophagosomes (double-membrane vesicles of autophagy) engulf worn organelles and fuse with lysosomes for recycling (autophagy/mitophagy). Memory trick: Autophagosome = the rubbish truck to the lysosome.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Which statement is true for both pinocytosis and phagocytosis?",
  "options": [
   "Involves the recruitment of actin filaments",
   "Is only observed in macrophages & neutrophils",
   "Does not require ATP",
   "Endocytotic vesicles fuse with ribosomes that release hydrolases",
   "None of the above"
  ],
  "answer": 0,
  "explanation": "A) Correct: Both pinocytosis and phagocytosis are ATP-dependent endocytic processes driven by actin cytoskeleton remodeling.\nB) Wrong: Phagocytosis is professional (macrophages/neutrophils), but PINOCYTOSis occurs in virtually all cells — so 'only observed in' fails for the pair.\nC) Wrong: Both REQUIRE ATP (endocytosis is active) — 'does not require' is false.\nD) Wrong: Endocytic vesicles fuse with LYSOSOMES (whose hydrolases digest cargo), never ribosomes.\nE) Wrong: 'None' fails because actin recruitment is genuinely common to both.\nKey concept: Both pinocytosis (drinking) and phagocytosis (eating) remodel the actin cytoskeleton (and burn ATP) to invaginate membrane. Memory trick: Eating and drinking both need actin (and ATP).",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "The Resting Membrane Potential (RMP) is caused by:",
  "options": [
   "Diffusion of Cl− ions outside the cell",
   "Diffusion of Na+ ions inside the cell",
   "Diffusion of K+ ions outside the cell",
   "Opening of chemically activated ion channels",
   "Opening of voltage-activated ion channels"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Cl- diffusion contributes little; chloride largely follows other ions.\nB) Wrong: Na+ leaks IN only slightly (membrane is poorly Na+-permeable at rest) — this leak actually slightly offsets negativity.\nC) Correct: At rest, the plasma membrane is far more permeable to K+ than to Na+. Outward diffusion of K+ down its concentration gradient generates the negative inside potential.\nD) Wrong: Chemically (ligand) activated channels mediate synaptic potentials, not the resting potential's basis.\nE) Wrong: Voltage-activated channels open during action potentials, not at rest.\nKey concept: Resting membrane potential (about −70 to −90 mV) arises chiefly from K+ diffusing OUT through leak channels (membrane most permeable to K+), leaving trapped anions behind. Memory trick: Rest is potassium leaking out (inside stays negative).",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Repolarization phase of the action potential:",
  "options": [
   "Occurs first gradual then becomes fast",
   "Results from opening of the Ca-gates",
   "Is represented by ascending limb of spike",
   "Results from closure of the Na-gates & opening of K-gates",
   "Is followed by appearance of response"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Repolarisation is brisk (fast K+ efflux), not 'first gradual then fast' as its definition.\nB) Wrong: Ca2+ gates shape the plateau of CARDIAC potentials; nerve repolarisation is K+-driven after Na+ inactivation.\nC) Wrong: The ascending limb is DEpolarisation; repolarisation is the descending limb.\nD) Correct: Inactivation of voltage-gated Na+ channels stops Na+ influx, while opening of voltage-gated K+ channels drives K+ efflux, restoring the negative resting potential.\nE) Wrong: 'Followed by appearance of response' garbles sequence (response follows the whole impulse).\nKey concept: Repolarisation: voltage-gated Na+ channels inactivate (closure) while voltage-gated K+ channels open, K+ efflux restoring internal negativity. Memory trick: Sodium doors shut, potassium doors open — potential falls.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Local excitatory state is characterized by the following EXCEPT:",
  "options": [
   "Magnitude is directly proportional to intensity of sub-minimal stimulus",
   "Can be summated",
   "Obeys all-or-none rule",
   "Propagation is decremental",
   "Occurs due to depolarization or hyperpolarization"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Magnitude proportional to stimulus intensity is TRUE of graded local potentials.\nB) Wrong: Local potentials CAN summate (temporal/spatial) — true, not the exception.\nC) Correct: Local (graded) potentials do not obey the all-or-none law; only action potentials do.\nD) Wrong: Decremental (fading) propagation is true of local potentials.\nE) Wrong: Local states can be depolarising OR hyperpolarising — true.\nKey concept: The EXCEPT: local (graded) potentials do NOT obey the all-or-none law — that law belongs to action potentials only. Memory trick: Graded potentials grade; action potentials are all-or-none.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "The molecular basis for the absolute refractory period following the action potential:",
  "options": [
   "Na-channels enter the inactive state and cannot be reopened",
   "Na-channels are removed from the cell membrane",
   "Na-channels enter inactive state but can be excited by strong stimulus",
   "Na-channels become damaged during conduction",
   "None of the above"
  ],
  "answer": 0,
  "explanation": "A) Correct: During the absolute refractory period, inactivation gates of voltage-gated Na+ channels are closed, making it impossible to fire another action potential regardless of stimulus strength.\nB) Wrong: Channels are not removed from the membrane; they gate in place.\nC) Wrong: In the ABSOLUTE period no stimulus, however strong, can reopen inactivated channels — excitable-by-strong-stimulus describes the RELATIVE period.\nD) Wrong: Channels are not damaged (they recover spontaneously on repolarisation).\nE) Wrong: 'None' fails — option A is the exact mechanism.\nKey concept: Absolute refractory period = voltage-gated Na+ channels trapped in the INACTIVATED state until repolarisation resets them; no new action potential is possible at any stimulus strength. Memory trick: Inactivated sodium channels = absolute silence.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Currents A: 15 mA, B: 25 mA, C: 40 mA, D: 30 mA (threshold = 20 mA). Which induces the biggest action potential?",
  "options": [
   "A",
   "C",
   "D",
   "B",
   "B, C, D will induce action potential of the same magnitude"
  ],
  "answer": 4,
  "explanation": "A) Wrong: 15 mA is SUBthreshold (below 20) — no action potential at all.\nB) Wrong: 40 mA cannot make a BIGGER action potential (all-or-none caps amplitude).\nC) Wrong: 30 mA likewise produces the standard amplitude, not a different one.\nD) Wrong: 25 mA produces the same full-size action potential as any suprathreshold stimulus.\nE) Correct: By the all-or-none law, any suprathreshold stimulus (B, C, D ≥ 20 mA) produces an action potential of the exact same maximum amplitude.\nKey concept: All-or-none law: every suprathreshold stimulus (25, 30, 40 mA) fires an identical maximal action potential; the subthreshold 15 mA fires none. Memory trick: Above threshold, size never changes (all-or-none).",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "An emotionally intelligent person can:",
  "options": [
   "Accurately perceive emotions",
   "Think without emotions",
   "Disregard emotional meaning",
   "Have difficulty managing own emotions",
   "Have difficulty managing others' emotions"
  ],
  "answer": 0,
  "explanation": "A) Correct: Emotional intelligence involves accurately perceiving, understanding, using, and managing emotions in oneself and others.\nB) Wrong: Emotional intelligence involves USING emotions in thinking, not thinking without them.\nC) Wrong: Disregarding emotional meaning is the opposite of EI.\nD) Wrong: Difficulty managing one's OWN emotions marks LOW emotional intelligence.\nE) Wrong: Difficulty managing others' emotions likewise marks low EI.\nKey concept: Emotional intelligence begins with accurately PERCEIVING emotions (self and others), then understanding, using and managing them (Mayer–Salovey model). Memory trick: EI starts with perceiving feelings accurately.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Mutual prayer such as \"only Allah granteth the health\" (Allah hi sehat deta hai) is an example of:",
  "options": [
   "Belief",
   "Value",
   "Norms",
   "Social structure",
   "Role"
  ],
  "answer": 0,
  "explanation": "A) Correct: A conviction held to be true about health, illness, or higher power is a cultural/religious belief.\nB) Wrong: A value is a broader standard of worth guiding behaviour; a specific conviction about healing is a belief.\nC) Wrong: Norms are shared behavioural rules/expectations, not inner convictions.\nD) Wrong: Social structure is the organisation of relationships/institutions.\nE) Wrong: A role is expected behaviour attached to a status.\nKey concept: \"Only Allah grants health\" is a BELIEF — a conviction accepted as true about how healing works (beliefs shape health-seeking behaviour). Memory trick: Held-as-true conviction = belief.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "People with Type A personality are more vulnerable to:",
  "options": [
   "Psychiatric disorders",
   "Same incidence of heart disease as general population",
   "Increased incidence of eye disease",
   "Increased incidence of heart disease",
   "Increased incidence of ear disease"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Psychiatric disorders are not the classic Type A disease link.\nB) Wrong: Type A risk is HIGHER than the general population, not the same.\nC) Wrong: Eye disease has no Type A association.\nD) Correct: Type A personality traits (competitive, hostile, time-urgent) are classically associated with an elevated risk of coronary heart disease.\nE) Wrong: Ear disease likewise none.\nKey concept: Type A personality (hostile, competitive, time-urgent) carries an increased incidence of coronary HEART disease (classic Friedman & Rosenman finding). Memory trick: Type A → heart attacks (hostility hurts coronaries).",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Common characteristics of Type B persons are:",
  "options": [
   "Hard driving",
   "Easy going",
   "Non-competitive",
   "Become disorganized under stress",
   "Jittery and irritable under stress"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Hard driving describes Type A ambition.\nB) Correct: Type B individuals are characterized as relaxed, patient, and easy-going (though \"non-competitive\" is also associated, \"easy going\" is the classic textbook primary descriptor).\nC) Wrong: Non-competitive is also a Type B trait, but the classic primary descriptor keyed is 'easy going' (stem asks common characteristic; B is the textbook headline).\nD) Wrong: Becoming disorganised under stress fits anxious/Type A responses more than Type B calm.\nE) Wrong: Jittery/irritable under stress is Type A behaviour.\nKey concept: Type B persons are easy-going (relaxed, patient, non-hostile) — the low-coronary-risk counterpart to driven Type A. Memory trick: Type B = breezy and easy-going.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "\"Fight or Flight response\" is the responsibility of which system?",
  "options": [
   "Somatic nervous system",
   "Central nervous system",
   "Sympathetic division of autonomic nervous system",
   "Parasympathetic division of autonomic nervous system",
   "Hypothalamic-pituitary axis"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Somatic system moves skeletal muscle voluntarily; fight-or-flight is autonomic.\nB) Wrong: CNS commands it, but the executing division asked is sympathetic autonomic.\nC) Correct: The sympathetic nervous system prepares the body for emergencies (\"fight or flight\") by increasing heart rate, blood pressure, and bronchodilation.\nD) Wrong: Parasympathetic runs 'rest and digest' — the opposite programme.\nE) Wrong: The HPA axis (cortisol) supports stress more slowly; the rapid fight-or-flight response is sympathetic/adrenal-medullary.\nKey concept: Fight-or-flight is the sympathetic division's emergency programme (tachycardia, bronchodilation, vasoconstriction, mydriasis, adrenaline surge). Memory trick: Fight or flight = sympathetic (adrenaline) mode.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "A father scolds his son when he hits his little sister, and the son stops hitting her. This is an example of:",
  "options": [
   "Punishment",
   "Negative reinforcement",
   "Positive reinforcement",
   "Shaping",
   "Classical conditioning"
  ],
  "answer": 0,
  "explanation": "A) Correct: Adding an aversive stimulus (scolding) to decrease an undesirable behavior (hitting) is positive punishment.\nB) Wrong: Negative reinforcement REMOVES an aversive stimulus to INCREASE behaviour — here scolding is ADDED and behaviour decreases.\nC) Wrong: Positive reinforcement adds something pleasant to increase behaviour.\nD) Wrong: Shaping reinforces successive approximations toward a target behaviour.\nE) Wrong: Classical conditioning pairs stimuli (Pavlov), not consequences decreasing behaviour.\nKey concept: Adding an aversive consequence (scolding) to reduce behaviour (hitting) is (positive) PUNISHMENT in operant conditioning. Memory trick: Add unpleasant → behaviour drops = punishment.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Which one of the following is the best example of psychosocial stress?",
  "options": [
   "Noise",
   "Economic viability",
   "Hunger",
   "Disease",
   "Temperature"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Noise is a physical/environmental stressor.\nB) Correct: Noise, temperature, hunger, and disease are physical/biological stressors, whereas economic viability/financial insecurity is a psychosocial stressor.\nC) Wrong: Hunger is a physiological stressor.\nD) Wrong: Disease is a biological stressor.\nE) Wrong: Temperature extremes are physical stressors.\nKey concept: Economic viability (financial insecurity) is a PSYCHOSOCIAL stressor — generated by social/economic life rather than body or environment physics. Memory trick: Money worries = psychosocial stress.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "In mid-flexed elbow, movement of the forearm in which palm of the hand is directed upward is called:",
  "options": [
   "Flexion",
   "Supination",
   "Pronation",
   "Extension",
   "Adduction"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Flexion decreases the elbow's joint angle (forearm forward), not palm rotation upward.\nB) Correct: Supination rotates the radius laterally so that the palm faces anteriorly (in anatomical position) or superiorly (in a flexed elbow).\nC) Wrong: Pronation turns the palm DOWNWARD/backward — the opposite rotation.\nD) Wrong: Extension straightens the elbow joint angle.\nE) Wrong: Adduction moves a limb toward the midline.\nKey concept: Supination rotates the forearm so the palm faces up (holding 'soup'); pronation turns it down — radius rotating around ulna. Memory trick: Supination = palm up for soup; pronation = palm down.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "A flexor:",
  "options": [
   "Decreases angle at the joint",
   "Extends a limb",
   "Moves a limb towards midline",
   "Increases angle at joint",
   "Moves a limb away from the midline"
  ],
  "answer": 0,
  "explanation": "A) Correct: Flexion bends a joint and decreases the angle between the two articulating bones.\nB) Wrong: Extending a limb is an EXTENSOR's action (angle increases).\nC) Wrong: Moving toward the midline is adduction.\nD) Wrong: Increasing the joint angle defines extension, the flexor's opposite.\nE) Wrong: Moving away from midline is abduction.\nKey concept: A flexor decreases the angle at its joint (flexion — bending); extensors increase it. Memory trick: Flexors fold (angle shrinks).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Which types of joints are freely movable?",
  "options": [
   "Synovial joints",
   "Cartilaginous joints",
   "Fibrous joints",
   "All of the above",
   "None of the above"
  ],
  "answer": 0,
  "explanation": "A) Correct: Synovial joints (diarthroses) contain a fluid-filled cavity allowing free movement.\nB) Wrong: Cartilaginous joints allow slight movement (amphiarthroses — discs, pubic symphysis).\nC) Wrong: Fibrous joints are essentially immovable (sutures).\nD) Wrong: 'All of the above' fails on fibrous/cartilaginous limits.\nE) Wrong: 'None' fails — synovial joints are freely movable.\nKey concept: Synovial joints (diarthroses) with a fluid cavity are the freely movable joints (shoulder, knee, hip). Memory trick: Synovial = slippery and free-moving.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Atlanto-axial joint is an example of:",
  "options": [
   "Hinge joint",
   "Pivot joint",
   "Synovial joint",
   "Condyloid joint",
   "Plane joint"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Hinge joints (elbow) flex/extend in one plane; head-shaking 'no' is rotation.\nB) Correct: The median atlanto-axial joint is a pivot (trochoid) synovial joint allowing rotational movement (\"no\" motion of the head).\nC) Wrong: It IS a synovial joint, but the specific TYPE asked is pivot (synovial is the family, not the shape class).\nD) Wrong: Condyloid joints (wrist) move in two planes without true rotation.\nE) Wrong: Plane joints glide flatly (intercarpal), not rotate around a peg.\nKey concept: The median atlanto-axial joint is a pivot joint (dens of axis rotating in atlas's ring) producing head rotation ('no'). Memory trick: Atlas-axis pivot shakes the head 'no'.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Which connects muscle to the bone?",
  "options": [
   "Ligament",
   "Cartilage",
   "Tendon",
   "Fascia",
   "Raphe"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Ligaments connect bone to bone (joint stability).\nB) Wrong: Cartilage cushions joint surfaces/grows bones; it does not attach muscle.\nC) Correct: Tendons attach skeletal muscle to bone; ligaments attach bone to bone.\nD) Wrong: Fascia wraps/separates muscles and compartments.\nE) Wrong: A raphe is a fibrous seam joining muscles (e.g., linea alba), not muscle-to-bone attachment.\nKey concept: Tendons connect muscle to bone, transmitting contractile force (ligaments = bone to bone). Memory trick: Tendon: muscle→bone. Ligament: bone→bone.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Longest bone of the body is?",
  "options": [
   "Femur",
   "Humerus",
   "Ulna",
   "Tibia",
   "Fibula"
  ],
  "answer": 0,
  "explanation": "A) Correct: The femur (thigh bone) is the longest, strongest, and heaviest bone in the human body.\nB) Wrong: Humerus is the arm bone, shorter than femur.\nC) Wrong: Ulna is a forearm bone, far shorter.\nD) Wrong: Tibia is long but second to femur.\nE) Wrong: Fibula is the slender lateral leg bone, shorter and thinner.\nKey concept: The femur (thigh bone) is the longest, heaviest and strongest bone in the body (~quarter of height). Memory trick: Femur = longest bone (thigh).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Largest organ in human body is?",
  "options": [
   "Large intestine",
   "Skin",
   "Liver",
   "Brain",
   "Lungs"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Large intestine is long but not the largest organ by area/weight.\nB) Correct: Skin is the largest organ overall (liver is the largest internal organ).\nC) Wrong: Liver is the largest INTERNAL organ, not largest overall.\nD) Wrong: Brain is neither largest by mass nor area.\nE) Wrong: Lungs are large but lighter/smaller than skin's total mass.\nKey concept: Skin is the body's largest organ (~2 m², ~4 kg — barrier, sensation, thermoregulation); liver holds the internal-organ title. Memory trick: Skin biggest overall; liver biggest inside.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "The spinal nerve pairs are?",
  "options": [
   "28",
   "30",
   "31",
   "33",
   "35"
  ],
  "answer": 2,
  "explanation": "A) Wrong: 28 pairs undercounts (misses cervical/sacral numbers).\nB) Wrong: 30 pairs is one short (commonly forgotten coccygeal pair).\nC) Correct: Humans have 31 pairs of spinal nerves: 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, and 1 coccygeal.\nD) Wrong: 33 was the embryonic segment count/mythic number, not adult nerve pairs.\nE) Wrong: 35 pairs overcounts.\nKey concept: 31 pairs of spinal nerves: 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal (8 cervical despite 7 cervical vertebrae). Memory trick: 31 pairs: 8-12-5-5-1.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "The plane which divides the body into upper and lower parts is called:",
  "options": [
   "Median plane",
   "Horizontal plane",
   "Frontal plane",
   "Oblique plane",
   "All of the above"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Median (sagittal) plane divides left from right.\nB) Correct: The horizontal (transverse/axial) plane divides the body into superior (upper) and inferior (lower) portions.\nC) Wrong: Frontal (coronal) plane divides front from back.\nD) Wrong: Oblique planes cut at angles, not the named upper/lower divider.\nE) Wrong: 'All of the above' fails — only the horizontal plane splits upper/lower.\nKey concept: The horizontal (transverse/axial) plane divides the body into upper (superior) and lower (inferior) parts — the CT-scan plane. Memory trick: Horizontal = top half vs bottom half.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Protraction means:",
  "options": [
   "Forward movement",
   "Backward movement",
   "Elevation",
   "Depression",
   "Away from the midline"
  ],
  "answer": 0,
  "explanation": "A) Correct: Protraction is anterior (forward) movement of a body part (e.g., mandible or scapula); retraction is backward movement.\nB) Wrong: Backward movement is retraction.\nC) Wrong: Elevation raises a part (shrugging shoulders).\nD) Wrong: Depression lowers a part.\nE) Wrong: Away from midline is abduction/lateral movement, not protraction's forward glide.\nKey concept: Protraction = forward (anterior) movement of a part (jaw jutting, scapular protraction); retraction reverses it. Memory trick: Protraction pushes forward; retraction pulls back.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Area of skin supplied by a single segment of spinal cord is:",
  "options": [
   "Spinal ganglia",
   "Spinal nerve",
   "Dermatome",
   "Myotome",
   "Sclerotome"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Spinal ganglia are collections of sensory cell bodies (dorsal root ganglia).\nB) Wrong: A spinal nerve carries mixed fibres for a wider, overlapping territory (root value + peripheral mixing).\nC) Correct: A dermatome is the cutaneous area innervated by the sensory fibers of a single spinal nerve root.\nD) Wrong: Myotome is the MUSCLE mass supplied by one spinal segment.\nE) Wrong: Sclerotome is the bone-forming somite part supplied segmentally.\nKey concept: A dermatome is the skin area supplied by a single spinal cord segment/root (clinical maps localise root lesions — shingles, radiculopathy). Memory trick: Dermatome = one root's skin patch.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Nails are pale and white in:",
  "options": [
   "Malaria",
   "Typhoid",
   "Anemia",
   "Jaundice",
   "All of above"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Malaria causes haemolysis/jaundice and dark urine episodes (blackwater), not the classic pale-white nails answer.\nB) Wrong: Typhoid causes fever/rose spots, not nail pallor as its sign.\nC) Correct: Decreased hemoglobin and reduced red cell mass in anemia cause pallor of the nail beds, conjunctivae, and skin.\nD) Wrong: Jaundice YELLOWs skin/sclera (and nails can yellow), not whiten them.\nE) Wrong: 'All of above' fails since only anaemia whitens nail beds.\nKey concept: Anaemia pales the nail beds (and conjunctivae/palms) because less red haemoglobin perfuses them. Memory trick: Pale nails = anaemia's pallor (check conjunctiva too).",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Which of the following joints is immovable?",
  "options": [
   "Fibrous joint",
   "Synovial joint",
   "Cartilaginous joint",
   "Ball & Socket joint",
   "Temporomandibular joint"
  ],
  "answer": 0,
  "explanation": "A) Correct: Fibrous joints (synarthroses), such as skull sutures, are essentially immovable.\nB) Wrong: Synovial joints are freely movable.\nC) Wrong: Cartilaginous joints allow slight movement (amphiarthrosis).\nD) Wrong: Ball-and-socket is the MOST mobile synovial type (shoulder).\nE) Wrong: Temporomandibular joint is a mobile synovial joint (jaw movements).\nKey concept: Fibrous joints (sutures, syndesmoses, gomphoses) are immovable/synarthrotic, bound by collagen. Memory trick: Fibrous = fixed (skull sutures).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "The part of the sperm containing proteolytic enzymes to digest the zona pellucida is the:",
  "options": [
   "Corona",
   "Head",
   "Acrosome",
   "Cumulus",
   "Capacitor"
  ],
  "answer": 2,
  "explanation": "A) Wrong: 'Corona' (radiata) is the egg's surrounding cumulus cell layer the sperm must pass, not the enzyme cap.\nB) Wrong: The head houses the nucleus (DNA); its CAP (acrosome) holds the enzymes asked.\nC) Correct: The acrosome is a cap-like vesicle over the sperm head containing hyaluronidase and acrosin to digest the zona pellucida.\nD) Wrong: Cumulus is the egg cell mass around the oocyte.\nE) Wrong: 'Capacitor' is a nonsense/near-word distractor (capacitation is a process, not a structure).\nKey concept: The acrosome, a lysosome-like cap on the sperm head, stores hyaluronidase and acrosin to digest the zona pellucida. Memory trick: Acrosome = enzyme cap for zona drilling.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "The 7-day blastocyst has all of the following EXCEPT:",
  "options": [
   "Has a single layer of trophoblast at embryonic pole",
   "Is surrounded by degenerating zona pellucida",
   "Is attached to endometrial epithelium",
   "Has a blastocyst cavity",
   "Has a single layer of trophoblast at abembryonic pole"
  ],
  "answer": 1,
  "explanation": "A) Wrong: A trophoblast layer at the embryonic pole is TRUE of the implanting blastocyst.\nB) Correct: By day 5–6, the blastocyst hatches out of the zona pellucida completely so that implantation can occur on day 6–7.\nC) Wrong: Attachment to endometrial epithelium is exactly what the day-7 blastocyst does.\nD) Wrong: The blastocyst cavity (blastocoel) persists at this stage.\nE) Wrong: A thin trophoblast layer also covers the abembryonic pole — true, not the exception.\nKey concept: EXCEPT: by day 7 the zona pellucida has already degenerated (hatching ~day 5–6) — a blastocyst still wrapped in zona could not implant. Memory trick: Day-7 blastocyst has hatched — no zona remains.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "26-year-old para 2 with 5 weeks amenorrhea, irregular P/V bleeding, abdominal pain, positive pregnancy test. Most common site of ectopic pregnancy?",
  "options": [
   "Internal os of uterus",
   "Mesentery",
   "Ovary",
   "Uterine tube",
   "Vagina"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Internal os implantation is a rare cervical/internal-os ectopic.\nB) Wrong: Mesenteric/abdominal pregnancies are rarest ectopics.\nC) Wrong: Ovarian ectopics occur but are uncommon (~1%).\nD) Correct: Over 95% of ectopic pregnancies occur in the uterine (fallopian) tube, most commonly in the ampulla.\nE) Wrong: Vaginal implantation is not a recognised ectopic site.\nKey concept: Over 95% of ectopic pregnancies implant in the uterine tube (mostly ampulla; isthmic rupture earliest) — pain + bleeding + amenorrhoea with positive test is the classic triad. Memory trick: Ectopic almost always means tubal.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Bilaminar germ disc:",
  "options": [
   "Consists of mesoblast & epiblast",
   "Is derived from outer cells of morula",
   "Forms the embryo proper",
   "Synthesizes HCG hormone",
   "Is responsible for all 3 germ layers"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Mesoblast (mesoderm) arises at gastrulation FROM the bilaminar disc, not its composition.\nB) Wrong: Outer cells of the morula become TROPHOBLAST (placenta), not the germ disc.\nC) Correct: The bilaminar germ disc (epiblast and hypoblast) arises from the inner cell mass and forms the embryo proper.\nD) Wrong: hCG is synthesised by syncytiotrophoblast, not the disc.\nE) Wrong: The disc is responsible for the embryo, but 'responsible for all 3 germ layers' misstates — the layers arise from its epiblast during gastrulation; the keyed identity is embryo proper.\nKey concept: The bilaminar germ disc (epiblast + hypoblast from the inner cell mass) forms the embryo proper; trophoblast forms placenta/support tissues. Memory trick: Inner cell mass → bilaminar disc → the baby itself.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Ovulated oocyte is arrested at:",
  "options": [
   "Prophase of meiosis 1",
   "Metaphase of meiosis 1",
   "Prophase of meiosis 2",
   "Metaphase of meiosis 2",
   "None of the above"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Prophase of meiosis I is where the PRIMARY oocyte arrests from fetal life until puberty (dictyotene), not the ovulated egg's arrest.\nB) Wrong: Metaphase of meiosis I is passed through at ovulation (first polar body shed).\nC) Wrong: Prophase of meiosis II is traversed immediately after meiosis I completes.\nD) Correct: The secondary oocyte is arrested at metaphase of meiosis II until fertilization occurs.\nE) Wrong: 'None' fails — metaphase II arrest is exact.\nKey concept: The ovulated secondary oocyte arrests at metaphase of meiosis II and completes it only if fertilised (else degenerates). Memory trick: Egg waits at metaphase II for sperm to finish meiosis.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "30-year-old G3P2 at 24 weeks with previous 2 C-sections presents with heavy painless P/V bleeding, feeble pulse, hypotension, positive fetal heart sound. Diagnosis?",
  "options": [
   "Ectopic pregnancy",
   "Abruptio placentae",
   "Placenta previa",
   "Miscarriage",
   "Threatened abortion"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Ectopic pregnancy is a first-trimester (5 weeks) emergency, not 24-week painless bleeding with fetal heart present.\nB) Wrong: Abruptio placentae gives PAINFUL bleeding with a tense uterus and often fetal distress/death.\nC) Correct: Painless, bright-red vaginal bleeding in a patient with prior cesarean scars is classic for placenta previa.\nD) Wrong: Miscarriage is first-trimester loss with pain/cramps and products passing; at 24 weeks with positive fetal heart and painless bleed, previa fits.\nE) Wrong: Threatened abortion is early-pregnancy bleeding with closed os and no shock picture.\nKey concept: Painless bright-red bleeding in late pregnancy, especially with prior caesarean scars, is placenta previa (placenta over/near the internal os) until proven otherwise — no vaginal examination until excluded by ultrasound. Memory trick: Painless bleed = previa; painful bleed = abruption.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Newborn with abnormal development of lower limbs, urogenital system, and lumbosacral vertebrae. Diagnosis?",
  "options": [
   "Holoprosencephaly",
   "Caudal dysgenesis syndrome",
   "Sacrococcygeal teratoma",
   "Situs inversus",
   "Anencephaly"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Holoprosencephaly is failed forebrain division (cyclopia spectrum, SHH) — a head, not caudal, defect.\nB) Correct: Caudal dysgenesis (sirenomelia) results from insufficient mesoderm formation in the caudal region of the embryo, strongly associated with maternal diabetes.\nC) Wrong: Sacrococcygeal teratoma is a tumour at the coccyx (germ-cell), not the pattern of caudal system underdevelopment.\nD) Wrong: Situs inversus reverses left–right organ placement (cilia genes).\nE) Wrong: Anencephaly is cranial neural tube failure.\nKey concept: Caudal dysgenesis (sirenomelia/mermaid syndrome): deficient caudal mesoderm → fused/underdeveloped lower limbs, urogenital and lumbosacral anomalies, strongly linked to maternal diabetes. Memory trick: Caudal mesoderm shortage = mermaid baby (diabetic mother risk).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Which is responsible for ventralizing the ectoderm and mesoderm (note: inhibiting it induces neural plate)?",
  "options": [
   "Bone morphogenetic protein (BMP-4)",
   "Transforming growth factor β",
   "Folic acid",
   "Fibroblast growth factor",
   "None of the above"
  ],
  "answer": 0,
  "explanation": "A) Correct: BMP-4 ventralizes ectoderm and mesoderm (forming epidermis); noggin, chordin, and follistatin inhibit BMP-4 to induce the neural plate.\nB) Wrong: TGF-beta family context overlaps, but the named ventralising morphogen countered by noggin/chordin is BMP-4.\nC) Wrong: Folic acid prevents neural tube defects nutritionally; it is not the ventralising signal.\nD) Wrong: FGF patterns other axes (limb/caudal) and maintains the streak; BMP-4 is the ventraliser asked.\nE) Wrong: 'None of the above' fails — BMP-4 (A) is precisely the ventralising signal inhibited during neural induction.\nKey concept: BMP-4 ventralises ectoderm (→ epidermis) and mesoderm; its inhibitors (noggin, chordin, follistatin from the organiser/notochord) dorsalise ectoderm into the neural plate. Memory trick: BMP-4 says 'be skin'; noggin/chordin say 'be brain'.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "1st pair of somites arises in the occipital region at approximately:",
  "options": [
   "18 day",
   "20 day",
   "21 day",
   "22 day",
   "19 day"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Day 18 is gastrulation's height (trilaminar disc), just before somites.\nB) Correct: The first pair of somites appears around day 20 of embryonic development in the occipital region.\nC) Wrong: Day 21 is close but somites begin ~day 20 (3 pairs by day 20–21 boundary; the keyed first appearance is day 20).\nD) Wrong: Day 22 already has several somite pairs and early neural fold fusion.\nE) Wrong: Day 19 precedes the first somite pair.\nKey concept: The first somite pair appears in the occipital region around day 20, adding caudally (~3 pairs/day) to ~42–44 pairs — somite count ages the embryo. Memory trick: Somites start day 20 (occiput first).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Total length of pregnancy after onset of last normal menstrual period (LMP) is:",
  "options": [
   "259 days or 37 weeks",
   "266 days or 38 weeks",
   "273 days or 39 weeks",
   "280 days or 40 weeks",
   "289 days or 41 weeks"
  ],
  "answer": 3,
  "explanation": "A) Wrong: 259 days (37 weeks) is early-term from LMP, not the full length.\nB) Wrong: 266 days (38 weeks) is embryonic age from FERTILISATION, not from LMP.\nC) Wrong: 273 days (39 weeks) is a week short of term.\nD) Correct: Gestational age from LMP is 280 days (40 weeks); true embryonic age from fertilization is 266 days (38 weeks).\nE) Wrong: 289 days (41 weeks) is post-term territory from LMP.\nKey concept: Pregnancy lasts 280 days / 40 weeks from the last menstrual period (Naegele's rule); fertilisation age is 266 days / 38 weeks. Memory trick: LMP + 280 days = due date (40 weeks).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Fixation of fresh tissue is essential to:",
  "options": [
   "Clear the section",
   "Keep the cells alive",
   "Prevent putrefaction (printed as petrifaction)",
   "Remove alcohol"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Clearing (xylene) comes after dehydration to make tissue miscible with wax.\nB) Wrong: Fixation KILLS and preserves cells; keeping them alive is culture, the opposite aim.\nC) Correct: Fixatives (e.g., formalin) cross-link proteins to preserve tissue architecture and prevent autolysis and putrefaction.\nD) Wrong: Removing alcohol is the clearing step later in processing.\nKey concept: Fixation (formalin) preserves tissue and prevents autolysis/putrefaction ('petrifaction' as printed means putrefaction) so sections keep life-like structure. Memory trick: Fix first or the tissue rots (putrefaction prevented).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "In dehydration, tissue is passed through different grades of:",
  "options": [
   "Alcohol",
   "Formaldehyde",
   "Hematoxylin",
   "Paraffin wax",
   "Xylol"
  ],
  "answer": 0,
  "explanation": "A) Correct: Ascending grades of ethanol (alcohol) gradually remove water from the fixed tissue before clearing in xylene.\nB) Wrong: Formaldehyde is the FIXATIVE (step before), not the dehydrating agent.\nC) Wrong: Haematoxylin is the nuclear STAIN applied to finished sections.\nD) Wrong: Paraffin wax EMBEDS the dehydrated tissue; it cannot remove water.\nE) Wrong: Xylol (xylene) clears alcohol after dehydration.\nKey concept: Dehydration passes tissue through ascending grades of alcohol (ethanol) to extract water before clearing and wax embedding. Memory trick: Alcohol pulls the water out (dehydration grades).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "The macula adherens is called:",
  "options": [
   "Desmosome",
   "Gap junctions",
   "Zonula adherens",
   "Zonula occludens",
   "Tight junctions"
  ],
  "answer": 0,
  "explanation": "A) Correct: Macula adherens is the anatomical term for a desmosome, providing strong spot-weld mechanical adhesion.\nB) Wrong: Gap junctions are communicating channels (connexons), not adherent maculae.\nC) Wrong: Zonula adherens is a BELT junction around the cell (adherens), not a spot macula.\nD) Wrong: Zonula occludens is the tight (sealing) junction.\nE) Wrong: Tight junctions duplicate zonula occludens' name.\nKey concept: Macula adherens = desmosome: spot-weld adhesion via cadherins (desmoglein) and intermediate filaments — pemphigus targets it. Memory trick: Macula adherens is the desmosome (spot weld).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Gap junctions:",
  "options": [
   "Area of low resistance for nerve stimulation",
   "Exist only between epithelial cells",
   "Form part of classical junctional complex",
   "Permit passage of large proteins",
   "Present between epithelial cells and basement membrane"
  ],
  "answer": 0,
  "explanation": "A) Correct: Gap junctions (nexus) form low-resistance electrical/ionic channels allowing rapid communication between cells (e.g., cardiac muscle, neurons).\nB) Wrong: Gap junctions exist widely (heart, smooth muscle, neurons, glia), not only epithelia.\nC) Wrong: The classical junctional complex is zonula occludens + zonula adherens + macula adherens; gap junctions are separate, not part of it.\nD) Wrong: Gap junctions pass ions/small molecules (<1 kDa), NOT large proteins.\nE) Wrong: Cell-to-basement-membrane anchoring is by HEMIdesmosomes, not gap junctions.\nKey concept: Gap junctions are low-resistance channels (connexin pores) letting ions/current pass directly between cells — synchronising cardiac and smooth muscle. Memory trick: Gap junction = low-resistance gossip channel between cells.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "The plasma membrane is:",
  "options": [
   "Composed of 2 dark layers separated by lighter zone",
   "Consists of lipid trilayer",
   "Consists of glycocalyx on its internal surface",
   "Does not permit movement of proteins through it",
   "Visible with light microscope as thin line"
  ],
  "answer": 0,
  "explanation": "A) Correct: Under transmission electron microscopy, the unit membrane shows a trilaminar appearance: two electron-dense (dark) outer layers separated by an electron-lucent (lighter) middle zone.\nB) Wrong: The membrane is a lipid BILAYER (with proteins), whose EM profile shows two dark lines — not a 'trilayer' of lipid as stated.\nC) Wrong: Glycocalyx (sugar coat) sits on the OUTER surface, not internal.\nD) Wrong: Membrane proteins DO move laterally (fluid mosaic) — the statement denies a defining property.\nE) Wrong: At ~7.5 nm the membrane is below light-microscope resolution as a measurable line (needs EM for the trilaminar detail).\nKey concept: On electron microscopy the plasma membrane is trilaminar: two electron-dense (dark) layers separated by a pale middle zone (the unit membrane). Memory trick: EM membrane: dark–light–dark sandwich.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "The epithelium that lines all body openings on the skin:",
  "options": [
   "Endothelium",
   "Simple squamous epithelium",
   "Stratified squamous",
   "Stratified columnar",
   "Endothelium"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Endothelium (simple squamous) lines vessels/heart, not skin openings.\nB) Wrong: Simple squamous is too fragile for abrasion-prone openings.\nC) Correct: Stratified squamous epithelium protects areas subject to mechanical abrasion, including skin and external body openings (oral cavity, anus, vagina).\nD) Wrong: Stratified columnar is rare (parts of urethra/conjunctiva), not the skin-opening lining.\nE) Wrong: Endothelium repeats option A.\nKey concept: Stratified squamous epithelium (keratinised on skin, non-keratinised in mouth/vagina/anus) lines body openings exposed to abrasion. Memory trick: Openings that rub get stratified squamous armour.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Merocrine (printed as Microcline) glands:",
  "options": [
   "No change occurs in secretory cells",
   "Produce mucous secretion",
   "Produce serous secretions",
   "Some cells are destroyed to form secretions",
   "Apex of the cell is destroyed during secretion"
  ],
  "answer": 0,
  "explanation": "A) Correct: Merocrine glands release products by exocytosis without any loss of cellular cytoplasm or membrane.\nB) Wrong: Mucous secretion describes goblet/mucous glands, not the merocrine MECHANISM.\nC) Wrong: Serous secretion likewise describes content, not mechanism ('no cell loss' is the mechanism).\nD) Wrong: Cells destroyed wholesale = holocrine secretion (sebaceous glands).\nE) Wrong: Apex pinched off = apocrine secretion (mammary apocrine component).\nKey concept: Merocrine (eccrine) glands secrete by exocytosis with NO loss of cell substance (sweat glands, pancreatic acini) — 'Microcline' as printed is merocrine. Memory trick: Merocrine: product out, cell intact (holocrine sacrifices the cell).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "In exocrine glands, the intralobar ducts:",
  "options": [
   "Are not present",
   "Lie within lobules",
   "Lie between lobules",
   "Lie within lobes",
   "Lie between lobes"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Intralobar ducts ARE present in compound glands.\nB) Wrong: 'Within lobules' describes intralobular ducts (striated/intercalated) — one level smaller.\nC) Wrong: 'Between lobules' describes INTERlobular ducts.\nD) Correct: \"Intra-\" means within; therefore, intralobar ducts lie within the lobes of a gland (interlobular lie between lobules).\nE) Wrong: 'Between lobes' describes interlobar ducts.\nKey concept: Intralobar ducts lie WITHIN a lobe (intra- = within); interlobular run between lobules, interlobar between lobes. Memory trick: Intra- = inside (intralobar stays in the lobe).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Sudan III is a specific stain to show:",
  "options": [
   "Fat cells",
   "Mast cells",
   "Pigment cells",
   "Plasma cells",
   "Red blood cells"
  ],
  "answer": 0,
  "explanation": "A) Correct: Sudan III is a lysochrome (fat-soluble) dye that stains neutral lipids/adipocytes bright orange-red.\nB) Wrong: Mast cells stain metachromatically with toluidine blue, not Sudan.\nC) Wrong: Pigment (melanin) is shown by Fontana-Masson/silver methods.\nD) Wrong: Plasma cells show clock-face nuclei on H&E; not a Sudan target.\nE) Wrong: Red cells need no fat stain (visible on H&E/blood films).\nKey concept: Sudan III is a fat-soluble (lysochrome) stain colouring neutral lipids/fat cells orange-red (needs frozen sections — alcohol processing dissolves fat). Memory trick: Sudan stains fat (III = lipids, orange-red).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Elastic fibers are digested by:",
  "options": [
   "Hot water",
   "Cold water",
   "Diluted acids",
   "Trypsin",
   "Elastase"
  ],
  "answer": 4,
  "explanation": "A) Wrong: Hot water does not digest elastin (elastin resists boiling — a classical property).\nB) Wrong: Cold water likewise leaves elastic fibres intact.\nC) Wrong: Dilute acids resist elastin too (it survives acid treatment that dissolves collagen).\nD) Wrong: Trypsin digests many proteins but elastin is famously trypsin-resistant.\nE) Correct: Elastase is the specific proteolytic enzyme capable of degrading elastin (elastic fibers).\nKey concept: Elastic fibres are degraded specifically by elastase (neutrophil/pancreatic) — its unopposed action in alpha-1 antitrypsin deficiency destroys lung elastic tissue. Memory trick: Only elastase eats elastin.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Which of the following is NOT made of a framework of reticular fibers?",
  "options": [
   "Bone marrow",
   "Lymph node",
   "Spleen",
   "Thymus",
   "Palatine tonsil"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Bone marrow stroma IS a reticular-fibre framework (with reticular cells).\nB) Wrong: Lymph nodes are built on reticular fibre scaffolding.\nC) Wrong: Spleen's pulp rests on reticular fibres.\nD) Correct: Unlike other lymphoid organs, the thymus stroma is formed by epithelioreticular cells rather than a framework of reticular fibers.\nE) Wrong: Palatine tonsil lymphoid tissue also uses reticular scaffolding.\nKey concept: The thymus is the exception: its framework is epithelioreticular cells (cytokeratin network) with NO reticular fibres — matching its endodermal origin. Memory trick: Thymus stands on epithelial cells, not reticular fibres.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Where do T lymphocytes gain their immunocompetence?",
  "options": [
   "Thymus",
   "Thyroid",
   "Spleen",
   "Bone marrow",
   "Liver"
  ],
  "answer": 0,
  "explanation": "A) Correct: T lymphocytes undergo positive and negative selection in the thymus to become immunocompetent and self-tolerant.\nB) Wrong: Thyroid makes thyroxine (a common sound-alike distractor), not T-cell education.\nC) Wrong: Spleen filters blood and mounts responses but does not confer T-cell competence.\nD) Wrong: Bone marrow matures B cells (and generates T precursors).\nE) Wrong: Liver is a fetal blood-forming site, not T-cell school.\nKey concept: T lymphocytes gain immunocompetence (positive/negative selection) in the thymus; B cells mature in bone marrow. Memory trick: T = thymus-trained.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "The spherical structures found in medulla of thymus are called:",
  "options": [
   "Psammoma bodies",
   "Corpora arenacea",
   "Prostatic concretion",
   "Hassall's corpuscles",
   "Lymphatic nodule"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Psammoma bodies are calcified whorls in tumours (papillary thyroid carcinoma, meningioma).\nB) Wrong: Corpora arenacea ('brain sand') calcifies in the pineal gland.\nC) Wrong: Prostatic concretions (corpora amylacea) sit in prostate glands.\nD) Correct: Hassall's (thymic) corpuscles are concentric whorls of keratinized epithelioreticular cells characteristic of the thymic medulla.\nE) Wrong: Lymphatic nodules are follicles of B cells (cortex of nodes/spleen), not medullary thymic spheres.\nKey concept: Hassall's corpuscles — concentric keratinised epithelioreticular whorls — are pathognomonic of the thymic medulla. Memory trick: Hassall's spheres live only in the thymus.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Where are the splenic sinuses?",
  "options": [
   "White pulp",
   "Red pulp",
   "Cords of Billroth",
   "Trabeculae",
   "Septa"
  ],
  "answer": 1,
  "explanation": "A) Wrong: White pulp is lymphoid (PALS/follicles), not sinus-bearing red pulp.\nB) Correct: Splenic sinuses (sinusoids) and splenic cords of Billroth make up the red pulp of the spleen.\nC) Wrong: Cords of Billroth are the red-pulp tissue strands BETWEEN sinuses — the sinuses themselves are the spaces, making 'red pulp' the region asked.\nD) Wrong: Trabeculae are connective-tissue beams carrying vessels.\nE) Wrong: 'Septa' likewise are structural dividers, not the sinuses' home.\nKey concept: Splenic sinuses (sinusoids) lie in the RED pulp, where blood percolates through cords of Billroth to re-enter them — filtering old red cells. Memory trick: Sinuses swim in red pulp (the blood filter).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "The size of RBC of human species is:",
  "options": [
   "7.5 micrometer",
   "6.5 micrometer",
   "5.5 micrometer",
   "4.5 micrometer",
   "3.5 micrometer"
  ],
  "answer": 0,
  "explanation": "A) Correct: A normal mature human erythrocyte has an average diameter of approximately 7.5 µm (range 7–8 µm).\nB) Wrong: 6.5 µm is below the normal mean diameter (~7.5).\nC) Wrong: 5.5 µm would be distinctly microcytic.\nD) Wrong: 4.5 µm is platelet/large-particle territory, far too small for an RBC.\nE) Wrong: 3.5 µm approaches capillary-sized fragments, not whole red cells.\nKey concept: A human RBC averages ~7.5 µm diameter (7–8 µm) — the yardstick for sizing cells/nuclei on blood films and histology slides. Memory trick: RBC ≈ 7.5 µm (your histology ruler).",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Which one of the following is NOT acquired hemolytic anemia?",
  "options": [
   "Infection",
   "Mechanical trauma",
   "Sickle cell anemia",
   "Microangiopathy",
   "Autoimmune"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Infections (malaria, sepsis) cause ACQUIRED haemolysis.\nB) Wrong: Mechanical trauma (prosthetic valves, march haemoglobinuria) is acquired haemolysis.\nC) Correct: Sickle cell anemia is an inherited (congenital) hemoglobinopathy, not an acquired hemolytic anemia.\nD) Wrong: Microangiopathy (TTP/HUS, DIC schistocytes) is acquired haemolysis.\nE) Wrong: Autoimmune haemolysis (warm/cold antibodies) is acquired.\nKey concept: Sickle cell anaemia is INHERITED (a beta-globin point mutation), so it is NOT an acquired haemolytic anaemia. Memory trick: Sickle is born, not acquired.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Dark colored urine is found in:",
  "options": [
   "Iron deficiency anemia",
   "Intravascular hemolysis",
   "Megaloblastic anemia",
   "Extravascular hemolysis",
   "Gallbladder stones"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Iron deficiency gives pale stools/koilonychia pictures, not dark urine (its urine is normal).\nB) Correct: Intravascular hemolysis releases free hemoglobin into plasma, leading to hemoglobinuria and dark/cola-colored urine.\nC) Wrong: Megaloblastic anaemia may mildly jaundice (ineffective erythropoiesis) but dark urine is not its hallmark.\nD) Wrong: Extravascular haemolysis (spleen) produces jaundice/splenomegaly; haemoglobin never spills into urine (haptoglobin/macrophage route).\nE) Wrong: Gallbladder stones cause obstructive (pale stool, dark urine from bilirubin) jaundice, but the classic dark/cola urine of haemoglobinuria belongs to intravascular haemolysis in this option set.\nKey concept: Intravascular haemolysis floods plasma with free haemoglobin → haemoglobinuria (dark cola urine, low haptoglobin, LDH up) as in mismatched transfusion/PNH. Memory trick: Dark urine + haemolysis = intravascular (haemoglobin spills).",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "What is the cause of megaloblastic anemia?",
  "options": [
   "Vitamin A deficiency",
   "Vitamin B12 deficiency",
   "Vitamin C deficiency",
   "Vitamin D deficiency",
   "Vitamin K deficiency"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Vitamin A deficiency causes night blindness/xerophthalmia.\nB) Correct: Impaired DNA synthesis due to vitamin B12 (or folate) deficiency causes megaloblastic anemia.\nC) Wrong: Vitamin C deficiency causes scurvy (bleeding, poor collagen).\nD) Wrong: Vitamin D deficiency causes rickets/osteomalacia.\nE) Wrong: Vitamin K deficiency causes bleeding (clotting factors).\nKey concept: Megaloblastic anaemia results from vitamin B12 (or folate) deficiency impairing DNA synthesis — large red cells, hypersegmented neutrophils. Memory trick: Megaloblasts mean B12/folate missing.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "What is the morphology of RBCs in iron deficiency anemia?",
  "options": [
   "Macrocytic",
   "Megaloblastic",
   "Microcytic",
   "Hyperchromic",
   "Polycythemic"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Macrocytic = large cells (B12/folate), the opposite.\nB) Wrong: Megaloblastic describes marrow precursors of B12/folate deficiency, not iron-deficiency morphology.\nC) Correct: Iron deficiency causes microcytic, hypochromic anemia due to decreased heme/hemoglobin synthesis.\nD) Wrong: Hyperchromic is not a standard category (MCHC rarely exceeds normal; spherocytes aside).\nE) Wrong: Polycythemic means too many red cells, not a morphology.\nKey concept: Iron deficiency produces microcytic (small), hypochromic red cells from inadequate haemoglobinisation. Memory trick: No iron → small pale cells (microcytic hypochromic).",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Cell death caused by autolysis is produced by:",
  "options": [
   "Antibodies",
   "Endogenous enzymes of lysosomes",
   "Phagocytic leukocytes",
   "Bacterial enzymes",
   "Anoxia"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Antibodies kill via complement/immune mechanisms, not autolysis.\nB) Correct: Autolysis is self-digestion of a cell by its own intracellular hydrolytic enzymes released from lysosomes.\nC) Wrong: Phagocytic leukocytes digest DEAD cells (heterolysis), not self-digestion.\nD) Wrong: Bacterial enzymes digest tissue in infections (heterolysis/abscess), external to the cell.\nE) Wrong: Anoxia (hypoxia) TRIGGERS cell injury but the self-digestion itself is enzymatic.\nKey concept: Autolysis is self-digestion by the cell's own lysosomal hydrolytic enzymes released after death/injury (the basis of post-mortem change). Memory trick: Auto-lysis = lysosomes digest their own cell.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "In hypoxic cell injury, cell swelling occurs because of increased intracellular:",
  "options": [
   "Lipid",
   "Protein",
   "Lipofuscin",
   "Water",
   "Glycogen"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Lipid accumulation (fatty change) is a later/reversible injury pattern, not the swelling medium.\nB) Wrong: Protein accumulation (hyaline) is not the cause of acute swelling.\nC) Wrong: Lipofuscin is wear-and-tear pigment of ageing, unrelated.\nD) Correct: ATP depletion disables the Na+/K+-ATPase pump, causing intracellular Na+ accumulation followed by osmotic influx of water.\nE) Wrong: Glycogen accumulates in diabetes/storage diseases, not hypoxic swelling.\nKey concept: Hypoxia → ATP failure → Na+/K+ pump stops → Na+ and WATER flood in, swelling the cell (hydropic change, first reversible injury sign). Memory trick: Pump dies, water rushes in, cell swells.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "The following is NOT a valid indication for parenteral iron therapy:",
  "options": [
   "Inadequate response to oral iron due to patient noncompliance",
   "Anaemia during pregnancy (routine uncomplicated)",
   "Severe anaemia associated with chronic bleeding",
   "Anaemia in a patient of active rheumatoid arthritis"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Noncompliance with oral iron IS a valid parenteral indication (bypasses adherence/absorption limits).\nB) Correct: Routine anemia in pregnancy is managed first-line with oral iron; parenteral iron is reserved for intolerance, malabsorption, noncompliance, or severe chronic blood loss.\nC) Wrong: Severe anaemia with chronic bleeding is a valid parenteral indication.\nD) Wrong: Anaemia with active rheumatoid arthritis (inflammation blocking oral iron use/hepcidin) is a recognised parenteral indication.\nKey concept: Routine uncomplicated anaemia of pregnancy is NOT an indication for parenteral iron — oral iron is first-line; IV iron is reserved for intolerance, malabsorption, noncompliance or severe ongoing loss. Memory trick: Pregnancy alone doesn't earn IV iron (oral first).",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "The following chelating agent should NOT be used systemically to treat acute iron poisoning in a child:",
  "options": [
   "Desferrioxamine",
   "Calcium edetate",
   "Dimercaprol",
   "Calcium disodium EDTA",
   "Folic acid"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Desferrioxamine (deferoxamine) is THE systemic chelator for acute iron poisoning.\nB) Wrong: Calcium edetate (CaNa2EDTA) is used for lead, and is not the contraindicated agent here (listed acceptably by the key).\nC) Correct: Dimercaprol (BAL) forms toxic complexes with iron and is contraindicated in iron poisoning; deferoxamine is the antidote of choice.\nD) Wrong: Calcium disodium EDTA (same class as B) is not the iron-poisoning contraindication named.\nE) Wrong: Folic acid is not a chelator at all (a vitamin), so 'should not be used as chelator' points at the harmful chelator instead.\nKey concept: Dimercaprol (BAL) must NOT be used in iron poisoning — its iron complex is itself toxic (nephrotoxic); deferoxamine is the antidote (vin rosé urine). Memory trick: BAL + iron = toxic complex; deferoxamine saves.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "The following organs are derived from mesoderm EXCEPT:",
  "options": [
   "Skeletal musculature",
   "Musculature of blood vessels",
   "Cardiac musculature",
   "Suprarenal cortex",
   "Suprarenal medulla"
  ],
  "answer": 4,
  "explanation": "A) Wrong: Skeletal musculature is mesodermal (somites).\nB) Wrong: Vascular smooth musculature is mesodermal.\nC) Wrong: Cardiac musculature is splanchnic mesoderm.\nD) Wrong: Suprarenal (adrenal) CORTEX is intermediate mesoderm.\nE) Correct: The adrenal (suprarenal) medulla is derived from neural crest cells (neuroectoderm), whereas the cortex is derived from mesoderm.\nKey concept: The adrenal MEDULLA is the exception — it derives from neural crest (neuroectoderm) chromaffin cells, which is why it secretes catecholamines like a sympathetic ganglion. Memory trick: Medulla is neural crest in disguise (cortex is mesoderm).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "During development, the notochordal process:",
  "options": [
   "Arises from involuting endodermal cells",
   "Extends from the prechordal plate to the primitive node",
   "Is involved in the induction of the primitive gut",
   "Becomes the appendicular skeleton",
   "Regresses completely"
  ],
  "answer": 1,
  "explanation": "A) Wrong: The notochordal process arises from epiblast cells ingressing at the primitive NODE, not involuting endoderm.\nB) Correct: The notochordal process grows cranially from the primitive node until it reaches the prechordal plate; it later forms the nucleus pulposus of intervertebral discs.\nC) Wrong: It induces the neural plate (and patterns gut secondarily), 'induction of primitive gut' is not its described role.\nD) Wrong: Appendicular skeleton comes from lateral plate/somites, not the notochord.\nE) Wrong: It does not regress completely — its remnant persists as nucleus pulposus.\nKey concept: The notochordal process extends cranially from the primitive node to the prechordal plate, later forming the notochord (and nucleus pulposus remnants). Memory trick: Notochord grows node → prechordal plate (then shrinks to disc centres).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "The wall of the chorionic sac is composed of:",
  "options": [
   "Cytotrophoblast and syncytiotrophoblast",
   "Two layers of trophoblast lined by extraembryonic somatic mesoderm",
   "Trophoblast and exocoelomic membrane",
   "Extraembryonic splanchnic mesoderm and both layers of trophoblast",
   "None of the above"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Two trophoblast layers alone omit the somatic mesoderm lining that completes the chorion wall.\nB) Correct: The chorion consists of the syncytiotrophoblast, cytotrophoblast, and the underlying extraembryonic somatic mesoderm.\nC) Wrong: Trophoblast + exocoelomic membrane describes the early primary yolk-sac arrangement, not chorionic sac wall.\nD) Wrong: Splanchnic (visceral) mesoderm lines the yolk sac/gut side; the chorion uses SOMATIC (parietal) extraembryonic mesoderm.\nE) Wrong: 'None' fails — B names the three layers correctly.\nKey concept: The chorionic sac wall (chorion) = syncytiotrophoblast + cytotrophoblast + extraembryonic somatic mesoderm lining them. Memory trick: Chorion = 2 trophoblasts + somatic mesoderm.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Which of the following is NOT a component of the mature placental barrier?",
  "options": [
   "The endothelial lining of fetal capillaries",
   "The cytotrophoblast",
   "The syncytiotrophoblast",
   "The basement membrane of fetal capillaries",
   "All of the above are part of the mature placental barrier"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Fetal capillary endothelium remains part of the mature barrier.\nB) Correct: In the mature (late) placenta, the cytotrophoblast layer largely disappears to thin the barrier for more efficient gas and nutrient exchange.\nC) Wrong: Syncytiotrophoblast always lines the intervillous space (the barrier's maternal face).\nD) Wrong: The capillary basement membrane (later fused with trophoblast basement membrane) remains.\nE) Wrong: 'All are part' fails because cytotrophoblast drops out with maturity.\nKey concept: In the mature placenta the cytotrophoblast (Langhans) layer largely disappears, thinning the barrier to syncytiotrophoblast + fused basement membrane + endothelium for efficient exchange. Memory trick: Mature barrier sheds its cytotrophoblast (thinner = faster exchange).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "The most important region of the decidua for the nourishment of the conceptus is the decidua:",
  "options": [
   "Frondosum",
   "Capsularis",
   "Parietalis",
   "Basalis",
   "Leave"
  ],
  "answer": 3,
  "explanation": "A) Wrong: 'Frondosum' belongs to the chorion (fetal side), not the decidua.\nB) Wrong: Decidua capsularis covers the conceptus (over the chorion laeve) and degenerates later, not the nourishing base.\nC) Wrong: Decidua parietalis lines the rest of the uterus and never contacts the placenta directly.\nD) Correct: The decidua basalis forms the maternal component of the placenta (together with the fetal chorion frondosum).\nE) Wrong: 'Leave' echoes chorion laeve (the smooth chorion), not a decidua at all.\nKey concept: Decidua basalis (beneath the implanted conceptus) forms the maternal part of the placenta and nourishes it via spiral arteries; fetal part = chorion frondosum. Memory trick: Basalis builds the placenta's maternal floor.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 }
];
