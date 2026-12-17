/* ---------- Data: Modules > Subjects > Questions ---------- */
const MODULES = [
  { id: 'pre', name: 'Pre-Clinical', icon: 'fa-flask', desc: 'Foundational sciences of the human body: structure, function and biochemistry.',
    subjects: [
      { id: 'anatomy', name: 'Anatomy', icon: 'fa-bone', year: '1st Year', q: [
        ['Which nerve is most commonly injured in a fracture of the surgical neck of the humerus?', ['Radial nerve','Axillary nerve','Ulnar nerve','Musculocutaneous nerve'], 1, 'Easy', 'The axillary nerve winds around the surgical neck of the humerus and supplies deltoid and teres minor.'],
        ['The "unhappy triad" of the knee includes the ACL, medial meniscus and which ligament?', ['Posterior cruciate','Lateral collateral','Medial collateral','Patellar ligament'], 2, 'Medium', 'A valgus force injures the MCL, which is attached to the medial meniscus, along with the ACL.'],
        ['Which structure passes through the foramen ovale?', ['Maxillary nerve','Mandibular nerve','Middle meningeal artery','Facial nerve'], 1, 'Medium', 'The mandibular division (V3) of the trigeminal nerve exits via the foramen ovale.']
      ]},
      { id: 'physiology', name: 'Physiology', icon: 'fa-heart-pulse', year: '1st Year', q: [
        ['Which part of the nephron is the primary site of glucose reabsorption?', ['Proximal convoluted tubule','Loop of Henle','Distal tubule','Collecting duct'], 0, 'Easy', 'SGLT2 and SGLT1 in the early PCT reabsorb nearly all filtered glucose.'],
        ['The pacemaker of the heart is normally the:', ['AV node','Bundle of His','SA node','Purkinje fibres'], 2, 'Easy', 'The SA node has the fastest intrinsic rate of spontaneous depolarisation.'],
        ['Which hormone surge triggers ovulation?', ['FSH','LH','Estrogen','Progesterone'], 1, 'Medium', 'A mid-cycle LH surge, triggered by high estrogen, induces ovulation.']
      ]},
      { id: 'biochem', name: 'Biochemistry', icon: 'fa-dna', year: '1st Year', q: [
        ['Which enzyme is deficient in classic phenylketonuria?', ['Tyrosinase','Phenylalanine hydroxylase','Homogentisate oxidase','Fumarylacetoacetase'], 1, 'Medium', 'Phenylalanine cannot be converted to tyrosine, so phenylalanine accumulates.'],
        ['The rate-limiting enzyme of glycolysis is:', ['Hexokinase','Phosphofructokinase-1','Pyruvate kinase','Aldolase'], 1, 'Easy', 'PFK-1 is the key regulatory step, activated by AMP and fructose-2,6-bisphosphate.'],
        ['Scurvy results from impaired hydroxylation of which residues?', ['Proline and lysine','Glycine','Serine','Tryptophan'], 0, 'Hard', 'Vitamin C is a cofactor for prolyl and lysyl hydroxylase in collagen synthesis.']
      ]}
    ]},
  { id: 'para', name: 'Para-Clinical', icon: 'fa-microscope', desc: 'Disease mechanisms, drugs and organisms: the bridge to clinical practice.',
    subjects: [
      { id: 'pathology', name: 'Pathology', icon: 'fa-vial', year: '2nd Year', q: [
        ['Reed-Sternberg cells are characteristic of:', ['Non-Hodgkin lymphoma','Hodgkin lymphoma','Multiple myeloma','CLL'], 1, 'Easy', 'Binucleate owl-eye cells that are CD15 and CD30 positive define Hodgkin lymphoma.'],
        ['Which type of necrosis is typical of tuberculosis?', ['Coagulative','Liquefactive','Caseous','Fat necrosis'], 2, 'Easy', 'Caseous necrosis gives a cheese-like appearance within granulomas.'],
        ['The Philadelphia chromosome t(9;22) is associated with:', ['AML','CML','Burkitt lymphoma','Hodgkin lymphoma'], 1, 'Medium', 'BCR-ABL fusion causes constitutive tyrosine kinase activity in CML.']
      ]},
      { id: 'pharma', name: 'Pharmacology', icon: 'fa-pills', year: '2nd Year', q: [
        ['Which drug is the antidote for paracetamol overdose?', ['Naloxone','N-acetylcysteine','Flumazenil','Atropine'], 1, 'Easy', 'NAC replenishes glutathione and binds the toxic metabolite NAPQI.'],
        ['ACE inhibitors commonly cause which adverse effect?', ['Dry cough','Hypokalemia','Gynecomastia','Reflex tachycardia'], 0, 'Easy', 'Bradykinin accumulation causes a persistent dry cough.'],
        ['Which antitubercular drug causes optic neuritis?', ['Isoniazid','Rifampicin','Ethambutol','Pyrazinamide'], 2, 'Medium', 'Ethambutol causes dose-dependent optic neuritis with red-green colour blindness.']
      ]},
      { id: 'micro', name: 'Microbiology', icon: 'fa-bacteria', year: '2nd Year', q: [
        ['Which organism causes "rice-water" stools?', ['Salmonella typhi','Vibrio cholerae','Shigella','Campylobacter'], 1, 'Easy', 'Cholera toxin permanently activates adenylate cyclase, causing massive secretory diarrhoea.'],
        ['Gram-positive cocci in clusters, catalase and coagulase positive:', ['Streptococcus pyogenes','Staphylococcus epidermidis','Staphylococcus aureus','Enterococcus'], 2, 'Medium', 'Coagulase positivity distinguishes S. aureus from coagulase-negative staphylococci.'],
        ['The vector of malaria is:', ['Aedes aegypti','Female Anopheles','Culex','Tsetse fly'], 1, 'Easy', 'Plasmodium species are transmitted by the bite of female Anopheles mosquitoes.']
      ]}
    ]},
  { id: 'clin', name: 'Clinical', icon: 'fa-user-doctor', desc: 'Patient-centred disciplines: diagnosis, management and emergencies.',
    subjects: [
      { id: 'medicine', name: 'Medicine', icon: 'fa-stethoscope', year: 'Final Year', q: [
        ['Most common cause of community-acquired pneumonia is:', ['Haemophilus influenzae','Streptococcus pneumoniae','Klebsiella','Mycoplasma'], 1, 'Easy', 'S. pneumoniae is the leading bacterial cause worldwide.'],
        ['ST elevation in leads II, III and aVF indicates infarction of which territory?', ['Anterior','Lateral','Inferior','Posterior'], 2, 'Medium', 'These leads reflect the inferior wall, typically supplied by the right coronary artery.'],
        ['First-line treatment for anaphylaxis is:', ['IV hydrocortisone','IM adrenaline','Oral antihistamine','Nebulised salbutamol'], 1, 'Easy', 'Intramuscular adrenaline into the anterolateral thigh is immediate first-line therapy.']
      ]},
      { id: 'surgery', name: 'Surgery', icon: 'fa-scissors', year: 'Final Year', q: [
        ['Most common site of peptic ulcer perforation is the:', ['Anterior wall of duodenum','Posterior wall of duodenum','Lesser curvature','Fundus'], 0, 'Medium', 'Anterior duodenal ulcers perforate; posterior ulcers tend to bleed (gastroduodenal artery).'],
        ["Charcot's triad is seen in:", ['Acute pancreatitis','Acute cholangitis','Acute cholecystitis','Appendicitis'], 1, 'Medium', 'Fever, jaundice and right upper quadrant pain define acute cholangitis.'],
        ['Immediate management of tension pneumothorax is:', ['Chest X-ray','Needle decompression','CT chest','Intubation only'], 1, 'Easy', 'It is a clinical diagnosis; do not delay for imaging.']
      ]},
      { id: 'peds', name: 'Pediatrics', icon: 'fa-baby', year: 'Final Year', q: [
        ['The earliest sign of puberty in girls is usually:', ['Menarche','Thelarche','Pubarche','Growth spurt'], 1, 'Easy', 'Breast budding (thelarche) normally precedes menarche by about 2 years.'],
        ['Koplik spots are pathognomonic of:', ['Rubella','Measles','Mumps','Varicella'], 1, 'Easy', 'Small white spots on the buccal mucosa appear before the measles rash.'],
        ['A child with a "steeple sign" on neck X-ray most likely has:', ['Epiglottitis','Croup','Foreign body','Retropharyngeal abscess'], 1, 'Medium', 'Subglottic narrowing from parainfluenza virus infection produces the steeple sign.']
      ]}
    ]}
];

