// GMC (Gomal Medical College, MTI D.I. Khan) Block A, 1st Year MBBS - RED paper, 2023,
// 120 MCQs from 'GMC Block A 2023 - Solved MCQs with Explanations'.
// Answers and explanations are taken from the guide. Q.91 and Q.110 are printed with only
// four options (the source skips letter d); scan notes like '(printed as ...)' are kept verbatim.
const GMC_2023_A = [
 {
  "stem": "10 mL of 0.1 N NaOH are added to 10 mL of 0.1 N HCl. What will be the pH of this mixture?",
  "options": [
   "14",
   "13",
   "7.00 (neutral; misprinted as 2.00)",
   "01",
   "00"
  ],
  "answer": 2,
  "explanation": "A) Wrong: pH 14 would require excess strong base alone (no acid).\nB) Wrong: pH 13 likewise needs unneutralised 0.1 N base.\nC) Correct: Equal volumes and equal normalities of a strong acid (HCl) and strong base (NaOH) completely neutralize each other, producing NaCl + H2O at pH 7.0.\nD) Wrong: pH 1 would be the acid alone unneutralised.\nE) Wrong: pH 0 needs 1 N strong acid.\nKey concept: Equal volumes × equal normalities of strong acid and base neutralise exactly → NaCl + water, pH 7.00 (the printed 2.00 is a misprint per the bank note). Memory trick: Equal N × equal V: acid and base cancel to pH 7.",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "HCO3−/H2CO3 is an important blood buffer. What is the pKa of H2CO3 in plasma?",
  "options": [
   "6.1",
   "6.2",
   "6.3",
   "6.8",
   "10.2"
  ],
  "answer": 0,
  "explanation": "A) Correct: The effective pKa of the carbonic acid/bicarbonate buffer system in human plasma at 37 °C is 6.1.\nB) Wrong: 6.2 is a distractor increment, not plasma carbonic acid's pKa.\nC) Wrong: 6.3 likewise off.\nD) Wrong: 6.8 is near intracellular/protein values, not H2CO3's plasma pKa.\nE) Wrong: 10.2 is the carbonate (CO3^2−) second dissociation territory.\nKey concept: pKa of H2CO3/HCO3− in plasma at 37 °C is 6.1 (Henderson–Hasselbalch anchor: 6.1 + log 20 = 7.4). Memory trick: Bicarbonate pKa = 6.1 (blood's buffer anchor).",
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
  "explanation": "A) Correct: Excess circulating plasma proteins (especially IgM paraproteins) dramatically increase blood viscosity.\nB) Wrong: Phosphosphingosides (sphingomyelin) do not thicken plasma pathologically.\nC) Wrong: Hyaluronic acid thickens joint fluid, not plasma viscosity syndrome.\nD) Wrong: Chondroitin sulphate is cartilage GAG.\nE) Wrong: Lecithins at high concentration do not create hyperviscosity syndrome.\nKey concept: Hyperviscosity comes from excess plasma PROTEIN (IgM paraprotein in Waldenström) — blurred vision, bleeding, neurology; plasmapheresis treats it. Memory trick: Thick plasma = too much protein (IgM thickest).",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Surfactant present in the lungs for their normal function is:",
  "options": [
   "Dipalmitoyl lecithin",
   "Cephalin",
   "Lysolecithin",
   "Plasmalogen",
   "Phosphatidic acid"
  ],
  "answer": 0,
  "explanation": "A) Correct: Dipalmitoyl phosphatidylcholine (dipalmitoyl lecithin) is the primary phospholipid reducing alveolar surface tension.\nB) Wrong: Cephalin (phosphatidylethanolamine) is a membrane lipid, not surfactant's active agent.\nC) Wrong: Lysolecithin is a detergent-like phospholipase product (haemolytic), not surfactant.\nD) Wrong: Plasmalogen is myelin/heart ether lipid.\nE) Wrong: Phosphatidic acid is a synthesis intermediate, not the surface film former.\nKey concept: Lung surfactant's active lipid is DIPALMITOYL LECITHIN (DPPC), lowering alveolar surface tension (type II pneumocytes). Memory trick: Dipalmitoyl lecithin = surfactant.",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Na+-glucose transport is an example of:",
  "options": [
   "Facilitated diffusion",
   "ATP-driven active transport",
   "Symport",
   "Antiport",
   "Simple diffusion"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Facilitated diffusion is passive carrier transport (GLUT), not Na+-coupled uphill glucose entry.\nB) Wrong: 'ATP-driven active transport' would be a pump hydrolysing ATP directly (this is SECONDARY active via Na+ gradient — and its specific name is symport).\nC) Correct: SGLT cotransporters move Na+ and glucose in the same direction (symport) via secondary active transport.\nD) Wrong: Antiport exchanges in OPPOSITE directions (Na+/H+), not same-direction co-carriage.\nE) Wrong: Simple diffusion cannot move polar glucose across membranes usefully.\nKey concept: Na+-glucose cotransport is SYMPORT (same direction) — SGLT in gut/kidney, riding the Na+ gradient (secondary active; flozins block it). Memory trick: Sodium and glucose ride together: symport.",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Ribulose is a:",
  "options": [
   "Ketotetrose",
   "Aldotetrose",
   "Ketopentose",
   "Aldopentose",
   "Ketotriose"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Ketotetrose has 4 carbons (erythrulose).\nB) Wrong: Aldotetrose is a 4-carbon aldehyde sugar (erythrose).\nC) Correct: Ribulose is a 5-carbon sugar (pentose) containing a ketone functional group (ketopentose).\nD) Wrong: Aldopentose is ribose (aldehyde), ribulose's cousin.\nE) Wrong: Ketotriose is dihydroxyacetone (3 carbons).\nKey concept: Ribulose is a KETOPENTOSE (5 carbons, ketone at C-2) — HMP shunt intermediate (ribulose-5-phosphate). Memory trick: Ribulose: 5 carbons with a ketone (ketopentose).",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "The most important C-4 epimer of glucose is:",
  "options": [
   "Galactose",
   "Fructose",
   "Arabinose",
   "Xylose",
   "Mannose"
  ],
  "answer": 0,
  "explanation": "A) Correct: Galactose differs from glucose only in the configuration of the –OH group at carbon 4 (C-4 epimer). Mannose is the C-2 epimer.\nB) Wrong: Fructose is a ketohexose, not an epimer of glucose (different carbonyl class).\nC) Wrong: Arabinose is a pentose (5 carbons), not a glucose epimer.\nD) Wrong: Xylose is another pentose.\nE) Wrong: Mannose is glucose's C-2 epimer, not C-4.\nKey concept: GALACTOSE is glucose's C-4 epimer (OH flipped at carbon 4; mannose flips C-2). Memory trick: Galactose flips carbon 4; mannose flips carbon 2.",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Keratan sulphate is found in abundance in:",
  "options": [
   "Heart muscle",
   "Liver",
   "Adrenal cortex",
   "Cornea"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Heart muscle contains other GAGs but keratan's abundance site is cornea/cartilage.\nB) Wrong: Liver is rich in heparan-type GAG turnover, not keratan abundance.\nC) Wrong: Adrenal cortex is steroidogenic, not keratan-rich.\nD) Correct: Keratan sulfate is a major glycosaminoglycan of the cornea (helping maintain transparency) and cartilage.\nKey concept: KERATAN sulfate abounds in the CORNEA (maintaining transparency, with cartilage) — the only GAG without uronic acid. Memory trick: Keratan keeps the cornea clear.",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "A polysaccharide used as plasma expander is:",
  "options": [
   "Dextrin",
   "Dextran",
   "Cellulose",
   "Amylose",
   "Heparin"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Dextrin is a starch-digestion fragment, not an infused expander.\nB) Correct: Dextran is used clinically as a plasma volume expander because of its high oncotic pressure and slow renal excretion.\nC) Wrong: Cellulose is indigestible plant fibre.\nD) Wrong: Amylose is plant starch (digested, not infused).\nE) Wrong: Heparin is an ANTICOAGULANT GAG, not a volume expander.\nKey concept: DEXTRAN (bacterial glucose polymer) is the polysaccharide plasma expander (colloid oncotic effect). Memory trick: Dextran expands plasma volume.",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Clinical consequence of α1-antitrypsin deficiency is:",
  "options": [
   "Jaundice",
   "Pulmonary emphysema",
   "Liver cirrhosis",
   "Gout",
   "Cystic fibrosis"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Jaundice can occur from liver disease in AAT deficiency, but the classic clinical consequence keyed is lung.\nB) Correct: Although it can also cause liver disease, the classic primary clinical consequence tested is panacinar pulmonary emphysema.\nC) Wrong: Liver cirrhosis IS a consequence (polymerised AAT in hepatocytes) but the sheet labels emphysema the classic primary consequence.\nD) Wrong: Gout is purine/urate disease, unrelated.\nE) Wrong: Cystic fibrosis is CFTR chloride channel disease.\nKey concept: Alpha-1 antitrypsin deficiency's classic consequence is PANACINAR PULMONARY EMPHYSEMA (unopposed neutrophil elastase; liver disease is the second hit). Memory trick: No antitrypsin: elastase eats lungs (emphysema).",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "C-Reactive Protein falls into the category of which of the following proteins?",
  "options": [
   "Transport protein",
   "Clotting protein",
   "Acute phase protein",
   "Immunoglobulin",
   "Histone"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Transport proteins carry cargo (albumin, transferrin) — CRP's category is functional class, acute phase.\nB) Wrong: Clotting proteins (fibrinogen etc.) form clots; CRP opsonises/marks inflammation.\nC) Correct: CRP is synthesized by the liver in response to IL-6 and rises rapidly during acute inflammation or infection.\nD) Wrong: Immunoglobulins are antibodies (gamma globulins) — CRP is not an antibody.\nE) Wrong: Histones package DNA in nuclei, unrelated.\nKey concept: C-reactive protein is an ACUTE PHASE protein (liver, IL-6-driven) rising sharply in inflammation/infection (pentraxin opsonin). Memory trick: CRP = acute phase reactant (inflammation's thermometer).",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Which of the following plasma proteins is NOT involved in iron homeostasis?",
  "options": [
   "Haptoglobin",
   "Transferrin",
   "Ferritin",
   "Ceruloplasmin (primarily copper transport; also ferroxidase)",
   "Hemosiderin"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Haptoglobin binds free haemoglobin (iron/heme salvage) — involved.\nB) Wrong: Transferrin is THE iron transporter — involved.\nC) Wrong: Ferritin stores iron — involved.\nD) Correct: Transferrin, ferritin, hemosiderin, and haptoglobin (binds free Hb) are directly tied to iron/heme handling; ceruloplasmin is primarily a copper-carrying protein.\nE) Wrong: Hemosiderin stores iron (aggregated ferritin) — involved.\nKey concept: NOT an iron protein per the sheet: CERULOPLASMIN is primarily the COPPER transporter (its ferroxidase activity assists iron loading, hence the sheet's parenthetical) — the least iron-specific option. Memory trick: Ceruloplasmin carries copper (others carry/store iron).",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Plasminogen is synthesized in the:",
  "options": [
   "Skin",
   "Kidney / Stomach",
   "Liver",
   "Intestine",
   "Spleen"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Skin makes vitamin D/keratin, not plasminogen.\nB) Wrong: 'Kidney/stomach' produce uPA-type activators locally, not the plasminogen bulk.\nC) Correct: Like most clotting and fibrinolytic factors, plasminogen is synthesized primarily by hepatocytes in the liver.\nD) Wrong: Intestine absorbs nutrients; no plasminogen synthesis.\nE) Wrong: Spleen filters blood/lymphoid, not factor synthesis.\nKey concept: Plasminogen is synthesised in the LIVER (like most clotting/fibrinolytic proteins). Memory trick: Liver brews plasminogen (and most factors).",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Coproporphyrinogen oxidase deficiency causes which porphyria?",
  "options": [
   "Acute intermittent porphyria",
   "Congenital erythropoietic porphyria",
   "Hereditary coproporphyria",
   "Porphyria cutanea tarda",
   "None of the above"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Acute intermittent porphyria = porphobilinogen deaminase deficiency.\nB) Wrong: Congenital erythropoietic porphyria = uroporphyrinogen III synthase deficiency.\nC) Correct: Deficiency of coproporphyrinogen oxidase leads to hereditary coproporphyria, characterized by acute neurovisceral attacks and photosensitivity.\nD) Wrong: Porphyria cutanea tarda = uroporphyrinogen decarboxylase deficiency.\nE) Wrong: 'None' fails — hereditary coproporphyria is exact.\nKey concept: Coproporphyrinogen oxidase deficiency causes HEREDITARY COPROPORPHYRIA (attacks + photosensitivity). Memory trick: Match the missing enzyme to its porphyria name (copro → coproporphyria).",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Porphyrins contain four pyrrole rings joined together through:",
  "options": [
   "Hydrogen bonds",
   "Methenyl (methine) bridges",
   "Covalent bonds",
   "Disulfide linkages",
   "Phosphodiester linkages"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Hydrogen bonds hold DNA bases/protein folds, not porphyrin's covalent macrocycle links.\nB) Correct: The four pyrrole rings of a porphyrin macrocycle are linked by four methenyl (=CH–) bridges.\nC) Wrong: 'Covalent bonds' is too generic — the specific bridge named is methenyl (methine).\nD) Wrong: Disulfide linkages join protein cysteines, absent here.\nE) Wrong: Phosphodiester linkages join nucleotides.\nKey concept: Four pyrrole rings are joined by METHENYL (methine, =CH–) bridges into the porphyrin macrocycle of heme. Memory trick: Methine bridges stitch the pyrrole ring.",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Edema can occur when:",
  "options": [
   "Plasma Na and Cl are decreased",
   "Plasma Na and Cl are increased",
   "Plasma proteins are decreased",
   "Plasma proteins are increased",
   "Plasma urea is low"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Decreased Na/Cl (hypotonic losses) does not itself drive oedema by Starling forces.\nB) Wrong: Increased plasma Na/Cl expands volume via ADH/RAAS but the listed Starling mechanism keyed is protein fall.\nC) Correct: Hypoproteinemia (especially hypoalbuminemia) lowers plasma oncotic pressure, allowing fluid to shift into the interstitial space.\nD) Wrong: INCREASED plasma proteins RAISE oncotic pressure, retaining fluid (anti-oedema).\nE) Wrong: Low plasma urea (liver failure may coexist) is not the Starling driver asked.\nKey concept: Oedema occurs when plasma PROTEINS decrease (hypoalbuminaemia → low oncotic pressure → fluid leaks to interstitium: nephrotic syndrome, malnutrition, liver failure). Memory trick: Low albumin, leaky balance: oedema.",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Which of the following immunoglobulins can cross the placenta?",
  "options": [
   "IgM",
   "IgA",
   "IgE",
   "IgG",
   "IgD"
  ],
  "answer": 3,
  "explanation": "A) Wrong: IgM is too large (pentamer) to cross placenta.\nB) Wrong: IgA is secretory (milk/mucosa), not transplacental.\nC) Wrong: IgE is trace allergy antibody, not transferred.\nD) Correct: IgG is the only immunoglobulin class transported across the placenta (via FcRn receptors) to provide passive immunity to the fetus.\nE) Wrong: IgD is a B-cell surface receptor, not transferred.\nKey concept: Only IgG crosses the placenta (FcRn transport), giving newborn passive immunity (and, when anti-D, haemolytic disease). Memory trick: IgG crosses (G = gestation).",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Which immunoglobulin class is the reaginic antibody?",
  "options": [
   "IgA",
   "IgG",
   "IgE",
   "IgM",
   "IgD"
  ],
  "answer": 2,
  "explanation": "A) Wrong: IgA is the secretory antibody.\nB) Wrong: IgG is the systemic/secondary antibody (called precipitins historically).\nC) Correct: IgE is known as reaginic antibody and mediates immediate allergic reactions and defense against helminths.\nD) Wrong: IgM is the primary-response agglutinator.\nE) Wrong: IgD is the naive B-cell receptor.\nKey concept: The REAGINIC antibody is IgE (reagins of allergy — mast-cell-bound, anaphylaxis/asthma/hay fever). Memory trick: Reagin = IgE (allergy's antibody).",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Sulpha drugs interfere with bacterial synthesis of:",
  "options": [
   "Vitamin E",
   "Coenzyme A",
   "Lipoate",
   "Vitamin D",
   "Tetrahydrofolate"
  ],
  "answer": 4,
  "explanation": "A) Wrong: Vitamin E synthesis is not a bacterial folate-pathway target of sulpha drugs.\nB) Wrong: Coenzyme A derives from pantothenate (B5).\nC) Wrong: Lipoate is a separate cofactor (PDH complex).\nD) Wrong: Vitamin D is sterol-derived, unrelated.\nE) Correct: Sulfonamides are structural analogs of PABA that competitively inhibit bacterial dihydropteroate synthase, blocking folate/tetrahydrofolate synthesis.\nKey concept: Sulpha drugs (PABA analogues) block bacterial TETRAHYDROFOLATE synthesis (dihydropteroate synthase) — humans eat folate, bacteria must make it (selective toxicity; trimethoprim hits the next step). Memory trick: Sulfonamides starve bacteria of folate.",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Consumption of excessive raw egg white can block the absorption of:",
  "options": [
   "Pyridoxine",
   "Biotin",
   "Thiamine",
   "Lipoic acid",
   "Ascorbic acid"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Pyridoxine (B6) absorption is not avidin-blocked (its deficiency comes from isoniazid/diets).\nB) Correct: Raw egg whites contain avidin, a glycoprotein that tightly binds biotin (vitamin B7) and prevents its intestinal absorption.\nC) Wrong: Thiamine deficiency follows polished rice/alcohol, not egg white.\nD) Wrong: Lipoic acid is synthesised endogenously (cofactor), not egg-blocked.\nE) Wrong: Ascorbic acid (vitamin C) is diet/water-soluble, unrelated to avidin.\nKey concept: Raw egg white's avidin blocks BIOTIN (B7) absorption (cooking denatures avidin). Memory trick: Avidin in raw white binds biotin.",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Which vitamin provides the cofactor for transamination of amino acids?",
  "options": [
   "Folate",
   "Niacin",
   "Riboflavin",
   "Thiamin",
   "Vitamin B6"
  ],
  "answer": 4,
  "explanation": "A) Wrong: Folate carries one-carbon units (purine synthesis).\nB) Wrong: Niacin builds NAD/NADP redox carriers.\nC) Wrong: Riboflavin builds FAD/FMN (redox).\nD) Wrong: Thiamin (TPP) serves decarboxylases.\nE) Correct: Pyridoxal phosphate (PLP), the active form of vitamin B6, is the essential coenzyme for all aminotransferases (transaminases).\nKey concept: Transamination's cofactor is VITAMIN B6 (pyridoxal phosphate) — ALT/AST and all aminotransferases. Memory trick: B6 moves amino groups (transamination).",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Which vitamin provides the cofactor for reduction reactions in fatty acid synthesis?",
  "options": [
   "Folate",
   "Niacin (NADPH)",
   "Riboflavin",
   "Thiamine",
   "Vitamin B6"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Folate is one-carbon carrier, not the reductive currency of lipogenesis.\nB) Correct: Fatty acid synthesis uses NADPH (derived from niacin/vitamin B3) as its reducing equivalent.\nC) Wrong: Riboflavin's FAD serves oxidation (beta-oxidation), not synthesis reduction here.\nD) Wrong: Thiamine's TPP decarboxylates.\nE) Wrong: Vitamin B6 serves transamination/decarboxylation of amino acids.\nKey concept: Fatty acid synthesis is reduced by NADPH, whose vitamin parent is NIACIN (B3) (NADP+ from NAD+ via kinase; NADPH from HMP shunt). Memory trick: Synthesis burns NADPH (niacin's coin).",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "A deficiency of which vitamin is associated with neural tube defects?",
  "options": [
   "Thiamine",
   "Niacin",
   "Riboflavin",
   "Folic acid",
   "Biotin"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Thiamine deficiency gives beriberi/Wernicke.\nB) Wrong: Niacin deficiency gives pellagra.\nC) Wrong: Riboflavin deficiency gives cheilosis/photophobia.\nD) Correct: Maternal folate (vitamin B9) deficiency during early pregnancy significantly increases the risk of neural tube defects (e.g., spina bifida, anencephaly).\nE) Wrong: Biotin deficiency gives dermatitis/alopecia (avidin/antibiotics).\nKey concept: Neural tube defects follow FOLIC ACID deficiency (periconceptional supplementation prevents spina bifida/anencephaly). Memory trick: Folate closes the neural tube.",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Sickle cell anemia is characterized by all of the following EXCEPT:",
  "options": [
   "Presence of Hb-S",
   "Hyperbilirubinemia",
   "Normocytic red blood cell",
   "Increased osmotic fragility",
   "None of the above"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Presence of Hb-S is TRUE (defining feature).\nB) Wrong: Hyperbilirubinemia is TRUE (chronic haemolysis).\nC) Wrong: Normocytic red cells (between crises) is generally TRUE (reticulocytosis can raise MCV slightly).\nD) Correct: Sickle cells have decreased osmotic fragility; increased osmotic fragility is characteristic of hereditary spherocytosis.\nE) Wrong: 'None of the above' fails because D is false.\nKey concept: EXCEPT increased osmotic fragility — sickle cells have DECREASED fragility (increased fragility = hereditary spherocytosis). Memory trick: Sickle cells resist bursting; spherocytes burst easily.",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "The iron in heme is linked to the globin through:",
  "options": [
   "Lysine",
   "Arginine",
   "Valine",
   "Histidine",
   "Glycine"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Lysine residues coordinate in some proteins but heme's globin link is histidine.\nB) Wrong: Arginine is not the proximal ligand.\nC) Wrong: Valine E11 guards the distal pocket (HbS mutates beta-6 GLUTAMATE, different site).\nD) Correct: The ferrous iron (Fe2+) of heme coordinates directly with the proximal histidine residue (F8) of the globin chain.\nE) Wrong: Glycine does not coordinate iron.\nKey concept: Heme iron (Fe2+) links to globin via the proximal HISTIDINE (F8) — the fifth coordination bond (O2 takes the sixth). Memory trick: Histidine holds the iron (proximal F8).",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Biochemical indication of vitamin B12 deficiency can be obtained by measuring urinary excretion of:",
  "options": [
   "Pyruvic acid",
   "Lactic acid",
   "Malic acid",
   "Methylmalonic acid",
   "None of the above"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Pyruvic acid rises in thiamine deficiency (PDH block).\nB) Wrong: Lactic acid rises with pyruvate shunting (B1 deficiency/anaerobiosis).\nC) Wrong: Malic acid is a Krebs intermediate, not a B12 marker.\nD) Correct: Vitamin B12 is required by methylmalonyl-CoA mutase. Deficiency leads to accumulation and urinary excretion of methylmalonic acid (MMA).\nE) Wrong: 'None' fails — methylmalonic acid is the marker.\nKey concept: B12 deficiency blocks methylmalonyl-CoA mutase, so METHYLMALONIC ACID accumulates in urine (distinguishes B12 from folate deficiency, where only homocysteine rises). Memory trick: Urine methylmalonate flags B12 deficiency specifically.",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "A sugar mill worker wears earplugs in a noisy environment to prevent hearing loss. Level of",
  "options": [
   "Primary prevention",
   "Primordial prevention",
   "Quaternary prevention",
   "Secondary prevention",
   "Tertiary prevention"
  ],
  "answer": 0,
  "explanation": "A) Correct: Specific protection (like earplugs, vaccines, condoms) against disease or injury before it occurs is primary prevention.\nB) Wrong: Primordial prevention stops RISK FACTORS from emerging (e.g., discouraging smoking culture) — earplugs against an existing hazard are specific protection (primary).\nC) Wrong: Quaternary prevention limits over-medicalisation harm — unrelated.\nD) Wrong: Secondary prevention is early detection/treatment (screening).\nE) Wrong: Tertiary prevention limits damage/rehabilitates after disease.\nKey concept: Earplugs preventing noise-induced hearing loss = PRIMARY prevention (specific protection before disease). Memory trick: Protect before it happens = primary prevention.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Which infection are customers likely to contract from a barber reusing the same blade?",
  "options": [
   "Hepatitis A",
   "Hepatitis B",
   "Hepatitis E",
   "Enteric fever",
   "Dysentery"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Hepatitis A is faeco-oral (food/water), not blade-borne.\nB) Correct: Hepatitis B virus is blood-borne and highly transmissible via contaminated razors and sharp instruments.\nC) Wrong: Hepatitis E is also faeco-oral (waterborne).\nD) Wrong: Enteric (typhoid) fever is faeco-oral Salmonella.\nE) Wrong: Dysentery is faeco-oral (Shigella/amoeba).\nKey concept: Reused barber blades transmit blood-borne HEPATITIS B (highly infectious via sharps; also C/HIV risk). Memory trick: Blades carry hepatitis B (blood-borne).",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Vaccination is included in which type of prevention?",
  "options": [
   "Primary prevention",
   "Primordial prevention",
   "Quaternary prevention",
   "Secondary prevention",
   "Tertiary prevention"
  ],
  "answer": 0,
  "explanation": "A) Correct: Immunization provides specific protection against infection prior to disease onset, making it primary prevention.\nB) Wrong: Primordial prevention prevents risk-factor emergence at population level.\nC) Wrong: Quaternary prevention guards against over-treatment harm.\nD) Wrong: Secondary prevention is screening/early treatment.\nE) Wrong: Tertiary is rehabilitation/damage limitation.\nKey concept: Vaccination is PRIMARY prevention (specific protection inducing immunity before disease). Memory trick: Vaccines protect first: primary prevention.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "In the ABO system, blood group \"O\" is characterized by:",
  "options": [
   "Presence of antigen O",
   "Presence of both antigen A and antigen B",
   "Absence of both antigen A and antigen B",
   "Presence of antigen A & absence of antigen B",
   "Presence of antigen B"
  ],
  "answer": 2,
  "explanation": "A) Wrong: There is no 'antigen O' (O denotes ABSENCE of A/B antigens).\nB) Wrong: Both antigens present is group AB.\nC) Correct: Group O red cells lack both A and B surface antigens (they carry only the H antigen), and serum contains both anti-A and anti-B antibodies.\nD) Wrong: A present/B absent is group A.\nE) Wrong: Presence of antigen B alone is group B.\nKey concept: Group O = absence of BOTH A and B antigens on red cells (H antigen only; anti-A + anti-B in serum). Memory trick: O means zero A/B antigens.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Red cell indices in iron deficiency anemia are:",
  "options": [
   "Macrocytic",
   "Microcytic",
   "Microcytic, hypochromic",
   "Hyperchromic",
   "Normocytic"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Macrocytic is B12/folate deficiency.\nB) Wrong: 'Microcytic' alone is incomplete (the full index description includes hypochromia).\nC) Correct: Iron deficiency reduces hemoglobin synthesis, producing small (microcytic), pale (hypochromic) RBCs.\nD) Wrong: 'Hyperchromic' is not a standard iron-deficiency descriptor (MCHC falls — hypochromic).\nE) Wrong: Normocytic fits anaemia of chronic disease/acute loss.\nKey concept: Iron deficiency indices: MICROCYTIC, HYPOCHROMIC (low MCV, low MCH/MCHC, high RDW). Memory trick: Iron deficiency: small and pale (microcytic hypochromic).",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Which one of the following anemias is inherited?",
  "options": [
   "Iron deficiency anemia",
   "Megaloblastic anemia",
   "Folic acid deficiency",
   "Aplastic anemia",
   "Fanconi anemia"
  ],
  "answer": 4,
  "explanation": "A) Wrong: Iron deficiency is acquired (diet/loss), not inherited.\nB) Wrong: Megaloblastic anaemia (B12/folate) is nutritional/acquired (except rare inborn errors).\nC) Wrong: Folic acid deficiency is acquired/dietary.\nD) Wrong: Aplastic anaemia is usually acquired (drugs/radiation); its inherited form is the next option.\nE) Correct: Fanconi anemia is a rare autosomal recessive inherited bone marrow failure syndrome.\nKey concept: FANCONI anemia is the INHERITED aplastic anaemia (autosomal recessive DNA-repair defect: marrow failure, congenital anomalies, cancer risk). Memory trick: Fanconi = inherited marrow failure.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Which necrosis is related with tuberculosis?",
  "options": [
   "Caseous necrosis",
   "Liquefaction necrosis",
   "Fat necrosis",
   "Fibrinoid necrosis"
  ],
  "answer": 0,
  "explanation": "A) Correct: Tuberculous granulomas classically undergo caseous (\"cheese-like\") necrosis.\nB) Wrong: Liquefaction necrosis belongs to brain infarcts/abscesses.\nC) Wrong: Fat necrosis hits pancreas/breast (saponification).\nD) Wrong: Fibrinoid necrosis marks immune vessel injury (vasculitis).\nKey concept: Tuberculosis causes CASEOUS (cheese-like) necrosis at granuloma centres. Memory trick: TB = caseous (cheesy) necrosis.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Which necrosis can occur in brain tissue?",
  "options": [
   "Caseous necrosis",
   "Liquefaction necrosis",
   "Fat necrosis",
   "Fibrinoid necrosis"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Caseous is TB granulomas.\nB) Correct: Ischemic infarction of the CNS (brain) uniquely undergoes liquefactive necrosis.\nC) Wrong: Fat necrosis is pancreatic/breast enzyme injury.\nD) Wrong: Fibrinoid is vessel-wall immune injury.\nKey concept: Brain infarcts undergo LIQUEFACTION necrosis (digestive enzymes liquefy tissue → cystic cavity). Memory trick: Brain melts: liquefactive necrosis.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Which of the following is NOT considered a cause of hemolytic anemia?",
  "options": [
   "Genetic mutations",
   "Autoimmune disorders",
   "Drug reactions",
   "Nutritional deficiencies",
   "Hypertension"
  ],
  "answer": 4,
  "explanation": "A) Wrong: Genetic mutations (G6PD, spherocytosis) DO cause haemolysis.\nB) Wrong: Autoimmune disorders DO cause haemolytic anaemia (AIHA).\nC) Wrong: Drug reactions DO cause haemolysis (immune/oxidative).\nD) Wrong: Nutritional deficiencies (B12: ineffective erythropoiesis/haemolysis component) are listed causes in the source canon.\nE) Correct: Systemic hypertension itself does not cause hemolytic anemia (unlike malignant/microangiopathic states or intrinsic/immune causes).\nKey concept: NOT a cause: HYPERTENSION by itself does not haemolyse red cells (microangiopathic haemolysis needs malignant hypertension/TTP-type vessel injury, not ordinary hypertension). Memory trick: Ordinary hypertension doesn't burst red cells.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Which laboratory test is most commonly used to diagnose autoimmune hemolytic anemia?",
  "options": [
   "Complete blood count (CBC)",
   "Liver function test (LFT)",
   "Renal function test (RFT)",
   "Coombs test",
   "Lipid profile"
  ],
  "answer": 3,
  "explanation": "A) Wrong: CBC shows anaemia/reticulocytes but cannot prove AUTOIMMUNE mechanism.\nB) Wrong: LFTs may show bilirubin/LDH changes, not the diagnostic test.\nC) Wrong: RFTs are irrelevant to AIHA diagnosis.\nD) Correct: The direct Coombs (antiglobulin) test detects antibodies or complement bound to the surface of red blood cells.\nE) Wrong: Lipid profile has no role.\nKey concept: Autoimmune haemolytic anaemia is diagnosed by the (direct) COOMBS test — detecting antibody/complement coating the patient's red cells. Memory trick: Coombs catches antibodies sitting on red cells.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Which of the following is TRUE about the blood-brain barrier?",
  "options": [
   "Endothelial cells have slit junctions",
   "Ionized or polar drugs cross easily",
   "Drugs cannot cross through specific transporters",
   "Lipid-soluble drugs readily cross the blood-brain barrier",
   "Capillary structure is similar to liver and spleen"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Brain endothelium has TIGHT junctions (no slits) — fenestrated/slit belongs to glomerulus/liver.\nB) Wrong: Ionised/polar drugs cross POORLY (that's the barrier's point).\nC) Wrong: Specific transporters DO exist (GLUT1, efflux P-glycoprotein) — 'cannot cross through transporters' is false.\nD) Correct: Tight junctions between brain capillary endothelial cells restrict polar molecules; only small, lipophilic (lipid- soluble) drugs diffuse across freely.\nE) Wrong: Liver/spleen capillaries are fenestrated/sinusoidal (leaky) — brain capillaries are the opposite.\nKey concept: Lipid-soluble drugs readily cross the blood–brain barrier (tight-junction endothelium over astrocyte feet passes lipophiles, blocks polar drugs). Memory trick: BBB lets fat-soluble through, keeps polar out.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "All of the following are dietary deficiencies causing nutritional anemia EXCEPT:",
  "options": [
   "Vitamin B12",
   "Folic acid",
   "Vitamin D",
   "Iron",
   "Both A & C"
  ],
  "answer": 2,
  "explanation": "A) Wrong: B12 deficiency DOES cause nutritional (megaloblastic) anaemia.\nB) Wrong: Folic acid deficiency DOES cause megaloblastic anaemia.\nC) Correct: Vitamin D regulates calcium/phosphate metabolism and bone health; deficiency causes rickets/osteomalacia rather than nutritional anemia.\nD) Wrong: Iron deficiency DOES cause nutritional (microcytic) anaemia.\nE) Wrong: 'Both A & C' fails because A (B12) truly causes anaemia; only C is the exception.\nKey concept: EXCEPT VITAMIN D — its deficiency causes rickets/osteomalacia (calcium/bone), not nutritional anaemia. Memory trick: Vitamin D builds bone, not blood.",
  "difficulty": "Medium",
  "subject": "Biochemistry"
 },
 {
  "stem": "Which transfusion will result in an immediate transfusion reaction?",
  "options": [
   "Type A Rh+ packed cells to an O Rh+ patient",
   "Type A Rh− packed cells to an A Rh+ patient",
   "Type AB Rh− packed cells to an AB Rh+ patient",
   "Type B Rh+ packed cells to a B Rh− patient",
   "Type O Rh− packed cells to an AB Rh+ patient"
  ],
  "answer": 0,
  "explanation": "A) Correct: A group O recipient has preformed anti-A antibodies that will immediately hemolyze transfused Type A red cells.\nB) Wrong: A− into A+ is compatible (same group, negative into positive).\nC) Wrong: AB− into AB+ is compatible (universal-recipient group with Rh− cells).\nD) Wrong: B+ cells into a B− patient risks Rh sensitisation (especially women) but is not the IMMEDIATE (ABO) reaction keyed; the immediate reactor is A.\nE) Wrong: O− into AB+ is the universal-donor-into-universal-recipient safe transfusion.\nKey concept: A cells into an O patient (anti-A + anti-B in O plasma) cause an IMMEDIATE haemolytic transfusion reaction. Memory trick: O recipients reject A blood instantly.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Mother is blood type A (healthy), father is group O, child is O− (O, Rh−). What would you expect?",
  "options": [
   "Erythroblastosis fetalis due to Rh incompatibility",
   "Erythroblastosis fetalis due to ABO incompatibility",
   "The child has no chance of developing HDN",
   "Both A and B",
   "Kernicterus"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Rh HDN needs an Rh− mother with Rh+ baby; here mother is A Rh status unstated but baby is Rh− — cannot be targeted.\nB) Wrong: ABO HDN needs maternal anti-A/B against baby's A/B antigens; the O baby has none.\nC) Correct: The child is group O and Rh-negative, lacking A, B, and D antigens, so maternal antibodies cannot target the child's RBCs.\nD) Wrong: 'Both A and B' fails for the same antigen-absence reasons.\nE) Wrong: Kernicterus (bilirubin brain damage) requires significant haemolysis/jaundice, which cannot arise here.\nKey concept: An O Rh-negative child has NO A, B or D antigens for any maternal antibody to attack — zero chance of haemolytic disease of the newborn. Memory trick: No antigens, no haemolytic disease.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Which blood unit carries the least risk for inducing an immediate transfusion reaction in a B+",
  "options": [
   "Packed Red Cells AB−",
   "Packed Red Cells O+",
   "Whole blood AB+",
   "Whole blood A+",
   "Whole blood O+"
  ],
  "answer": 1,
  "explanation": "A) Wrong: AB− cells carry BOTH A and B antigens — B+ patient's anti-A would attack them; whole/plasma content also worse.\nB) Correct: Group O+ packed RBCs lack A and B antigens (minimal plasma), making them ABO- and Rh-compatible with a B+ recipient.\nC) Wrong: Whole blood AB+ adds AB antigens plus more plasma — riskier.\nD) Wrong: Whole blood A+ carries the A antigen (rejected by anti-A).\nE) Wrong: Whole blood O+ has compatible cells but more plasma (anti-A/B) than packed cells — 'least risk' favours packed O+.\nKey concept: For a B+ patient the least-risk unit is PACKED RED CELLS O+ (no A/B antigens, minimal plasma, Rh-matched). Memory trick: Packed O cells are safest for almost everyone.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Pregnant woman (first child) is AB Rh−, husband is A Rh+. What should be done?",
  "options": [
   "Administer anti-D immunoglobulin to the mother after delivery (and routinely at 28 weeks)",
   "Administer anti-D to child after birth",
   "Administer anti-D to mother right now",
   "Administer anti-D to child if Rh+",
   "Nothing"
  ],
  "answer": 0,
  "explanation": "A) Correct: Standard prophylaxis gives anti-D immunoglobulin (RhoGAM) to unsensitized Rh− mothers after delivery of an Rh+ baby (and at 28 weeks gestation) to prevent sensitization.\nB) Wrong: Anti-D is given to the MOTHER (to clear fetal cells before SHE sensitises), never the child.\nC) Wrong: 'Right now' in a first pregnancy without sensitising event misses the schedule (28 weeks + post-delivery).\nD) Wrong: Anti-D to the CHILD has no role (the child makes no anti-D).\nE) Wrong: 'Nothing' guarantees sensitisation risk with an Rh+ husband/baby.\nKey concept: Rh− unsensitised mother: give ANTI-D IMMUNOGLOBULIN to the MOTHER at 28 weeks and after delivery (of an Rh+ baby) to prevent sensitisation (this answer emphasises post-delivery dosing). Memory trick: Anti-D goes to mother (28 weeks + after birth).",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "21-year-old female, blood type B, needs platelet infusions before surgery. Compatible donor types?",
  "options": [
   "Type A only",
   "Type B only (or AB/B for platelets; best single match is B)",
   "Type A and B",
   "Types B and O",
   "Types O only"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Type A platelets carry anti-B in platelet plasma — mismatched for B patient.\nB) Correct: Type B platelets are the safest exact match because they lack anti-B antibodies and avoid exposing the recipient to incompatible plasma.\nC) Wrong: 'A and B' includes the anti-B-carrying A units (avoid).\nD) Wrong: 'B and O': O platelets carry anti-A AND anti-B plasma — less ideal than pure B.\nE) Wrong: O-only platelets bring anti-B plasma to a B-antigen recipient.\nKey concept: Exact-match TYPE B platelets are safest for a type-B patient (AB is the universal platelet donor, but of the listed choices exact B wins). Memory trick: Match platelets by the patient's own group first.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Which transfusion will result in an immediate transfusion reaction?",
  "options": [
   "O Rh− whole blood to O Rh+ patient",
   "A Rh− whole blood to a B Rh− patient",
   "AB Rh whole blood to AB Rh+ patient",
   "B Rh− whole blood to B Rh+ patient",
   "None of the above"
  ],
  "answer": 1,
  "explanation": "A) Wrong: O− whole blood into O+ has no ABO/Rh cell incompatibility (any plasma anti-A/B diluted; emergency-safe pattern).\nB) Correct: A group B recipient has anti-A antibodies that immediately agglutinate and lyse donor Type A red cells.\nC) Wrong: AB (Rh unspecified) whole blood into AB+ patient: same group, no anti-A/B antibodies in recipient — safe.\nD) Wrong: B− into B+: same group, negative cells into positive patient — compatible.\nE) Wrong: 'None' fails — option B is a true immediate reactor.\nKey concept: A cells into a B patient: the B recipient's anti-A immediately agglutinates/haemolyses type-A red cells — immediate transfusion reaction. Memory trick: B blood carries anti-A (never give B patients A blood).",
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
   "Gain of a control system"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Negative feedback STABILISES homeostasis (the core mechanism).\nB) Correct: Positive feedback destabilizes a system by amplifying deviations from the set point.\nC) Wrong: Redundancy (backup pathways) stabilises systems.\nD) Wrong: Complexity with feedback loops generally supports stability.\nE) Wrong: Higher gain (sensitivity) of negative feedback improves stability/precision.\nKey concept: POSITIVE feedback destabilises homeostasis — it amplifies deviation (useful only in childbirth/clotting-type surges). Memory trick: Positive feedback runs away; negative feedback steadies.",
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
   "Monoglycerides"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Sphingolipids are important (myelin) but minority membrane lipids.\nB) Correct: Phospholipids form the primary structural bilayer of cellular membranes.\nC) Wrong: Cholesterol modulates fluidity as a minority component by count compared with phospholipid bulk.\nD) Wrong: Triglycerides are storage fat, essentially absent from membranes.\nE) Wrong: Monoglycerides are digestion products, not membrane structure.\nKey concept: PHOSPHOLIPIDS are the most abundant membrane lipids, forming the bilayer. Memory trick: Membranes are built of phospholipids.",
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
   "Golgi apparatus"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Nuclei store DNA, not detox.\nB) Wrong: Mitochondria generate ATP (respiration).\nC) Wrong: Lysosomes digest macromolecules (acid hydrolases), not neutralise drugs/toxins as their headline role.\nD) Correct: Peroxisomes detoxify hydrogen peroxide, ethanol, and various xenobiotics.\nE) Wrong: Golgi modifies/packages proteins (SER is the drug-detox ER — the option list's intended detox organelle here is peroxisomes for H2O2/ethanol).\nKey concept: PEROXISOMES neutralise drugs/toxins (catalase destroying H2O2, ethanol oxidation; smooth ER is the other detox site — peroxisome is this sheet's answer). Memory trick: Peroxisomes quench peroxide and toxins.",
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
   "Smooth endoplasmic reticulum"
  ],
  "answer": 0,
  "explanation": "A) Correct: Autophagosomes engulf senescent organelles and fuse with lysosomes for enzymatic recycling.\nB) Wrong: Granular (rough) ER folds synthesised proteins.\nC) Wrong: Mitochondria make ATP; their own turnover is done BY autophagy, not for others.\nD) Wrong: Golgi sorts/ships secretory cargo.\nE) Wrong: Smooth ER synthesises lipids/detoxifies.\nKey concept: Worn-out organelles are delivered to lysosomes inside AUTOPHAGOSOMES (autophagy). Memory trick: Autophagosomes ferry old organelles to lysosomes.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Which statement is true for both pinocytosis and phagocytosis?",
  "options": [
   "Involves the recruitment of actin filaments",
   "Only observed in macrophages and neutrophils",
   "Does not require ATP",
   "Endocytotic vesicles fuse with ribosomes",
   "Occur with the help of ciliary movement"
  ],
  "answer": 0,
  "explanation": "A) Correct: Both forms of endocytosis require ATP and actin-filament polymerization to internalize vesicles.\nB) Wrong: Pinocytosis occurs in virtually ALL cells, not only macrophages/neutrophils.\nC) Wrong: Both DO require ATP (actin-driven membrane work).\nD) Wrong: Endocytotic vesicles fuse with LYSOSOMES/endosomes, not ribosomes.\nE) Wrong: Cilia sweep surfaces (airway mucus), unrelated to endocytosis.\nKey concept: True of both pinocytosis and phagocytosis: they recruit ACTIN filaments (ATP-dependent membrane engulfment). Memory trick: Both 'cytoses' run on actin and ATP.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "The resting potential of a myelinated nerve fiber is primarily dependent on which ion?",
  "options": [
   "Ca2+",
   "K+ (printed as blank box)",
   "HCO3−"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Ca2+ contributes minimally to resting potential (tiny permeability).\nB) Correct: Outward diffusion of potassium (K+) through leak channels is the main determinant of the resting membrane potential.\nC) Wrong: HCO3− contributes little (Cl− more than bicarbonate).\nKey concept: Resting potential is set mainly by K+ leak efflux (toward EK ≈ −90 mV; Na+/K+ ATPase maintains the gradients). Memory trick: Resting voltage is potassium's leak in majority.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Which is a consequence of myelination in large nerve fibers?",
  "options": [
   "Decreased velocity of nerve impulses",
   "Generation of action potential only at the nodes of Ranvier",
   "Increased energy requirements to maintain ion gradients",
   "Increased membrane capacitance",
   "Increased nonselective diffusion of ions"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Myelination SPEEDS conduction (~50×), not slows it.\nB) Correct: Myelin insulates the axon so action potentials jump from node to node (saltatory conduction), greatly increasing speed and saving energy.\nC) Wrong: Myelination REDUCES energy needs (fewer channels/pumps per length).\nD) Wrong: Insulation DECREASES membrane capacitance per internode.\nE) Wrong: Myelin REDUCES nonselective ion diffusion/leak.\nKey concept: Effect of myelination: action potentials are generated ONLY AT NODES OF RANVIER (saltatory conduction), internodes being insulated. Memory trick: Myelin makes the signal jump node to node.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "On the action potential graph, depolarization (ascending limb) is primarily due to:",
  "options": [
   "Inhibition of Na,K-ATPase",
   "Movement of K+ into the cells",
   "Movement of K+ out of the cells",
   "Movement of Na+ into the cells",
   "Movement of Na+ out of the cells"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Pump inhibition slowly runs gradients down — not the upstroke mechanism.\nB) Wrong: K+ influx would hyperpolarise (opposite direction/event).\nC) Wrong: K+ efflux REpolarises (downstroke).\nD) Correct: Rapid opening of voltage-gated Na+ channels drives Na+ into the cell, depolarizing the membrane.\nE) Wrong: Na+ efflux likewise opposes depolarisation.\nKey concept: Depolarisation (AP upstroke) is rapid Na+ INFLUX through voltage-gated Na+ channels (positive feedback until Na+ inactivation). Memory trick: Upstroke: sodium rushes IN.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "On the action potential graph, repolarization (descending limb) is primarily due to:",
  "options": [
   "Inhibition of Na,K-ATPase",
   "Movement of K+ into the cells",
   "Movement of K+ out of the cells",
   "Movement of Na+ into the cells",
   "Movement of Na+ out of the cells"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Pump inhibition is not repolarisation.\nB) Wrong: K+ influx would drive the cell positive (depolarising).\nC) Correct: Opening of voltage-gated K+ channels allows K+ efflux, returning the membrane potential toward resting value.\nD) Wrong: Na+ influx is the depolarising upstroke (already closed by now).\nE) Wrong: Na+ efflux does not occur via these channels.\nKey concept: Repolarisation is K+ EFFLUX through delayed voltage-gated K+ channels as Na+ channels inactivate. Memory trick: Downstroke: potassium flows OUT.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Which perturbation converts a sharp neuronal AP into a broader, plateau-like AP?",
  "options": [
   "Blockade of voltage-sensitive Na+ channels",
   "Blockade of voltage-sensitive K+ channels",
   "Blockade of Na+ leak channels",
   "Replacement of K+ channels with slow Ca2+ channels",
   "Replacement of voltage-sensitive Na+ channels with slow Ca2+ channels"
  ],
  "answer": 4,
  "explanation": "A) Wrong: Blocking Na+ channels abolishes/truncates the AP rather than broadening it.\nB) Wrong: Blocking K+ channels indeed broadens classically — this sheet, however, keys the image-based answer E (its explanation concedes the image was unclear); K+ blockade is the textbook broadener elsewhere.\nC) Wrong: Blocking Na+ LEAK channels barely affects spike width.\nD) Wrong: 'Replace K+ channels with slow Ca2+' alters repolarisation machinery but is not the keyed swap.\nE) Correct: Note: source image was marked unclear; classically, replacing fast Na+ channels with slow Ca2+ channels slows depolarization and lengthens the spike/plateau.\nKey concept: This sheet keys: replacing fast Na+ channels with SLOW Ca2+ channels makes a broader plateau-like AP (smooth/cardiac-type action potentials) — flagged as image-dependent in the source. Memory trick: Slow calcium channels stretch the spike (this key).",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "In the ABO blood system, a person normally can be type:",
  "options": [
   "A",
   "AB",
   "B",
   "A, B, AB, O",
   "O"
  ],
  "answer": 3,
  "explanation": "A) Wrong: 'A' alone lists one of four.\nB) Wrong: 'AB' alone is incomplete.\nC) Wrong: 'B' alone is incomplete.\nD) Correct: There are four main phenotypes in the ABO blood group system: A, B, AB, and O.\nE) Wrong: 'O' alone is incomplete.\nKey concept: ABO phenotypes are A, B, AB and O (all four). Memory trick: Four blood types: A, B, AB, O.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Which statement is true about the ABO blood system?",
  "options": [
   "It was discovered by Karl Landsteiner",
   "It was discovered in 1901 (also historically true; Landsteiner published in 1901)",
   "Few people are actually typed",
   "It is uncommon",
   "It is costly"
  ],
  "answer": 0,
  "explanation": "A) Correct: Karl Landsteiner discovered the ABO blood groups in 1900–1901, earning the 1930 Nobel Prize in Physiology or Medicine.\nB) Wrong: True historically (1901 publication) — this sheet instead keys the discoverer himself (Landsteiner, work spanning 1900–1901).\nC) Wrong: Most people in clinical settings ARE typed (false).\nD) Wrong: The ABO system is universal/common (false).\nE) Wrong: Typing is cheap and routine (false).\nKey concept: The ABO system was discovered by Karl LANDSTEINER (Nobel 1930). Memory trick: Landsteiner found the blood groups.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "An individual's ABO blood type is normally determined by:",
  "options": [
   "Genetic inheritance and environmental influences",
   "Environmental influences alone",
   "The inheritance of 1 of 3 possible alleles (A, B, or O) from each parent",
   "Blood transfusion",
   "Dietary factors"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Environment does not determine ABO type (transfusions don't rewrite it).\nB) Wrong: Environment alone never determines blood group.\nC) Correct: Each parent contributes one of the three ABO alleles (IA, IB, or i) located on chromosome 9.\nD) Wrong: Transfusions supply temporary donor cells; genotype is unchanged.\nE) Wrong: Diet never changes blood group.\nKey concept: ABO type is inherited as ONE OF THREE ALLELES (A, B, O) from EACH parent (chromosome 9). Memory trick: One allele from mum, one from dad.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "In determining the phenotype for the ABO blood system:",
  "options": [
   "O is dominant over A",
   "B is dominant over A",
   "O is recessive",
   "AB is dominant over O",
   "O is dominant over all"
  ],
  "answer": 2,
  "explanation": "A) Wrong: O is RECESSIVE to A, not dominant.\nB) Wrong: B is CODOMINANT with A (AB expresses both), not dominant over it.\nC) Correct: A and B alleles are codominant to each other, while O (i) is autosomal recessive.\nD) Wrong: 'AB dominant over O' misstates codominance language used in the key.\nE) Wrong: O dominant over all is the reverse of truth.\nKey concept: The O allele is RECESSIVE (A and B are codominant). Memory trick: O hides unless doubled (recessive).",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Which of the following is a microcytic anemia?",
  "options": [
   "Iron deficiency anemia",
   "B12 deficiency anemia",
   "Sickle cell anemia",
   "G6PD deficiency anemia",
   "Aplastic anemia"
  ],
  "answer": 0,
  "explanation": "A) Correct: Iron deficiency is the most common cause of microcytic (low MCV) anemia.\nB) Wrong: B12 deficiency is MACROcytic.\nC) Wrong: Sickle cell anaemia is normocytic (haemolytic).\nD) Wrong: G6PD deficiency is normocytic haemolytic.\nE) Wrong: Aplastic anaemia is normocytic (pancytopenia).\nKey concept: Iron deficiency anaemia is the classic MICROCYTIC anaemia (low MCV). Memory trick: Iron deficiency shrinks red cells.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Which of the following is NOT a granulocyte?",
  "options": [
   "Neutrophil",
   "Eosinophil",
   "Basophil",
   "Macrophage",
   "Monocyte (both macrophage and monocyte are agranulocytes)"
  ],
  "answer": 4,
  "explanation": "A) Wrong: Neutrophil IS a granulocyte.\nB) Wrong: Eosinophil IS a granulocyte.\nC) Wrong: Basophil IS a granulocyte.\nD) Wrong: Macrophage (tissue monocyte) is also agranular — the sheet concedes both D and E are agranulocytes and keys MONOCYTE as the blood-cell answer.\nE) Correct: Granulocytes are neutrophils, eosinophils, and basophils. Monocytes (and tissue macrophages derived from them) are agranulocytes.\nKey concept: NOT a granulocyte: the MONOCYTE (agranulocyte; neutrophils/eosinophils/basophils are the granulocytes — tissue macrophages share the agranular lineage). Memory trick: Granulocytes: neutrophil, eosinophil, basophil (never monocyte).",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "What is the site of erythropoiesis in early fetus?",
  "options": [
   "Bone marrow",
   "Kidneys",
   "Yolk sac",
   "Liver",
   "Lungs"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Bone marrow takes over LAST (late fetal life onwards).\nB) Wrong: Kidneys make erythropoietin but never form red cells.\nC) Correct: Erythropoiesis begins in the yolk sac during early embryonic weeks (3–8 weeks), then shifts to the liver and spleen, and finally to bone marrow.\nD) Wrong: Liver is the MID-gestation site, not the earliest.\nE) Wrong: Lungs never host erythropoiesis.\nKey concept: Earliest fetal erythropoiesis is in the YOLK SAC (weeks 3–8; then liver/spleen, then marrow). Memory trick: First blood is born in the yolk sac.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Majority of erythropoietin is formed in?",
  "options": [
   "Kidneys",
   "Liver",
   "Bone marrow",
   "Lungs",
   "Spleen"
  ],
  "answer": 0,
  "explanation": "A) Correct: Around 90% of erythropoietin is synthesized by the kidneys.\nB) Wrong: Liver makes ~10% of erythropoietin (backup).\nC) Wrong: Bone marrow RESPONDS to erythropoietin; it does not secrete the majority.\nD) Wrong: Lungs do not produce erythropoietin.\nE) Wrong: Spleen destroys red cells, does not drive their production hormonally.\nKey concept: About 90% of erythropoietin comes from the KIDNEYS (peritubular fibroblasts sensing hypoxia). Memory trick: Kidneys command red-cell production (erythropoietin).",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "20-year-old with lethargy, pallor, Hb 7.0 g/dL, and large RBCs on blood film. Diagnosis?",
  "options": [
   "Macrocytic anemia",
   "Microcytic anemia",
   "Iron deficiency anemia",
   "Polycythemia",
   "Polycythemia vera"
  ],
  "answer": 0,
  "explanation": "A) Correct: Enlarged RBCs with low hemoglobin indicate macrocytic anemia.\nB) Wrong: Microcytic anaemia has SMALL cells (this film shows large).\nC) Wrong: Iron deficiency is microcytic, not large-cell.\nD) Wrong: Polycythemia raises haemoglobin (here 7.0, LOW).\nE) Wrong: Polycythemia vera likewise raises Hb/haematocrit.\nKey concept: Low Hb with LARGE red cells = MACROCYTIC anaemia (B12/folate territory). Memory trick: Big pale cells, low Hb: macrocytic anaemia.",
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
   "Microglial cells"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Kupffer cells are liver macrophages.\nB) Wrong: Dendritic cells present antigen (skin's are Langerhans cells), the sheet's histology key is histiocytes for fixed skin macrophages.\nC) Wrong: 'Alveolar cells' macrophages live in lungs (dust cells).\nD) Correct: Fixed tissue macrophages in skin/connective tissue are called histiocytes.\nE) Wrong: Microglial cells are CNS macrophages.\nKey concept: Fixed tissue macrophages of skin/connective tissue are HISTIOCYTES. Memory trick: Skin's resident macrophage = histiocyte.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "What is the first line of defense in inflammation?",
  "options": [
   "Mobile macrophages",
   "Neutrophils",
   "Fixed tissue macrophages",
   "Increased bone marrow production of WBCs",
   "Lymphocytes"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Mobile macrophages arrive recruited later.\nB) Wrong: Neutrophils are the first RECRUITED cells (hours), not the pre-positioned first line.\nC) Correct: Tissue macrophages are the first line of defense within minutes of inflammation.\nD) Wrong: Marrow production ramps over days.\nE) Wrong: Lymphocytes run adaptive immunity (late/specific).\nKey concept: First line of defence in inflammation = the FIXED TISSUE MACROPHAGES already resident (minutes), before neutrophil recruitment. Memory trick: Resident macrophages fight first.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Which cells are involved in allergic reactions?",
  "options": [
   "Basophils",
   "Eosinophils",
   "Mast cells (and basophils)",
   "Glial cells",
   "Neutrophils"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Basophils share the allergy role (blood counterparts) — the tissue cell keyed is the mast cell.\nB) Wrong: Eosinophils modulate allergy/fight helminths (late-phase), not the IgE trigger cell.\nC) Correct: Mast cells (and basophils) bind IgE and degranulate histamine in allergic reactions.\nD) Wrong: Glial cells are CNS support cells, irrelevant.\nE) Wrong: Neutrophils are bacterial killers (acute inflammation).\nKey concept: Allergic reactions are mediated by MAST CELLS (IgE-armed, histamine-releasing; basophils are their blood twins). Memory trick: Mast cells burst in allergy.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Which cells mediate cell-mediated immunity?",
  "options": [
   "T cells",
   "B cells",
   "Mast cells",
   "Monocytes",
   "None of the above"
  ],
  "answer": 0,
  "explanation": "A) Correct: T lymphocytes drive cell-mediated immunity.\nB) Wrong: B cells mediate HUMORAL (antibody) immunity.\nC) Wrong: Mast cells mediate allergy.\nD) Wrong: Monocytes/macrophages phagocytose and present antigen (innate/APC).\nE) Wrong: 'None' fails — T cells are the answer.\nKey concept: Cell-mediated immunity is run by T CELLS (cytotoxic/helper/suppressor). Memory trick: T cells = cellular immunity; B cells = antibodies.",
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
  "explanation": "A) Correct: T lymphocytes mature and acquire immunocompetence in the thymus.\nB) Wrong: Bone marrow matures B cells (and generates pre-T cells).\nC) Wrong: Lungs play no lymphocyte-education role.\nD) Wrong: Kidneys make erythropoietin, not T-cell schooling.\nE) Wrong: Liver is the fetal haematopoietic site, not T-cell maturation.\nKey concept: T lymphocytes are preprocessed (matured/selected) in the THYMUS. Memory trick: T is for thymus-trained.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Which is true regarding passive immunity?",
  "options": [
   "Infusion of antibodies and active T-cells",
   "Injection of antigen",
   "Tetanus toxoid",
   "BCG",
   "Infusion of bacteria"
  ],
  "answer": 0,
  "explanation": "A) Correct: Passive immunity transfers preformed antibodies or activated T cells directly to the recipient.\nB) Wrong: Injecting ANTIGEN induces ACTIVE immunity (slow, memory).\nC) Wrong: Tetanus toxoid is a vaccine (active).\nD) Wrong: BCG is a live vaccine (active).\nE) Wrong: Infusing bacteria would infect, not immunise passively.\nKey concept: Passive immunity transfers ready-made ANTIBODIES (and activated T cells) — instant but temporary, no memory (anti-D, immunoglobulins, maternal IgG). Memory trick: Passive = borrowed antibodies (no memory).",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "Asthma is an example of?",
  "options": [
   "Delayed type hypersensitivity",
   "Antigen-antibody mediated rapid type hypersensitivity",
   "Innate immunity",
   "Acquired immunity",
   "Cellular immunity"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Delayed-type hypersensitivity is Type IV (TB test, 48–72 h).\nB) Correct: Allergic asthma is an IgE-mediated Type I immediate hypersensitivity reaction.\nC) Wrong: Innate immunity is non-specific barrier/phagocyte defence, not IgE allergy.\nD) Wrong: 'Acquired immunity' is too broad (asthma's mechanism is named in B).\nE) Wrong: Cellular immunity is T-cell (Type IV) — asthma is antibody (IgE)-driven.\nKey concept: Asthma is antigen–antibody (IgE) mediated RAPID Type I hypersensitivity. Memory trick: Asthma = Type I (IgE, minutes).",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "5-month-old boy with growth retardation, upward-slanting eyes, epicanthal folds, single palmar",
  "options": [
   "Trisomy 18",
   "Trisomy 13",
   "Klinefelter syndrome",
   "Down syndrome",
   "Turner syndrome"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Trisomy 18 (Edwards) gives rocker-bottom feet/clenched hands, severe and usually lethal early.\nB) Wrong: Trisomy 13 (Patau) gives midline defects (clefts, polydactyly, holoprosencephaly).\nC) Wrong: Klinefelter (XXY) affects older boys (tall, hypogonadism), not this infant face.\nD) Correct: These are the classic clinical features of Down syndrome (Trisomy 21).\nE) Wrong: Turner (45,X) is female with webbed neck/short stature.\nKey concept: Upward-slanting eyes, epicanthal folds, single palmar crease, hypotonia = DOWN SYNDROME (trisomy 21). Memory trick: Trisomy 21 wears this face (Down).",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Chromosomal abnormality causing short stature, webbed neck, and lack of secondary sexual",
  "options": [
   "Triple X syndrome",
   "Turner syndrome",
   "XYY syndrome",
   "Klinefelter syndrome",
   "XXX syndrome"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Triple X gives tall, mostly normal females (mild learning issues).\nB) Correct: Turner syndrome (45,X) presents with short stature, webbed neck, shield chest, and streak ovaries.\nC) Wrong: XYY males are tall, usually fertile/normal phenotype.\nD) Wrong: Klinefelter is MALE (XXY: tall, gynaecomastia), not short webbed-neck female.\nE) Wrong: XXX duplicates option A (same triple-X distractor).\nKey concept: Short stature + webbed neck + absent secondary sexual characters = TURNER syndrome (45,X). Memory trick: 45,X: short girl, webbed neck, no puberty.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Which hormone is responsible for release of the dominant follicle (ovulation)?",
  "options": [
   "Estrogen",
   "Progesterone",
   "FSH",
   "LH",
   "hCG"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Estrogen's positive feedback TRIGGERS the surge but LH itself releases the follicle.\nB) Wrong: Progesterone dominates after ovulation (luteal), not the trigger.\nC) Wrong: FSH grows follicles (early cycle), not the ovulatory trigger.\nD) Correct: The mid-cycle surge of luteinizing hormone (LH) triggers ovulation.\nE) Wrong: hCG is pregnancy's LH-like rescuer of the corpus luteum, not the physiological ovulator.\nKey concept: Ovulation is triggered by the mid-cycle LH surge. Memory trick: LH surge pops the follicle.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "By the middle of 3rd week, intraembryonic mesoderm separates ectoderm & endoderm everywhere",
  "options": [
   "At oropharyngeal membrane cranially (and cloacal membrane caudally)",
   "Notochordal process area",
   "Cardiogenic area",
   "None of the above"
  ],
  "answer": 0,
  "explanation": "A) Correct: Ectoderm and endoderm remain directly fused at the oropharyngeal membrane cranially and the cloacal membrane caudally.\nB) Wrong: Mesoderm spreads AROUND the notochordal process (it separates layers there).\nC) Wrong: Cardiogenic area receives mesoderm (heart forms there).\nD) Wrong: 'None' fails — the oropharyngeal membrane exception is real.\nKey concept: Mesoderm never separates ectoderm from endoderm at the OROPHARYNGEAL membrane (and cloacal membrane) — the two germ layers stay fused (future mouth/anus openings). Memory trick: Mouth and cloaca sites keep ecto-endoderm fused.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Which hormone in oral contraceptive pills primarily suppresses ovulation?",
  "options": [
   "Progesterone",
   "Estrogen",
   "hCG",
   "HPL",
   "Androsterone"
  ],
  "answer": 0,
  "explanation": "A) Correct: Progestins suppress the LH surge via negative feedback on the hypothalamus and pituitary, inhibiting ovulation.\nB) Wrong: Estrogen in pills mainly suppresses FSH (follicle selection) and stabilises endometrium; the ovulation blockade keyed is progestin.\nC) Wrong: hCG is a pregnancy hormone, not a pill component.\nD) Wrong: HPL (placental lactogen) is a pregnancy hormone.\nE) Wrong: Androsterone is a weak androgen metabolite, not contraceptive.\nKey concept: Per this sheet, PROGESTERONE (progestin) in pills primarily suppresses ovulation (blocking the LH surge via negative feedback). Memory trick: Progestin stops the LH surge (this key).",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Pregnancy tests generally detect which hormone in maternal urine?",
  "options": [
   "Estrogen",
   "Progesterone",
   "hCS",
   "Human chorionic gonadotropin (hCG)",
   "Human chorionic corticotropin"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Estrogen is measured in fertility monitoring, not pregnancy tests.\nB) Wrong: Progesterone tracks ovulation/luteal phase.\nC) Wrong: hCS (placental lactogen) is not the routine test analyte.\nD) Correct: Syncytiotrophoblast secretes hCG, detected in maternal urine/serum as the standard pregnancy test.\nE) Wrong: 'Human chorionic corticotropin' is not the tested hormone.\nKey concept: Pregnancy tests detect hCG in maternal urine (syncytiotrophoblast product from implantation). Memory trick: Urine hCG = pregnancy test.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Which of the following is NOT a derivative of neural crest cells?",
  "options": [
   "Schwann cells",
   "Odontoblasts",
   "Adrenal medulla",
   "Adrenal cortex",
   "Glial cells (peripheral)"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Schwann cells ARE neural crest.\nB) Wrong: Odontoblasts ARE neural crest (dental papilla).\nC) Wrong: Adrenal medulla IS neural crest (chromaffin cells).\nD) Correct: The adrenal cortex originates from intermediate mesoderm, whereas the adrenal medulla originates from neural crest cells.\nE) Wrong: Peripheral glial cells ARE crest-derived.\nKey concept: NOT neural crest: the ADRENAL CORTEX (intermediate mesoderm) — medulla is crest, cortex is mesoderm. Memory trick: Cortex from mesoderm; medulla from crest.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "During development, the notochordal process:",
  "options": [
   "Arises from endodermal cells",
   "Extends from prechordal plate to primitive node",
   "Induces primitive gut",
   "Becomes appendicular skeleton",
   "Completely degenerates"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Notochordal process cells are mesodermal (from primitive node), not endodermal.\nB) Correct: It migrates cranially from the primitive node up to the prechordal plate.\nC) Wrong: The primitive gut is induced by endoderm folding (the notochord induces NEURAL tube/floor plate).\nD) Wrong: Appendicular skeleton comes from lateral plate/somite mesoderm, not notochord.\nE) Wrong: The notochord mostly regresses but persists as nucleus pulposus (not 'completely').\nKey concept: The notochordal process extends cranially from the primitive node to the PRECHORDAL PLATE (between them, the axial midline). Memory trick: Notochord grows node → prechordal plate.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Hemolytic disease of the newborn is caused by:",
  "options": [
   "Increase in newborn erythrocytes",
   "Thymus malfunction",
   "Fetal blood loss",
   "Rh incompatibility between an Rh− mother and her Rh+ baby",
   "Rh incompatibility between Rh+ mother and Rh− baby"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Increased newborn erythrocytes (polycythemia) is unrelated physiology.\nB) Wrong: Thymus malfunction causes immunodeficiency (DiGeorge), not haemolysis.\nC) Wrong: Fetal blood loss causes anaemia by haemorrhage, not immune haemolysis.\nD) Correct: Maternal anti-D IgG antibodies cross the placenta and hemolyze the Rh+ fetus's erythrocytes.\nE) Wrong: Rh+ mother with Rh− baby cannot make anti-D against absent antigen.\nKey concept: Haemolytic disease of the newborn = Rh− MOTHER sensitised against her Rh+ baby's red cells (anti-D IgG crossing placenta). Memory trick: Rh− mum versus Rh+ baby = HDN.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "At approximately the end of the 3rd month, structures present in the umbilical ring include:",
  "options": [
   "Vitelline duct",
   "Connecting stalk",
   "Canal connecting intra- & extraembryonic cavities",
   "Umbilical vessels with Wharton's jelly",
   "All of above"
  ],
  "answer": 4,
  "explanation": "A) Wrong: All components listed (vitelline duct, connecting stalk, canal, vessels in Wharton's jelly) are genuine contents.\nB) Wrong: The connecting stalk is genuinely present.\nC) Wrong: The connecting canal is genuinely present.\nD) Wrong: Umbilical vessels with Wharton's jelly are genuinely present.\nE) Correct: The primitive umbilical ring contains the connecting stalk, vitelline duct, umbilical vessels surrounded by Wharton's jelly, and the canal connecting the coelomic cavities.\nKey concept: 'All of the above' — the umbilical ring at 3 months contains connecting stalk, vitelline duct, the coelomic canal and umbilical vessels in Wharton's jelly. Memory trick: The ring holds them all.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Which statement is true regarding twin pregnancy?",
  "options": [
   "A dizygotic twin results from fertilization of different oocytes by different sperms",
   "Monozygotic from single sperm",
   "Dichorionic from division at 9–13 days",
   "All dichorionic twins are non-identical",
   "Some monochorionic twins are non-identical"
  ],
  "answer": 0,
  "explanation": "A) Correct: Dizygotic (fraternal) twins arise from two separate oocytes fertilized by two separate sperm.\nB) Wrong: 'Monozygotic from single sperm' is meaningless (all fertilisation uses one sperm; the SPLIT of one zygote defines MZ).\nC) Wrong: Division at 9–13 days gives MONOchorionic-monoamniotic twins, not dichorionic.\nD) Wrong: Dichorionic twins are USUALLY dizygotic but early-splitting monozygotic twins are also dichorionic (not 'all non-identical').\nE) Wrong: Monochorionic twins are always monozygotic, hence identical (never non-identical).\nKey concept: True: DIZYGOTIC twins come from different oocytes fertilised by different sperms (fraternal, may differ in sex). Memory trick: Two eggs + two sperms = fraternal twins.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Prenatal diagnosis at 16 weeks of pregnancy can be performed using all EXCEPT:",
  "options": [
   "Amniotic fluid",
   "Maternal blood",
   "Chorionic villus sampling",
   "Fetal blood sampling",
   "None of the above"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Amniotic fluid (amniocentesis, 15–20 weeks) IS usable at 16 weeks.\nB) Wrong: Maternal blood (cfDNA/biochemistry) IS usable.\nC) Correct: Chorionic villus sampling (CVS) is typically performed earlier, at 10–13 weeks gestation; amniocentesis is done at 15–20 weeks.\nD) Wrong: Fetal blood sampling (cordocentesis, ~18+ weeks) is a listed prenatal diagnostic route in this context.\nE) Wrong: 'None of the above' fails given CVS is the exception.\nKey concept: EXCEPT chorionic villus sampling — CVS is done at 10–13 weeks, NOT 16 (amniocentesis owns the 15–20-week window). Memory trick: CVS is early (10–13 weeks); amnio is 16 weeks.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "When amniotic fluid exceeds 2 liters, the condition is called:",
  "options": [
   "Oligohydramnios",
   "Polyhydramnios",
   "Hydrogravida",
   "Bag of water"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Oligohydramnios is too LITTLE fluid (<500 mL).\nB) Correct: Polyhydramnios is defined as excessive amniotic fluid volume (>2000 mL).\nC) Wrong: 'Hydrogravida' is not the term (hydramnios family).\nD) Wrong: 'Bag of water' is slang for the membranes, not the volume disorder.\nKey concept: Amniotic fluid > 2 litres = POLYHYDRAMNIOS (anencephaly, oesophageal atresia, diabetes among causes). Memory trick: Too much fluid (>2 L) = polyhydramnios.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Most important region of the decidua for nourishment of the conceptus is:",
  "options": [
   "Decidua frondosum",
   "Decidua basalis",
   "Decidua capsularis",
   "Decidua parietalis",
   "All of above"
  ],
  "answer": 1,
  "explanation": "A) Wrong: 'Decidua frondosum' is not a standard decidua (chorion frondosum is the fetal counterpart).\nB) Correct: The decidua basalis forms the maternal portion of the placenta.\nC) Wrong: Decidua capsularis covers the conceptus (overlying layer).\nD) Wrong: Decidua parietalis lines the rest of the uterus.\nE) Wrong: 'All of the above' overreaches — one region is the placental bed.\nKey concept: The DECIDUA BASALIS (beneath the conceptus) nourishes it, forming the maternal placenta. Memory trick: Basalis = placental bed (mother's contribution).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Most distinctive characteristic of a primary chorionic villus is:",
  "options": [
   "Outer syncytiotrophoblast",
   "Extraembryonic somatic mesoderm core",
   "Bushy appearance",
   "Cytotrophoblast core",
   "None of the above"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Outer syncytiotrophoblast covers ALL villus stages (not distinctive of primary).\nB) Wrong: Mesoderm core defines SECONDARY villi.\nC) Wrong: 'Bushy appearance' describes mature villous trees generally.\nD) Correct: Primary villi have a cytotrophoblast core covered by syncytiotrophoblast. Mesoderm core defines secondary villi; fetal capillaries define tertiary villi.\nE) Wrong: 'None' fails — the cytotrophoblast core defines primary villi.\nKey concept: Primary chorionic villus = CYTOTROPHOBLAST CORE under syncytium (mesoderm → secondary; capillaries → tertiary). Memory trick: Primary villus: cytotrophoblast core only.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Epithelial tissue consisting of layers of flat cells is:",
  "options": [
   "Cuboidal epithelium",
   "Stratified squamous epithelium",
   "Squamous epithelium",
   "Columnar epithelium",
   "None of the above"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Cuboidal describes cube-shaped cells.\nB) Correct: Multiple layers (\"stratified\") with flat surface cells (\"squamous\") define stratified squamous epithelium.\nC) Wrong: 'Squamous epithelium' without 'stratified' denotes the single-layer form.\nD) Wrong: Columnar describes tall cells.\nE) Wrong: 'None' fails — stratified squamous matches exactly.\nKey concept: Layers of flat cells = STRATIFIED SQUAMOUS epithelium (skin, oesophagus). Memory trick: Many layers, flat tops: stratified squamous.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Which of the following is TRUE about tendons?",
  "options": [
   "Plasma cells in between",
   "Regular bundles of elastic fibers",
   "Irregular bundles of collagen fibers",
   "Regular parallel bundles of collagen fibers",
   "None of the above"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Plasma cells inhabit loose lymphoid tissue, not tendon fascicles.\nB) Wrong: Tendons are collagenous; elastic fibres dominate ligaments like ligamentum flavum.\nC) Wrong: Irregular bundles define dense IRREGULAR tissue (dermis/capsules).\nD) Correct: Tendons are dense regular connective tissue composed of tightly packed, parallel type I collagen bundles.\nE) Wrong: 'None' fails — D is textbook.\nKey concept: Tendons = REGULAR PARALLEL bundles of (type I) collagen fibres (dense regular connective tissue). Memory trick: Tendon collagen runs parallel (pulls straight).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Resorcin-fuchsin stain is specific to demonstrate:",
  "options": [
   "Collagen fibers",
   "Mast cells",
   "Reticular fibers",
   "Elastic fibers",
   "Both a and b"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Collagen shows with trichrome (blue/green) or Van Gieson.\nB) Wrong: Mast cells need toluidine blue (metachromasia).\nC) Wrong: Reticular fibres need silver impregnation/PAS.\nD) Correct: Weigert's resorcin-fuchsin and orcein selectively stain elastic fibers dark purple/brown.\nE) Wrong: 'Both a and b' fails for both reasons.\nKey concept: Resorcin–fuchsin (Weigert) stains ELASTIC fibres specifically (orcein likewise). Memory trick: Resorcin-fuchsin colours elastic fibres.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Reticular fibers are made up of:",
  "options": [
   "Type I collagen",
   "Type II collagen",
   "Type III collagen",
   "Type IV collagen",
   "None of above"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Type I is tendon/bone collagen (thick fibres).\nB) Wrong: Type II is cartilage collagen.\nC) Correct: Reticular fibers consist of fine fibrils of type III collagen stained black with silver stains.\nD) Wrong: Type IV is basement membrane (network, non-fibrillar).\nE) Wrong: 'None' fails — type III is reticulin.\nKey concept: Reticular fibres are TYPE III collagen (silver-staining scaffolding of spleen, nodes, marrow). Memory trick: Reticular = type III collagen.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Connective tissues, septa, and capsule collectively constitute the:",
  "options": [
   "Membrane of glands",
   "Stroma of glands",
   "Ducts",
   "Secretory units",
   "None of the above"
  ],
  "answer": 1,
  "explanation": "A) Wrong: 'Membrane of glands' is not the framework term.\nB) Correct: The supporting connective tissue framework is the stroma; the functional secretory cells form the parenchyma.\nC) Wrong: Ducts carry secretions (part of parenchymal plumbing, listed separately).\nD) Wrong: Secretory units ARE the parenchyma, not the supporting framework.\nE) Wrong: 'None' fails — stroma is the term.\nKey concept: A gland's connective septa/capsule = its STROMA (the secretory cells are the parenchyma). Memory trick: Stroma supports; parenchyma secretes.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Antigen-transporting cells are called:",
  "options": [
   "Paneth cells",
   "Goblet cells",
   "Enterocytes",
   "None of the above (M cells / microfold cells)"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Paneth cells secrete lysozyme/defensins (crypt defence).\nB) Wrong: Goblet cells secrete mucus.\nC) Wrong: Enterocytes absorb nutrients.\nD) Correct: M (microfold) cells overlying Peyer's patches transport luminal antigens to underlying immune cells.\nKey concept: Antigen-transporting cells are M (microfold) cells over Peyer's patches — absent from the list, so 'NONE OF THE ABOVE' (they ferry luminal antigen to immune cells). Memory trick: M cells smuggle antigens to Peyer's patches.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Epithelium with a brush border lines the:",
  "options": [
   "Oral cavity",
   "Stomach",
   "Intestinal absorptive cells (small intestine)",
   "Ureter"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Oral cavity is stratified squamous (protection).\nB) Wrong: Stomach lining lacks a brush border (simple columnar mucous).\nC) Correct: Microvilli on small intestinal enterocytes form a brush border that vastly increases absorptive surface area.\nD) Wrong: Ureter is transitional epithelium.\nKey concept: The brush border (microvilli) lines INTESTINAL absorptive cells (small intestine enterocytes). Memory trick: Brush border = intestinal microvilli.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "On the border separating epithelial cells from underlying connective tissue can be found:",
  "options": [
   "Tight junctions",
   "Microvilli",
   "Zonula adherens",
   "Hemidesmosomes",
   "Cilia"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Tight junctions sit at apicolateral borders BETWEEN cells, not at the base.\nB) Wrong: Microvilli are apical (luminal) structures.\nC) Wrong: Zonula adherens is lateral (between cells).\nD) Correct: Hemidesmosomes anchor basal epithelial cells to the underlying basement membrane.\nE) Wrong: Cilia are apical.\nKey concept: At the epithelium–connective-tissue border sit HEMIDESMOSOMES (anchoring basal cells to basement membrane via integrins). Memory trick: Hemidesmosomes nail epithelium to its basement.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Which layer of the skin is found ONLY in thick skin?",
  "options": [
   "Stratum basale",
   "Stratum spinosum",
   "Stratum granulosum",
   "Stratum lucidum",
   "Stratum corneum"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Stratum basale exists in all skin.\nB) Wrong: Stratum spinosum exists in all skin.\nC) Wrong: Stratum granulosum exists in thick and thin skin.\nD) Correct: The stratum lucidum is a thin, translucent layer present only in thick skin (palms and soles).\nE) Wrong: Stratum corneum blankets all skin.\nKey concept: Only thick skin (palms/soles) has STRATUM LUCIDUM (clear layer between granulosum and corneum). Memory trick: Lucidum lives only in palms and soles.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "What type of epithelium is associated with goblet cells?",
  "options": [
   "Simple squamous",
   "Simple cuboidal",
   "Stratified columnar",
   "Stratified squamous",
   "Pseudostratified epithelium (and simple columnar)"
  ],
  "answer": 4,
  "explanation": "A) Wrong: Simple squamous (endothelium) has no goblet cells.\nB) Wrong: Simple cuboidal (ducts/tubules) has no goblet cells.\nC) Wrong: Stratified columnar (rare: conjunctiva/urethra) is not the goblet-cell epithelium keyed.\nD) Wrong: Stratified squamous (skin/mouth) excludes mucus goblet cells (dry/protective surface).\nE) Correct: Goblet cells are characteristically interspersed among pseudostratified ciliated columnar epithelium (respiratory tract) and simple columnar epithelium (GI tract).\nKey concept: Goblet cells live in PSEUDOSTRATIFIED (respiratory) epithelium — and simple columnar gut epithelium (the sheet keys pseudostratified). Memory trick: Goblet cells pour mucus in airways (and gut).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Which cellular modification provides a morphological barrier with adjacent cells?",
  "options": [
   "Glycocalyx",
   "Macula adherens",
   "Zonula adherens",
   "Nexus",
   "Zonula occludens"
  ],
  "answer": 4,
  "explanation": "A) Wrong: Glycocalyx is the cell's sugar coat (recognition/protection), not an intercellular seal.\nB) Wrong: Macula adherens (desmosome) is a spot weld (strength), not the barrier seal.\nC) Wrong: Zonula adherens belts cells for strength (actin-linked).\nD) Wrong: Nexus (gap junction) is a communication channel — deliberately OPEN, the opposite of a barrier.\nE) Correct: Zonula occludens (tight junctions) seal the paracellular space between adjacent epithelial cells.\nKey concept: The morphological barrier between adjacent cells is the ZONULA OCCLUDENS (tight junction, claudin/occludin). Memory trick: Tight junction = the seal (zonula occludens).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Chronic inflammation is characterized by all EXCEPT:",
  "options": [
   "Tissue destruction",
   "Angiogenesis",
   "Infiltration with neutrophils",
   "Fibrosis",
   "Increased tissue concentration of lymphocytes"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Tissue destruction occurs in chronic inflammation (macrophages) — present, not the exception.\nB) Wrong: Angiogenesis (granulation) is characteristic of chronic/repair phases.\nC) Correct: Chronic inflammation is dominated by mononuclear cells (macrophages, lymphocytes, plasma cells), whereas neutrophils dominate acute inflammation.\nD) Wrong: Fibrosis is a chronic-inflammation hallmark.\nE) Wrong: Lymphocytes abound in chronic inflammation.\nKey concept: EXCEPT neutrophil infiltration — chronic inflammation is MONONUCLEAR (lymphocytes, macrophages, plasma cells); neutrophils mark ACUTE inflammation. Memory trick: Chronic = mononuclear cells; neutrophils mean acute.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "In acute inflammation, which vascular event occurs first?",
  "options": [
   "Arteriolar dilatation",
   "Transient arteriolar constriction",
   "Edema",
   "Leukocyte migration",
   "Blood flow stasis"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Arteriolar dilatation follows immediately after the transient constriction (histamine-driven).\nB) Correct: A brief, transient neurogenic vasoconstriction of arterioles precedes sustained vasodilation and increased permeability.\nC) Wrong: Oedema develops once permeability rises (after dilatation).\nD) Wrong: Leukocyte migration is a later cellular event (hours).\nE) Wrong: Stasis follows fluid loss/haemoconcentration (late).\nKey concept: First vascular event in acute inflammation: TRANSIENT ARTERIOLAR CONSTRICTION (seconds, neurogenic), then dilatation → permeability → oedema → stasis. Memory trick: A brief squeeze, then the floodgates open.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "In mid-flexed elbow, movement of forearm turning palm upward is called:",
  "options": [
   "Flexion",
   "Supination",
   "Pronation",
   "Extension",
   "None of the above"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Flexion bends the elbow (different joint).\nB) Correct: Supination turns the palm upward/anteriorly.\nC) Wrong: Pronation turns the palm DOWNWARD.\nD) Wrong: Extension straightens the elbow.\nE) Wrong: 'None' fails — supination is the term.\nKey concept: Turning the forearm so the palm faces UP = SUPINATION (radius parallel to ulna). Memory trick: Palm up (holding soup) = supination.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "A flexor:",
  "options": [
   "Decreases angle at a joint",
   "Extends a limb",
   "Moves limb toward midline",
   "Increases angle at joint",
   "None of the above"
  ],
  "answer": 0,
  "explanation": "A) Correct: Flexion reduces the angle between articulating bones.\nB) Wrong: Extending a limb is an EXTENSOR's action (increases angle).\nC) Wrong: Moving toward midline is ADDUCTION.\nD) Wrong: Increasing joint angle is extension, a flexor's opposite.\nE) Wrong: 'None' fails — A is the definition.\nKey concept: A flexor DECREASES the angle at a joint (flexion). Memory trick: Flexors fold (angle shrinks).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Which types of joints are freely movable?",
  "options": [
   "Synovial joints",
   "Cartilaginous joints",
   "Fibrous joints",
   "All of above"
  ],
  "answer": 0,
  "explanation": "A) Correct: Synovial joints are diarthrodial (freely movable).\nB) Wrong: Cartilaginous joints (symphyses) allow slight movement only.\nC) Wrong: Fibrous joints (sutures) are immobile/slightly mobile.\nD) Wrong: 'All of the above' cannot hold given B and C.\nKey concept: Freely movable joints are SYNOVIAL joints (diarthroses). Memory trick: Synovial = free movement.",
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
   "None of the above"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Hinge describes elbow/ankle.\nB) Correct: It is a pivot joint permitting rotational movement of the head.\nC) Wrong: 'Synovial joint' is true generically but the specific class asked is pivot.\nD) Wrong: Condyloid is wrist-type (biaxial).\nE) Wrong: 'None' fails — pivot is correct.\nKey concept: The atlanto-axial joint is a PIVOT joint (dens of axis rotating in atlas's ring — shaking the head 'no'). Memory trick: Head turns on a pivot (atlanto-axial).",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Which connects muscle to bone?",
  "options": [
   "Ligament",
   "Cartilage",
   "Tendon",
   "Nerves",
   "None of the above"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Ligaments connect bone to bone.\nB) Wrong: Cartilage caps joints/discs (not muscle attachment).\nC) Correct: Tendons anchor muscles to bone.\nD) Wrong: Nerves supply muscles; they do not anchor them.\nE) Wrong: 'None' fails — tendon is exact.\nKey concept: TENDON connects muscle to bone (ligament: bone to bone). Memory trick: Tendon: muscle→bone. Ligament: bone→bone.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Longest bone of the body is:",
  "options": [
   "Femur",
   "Humerus / Spine",
   "Tibia",
   "Both a and c",
   "None of the above"
  ],
  "answer": 0,
  "explanation": "A) Correct: The femur is the longest bone in the human skeleton.\nB) Wrong: 'Humerus/spine' — humerus is second-tier length, spine is a column of many bones.\nC) Wrong: Tibia is long but shorter than femur.\nD) Wrong: 'Both a and c' fails on C.\nE) Wrong: 'None' fails — femur is the record-holder.\nKey concept: The FEMUR is the longest (and strongest) bone in the body. Memory trick: Femur is the longest bone.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Largest organ in human body is:",
  "options": [
   "Large intestine",
   "Skin",
   "Liver",
   "Brain",
   "None of the above"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Large intestine is long but far smaller in mass/area than skin.\nB) Correct: Skin is the largest organ by surface area and mass.\nC) Wrong: Liver is the largest INTERNAL organ/gland — not the largest organ overall.\nD) Wrong: Brain is neither largest by mass nor area.\nE) Wrong: 'None' fails — skin wins.\nKey concept: The SKIN is the largest organ (surface area and weight). Memory trick: Skin outsizes every organ.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Two sets of capillaries in series are present in:",
  "options": [
   "Systemic circulation",
   "Pulmonary circulation",
   "Both a and b",
   "Portal circulation",
   "None of the above"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Systemic circulation has one capillary bed per circuit pass.\nB) Wrong: Pulmonary circulation likewise one bed.\nC) Wrong: 'Both a and b' inherits both errors.\nD) Correct: Portal systems (hepatic, hypothalamo-hypophyseal) connect two capillary beds in series via a portal vein.\nE) Wrong: 'None' fails — portal circulation is the two-bed system.\nKey concept: Two capillary beds in series occur in PORTAL circulation (hepatic portal, hypothalamo-hypophyseal). Memory trick: Portal systems chain two capillary beds.",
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
  "explanation": "A) Wrong: Median plane splits left/right.\nB) Correct: Horizontal (transverse) plane creates superior and inferior parts.\nC) Wrong: Frontal (coronal) plane splits front/back.\nD) Wrong: Oblique planes cut diagonally.\nE) Wrong: 'All of the above' fails — only horizontal divides upper/lower.\nKey concept: Upper vs lower parts are divided by the HORIZONTAL (transverse) plane. Memory trick: Horizontal cut: top from bottom.",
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
   "None of the above"
  ],
  "answer": 0,
  "explanation": "A) Correct: Protraction moves a structure anteriorly.\nB) Wrong: Backward movement is retraction.\nC) Wrong: Elevation lifts a part (shoulders shrug).\nD) Wrong: Depression lowers a part.\nE) Wrong: 'None' fails — protraction is forward.\nKey concept: Protraction = FORWARD movement (jaw/shoulders jutting anteriorly). Memory trick: Protract = push forward (retract = pull back).",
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
   "None of the above"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Spinal ganglia house sensory cell bodies (anatomy, not skin territory).\nB) Wrong: 'Spinal nerve' is the structure (its skin map is the term asked).\nC) Correct: A dermatome is supplied by one spinal cord segment/nerve root.\nD) Wrong: Myotome is the muscle mass supplied by one segment.\nE) Wrong: 'None' fails — dermatome is exact.\nKey concept: Skin area of one spinal segment = DERMATOME (myotome is its muscle counterpart). Memory trick: Dermatome maps skin by spinal segment.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "Nails are pale and white in:",
  "options": [
   "Malaria",
   "Typhoid",
   "Anemia (printed: d) All of the above)",
   "None of the above"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Malaria can cause secondary anaemia but nails pale 'in' malaria is not the keyed sign pairing.\nB) Wrong: Typhoid shows coated tongue/rose spots, not nail pallor as its sign.\nC) Correct: Pallor of the nail beds is a hallmark sign of anemia (though chronic severe malaria can also cause secondary anemia).\nD) Wrong: 'None of the above' fails because anaemia (this sheet's rescrambled option position, per its own note) is correct in substance.\nKey concept: Pale white nails (nail-bed pallor) signal ANEMIA (the sheet notes printing scrambled the option; the pale-nail sign belongs to anaemia). Memory trick: Pale nail beds betray anaemia.",
  "difficulty": "Medium",
  "subject": "Physiology"
 },
 {
  "stem": "The plane which divides the body into two equal right and left parts is called:",
  "options": [
   "Oblique plane",
   "Horizontal plane",
   "Median plane",
   "Paramedian",
   "Frontal plane"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Oblique planes are diagonal, never equal halves.\nB) Wrong: Horizontal plane splits upper/lower.\nC) Correct: The median (midsagittal) plane divides the body into equal left and right halves.\nD) Wrong: Paramedian planes are parallel but OFF-centre (unequal parts).\nE) Wrong: Frontal plane splits front/back.\nKey concept: Equal right and left halves are cut by the MEDIAN (midsagittal) plane. Memory trick: Median plane halves the body evenly.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "A beggar's hand (palm facing upward) is an example of which movement of forearm?",
  "options": [
   "Inversion",
   "Dorsiflexion",
   "Supination",
   "Protraction",
   "None of the above"
  ],
  "answer": 2,
  "explanation": "A) Wrong: Inversion is a foot movement (sole inward).\nB) Wrong: Dorsiflexion is an ankle movement (toes up).\nC) Correct: Holding the hand palm-up (\"holding a bowl of soup\") is supination.\nD) Wrong: Protraction is forward jutting (jaw/shoulders).\nE) Wrong: 'None' fails — supination fits.\nKey concept: Palm-up 'beggar's hand' = SUPINATION of the forearm. Memory trick: Begging palm-up = supination.",
  "difficulty": "Medium",
  "subject": "Anatomy & Embryology"
 },
 {
  "stem": "What is cultural sensitivity?",
  "options": [
   "A person's ability to empathize with those from different cultures",
   "Ability to be polite",
   "Completely understand all cultures",
   "Ignore cultural differences",
   "Belief own culture is superior"
  ],
  "answer": 0,
  "explanation": "A) Correct: Cultural sensitivity is awareness, respect, and empathy toward cultural differences without ethnocentrism.\nB) Wrong: 'Polite' is etiquette, not cross-cultural empathy/awareness.\nC) Wrong: Complete understanding of all cultures is unattainable and not the definition.\nD) Wrong: Ignoring differences is insensitivity.\nE) Wrong: Believing one's culture superior is ethnocentrism (the opposite).\nKey concept: Cultural sensitivity = empathising with and respecting people of different cultures (awareness without superiority). Memory trick: Sensitivity = respect across cultures.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Why is cultural sensitivity important?",
  "options": [
   "Ensures everyone follows same practices",
   "Helps people to be respectful and empathetic towards different cultures",
   "Convinces others to adopt own culture",
   "Ignores cultural differences",
   "Not important"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Uniform practices would erase culture, not respect it.\nB) Correct: It fosters mutual respect, trust, and effective patient-centered care.\nC) Wrong: Converting others to one's culture is cultural imposition.\nD) Wrong: Ignoring differences produces insensitive care.\nE) Wrong: 'Not important' is false in diverse clinical practice.\nKey concept: Cultural sensitivity matters because it builds RESPECT and EMPATHY across cultures (trust, better care). Memory trick: Respect across cultures improves care.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "What can cultural sensitivity training help with?",
  "options": [
   "Ignore differences",
   "Promote conflict",
   "Promote own culture",
   "Improving communication and relationships between people from different cultures",
   "Feeling superior"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Ignoring differences worsens encounters.\nB) Wrong: Training reduces, never promotes, conflict.\nC) Wrong: Promoting one's own culture is imposition (training's opposite).\nD) Correct: It reduces bias and strengthens cross-cultural communication and rapport.\nE) Wrong: Feeling superior is ethnocentrism, which training dismantles.\nKey concept: Cultural sensitivity training improves COMMUNICATION and RELATIONSHIPS between people of different cultures. Memory trick: Training bridges cultures (communication up).",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Which of the following is NOT a principle of equality?",
  "options": [
   "Equity",
   "Fairness",
   "Justice",
   "Non-discrimination",
   "Privilege"
  ],
  "answer": 4,
  "explanation": "A) Wrong: Equity IS an equality principle (fair distribution by need).\nB) Wrong: Fairness is core to equality.\nC) Wrong: Justice is core to equality.\nD) Wrong: Non-discrimination is core to equality.\nE) Correct: Privilege confers unearned advantage and directly opposes equality and fairness.\nKey concept: NOT a principle of equality: PRIVILEGE (unearned advantage undermines equality). Memory trick: Privilege breaks equality.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "What is the importance of equity in society?",
  "options": [
   "Creates competition",
   "Ensures fairness and justice in resource allocation",
   "Favors certain groups",
   "Leads to inequality",
   "Promotes discrimination"
  ],
  "answer": 1,
  "explanation": "A) Wrong: Competition is not equity's purpose (and can widen gaps).\nB) Correct: Equity allocates resources according to need to achieve fair and just outcomes.\nC) Wrong: Favouring certain groups is inequity (apart from need-based fairness in B's sense).\nD) Wrong: Inequality is equity's opposite outcome.\nE) Wrong: Discrimination is what equity fights.\nKey concept: Equity ensures FAIRNESS AND JUSTICE in resource allocation (by need, so outcomes equalise). Memory trick: Equity = fairness by need.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Which is NOT a factor that affects attention and concentration?",
  "options": [
   "Sleep",
   "Nutrition",
   "Genetics",
   "Exercise",
   "Height"
  ],
  "answer": 4,
  "explanation": "A) Wrong: Sleep powerfully affects attention.\nB) Wrong: Nutrition affects cognition/attention.\nC) Wrong: Genetics influences attentional traits.\nD) Wrong: Exercise improves attention.\nE) Correct: Physical height has no physiological effect on attention or cognitive concentration.\nKey concept: NOT a factor for attention and concentration: HEIGHT (no physiological link). Memory trick: Height never touches attention.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Which is an example of sustained attention?",
  "options": [
   "Watching a movie",
   "Listening to music",
   "Playing video games",
   "Reading a book",
   "None of the above"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Watching a movie is largely passive entertainment attention.\nB) Wrong: Listening to music can be background/divided attention.\nC) Wrong: Playing video games demand divided/reactive attention (and was the distractor class in this sheet).\nD) Correct: Reading a book requires continuous, active, focused concentration over an extended period.\nE) Wrong: \"None of the above\" fails — reading is a clear sustained-attention task.\nKey concept: Sustained attention example: READING A BOOK (continuous focused concentration over time). Memory trick: Reading holds attention longest.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 },
 {
  "stem": "Which technique can improve concentration?",
  "options": [
   "Multitasking",
   "Checking email frequently",
   "Taking breaks every 5 minutes",
   "Using a timer to set goals",
   "None of the above"
  ],
  "answer": 3,
  "explanation": "A) Wrong: Multitasking fragments attention.\nB) Wrong: Frequent email checking destroys focus.\nC) Wrong: Breaks every 5 minutes prevent deep work (Pomodoro uses ~25-minute blocks).\nD) Correct: Structured time-blocking (e.g., Pomodoro technique using a timer) boosts focus and reduces mental fatigue.\nE) Wrong: 'None' fails — timer-based goals work.\nKey concept: Concentration improves using a TIMER to set goals (Pomodoro-style time-blocking). Memory trick: Timer-blocked work sharpens focus.",
  "difficulty": "Medium",
  "subject": "Vertical Integration"
 }
];
