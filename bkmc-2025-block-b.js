// BKMC Block B 2025 paper: solved MCQs with explanations.
const BKMC_2025_B = [
  {
    "stem": "Osteomyelitis is:",
    "options": [
      "Inflammation of bone",
      "Inflammation of bone and marrow",
      "Inflammation of joints",
      "Inflammation of muscles",
      "All of the above"
    ],
    "answer": 1,
    "explanation": "A) Wrong: 'Inflammation of bone' alone omits the marrow — the definition includes both.\nB) Correct: Osteomyelitis specifically refers to inflammation of both bone and the bone marrow cavity, usually due to pyogenic infection.\nC) Wrong: Joint inflammation is arthritis.\nD) Wrong: Muscle inflammation is myositis.\nE) Wrong: 'All of the above' fails because joints/muscles are not included.\nKey concept: Osteomyelitis = inflammation of BONE AND MARROW (usually pyogenic infection, Staph aureus first). Memory trick: Osteomyelitis inflames bone plus marrow.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Pyogenic osteomyelitis is caused by:",
    "options": [
      "Gram-positive bacteria",
      "Gram-negative bacteria",
      "Both",
      "Viruses",
      "Fungi"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Gram-positive (S. aureus) is commonest but not the only cause.\nB) Wrong: Gram-negatives (Salmonella in sickle cell, Pseudomonas) also cause it.\nC) Correct: Although Staphylococcus aureus (Gram-positive) is most common, Gram-negative bacilli (e.g., E. coli, Pseudomonas, Salmonella) also cause pyogenic osteomyelitis.\nD) Wrong: Viruses are not pyogenic osteomyelitis agents.\nE) Wrong: Fungi cause granulomatous bone infection in the immunocompromised, not classic pyogenic disease.\nKey concept: Pyogenic osteomyelitis is caused by BOTH Gram-positive and Gram-negative bacteria (S. aureus dominant). Memory trick: Both Gram classes can seed bone.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Among NSAIDs, aspirin has the following mechanism of action:",
    "options": [
      "Inhibition of lipoxygenase",
      "Inhibition of COX-1",
      "Inhibition of COX-2",
      "Inhibition of cyclo-oxygenase-1 & 2 (both)",
      "Inhibition of complement cascade"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Lipoxygenase blockers are zileuton-type (leukotriene pathway), not aspirin.\nB) Wrong: COX-1-only inhibition misses aspirin's dual action.\nC) Wrong: COX-2-only inhibition is celecoxib-class, not aspirin.\nD) Correct: Aspirin irreversibly acetylates and inhibits both COX-1 and COX-2 enzymes, blocking prostaglandin and thromboxane A2 synthesis.\nE) Wrong: Complement cascade is targeted by eculizumab-type drugs.\nKey concept: Aspirin irreversibly inhibits COX-1 AND COX-2 (acetylation) — blocking prostaglandins and thromboxane A2 (no re-synthesis in platelets). Memory trick: Aspirin kills both COXs forever (in that cell).",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which strategy is most effective for the prevention of chronic back pain?",
    "options": [
      "Avoiding all physical activity",
      "Using a soft mattress",
      "Practicing regular core-strengthening exercises",
      "Wearing high heels"
    ],
    "answer": 2,
    "explanation": "A) Wrong: AVOIDING activity deconditions spine muscles and worsens chronic back pain.\nB) Wrong: A soft mattress lacks support; medium-firm is advised, not the 'most effective prevention'.\nC) Correct: Strong abdominal and paraspinal core muscles stabilize the lumbar spine and reduce mechanical strain.\nD) Wrong: High heels increase lumbar lordosis/strain (provoke pain).\nKey concept: Core-strengthening exercises best prevent chronic back pain (strong abdominal/paraspinal muscles stabilise the lumbar spine). Memory trick: Strong core, protected back.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "A medical student understands and shares the feelings of a patient in pain without becoming emotionally overwhelmed. Which term best describes this?",
    "options": [
      "Empathy",
      "Sympathy",
      "Apathy",
      "Altruism",
      "Compassion"
    ],
    "answer": 0,
    "explanation": "A) Correct: Empathy is the ability to understand and share a patient's perspective while maintaining professional emotional balance.\nB) Wrong: Sympathy feels FOR the patient (pity-tinged) rather than understanding from their frame.\nC) Wrong: Apathy is indifference (the opposite).\nD) Wrong: Altruism is selfless giving/helping, not perspective-sharing.\nE) Wrong: Compassion adds a desire to relieve suffering; the understanding-and-sharing-without-overwhelm description is empathy.\nKey concept: Understanding and sharing a patient's feelings without being overwhelmed = EMPATHY. Memory trick: Empathy feels with (and stays steady).",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Anorexia, nausea, bone pain, and hepatosplenomegaly after long-term psoriasis treatment (retinoids). Diagnosis?",
    "options": [
      "Vitamin K toxicity",
      "Vitamin B1 toxicity",
      "Vitamin B2 toxicity",
      "Vitamin A toxicity (hypervitaminosis A)",
      "Vitamin E toxicity"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Vitamin K toxicity is rare/not this syndrome (menadione haemolysis in neonates aside).\nB) Wrong: B1 (thiamine) excess has no such syndrome.\nC) Wrong: B2 (riboflavin) excess merely colours urine.\nD) Correct: Chronic excessive vitamin A / retinoid therapy causes nausea, bone pain, alopecia, and hepatosplenomegaly.\nE) Wrong: Vitamin E toxicity mainly antagonises vitamin K (bleeding) at mega-doses.\nKey concept: Long-term retinoid therapy's toxicity is VITAMIN A toxicity: anorexia, nausea, bone pain, hepatosplenomegaly (plus alopecia, raised ICP). Memory trick: Retinoids overdose = hypervitaminosis A.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "To prevent rickets in a patient with chronic renal disease, which substance is administered?",
    "options": [
      "Cholecalciferol",
      "1,25-(OH)2 cholecalciferol (calcitriol)",
      "25-OH cholecalciferol",
      "Ergocalciferol",
      "High dietary Ca & P"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Cholecalciferol needs the kidney's 1α-hydroxylase (failed in CKD).\nB) Correct: Failing kidneys lose 1α-hydroxylase activity and cannot convert 25-OH-D into active 1,25-(OH)2-D (calcitriol).\nC) Wrong: 25-OH cholecalciferol still needs renal activation.\nD) Wrong: Ergocalciferol (D2) likewise kidney-dependent.\nE) Wrong: Dietary Ca & P cannot compensate for absent calcitriol-driven absorption.\nKey concept: In chronic renal disease give 1,25-(OH)2 CHOLECALCIFEROL (calcitriol) — the finished hormone bypassing failed renal activation. Memory trick: Failed kidneys: give calcitriol ready-made.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "The synthetic water-soluble form of Vitamin K is termed:",
    "options": [
      "Menaquinone (K2)",
      "Phylloquinone (K1)",
      "Menadione (K3)",
      "Tocopherol",
      "Pteroic acid"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Menaquinone is K2 (bacterial/dietary, fat-soluble).\nB) Wrong: Phylloquinone is K1 (plant, fat-soluble).\nC) Correct: Menadione (Vitamin K3) is the synthetic, water-soluble provitamin K form.\nD) Wrong: Tocopherol is vitamin E.\nE) Wrong: Pteroic acid is a folate component.\nKey concept: Synthetic water-soluble vitamin K = MENADIONE (K3). Memory trick: K3 (menadione) is the synthetic soluble K.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Home-delivered term newborn bleeding from umbilical cord and nostrils at day 2. Most likely cause?",
    "options": [
      "Vitamin C deficiency",
      "Hypervitaminosis A",
      "Deficiency of Vitamin K because infant intestines are sterile",
      "Disseminated clotting from sepsis",
      "Vitamin E deficiency"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Vitamin C deficiency (scurvy) appears later in infancy with dietary lack, not day-2 cord bleeding.\nB) Wrong: Hypervitaminosis A is toxicity from excess, not neonatal haemorrhage.\nC) Correct: Newborns lack gut flora to synthesize Vitamin K2 and have low stores/breast milk levels, causing hemorrhagic disease of the newborn.\nD) Wrong: Septic DIC would show a sick septic newborn, not well term baby bleeding at day 2.\nE) Wrong: Vitamin E deficiency (haemolysis in prematurity) is not the classic cord/nose bleeder.\nKey concept: Day-2 bleeding in a home-delivered newborn = VITAMIN K deficiency (sterile gut, no bacterial K2 synthesis, low stores) — haemorrhagic disease of the newborn. Memory trick: Bleeding newborn: missing vitamin K.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Compound with antioxidant activity acting as a scavenger of free radicals in humans:",
    "options": [
      "TPP",
      "NAD",
      "FAD",
      "β-Carotene",
      "Calcitriol"
    ],
    "answer": 3,
    "explanation": "A) Wrong: TPP (thiamine) serves decarboxylase enzymes, not antioxidant scavenging.\nB) Wrong: NAD is a redox carrier (oxidised/reduced pairs), not the radical scavenger named.\nC) Wrong: FAD is a flavin redox cofactor for oxidases/dehydrogenases.\nD) Correct: β-Carotene (provitamin A carotenoid) is a lipid-soluble antioxidant that quenches free radicals and singlet oxygen.\nE) Wrong: Calcitriol is the calcium-regulating hormone (vitamin D).\nKey concept: β-CAROTENE is the lipid-soluble antioxidant quenching free radicals/singlet oxygen (provitamin A carotenoid). Memory trick: Beta-carotene mops up radicals.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Semi-essential (conditionally essential) amino acids required during rapid growth, childhood, or pregnancy:",
    "options": [
      "Leucine and isoleucine",
      "Arginine and histidine",
      "Valine and arginine",
      "Histidine and methionine",
      "Phenylalanine and tyrosine"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Leucine/isoleucine are fully ESSENTIAL always.\nB) Correct: Arginine and histidine are synthesized at rates insufficient for rapid growth demands and become essential in childhood/pregnancy.\nC) Wrong: Valine is essential always (arginine alone fits the semi class).\nD) Wrong: Methionine is essential always.\nE) Wrong: Phenylalanine is essential (tyrosine is conditionally essential FROM it).\nKey concept: Semi-essential amino acids: ARGININE and HISTIDINE (synthesis insufficient during growth/pregnancy). Memory trick: Arginine + histidine: essential when growing.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Isoelectric point (pI) is calculated as:",
    "options": [
      "Difference of two extreme pKa values",
      "Addition of two extreme pKa values",
      "Product / 2",
      "Difference / 2",
      "Sum of the two pKa values surrounding the neutral (zwitterion) species divided by two"
    ],
    "answer": 4,
    "explanation": "A) Wrong: Difference of pKa values has no isoelectric meaning.\nB) Wrong: Adding extremes without dividing overshoots (and must be the two pKas AROUND neutrality).\nC) Wrong: 'Product/2' is dimensionally meaningless for pH.\nD) Wrong: Difference/2 likewise wrong arithmetic.\nE) Correct: For simple amino acids, pI = (pKa1 + pKa2) / 2, where net charge is zero.\nKey concept: pI = SUM of the two pKa values flanking the neutral zwitterion ÷ 2 (net charge zero). Memory trick: pI: average the two pKas around neutral.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "One important biochemical role of amino acids in the body is to act as:",
    "options": [
      "Antigenic determinants",
      "Cell membrane receptors",
      "Antibody to viruses",
      "Good acid-base buffer",
      "Precursor of steroid hormones"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Antigenic determinants (epitopes) are protein SURFACE features, not amino acids' buffering role.\nB) Wrong: Membrane receptors are proteins, a different function.\nC) Wrong: 'Antibody to viruses' — amino acids are not antibodies (proteins are).\nD) Correct: Because amino acids are amphoteric (α-amino, α-carboxyl, and ionizable R-groups such as histidine), they act as effective physiological buffers.\nE) Wrong: Steroids derive from CHOLESTEROL, not amino acids.\nKey concept: Amphoteric amino acids act as good ACID–BASE BUFFERS (ionisable α-amino/α-carboxyl and histidine groups). Memory trick: Amino acids buffer (two ionisable ends).",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "The amino acid selenocysteine is:",
    "options": [
      "Non-standard",
      "21st amino acid (note: paper prints \"22nd\" — pyrrolysine is 22nd, selenocysteine is 21st proteinogenic)",
      "Essential",
      "Proteinogenic",
      "Non-coded"
    ],
    "answer": 1,
    "explanation": "A) Wrong: 'Non-standard' is wrong — it is genetically coded (UGA recoded).\nB) Correct: Selenocysteine is directly encoded by UGA (the 21st proteinogenic amino acid). Pyrrolysine is the 22nd; on exams with this key, option B is intended as the numbered proteinogenic amino acid.\nC) Wrong: Selenocysteine is synthesised on its tRNA from serine (not diet-essential).\nD) Wrong: 'Proteinogenic' is true generally but the keyed distinctive label on this sheet is its numbered (21st) status among coded amino acids.\nE) Wrong: 'Non-coded' is false (UGA codes it with SECIS machinery).\nKey concept: Selenocysteine is the 21ST proteinogenic amino acid (the paper prints '22nd' — actually pyrrolysine's place; answer as intended per the bank note). Memory trick: Selenocysteine: the 21st coded amino acid (UGA).",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Collagen strength is mainly characterized by:",
    "options": [
      "Disulfide bridges",
      "Hydroxylation of proline (and lysine cross-linking)",
      "Van der Waals forces",
      "Glycosylation of lysine",
      "Ionic interactions"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Disulfide bridges strengthen keratin/insulin folding, not collagen's tensile core.\nB) Correct: Vitamin C-dependent hydroxylation of proline enables interchain hydrogen bonding that stabilizes the collagen triple helix.\nC) Wrong: Van der Waals forces are weak packing forces in all proteins.\nD) Wrong: Glycosylation of lysine (hydroxylysine sugars) decorates collagen but does not create its strength.\nE) Wrong: Ionic interactions are pH-sensitive and minor in collagen.\nKey concept: Collagen strength rests on HYDROXYLATION OF PROLINE (vitamin C-dependent; H-bonds stabilise the triple helix) plus lysine cross-linking. Memory trick: Hydroxyproline glues the collagen helix (vitamin C needed).",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "In an α-helix, the hydrogen bonds are oriented:",
    "options": [
      "At 45° to the backbone",
      "Perpendicular to the backbone",
      "Random angles",
      "Parallel to the polypeptide backbone (helical axis)",
      "Not present"
    ],
    "answer": 3,
    "explanation": "A) Wrong: 45° orientation would shear, not stabilise, the helix.\nB) Wrong: Perpendicular bonds characterise β-sheets relative to strand direction.\nC) Wrong: Random angles describe unstructured regions (turns/loops).\nD) Correct: Intramolecular H-bonds run parallel to the helical axis between the C=O of residue n and the N–H of residue n+4.\nE) Wrong: H-bonds are DEFINITELY present (n to n+4).\nKey concept: α-helix hydrogen bonds run PARALLEL to the helical axis (C=O of residue n to N–H of n+4). Memory trick: α-helix bonds run along the axis (i to i+4).",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Neurodegenerative disease caused by protein misfolding where α-helices convert to β-sheets:",
    "options": [
      "α1-antitrypsin deficiency",
      "Sickle cell disease",
      "Osteogenesis imperfecta",
      "Prion disease",
      "Duchenne muscular dystrophy"
    ],
    "answer": 3,
    "explanation": "A) Wrong: α1-antitrypsin deficiency is a serpin misfolding/polymer disease (liver/lung) — not the α→β prion conversion.\nB) Wrong: Sickle cell is a point mutation polymerising HbS, not helix-to-sheet prion change.\nC) Wrong: Osteogenesis imperfecta is collagen glycine-substitution (triple helix failure).\nD) Correct: PrPC (rich in α-helices) misfolds into infectious, protease-resistant PrPSc (rich in β-sheets).\nE) Wrong: Duchenne dystrophy is absent dystrophin (gene deletion).\nKey concept: PRION disease: PrPC (α-helical) converts to PrPSc (β-sheet), infectious and protease-resistant (CJD, kuru). Memory trick: Prions flip helices into sheets.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Proteins that assist in the proper folding of nascent polypeptides are called:",
    "options": [
      "Chaperones",
      "Motifs",
      "Proteasome",
      "Ubiquitin",
      "Prion proteins"
    ],
    "answer": 0,
    "explanation": "A) Correct: Molecular chaperones (e.g., heat-shock proteins) prevent aggregation and guide correct protein folding.\nB) Wrong: Motifs are recurring structural patterns (helix-turn-helix), not folding helpers.\nC) Wrong: Proteasome DESTROYS (ubiquitin-tagged) proteins.\nD) Wrong: Ubiquitin TAGS proteins for destruction.\nE) Wrong: Prion proteins cause misfolding disease, the opposite of assistance.\nKey concept: Proteins assisting nascent chain folding are CHAPERONES (heat-shock proteins; prevent aggregation). Memory trick: Chaperones escort folding proteins.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "IgM is well characterized by which property?",
    "options": [
      "Produced in secondary response",
      "CDR (complementarity-determining regions) bind antigens",
      "Monomer in serum",
      "Non-glycosylated",
      "Crosses placenta easily"
    ],
    "answer": 1,
    "explanation": "A) Wrong: IgM is the PRIMARY response antibody (first made).\nB) Correct: Serum IgM is a pentamer made in the primary response and cannot cross the placenta; like all immunoglobulins, its hypervariable CDRs bind antigen.\nC) Wrong: Serum IgM is a PENTAMER (monomer only as B-cell receptor).\nD) Wrong: IgM IS glycosylated (all Igs bear sugars).\nE) Wrong: IgM cannot cross placenta (too large — its presence in cord blood signals fetal infection).\nKey concept: True of IgM (as of all antibodies): its CDRs (complementarity-determining/hypervariable regions) bind antigens. Memory trick: CDRs grab the antigen (on every antibody).",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Copper transport in plasma (Wilson & Menkes diseases) is most directly related to:",
    "options": [
      "Albumin",
      "Globulin",
      "α1-antitrypsin",
      "CRP",
      "Ceruloplasmin"
    ],
    "answer": 4,
    "explanation": "A) Wrong: Albumin carries some copper loosely but the dedicated transporter is ceruloplasmin.\nB) Wrong: 'Globulin' is a broad class (ceruloplasmin IS an α2-globulin — the specific keyed carrier).\nC) Wrong: α1-antitrypsin protects lungs from elastase.\nD) Wrong: CRP is the acute-phase reactant.\nE) Correct: Ceruloplasmin carries over 90% of circulating plasma copper.\nKey concept: Copper transport in plasma is CERULOPLASMIN's job (>90% of plasma copper; low in Wilson/Menkes contexts). Memory trick: Ceruloplasmin carries copper.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Menkes disease (kinky/steely hair disease) is an X-linked disorder characterized by:",
    "options": [
      "High plasma copper",
      "High ceruloplasmin",
      "Low levels of plasma copper and ceruloplasmin",
      "High hepatic copper",
      "Low zinc"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Plasma copper is LOW in Menkes (absorption fails).\nB) Wrong: Ceruloplasmin is correspondingly LOW.\nC) Correct: Defective ATP7A impairs intestinal copper absorption, causing severe deficiency of plasma copper and ceruloplasmin.\nD) Wrong: Hepatic copper is high in WILSON disease (the mirror disorder), not Menkes.\nE) Wrong: Zinc is uninvolved (its excess causes copper deficiency secondarily, different story).\nKey concept: Menkes (ATP7A defect): LOW plasma copper and LOW ceruloplasmin (copper trapped in gut, never absorbed) — kinky hair, neurodegeneration. Memory trick: Menkes: copper can't get in (low copper, low ceruloplasmin).",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Surgical neck of humerus fracture with decreased abduction and sensory loss over lateral proximal arm. Nerve injured?",
    "options": [
      "Radial nerve",
      "Axillary nerve",
      "Ulnar nerve",
      "Median nerve",
      "None"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Radial nerve injury gives wrist drop + triceps weakness (spiral groove).\nB) Correct: The axillary nerve wraps around the surgical neck of the humerus, supplying deltoid (abduction 15°–90°) and the regimental badge area.\nC) Wrong: Ulnar injury claws the medial hand (medial epicondyle/hand).\nD) Wrong: Median injury gives thenar wasting/ape hand (wrist/elbow).\nE) Wrong: 'None' fails — axillary fits perfectly.\nKey concept: Surgical neck fracture injures the AXILLARY nerve: deltoid paralysis (lost 15–90° abduction) + regimental-badge sensory loss. Memory trick: Surgical neck break threatens axillary nerve.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Medial epicondyle fracture followed by clawing on medial side of hand. Nerve injured?",
    "options": [
      "Radial nerve",
      "Axillary nerve",
      "Ulnar nerve",
      "Median nerve",
      "None"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Radial injury gives wrist drop (forearm extensors).\nB) Wrong: Axillary injury flattens shoulder/deltoid.\nC) Correct: The ulnar nerve passes directly posterior to the medial epicondyle; injury produces ulnar claw hand (4th & 5th digits).\nD) Wrong: Median injury gives thenar (lateral hand) clawing/ape hand, not medial.\nE) Wrong: 'None' fails — ulnar is exact.\nKey concept: Medial epicondyle fracture injures the ULNAR nerve → medial (ulnar) claw hand (4th–5th digits). Memory trick: Medial epicondyle break threatens ulnar nerve.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which ligament prevents posterior displacement of the femur on the tibia?",
    "options": [
      "Anterior cruciate ligament (ACL)",
      "Posterior cruciate ligament (PCL)",
      "MCL",
      "LCL",
      "Medial meniscus"
    ],
    "answer": 0,
    "explanation": "A) Correct: ACL prevents anterior displacement of the tibia on the femur (equivalent to posterior displacement of the femur on the tibia).\nB) Wrong: PCL prevents POSTERIOR displacement of tibia (anterior of femur) — the mirror image of the asked direction.\nC) Wrong: MCL resists valgus (medial opening).\nD) Wrong: LCL resists varus (lateral opening).\nE) Wrong: Medial meniscus cushions/deepens the socket (not the named ligament check).\nKey concept: Posterior displacement of the FEMUR on tibia (same as anterior tibia on femur) is prevented by the ANTERIOR CRUCIATE LIGAMENT (ACL) — anterior drawer tests it. Memory trick: ACL stops the tibia sliding forward (femur backward).",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which muscle is a primary flexor of the forearm (elbow)?",
    "options": [
      "Triceps brachii",
      "Brachioradialis",
      "Pronator teres",
      "Extensor carpi radialis longus",
      "Supinator"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Triceps brachii EXTENDS the elbow.\nB) Correct: Brachioradialis flexes the forearm effectively, especially in the mid-pronated position.\nC) Wrong: Pronator teres PRONATES the forearm (weak elbow flexor assist).\nD) Wrong: Extensor carpi radialis longus extends the WRIST.\nE) Wrong: Supinator supinates the forearm.\nKey concept: Primary elbow flexor among options: BRACHIORADIALIS (flexes strongly in mid-prone position; biceps/brachialis are the other flexors). Memory trick: Brachioradialis flexes the mid-prone elbow.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "The median nerve passes between which two muscles in the forearm?",
    "options": [
      "Pronator teres & FCR",
      "Brachioradialis & ED",
      "Flexor digitorum profundus (FDP) and flexor digitorum superficialis (FDS)",
      "PL & FCU",
      "Supinator & anconeus"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Between pronator teres and FCR runs the median nerve's entry point only briefly (its forearm course is deeper).\nB) Wrong: Between brachioradialis and extensor digitorum travels the superficial RADIAL nerve (lateral).\nC) Correct: After passing between the two heads of pronator teres, the median nerve descends in the plane between FDS and FDP.\nD) Wrong: Between palmaris longus and FCU runs the ULNAR nerve (medial).\nE) Wrong: Supinator/anconeus are posterior elbow structures (PIN territory).\nKey concept: In the forearm the median nerve descends BETWEEN FDS and FDP (under the FDS fibrous arch, giving branches; AIN rides on FDP's front). Memory trick: Median nerve travels between the two flexor digitorum layers.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which artery is the dominant blood supply to the hand (superficial palmar arch)?",
    "options": [
      "Axillary",
      "Brachial",
      "Radial",
      "Ulnar artery",
      "Posterior interosseous"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Axillary artery is a proximal arm vessel (forms brachial).\nB) Wrong: Brachial bifurcates at the elbow into radial/ulnar.\nC) Wrong: Radial artery dominates the DEEP palmar arch instead.\nD) Correct: The ulnar artery is the main contributor to the superficial palmar arch.\nE) Wrong: Posterior interosseous supplies extensor forearm, not the palmar arch.\nKey concept: The superficial palmar arch is formed mainly by the ULNAR artery (radial completes its lateral end). Memory trick: Ulnar builds the superficial arch; radial the deep.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "The femoral nerve is formed by the posterior divisions of the anterior rami of:",
    "options": [
      "L2, L3, L4",
      "L3, L4, L5",
      "L1, L2, L3",
      "L4, L5",
      "L4, L5, S1"
    ],
    "answer": 0,
    "explanation": "A) Correct: Femoral nerve = posterior divisions of L2–L4; obturator nerve = anterior divisions of L2–L4.\nB) Wrong: L3–L5 spans into sacral plexus territory (obturator/femoral shift).\nC) Wrong: L1–L3 misses L4 (quadriceps/knee jerk L3–4).\nD) Wrong: L4–L5 alone lacks L2–L3 (hip flexors).\nE) Wrong: L4–S1 is lumbosacral trunk/sacral plexus.\nKey concept: Femoral nerve = posterior divisions of anterior rami L2, L3, L4 (obturator = anterior divisions of the same). Memory trick: Femoral and obturator both spring from L2–L4.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which muscle is innervated by the posterior interosseous nerve (PIN)?",
    "options": [
      "FDS",
      "Extensor digitorum",
      "Pronator quadratus",
      "FCU",
      "Palmaris longus"
    ],
    "answer": 1,
    "explanation": "A) Wrong: FDS is a MEDIAN nerve muscle (anterior forearm).\nB) Correct: The PIN (deep branch of radial nerve) supplies the posterior extensor compartment of the forearm, including extensor digitorum.\nC) Wrong: Pronator quadratus is median (AIN).\nD) Wrong: FCU is ULNAR nerve.\nE) Wrong: Palmaris longus is MEDIAN nerve.\nKey concept: Posterior interosseous nerve (radial's deep branch) supplies EXTENSOR DIGITORUM (posterior compartment). Memory trick: PIN powers the extensors (extensor digitorum).",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which muscle is NOT part of the rotator cuff?",
    "options": [
      "Supraspinatus",
      "Teres major",
      "Infraspinatus",
      "Subscapularis",
      "Teres minor"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Supraspinatus IS cuff (top).\nB) Correct: Rotator cuff muscles are SITS: Supraspinatus, Infraspinatus, Teres minor, Subscapularis.\nC) Wrong: Infraspinatus IS cuff (back).\nD) Wrong: Subscapularis IS cuff (front).\nE) Wrong: Teres minor IS cuff (back, small).\nKey concept: NOT rotator cuff: TERES MAJOR (cuff = SITS: supraspinatus, infraspinatus, teres minor, subscapularis). Memory trick: Cuff is SITS — major sits out.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Anterior compartment syndrome of the leg affects which artery?",
    "options": [
      "Posterior tibial",
      "Anterior tibial artery",
      "Popliteal",
      "Peroneal",
      "Profunda femoris"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Posterior tibial artery runs in the POSTERIOR compartment.\nB) Correct: The anterior compartment contains the anterior tibial artery and deep fibular (peroneal) nerve.\nC) Wrong: Popliteal is the parent trunk behind the knee (above compartments).\nD) Wrong: Peroneal (fibular) artery runs deep posterior/lateral compartment.\nE) Wrong: Profunda femoris is a thigh vessel (femoral system).\nKey concept: Anterior leg compartment contains the ANTERIOR TIBIAL artery (with deep peroneal nerve) — crushed in anterior compartment syndrome. Memory trick: Anterior compartment = anterior tibial artery + deep peroneal nerve.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which muscle is the strongest flexor of the hip/thigh?",
    "options": [
      "Gluteus maximus",
      "Sartorius",
      "Iliopsoas (paper typo: \"Sar-olc\"; rectus femoris assists)",
      "Rectus femoris",
      "Tensor fasciae latae"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Gluteus maximus EXTENDS the hip (opposite).\nB) Wrong: Sartorius flexes hip weakly (plus knee flexion).\nC) Correct: Iliopsoas is the primary/strongest flexor of the hip; among intact printed options, rectus femoris is the next hip flexor.\nD) Wrong: Rectus femoris flexes hip but is only an assistant (per the sheet, iliopsoas outranks it).\nE) Wrong: Tensor fasciae latae flexes/abducts weakly (posture/IT band).\nKey concept: Strongest hip flexor is ILIOPSOAS (psoas major + iliacus; the print garbles the option, noted in the bank). Memory trick: Iliopsoas is the hip's chief flexor.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Deltopectoral groove incision for proximal humerus fracture puts which structure directly at risk?",
    "options": [
      "Deltoid branch of lateral thoracic artery",
      "Cephalic vein",
      "Apical axillary lymph nodes",
      "All of the above",
      "None"
    ],
    "answer": 1,
    "explanation": "A) Wrong: The deltoid branch of thoracoacromial artery runs NEARBY (named risk in the groove) — the structure classically IN the groove and keyed is the cephalic vein.\nB) Correct: The cephalic vein courses directly in the deltopectoral groove alongside the deltoid branch of the thoracoacromial artery.\nC) Wrong: Apical axillary nodes sit deeper (behind pectoralis minor).\nD) Wrong: 'All of the above' overreaches; the surface groove's constant occupant is the vein.\nE) Wrong: \"None\" fails — the cephalic vein lies in the groove incision line.\nKey concept: In the deltopectoral groove runs the CEPHALIC VEIN (the incision's direct risk; it pierces clavipectoral fascia to join the axillary vein). Memory trick: Cephalic vein rides the deltopectoral groove.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "The femoral nerve innervates which muscle?",
    "options": [
      "Semitendinosus",
      "Biceps femoris",
      "Quadriceps femoris",
      "Adductor magnus"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Semitendinosus is SCIATIC (tibial division).\nB) Wrong: Biceps femoris is sciatic (tibial/common fibular).\nC) Correct: The femoral nerve supplies the anterior thigh compartment, principally the quadriceps femoris.\nD) Wrong: Adductor magnus is obturator + sciatic (dual).\nKey concept: Femoral nerve innervates QUADRICEPS FEMORIS (anterior thigh compartment; knee extension). Memory trick: Femoral nerve drives quadriceps.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which artery is the main blood supply to the foot (dorsum)?",
    "options": [
      "Femoral",
      "Popliteal",
      "Dorsalis pedis artery (and posterior tibial for sole)",
      "Posterior tibial",
      "Anterior tibial"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Femoral artery ends as popliteal behind the knee.\nB) Wrong: Popliteal gives anterior/posterior tibial branches at the knee.\nC) Correct: The anterior tibial artery continues as dorsalis pedis supplying the dorsum of the foot; posterior tibial supplies the plantar aspect.\nD) Wrong: Posterior tibial supplies the SOLE (plantar foot), not the dorsum asked.\nE) Wrong: Anterior tibial is the parent trunk; its continuation on the dorsum is named dorsalis pedis (keyed).\nKey concept: Dorsum of foot is supplied by DORSALIS PEDIS artery (anterior tibial's continuation; pulse by extensor hallucis longus laterally). Memory trick: Dorsalis pedis pulses on the foot's dorsum.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which muscle inserts into the adductor tubercle of the femur?",
    "options": [
      "Adductor brevis",
      "Adductor longus",
      "Biceps femoris",
      "Adductor magnus (hamstring part)",
      "Psoas major"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Adductor brevis inserts on linea aspera (upper).\nB) Wrong: Adductor longus inserts on middle linea aspera.\nC) Wrong: Biceps femoris inserts on fibular HEAD.\nD) Correct: The ischiocondylar (hamstring) part of adductor magnus inserts on the adductor tubercle.\nE) Wrong: Psoas major inserts on LESSER TROCHANTER.\nKey concept: ADDUCTOR MAGNUS (hamstring/ischiocondylar part) inserts on the adductor tubercle of the femur. Memory trick: Magnus's hamstring part lands on the adductor tubercle.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "The dorsal scapular nerve innervates which muscle?",
    "options": [
      "Rhomboids (major & minor)",
      "Latissimus dorsi",
      "Teres major",
      "Trapezius",
      "Serratus anterior"
    ],
    "answer": 0,
    "explanation": "A) Correct: Dorsal scapular nerve (C5) supplies rhomboid major, rhomboid minor, and levator scapulae.\nB) Wrong: Latissimus dorsi is THORACODORSAL nerve.\nC) Wrong: Teres major is lower subscapular nerve.\nD) Wrong: Trapezius is spinal accessory (XI).\nE) Wrong: Serratus anterior is long thoracic nerve.\nKey concept: Dorsal scapular nerve (C5) innervates the RHOMBOIDS (and levator scapulae) — retracting the scapula. Memory trick: Dorsal scapular nerve feeds the rhomboids.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Stab wound to the bicipital (intertubercular) groove of the humerus injures:",
    "options": [
      "Short head of biceps",
      "Long head of the biceps tendon",
      "Long head of triceps",
      "Coracobrachialis",
      "None"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Short head of biceps springs from coracoid (never enters the groove).\nB) Correct: The tendon of the long head of biceps brachii runs through the intertubercular groove.\nC) Wrong: Long head of triceps springs from infraglenoid tubercle.\nD) Wrong: Coracobrachialis springs from coracoid tip (with short head).\nE) Wrong: 'None' fails — the groove carries the long head tendon.\nKey concept: The bicipital (intertubercular) groove carries the LONG HEAD OF BICEPS tendon — a stab here injures it. Memory trick: Groove = long head of biceps tendon.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "The sciatic nerve divides into which two nerves?",
    "options": [
      "Femoral & obturator",
      "Tibial and common fibular (peroneal) nerves",
      "Superior & inferior gluteal",
      "Saphenous & sural",
      "Deep & superficial peroneal"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Femoral/obturator are LUMBAR plexus nerves (anterior thigh/medial thigh).\nB) Correct: The sciatic nerve usually bifurcates near the apex of the popliteal fossa into tibial and common fibular nerves.\nC) Wrong: Superior/inferior gluteal are separate sacral-plexus branches (gluteal muscles).\nD) Wrong: Saphenous (femoral branch) and sural (tibial branch) are terminal twigs, not the sciatic bifurcation.\nE) Wrong: Deep/superficial peroneal are subdivisions of the common peroneal, one level down.\nKey concept: Sciatic nerve divides into TIBIAL and COMMON FIBULAR (peroneal) nerves (usually at popliteal apex). Memory trick: Sciatic splits: tibial + common fibular.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which nerve pierces the coracobrachialis muscle?",
    "options": [
      "Axillary",
      "Musculocutaneous nerve",
      "Radial",
      "Median",
      "Ulnar"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Axillary nerve winds around surgical neck (posterior).\nB) Correct: Musculocutaneous nerve (C5–C7) pierces coracobrachialis and supplies the anterior arm compartment (BBC).\nC) Wrong: Radial nerve spirals the humeral shaft posteriorly.\nD) Wrong: Median nerve forms from plexus cords and runs with brachial artery.\nE) Wrong: Ulnar nerve passes behind medial epicondyle.\nKey concept: The MUSCULOCUTANEOUS nerve pierces coracobrachialis (then supplies BBC: biceps, brachialis, coracobrachialis). Memory trick: Musculocutaneous pierces coracobrachialis.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which ligament stabilizes the knee joint medially?",
    "options": [
      "ACL",
      "LCL",
      "Medial collateral ligament (MCL)",
      "Patellar ligament",
      "Iliofemoral ligament"
    ],
    "answer": 2,
    "explanation": "A) Wrong: ACL checks anteroposterior sliding (cruciate), central not medial wall.\nB) Wrong: LCL (fibular collateral) guards the LATERAL knee against varus.\nC) Correct: MCL (tibial collateral ligament) resists valgus stress and stabilizes the medial knee.\nD) Wrong: Patellar ligament transmits quadriceps to tibial tuberosity (extensor apparatus).\nE) Wrong: Iliofemoral ligament braces the HIP (hyperextension), not knee.\nKey concept: Medial knee stability (against valgus) comes from the MEDIAL COLLATERAL LIGAMENT (MCL/tibial collateral). Memory trick: MCL guards the knee's medial side.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Klumpke's palsy affects which nerve roots?",
    "options": [
      "C5–C6",
      "C7–C8",
      "C8–T1",
      "T1–T2",
      "C6–C7"
    ],
    "answer": 2,
    "explanation": "A) Wrong: C5–C6 is Erb (upper trunk).\nB) Wrong: C7–C8 misses T1 (intrinsic hand muscles/horser).\nC) Correct: Lower trunk brachial plexus injury (C8–T1) causes claw hand and sometimes Horner syndrome.\nD) Wrong: T1–T2 lacks C8 (finger flexors/intrinsics).\nE) Wrong: C6–C7 is mid-trunk territory (wrist extension weakness patterns).\nKey concept: Klumpke's palsy hits the lower trunk roots C8–T1 (claw hand ± Horner syndrome). Memory trick: Klumpke = C8–T1 (claw hand).",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which is a branch of the second part of the axillary artery?",
    "options": [
      "Lateral thoracic artery (and thoracoacromial)",
      "Anterior circumflex humeral",
      "Posterior circumflex humeral",
      "Superior thoracic",
      "Subscapular"
    ],
    "answer": 0,
    "explanation": "A) Correct: 1st part: superior thoracic; 2nd part: thoracoacromial & lateral thoracic; 3rd part: subscapular, anterior & posterior circumflex humeral.\nB) Wrong: Anterior circumflex humeral is 3rd part.\nC) Wrong: Posterior circumflex humeral is 3rd part (with axillary nerve).\nD) Wrong: Superior thoracic is 1st part (single branch).\nE) Wrong: Subscapular is 3rd part (largest branch).\nKey concept: 2nd part of axillary artery gives the LATERAL THORACIC artery (and thoracoacromial). Memory trick: Axillary 2nd part: thoracoacromial + lateral thoracic.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "The thoracoacromial artery is a branch of the:",
    "options": [
      "Subclavian",
      "1st part axillary",
      "Second part of the axillary artery",
      "3rd part axillary",
      "Brachial"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Subclavian gives thyrocervical/costocervical branches in the neck.\nB) Wrong: 1st part gives only superior thoracic.\nC) Correct: It arises from the 2nd part of the axillary artery deep to pectoralis minor.\nD) Wrong: 3rd part gives subscapular + circumflex humerals.\nE) Wrong: Brachial (arm) gives profunda brachii/ulnar collaterals.\nKey concept: Thoracoacromial artery branches from the 2ND PART of the axillary artery (piercing clavipectoral fascia; CLAVIPECTORAL mnemonic contents). Memory trick: Thoracoacromial springs from axillary part 2.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Posterior hip dislocation and femoral neck fracture. Rupture of ligamentum teres damages a branch of which artery?",
    "options": [
      "Medial circumflex femoral",
      "Lateral circumflex femoral",
      "Obturator artery",
      "Superior gluteal",
      "Inferior gluteal"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Medial circumflex femoral supplies the head via RETINACULAR branches (external, not in ligamentum teres).\nB) Wrong: Lateral circumflex contributes minor anterior retinacular twigs.\nC) Correct: The artery of the head of the femur (within ligamentum teres) arises from the posterior division of the obturator artery.\nD) Wrong: Superior gluteal supplies gluteal muscles/abductor region.\nE) Wrong: Inferior gluteal supplies gluteus maximus.\nKey concept: The artery inside ligamentum teres (artery of the femoral head) is a branch of the OBTURATOR artery (posterior division). Memory trick: Ligamentum teres carries an obturator twig.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Primary arterial supply to the femoral head (avascular necrosis in femoral neck fracture):",
    "options": [
      "Medial circumflex femoral artery",
      "Lateral circumflex femoral",
      "Obturator",
      "Superior gluteal",
      "Profunda femoris"
    ],
    "answer": 0,
    "explanation": "A) Correct: Retinacular branches of the medial circumflex femoral artery provide the main blood supply to the adult femoral head.\nB) Wrong: Lateral circumflex femoral gives a minor ascending contribution, not the primary supply.\nC) Wrong: Obturator's ligamentum-teres twig is minor in adults (important in children).\nD) Wrong: Superior gluteal supplies abductors/pelvis, not the head.\nE) Wrong: Profunda femoris is the PARENT trunk of the circumflexes, not the direct head supplier named.\nKey concept: Primary adult femoral-head supply: MEDIAL CIRCUMFLEX FEMORAL artery (retinacular branches up the neck) — torn in neck fractures → AVN. Memory trick: Medial circumflex feeds the femoral head.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Fracture of head and neck of fibula from lateral knee blow. Nerve damaged?",
    "options": [
      "Sciatic",
      "Tibial",
      "Common peroneal (fibular) nerve",
      "Deep peroneal",
      "Superficial peroneal"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Sciatic injury gives hamstring + all below-knee loss (higher lesion).\nB) Wrong: Tibial injury loses plantarflexion/sole sensation (posterior leg).\nC) Correct: The common peroneal nerve winds around the fibular neck, causing foot drop and loss of eversion when injured.\nD) Wrong: Deep peroneal alone loses dorsiflexion only (eversion kept).\nE) Wrong: Superficial peroneal alone loses eversion only.\nKey concept: At the fibular neck the COMMON PERONEAL (fibular) nerve is crushed — foot drop + lost eversion + dorsal foot sensory loss. Memory trick: Fibular neck blow breaks the common peroneal.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "The muscle that unlocks the knee joint is:",
    "options": [
      "Quadriceps femoris",
      "Popliteus",
      "Gastrocnemius",
      "Plantaris",
      "Biceps femoris"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Quadriceps femoris EXTENDS (locks) the knee.\nB) Correct: Popliteus laterally rotates the femur on a fixed tibia (or medially rotates the tibia) to unlock the extended knee.\nC) Wrong: Gastrocnemius flexes knee secondarily/plantarflexes (cannot unlock screw-home).\nD) Wrong: Plantaris is a weak knee flexor/proprioceptive muscle.\nE) Wrong: Biceps femoris flexes/laterally rotates the tibia after unlocking begins.\nKey concept: POPLITEUS unlocks the knee (lateral femoral rotation on fixed tibia) to start flexion. Memory trick: Popliteus unlocks the knee.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "The brachial plexus has:",
    "options": [
      "8 rami (roots)",
      "5 trunks",
      "6 divisions",
      "4 cords",
      "None"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Roots number 5 (C5–T1), not 8 rami.\nB) Wrong: Trunks number 3, not 5.\nC) Correct: Remember 5 roots, 3 trunks, 6 divisions (3 anterior, 3 posterior), 3 cords, 5 terminal branches.\nD) Wrong: Cords number 3 (named around axillary artery).\nE) Wrong: 'None' fails — 6 divisions is correct.\nKey concept: Brachial plexus has 6 DIVISIONS (roots 5, trunks 3, divisions 6, cords 3, branches 5). Memory trick: Plexus counts: 5-3-6-3-5.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "The clavipectoral / deep pectoral fascia:",
    "options": [
      "Invests subclavius",
      "Invests pectoralis minor",
      "Separates pec major from breast",
      "Pierced by lateral pectoral nerve",
      "All of the above"
    ],
    "answer": 4,
    "explanation": "A) Wrong: Investing subclavius is TRUE (part of the fascia's span).\nB) Wrong: Investing pectoralis minor is TRUE.\nC) Wrong: Separating pectoralis major from breast is TRUE (its deep surface relation).\nD) Wrong: Pierced by lateral pectoral nerve is TRUE.\nE) Correct: The clavipectoral fascia encloses subclavius and pectoralis minor and is pierced by the cephalic vein, thoracoacromial artery, lymphatics, and lateral pectoral nerve.\nKey concept: 'All of the above' — the clavipectoral fascia invests subclavius and pectoralis minor, underlies pectoralis major/breast, and is pierced by the lateral pectoral nerve (plus cephalic vein, thoracoacromial vessels, lymphatics). Memory trick: Clavipectoral fascia does it all (wrap + pierce).",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Standing on right foot causes left hip to drop (positive Trendelenburg sign). Nerve damaged?",
    "options": [
      "Left inferior gluteal",
      "Right inferior gluteal",
      "Left superior gluteal",
      "Right superior gluteal nerve",
      "None"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Left inferior gluteal affects gluteus maximus on the left (not the stance-side abductors).\nB) Wrong: Right inferior gluteal weakens right gluteus MAXIMUS (hip extension/lurch), not abduction.\nC) Wrong: Left superior gluteal would drop the RIGHT side when standing on the LEFT foot — reverse of the vignette.\nD) Correct: The pelvis drops on the unsupported (left) side due to abductor weakness on the stance (right) side supplied by the right superior gluteal nerve.\nE) Wrong: 'None' fails — right superior gluteal fits.\nKey concept: Standing on the RIGHT foot with the LEFT hip dropping = weak right gluteus medius/minimus from RIGHT SUPERIOR GLUTEAL nerve injury (Trendelenburg: lesion on the stance side). Memory trick: Trendelenburg: pelvis falls opposite the bad (stance) nerve.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "The profunda brachii artery accompanies which nerve?",
    "options": [
      "Median",
      "Radial nerve",
      "Ulnar",
      "Axillary",
      "Musculocutaneous"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Median nerve runs with BRACHIAL artery (anterior arm/forearm).\nB) Correct: Both travel together in the radial (spiral) groove of the posterior humerus.\nC) Wrong: Ulnar nerve has no named deep arterial partner in the arm (with superior ulnar collateral branch).\nD) Wrong: Axillary nerve pairs with POSTERIOR CIRCUMFLEX HUMERAL artery (quadrangular space).\nE) Wrong: Musculocutaneous has no constant arterial companion.\nKey concept: Profunda brachii accompanies the RADIAL NERVE in the spiral groove (fracture threatens both). Memory trick: Radial nerve and profunda brachii ride together.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which clinical test confirms radial nerve dysfunction?",
    "options": [
      "Inability to extend the metacarpophalangeal (MCP) joints",
      "Weak thumb adduction",
      "Loss of finger adduction",
      "Inability to flex wrist",
      "Loss of finger flexion"
    ],
    "answer": 0,
    "explanation": "A) Correct: Wrist/MCP extension is purely radial-nerve mediated; loss results in wrist drop.\nB) Wrong: Thumb ADDUCTION is ULNAR (adductor pollicis).\nC) Wrong: Finger adduction is ULNAR (palmar interossei, PAD).\nD) Wrong: Wrist FLEXION is median/ulnar (flexors) — radial loss spares it.\nE) Wrong: Finger flexion is median/ulnar (FDP/FDS).\nKey concept: Radial nerve dysfunction shows as inability to EXTEND the MCP joints (and wrist drop) — extension is purely radial/PIN territory. Memory trick: No MCP extension = radial nerve down.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which femoral fracture is most likely to cause avascular necrosis of the femoral head?",
    "options": [
      "Acetabular",
      "Cervical (neck) of femur",
      "Intertrochanteric",
      "Subtrochanteric",
      "Midfemoral shaft"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Acetabular fractures injure the socket (hip stability/arthritis risk), not head perfusion primarily.\nB) Correct: Intracapsular femoral neck fractures tear the retinacular branches of the medial circumflex femoral artery.\nC) Wrong: Intertrochanteric fractures are EXTRACAPSULAR (retinacular vessels survive) — fuse well.\nD) Wrong: Subtrochanteric fractures threaten shaft mechanics, not head blood supply.\nE) Wrong: Midshaft fractures injure nutrient artery of the shaft, not the head.\nKey concept: CERVICAL (intracapsular neck) femur fractures tear retinacular vessels → avascular necrosis of the head. Memory trick: Neck fractures starve the femoral head.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Compression of common fibular (peroneal) nerve against the fibular head causes:",
    "options": [
      "Loss of knee extension",
      "Loss of plantar flexion",
      "Loss of knee flexion",
      "Loss of eversion (and dorsiflexion)",
      "Loss of medial rotation of tibia"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Knee extension is femoral nerve (quadriceps, thigh).\nB) Wrong: Plantar flexion is tibial nerve (calf).\nC) Wrong: Knee flexion is sciatic/hamstrings above the fibular head.\nD) Correct: Common fibular supplies both anterior (dorsiflexors) and lateral (evertors) compartments.\nE) Wrong: Medial tibial rotation belongs to popliteus/hamstrings (tibial/sciatic).\nKey concept: Common fibular compression kills EVERSION (lateral compartment) and dorsiflexion (anterior compartment) — the sheet keys eversion. Memory trick: Common fibular down: foot can't evert or dorsiflex.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Dominant source of the superficial palmar arch:",
    "options": [
      "Radial",
      "Ulnar artery",
      "Brachial",
      "Axillary",
      "Interosseous"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Radial artery dominates the DEEP palmar arch.\nB) Correct: The ulnar artery predominantly forms the superficial palmar arch (radial dominates the deep palmar arch).\nC) Wrong: Brachial ends at the elbow bifurcation.\nD) Wrong: Axillary is the proximal parent trunk.\nE) Wrong: Interosseous arteries supply forearm compartments, not the arch.\nKey concept: Superficial palmar arch comes dominantly from the ULNAR artery (radial dominates deep arch). Memory trick: Superficial arch = ulnar; deep arch = radial.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Child with C8–T1 birth injury. Resulting deformity is called:",
    "options": [
      "Winging of scapula",
      "Claw hand",
      "Ape hand",
      "Wrist drop",
      "Policeman's tip position"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Winging of scapula is serratus anterior (long thoracic).\nB) Correct: Lower trunk (C8–T1) Klumpke palsy paralyzes intrinsic hand muscles, producing claw hand.\nC) Wrong: Ape hand is MEDIAN (thenar loss).\nD) Wrong: Wrist drop is RADIAL.\nE) Wrong: Policeman's tip is ERB (C5–C6 upper trunk).\nKey concept: C8–T1 (Klumpke) birth injury paralyses intrinsic hand muscles → CLAW HAND. Memory trick: Klumpke claws the hand.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Bullet injury to upper chest damaging the long thoracic nerve causes:",
    "options": [
      "Winging of the scapula",
      "Claw hand",
      "Ape hand",
      "Wrist drop",
      "Policeman's tip"
    ],
    "answer": 0,
    "explanation": "A) Correct: Loss of serratus anterior allows the medial border of the scapula to protrude posteriorly.\nB) Wrong: Claw hand is Klumpke/ulnar.\nC) Wrong: Ape hand is median (thenar).\nD) Wrong: Wrist drop is radial.\nE) Wrong: Policeman's tip is Erb (C5–6).\nKey concept: Long thoracic nerve damage paralyses serratus anterior → WINGING OF THE SCAPULA (worse pushing against a wall). Memory trick: Winged scapula = long thoracic nerve injury.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Housemaid's knee is inflammation of which bursa?",
    "options": [
      "Suprapatellar",
      "Subcutaneous infrapatellar",
      "Prepatellar bursa",
      "Deep infrapatellar",
      "None"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Suprapatellar bursa communicates with the knee joint (effusion route).\nB) Wrong: Subcutaneous infrapatellar bursa inflames in 'clergyman's knee' (upright kneeling).\nC) Correct: Repeated kneeling inflames the prepatellar bursa (clergyman's knee affects the infrapatellar bursa).\nD) Wrong: Deep infrapatellar bursa sits behind the patellar ligament (overuse, not housemaid).\nE) Wrong: 'None' fails — prepatellar is exact.\nKey concept: Housemaid's knee = inflamed PREPATELLAR bursa (kneeling on all fours); clergyman's = infrapatellar. Memory trick: Housemaid's bursa sits before the patella.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Structure most significant in resisting hyperextension of the hip joint:",
    "options": [
      "Pubofemoral ligament",
      "Ischiofemoral ligament",
      "Iliofemoral ligament (Y-ligament of Bigelow)",
      "Acetabular negative pressure",
      "Gluteus maximus"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Pubofemoral limits extension/abduction secondarily (weaker, medial).\nB) Wrong: Ischiofemoral limits extension/medial rotation posteriorly (weaker than Y ligament).\nC) Correct: The strongest hip ligament, the iliofemoral ligament prevents excessive extension and posterior tilt.\nD) Wrong: Acetabular negative pressure SUCKS the head in (stability, not the extension checkrein).\nE) Wrong: Gluteus maximus extends the hip (a muscle, dynamic only).\nKey concept: The ILIOFEMORAL ligament (Y-ligament of Bigelow, strongest in the body) resists hip hyperextension. Memory trick: Bigelow's Y stops the hip overextending.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "The suprascapular nerve is a branch from the:",
    "options": [
      "Roots",
      "Upper trunk (C5–C6)",
      "Middle trunk",
      "Posterior cord",
      "Lateral cord"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Roots give long thoracic/dorsal scapular nerves, not suprascapular.\nB) Correct: Suprascapular and nerve to subclavius are the two branches arising from the upper trunk.\nC) Wrong: Middle trunk gives no named branch.\nD) Wrong: Posterior cord gives ULTRA nerves (suprascapular not among).\nE) Wrong: Lateral cord gives lateral pectoral/musculocutaneous/median root.\nKey concept: Suprascapular nerve branches from the UPPER TRUNK (C5–C6, through scapular notch to supra/infraspinatus). Memory trick: Suprascapular springs from the upper trunk.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "The root value of the long thoracic nerve is:",
    "options": [
      "C5",
      "C6",
      "C7",
      "C5, C6 & C7",
      "C5, 6, 7 & 8"
    ],
    "answer": 3,
    "explanation": "A) Wrong: C5 alone is one of its three roots.\nB) Wrong: C6 alone likewise partial.\nC) Wrong: C7 alone likewise partial.\nD) Correct: Long thoracic nerve arises directly from the anterior rami of C5, C6, and C7 (\"C5, 6, 7 keeps the wings from heaven\").\nE) Wrong: C8 contributes NOTHING to long thoracic (C5–7 only).\nKey concept: Long thoracic nerve root value: C5, C6, C7 (arises from roots, descends on serratus anterior). Memory trick: C5-6-7 keep the wings from heaven.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "77-year-old woman with difficulty climbing stairs due to quadriceps weakness. Nerve injured?",
    "options": [
      "Tibial",
      "Obturator",
      "Inferior gluteal",
      "Femoral nerve",
      "Common peroneal"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Tibial nerve powers calf/plantarflexion (stairs push-off assists but quadriceps weakness is keyed femoral).\nB) Wrong: Obturator powers thigh ADDUCTION (gait stability medially).\nC) Wrong: Inferior gluteal powers gluteus maximus (rising from chair/squat, trunk lurch).\nD) Correct: Femoral nerve supplies quadriceps femoris (knee extension needed for climbing stairs).\nE) Wrong: Common peroneal loses dorsiflexion/eversion (foot drop) — stairs trip on toes, opposite pattern.\nKey concept: Quadriceps weakness blocking stair climbing = FEMORAL nerve injury (knee extension fails). Memory trick: Weak quadriceps: blame the femoral nerve.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "The sacral plexus is composed of:",
    "options": [
      "Anterior rami L2–S1",
      "Anterior rami of spinal nerves L4–S4",
      "Posterior rami L4–S4",
      "Posterior rami L2–S1",
      "None"
    ],
    "answer": 1,
    "explanation": "A) Wrong: L2–S1 mixes lumbar plexus levels into the sacral span.\nB) Correct: Lumbosacral trunk (L4–L5) joins anterior rami of S1–S4 to form the sacral plexus.\nC) Wrong: POSTERIOR rami supply back muscles/skin (plexuses form from ANTERIOR rami).\nD) Wrong: Posterior rami L2–S1 fails on both counts.\nE) Wrong: 'None' fails — L4–S4 anterior rami is exact.\nKey concept: Sacral plexus = ANTERIOR RAMI L4–S4 (lumbosacral trunk L4–5 + S1–S4) on piriformis/pelvic wall. Memory trick: Sacral plexus: anterior rami L4–S4.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "The anterior wall of the axilla is formed by all EXCEPT:",
    "options": [
      "Pectoralis major",
      "Teres major",
      "Pectoralis minor",
      "Subclavius",
      "Clavipectoral fascia"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Pectoralis major IS anterior wall (main layer).\nB) Correct: Teres major forms part of the posterior wall of the axilla (along with subscapularis and latissimus dorsi).\nC) Wrong: Pectoralis minor IS anterior wall (deep layer).\nD) Wrong: Subclavius IS anterior wall (with fascia).\nE) Wrong: Clavipectoral fascia IS anterior wall's deep sheet.\nKey concept: EXCEPT TERES MAJOR — it forms the POSTERIOR axillary wall (with subscapularis and latissimus dorsi). Memory trick: Teres major walls the axilla from behind.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "The trapezius muscle is supplied by the:",
    "options": [
      "Cranial accessory",
      "Spinal accessory nerve (CN XI)",
      "Long thoracic",
      "Dorsal scapular",
      "Thoracodorsal"
    ],
    "answer": 1,
    "explanation": "A) Wrong: 'Cranial accessory' fibres join vagus (palate/pharynx muscles), not trapezius.\nB) Correct: Motor innervation to trapezius and sternocleidomastoid is via the spinal accessory nerve (CN XI).\nC) Wrong: Long thoracic supplies serratus anterior.\nD) Wrong: Dorsal scapular supplies rhomboids/levator scapulae.\nE) Wrong: Thoracodorsal supplies latissimus dorsi.\nKey concept: Trapezius is supplied by the SPINAL ACCESSORY nerve (CN XI; SCM too) — shrug/turn test. Memory trick: Accessory nerve shrugs the trapezius.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Where does the sciatic nerve enter the gluteal region / lower limb?",
    "options": [
      "Lesser sciatic notch",
      "Obturator foramen",
      "Greater sciatic notch superior to piriformis",
      "Greater sciatic notch (foramen) inferior to piriformis",
      "None"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Lesser sciatic notch/foramen passes pudendal nerve/obturator internus tendon.\nB) Wrong: Obturator foramen passes the obturator nerve/vessels.\nC) Wrong: ABOVE piriformis exits the SUPERIOR GLUTEAL nerve/vessels (the suprapiriform gap), not sciatic.\nD) Correct: The sciatic nerve normally exits the pelvis through the greater sciatic foramen below piriformis.\nE) Wrong: 'None' fails — infrapiriform exit is exact.\nKey concept: Sciatic nerve enters the gluteal region through the greater sciatic foramen INFERIOR to piriformis (commonest pattern). Memory trick: Sciatic slips under piriformis.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which is NOT a rotator cuff muscle?",
    "options": [
      "Supraspinatus",
      "Infraspinatus",
      "Teres minor",
      "Teres major",
      "Subscapularis"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Supraspinatus IS cuff.\nB) Wrong: Infraspinatus IS cuff.\nC) Wrong: Teres minor IS cuff.\nD) Correct: Teres major is not part of SITS.\nE) Wrong: Subscapularis IS cuff.\nKey concept: NOT a rotator cuff muscle: TERES MAJOR (cuff = SITS). Memory trick: SITS only — major excluded.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Axillary nerve injury from IM deltoid injection causes:",
    "options": [
      "Loss of 0°–15° abduction",
      "Loss of abduction of the arm from 15°–90°",
      "Loss of 0°–90°",
      "Loss of 90°–180°",
      "None"
    ],
    "answer": 1,
    "explanation": "A) Wrong: 0°–15° is SUPRASPINATUS (infraspinatus... intact here per the deltoid lesion).\nB) Correct: Supraspinatus initiates 0°–15°; deltoid (axillary nerve) abducts from 15°–90°.\nC) Wrong: 0°–90° total loss would need supra + deltoid both out.\nD) Wrong: 90°–180° needs trapezius/serratus (scapular rotation) beyond deltoid's range.\nE) Wrong: 'None' fails — the 15–90° arc is deltoid's.\nKey concept: Axillary nerve (deltoid) injury loses abduction from 15°–90° (supraspinatus still initiates 0–15°). Memory trick: Deltoid owns 15–90 degrees of abduction.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which lower limb vein is classically used for emergency venous cut-down?",
    "options": [
      "Femoral vein",
      "Perforating vein",
      "Popliteal vein",
      "Great saphenous vein (anterior to medial malleolus)",
      "Short saphenous vein"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Femoral vein is deep/central (cut-down would be hazardous, not the classic surface vein).\nB) Wrong: Perforating veins are variable/deep connectors.\nC) Wrong: Popliteal vein is deep behind the knee.\nD) Correct: The great saphenous vein has a constant anatomical position just anterior to the medial malleolus.\nE) Wrong: Short saphenous runs behind the LATERAL malleolus (less constant for cut-down).\nKey concept: Emergency venous cut-down uses the GREAT SAPHENOUS vein anterior to the medial malleolus (constant position). Memory trick: Cut down on great saphenous at the ankle.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "\"Ape hand\" deformity results from damage to:",
    "options": [
      "Recurrent branch of median nerve (or median nerve)",
      "Deep branch of ulnar",
      "PIN",
      "Axillary",
      "Musculocutaneous"
    ],
    "answer": 0,
    "explanation": "A) Correct: Loss of thenar muscles (opponens pollicis, abductor pollicis brevis) causes flattening of the thenar eminence and inability to oppose the thumb.\nB) Wrong: Deep ULNAR branch loss claws fingers (intrinsics) with hypothenar wasting — thumb opposition (median thenars) survives the pure picture.\nC) Wrong: PIN loss drops finger extension (wrist drop variant).\nD) Wrong: Axillary loss flattens shoulder.\nE) Wrong: Musculocutaneous loss weakens elbow flexion/forearm sensation.\nKey concept: 'Ape hand' follows damage to the RECURRENT BRANCH OF MEDIAN nerve (thenar muscles paralysed, thumb falls into the palm plane). Memory trick: Ape hand = median thenar loss.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Muscles attached to the medial edge/floor of the bicipital groove (pectoralis major, teres major, latissimus dorsi) perform:",
    "options": [
      "Abduct arm",
      "Adduct arm",
      "Medial rotation of arm",
      "a and c",
      "b and c (adduction and medial rotation)"
    ],
    "answer": 4,
    "explanation": "A) Wrong: None of the three abducts (they pull the arm DOWN/in).\nB) Wrong: Adduction alone misses their shared medial rotation.\nC) Wrong: Medial rotation alone misses adduction.\nD) Wrong: 'a and c' imports the false abduction.\nE) Correct: \"A lady between two majors\" — all three adduct and medially rotate the humerus.\nKey concept: Pectoralis major, teres major and latissimus dorsi ('a lady between two majors') all ADDUCT and MEDIALLY ROTATE the arm (b and c). Memory trick: Lady + two majors: adduct and medially rotate.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "The ankle joint (talocrural) is which variety of synovial joint?",
    "options": [
      "Plane",
      "Ball and socket",
      "Hinge variety",
      "Pivot",
      "Condyloid"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Plane joints glide (intercarpal).\nB) Wrong: Ball and socket is hip/shoulder (multiaxial).\nC) Correct: Permits dorsiflexion and plantar flexion in one plane (uniaxial hinge).\nD) Wrong: Pivot rotates (atlanto-axial).\nE) Wrong: Condyloid is biaxial (wrist/MCP).\nKey concept: The ankle (talocrural) joint is a HINGE synovial joint (dorsiflexion/plantarflexion in one plane). Memory trick: Ankle hinges (up/down only).",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Guyon's canal syndrome affects which nerve?",
    "options": [
      "Median",
      "Ulnar nerve",
      "Radial",
      "Musculocutaneous",
      "Axillary"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Median nerve compresses in the CARPAL tunnel (separate canal).\nB) Correct: Guyon's canal (pisohamate tunnel) transmits the ulnar nerve and artery into the hand.\nC) Wrong: Radial nerve's superficial branch passes subcutaneously to the dorsal hand.\nD) Wrong: Musculocutaneous ends as lateral antebrachial cutaneous nerve.\nE) Wrong: Axillary nerve is a shoulder nerve (quadrangular space).\nKey concept: Guyon's canal syndrome compresses the ULNAR nerve (pisiform/hamate tunnel — cyclists' handlebar palsy). Memory trick: Guyon's canal traps the ulnar nerve.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Actions of the latissimus dorsi (flexes? abducts? laterally rotates?):",
    "options": [
      "Flexes arm",
      "Abducts arm",
      "Laterally rotates arm",
      "All of the above",
      "None of the above"
    ],
    "answer": 4,
    "explanation": "A) Wrong: Latissimus dorsi EXTENDS the arm (never flexes).\nB) Wrong: It ADDUCTS (never abducts).\nC) Wrong: It MEDIALLY rotates (never laterally).\nD) Wrong: 'All of the above' compounds three opposites.\nE) Correct: Latissimus dorsi extends, adducts, and medially rotates the arm — the exact opposite of options A, B, and C.\nKey concept: 'None of the above' — latissimus dorsi extends, adducts and medially rotates (every option states its opposite). Memory trick: Lat: extends, adducts, medially rotates.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Triangle of auscultation is associated with all EXCEPT:",
    "options": [
      "Latissimus dorsi",
      "Teres major",
      "Rhomboid major (floor)",
      "Trapezius",
      "Medial border of scapula"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Latissimus dorsi IS a boundary (inferior).\nB) Correct: Bounded by trapezius, latissimus dorsi, and medial border of scapula; floor is rhomboid major.\nC) Wrong: Rhomboid major IS the floor (associated).\nD) Wrong: Trapezius IS a boundary (superomedial).\nE) Wrong: Medial border of scapula IS a boundary (lateral).\nKey concept: EXCEPT TERES MAJOR — not part of the triangle of auscultation (trapezius, latissimus dorsi, scapular medial border; floor rhomboid major/6th–7th ribs). Memory trick: Auscultation triangle: trapezius–lat–scapula (no teres).",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Difficulty climbing stairs, able to stand on toes and heels, history of anterior thigh injury. Nerve?",
    "options": [
      "Sciatic",
      "Obturator",
      "Ilioinguinal",
      "Femoral nerve",
      "L5 root"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Sciatic injury would kill plantar/dorsiflexion too (here toes/heels stand fine).\nB) Wrong: Obturator injury weakens adduction/gait medially.\nC) Wrong: Ilioinguinal is sensory/motor to groin crease (no quadriceps).\nD) Correct: Intact plantar/dorsiflexion rules out sciatic; quadriceps weakness points to femoral nerve.\nE) Wrong: L5 root loses dorsiflexion/inversion (foot muscles) — standing on toes/heels pattern differs.\nKey concept: Isolated stair-climbing failure with intact foot movements = FEMORAL nerve injury (quadriceps weak, anterior thigh injury). Memory trick: Quadriceps weak, feet fine: femoral nerve.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which muscle has dual nerve supply?",
    "options": [
      "Rectus femoris",
      "Sartorius",
      "Pectineus",
      "Adductor longus",
      "Vastus lateralis"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Rectus femoris is femoral only.\nB) Wrong: Sartorius is femoral only.\nC) Correct: Pectineus is supplied by both the femoral nerve and (often) the obturator nerve.\nD) Wrong: Adductor longus is obturator only.\nE) Wrong: Vastus lateralis is femoral only.\nKey concept: Dual nerve supply (thigh): PECTINEUS (femoral + obturator contributions). Memory trick: Pectineus answers to femoral and obturator.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Structures passing posterior to the medial malleolus (Tom, Dick ANd Very Nervous Harry) EXCEPT:",
    "options": [
      "Flexor digitorum longus",
      "Flexor hallucis longus",
      "Tibialis anterior",
      "Tibialis posterior",
      "Posterior tibial artery"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Flexor digitorum longus DOES pass behind the medial malleolus (the 'Dick').\nB) Wrong: Flexor hallucis longus DOES pass behind (the 'Harry').\nC) Correct: Tibialis anterior passes anterior to the ankle joint beneath the extensor retinaculum.\nD) Wrong: Tibialis posterior DOES pass behind (the 'Tom').\nE) Wrong: Posterior tibial artery DOES pass behind (with nerve — 'And Very Nervous').\nKey concept: EXCEPT TIBIALIS ANTERIOR — it crosses the FRONT of the ankle (extensor side); the posterior medial malleolus parade is tibialis posterior, FDL, vessels/nerve, FHL. Memory trick: Tom Dick And Very Nervous Harry (tibialis anterior goes front).",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "The iliotibial tract inserts on:",
    "options": [
      "Lower roughened tibial tuberosity",
      "Upper smooth tibial tuberosity",
      "Medial condyle of tibia",
      "Medial surface of tibia",
      "Gerdy's tubercle (anterolateral lateral tibial condyle; closest listed: fibular/lateral side)"
    ],
    "answer": 4,
    "explanation": "A) Wrong: Lower roughened tibial tuberosity receives the patellar ligament's distal part, not IT tract.\nB) Wrong: Upper smooth tibial tuberosity is the bursa region above patellar insertion.\nC) Wrong: Medial tibial condyle receives pes anserinus (sartorius/gracilis/semitendinosus).\nD) Wrong: Medial tibial surface receives pes anserinus insertions, not the IT band.\nE) Correct: Note: exam options contain a print typo — the true insertion of the IT band is Gerdy's tubercle on the anterolateral tibial condyle.\nKey concept: The iliotibial tract inserts on GERDY'S TUBERCLE (anterolateral tibial condyle) — the bank notes the printed options garble this; E is its closest listed (lateral-side) answer. Memory trick: IT band lands on Gerdy's tubercle (lateral tibia).",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Lesion of the axillary nerve causes:",
    "options": [
      "Winging of scapula",
      "Flat shoulder (deltoid atrophy)",
      "Claw hand",
      "Ape hand",
      "Wrist drop"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Winging is serratus anterior (long thoracic).\nB) Correct: Denervation atrophy of the deltoid flattens the rounded contour of the shoulder.\nC) Wrong: Claw hand is Klumpke/ulnar.\nD) Wrong: Ape hand is median thenar.\nE) Wrong: Wrist drop is radial.\nKey concept: Axillary nerve lesion atrophies the deltoid → FLAT SHOULDER (lost rounded contour plus 15–90° abduction loss). Memory trick: Axillary injury flattens the shoulder.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Knife injury to the anterior of the ankle joint most likely injures:",
    "options": [
      "FDL",
      "FHL",
      "Tibialis posterior",
      "Extensor digitorum (longus)",
      "Abductor hallucis"
    ],
    "answer": 3,
    "explanation": "A) Wrong: FDL lies posterior (behind medial malleolus/sole).\nB) Wrong: FHL lies posterior/plantar (great-toe flexor).\nC) Wrong: Tibialis posterior lies deep posterior (behind medial malleolus).\nD) Correct: The other four structures lie posteriorly/plantarly; extensor digitorum longus crosses anteriorly.\nE) Wrong: Abductor hallucis sits on the medial plantar foot.\nKey concept: Anterior to the ankle joint runs EXTENSOR DIGITORUM LONGUS (with tibialis anterior, deep peroneal nerve, anterior tibial vessels, EHL) — the knife's victim. Memory trick: Front of ankle: extensors live there.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "The quadrangular space is bounded by all EXCEPT:",
    "options": [
      "Teres minor",
      "Teres major",
      "Long head of biceps",
      "Long head of triceps",
      "Surgical neck of humerus"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Teres minor IS the superior boundary.\nB) Wrong: Teres major IS the inferior boundary.\nC) Correct: Bounded by teres minor, teres major, long head of triceps, and surgical neck of humerus.\nD) Wrong: Long head of triceps IS the medial boundary.\nE) Wrong: Surgical neck of humerus IS the lateral boundary.\nKey concept: EXCEPT long head of BICEPS — the quadrangular space is bounded by teres minor/major, long head of TRICEPS and humeral surgical neck (axillary nerve + posterior circumflex humeral pass through). Memory trick: Quadrangular space: triceps (long head), never biceps.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "9-year-old hit over proximal fibular head; cannot dorsiflex or evert ankle. Nerve?",
    "options": [
      "Tibial",
      "Sciatic",
      "Common peroneal nerve",
      "Superficial peroneal",
      "Deep peroneal"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Tibial nerve loss kills plantarflexion/sole sensation (opposite foot).\nB) Wrong: Sciatic loss kills everything below knee (wider than this two-action loss).\nC) Correct: Loss of both dorsiflexion (deep branch) and eversion (superficial branch) indicates common peroneal injury.\nD) Wrong: Superficial peroneal alone loses only eversion.\nE) Wrong: Deep peroneal alone loses only dorsiflexion.\nKey concept: Lost dorsiflexion AND eversion after fibular-head blow = COMMON PERONEAL nerve injury (both its branches out). Memory trick: Both actions gone: common peroneal knocked out.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which structure in the femoral triangle is NOT inside the femoral sheath?",
    "options": [
      "Femoral nerve",
      "Femoral artery",
      "Femoral vein",
      "Lymphatics (femoral canal)",
      "None"
    ],
    "answer": 0,
    "explanation": "A) Correct: From lateral to medial: Nerve (outside sheath), then inside sheath: Artery, Vein, Empty space/Lymphatics.\nB) Wrong: Femoral artery IS inside the sheath (lateral compartment).\nC) Wrong: Femoral vein IS inside (middle compartment).\nD) Wrong: Lymphatics (femoral canal) ARE inside (medial compartment).\nE) Wrong: 'None' fails — the nerve is outside.\nKey concept: NOT inside the femoral sheath: the FEMORAL NERVE (lies lateral, under iliacus fascia; NAVY lateral→medial: nerve, artery, vein, lymphatics). Memory trick: Nerve outside; artery–vein–lymph inside the sheath.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Knee twisting injury with excessive anterior translation of tibia (anterior drawer test+). Structure injured?",
    "options": [
      "Medial meniscus",
      "Lateral meniscus",
      "Anterior cruciate ligament (ACL)",
      "PCL",
      "LCL"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Medial meniscus tears give joint-line pain/locking, not drawer translation.\nB) Wrong: Lateral meniscus similarly painful/mechanical.\nC) Correct: ACL attaches from anterior intercondylar area of tibia to medial surface of lateral femoral condyle.\nD) Wrong: PCL injury gives POSTERIOR drawer (tibia sags back).\nE) Wrong: LCL injury gives varus laxity (lateral opening).\nKey concept: Excessive ANTERIOR tibial translation (anterior drawer positive) = ANTERIOR CRUCIATE LIGAMENT injury. Memory trick: Anterior drawer pulls out a torn ACL.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Regarding biceps brachii, which is INCORRECT?",
    "options": [
      "Long head → supraglenoid tubercle",
      "Short head → coracoid process",
      "Inserts on radial tuberosity",
      "Flexes elbow",
      "Powerful supinator of the extended elbow"
    ],
    "answer": 4,
    "explanation": "A) Wrong: Long head supraglenoid origin is CORRECT.\nB) Wrong: Short head coracoid origin is CORRECT.\nC) Wrong: Radial tuberosity insertion is CORRECT.\nD) Wrong: Elbow flexion is CORRECT (its main co-action).\nE) Correct: Biceps brachii is the most powerful supinator of the flexed elbow, not the extended elbow.\nKey concept: INCORRECT: biceps is the powerful supinator of the FLEXED elbow (supination power collapses in extension, when supinator muscle dominates). Memory trick: Biceps supinates best with elbow bent.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Midshaft clavicle fracture (junction of medial 2/3 & lateral 1/3). Nerve most at risk?",
    "options": [
      "Axillary",
      "Radial",
      "Brachial plexus (upper trunk)",
      "Ulnar",
      "Median"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Axillary nerve is at the shoulder/quadrangular space (below the fracture but less directly subclavian).\nB) Wrong: Radial nerve is in the arm's spiral groove.\nC) Correct: The brachial plexus and subclavian vessels pass directly beneath the middle third of the clavicle.\nD) Wrong: Ulnar nerve is at the elbow/hand.\nE) Wrong: Median nerve runs the arm/forearm medially.\nKey concept: Mid-clavicle fracture endangers the BRACHIAL PLEXUS (upper trunk) and subclavian vessels passing directly beneath the clavicle's middle third. Memory trick: Clavicle breaks over the plexus (upper trunk at risk).",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Twisting lateral ankle sprain. Which ligament is NOT on the lateral side?",
    "options": [
      "Anterior talofibular",
      "Posterior talofibular",
      "Calcaneofibular",
      "Deltoid ligament",
      "Anterior inferior tibiofibular"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Anterior talofibular IS lateral (commonest sprained).\nB) Wrong: Posterior talofibular IS lateral.\nC) Wrong: Calcaneofibular IS lateral.\nD) Correct: The deltoid (medial collateral) ligament is on the medial side of the ankle.\nE) Wrong: Anterior inferior tibiofibular IS lateral syndesmotic (high ankle sprain).\nKey concept: NOT lateral: the DELTOID ligament is the ankle's MEDIAL collateral ligament (strong, rarely sprained). Memory trick: Deltoid guards the medial ankle.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Newborn with \"waiter's tip position\" (Erb-Duchenne palsy). Nerve roots affected?",
    "options": [
      "C5–C6",
      "C7–C8",
      "T1",
      "C8–T1",
      "C7–C8"
    ],
    "answer": 0,
    "explanation": "A) Correct: Upper trunk traction injury (C5–C6) causes adducted, medially rotated, extended arm with pronated forearm.\nB) Wrong: C7–C8 is neither classic palsy (mid/lower border).\nC) Wrong: T1 alone lacks C8 (and isolated root isn't the birth trunk injury).\nD) Wrong: C8–T1 is KLUMPKE (claw hand).\nE) Wrong: C7–C8 duplicates the B-type wrong span.\nKey concept: Waiter's tip (Erb-Duchenne) = upper trunk roots C5–C6 (shoulder abductors/lateral rotators + elbow flexors out). Memory trick: Erb's tip waits on C5–C6.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "40-year-old typist with nocturnal hand numbness and weak thumb opposition (carpal tunnel). Nerve?",
    "options": [
      "Median nerve",
      "Ulnar nerve",
      "Radial nerve",
      "Musculocutaneous",
      "Superficial branch of median"
    ],
    "answer": 0,
    "explanation": "A) Correct: Compression of the median nerve within the carpal tunnel impairs thenar muscles and palmar lateral 3½ digits.\nB) Wrong: Ulnar compression (Guyon/elbow) claws 4th–5th fingers, spares thumb opposition.\nC) Wrong: Radial lesions drop the wrist (no nocturnal palm numbness).\nD) Wrong: Musculocutaneous ends as forearm sensory nerve (lateral cutaneous).\nE) Wrong: 'Superficial branch of median' is palmar cutaneous — it passes OUTSIDE the tunnel and is typically spared/even symptomatic differently.\nKey concept: Typist's nocturnal numbness + weak thumb opposition = MEDIAN nerve compressed in the carpal tunnel. Memory trick: Carpal tunnel squeezes the median nerve.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which structure forms the roof of the carpal tunnel?",
    "options": [
      "Flexor tendons",
      "Palmar aponeurosis",
      "Extensor retinaculum",
      "Transverse carpal ligament (flexor retinaculum)",
      "Carpal bones"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Flexor tendons are the tunnel's CONTENTS, not its roof.\nB) Wrong: Palmar aponeurosis is superficial palmar fascia (roof of palm, not the tunnel).\nC) Wrong: Extensor retinaculum is on the DORSAL wrist.\nD) Correct: Carpal bones form the floor/walls; the flexor retinaculum (transverse carpal ligament) forms the roof.\nE) Wrong: Carpal bones form the tunnel's FLOOR/walls (the groove).\nKey concept: Carpal tunnel roof = TRANSVERSE CARPAL LIGAMENT (flexor retinaculum) bridging the carpal groove. Memory trick: Retinaculum roofs the tunnel; carpals floor it.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which bone cell is found in Howship's lacunae?",
    "options": [
      "Osteoclasts",
      "Chondroblasts",
      "Osteoprogenitor cells",
      "Osteoblasts",
      "Osteocytes"
    ],
    "answer": 0,
    "explanation": "A) Correct: Multinucleated bone-resorbing osteoclasts sit in shallow resorption pits called Howship's lacunae.\nB) Wrong: Chondroblasts build cartilage.\nC) Wrong: Osteoprogenitor cells are stem precursors on bone surfaces.\nD) Wrong: Osteoblasts FORM bone (surface, basophilic).\nE) Wrong: Osteocytes are mature entombed cells in lacunae of matrix.\nKey concept: Howship's lacunae house OSTEOCLASTS (multinucleated resorbers; ruffled border, acid + cathepsin K). Memory trick: Osteoclasts sit in Howship's pits.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Hyaline cartilage can be identified histologically by the presence of:",
    "options": [
      "Homogeneous (glassy) basophilic matrix",
      "Elastic fibers",
      "Chondrocytes in rows",
      "Reticular fibers",
      "Thick collagen bundles"
    ],
    "answer": 0,
    "explanation": "A) Correct: Fine Type II collagen fibrils share the refractive index of the ground substance, giving hyaline cartilage a smooth glassy look.\nB) Wrong: Elastic fibres define ELASTIC cartilage (ear).\nC) Wrong: Chondrocytes in rows (isogenous columns) define FIBROcartilage.\nD) Wrong: Reticular fibres define lymphoid stroma.\nE) Wrong: Thick collagen bundles define fibrocartilage/dense CT (hyaline's type II is invisible-fine).\nKey concept: Hyaline cartilage shows a HOMOGENEOUS GLASSY BASOPHILIC matrix (type II fibrils share ground-substance refractive index). Memory trick: Hyaline looks like frosted glass.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which best describes compact (cortical) bone?",
    "options": [
      "Cancellous bone",
      "Lines marrow cavity",
      "Only thoracic skeleton",
      "Characterized by the presence of Haversian systems (osteons)",
      "Forms cranial bones only"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Cancellous (spongy/trabecular) bone is the porous counterpart.\nB) Wrong: 'Lines marrow cavity' describes endosteum/spongy bone surfaces.\nC) Wrong: Compact bone dominates LONG-bone shafts everywhere, not only thorax.\nD) Correct: Mature compact bone is organized into concentric lamellae around central Haversian canals (osteons).\nE) Wrong: Cranial bones have compact tables but also diploë (not 'only').\nKey concept: Compact (cortical) bone is built of HAVERSIAN SYSTEMS (osteons: concentric lamellae around central canals). Memory trick: Compact bone = osteons (Haversian systems).",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Tissue located within the peripheral annulus fibrosus of an intervertebral disc:",
    "options": [
      "Dense irregular CT",
      "Dense regular CT",
      "Elastic cartilage",
      "Fibrocartilage",
      "Hyaline cartilage"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Dense irregular CT forms capsules/dermis.\nB) Wrong: Dense regular CT forms tendons/ligaments.\nC) Wrong: Elastic cartilage forms ear/epiglottis.\nD) Correct: Concentric lamellae of fibrocartilage resist compression and tension around the nucleus pulposus.\nE) Wrong: Hyaline cartilage forms the nucleus pulposus counterpart in development and tracheal rings, not the annulus.\nKey concept: Annulus fibrosus is FIBROCARTILAGE (concentric lamellae bracing the nucleus pulposus). Memory trick: The disc's ring is fibrocartilage.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Primary tissue composition of the soft callus during fracture healing:",
    "options": [
      "Cartilage and dense/fibrous connective tissue",
      "Mature bone spicules",
      "Loose CT only",
      "Macrophages & plasma cells",
      "Necrotic debris"
    ],
    "answer": 0,
    "explanation": "A) Correct: The soft (fibrocartilaginous) callus bridges the fracture gap before endochondral ossification converts it into a bony callus.\nB) Wrong: Mature bone spicules come LATER (hard/bony callus).\nC) Wrong: Loose CT alone lacks the cartilage stabiliser of soft callus.\nD) Wrong: Macrophages/plasma cells belong to the inflammatory phase (earlier, not callus matrix).\nE) Wrong: Necrotic debris is cleared in inflammation, not callus substance.\nKey concept: Soft callus is CARTILAGE + dense/fibrous connective tissue (fibrocartilaginous bridge, later ossified). Memory trick: Soft callus: cartilage and fibrous tissue first.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Important H&E feature distinguishing cardiac muscle from skeletal muscle:",
    "options": [
      "Rich capillary network",
      "Multiple cells / branching fibers with intercalated discs & single central nucleus (keyed vs. multinucleated syncytium)",
      "Cross-striations",
      "Sarcomeres",
      "Actin thin filaments"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Both muscles have rich capillary networks (not distinguishing).\nB) Correct: Both have cross-striations, sarcomeres, and actin. Cardiac fibers are composed of multiple branching cells joined by intercalated discs (option B).\nC) Wrong: Cross-striations occur in BOTH (cardiac is striated too).\nD) Wrong: Sarcomeres occur in both.\nE) Wrong: Actin thin filaments occur in both.\nKey concept: Cardiac vs skeletal on H&E: cardiac is made of BRANCHING CELLS with single central nuclei joined by intercalated discs (skeletal = multinucleated syncytial fibres, peripheral nuclei). Memory trick: Cardiac branches with central nuclei and discs.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Smooth muscle can be identified by the presence of:",
    "options": [
      "Dense bodies",
      "Diads",
      "Striations",
      "Multinucleated cells",
      "Limited regeneration"
    ],
    "answer": 0,
    "explanation": "A) Correct: Dense bodies act as functional analogues of Z-discs anchoring actin thin filaments in smooth muscle.\nB) Wrong: Diads (T-tubule + SR) are CARDIAC structures (skeletal has triads).\nC) Wrong: Striations mark skeletal/cardiac, never smooth.\nD) Wrong: Multinucleated cells are skeletal fibres.\nE) Wrong: 'Limited regeneration' is not an identifying smooth-muscle structure (smooth regenerates well).\nKey concept: Smooth muscle is identified by DENSE BODIES (actin anchors replacing Z-discs; with dense plaques and caveolae). Memory trick: Dense bodies dot smooth muscle.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Primary tissue composition of soft callus (repeated question from Q97):",
    "options": [
      "Cartilage and dense connective tissue",
      "Immature/mature bone spicules",
      "Loose CT & fibroblasts",
      "Macrophages/plasma cells",
      "Necrotic debris"
    ],
    "answer": 0,
    "explanation": "A) Correct: Same as Q97 — fibrocartilaginous soft callus stabilizes the fracture prior to mineralization.\nB) Wrong: Bone spicules belong to the later hard callus.\nC) Wrong: Loose CT/fibroblasts alone miss the cartilage component.\nD) Wrong: Macrophages/plasma cells are inflammatory-phase cells.\nE) Wrong: Necrotic debris is removed, not structural.\nKey concept: Soft callus (as Q97): CARTILAGE and DENSE CONNECTIVE TISSUE bridge the fracture before ossification. Memory trick: Soft callus = fibrocartilage bridge.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "By the beginning of week 4, ventromedial wall cells of somites lose epithelial characteristics to form:",
    "options": [
      "Ectoderm",
      "Mesoderm",
      "Sclerotome",
      "Myotome",
      "Dermatome"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Ectoderm makes epidermis/nervous system, not somite walls.\nB) Wrong: 'Mesoderm' is the somites' own parent layer (the question asks the sub-population formed).\nC) Correct: Ventromedial somite cells undergo EMT to form sclerotome (vertebrae and ribs).\nD) Wrong: Myotome (dorsolateral) makes skeletal muscle.\nE) Wrong: Dermatome (dorsal) makes dorsal dermis.\nKey concept: Ventromedial somite cells become the SCLEROTOME (migrate around neural tube/notochord → vertebrae and ribs). Memory trick: Sclerotome builds vertebrae (ventromedial somite).",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "The costal cartilages develop from:",
    "options": [
      "Parietal lateral plate",
      "Intermediate mesoderm",
      "Visceral lateral plate",
      "Migrated sclerotome cells into parietal layer",
      "Ventromedial somites only"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Parietal lateral plate receives the cells but the cartilage itself derives from migrants (keyed D).\nB) Wrong: Intermediate mesoderm forms urogenital system.\nC) Wrong: Visceral lateral plate forms gut wall/heart.\nD) Correct: Ribs and costal cartilages derive from sclerotome cells that migrate into the adjacent parietal layer of lateral plate mesoderm.\nE) Wrong: 'Ventromedial somites only' names the parent wall without the migration into parietal layer that forms costal cartilages.\nKey concept: Costal cartilages develop from SCLEROTOME CELLS MIGRATED into the parietal layer of lateral plate mesoderm (ribs' cartilaginous ends). Memory trick: Sclerotome migrants build the rib cartilages.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Dermis of skin in the lateral body wall and limbs forms from:",
    "options": [
      "Dermatome of somites",
      "Lateral plate mesoderm",
      "Intermediate mesoderm",
      "Visceral lateral plate",
      "Parietal layer of lateral plate mesoderm"
    ],
    "answer": 4,
    "explanation": "A) Wrong: Dermatome of somites makes DORSAL (back) dermis only.\nB) Wrong: 'Lateral plate mesoderm' generically misses the specific parietal layer.\nC) Wrong: Intermediate mesoderm makes urogenital structures.\nD) Wrong: Visceral layer makes gut/heart walls, not body-wall dermis.\nE) Correct: Dorsal dermis comes from dermatomes; lateral/ventral body wall and limb dermis come from the parietal layer of lateral plate mesoderm.\nKey concept: Lateral body wall and limb dermis forms from the PARIETAL LAYER of lateral plate mesoderm. Memory trick: Parietal layer skins the body wall and limbs.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Lateral and cephalocaudal embryonic folding results in:",
    "options": [
      "Neural tube formation",
      "Somite formation",
      "Formation of the gut tube",
      "Oropharyngeal/cloacal membrane",
      "Primary yolk sac"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Neural tube forms by neurulation (primary, dorsal), not folding result asked.\nB) Wrong: Somites form by segmentation of paraxial mesoderm.\nC) Correct: Folding incorporates the dorsal portion of the yolk sac into the embryo, forming the primitive gut tube.\nD) Wrong: Oropharyngeal/cloacal membranes are germ-layer fusions (pre-folding).\nE) Wrong: Primary yolk sac forms in week 2 (before folding).\nKey concept: Lateral + cephalocaudal folding incorporates yolk-sac roof into the GUT TUBE (foregut/midgut/hindgut). Memory trick: Folding seals the gut tube.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "28-year-old woman with ptosis, diplopia, and fatigable muscle weakness improving with rest. Abnormality?",
    "options": [
      "Dystrophin mutation",
      "Autoantibodies against ACh receptors (myasthenia gravis)",
      "Motor neuron demyelination",
      "Defective SR Ca2+ release",
      "Autoantibodies against Ca2+ receptors"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Dystrophin mutation gives Duchenne muscular dystrophy (childhood proximal weakness, Gower).\nB) Correct: Myasthenia gravis is an autoimmune destruction/blockade of postsynaptic nicotinic ACh receptors at the NMJ.\nC) Wrong: Motor neuron demyelination is not an NMJ fatigability mechanism (ALS degenerates neurons).\nD) Wrong: Defective SR Ca2+ release gives malignant hyperthermia/myopathies.\nE) Wrong: 'Anti-Ca2+ receptor' antibodies would mimic Lambert-Eaton (presynaptic VGCC) — improves with activity, opposite.\nKey concept: Fatigable weakness easing with rest = AUTOANTIBODIES AGAINST ACh RECEPTORS (myasthenia gravis). Memory trick: Myasthenia: antibodies block ACh receptors.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which feature is UNIQUE to smooth muscle contraction (vs. skeletal)?",
    "options": [
      "Depolarization via Na+ influx",
      "Role of troponin",
      "Calcium binding to calmodulin",
      "ATP requirement",
      "All of the above"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Skeletal APs also use Na+ influx (not unique).\nB) Wrong: Troponin is the SKELETAL/cardiac system (absent in smooth).\nC) Correct: Smooth muscle lacks troponin; Ca2+ binds calmodulin to activate MLCK.\nD) Wrong: ATP is required by every muscle type.\nE) Wrong: 'All of the above' fails on A, B and D.\nKey concept: Unique to smooth muscle: Ca2+ binds CALMODULIN (activating MLCK) — no troponin. Memory trick: Smooth muscle: calcium–calmodulin, no troponin.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "During skeletal muscle contraction, immediate result of ATP binding to myosin head:",
    "options": [
      "Myosin attaches to actin",
      "Myosin head detaches from actin",
      "Power stroke",
      "Ca2+ released from SR",
      "None"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Attachment happens after ATP HYDROLYSIS cocks the head.\nB) Correct: ATP binding breaks the actomyosin cross-bridge (absence of ATP causes rigor mortis).\nC) Wrong: Power stroke follows attachment + Pi release (ADP release completes it).\nD) Wrong: Ca2+ release is triggered upstream by the AP/T-tubule signal.\nE) Wrong: 'None' fails — detachment is immediate.\nKey concept: ATP BINDING to myosin immediately DETACHES the head from actin (no ATP = rigor mortis). Memory trick: ATP lets go (its absence stiffens rigor).",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "First few seconds of a 100 m sprint rely on which immediate ATP source?",
    "options": [
      "Aerobic metabolism",
      "Anaerobic metabolism",
      "Glycolysis",
      "Fatty acid oxidation",
      "Phosphocreatine breakdown"
    ],
    "answer": 4,
    "explanation": "A) Wrong: Aerobic metabolism needs minutes to ramp (endurance).\nB) Wrong: 'Anaerobic metabolism' generically includes glycolysis (slower than phosphagen).\nC) Wrong: Glycolysis powers the next ~30–90 seconds.\nD) Wrong: Fatty acid oxidation is the slowest (marathon fuel).\nE) Correct: The phosphagen (creatine phosphate) system rapidly regenerates ATP for the first 5–10 seconds of maximal effort.\nKey concept: The first seconds of a sprint burn PHOSPHOCREATINE (phosphagen system recharging ATP instantly). Memory trick: First 5–10 seconds: phosphocreatine pays.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which best explains the ionic basis of the resting membrane potential (−70 mV)?",
    "options": [
      "High ECF K+",
      "Greater Na+ permeability",
      "Greater permeability of the membrane to K+ and the Na+/K+-ATPase pump",
      "Cl− influx"
    ],
    "answer": 2,
    "explanation": "A) Wrong: ECF K+ is LOW (4 mM); it is intracellular K+ that is high.\nB) Wrong: Na+ permeability at rest is LOW (else potential → +60).\nC) Correct: Resting K+ leak channels drive K+ efflux, while the Na+/K+ pump maintains ion gradients.\nD) Wrong: Cl− influx/distribution is passive and minor versus K+ leak.\nKey concept: Resting −70 mV rests on high membrane permeability to K+ (leak efflux toward EK) with the Na+/K+ ATPase maintaining gradients. Memory trick: Resting voltage is potassium leaking out.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Neostigmine improves muscle strength in myasthenia gravis by:",
    "options": [
      "Stimulating ACh receptors",
      "Inhibiting ACh reuptake",
      "Inhibiting acetylcholinesterase at the neuromuscular junction",
      "Increasing presynaptic Ca2+ influx"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Direct receptor stimulation describes agonists like carbachol (not neostigmine).\nB) Wrong: There is no ACh 'reuptake' transporter to inhibit (choline is recycled).\nC) Correct: Blocking AChE prolongs ACh residence time in the synaptic cleft, overcoming reduced receptor density.\nD) Wrong: Presynaptic Ca2+ influx is LEMS treatment territory (3,4-DAP), not neostigmine.\nKey concept: Neostigmine INHIBITS ACETYLCHOLINESTERASE at the NMJ — ACh lingers, compensating for lost receptors in myasthenia. Memory trick: Neostigmine shields ACh from its enzyme.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Correct sequential order of events at the neuromuscular junction:",
    "options": [
      "Motor neuron AP → ACh release → Na+ entry",
      "Ca2+ entry → Na+ entry → AP",
      "Na+ entry → ACh release → AP",
      "Motor neuron AP → Na+ entry → EPP",
      "Ca2+ entry into motor nerve terminal → acetylcholine release → Na+ entry at the endplate"
    ],
    "answer": 4,
    "explanation": "A) Wrong: Omits the obligatory presynaptic Ca2+ step between AP and release (the sequence the sheet tests).\nB) Wrong: Na+ entry at the endplate follows ACh, not precedes Ca2+ entry.\nC) Wrong: Na+ entry cannot precede ACh release (it is caused by it).\nD) Wrong: Interposes Na+ entry between AP and EPP, skipping vesicle release.\nE) Correct: Both A and E are valid sequences; E specifically highlights the essential presynaptic Ca2+ influx step before exocytosis.\nKey concept: Correct sequence (E): Ca2+ entry into the motor terminal → ACh release → Na+ entry at the endplate (EPP → muscle AP) — the sheet notes A is also broadly valid but E isolates the essential Ca2+ step. Memory trick: Calcium first, then ACh, then endplate sodium.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Ion movement primarily responsible for the plateau phase (Phase 2) of the cardiac action potential:",
    "options": [
      "Influx of Na+",
      "Efflux of K+",
      "Influx of calcium through L-type calcium channels",
      "Closure of Cl− channels"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Na+ influx is Phase 0 (upstroke), before the plateau.\nB) Wrong: K+ efflux dominates phases 1/3 (plateau K+ efflux is balanced, not primary).\nC) Correct: Slow inward Ca2+ current via L-type channels balances outward K+ current, creating the prolonged plateau.\nD) Wrong: Chloride currents are minor/modulatory in ventricular myocytes.\nKey concept: Phase 2 plateau = Ca2+ INFLUX through L-type channels (balanced by K+ efflux; prolonged refractory period protects the pump). Memory trick: Plateau is calcium flowing in.",
    "difficulty": "Medium",
    "subject": "Block B"
  },
  {
    "stem": "Which event directly triggers contraction in skeletal muscle fibers?",
    "options": [
      "Ca2+ binds calmodulin",
      "Calcium binds to troponin-C",
      "ATP binds actin",
      "Myosin light chain phosphorylation"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Ca2+–calmodulin triggers SMOOTH muscle (and cardiac MLCK regulation), not skeletal cross-bridges.\nB) Correct: Ca2+ binding to troponin-C shifts tropomyosin, exposing myosin-binding sites on actin.\nC) Wrong: ATP binds MYOSIN (not actin) to detach heads.\nD) Wrong: Myosin light-chain phosphorylation initiates SMOOTH muscle contraction.\nKey concept: Skeletal contraction is directly triggered when Ca2+ binds TROPONIN-C (tropomyosin shifts, actin sites exposed). Memory trick: Troponin-C catches calcium, contraction starts.",
    "difficulty": "Medium",
    "subject": "Block B"
  }
];