/* ---------- Flatten & helpers ---------- */
const SUBJECTS = [];
const QUESTIONS = [];
MODULES.forEach(m => m.subjects.forEach(s => {
  s.moduleId = m.id; s.moduleName = m.name; SUBJECTS.push(s);
  s.q.forEach((r, i) => QUESTIONS.push({ id: s.id + '-' + i, subject: s.id, subjectName: s.name, stem: r[0], options: r[1], answer: r[2], difficulty: r[3], explanation: r[4] }));
}));
const $ = id => document.getElementById(id);
const LETTERS = ['A', 'B', 'C', 'D'];
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem('medprep_' + k)) ?? d; } catch (e) { return d; } },
  set: (k, v) => { try { localStorage.setItem('medprep_' + k, JSON.stringify(v)); } catch (e) {} }
};
let stats = store.get('stats', { attempted: 0, correct: 0, subjects: {}, lastDay: null, streak: 1 });
let bookmarks = store.get('bookmarks', []);
let activeModule = MODULES[0].id;
let searchTerm = '';
let selectedMode = 'tutor';
let pendingSubject = 'ALL';
let quiz = null;
let timerId = null;

/* ---------- Dashboard: module tabs, then subjects ---------- */
function renderTabs() {
  $('moduleTabs').innerHTML = MODULES.map(m => `
    <button class="module-tab ${m.id === activeModule && !searchTerm ? 'active' : ''}" role="tab" aria-selected="${m.id === activeModule}" onclick="selectModule('${m.id}')">
      <i class="fa-solid ${m.icon}"></i> ${m.name} <span class="tab-count">${m.subjects.length}</span>
    </button>`).join('');
}
function selectModule(id) {
  activeModule = id; searchTerm = '';
  $('subjectSearch').value = ''; $('mobileSearch').value = '';
  renderDashboard();
}
function renderSubjects() {
  let list, desc;
  if (searchTerm) {
    list = SUBJECTS.filter(s => (s.name + ' ' + s.moduleName).toLowerCase().includes(searchTerm));
    desc = `Search results for "${searchTerm}"`;
  } else {
    const m = MODULES.find(x => x.id === activeModule);
    list = m.subjects; desc = m.desc;
  }
  $('moduleDesc').textContent = desc;
  $('subjectCountLabel').textContent = `${list.length} Subject${list.length === 1 ? '' : 's'}`;
  $('subjectGrid').innerHTML = list.length ? list.map(s => {
    const st = stats.subjects[s.id] || { a: 0, c: 0 };
    const pct = st.a ? Math.round(st.c / st.a * 100) : 0;
    return `<div class="subject-card" tabindex="0" role="button" onclick="openConfigModal('${s.id}')" onkeydown="if(event.key==='Enter')openConfigModal('${s.id}')">
      <div class="subject-top"><div class="subject-icon"><i class="fa-solid ${s.icon}"></i></div><span class="year-badge">${s.year}</span></div>
      <div><h3>${s.name}</h3><div class="subject-meta">${s.moduleName} &middot; ${s.q.length} MCQs</div></div>
      <div><div class="subject-meta" style="margin-bottom:0.3rem;">${st.a ? pct + '% accuracy' : 'Not attempted'}</div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div></div>
    </div>`;
  }).join('') : '<div class="empty-state">No subjects match your search.</div>';
}
function renderStats() {
  $('statAttempted').textContent = stats.attempted;
  $('statAccuracy').textContent = (stats.attempted ? Math.round(stats.correct / stats.attempted * 100) : 0) + '%';
  $('statStreak').textContent = stats.streak + (stats.streak === 1 ? ' Day' : ' Days');
  $('statBookmarks').textContent = bookmarks.length;
  $('continueSessionBtn').classList.toggle('hidden', !store.get('lastSession', null));
}
function renderDashboard() { renderTabs(); renderSubjects(); renderStats(); }

