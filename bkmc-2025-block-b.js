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
    "explanation": "Osteomyelitis specifically refers to inflammation of both bone and the bone marrow cavity, usually due to pyogenic infection.",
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
    "explanation": "Although Staphylococcus aureus (Gram-positive) is most common, Gram-negative bacilli (e.g., E. coli, Pseudomonas, Salmonella) also cause pyogenic osteomyelitis.",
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
    "explanation": "Aspirin irreversibly acetylates and inhibits both COX-1 and COX-2 enzymes, blocking prostaglandin and thromboxane A2 synthesis.",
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
    "explanation": "Strong abdominal and paraspinal core muscles stabilize the lumbar spine and reduce mechanical strain.",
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
    "explanation": "Empathy is the ability to understand and share a patient's perspective while maintaining professional emotional balance. BKMC Mardan — Block-II Paper-B (MSK 2025) Solved MCQs • medpro Page 1 of 20",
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
    "explanation": "Chronic excessive vitamin A / retinoid therapy causes nausea, bone pain, alopecia, and hepatosplenomegaly.",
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
    "explanation": "Failing kidneys lose 1α-hydroxylase activity and cannot convert 25-OH-D into active 1,25-(OH)2-D (calcitriol).",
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
    "explanation": "Menadione (Vitamin K3) is the synthetic, water-soluble provitamin K form.",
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
    "explanation": "Newborns lack gut flora to synthesize Vitamin K2 and have low stores/breast milk levels, causing hemorrhagic disease of the newborn.",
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
    "explanation": "β-Carotene (provitamin A carotenoid) is a lipid-soluble antioxidant that quenches free radicals and singlet oxygen. BKMC Mardan — Block-II Paper-B (MSK 2025) Solved MCQs • medpro Page 2 of 20",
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
    "explanation": "Arginine and histidine are synthesized at rates insufficient for rapid growth demands and become essential in childhood/pregnancy.",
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
    "explanation": "For simple amino acids, pI = (pKa1 + pKa2) / 2, where net charge is zero.",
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
    "explanation": "Because amino acids are amphoteric (α-amino, α-carboxyl, and ionizable R-groups such as histidine), they act as effective physiological buffers.",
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
    "explanation": "Selenocysteine is directly encoded by UGA (the 21st proteinogenic amino acid). Pyrrolysine is the 22nd; on exams with this key, option B is intended as the numbered proteinogenic amino acid.",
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
    "explanation": "Vitamin C-dependent hydroxylation of proline enables interchain hydrogen bonding that stabilizes the collagen triple helix. BKMC Mardan — Block-II Paper-B (MSK 2025) Solved MCQs • medpro Page 3 of 20",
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
    "explanation": "Intramolecular H-bonds run parallel to the helical axis between the C=O of residue n and the N–H of residue n+4.",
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
    "explanation": "PrPC (rich in α-helices) misfolds into infectious, protease-resistant PrPSc (rich in β-sheets).",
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
    "explanation": "Molecular chaperones (e.g., heat-shock proteins) prevent aggregation and guide correct protein folding.",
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
    "explanation": "Serum IgM is a pentamer made in the primary response and cannot cross the placenta; like all immunoglobulins, its hypervariable CDRs bind antigen.",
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
    "explanation": "Ceruloplasmin carries over 90% of circulating plasma copper.",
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
    "explanation": "Defective ATP7A impairs intestinal copper absorption, causing severe deficiency of plasma copper and ceruloplasmin. BKMC Mardan — Block-II Paper-B (MSK 2025) Solved MCQs • medpro Page 4 of 20",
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
    "explanation": "The axillary nerve wraps around the surgical neck of the humerus, supplying deltoid (abduction 15°–90°) and the regimental badge area.",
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
    "explanation": "The ulnar nerve passes directly posterior to the medial epicondyle; injury produces ulnar claw hand (4th & 5th digits).",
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
    "explanation": "ACL prevents anterior displacement of the tibia on the femur (equivalent to posterior displacement of the femur on the tibia).",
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
    "explanation": "Brachioradialis flexes the forearm effectively, especially in the mid-pronated position.",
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
    "explanation": "After passing between the two heads of pronator teres, the median nerve descends in the plane between FDS and FDP. BKMC Mardan — Block-II Paper-B (MSK 2025) Solved MCQs • medpro Page 5 of 20",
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
    "explanation": "The ulnar artery is the main contributor to the superficial palmar arch.",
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
    "explanation": "Femoral nerve = posterior divisions of L2–L4; obturator nerve = anterior divisions of L2–L4.",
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
    "explanation": "The PIN (deep branch of radial nerve) supplies the posterior extensor compartment of the forearm, including extensor digitorum.",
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
    "explanation": "Rotator cuff muscles are SITS: Supraspinatus, Infraspinatus, Teres minor, Subscapularis.",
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
    "explanation": "The anterior compartment contains the anterior tibial artery and deep fibular (peroneal) nerve.",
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
    "explanation": "Iliopsoas is the primary/strongest flexor of the hip; among intact printed options, rectus femoris is the next hip flexor. BKMC Mardan — Block-II Paper-B (MSK 2025) Solved MCQs • medpro Page 6 of 20",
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
    "explanation": "The cephalic vein courses directly in the deltopectoral groove alongside the deltoid branch of the thoracoacromial artery.",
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
    "explanation": "The femoral nerve supplies the anterior thigh compartment, principally the quadriceps femoris.",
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
    "explanation": "The anterior tibial artery continues as dorsalis pedis supplying the dorsum of the foot; posterior tibial supplies the plantar aspect.",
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
    "explanation": "The ischiocondylar (hamstring) part of adductor magnus inserts on the adductor tubercle.",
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
    "explanation": "Dorsal scapular nerve (C5) supplies rhomboid major, rhomboid minor, and levator scapulae.",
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
    "explanation": "The tendon of the long head of biceps brachii runs through the intertubercular groove. BKMC Mardan — Block-II Paper-B (MSK 2025) Solved MCQs • medpro Page 7 of 20",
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
    "explanation": "The sciatic nerve usually bifurcates near the apex of the popliteal fossa into tibial and common fibular nerves.",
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
    "explanation": "Musculocutaneous nerve (C5–C7) pierces coracobrachialis and supplies the anterior arm compartment (BBC).",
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
    "explanation": "MCL (tibial collateral ligament) resists valgus stress and stabilizes the medial knee.",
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
    "explanation": "Lower trunk brachial plexus injury (C8–T1) causes claw hand and sometimes Horner syndrome.",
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
    "explanation": "1st part: superior thoracic; 2nd part: thoracoacromial & lateral thoracic; 3rd part: subscapular, anterior & posterior circumflex humeral.",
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
    "explanation": "It arises from the 2nd part of the axillary artery deep to pectoralis minor. BKMC Mardan — Block-II Paper-B (MSK 2025) Solved MCQs • medpro Page 8 of 20",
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
    "explanation": "The artery of the head of the femur (within ligamentum teres) arises from the posterior division of the obturator artery.",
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
    "explanation": "Retinacular branches of the medial circumflex femoral artery provide the main blood supply to the adult femoral head.",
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
    "explanation": "The common peroneal nerve winds around the fibular neck, causing foot drop and loss of eversion when injured.",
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
    "explanation": "Popliteus laterally rotates the femur on a fixed tibia (or medially rotates the tibia) to unlock the extended knee.",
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
    "explanation": "Remember 5 roots, 3 trunks, 6 divisions (3 anterior, 3 posterior), 3 cords, 5 terminal branches. BKMC Mardan — Block-II Paper-B (MSK 2025) Solved MCQs • medpro Page 9 of 20",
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
    "explanation": "The clavipectoral fascia encloses subclavius and pectoralis minor and is pierced by the cephalic vein, thoracoacromial artery, lymphatics, and lateral pectoral nerve.",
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
    "explanation": "The pelvis drops on the unsupported (left) side due to abductor weakness on the stance (right) side supplied by the right superior gluteal nerve.",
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
    "explanation": "Both travel together in the radial (spiral) groove of the posterior humerus.",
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
    "explanation": "Wrist/MCP extension is purely radial-nerve mediated; loss results in wrist drop.",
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
    "explanation": "Intracapsular femoral neck fractures tear the retinacular branches of the medial circumflex femoral artery.",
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
    "explanation": "Common fibular supplies both anterior (dorsiflexors) and lateral (evertors) compartments. BKMC Mardan — Block-II Paper-B (MSK 2025) Solved MCQs • medpro Page 10 of 20",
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
    "explanation": "The ulnar artery predominantly forms the superficial palmar arch (radial dominates the deep palmar arch).",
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
    "explanation": "Lower trunk (C8–T1) Klumpke palsy paralyzes intrinsic hand muscles, producing claw hand.",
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
    "explanation": "Loss of serratus anterior allows the medial border of the scapula to protrude posteriorly.",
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
    "explanation": "Repeated kneeling inflames the prepatellar bursa (clergyman's knee affects the infrapatellar bursa).",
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
    "explanation": "The strongest hip ligament, the iliofemoral ligament prevents excessive extension and posterior tilt.",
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
    "explanation": "Suprascapular and nerve to subclavius are the two branches arising from the upper trunk. BKMC Mardan — Block-II Paper-B (MSK 2025) Solved MCQs • medpro Page 11 of 20",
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
    "explanation": "Long thoracic nerve arises directly from the anterior rami of C5, C6, and C7 (\"C5, 6, 7 keeps the wings from heaven\").",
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
    "explanation": "Femoral nerve supplies quadriceps femoris (knee extension needed for climbing stairs).",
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
    "explanation": "Lumbosacral trunk (L4–L5) joins anterior rami of S1–S4 to form the sacral plexus.",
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
    "explanation": "Teres major forms part of the posterior wall of the axilla (along with subscapularis and latissimus dorsi).",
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
    "explanation": "Motor innervation to trapezius and sternocleidomastoid is via the spinal accessory nerve (CN XI).",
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
    "explanation": "The sciatic nerve normally exits the pelvis through the greater sciatic foramen below piriformis. BKMC Mardan — Block-II Paper-B (MSK 2025) Solved MCQs • medpro Page 12 of 20",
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
    "explanation": "Teres major is not part of SITS.",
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
    "explanation": "Supraspinatus initiates 0°–15°; deltoid (axillary nerve) abducts from 15°–90°.",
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
    "explanation": "The great saphenous vein has a constant anatomical position just anterior to the medial malleolus.",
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
    "explanation": "Loss of thenar muscles (opponens pollicis, abductor pollicis brevis) causes flattening of the thenar eminence and inability to oppose the thumb.",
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
    "explanation": "\"A lady between two majors\" — all three adduct and medially rotate the humerus.",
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
    "explanation": "Permits dorsiflexion and plantar flexion in one plane (uniaxial hinge). BKMC Mardan — Block-II Paper-B (MSK 2025) Solved MCQs • medpro Page 13 of 20",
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
    "explanation": "Guyon's canal (pisohamate tunnel) transmits the ulnar nerve and artery into the hand.",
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
    "explanation": "Latissimus dorsi extends, adducts, and medially rotates the arm — the exact opposite of options A, B, and C.",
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
    "explanation": "Bounded by trapezius, latissimus dorsi, and medial border of scapula; floor is rhomboid major.",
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
    "explanation": "Intact plantar/dorsiflexion rules out sciatic; quadriceps weakness points to femoral nerve.",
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
    "explanation": "Pectineus is supplied by both the femoral nerve and (often) the obturator nerve.",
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
    "explanation": "Tibialis anterior passes anterior to the ankle joint beneath the extensor retinaculum. BKMC Mardan — Block-II Paper-B (MSK 2025) Solved MCQs • medpro Page 14 of 20",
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
    "explanation": "Note: exam options contain a print typo — the true insertion of the IT band is Gerdy's tubercle on the anterolateral tibial condyle.",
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
    "explanation": "Denervation atrophy of the deltoid flattens the rounded contour of the shoulder.",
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
    "explanation": "The other four structures lie posteriorly/plantarly; extensor digitorum longus crosses anteriorly.",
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
    "explanation": "Bounded by teres minor, teres major, long head of triceps, and surgical neck of humerus.",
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
    "explanation": "Loss of both dorsiflexion (deep branch) and eversion (superficial branch) indicates common peroneal injury.",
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
    "explanation": "From lateral to medial: Nerve (outside sheath), then inside sheath: Artery, Vein, Empty space/Lymphatics. BKMC Mardan — Block-II Paper-B (MSK 2025) Solved MCQs • medpro Page 15 of 20",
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
    "explanation": "ACL attaches from anterior intercondylar area of tibia to medial surface of lateral femoral condyle.",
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
    "explanation": "Biceps brachii is the most powerful supinator of the flexed elbow, not the extended elbow.",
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
    "explanation": "The brachial plexus and subclavian vessels pass directly beneath the middle third of the clavicle.",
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
    "explanation": "The deltoid (medial collateral) ligament is on the medial side of the ankle.",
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
    "explanation": "Upper trunk traction injury (C5–C6) causes adducted, medially rotated, extended arm with pronated forearm.",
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
    "explanation": "Compression of the median nerve within the carpal tunnel impairs thenar muscles and palmar lateral 3½ digits. BKMC Mardan — Block-II Paper-B (MSK 2025) Solved MCQs • medpro Page 16 of 20",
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
    "explanation": "Carpal bones form the floor/walls; the flexor retinaculum (transverse carpal ligament) forms the roof.",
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
    "explanation": "Multinucleated bone-resorbing osteoclasts sit in shallow resorption pits called Howship's lacunae.",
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
    "explanation": "Fine Type II collagen fibrils share the refractive index of the ground substance, giving hyaline cartilage a smooth glassy look.",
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
    "explanation": "Mature compact bone is organized into concentric lamellae around central Haversian canals (osteons).",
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
    "explanation": "Concentric lamellae of fibrocartilage resist compression and tension around the nucleus pulposus.",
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
    "explanation": "The soft (fibrocartilaginous) callus bridges the fracture gap before endochondral ossification converts it into a bony callus. BKMC Mardan — Block-II Paper-B (MSK 2025) Solved MCQs • medpro Page 17 of 20",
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
    "explanation": "Both have cross-striations, sarcomeres, and actin. Cardiac fibers are composed of multiple branching cells joined by intercalated discs (option B).",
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
    "explanation": "Dense bodies act as functional analogues of Z-discs anchoring actin thin filaments in smooth muscle.",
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
    "explanation": "Same as Q97 — fibrocartilaginous soft callus stabilizes the fracture prior to mineralization.",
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
    "explanation": "Ventromedial somite cells undergo EMT to form sclerotome (vertebrae and ribs).",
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
    "explanation": "Ribs and costal cartilages derive from sclerotome cells that migrate into the adjacent parietal layer of lateral plate mesoderm.",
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
    "explanation": "Dorsal dermis comes from dermatomes; lateral/ventral body wall and limb dermis come from the parietal layer of lateral plate mesoderm. BKMC Mardan — Block-II Paper-B (MSK 2025) Solved MCQs • medpro Page 18 of 20",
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
    "explanation": "Folding incorporates the dorsal portion of the yolk sac into the embryo, forming the primitive gut tube.",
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
    "explanation": "Myasthenia gravis is an autoimmune destruction/blockade of postsynaptic nicotinic ACh receptors at the NMJ.",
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
    "explanation": "Smooth muscle lacks troponin; Ca2+ binds calmodulin to activate MLCK.",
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
    "explanation": "ATP binding breaks the actomyosin cross-bridge (absence of ATP causes rigor mortis).",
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
    "explanation": "The phosphagen (creatine phosphate) system rapidly regenerates ATP for the first 5–10 seconds of maximal effort.",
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
    "explanation": "Resting K+ leak channels drive K+ efflux, while the Na+/K+ pump maintains ion gradients. BKMC Mardan — Block-II Paper-B (MSK 2025) Solved MCQs • medpro Page 19 of 20",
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
    "explanation": "Blocking AChE prolongs ACh residence time in the synaptic cleft, overcoming reduced receptor density.",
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
    "explanation": "Both A and E are valid sequences; E specifically highlights the essential presynaptic Ca2+ influx step before exocytosis.",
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
    "explanation": "Slow inward Ca2+ current via L-type channels balances outward K+ current, creating the prolonged plateau.",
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
    "explanation": "Ca2+ binding to troponin-C shifts tropomyosin, exposing myosin-binding sites on actin. BKMC Mardan — Block-II Paper-B (MSK 2025) Solved MCQs • medpro Page 20 of 20",
    "difficulty": "Medium",
    "subject": "Block B"
  }
];
