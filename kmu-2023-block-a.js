// KMU Block A, First Professional MBBS Annual Exam 2023: 120 solved MCQs.
// Explanations give option-by-option notes and a key concept, from the KMU Block A Complete Guide 2023.
const KMU_2023_A = [
  {
    "stem": "Which type of transport process is involved in the transport of glucose into skeletal muscle and adipose cells?",
    "options": [
      "Facilitated diffusion",
      "Osmosis",
      "Primary active transport",
      "Secondary active transport",
      "Simple diffusion"
    ],
    "answer": 0,
    "explanation": "A) Correct: Insulin-regulated GLUT4 carriers move glucose down its concentration gradient into muscle and fat without spending ATP.\nB) Wrong: Osmosis is the movement of water across a semipermeable membrane.\nC) Wrong: Primary active transport directly hydrolyzes ATP to pump solutes uphill.\nD) Wrong: Secondary active transport (SGLT) occurs in intestinal and renal tubular epithelium, not muscle/adipose.\nE) Wrong: Simple diffusion requires no carrier; glucose is too large and polar to cross the lipid bilayer freely.\nKey concept: Muscle and adipose cells take up glucose via GLUT4 facilitated diffusion, stimulated by insulin.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "At the autonomic ganglia, which receptors are present at synapses between preganglionic and postganglionic neurons of both sympathetic and parasympathetic systems?",
    "options": [
      "Alpha 1",
      "Alpha 2",
      "Beta 1",
      "Muscarinic",
      "Nicotinic"
    ],
    "answer": 4,
    "explanation": "A) Wrong: Alpha-1 receptors are adrenergic receptors on smooth muscle (vessels, iris radial muscle, sphincters).\nB) Wrong: Alpha-2 receptors are presynaptic adrenergic autoreceptors that inhibit norepinephrine release.\nC) Wrong: Beta-1 receptors are adrenergic receptors on the heart and renal JG cells.\nD) Wrong: Muscarinic receptors are cholinergic receptors on parasympathetic target organs (and sweat glands).\nE) Correct: Nicotinic (NN) cholinergic receptors mediate fast transmission in both sympathetic and parasympathetic ganglia.\nKey concept: Every preganglionic autonomic fiber releases ACh onto nicotinic (NN) receptors on the postganglionic neuron.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Which parameter is NOT included in the calculation of the Nernst Potential?",
    "options": [
      "Concentration inside",
      "Concentration outside",
      "Constant (−61)",
      "Log of concentration gradient",
      "Permeability"
    ],
    "answer": 4,
    "explanation": "A) Wrong: Intracellular ion concentration is inside the log ratio.\nB) Wrong: Extracellular ion concentration is inside the log ratio.\nC) Wrong: The constant (−61 mV at 37°C for monovalent ions) is the prefactor of the Nernst equation.\nD) Wrong: The logarithm of the concentration gradient is central to the Nernst formula.\nE) Correct: Permeability is used in the Goldman–Hodgkin–Katz equation for total membrane potential, not in a single ion’s Nernst potential.\nKey concept: Nernst = single ion (concentration ratio only); Goldman = multiple ions (concentrations + permeabilities).",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Which membrane transport mechanism helps maintain normal cell volume?",
    "options": [
      "Na-glucose co-transporter",
      "Na-Ca exchanger",
      "Movement of three Na+ outside and two K+ inside by Na+/K+-ATPase pump",
      "Aquaporin channels",
      "Voltage-gated Na+ and K+ channels"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Na+-glucose cotransport absorbs glucose in gut/kidney.\nB) Wrong: Na+-Ca2+ exchanger regulates intracellular calcium, not primary cell volume.\nC) Correct: Pumping 3 Na+ out and 2 K+ in removes net solute particles, preventing osmotic water entry and cell swelling.\nD) Wrong: Aquaporins allow passive water flow; they do not prevent swelling on their own.\nE) Wrong: Voltage-gated channels generate action potentials, not resting cell volume control.\nKey concept: The Na+-K+ pump exports 3 positive ions for every 2 imported, keeping intracellular osmolarity balanced.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Which is correct regarding the All-or-None Principle?",
    "options": [
      "A minimal (threshold) stimulus produces a maximal response",
      "Either all neurons or no neuron is stimulated",
      "Response increases with stimulus intensity",
      "Nerve trunk either responds maximally or not at all",
      "Minimal stimulus produces minimal response"
    ],
    "answer": 0,
    "explanation": "A) Correct: Once threshold is reached in a single nerve or muscle fiber, the action potential fires at full, fixed amplitude.\nB) Wrong: Applies to a single fiber, not “all neurons or no neuron.”\nC) Wrong: Stronger stimuli increase firing frequency, not action potential amplitude.\nD) Wrong: A whole nerve trunk contains many fibers with different thresholds, so it gives a graded compound response.\nE) Wrong: A subthreshold stimulus gives no action potential; a threshold stimulus gives a full one.\nKey concept: All-or-none applies to an individual excitable fiber’s action potential—never a whole nerve trunk.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "The voltage at which fast sodium channels open and remain activated until peak is:",
    "options": [
      "+35 mV",
      "+35 mV to −90 mV",
      "−90 mV to +35 mV",
      "−90 mV",
      "+90 mV"
    ],
    "answer": 2,
    "explanation": "A) Wrong: +35 mV is the peak where inactivation gates close.\nB) Wrong: +35 mV to −90 mV is the repolarization phase.\nC) Correct (intended Guyton phrasing): Voltage-gated Na+ activation gates open abruptly as voltage rises from −90 mV past threshold toward +35 mV.\nD) Wrong: At −90 mV (rest), activation gates are closed.\nE) Wrong: +90 mV exceeds the normal action potential peak.\nKey concept: Resting = −90 mV (Na+ closed) → depolarizes past threshold → rapid Na+ opening → peak +35 mV.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Potassium leak channels are more permeable to K+ than Na+ because:",
    "options": [
      "Hydrated K+ ion is smaller than hydrated Na+ ion",
      "K+ channels are negatively charged",
      "K+ ions are bigger than Na+ ions",
      "K+ ions are positively charged",
      "Size of K+ channels is greater"
    ],
    "answer": 0,
    "explanation": "A) Correct: Although unhydrated Na+ is smaller, it attracts a larger water shell; hydrated K+ is smaller and passes more easily.\nB) Wrong: Charge alone does not explain selectivity between two +1 cations.\nC) Wrong: Larger unhydrated size does not make K+ faster through a pore.\nD) Wrong: Both K+ and Na+ are monovalent cations (+1).\nE) Wrong: Selectivity filters fit the exact dehydrated/hydrated geometry of K+, not simply a wider hole.\nKey concept: High charge density on tiny Na+ traps a bigger water coat, making hydrated Na+ bulkier than hydrated K+.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Aisha woke up from sleep after a bad dream. Consistent sympathetic response finding:",
    "options": [
      "Decreased heart rate",
      "Decreased respiratory rate",
      "Increased gut motility",
      "Increased pupil size (mydriasis)",
      "Sphincter relaxation"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Sympathetic surge increases heart rate.\nB) Wrong: Sympathetic surge increases respiratory rate.\nC) Wrong: Sympathetic surge decreases gut motility.\nD) Correct: Acute fear activates sympathetic fight-or-flight, causing pupillary dilation (mydriasis).\nE) Wrong: Sympathetic stimulation contracts sphincters rather than relaxing them.\nKey concept: Nightmare = sympathetic surge = dilated pupils, fast heart, fast breathing, paused gut.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Smooth Endoplasmic Reticulum (SER) produces:",
    "options": [
      "Nucleic acid",
      "Carbohydrate",
      "Protein",
      "Lipids",
      "Lipoproteins"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Nucleic acids are synthesized in the nucleus and mitochondria.\nB) Wrong: Carbohydrates are mostly processed/modified in the Golgi (though SER handles glycogenolysis enzymes).\nC) Wrong: Proteins are synthesized on ribosomes and rough ER.\nD) Correct: Smooth ER synthesizes phospholipids, cholesterol, and steroid hormones.\nE) Wrong: Lipoprotein assembly combines lipids with apoproteins made on rough ER.\nKey concept: Rough ER = proteins; Smooth ER = lipids, steroids, and drug detoxification.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "The longer the fatty acid chain, the fluidity of the lipid bilayer:",
    "options": [
      "Increases",
      "Decreases",
      "No change in fluidity",
      "Fatty acid chain is static",
      "None of the above"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Shorter chains increase fluidity.\nB) Correct: Longer chains have more van der Waals interactions between tails, packing tightly and reducing fluidity.\nC) Wrong: Chain length directly alters membrane packing.\nD) Wrong: Fatty acid tails are dynamic and mobile.\nE) Wrong: Option b is accurate.\nKey concept: Longer + saturated = stiffer membrane; shorter + unsaturated = more fluid membrane.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Which stage of erythropoiesis has the maximum concentration of hemoglobin?",
    "options": [
      "Basophil erythroblast",
      "Erythrocytes (mature RBCs)",
      "Polychromatophil erythroblast",
      "Pro-erythroblast",
      "Reticulocyte"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Basophilic erythroblasts have abundant ribosomes (blue cytoplasm) and minimal hemoglobin.\nB) Correct: Mature erythrocytes accumulate hemoglobin up to ~34 g/dL (maximum concentration).\nC) Wrong: Polychromatophilic erythroblasts contain a mix of ribosomes and partial hemoglobin.\nD) Wrong: Proerythroblasts are the earliest precursor with negligible hemoglobin.\nE) Wrong: Reticulocytes still contain residual RNA and have not finished final compaction.\nKey concept: Hemoglobin steadily rises from proerythroblast to peak concentration in mature RBCs.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Hemoglobin is 17 g/dL and hematocrit is 50%. What is the MCHC?",
    "options": [
      "27% (g/dL)",
      "29% (g/dL)",
      "32% (g/dL)",
      "34% (g/dL)",
      "36% (g/dL)"
    ],
    "answer": 3,
    "explanation": "A) Wrong: 27 g/dL is low (hypochromic).\nB) Wrong: 29 g/dL is low.\nC) Wrong: 32 g/dL is the lower end of normal.\nD) Correct: MCHC = (Hb ÷ Hct) × 100 = (17 ÷ 50) × 100 = 34 g/dL (%).\nE) Wrong: 36 g/dL is slightly elevated (e.g., spherocytosis).\nKey concept: Normal MCHC is 32–36 g/dL; divide Hb by Hct (as a decimal).",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "During the vascular phase of hemostasis, which acts as a potent vasoconstrictor?",
    "options": [
      "Bradykinin",
      "Histamine",
      "Prostacyclin",
      "Thromboxane A2",
      "Thrombosthenin"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Bradykinin is a potent vasodilator.\nB) Wrong: Histamine dilates arterioles and increases capillary permeability.\nC) Wrong: Prostacyclin (PGI2) is a vasodilator that inhibits platelet aggregation.\nD) Correct: Thromboxane A2 (TXA2) released by platelets causes local vasoconstriction and platelet aggregation.\nE) Wrong: Thrombosthenin is a contractile protein inside platelets for clot retraction.\nKey concept: TXA2 = constrict & clump; PGI2 = dilate & disperse.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Deficiency of vitamin K leads to a decrease in which clotting factors?",
    "options": [
      "Factors I, VII, IX, XII",
      "Factors I, VII, X, XI",
      "Factors II, VII, IX, X",
      "Factors III, VIII, XI, XII",
      "Factors IV, VIII, XI, XII"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Factors I and XII are not vitamin K-dependent.\nB) Wrong: Factors I and XI are not vitamin K-dependent.\nC) Correct: Vitamin K is required for hepatic γ-carboxylation of Factors II, VII, IX, and X.\nD) Wrong: Factors III, VIII, XI, XII are not vitamin K-dependent.\nE) Wrong: Factor IV is calcium; VIII, XI, XII are not vitamin K-dependent. Memory trick: Vitamin K = 1972 (Factors 10, 9, 7, 2).",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Platelet aggregation is stimulated by all EXCEPT:",
    "options": [
      "ADP",
      "Prostacyclin (PGI2)",
      "Thrombin",
      "Thromboxane A2",
      "von Willebrand factor"
    ],
    "answer": 1,
    "explanation": "A) Wrong: ADP strongly promotes platelet aggregation.\nB) Correct: Endothelial prostacyclin (PGI2) raises platelet cAMP and inhibits aggregation.\nC) Wrong: Thrombin is a potent platelet activator.\nD) Wrong: Thromboxane A2 promotes aggregation.\nE) Wrong: vWF mediates platelet adhesion and bridging.\nKey concept: Healthy endothelium secretes PGI2 and NO to keep platelets from sticking needlessly.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "All help prevent clot formation during normal circulation EXCEPT:",
    "options": [
      "Antithrombin III (printed II)",
      "Heparin",
      "Platelet phospholipids",
      "TFPI",
      "Thrombomodulin"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Antithrombin III (OCR: “II”) inhibits thrombin and Factor Xa.\nB) Wrong: Heparin potentiates antithrombin III.\nC) Correct: Exposed platelet phospholipids (PF3) provide the negatively charged surface that promotes clotting.\nD) Wrong: TFPI blocks the extrinsic tissue factor pathway.\nE) Wrong: Thrombomodulin binds thrombin to activate Protein C (anticoagulant).\nKey concept: Activated platelets catalyze clot formation rather than preventing it.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Regarding the action of plasmin, which statement is true?",
    "options": [
      "It acts as anti-thrombin",
      "It digests fibrin fibers",
      "It inhibits platelets",
      "It removes calcium",
      "It stimulates heparin"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Antithrombin III acts as anti-thrombin.\nB) Correct: Plasmin is a proteolytic enzyme that breaks down fibrin clots (fibrinolysis).\nC) Wrong: Prostacyclin/NO inhibit platelets.\nD) Wrong: Citrate/oxalate remove calcium in vitro.\nE) Wrong: Plasmin does not stimulate heparin.\nKey concept: Plasminogen → (tPA) → Plasmin → dissolves fibrin into FDPs/D-dimers.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Major Histocompatibility Complex class I (MHC I) presents antigens to:",
    "options": [
      "Cytotoxic T lymphocytes (CD8+)",
      "Dendritic cells",
      "Helper T lymphocytes",
      "Macrophages",
      "Suppressor T lymphocytes"
    ],
    "answer": 0,
    "explanation": "A) Correct: CD8+ cytotoxic T cells recognize endogenous peptides on MHC-I.\nB) Wrong: Dendritic cells are APCs that display MHC-I and MHC-II.\nC) Wrong: Helper T cells (CD4+) recognize MHC-II.\nD) Wrong: Macrophages are APCs.\nE) Wrong: Suppressor/regulatory T cells are typically CD4+.\nKey concept: Rule of 8: CD8 × MHC-1 = 8.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Considering the types of T lymphocytes, which statement is true?",
    "options": [
      "Cytotoxic T cells > 3/4",
      "Helper T lymphocytes constitute more than three-quarters of all T lymphocytes",
      "Helper T cell is also called killer cell",
      "Suppressor T cells > 3/4",
      "Suppressor T cell is also called killer cell"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Cytotoxic T cells are a smaller subset than helper T cells.\nB) Correct: Classic Guyton teaching states helper T cells make up >75% of all T lymphocytes.\nC) Wrong: Cytotoxic T cells, not helper T cells, are called killer cells.\nD) Wrong: Suppressor T cells are a minor population.\nE) Wrong: Cytotoxic T cells are killer cells.\nKey concept: Helper T cells are the most numerous T-cell subset and orchestrate immunity.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Considering the nature of antibodies, which statement is true?",
    "options": [
      "Constitute 50% of plasma proteins",
      "Belong to albumin fraction",
      "Antigen-binding site in constant region",
      "IgG produced in primary response",
      "Most antibodies contain at least two antigen-binding sites"
    ],
    "answer": 4,
    "explanation": "A) Wrong: Antibodies (γ-globulins) make up ~20% of plasma proteins, not 50%.\nB) Wrong: They belong to the globulin (gamma-globulin) fraction, not albumin.\nC) Wrong: Antigen-binding sites lie in the variable (Fab) portion.\nD) Wrong: IgM dominates the primary response; IgG dominates the secondary response.\nE) Correct: A basic Y-shaped antibody monomer (e.g., IgG) has two Fab antigen-binding sites.\nKey concept: Y-shaped monomer = 2 binding sites; IgA dimer = 4; IgM pentamer = 10.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Regarding blood group antigens, which is correct?",
    "options": [
      "A and B antigens on RBCs only",
      "ABO blood group antibodies are natural antibodies",
      "A and B not Mendelian dominants",
      "Rh antibodies are natural antibodies",
      "Rh antigens on other tissues also"
    ],
    "answer": 1,
    "explanation": "A) Wrong: A and B antigens are also expressed on endothelial cells and secretions (in secretors).\nB) Correct: Anti-A and anti-B IgM antibodies develop naturally in early infancy without prior transfusion.\nC) Wrong: A and B alleles are codominant Mendelian traits.\nD) Wrong: Rh antibodies (anti-D IgG) require sensitization/exposure; they are not natural.\nE) Wrong: Rh antigens are restricted to red blood cells.\nKey concept: ABO = natural IgM antibodies; Rh = acquired IgG antibodies after exposure.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "What is the function of Interleukin-2 (IL-2)?",
    "options": [
      "Binds and presents antigen",
      "Required for replication/proliferation of helper T cells (and cytotoxic T cells)",
      "Kills virus-infected cells directly",
      "Stimulates pre-B and pre-T cells",
      "Chemotaxis"
    ],
    "answer": 1,
    "explanation": "A) Wrong: MHC molecules bind and present antigens.\nB) Correct: IL-2 is the primary T-cell growth factor driving clonal expansion of helper T cells (also stimulates CD8+).\nC) Wrong: Cytotoxic T cells/NK cells kill virus-infected cells.\nD) Wrong: IL-7 supports early pre-B/pre-T development.\nE) Note: Option e also reflects IL-2 activity; b is the classic primary textbook emphasis.\nKey concept: IL-2 = T-cell growth factor (autocrine proliferation).",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Asma had a boil with pus that disappeared on its own after a few days. Most likely mechanism?",
    "options": [
      "Endocytosis",
      "Phagocytosis (and liquefaction/autolysis)",
      "Autolysis",
      "Docking",
      "Chemotaxis"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Endocytosis is the broad term for cell uptake.\nB) Correct: Neutrophils and macrophages phagocytose bacteria and dead debris, clearing the boil.\nC) Wrong: Autolysis is self-digestion of dead cells.\nD) Wrong: Docking is vesicle attachment.\nE) Wrong: Chemotaxis attracts cells rather than clearing pus itself.\nKey concept: Phagocytosis cleans up acute suppurative lesions so healing can finish.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Afrah hurt her thumb; it became red and swollen. Mechanism of swelling?",
    "options": [
      "Exudation of fluid",
      "Heat radiation",
      "Increased blood flow",
      "Redness",
      "Stretching of receptors"
    ],
    "answer": 0,
    "explanation": "A) Correct: Increased capillary permeability leaks protein-rich exudate into tissue spaces, causing swelling (tumor).\nB) Wrong: Heat radiation relates to warmth (calor).\nC) Wrong: Increased blood flow drives redness (rubor) and warmth.\nD) Wrong: Redness is a sign, not the mechanism of swelling.\nE) Wrong: Stretching receptors causes pain (dolor).\nKey concept: Cardinal signs: Rubor (blood flow), Calor (blood flow), Tumor (exudation), Dolor (mediators/stretch).",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Important site of red blood cell production during the second trimester is:",
    "options": [
      "Lymph nodes",
      "Spleen",
      "Yolk sac",
      "Bone marrow",
      "Liver"
    ],
    "answer": 4,
    "explanation": "A) Wrong: Lymph nodes produce lymphocytes.\nB) Wrong: Spleen is a secondary/minor contributor compared to liver.\nC) Wrong: Yolk sac dominates the first trimester (embryonic weeks).\nD) Wrong: Bone marrow dominates the third trimester and postnatal life.\nE) Correct: Liver is the chief hematopoietic organ of the middle trimester.\nKey concept: Trimester 1 = yolk sac; Trimester 2 = liver; Trimester 3+ = bone marrow.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "6-month-old boy bled excessively during tooth extraction; normal platelets, elevated APTT, absent factor VIII. Diagnosis?",
    "options": [
      "DIC",
      "Hemophilia (Hemophilia A)",
      "Leukemia",
      "Lymphoma",
      "Thrombocytopenic purpura"
    ],
    "answer": 1,
    "explanation": "A) Wrong: DIC lowers platelets and prolongs both PT and aPTT.\nB) Correct: Isolated elevated aPTT + normal platelets + absent Factor VIII = Hemophilia A.\nC) Wrong: Leukemia presents with abnormal WBC blasts/cytopenias.\nD) Wrong: Lymphoma presents with lymphadenopathy.\nE) Wrong: Thrombocytopenic purpura has low platelets.\nKey concept: Normal platelets + high aPTT + zero Factor VIII = Hemophilia A.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "3-year-old girl with severe nosebleed, fever, bruises, Hb 4.6 g/dL, WBC 4000, platelets 14,000, reticulocytes 0.1%. Diagnosis?",
    "options": [
      "Blood loss anemia",
      "Aplastic anemia",
      "Sickle cell disease",
      "Infectious mononucleosis",
      "Hereditary spherocytosis"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Blood-loss anemia elevates reticulocytes.\nB) Correct: Pancytopenia (low Hb, low WBC, very low platelets) + near-zero reticulocytes = marrow failure (aplastic anemia).\nC) Wrong: Sickle cell shows high reticulocytes and sickled cells.\nD) Wrong: Infectious mononucleosis presents with atypical lymphocytosis, not 0.1% retics and 14k platelets.\nE) Wrong: Hereditary spherocytosis has high reticulocytes (hemolysis).\nKey concept: Pancytopenia + low reticulocyte count = aplastic anemia.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Which statement concerning erythroblastosis fetalis (HDN) is true?",
    "options": [
      "Occurs when Rh+ mother has Rh− child",
      "Prevented by blood transfusion to mother",
      "Complete transfusion of first child prevents it",
      "The father of the baby has to be Rh-positive",
      "Father must be Rh-negative"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Occurs when an Rh-negative mother carries an Rh-positive fetus.\nB) Wrong: Prevented by anti-D immunoglobulin (RhoGAM), not a maternal blood transfusion.\nC) Wrong: Transfusing the baby treats severe anemia, not maternal sensitization.\nD) Correct: For an Rh-negative mother to have an Rh-positive baby, the father must be Rh-positive.\nE) Wrong: Two Rh-negative parents cannot produce an Rh-positive child.\nKey concept: Classic Rh incompatibility = Rh(−) mother + Rh(+) father → Rh(+) fetus.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "69-year-old female with dyspnea, pallor, Hb 6 g/dL, MCV 126 fL, normal WBC and platelets. Diagnosis?",
    "options": [
      "Hemophilia",
      "Iron deficiency anemia",
      "Leukemia",
      "Megaloblastic anemia",
      "Thalassemia"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Hemophilia is a coagulation disorder.\nB) Wrong: Iron deficiency is microcytic (MCV < 80 fL).\nC) Wrong: Leukemia typically alters WBC count markedly.\nD) Correct: Very high MCV (126 fL) with severe anemia indicates megaloblastic anemia (B12 or folate deficiency).\nE) Wrong: Thalassemia is microcytic.\nKey concept: MCV > 110–120 fL strongly points to megaloblastic anemia.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Phenomenon by which an individual's T cells do not respond to self-antigens/self-MHC is:",
    "options": [
      "Clone selection",
      "Histocompatibility expansion",
      "Immune expansion",
      "Immune tolerance",
      "Somatic hypermutation"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Clonal selection picks antigen-specific clones to expand.\nB) Wrong: Not the standard term for self-unresponsiveness.\nC) Wrong: Expansion multiplies lymphocytes.\nD) Correct: Immune tolerance prevents autoimmunity by deleting or anergizing self-reactive clones.\nE) Wrong: Somatic hypermutation refines B-cell antibody affinity.\nKey concept: Central + peripheral tolerance protect your own tissues from immune attack.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Extra RBC production triggered by tissue hypoxia (e.g., high altitude) is called:",
    "options": [
      "Primary polycythemia",
      "Secondary polycythemia",
      "Polycythemia rubra vera",
      "Leukemia",
      "Leukemic reaction"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Primary polycythemia is autonomous marrow proliferation (polycythemia vera).\nB) Correct: Hypoxia elevates renal erythropoietin, causing secondary (physiological) polycythemia.\nC) Wrong: Polycythemia vera is a JAK2-mutant neoplasm with low EPO.\nD) Wrong: Leukemia is WBC malignancy.\nE) Wrong: Leukemic reaction is a benign WBC spike.\nKey concept: High EPO = secondary polycythemia; Low EPO = polycythemia vera.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Delayed-type (Type IV) hypersensitivity reactions are mediated by:",
    "options": [
      "CD4+ and CD8+ T cells",
      "Natural killer cells",
      "Dendritic cells",
      "B lymphocytes",
      "Eosinophils"
    ],
    "answer": 0,
    "explanation": "A) Correct: Type IV hypersensitivity is strictly cell-mediated by T lymphocytes (no antibodies).\nB) Wrong: NK cells are innate killers.\nC) Wrong: Dendritic cells present antigen initially.\nD) Wrong: B lymphocytes mediate antibody-dependent Types I–III.\nE) Wrong: Eosinophils act in Type I allergy/parasites.\nKey concept: Type IV = T cells (e.g., TB skin test/PPD, contact dermatitis).",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Enzymes involved in detoxification of drugs reside in which organelle?",
    "options": [
      "Golgi apparatus",
      "Mitochondria",
      "Microtubules",
      "Rough ER",
      "Smooth endoplasmic reticulum"
    ],
    "answer": 4,
    "explanation": "A) Wrong: Golgi packages/modifies proteins.\nB) Wrong: Mitochondria make ATP.\nC) Wrong: Microtubules are cytoskeletal tracks.\nD) Wrong: Rough ER synthesizes proteins.\nE) Correct: Cytochrome P450 enzymes in hepatocyte smooth ER detoxify drugs.\nKey concept: Smooth ER = drug detox.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "The fluidity of the plasma membrane increases with:",
    "options": [
      "Increase in glycolipid",
      "Increase in integral proteins",
      "Increase in phospholipid",
      "Increase in saturated fatty acids",
      "Increase in unsaturated fatty acids in the membrane"
    ],
    "answer": 4,
    "explanation": "A) Wrong: Glycolipids stabilize the outer leaflet.\nB) Wrong: Integral proteins restrict lipid motion.\nC) Wrong: Total phospholipid amount alone does not define fluidity.\nD) Wrong: Saturated fatty acids pack tightly and decrease fluidity.\nE) Correct: Cis double bonds create kinks in unsaturated tails, preventing tight packing and raising fluidity.\nKey concept: Kinks = space = fluidity.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Mucopolysaccharidoses are hereditary lysosomal storage diseases caused by:",
    "options": [
      "Defect in the degradation of glycosaminoglycans",
      "Defect in enzyme targeting",
      "Increased carbohydrate synthesis",
      "Insufficient proteolytic enzyme",
      "Small core proteins"
    ],
    "answer": 0,
    "explanation": "A) Correct: Missing lysosomal hydrolases cause GAGs to accumulate inside cells.\nB) Wrong: Enzyme targeting defect causes I-cell disease.\nC) Wrong: Synthesis is not increased.\nD) Wrong: Proteolytic enzymes degrade proteins, not GAGs.\nE) Wrong: Core protein synthesis is normal.\nKey concept: Broken recycling enzyme → lysosomal storage disease.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Carbon atom becoming asymmetric when a straight-chain monosaccharide forms a ring:",
    "options": [
      "Anomeric carbon atom",
      "Epimeric carbon atom",
      "Isomeric carbon atom",
      "Chiral carbon atom",
      "Penultimate carbon"
    ],
    "answer": 0,
    "explanation": "A) Correct: Cyclization creates the anomeric carbon (α or β).\nB) Wrong: Epimers differ at a pre-existing chiral carbon.\nC) Wrong: Non-specific term.\nD) Wrong: General term for any asymmetric carbon.\nE) Wrong: Penultimate carbon determines D/L configuration.\nKey concept: Anomeric carbon = C1 in aldoses, C2 in ketoses.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "The glycosaminoglycan which does NOT contain uronic acid is:",
    "options": [
      "Dermatan sulfate",
      "Chondroitin sulfate",
      "Keratan sulfate",
      "Heparan sulfate",
      "Heparin"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Contains iduronic acid.\nB) Wrong: Contains glucuronic acid.\nC) Correct: Keratan sulfate contains galactose instead of uronic acid.\nD) Wrong: Contains glucuronic/iduronic acid.\nE) Wrong: Contains iduronic/glucuronic acid.\nKey concept: Only keratan sulfate lacks uronic acid (uses galactose + GlcNAc).",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Chemically, guanine is:",
    "options": [
      "2-amino, 6-oxy purine",
      "6-amino purine",
      "2-oxy, 4-amino pyrimidine",
      "2,4-dioxy 5-methyl pyrimidine",
      "2,4-dioxy pyrimidine"
    ],
    "answer": 0,
    "explanation": "A) Correct: Purine ring with amino at C2 and oxy/keto at C6.\nB) Wrong: 6-aminopurine is adenine.\nC) Wrong: Cytosine.\nD) Wrong: Thymine.\nE) Wrong: Uracil.\nKey concept: Purines (A, G) = two rings.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "The carbon of the pentose sugar in ester linkage with the phosphate in a nucleotide is:",
    "options": [
      "C1",
      "C2",
      "C3",
      "C4",
      "C5"
    ],
    "answer": 4,
    "explanation": "A) Wrong: C1 binds the nitrogenous base (N-glycosidic bond).\nB) Wrong: C2 carries −OH (RNA) or −H (DNA).\nC) Wrong: C3 carries the free −OH for chain elongation.\nD) Wrong: C4 closes the ring.\nE) Correct: The 5′ phosphate ester attaches at carbon C5.\nKey concept: C1 = Base; C5 = Phosphate.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Codons are present in:",
    "options": [
      "Template strand of DNA",
      "mRNA",
      "tRNA",
      "rRNA",
      "snRNA"
    ],
    "answer": 1,
    "explanation": "A) Wrong: DNA has template triplets.\nB) Correct: Messenger RNA holds the 3-base codons translated into amino acids.\nC) Wrong: tRNA holds the anticodon.\nD) Wrong: rRNA builds ribosomes.\nE) Wrong: snRNA splices pre-mRNA.\nKey concept: Codons live on mRNA; anticodons live on tRNA.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "A property that measures the resistance of a liquid to flow is:",
    "options": [
      "Density",
      "Volume",
      "Viscosity",
      "Surface tension",
      "Solubility"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Density is mass per unit volume.\nB) Wrong: Volume is occupied space.\nC) Correct: Viscosity is internal friction resisting flow (e.g., high hematocrit raises blood viscosity).\nD) Wrong: Surface tension is surface cohesion.\nE) Wrong: Solubility is max dissolved solute.\nKey concept: Polycythemia thickens blood → raises viscosity → strains heart.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Solution with maximum concentration of solute at a given temperature is called:",
    "options": [
      "Concentrated solution",
      "Unsaturated solution",
      "Saturated solution",
      "Diluted solution",
      "Supersaturated solution"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Concentrated means relatively high solute, not necessarily at the limit.\nB) Wrong: Unsaturated can dissolve more solute.\nC) Correct: A saturated solution is in equilibrium with maximum dissolved solute.\nD) Wrong: Diluted has very little solute.\nE) Wrong: Supersaturated is an unstable state above equilibrium.\nKey concept: Saturated = full capacity at that temperature.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Important buffer system of extracellular fluid is:",
    "options": [
      "Bicarbonate/carbonic acid",
      "Phosphate buffer",
      "Plasma proteins",
      "Organic phosphate",
      "Acetate/acetic acid"
    ],
    "answer": 0,
    "explanation": "A) Correct: HCO3 −/H2CO3 dominates ECF/plasma buffering.\nB) Wrong: Phosphate buffer works mainly intracellularly and in urine.\nC) Wrong: Plasma proteins contribute secondarily.\nD) Wrong: Organic phosphates act inside cells.\nE) Wrong: Acetate is not a physiological human blood buffer.\nKey concept: ECF = bicarbonate buffer; ICF/urine = phosphate buffer.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Sucrose is a non-reducing sugar because:",
    "options": [
      "It is a disaccharide",
      "Made of non-reducing monosaccharides",
      "It does not have any free carbonyl group",
      "No ring structure",
      "It is a polysaccharide"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Maltose/lactose are reducing disaccharides.\nB) Wrong: Glucose and fructose are reducing monosaccharides.\nC) Correct: Both anomeric carbons are locked in the α1→β2 glycosidic bond.\nD) Wrong: It does exist in rings.\nE) Wrong: It is a disaccharide.\nKey concept: No free anomeric carbon = non-reducing sugar.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Isomers whose orientation differs at only one chiral carbon atom are known as:",
    "options": [
      "Anomers",
      "Epimers",
      "Enantiomers",
      "Diastereomers",
      "Optical isomers"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Anomers differ specifically at the newly formed hemiacetal/hemiketal carbon.\nB) Correct: Epimers differ at exactly one chiral carbon (e.g., glucose & galactose at C4).\nC) Wrong: Enantiomers are complete mirror images (all chiral carbons reversed).\nD) Wrong: Diastereomers differ at one or more chiral carbons (broader).\nE) Wrong: Optical isomers is a general term.\nKey concept: One carbon difference = epimer.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "The pyranose ring structure of D-glucose involves:",
    "options": [
      "C1 and C4",
      "C1 and C5",
      "C1 and C6",
      "C2 and C5",
      "C2 and C6"
    ],
    "answer": 1,
    "explanation": "A) Wrong: C1–C4 forms a furanose ring.\nB) Correct: C1 aldehyde + C5 −OH forms the stable 6-membered pyranose ring.\nC) Wrong: Incorrect.\nD) Wrong: C2–C5 is fructofuranose.\nE) Wrong: Incorrect.\nKey concept: Glucopyranose = C1–C5.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "The polypeptide chains present in globin of HbA2 are:",
    "options": [
      "Two α and two β",
      "Two α and two γ",
      "Two β and two γ",
      "Two alpha chains and two delta chains (α2δ2)",
      "Two β and two δ"
    ],
    "answer": 3,
    "explanation": "A) Wrong: α2β2 is HbA (HbA1).\nB) Wrong: α2γ2 is HbF.\nC) Wrong: Not a normal hemoglobin.\nD) Correct: HbA2 (~2–3% of adult Hb) is α2δ2.\nE) Wrong: Not a normal hemoglobin.\nKey concept: HbA = α2β2; HbA2 = α2δ2; HbF = α2γ2.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "In sickle cell anemia, glutamic acid at position 6 is replaced by:",
    "options": [
      "Valine",
      "Leucine",
      "Lysine",
      "Tyrosine",
      "Glutamine"
    ],
    "answer": 0,
    "explanation": "A) Correct: Glu6Val substitution creates sticky hydrophobic patches on deoxy-HbS.\nB) Wrong: Leucine is incorrect.\nC) Wrong: Lysine causes HbC disease.\nD) Wrong: Tyrosine is incorrect.\nE) Wrong: Glutamine is incorrect.\nKey concept: Glu6Val = HbS; Glu6Lys = HbC.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Structural component of vitamin E accounting for its antioxidant ability:",
    "options": [
      "Chromanol ring (specifically the phenolic –OH group on the chromanol ring)",
      "Isoprenoid units",
      "Multiple methyl groups",
      "OH group",
      "Double bond"
    ],
    "answer": 0,
    "explanation": "A) Correct: The chromanol ring (specifically its −OH group) donates H• to neutralize lipid free radicals.\nB) Wrong: Isoprenoid tail anchors vitamin E in lipid membranes.\nC) Wrong: Methyl groups tune reactivity slightly.\nD) Note: The phenolic −OH attached to the chromanol ring is the exact reactive site.\nE) Wrong: Not the primary free-radical scavenger group here.\nKey concept: Vitamin E protects polyunsaturated membrane lipids from peroxidation.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Porphyrins emit red fluorescence because of:",
    "options": [
      "Double bonds joining pyrrole rings",
      "Acetate group",
      "Propionate group",
      "Methyl group",
      "Vinyl group"
    ],
    "answer": 0,
    "explanation": "A) Correct: Conjugated alternating double bonds absorb UV and emit red light.\nB) Wrong: Acetate side chains affect solubility.\nC) Wrong: Propionate side chains affect polarity.\nD) Wrong: Methyl groups are non-conjugated.\nE) Wrong: Vinyl groups play a minor role.\nKey concept: Conjugated tetrapyrrole rings glow red under UV light.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Which is NOT a part of a normal adult hemoglobin (HbA) molecule?",
    "options": [
      "Vinyl group",
      "Propionyl group",
      "Ferric iron (Fe3+)",
      "Pyrrole rings",
      "Methylene bridges"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Protoporphyrin IX contains vinyl groups.\nB) Wrong: Protoporphyrin IX contains propionyl groups.\nC) Correct: Normal Hb contains ferrous (Fe2+) iron; ferric (Fe3+) forms methemoglobin.\nD) Wrong: Four pyrrole rings form the porphyrin core.\nE) Wrong: Methene/methylene bridges join pyrrole rings.\nKey concept: Only Fe2+ binds O2 reversibly.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "HbF binds 2,3-BPG weakly, giving higher O2 affinity. Most likely cause?",
    "options": [
      "γ-chains have excess positive amino acids",
      "γ-chains have increased negative amino acids",
      "γ-chains of HbF have decreased positively charged amino acids",
      "β-chains have decreased positive",
      "β-chains have decreased negative"
    ],
    "answer": 2,
    "explanation": "A) Wrong: More positive charges would bind BPG tighter.\nB) Wrong: Gamma chains replace His143(+) with neutral Ser143, not extra negative charges.\nC) Correct: Replacing positive His143 with uncharged Ser weakens ionic binding to negative 2,3-BPG.\nD) Wrong: HbF has γ chains, not β chains.\nE) Wrong: HbF has γ chains.\nKey concept: Weak BPG binding → left-shifted curve → fetus steals O2 from mom’s blood.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Which metal ion causes inhibition of ferrochelatase?",
    "options": [
      "Mg2+",
      "Co2+",
      "Zn2+",
      "Lead (Pb2+)",
      "Cu2+"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Magnesium does not inhibit ferrochelatase.\nB) Wrong: Cobalt is in vitamin B12.\nC) Wrong: Zinc is an activator of ALA dehydratase.\nD) Correct: Lead poisons both ALA dehydratase and ferrochelatase, causing microcytic anemia.\nE) Wrong: Copper is needed for iron mobilization.\nKey concept: Lead poisoning blocks heme synthesis → high ALA and protoporphyrin.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Which porphyrin/porphyrinogen is synthesized FIRST in heme biosynthesis?",
    "options": [
      "Porphobilinogen (pyrrole precursor)",
      "Protoporphyrinogen",
      "Uroporphyrinogen III",
      "Coproporphyrinogen III",
      "Protoporphyrin IX"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Porphobilinogen is a single pyrrole ring (monopyrrole), not a porphyrin.\nB) Wrong: Protoporphyrinogen comes later.\nC) Correct: Uroporphyrinogen III is the first cyclic tetrapyrrole (porphyrinogen) formed in the pathway.\nD) Wrong: Coproporphyrinogen III follows uroporphyrinogen III.\nE) Wrong: Protoporphyrin IX is the final intermediate before iron insertion.\nKey concept: Pathway: ALA → PBG → Uroporphyrinogen III → Coproporphyrinogen III → Protoporphyrin IX → Heme.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Hemoglobin A1 (adult Hb) is composed of which four polypeptide chains?",
    "options": [
      "Two α and two γ",
      "Two α and two δ",
      "Two β and two γ",
      "Two alpha chains and two beta chains (α2β2)",
      "Two β and two δ"
    ],
    "answer": 3,
    "explanation": "A) Wrong: HbF.\nB) Wrong: HbA2.\nC) Wrong: Not normal adult Hb.\nD) Correct: HbA (~97% of adult Hb) is α2β2.\nE) Wrong: Not normal adult Hb.\nKey concept: Major adult hemoglobin = α2β2.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Porphyria Cutanea Tarda is caused by deficiency of:",
    "options": [
      "Uroporphyrinogen decarboxylase",
      "Uroporphyrinogen III synthase",
      "Coproporphyrinogen oxidase",
      "Protoporphyrinogen oxidase",
      "Ferrochelatase"
    ],
    "answer": 0,
    "explanation": "A) Correct: Deficient UROD causes uroporphyrin buildup → blistering cutaneous photosensitivity.\nB) Wrong: Congenital erythropoietic porphyria.\nC) Wrong: Hereditary coproporphyria.\nD) Wrong: Variegate porphyria.\nE) Wrong: Erythropoietic protoporphyria.\nKey concept: Most common porphyria = PCT (tea-colored urine + skin blisters).",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "40-year-old businessman eats only packaged dried meat (low carb). Most likely vitamin deficiency?",
    "options": [
      "Ascorbic acid (Vitamin C)",
      "Cobalamin",
      "Pantothenic acid",
      "Niacin",
      "Thiamine"
    ],
    "answer": 0,
    "explanation": "A) Correct: Dried meat contains virtually zero vitamin C → risk of scurvy (bleeding gums, poor healing).\nB) Wrong: Meat is rich in vitamin B12 (cobalamin).\nC) Wrong: Pantothenic acid is widespread in meat.\nD) Wrong: Meat is rich in niacin (B3).\nE) Wrong: Meat supplies some thiamine.\nKey concept: Fresh fruits/vegetables = Vitamin C; Meat = Vitamin B12.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Choose the INCORRECT option about IgG:",
    "options": [
      "Most abundant class (75–80%)",
      "Monomer, single Y-shaped unit",
      "IgG cannot move transplacentally",
      "Destroys invaders via complement",
      "Diagnostic for MMR, HBV, varicella"
    ],
    "answer": 2,
    "explanation": "A) Wrong (true): IgG is the most abundant serum immunoglobulin (~75–80%).\nB) Wrong (true): IgG is a single Y-shaped monomer.\nC) Correct (false statement): IgG does actively cross the placenta via FcRn receptors.\nD) Wrong (true): IgG fixes complement.\nE) Wrong (true): IgG titers confirm immunity/past exposure to MMR, HBV, varicella.\nKey concept: IgG is the ONLY antibody that crosses the placenta.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "The research question is so named because:",
    "options": [
      "Public wants an answer",
      "Only researcher can ask it",
      "Question in researcher's mind",
      "The answer to it can be found only through research",
      "Questions previous work"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Public curiosity alone does not make a research question.\nB) Wrong: Anyone can ask questions; method defines research.\nC) Wrong: Personal curiosity isn’t sufficient.\nD) Correct: A research question requires systematic investigation/data to answer.\nE) Wrong: Not limited to critiquing old papers.\nKey concept: Good research questions follow FINER criteria.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Basic research is a type of research that:",
    "options": [
      "Bases findings on facts",
      "Forms the basis for further research",
      "Involves basic medical knowledge",
      "Finds something new",
      "Done in basic departments"
    ],
    "answer": 1,
    "explanation": "A) Wrong: All research attempts to base findings on facts.\nB) Correct: Basic research builds core scientific principles on which applied research stands.\nC) Wrong: Not limited to existing medical knowledge.\nD) Wrong: Finding something new applies to all research.\nE) Wrong: Not restricted to basic-science departments.\nKey concept: Basic = foundation; Applied = clinical/practical use.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "A major hurdle to conducting research in Pakistan is:",
    "options": [
      "Lack of implementing findings",
      "Lack of priority",
      "Lack of research funds",
      "Lack of training",
      "Lack of topics"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Implementation is downstream after completion.\nB) Wrong: Priority matters, though funding is the classic exam answer.\nC) Correct: Inadequate funding/grants is the most commonly cited primary hurdle.\nD) Wrong: Training is improving with workshops/mandates.\nE) Wrong: Pakistan has abundant clinical research topics.\nKey concept: Research output strongly tracks funding and protected time.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Before starting a research project, a researcher must:",
    "options": [
      "Do an interest survey",
      "Make a team",
      "Secure funds first",
      "Write a journal paper",
      "Write a research proposal for approval of the project"
    ],
    "answer": 4,
    "explanation": "A) Wrong: Interest surveys are not required protocol steps.\nB) Wrong: Team building is optional/variable.\nC) Wrong: Funding requires an approved proposal first.\nD) Wrong: Papers are written after completing data analysis.\nE) Correct: An IRB/ethics-approved proposal must precede data collection.\nKey concept: Proposal & ethical approval always come before data collection.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Classic emergency/clinical exception to informed consent:",
    "options": [
      "Emergency (unconscious, life-saving care)",
      "Waiver by patient",
      "Incompetent patient",
      "Therapeutic privilege",
      "Minors"
    ],
    "answer": 0,
    "explanation": "A) Correct: In a life-threatening emergency (e.g. an unconscious patient needing immediate life-saving care), implied consent permits treatment without waiting for formal informed consent — the classic emergency exception.\nB) Wrong: Waiver by a competent patient is a genuine consent doctrine (patients may waive detailed disclosure), but it is not the classic emergency exception singled out here.\nC) Wrong: Incompetent patients are treated via surrogate/proxy consent, not the emergency implied-consent doctrine itself.\nD) Wrong: Therapeutic privilege (withholding information that would harm the patient) is a narrow, rarely invoked disclosure exception, not the classic emergency exception.\nE) Wrong: Minors are consented through parental/guardian permission with assent — a substituted-consent rule, not the emergency exception.\nKey concept: Emergency care never waits for written consent when delay risks life or limb: consent is implied by law for the unconscious patient in a life-threatening emergency. The other options are separate doctrines (waiver, surrogacy, therapeutic privilege, parental permission). Memory trick: Emergency = implied consent: treat first, paperwork later.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "A research proposal includes:",
    "options": [
      "Conclusion",
      "Discussion",
      "Materials & Methods",
      "Recommendation",
      "Results"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Conclusion comes after results.\nB) Wrong: Discussion interprets finished data.\nC) Correct: Proposals describe the planned study design, sample, and methods.\nD) Wrong: Recommendations come at the end of a completed report.\nE) Wrong: Results do not exist yet in a proposal.\nKey concept: Proposals use future tense (will collect, will analyze).",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Which best describes \"method\" in research?",
    "options": [
      "Equipment",
      "Procedure",
      "Subjects",
      "Data analysis plan",
      "Instruments"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Equipment is materials/apparatus.\nB) Correct: Method outlines the step-by-step procedure used to conduct the study.\nC) Wrong: Subjects are the study population/sample.\nD) Wrong: Data analysis plan is the statistical section.\nE) Wrong: Instruments are questionnaires/scales.\nKey concept: Methods = how the study is actually carried out.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "When a person's confidence is placed in some person or thing, it is called:",
    "options": [
      "Attitude",
      "Behavior",
      "Belief",
      "Ethics",
      "Moral"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Attitude is a favorable/unfavorable evaluation.\nB) Wrong: Behavior is observable action.\nC) Correct: Placing confidence/conviction in someone or something defines belief.\nD) Wrong: Ethics is moral reasoning.\nE) Wrong: Morals are personal standards of right and wrong.\nKey concept: Beliefs shape patient expectations and placebo/adherence responses.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "The main route of parenteral administration of drugs is:",
    "options": [
      "Oral",
      "By injections (IV, IM, SC)",
      "Rectal",
      "Sublingual",
      "Local"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Oral is enteral.\nB) Correct: Parenteral routes (IV, IM, SC, ID) bypass the GI tract via injection.\nC) Wrong: Rectal is enteral.\nD) Wrong: Sublingual is enteral/mucosal.\nE) Wrong: Local/topical acts at the surface.\nKey concept: Parenteral = outside the gut (injections).",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Which preparation can be given orally to treat iron-deficiency anemia?",
    "options": [
      "Vitamin B12",
      "Folic acid",
      "Iron dextran (parenteral)",
      "Ferrous sulphate",
      "Vitamin B6"
    ],
    "answer": 3,
    "explanation": "A) Wrong: B12 treats pernicious/megaloblastic anemia.\nB) Wrong: Folic acid treats megaloblastic anemia.\nC) Wrong: Iron dextran is parenteral (IV/IM).\nD) Correct: Ferrous sulfate (Fe2+) is standard first-line oral iron therapy.\nE) Wrong: Vitamin B6 treats sideroblastic/isoniazid-related deficiency.\nKey concept: Oral iron = ferrous salts (better absorbed than ferric).",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Laboratory parameter used to classify anemia into microcytic, normocytic, or macrocytic:",
    "options": [
      "MCH",
      "MCHC",
      "Mean red cell volume (MCV)",
      "PIGA mutation",
      "RDW"
    ],
    "answer": 2,
    "explanation": "A) Wrong: MCH measures average Hb mass per RBC.\nB) Wrong: MCHC measures Hb concentration (normo- vs hypochromic).\nC) Correct: MCV (80–100 fL normal) defines RBC size.\nD) Wrong: PIGA mutation causes PNH.\nE) Wrong: RDW measures size variation (anisocytosis).\nKey concept: MCV = size; MCHC = color/concentration.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "1:20 dilution; 4 corner squares on both sides (8 squares total) counted = 100 cells. Total WBC (×109/L)?",
    "options": [
      "0.25",
      "2.5",
      "5",
      "10",
      "10.5"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Off by a factor of 10.\nB) Correct: Volume per large square = 0.1 μL; 8 squares = 0.8 μL. (100 / 0.8) × 20 = 2,500 cells/μL = 2.5×109/L.\nC) Wrong: 5.0×109/L corresponds to counting only 4 squares (one side).\nD) Wrong: Too high.\nE) Wrong: Incorrect.\nKey concept: Always verify how many squares (4 vs 8) were counted in the hemocytometer.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "For a frozen section (rapid cancer diagnosis), the tissue should be sent to the lab:",
    "options": [
      "10% formalin",
      "70% formalin",
      "Fresh unfixed",
      "Carnoy's fixative",
      "In saline"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Formalin hardens tissue and prevents proper rapid freezing/cryostat sectioning.\nB) Wrong: Formalin ruins frozen section quality.\nC) Correct: Send fresh, unfixed tissue immediately on dry/wet gauze or cold transport.\nD) Wrong: Carnoy’s is a chemical fixative.\nE) Wrong: Saline immersion is avoided (causes freezing artifacts/swelling).\nKey concept: Frozen section = fresh, unfixed specimen.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Presence of squamous epithelium in the lower trachea of a 42-year-old smoker:",
    "options": [
      "Anaplasia",
      "Aplasia",
      "Dysplasia",
      "Hyperplasia",
      "Metaplasia"
    ],
    "answer": 4,
    "explanation": "A) Wrong: Anaplasia is complete loss of differentiation (malignancy).\nB) Wrong: Aplasia is failure of organ development.\nC) Wrong: Dysplasia is disordered, premalignant growth.\nD) Wrong: Hyperplasia is increased cell number.\nE) Correct: Reversible replacement of ciliated columnar epithelium by tougher stratified squamous epithelium is metaplasia.\nKey concept: Chronic irritation (smoke/acid) → metaplasia (survival adaptation).",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Caseating granuloma is seen in which chronic disorder?",
    "options": [
      "Cat scratch disease",
      "Leprosy",
      "Sarcoidosis",
      "Syphilis",
      "Tuberculosis"
    ],
    "answer": 4,
    "explanation": "A) Wrong: Cat-scratch disease causes stellate necrotizing granulomas.\nB) Wrong: Leprosy forms non-caseating granulomas.\nC) Wrong: Sarcoidosis forms tight non-caseating granulomas.\nD) Wrong: Syphilis forms gummas.\nE) Correct: TB classically forms cheese-like (caseating) necrotizing granulomas.\nKey concept: Caseating granuloma = think TB first.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Apoptotic cells are typically:",
    "options": [
      "Basophilic",
      "Binucleated",
      "Shrunken",
      "Swollen",
      "Non-nucleated"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Apoptotic cytoplasm is intensely eosinophilic (pink), not basophilic.\nB) Wrong: Not typically binucleated.\nC) Correct: Cell shrinkage, chromatin condensation, and intact membrane blebs define apoptosis.\nD) Wrong: Swollen cells indicate necrosis/oncosis.\nE) Wrong: Fragments contain nuclear debris (apoptotic bodies).\nKey concept: Apoptosis = shrink, bleb, clean up (no inflammation).",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "For prevention of infection, how many links need to be broken in the chain of infection?",
    "options": [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": 0,
    "explanation": "A) Correct: Breaking any single link stops transmission.\nB) Wrong: One broken link is enough.\nC) Wrong: Unnecessary.\nD) Wrong: Unnecessary.\nE) Wrong: Unnecessary.\nKey concept: A chain fails the moment one link breaks.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Which vaccine type stimulates an immune response most similar to natural infection?",
    "options": [
      "Inactivated vaccines",
      "Live attenuated vaccines",
      "Subunit vaccines",
      "Toxoid vaccines",
      "None of them"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Inactivated vaccines induce mainly humoral immunity and need boosters.\nB) Correct: Weakened live microbes replicate mildly, eliciting strong humoral AND cellular immunity.\nC) Wrong: Subunit vaccines use purified antigens only.\nD) Wrong: Toxoids neutralize toxins only.\nE) Wrong: Option b is accurate.\nKey concept: Live attenuated = strongest, longest-lasting mimic of infection (avoid in pregnancy/immunocompromised).",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "The iceberg phenomenon of a disease is also called:",
    "options": [
      "Epidemiology of disease",
      "Ecologic triad",
      "Natural history of disease",
      "Biological spectrum of disease",
      "Disease surveillance"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Epidemiology is the broader study of distribution/determinants.\nB) Wrong: Epidemiological triad = host, agent, environment.\nC) Wrong: Natural history tracks progression over time.\nD) Correct: The visible tip = clinical cases; the submerged bulk = subclinical/undiagnosed cases.\nE) Wrong: Surveillance is ongoing monitoring.\nKey concept: Most cases of many diseases lie hidden beneath clinical detection.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "All are correct medico-legal uses of blood EXCEPT:",
    "options": [
      "Disputed identity",
      "Disputed maternity",
      "Disputed paternity",
      "Disputed race",
      "Source of blood"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Blood/DNA helps identify individuals.\nB) Wrong: Used in disputed maternity.\nC) Wrong: Used in disputed paternity.\nD) Correct: Routine blood grouping cannot definitively prove racial category.\nE) Wrong: Used to determine source/species of bloodstains.\nKey concept: Blood proves identity/parentage, not race.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Which bone is membrano-cartilaginous (mixed ossification)?",
    "options": [
      "Clavicle",
      "Maxillary sinuses",
      "Metacarpal bones",
      "Scapula",
      "Vault of skull"
    ],
    "answer": 0,
    "explanation": "A) Correct: Clavicle ossifies mainly intramembranously (shaft) with secondary endochondral growth cartilages at ends.\nB) Wrong: Sinuses are air cavities.\nC) Wrong: Metacarpals are purely endochondral.\nD) Wrong: Scapula is mainly endochondral.\nE) Wrong: Vault of skull is intramembranous.\nKey concept: Clavicle = first bone to start ossifying (mixed origin).",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "The atlantoaxial joint is a:",
    "options": [
      "Ball and socket",
      "Ellipsoid",
      "Hinge",
      "Pivot joint",
      "Saddle joint"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Ball-and-socket is shoulder/hip.\nB) Wrong: Ellipsoid is wrist.\nC) Wrong: Hinge is elbow/knee.\nD) Correct: The dens of C2 pivots inside C1 ring allowing “no” head rotation.\nE) Wrong: Saddle is 1st CMC (thumb).\nKey concept: Atlanto-occipital = “yes”; Atlantoaxial = “no.”",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "The sutures between the bones of the skull are an example of:",
    "options": [
      "Fibrous joint",
      "Primary cartilaginous",
      "Secondary cartilaginous",
      "Synovial ellipsoid",
      "Synovial plane"
    ],
    "answer": 0,
    "explanation": "A) Correct: Immovable fibrous synarthroses.\nB) Wrong: Primary cartilaginous is hyaline growth plate.\nC) Wrong: Secondary cartilaginous is symphysis.\nD) Wrong: Synovial ellipsoid is wrist.\nE) Wrong: Synovial plane is intercarpal/AC joint.\nKey concept: Skull sutures = fibrous joints.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "One of the following encloses a single muscle fiber:",
    "options": [
      "Endomysium",
      "Endosteum",
      "Epimysium",
      "Perichondrium",
      "Perimysium"
    ],
    "answer": 0,
    "explanation": "A) Correct: Delicate reticular sheath around each individual fiber.\nB) Wrong: Endosteum lines bone marrow cavity.\nC) Wrong: Epimysium wraps whole muscle.\nD) Wrong: Perichondrium wraps cartilage.\nE) Wrong: Perimysium wraps fascicles.\nKey concept: Endomysium = single fiber.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "A typical spinal nerve is:",
    "options": [
      "Mixed nerve",
      "Motor nerve",
      "Parasympathetic",
      "Sensory nerve",
      "Sympathetic"
    ],
    "answer": 0,
    "explanation": "A) Correct: Combines motor (ventral root) and sensory (dorsal root) plus autonomic fibers.\nB) Wrong: Contains sensory too.\nC) Wrong: Autonomic is only a component.\nD) Wrong: Contains motor too.\nE) Wrong: Sympathetic is only a component.\nKey concept: All 31 pairs of spinal nerves are mixed.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Metacarpal bone is an example of:",
    "options": [
      "Miniature long bone",
      "Modified long bone",
      "Sesamoid bone",
      "Short bone",
      "Typical long bone"
    ],
    "answer": 0,
    "explanation": "A) Correct: Small long bone having only ONE epiphysis (head/base depending on digit).\nB) Wrong: Modified long bone is clavicle.\nC) Wrong: Sesamoid is patella.\nD) Wrong: Short bones are carpals/tarsals.\nE) Wrong: Typical long bones have two epiphyses.\nKey concept: Metacarpals, metatarsals, phalanges = miniature long bones.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Brunner glands (in duodenum) are a good example of:",
    "options": [
      "Compound acinar",
      "Compound tubular glands",
      "Compound tubulo-acinar",
      "Simple branched tubular",
      "Simple coiled tubular"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Compound acinar is exocrine pancreas/parotid.\nB) Correct: Branched ducts + tubular alkaline mucus-secreting ends.\nC) Wrong: Compound tubulo-acinar is submandibular gland.\nD) Wrong: Simple branched tubular is stomach/uterus.\nE) Wrong: Simple coiled tubular is sweat gland.\nKey concept: Duodenal submucosa = Brunner’s glands (neutralize stomach acid).",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "All are resident (fixed) cells of connective tissue EXCEPT:",
    "options": [
      "Adipocytes",
      "Fibroblasts",
      "Fixed macrophages",
      "Mesenchymal cells",
      "Plasma cells"
    ],
    "answer": 4,
    "explanation": "A) Wrong: Adipocytes are fixed resident cells.\nB) Wrong: Fibroblasts are resident cells.\nC) Wrong: Fixed macrophages reside permanently.\nD) Wrong: Mesenchymal stem cells are resident.\nE) Correct: Plasma cells are transient/wandering immune cells entering CT during inflammation.\nKey concept: Wandering CT cells: plasma cells, neutrophils, eosinophils, lymphocytes.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Transmembrane linker protein integrin is present in which cell junction?",
    "options": [
      "Desmosomes",
      "Fascia adherens",
      "Fascia occludens",
      "Hemidesmosome",
      "Zonula adherens"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Desmosomes use cadherins (desmoglein/desmocollin).\nB) Wrong: Fascia adherens uses cadherins.\nC) Wrong: Tight junctions use claudins/occludin.\nD) Correct: Hemidesmosomes anchor basal cells to the basement membrane via integrins.\nE) Wrong: Zonula adherens uses cadherins.\nKey concept: Cell–cell = cadherins; Cell–basement membrane = integrins.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Which cell synthesizes, maintains, and turns over extracellular matrix?",
    "options": [
      "Adipocyte",
      "Fibroblast",
      "Mast cell",
      "Myofibroblast",
      "Plasma cell"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Adipocytes store fat.\nB) Correct: Fibroblasts synthesize collagen, elastin, and ground substance.\nC) Wrong: Mast cells release histamine/heparin.\nD) Wrong: Myofibroblasts mainly contract wounds.\nE) Wrong: Plasma cells secrete antibodies.\nKey concept: Fibroblasts are the builders of connective tissue.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Failure of closure of caudal neuropore causes spina bifida. Caudal neuropore normally closes by:",
    "options": [
      "14–15 days",
      "23–25 days",
      "26–28 days",
      "30–32 days",
      "33–39 days"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Before neurulation.\nB) Wrong: Cranial neuropore closes around day 25.\nC) Correct: Caudal neuropore closes at days 26–28 (failure → spina bifida).\nD) Wrong: Too late.\nE) Wrong: Too late.\nKey concept: Cranial = day 25; Caudal = day 27–28.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Primordial germ cells migrate to the developing gonads from:",
    "options": [
      "Endoderm",
      "Intermediate mesoderm",
      "Ovary",
      "Splanchnic mesoderm",
      "Wall of yolk sac"
    ],
    "answer": 4,
    "explanation": "A) Wrong: Too general.\nB) Wrong: Intermediate mesoderm forms the genital ridge they migrate to.\nC) Wrong: Destination, not origin.\nD) Wrong: Incorrect.\nE) Correct: PGCs originate in the epiblast, move to the yolk sac wall (week 4), and migrate to gonadal ridges.\nKey concept: Yolk sac wall → dorsal mesentery → gonadal ridges.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "16-year-old tall boy with learning disabilities, delayed puberty, gynecomastia, hypogonadism. Diagnosis?",
    "options": [
      "Angelman syndrome",
      "Down syndrome",
      "Edwards syndrome",
      "Klinefelter syndrome (47,XXY)",
      "Turner syndrome"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Angelman presents with happy puppet/ataxia/seizures.\nB) Wrong: Down syndrome (trisomy 21) is short stature with distinctive facies.\nC) Wrong: Edwards (trisomy 18) is usually lethal in infancy.\nD) Correct: Extra X chromosome gives tall eunuchoid stature, small testes, and gynecomastia.\nE) Wrong: Turner syndrome (45,X) affects phenotypic females.\nKey concept: Tall boy + gynecomastia + hypogonadism = 47,XXY.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Second-trimester ultrasound shows placenta overlying the cervix. Condition?",
    "options": [
      "Battledore placenta",
      "Placenta accreta",
      "Placenta percreta",
      "Placenta praevia",
      "Velamentous insertion"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Battledore = marginal cord insertion.\nB) Wrong: Accreta = abnormal invasion into myometrium.\nC) Wrong: Percreta = invasion through uterine serosa.\nD) Correct: Placenta covering/adjacent to the internal cervical os is placenta previa.\nE) Wrong: Velamentous = cord inserts in membranes.\nKey concept: Low-lying/covering placenta = previa.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Implantation starts on which day after fertilization?",
    "options": [
      "2nd day",
      "3rd day",
      "5th to 7th day",
      "9th day",
      "10th day"
    ],
    "answer": 2,
    "explanation": "A) Wrong: 2-cell/4-cell cleavage stage.\nB) Wrong: Morula stage.\nC) Correct: Blastocyst hatches and implants ~day 6 (5–7).\nD) Wrong: Mid-implantation completion.\nE) Wrong: Well after implantation started.\nKey concept: Blastocyst implants at day 6.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "The term \"embryonic period\" refers to:",
    "options": [
      "1–2 weeks",
      "3–8 weeks",
      "8–12 weeks",
      "9 weeks till birth (fetal period)",
      "12–18 weeks"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Weeks 1–2 are pre-embryonic/bilaminar stages.\nB) Correct: Weeks 3–8 represent organogenesis (embryonic period proper).\nC) Wrong: Includes fetal start.\nD) Wrong: Week 9 to birth is the fetal period.\nE) Wrong: Fetal growth period.\nKey concept: Weeks 3–8 = organs form; Week 9+ = organs grow.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Cumulus oophorus are the granulosa cells surrounding the:",
    "options": [
      "Ovary",
      "Ovum (oocyte) in the Graafian follicle",
      "Testes",
      "Theca interna",
      "Zona pellucida"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Surrounds the oocyte inside the follicle, not the whole ovary.\nB) Correct: Granulosa mound cradling the oocyte inside the mature antral follicle.\nC) Wrong: Male gonad.\nD) Wrong: Theca interna lies outside the granulosa layer.\nE) Wrong: Zona pellucida is the immediate glycoprotein shell; cumulus cells sit outside it.\nKey concept: Cumulus oophorus anchors the oocyte inside the follicular fluid.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Tumor resulting from failure of regression of the primitive streak:",
    "options": [
      "Chordoma (notochord remnant)",
      "Fibroma",
      "Melanoma",
      "Sacrococcygeal teratoma",
      "Sarcoma"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Chordoma arises from notochord remnants.\nB) Wrong: Benign fibrous tumor.\nC) Wrong: Melanocyte malignancy.\nD) Correct: Persistent pluripotent primitive-streak cells form a sacrococcygeal teratoma.\nE) Wrong: Mesenchymal malignancy.\nKey concept: Primitive streak remnant = sacrococcygeal teratoma; Notochord remnant = chordoma.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "The fetal part of the placenta develops from:",
    "options": [
      "Chorionic frondosum",
      "Chorion laeve",
      "Decidua basalis",
      "Decidua capsularis",
      "Decidua parietalis"
    ],
    "answer": 0,
    "explanation": "A) Correct: Villous chorion frondosum forms the fetal placenta.\nB) Wrong: Chorion laeve (OCR: “leave”) is smooth avillous chorion.\nC) Wrong: Decidua basalis is the maternal part.\nD) Wrong: Covers the embryo on the lumen side.\nE) Wrong: Lines the rest of the uterus.\nKey concept: Fetal = Chorion frondosum; Maternal = Decidua basalis.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "At what stage is the oocyte arrested at ovulation?",
    "options": [
      "Meiosis I prophase",
      "Meiosis I metaphase",
      "Meiosis II prophase",
      "Second meiotic division, metaphase",
      "Meiosis II anaphase"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Prophase I arrest occurs from fetal life until ovulation.\nB) Wrong: Incorrect.\nC) Wrong: Transient.\nD) Correct: Arrested in metaphase II until fertilization.\nE) Wrong: Occurs after sperm entry.\nKey concept: Ovulated oocyte = metaphase II.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "The lining of the primitive (primary) yolk sac is called:",
    "options": [
      "Amnion",
      "Epiblast",
      "Somatopleuric mesoderm",
      "Chorion",
      "Heuser's (exocoelomic) membrane"
    ],
    "answer": 4,
    "explanation": "A) Wrong: Amnion encloses amniotic fluid.\nB) Wrong: Epiblast forms the embryo proper.\nC) Wrong: Lines the chorionic cavity externally.\nD) Wrong: Outer fetal sac.\nE) Correct: Flattened cells from hypoblast form Heuser’s membrane lining the primary yolk sac.\nKey concept: Hypoblast → Heuser’s membrane → primary yolk sac.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Angiogenesis is the development of new blood vessels from:",
    "options": [
      "Blood islands (vasculogenesis)",
      "Existing vessels",
      "Neural crest cells",
      "Ectoderm",
      "Endoderm"
    ],
    "answer": 1,
    "explanation": "A) Wrong: De novo vessel formation from blood islands is vasculogenesis.\nB) Correct: Angiogenesis sprouts new vessels from pre-existing blood vessels.\nC) Wrong: Neural crest forms cranial/cardiac outflow elements.\nD) Wrong: Ectoderm does not form endothelium directly.\nE) Wrong: Endoderm lines gut/lung.\nKey concept: Vasculogenesis = from scratch; Angiogenesis = sprouting from old vessels.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Presence of microvilli on cells usually indicates the cell's function is:",
    "options": [
      "Neurotransmission",
      "Collagen formation",
      "Absorption",
      "Hormone production",
      "Secretory activity"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Neurotransmission uses synapses/dendrites.\nB) Wrong: Fibroblasts make collagen.\nC) Correct: Microvilli dramatically expand surface area for absorption (e.g., gut brush border, renal PCT).\nD) Wrong: Endocrine cells make hormones.\nE) Wrong: Mainly absorptive rather than secretory.\nKey concept: Microvilli = absorption (non-motile); Cilia = movement (motile).",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Embryonic mesenchyme can differentiate into all of the following EXCEPT:",
    "options": [
      "Fibroblast",
      "Osteoblast",
      "Chondroblast",
      "Neuroblast",
      "Myoblast"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Mesodermal connective-tissue cell.\nB) Wrong: Mesodermal bone-forming cell.\nC) Wrong: Mesodermal cartilage-forming cell.\nD) Correct: Neuroblasts arise from neuroectoderm, not mesenchyme.\nE) Wrong: Myoblasts are mesodermal muscle precursors.\nKey concept: Mesenchyme = CT, bone, cartilage, muscle; Neuroectoderm = neurons.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Which has a haploid (23) number of chromosomes (n)? (Note: spermatid is 1n/1C haploid):",
    "options": [
      "First polar body",
      "Secondary oocyte",
      "Primary oocyte",
      "Primary spermatocyte",
      "Spermatid"
    ],
    "answer": 4,
    "explanation": "A) Note: First polar body is haploid (1n, 2c).\nB) Note: Secondary oocyte is haploid (1n, 2c).\nC) Wrong: Primary oocyte is diploid (2n, 4c).\nD) Wrong: Primary spermatocyte is diploid (2n, 4c).\nE) Correct: Spermatids are completely post-meiotic haploid (23 single-chromatid chromosomes).\nKey concept: Meiosis I halves chromosome number from 46 to 23.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Branch of anatomy dealing with application of anatomical knowledge to medical/surgical practice:",
    "options": [
      "Histology",
      "Gross anatomy",
      "Embryology",
      "Applied/clinical anatomy",
      "Radiographic anatomy"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Histology is microscopic anatomy.\nB) Wrong: Gross anatomy studies visible structures.\nC) Wrong: Embryology studies prenatal development.\nD) Correct: Applied/clinical anatomy links structure directly to bedside diagnosis and procedures.\nE) Wrong: Radiographic anatomy uses imaging (X-ray/CT/MRI).\nKey concept: Clinical anatomy makes textbook diagrams useful on patients.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Which type of joint provides the greatest range of motion?",
    "options": [
      "Ball-and-socket joint",
      "Condyloid joint",
      "Hinge joint",
      "Plane joint",
      "Suture joint"
    ],
    "answer": 0,
    "explanation": "A) Correct: Multiaxial motion in all three planes (e.g., shoulder, hip).\nB) Wrong: Condyloid is biaxial.\nC) Wrong: Hinge is uniaxial.\nD) Wrong: Plane allows only gliding.\nE) Wrong: Suture is immovable.\nKey concept: Greatest mobility = lowest intrinsic stability (shoulder).",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "A gland having a branched duct is known as:",
    "options": [
      "Alveolar gland",
      "Compound gland",
      "Simple gland",
      "Tubular gland",
      "Tubuloalveolar gland"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Describes secretory end-piece shape (flask-like).\nB) Correct: Compound glands have repeatedly branched ducts.\nC) Wrong: Simple glands have a single unbranched duct.\nD) Wrong: Describes tube-shaped secretory portion.\nE) Wrong: Describes mixed end-piece shapes.\nKey concept: Simple = 1 duct; Compound = branched ducts.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Post-meiotic morphological changes turning a spermatid into a mature sperm:",
    "options": [
      "Spermatogenesis",
      "Spermiogenesis",
      "Capacitation",
      "Acrosomal reaction",
      "Cortical reaction"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Spermatogenesis is the entire process from spermatogonia to sperm.\nB) Correct: Spermiogenesis remodels round spermatids into head, acrosome, midpiece, and tail.\nC) Wrong: Capacitation happens in the female tract.\nD) Wrong: Acrosomal reaction releases enzymes at the egg.\nE) Wrong: Cortical reaction prevents polyspermy in the egg.\nKey concept: Spermatogenesis = full factory; Spermiogenesis = final shaping step.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "The interosseous membrane connecting the radius and ulna is an example of:",
    "options": [
      "Gomphosis",
      "Syndesmosis",
      "Synostosis",
      "Synchondrosis",
      "None"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Gomphosis is tooth-in-socket.\nB) Correct: A fibrous sheet/membrane uniting parallel shafts is a syndesmosis.\nC) Wrong: Synostosis is bony fusion.\nD) Wrong: Synchondrosis is hyaline cartilage.\nE) Wrong: Option b is exact.\nKey concept: Interosseous membranes = syndesmoses.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "In the deltoid muscle, the arrangement of its middle muscle fibers is:",
    "options": [
      "Multipennate",
      "Bipennate",
      "Unipennate",
      "Fusiform",
      "Mimetic"
    ],
    "answer": 0,
    "explanation": "A) Correct: Acromial (middle) deltoid fibers are multipennate for maximum abduction force.\nB) Wrong: Bipennate describes rectus femoris.\nC) Wrong: Unipennate describes flexor pollicis longus.\nD) Wrong: Fusiform describes biceps brachii.\nE) Wrong: Mimetic describes facial expression muscles.\nKey concept: More pennation = more packed fibers = higher force.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "In inversion of the foot, the sole faces:",
    "options": [
      "Laterally",
      "Posteriorly",
      "Downwards",
      "Medially",
      "Anteriorly"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Lateral facing is eversion.\nB) Wrong: Not backward.\nC) Wrong: Downward is neutral standing.\nD) Correct: Inversion turns the sole inward toward the midline (at the subtalar joint).\nE) Wrong: Not forward.\nKey concept: Inversion = sole In; Eversion = sole out.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Vertical plane dividing the body into right and left parts:",
    "options": [
      "Transverse",
      "Lateral",
      "Sagittal",
      "Frontal",
      "Oblique"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Transverse splits upper/lower.\nB) Wrong: Direction, not a plane.\nC) Correct: Sagittal plane splits right and left.\nD) Wrong: Frontal splits front/back.\nE) Wrong: Angled plane.\nKey concept: Midsagittal = equal right and left halves.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Which type of epithelium lines the urinary bladder?",
    "options": [
      "Simple squamous",
      "Stratified squamous",
      "Pseudostratified",
      "Transitional epithelium",
      "Simple columnar"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Simple squamous lines vessels/alveoli.\nB) Wrong: Stratified squamous lines skin/esophagus.\nC) Wrong: Pseudostratified lines airways.\nD) Correct: Transitional epithelium (urothelium) stretches safely with urine volume.\nE) Wrong: Simple columnar lines GI tract.\nKey concept: Urothelium = stretch + urine barrier.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Epithelium that lines the blood vessels is called:",
    "options": [
      "Transitional",
      "Mesothelium",
      "Pseudostratified",
      "Endothelium",
      "Simple cuboidal"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Transitional lines urinary tract.\nB) Wrong: Mesothelium lines serous body cavities.\nC) Wrong: Pseudostratified lines airways.\nD) Correct: Simple squamous epithelium lining heart/blood/lymph vessels is endothelium.\nE) Wrong: Simple cuboidal lines kidney tubules/glands.\nKey concept: Vessels = endothelium; Body cavities = mesothelium.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Connective tissue cells with properties of both smooth muscle cells and fibroblasts:",
    "options": [
      "Macrophages",
      "Plasma cells",
      "Myofibroblasts",
      "Mast cells",
      "Killer cells"
    ],
    "answer": 2,
    "explanation": "A) Wrong: Macrophages are phagocytes.\nB) Wrong: Plasma cells make antibodies.\nC) Correct: Myofibroblasts secrete collagen AND contain actin/myosin to contract healing wounds.\nD) Wrong: Mast cells mediate allergy.\nE) Wrong: Killer cells are cytotoxic lymphocytes.\nKey concept: Myofibroblasts pull wound edges together.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Example of a muscle with bipennate arrangement of fibers:",
    "options": [
      "Sartorius",
      "Rectus femoris",
      "Flexor pollicis longus",
      "Digastric",
      "Risorius"
    ],
    "answer": 1,
    "explanation": "A) Wrong: Sartorius is parallel/strap-like.\nB) Correct: Rectus femoris fibers attach on both sides of a central tendon like a feather.\nC) Wrong: Flexor pollicis longus is unipennate.\nD) Wrong: Digastric has two bellies in series.\nE) Wrong: Risorius is a thin parallel facial muscle.\nKey concept: Bipennate = feather-shaped (rectus femoris).",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "One of the following is NOT a lymphoid organ:",
    "options": [
      "Adrenal gland",
      "Peyer's patches of ileum",
      "Spleen",
      "Thymus",
      "Tonsil"
    ],
    "answer": 0,
    "explanation": "A) Correct: Adrenal is an endocrine gland (catecholamines, cortisol, aldosterone).\nB) Wrong: Peyer’s patches are gut-associated lymphoid tissue (MALT).\nC) Wrong: Spleen is a secondary lymphoid organ.\nD) Wrong: Thymus is a primary lymphoid organ.\nE) Wrong: Tonsil is a secondary lymphoid organ.\nKey concept: Adrenal = endocrine, not lymphoid.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Afferent lymphatics reaching the lymph node enter the:",
    "options": [
      "Medullary sinus",
      "Paracortical sinus",
      "Perinodular sinus",
      "Subcapsular sinus",
      "Trabecular sinus"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Medullary sinuses are near the exit/hilum.\nB) Wrong: Deep cortical/paracortical zone is downstream.\nC) Wrong: Not the initial entry space.\nD) Correct: Afferent vessels pierce the convex capsule straight into the subcapsular (marginal) sinus.\nE) Wrong: Trabecular (cortical) sinuses carry lymph inward from the subcapsular sinus.\nKey concept: Flow: Afferent → Subcapsular → Trabecular → Medullary → Efferent.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Reticular connective tissue is present in which of the following?",
    "options": [
      "Aponeurosis",
      "Basement membrane",
      "Ligaments",
      "Lymph node (and spleen, bone marrow)",
      "Tendon"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Aponeurosis is dense regular CT.\nB) Wrong: Basement membrane is specialized ECM (type IV collagen/laminin).\nD) Correct: Spleen red/white pulp uses a type III collagen reticular meshwork.\nE) Wrong: Tendon is dense regular CT.\nKey concept: Reticular CT (Type III collagen) forms the soft sponge of spleen, lymph nodes, and marrow.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Which organ is included as a primary lymphoid organ?",
    "options": [
      "Kidney",
      "Lymph node",
      "Spleen",
      "Thymus",
      "Tonsil"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Kidney is renal/excretory.\nB) Wrong: Lymph node is secondary.\nC) Wrong: Spleen is secondary.\nD) Correct: Thymus (and bone marrow) are the two primary lymphoid organs.\nE) Wrong: Tonsil is secondary.\nKey concept: Primary = Bone marrow + Thymus.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  },
  {
    "stem": "Lymphoid organ with lymphatic nodules covered by stratified squamous non-keratinized epithelium:",
    "options": [
      "Thymus",
      "Lymph node",
      "Spleen",
      "Palatine tonsil",
      "Tubal tonsil"
    ],
    "answer": 3,
    "explanation": "A) Wrong: Thymus has a connective-tissue capsule and Hassall’s corpuscles.\nB) Wrong: Lymph node has a dense capsule and subcapsular sinus.\nC) Wrong: Spleen has a mesothelial-covered capsule and red/white pulp.\nD) Correct: Palatine tonsils are lined by oral stratified squamous non-keratinized epithelium dipping into deep crypts.\nE) Wrong: Tubal/pharyngeal tonsils carry respiratory epithelium.\nKey concept: Tonsillar crypts + stratified squamous non-keratinized epithelium = palatine tonsil.",
    "difficulty": "Medium",
    "subject": "KMU Block A"
  }
];