function showView(v) {
  ['dashboard', 'quiz', 'results'].forEach(n => $(n + 'View').classList.toggle('hidden', n !== v));
  if (v !== 'quiz') stopTimer();
  if (v === 'dashboard') renderDashboard();
  window.scrollTo(0, 0);
}
function toggleMobileMenu() { $('mobileMenu').classList.toggle('hidden'); }

/* ---------- Config modal ---------- */
function openConfigModal(subjectId) {
  pendingSubject = subjectId;
  const s = SUBJECTS.find(x => x.id === subjectId);
  $('modalTitle').textContent = s ? `${s.moduleName} › ${s.name}` : 'Random Quiz (All Subjects)';
  $('configModal').classList.remove('hidden');
}
function closeConfigModal() { $('configModal').classList.add('hidden'); }
function selectMode(m) {
  selectedMode = m;
  document.querySelectorAll('.mode-option').forEach(el => el.classList.toggle('active', el.dataset.mode === m));
}
function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function startQuiz() {
  const diff = $('configDifficulty').value, count = $('configCount').value;
  let pool = QUESTIONS.filter(q => (pendingSubject === 'ALL' || q.subject === pendingSubject) && (diff === 'ALL' || q.difficulty === diff));
  if (!pool.length) { alert('No questions match this difficulty for the selected subject.'); return; }
  pool = shuffle(pool);
  if (count !== 'all') pool = pool.slice(0, +count);
  closeConfigModal();
  beginQuiz(pool, selectedMode, pendingSubject);
}
function beginQuiz(questions, mode, subject) {
  quiz = { questions, mode, subject, idx: 0, answers: {}, struck: {} };
  store.set('lastSession', { ids: questions.map(q => q.id), mode, subject });
  $('quizModeLabel').textContent = mode === 'exam' ? 'Exam Mode' : 'Tutor Mode';
  stopTimer();
  if (mode === 'exam') startTimer(questions.length * 60);
  else $('timerPill').classList.add('hidden');
  showView('quiz');
  renderQuestion();
}
function startBookmarksQuiz() {
  const pool = QUESTIONS.filter(q => bookmarks.includes(q.id));
  if (!pool.length) { alert('You have no bookmarked questions yet. Bookmark questions during a quiz to review them here.'); return; }
  beginQuiz(pool, 'tutor', 'ALL');
}
function continueLastSession() {
  const s = store.get('lastSession', null); if (!s) return;
  const pool = s.ids.map(id => QUESTIONS.find(q => q.id === id)).filter(Boolean);
  if (pool.length) beginQuiz(pool, s.mode, s.subject);
}

/* ---------- Timer ---------- */
function startTimer(seconds) {
  let left = seconds;
  const pill = $('timerPill'); pill.classList.remove('hidden');
  const tick = () => {
    $('timerText').textContent = String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0');
    pill.classList.toggle('urgent', left <= 30);
    if (left-- <= 0) { stopTimer(); finishQuiz(true); }
  };
  tick(); timerId = setInterval(tick, 1000);
}
function stopTimer() { clearInterval(timerId); timerId = null; }

/* ---------- Quiz engine ---------- */
function renderQuestion() {
  const q = quiz.questions[quiz.idx];
  const answered = quiz.answers[quiz.idx];
  const locked = quiz.mode === 'tutor' && answered !== undefined;
  $('qSubjectBadge').textContent = q.subjectName;
  const db = $('qDifficultyBadge'); db.textContent = q.difficulty; db.className = 'badge badge-' + q.difficulty.toLowerCase();
  $('qProgressText').textContent = `Question ${quiz.idx + 1} of ${quiz.questions.length}`;
  $('qStem').textContent = q.stem;
  $('qImageBox').classList.add('hidden');
  const bm = bookmarks.includes(q.id);
  $('bookmarkBtn').innerHTML = `<i class="fa-${bm ? 'solid' : 'regular'} fa-bookmark"></i> ${bm ? 'Bookmarked' : 'Bookmark'}`;
  $('optionsList').innerHTML = q.options.map((o, i) => {
    let cls = 'option-btn';
    if (quiz.struck[quiz.idx + '-' + i]) cls += ' eliminated';
    if (locked) { if (i === q.answer) cls += ' correct'; else if (i === answered) cls += ' incorrect'; }
    else if (answered === i) cls += ' selected';
    return `<div class="option-row"><button class="${cls}" ${locked ? 'disabled' : ''} onclick="selectOption(${i})"><span class="option-letter">${LETTERS[i]}</span><span>${o}</span></button>
      ${locked ? '' : `<button class="strike-btn" title="Eliminate option" aria-label="Eliminate option ${LETTERS[i]}" onclick="strikeOption(${i})"><i class="fa-solid fa-strikethrough"></i></button>`}</div>`;
  }).join('');
  $('explanationBox').classList.toggle('hidden', !locked);
  $('explanationText').textContent = locked ? q.explanation : '';
  $('prevBtn').disabled = quiz.idx === 0;
  $('nextBtn').innerHTML = quiz.idx === quiz.questions.length - 1 ? 'Finish <i class="fa-solid fa-flag-checkered"></i>' : 'Next <i class="fa-solid fa-chevron-right"></i>';
  renderPalette();
}
function renderPalette() {
  $('paletteGrid').innerHTML = quiz.questions.map((q, i) => {
    let c = 'palette-num';
    if (i === quiz.idx) c += ' current';
    const a = quiz.answers[i];
    if (a !== undefined) c += quiz.mode === 'tutor' ? (a === q.answer ? ' correct' : ' incorrect') : ' answered';
    if (bookmarks.includes(q.id)) c += ' flagged';
    return `<button class="${c}" onclick="goTo(${i})">${i + 1}</button>`;
  }).join('');
}
function selectOption(i) {
  if (quiz.mode === 'tutor' && quiz.answers[quiz.idx] !== undefined) return;
  quiz.answers[quiz.idx] = i; renderQuestion();
}
function strikeOption(i) { const k = quiz.idx + '-' + i; quiz.struck[k] = !quiz.struck[k]; renderQuestion(); }
function goTo(i) { quiz.idx = i; renderQuestion(); }
function navigateQuestion(d) {
  const n = quiz.idx + d;
  if (n >= quiz.questions.length) { finishQuiz(); return; }
  if (n >= 0) goTo(n);
}
function toggleBookmark() {
  const id = quiz.questions[quiz.idx].id;
  bookmarks = bookmarks.includes(id) ? bookmarks.filter(b => b !== id) : bookmarks.concat(id);
  store.set('bookmarks', bookmarks); renderQuestion();
}
function confirmExitQuiz() { if (confirm('Leave this quiz? Your answers for this attempt will not be scored.')) showView('dashboard'); }

/* ---------- Results ---------- */
function finishQuiz(timeUp) {
  if (!quiz) return;
  const total = quiz.questions.length;
  const answeredCount = Object.keys(quiz.answers).length;
  if (!timeUp && answeredCount < total && !confirm(`${total - answeredCount} question(s) unanswered. Finish anyway?`)) return;
  stopTimer();
  let correct = 0, incorrect = 0; const bySub = {};
  quiz.incorrectIdx = [];
  quiz.questions.forEach((q, i) => {
    const b = bySub[q.subjectName] = bySub[q.subjectName] || { c: 0, t: 0 };
    b.t++;
    const a = quiz.answers[i];
    if (a === undefined) return;
    const st = stats.subjects[q.subject] = stats.subjects[q.subject] || { a: 0, c: 0 };
    st.a++; stats.attempted++;
    if (a === q.answer) { correct++; b.c++; st.c++; stats.correct++; } else { incorrect++; quiz.incorrectIdx.push(i); }
  });
  const today = new Date().toDateString();
  if (stats.lastDay !== today) {
    const y = new Date(Date.now() - 864e5).toDateString();
    stats.streak = stats.lastDay === y ? stats.streak + 1 : 1; stats.lastDay = today;
  }
  store.set('stats', stats);
  const pct = Math.round(correct / total * 100);
  $('scoreCircle').style.setProperty('--pct', pct);
  $('scorePct').textContent = pct + '%';
  $('scoreHeading').textContent = pct >= 80 ? 'Excellent Work!' : pct >= 50 ? 'Good Effort!' : 'Keep Practising!';
  $('scoreSubtext').textContent = `You scored ${correct} out of ${total}.`;
  $('resCorrect').textContent = correct; $('resIncorrect').textContent = incorrect; $('resSkipped').textContent = total - answeredCount;
  $('subjectBreakdown').innerHTML = Object.entries(bySub).map(([n, b]) => {
    const p = Math.round(b.c / b.t * 100);
    return `<div class="sb-row"><div class="sb-head"><span>${n}</span><span>${b.c}/${b.t} (${p}%)</span></div><div class="progress-track"><div class="progress-fill" style="width:${p}%"></div></div></div>`;
  }).join('');
  $('reviewIncorrectBtn').classList.toggle('hidden', !incorrect);
  showView('results');
}
function reviewIncorrectOnly() { beginQuiz(quiz.incorrectIdx.map(i => quiz.questions[i]), 'tutor', quiz.subject); }
function retakeQuiz() { beginQuiz(shuffle(quiz.questions), quiz.mode, quiz.subject); }

/* ---------- Events ---------- */
function onSearch(e) {
  searchTerm = e.target.value.trim().toLowerCase();
  $('subjectSearch').value = e.target.value; $('mobileSearch').value = e.target.value;
  renderTabs(); renderSubjects();
}
$('subjectSearch').addEventListener('input', onSearch);
$('mobileSearch').addEventListener('input', onSearch);
$('hamburgerBtn').addEventListener('click', toggleMobileMenu);
$('themeToggle').addEventListener('click', () => {
  const dark = document.documentElement.getAttribute('data-theme') !== 'dark';
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  $('themeToggle').innerHTML = `<i class="fa-solid ${dark ? 'fa-sun' : 'fa-moon'}"></i>`;
  store.set('theme', dark ? 'dark' : 'light');
});
document.addEventListener('keydown', e => {
  if ($('quizView').classList.contains('hidden') || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  const i = LETTERS.indexOf(e.key.toUpperCase());
  if (e.key.length === 1 && i > -1) selectOption(i);
  else if (e.key === 'Enter') navigateQuestion(1);
});
if (store.get('theme', 'light') === 'dark') $('themeToggle').click();
renderDashboard();
