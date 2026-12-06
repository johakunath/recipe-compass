// ============================================================
//  RECIPE COMPASS — app.js
//  HTML = Struktur, CSS = Aussehen, JS = Verhalten/Logik
// ============================================================

// ── KI-MODELL ─────────────────────────────────────────────────
// Willst du ein anderes Modell? Nur diese eine Zeile ändern.
//   gpt-6-luna   = günstig & schnell  ($0.10/$0.50 je 1M Tokens)
//   gpt-6.1-terra = ausgewogen        ($1.00/$5.00)
//   gpt-6.1-sol  = das stärkste       ($2.00/$10.00)
const AI_MODEL = 'gpt-6-luna';

// Die GPT-6-Modelle lassen keinen eigenen "temperature"-Wert mehr zu —
// sie antworten immer mit ihrer Standard-Einstellung. Schickt man einen
// Wert mit, lehnt die API die komplette Anfrage ab.
// Nur auf true setzen, wenn du auf ein älteres Modell zurückgehst.
const MODEL_SUPPORTS_TEMPERATURE = false;

// Wie lange das Modell vor der Antwort "nachdenkt".
// 'none' = sofort losschreiben (schnell), 'low' = kurz überlegen.
// Erlaubt sind: 'none', 'low', 'medium', 'high'. Leer ('') = Standard.
const REASONING = {
  suggestions: 'none',   // Vorschläge: Tempo zählt
  recipe:      'low'     // Rezept: lieber kurz nachdenken
};

// ── BILDER ────────────────────────────────────────────────────
// Alle Fotos kommen von Unsplash (kostenlos). Die Zahl ist die
// Foto-ID. Lädt ein Bild mal nicht, zeigt die Karte das Emoji.
const IMG_BASE = 'https://images.unsplash.com/photo-';
function imgUrl(id) {
  return `${IMG_BASE}${id}?w=600&q=70&auto=format&fit=crop`;
}

// ── FRAGEN ────────────────────────────────────────────────────
// Die erste Frage bekommt jeder. Ihre Antwort entscheidet,
// welcher Pfad danach kommt — herzhaft oder süß.
const FIRST_QUESTION = {
  id: 'taste',
  text: 'Worauf hast du heute Lust?',
  a: { emoji: '🍖', label: 'Herzhaft', img: '1544025162-d76694265947' },
  b: { emoji: '🍰', label: 'Süß',      img: '1578985545062-69928b1d9587' }
};

// Willst du eine Frage ergänzen oder streichen?
// Einfach hier in der passenden Liste bearbeiten — sonst nichts.
const PATHS = {
  'Herzhaft': [
    {
      id: 'protein',
      text: 'Mit oder ohne Fleisch?',
      a: { emoji: '🐟', label: 'Fleisch\noder Fisch', img: '1519708227418-c8fd9a32b7a2' },
      b: { emoji: '🥦', label: 'Vegetarisch',          img: '1540420773420-3366772f4999' }
    },
    {
      id: 'time',
      text: 'Wie viel Zeit hast du?',
      a: { emoji: '⚡',  label: 'Schnell\n< 30 Min',    img: '1528735602780-2552fd46c7af' },
      b: { emoji: '👨‍🍳', label: 'Ich nehme\nmir Zeit',  img: '1432139555190-58524dae6a55' }
    },
    {
      id: 'base',
      text: 'Was soll die Basis sein?',
      a: { emoji: '🍝', label: 'Pasta\noder Reis',      img: '1551183053-bf91a1d81141' },
      b: { emoji: '🥔', label: 'Kartoffel\noder Gemüse', img: '1518977676601-b53f82aba655' }
    },
    {
      id: 'cuisine',
      text: 'Welche Küche?',
      a: { emoji: '🌍', label: 'International\n& Exotisch', img: '1595295333158-4742f28fbd85' },
      b: { emoji: '🏠', label: 'Klassisch\n& Vertraut',     img: '1504674900247-0877df9cc836' }
    },
    {
      id: 'weight',
      text: 'Wie satt willst du werden?',
      a: { emoji: '🥗', label: 'Leicht\n& frisch',  img: '1512621776951-a57141f2eefd' },
      b: { emoji: '🍔', label: 'Richtig\nsatt',     img: '1568901346375-23c9450c58cd' }
    },
    {
      id: 'spice',
      text: 'Wie würzig?',
      a: { emoji: '🌶️', label: 'Würzig\n& pikant',  img: '1455619452474-d2be8b1e70cd' },
      b: { emoji: '🧈', label: 'Mild\n& cremig',    img: '1476124369491-e7addf5db371' }
    },
    {
      id: 'mood',
      text: 'Was ist die Stimmung?',
      a: { emoji: '🍲', label: 'Seelenfutter\n& Vertraut', img: '1476718406336-bb5a9690ee2a' },
      b: { emoji: '✨', label: 'Etwas\nBesonderes',        img: '1414235077428-338989a2e8c0' }
    }
  ],

  'Süß': [
    {
      id: 'dessertType',
      text: 'Was schwebt dir vor?',
      a: { emoji: '🍰', label: 'Kuchen\n& Gebäck',      img: '1565958011703-44f9829ba187' },
      b: { emoji: '🍮', label: 'Dessert\n& Süßspeise',  img: '1551024506-0bccd828d307' }
    },
    {
      id: 'temp',
      text: 'Warm oder kalt?',
      a: { emoji: '♨️', label: 'Warm', img: '1484723091739-30a097e8f929' },
      b: { emoji: '🍨', label: 'Kalt', img: '1497034825429-c343d7c6a68f' }
    },
    {
      id: 'effort',
      text: 'Wie viel Aufwand?',
      a: { emoji: '⚡',  label: 'Schnell\n< 30 Min',    img: '1570197788417-0e82375c9371' },
      b: { emoji: '👩‍🍳', label: 'Ich nehme\nmir Zeit',  img: '1509440159596-0249088772ff' }
    },
    {
      id: 'flavor',
      text: 'Welche Richtung?',
      a: { emoji: '🍓', label: 'Fruchtig\n& frisch',      img: '1464965911861-746a04b4bca6' },
      b: { emoji: '🍫', label: 'Schokoladig\n& cremig',   img: '1511381939415-e44015466834' }
    },
    {
      id: 'occasion',
      text: 'Für wen ist es?',
      a: { emoji: '🏡', label: 'Nur für\nuns',  img: '1488477181946-6428a0291777' },
      b: { emoji: '✨', label: 'Für\nGäste',    img: '1555244162-803834f70033' }
    }
  ]
};

// Deutsche Bezeichnungen für den Prompt — die KI antwortet besser,
// wenn Frage UND Antwort in derselben Sprache stehen.
const QUESTION_LABELS = {
  taste: 'Geschmacksrichtung', protein: 'Protein',  time: 'Zeitaufwand',
  base: 'Basis',               cuisine: 'Küche',    weight: 'Sättigung',
  spice: 'Würze',              mood: 'Stimmung',    dessertType: 'Art',
  temp: 'Temperatur',          effort: 'Zeitaufwand', flavor: 'Geschmacksrichtung',
  occasion: 'Anlass'
};

// ── QUELLEN-DATEN ─────────────────────────────────────────────
// domain = wo die Rezepte stehen (für den Suchlink beim Rezept)
// hint   = Hinweis für die KI, wofür die Quelle taugt
const DEFAULT_SOURCES = [
  { id: 'chefkoch',       label: 'Chefkoch.de',     domain: 'chefkoch.de',           checked: true  },
  { id: 'rewe',           label: 'REWE Rezepte',    domain: 'rewe.de',               checked: true,
    hint: 'alltagstaugliche Rezepte mit Zutaten aus dem Supermarkt' },
  { id: 'kitchenstories', label: 'Kitchen Stories', domain: 'kitchenstories.com',    checked: true,
    hint: 'moderne, gut erklärte Rezepte Schritt für Schritt' },
  { id: 'pastaqueen',     label: 'The Pasta Queen', domain: 'thepastaqueen.cooking', checked: true,
    hint: 'italienische Pasta von Nadia Caterina Munno — nur bei Pasta' },
  { id: 'eatsmarter',     label: 'Eatsmarter.de',   domain: 'eatsmarter.de',         checked: true  },
  { id: 'lecker',         label: 'Lecker.de',       domain: 'lecker.de',             checked: false },
  { id: 'essentrinken',   label: 'Essen & Trinken', domain: 'essen-und-trinken.de',  checked: false },
  { id: 'gutekueche',     label: 'Gute Küche',      domain: 'gutekueche.at',         checked: false,
    hint: 'österreichische Hausmannskost' },
  { id: 'allrecipes',     label: 'AllRecipes',      domain: 'allrecipes.com',        checked: false },
  { id: 'bbcgoodfood',    label: 'BBC Good Food',   domain: 'bbcgoodfood.com',       checked: false },
  { id: 'jamieoliver',    label: 'Jamie Oliver',    domain: 'jamieoliver.com',       checked: false },
];

// ── ANTWORT-SCHEMAS ───────────────────────────────────────────
// Damit sagen wir der KI exakt, wie ihre Antwort aussehen MUSS.
// Die API garantiert dann gültiges JSON — kein Raten, kein Absturz.
// ── FOTOS FÜR DIE VORSCHLÄGE ──────────────────────────────────
// Die KI sagt zu jedem Vorschlag, in welche Kategorie er optisch
// passt. Wir zeigen dann ein passendes Symbolfoto aus dieser Liste.
// Mehrere Fotos pro Kategorie = keine Doppelten auf einer Seite.
const CATEGORY_PHOTOS = {
  pasta:       ['1621996346565-e3dbc646d9a9', '1473093226795-af9932fe5856', '1551183053-bf91a1d81141', '1563379926898-05f4575a45d8'],
  reis:        ['1603133872878-684f208fb84b', '1476124369491-e7addf5db371', '1512058564366-18510be2db19'],
  haehnchen:   ['1598103442097-8b74394b95c6', '1532550907401-a500c9a57435', '1604908176997-125f25cc6f3d'],
  fleisch:     ['1544025162-d76694265947', '1432139555190-58524dae6a55'],
  fisch:       ['1519708227418-c8fd9a32b7a2'],
  suppe:       ['1547592166-23ac45744acd', '1476718406336-bb5a9690ee2a', '1534939561126-855b8675edd7'],
  salat:       ['1512621776951-a57141f2eefd', '1546069901-ba9599a7e63c', '1604909052743-94e838986d24'],
  gemuese:     ['1540420773420-3366772f4999', '1473093295043-cdd812d0e601'],
  kartoffel:   ['1518977676601-b53f82aba655'],
  auflauf:     ['1574894709920-11b28e7367e3'],
  pizza:       ['1513104890138-7c749659a591', '1565299624946-b28f40a0ae38'],
  burger:      ['1568901346375-23c9450c58cd', '1528735602780-2552fd46c7af'],
  asiatisch:   ['1595295333158-4742f28fbd85', '1455619452474-d2be8b1e70cd', '1546833999-b9f581a1996d'],
  wrap:        ['1565299585323-38d6b0865b47'],
  ei:          ['1525351484163-7529414344d8'],
  kuchen:      ['1578985545062-69928b1d9587', '1565958011703-44f9829ba187', '1533134242443-d4fd215305ad', '1519915028121-7d3463d20b13'],
  gebaeck:     ['1499636136210-6f4ee915583e', '1607958996333-41aef7caefaa', '1509440159596-0249088772ff'],
  dessert:     ['1551024506-0bccd828d307', '1488477181946-6428a0291777', '1563805042-7684c019e1cb', '1571877227200-a0d98ea607e9'],
  eis:         ['1497034825429-c343d7c6a68f', '1570197788417-0e82375c9371'],
  pfannkuchen: ['1528207776546-365bb710ee93', '1567620905732-2d1ec7ab7445', '1562376552-0d160a2f238d', '1484723091739-30a097e8f929'],
  obst:        ['1464965911861-746a04b4bca6'],
  schokolade:  ['1511381939415-e44015466834'],
  sonstiges:   ['1504674900247-0877df9cc836', '1414235077428-338989a2e8c0', '1498837167922-ddd27525d352']
};

const DIFFICULTY_LEVELS = ['einfach', 'mittel', 'anspruchsvoll'];

const SCHEMA_SUGGESTIONS = {
  type: 'object',
  properties: {
    recipes: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          emoji:      { type: 'string' },
          name:       { type: 'string' },
          tagline:    { type: 'string' },
          minutes:    { type: 'integer' },
          difficulty: { type: 'string', enum: DIFFICULTY_LEVELS },
          category:   { type: 'string', enum: Object.keys(CATEGORY_PHOTOS) },
          fridgeUsed: { type: 'array', items: { type: 'string' } },
          photoQuery: { type: 'string' },
          source:     { type: 'string' }
        },
        required: ['emoji', 'name', 'tagline', 'minutes', 'difficulty',
                   'category', 'fridgeUsed', 'photoQuery', 'source'],
        additionalProperties: false
      }
    }
  },
  required: ['recipes'],
  additionalProperties: false
};

const SCHEMA_RECIPE = {
  type: 'object',
  properties: {
    emoji:       { type: 'string' },
    title:       { type: 'string' },
    intro:       { type: 'string' },
    servings:    { type: 'string' },
    totalTime:   { type: 'string' },
    ingredients: { type: 'array', items: { type: 'string' } },
    steps:       { type: 'array', items: { type: 'string' } },
    sourceName:  { type: 'string' },
    sourceUrl:   { type: 'string' }
  },
  required: ['emoji', 'title', 'intro', 'servings', 'totalTime',
             'ingredients', 'steps', 'sourceName', 'sourceUrl'],
  additionalProperties: false
};

// ── ZUSTAND (State) ───────────────────────────────────────────
let activePath       = [];
let currentQuestion  = 0;
let answers          = {};
let fridge           = '';
let refinement       = '';
let seenNames        = [];
let currentResults   = [];
let currentRecipe    = null;
let currentResultIdx = -1;
let recipeOrigin     = 'results';
let isLoading        = false;  // läuft gerade die Vorschlags-Suche?
let isLoadingDetail  = false;  // wird gerade ein Rezept geladen?
let suggestionsAbort = null;   // damit lässt sich die laufende Suche abbrechen
let usedPhotos       = new Set(); // Fotos, die schon auf der Seite sind
let shoppingItems    = [];   // { text, have, checked }

// ── START ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initSources();
  renderSourcesList();
  showApiKeyStatus();
});

// ── HELL / DUNKEL ─────────────────────────────────────────────
function systemPrefersDark() {
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function initTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark' || saved === 'light') {
    document.documentElement.setAttribute('data-theme', saved);
  }
  updateThemeIcon();
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  let next;
  if (current === 'dark')       next = 'light';
  else if (current === 'light') next = 'dark';
  else                          next = systemPrefersDark() ? 'light' : 'dark';

  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeIcon();
}

function updateThemeIcon() {
  const icon = document.getElementById('theme-icon');
  if (!icon) return;
  const theme  = document.documentElement.getAttribute('data-theme');
  const isDark = theme === 'dark' || (!theme && systemPrefersDark());
  icon.textContent = isDark ? '☀️' : '🌙';
}

// ── SCREENS ───────────────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

// ── QUIZ ──────────────────────────────────────────────────────
function startQuiz() {
  activePath      = [FIRST_QUESTION];
  currentQuestion = 0;
  answers         = {};
  fridge          = '';
  refinement      = '';
  seenNames       = [];
  document.getElementById('fridge-input').value = '';
  showScreen('screen-quiz');
  renderQuestion();
}

function renderQuestion() {
  const q     = activePath[currentQuestion];
  const total = activePath.length;

  // Vor der ersten Antwort kennen wir die Gesamtzahl noch nicht —
  // dann zeigen wir sie ehrlicherweise auch nicht an.
  document.getElementById('question-counter').textContent =
    total > 1 ? `Frage ${currentQuestion + 1} von ${total}` : 'Frage 1';

  document.getElementById('progress-fill').style.width =
    (currentQuestion / Math.max(total, 2)) * 100 + '%';

  document.getElementById('question-text').textContent = q.text;
  document.getElementById('emoji-a').textContent = q.a.emoji;
  document.getElementById('label-a').textContent = q.a.label;
  document.getElementById('emoji-b').textContent = q.b.emoji;
  document.getElementById('label-b').textContent = q.b.label;

  setChoiceImage('a', q.a.img);
  setChoiceImage('b', q.b.img);
  preloadNextImages();

  document.getElementById('choice-a').classList.remove('selected');
  document.getElementById('choice-b').classList.remove('selected');
}

// Setzt das Foto einer Karte. Schlägt das Laden fehl, bleibt
// einfach das Emoji sichtbar — die App sieht nie kaputt aus.
function setChoiceImage(slot, photoId) {
  const img = document.getElementById('img-' + slot);
  img.classList.remove('loaded');
  img.removeAttribute('src');
  if (!photoId) return;

  img.onload  = () => img.classList.add('loaded');
  img.onerror = () => { img.removeAttribute('src'); img.classList.remove('loaded'); };
  img.src = imgUrl(photoId);
}

// Lädt die Bilder der nächsten Frage schon mal im Hintergrund,
// damit der Wechsel ohne Flackern passiert.
function preloadNextImages() {
  const next = activePath[currentQuestion + 1];
  if (!next) return;
  [next.a.img, next.b.img].forEach(id => {
    if (id) { const i = new Image(); i.src = imgUrl(id); }
  });
}

function answer(choice) {
  const q   = activePath[currentQuestion];
  const val = (choice === 'a' ? q.a.label : q.b.label).replace(/\n/g, ' ');

  answers[q.id] = val;

  // War das die erste Frage? Dann steht jetzt der Pfad fest.
  if (q.id === FIRST_QUESTION.id) {
    activePath = [FIRST_QUESTION, ...(PATHS[val] || [])];
    // Bilder des neuen Pfads vorladen
    (PATHS[val] || []).slice(0, 2).forEach(nq => {
      [nq.a.img, nq.b.img].forEach(id => { if (id) { const i = new Image(); i.src = imgUrl(id); } });
    });
  }

  document.getElementById(`choice-${choice}`).classList.add('selected');

  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion < activePath.length) {
      renderQuestion();
    } else {
      showScreen('screen-fridge');
    }
  }, 320);
}

function restartQuiz() {
  showScreen('screen-start');
}

// ── KÜHLSCHRANK ───────────────────────────────────────────────
function submitFridge() {
  fridge = document.getElementById('fridge-input').value.trim();
  return fetchRecipes();
}

function skipFridge() {
  fridge = '';
  return fetchRecipes();
}

// ── API: REZEPTE VORSCHLAGEN ──────────────────────────────────
async function fetchRecipes() {
  // Schützt vor Doppelklick: sonst zwei Anfragen, doppelte Kosten.
  if (isLoading) return;
  if (!requireApiKey()) return;

  isLoading = true;

  const answerText = Object.entries(answers)
    .map(([key, val]) => `${QUESTION_LABELS[key] || key}: ${val}`)
    .join(', ');

  const selectedSources = getSelectedSources();

  const parts = [
    'Du bist ein hilfreicher Kochassistent. Antworte auf Deutsch.',
    '',
    `Wünsche: ${answerText}.`
  ];

  if (fridge) {
    parts.push(
      `Vorhandene Zutaten: ${fridge}.`,
      'Bevorzuge Rezepte, die möglichst viele davon verwenden. ' +
      'Es müssen aber nicht alle vorkommen.'
    );
  }
  if (selectedSources.length > 0) {
    parts.push(
      `Lieblingsquellen: ${sourcesForPrompt()}.`,
      'Ordne jedem Vorschlag die Quelle zu, zu deren Stil er am besten passt — ' +
      'aber nur Quellen, die zum Gericht passen. Verteile die Vorschläge auf ' +
      'mehrere Quellen, wenn es sinnvoll ist.',
      'source: nur der Name der Quelle, genau wie oben geschrieben.'
    );
  }
  if (refinement) {
    parts.push(`Zusätzlicher Wunsch: ${refinement}.`);
  }
  if (seenNames.length > 0) {
    parts.push(`Schlage KEINES dieser Rezepte erneut vor: ${seenNames.join(', ')}.`);
  }

  parts.push(
    '',
    'Schlage genau 5 passende, konkrete Rezepte vor. Der beste Treffer zuerst.',
    'name: kurz und griffig, höchstens 5 Wörter.',
    'tagline: höchstens 6 Wörter, kein ganzer Satz.',
    'minutes: realistische Gesamtzeit in Minuten.',
    'category: was auf einem Foto des fertigen Gerichts am ehesten zu sehen wäre.',
    'photoQuery: 2 bis 3 englische Wörter, mit denen man ein Foto genau dieses ' +
    'Gerichts suchen würde, z.B. "chicken zucchini pasta".',
    'fridgeUsed: welche der vorhandenen Zutaten das Rezept nutzt, genau so ' +
    'geschrieben wie oben. Ohne vorhandene Zutaten: leere Liste.'
  );

  // Sofort die Ergebnis-Seite zeigen — mit Platzhaltern. Jede Karte
  // wird ersetzt, sobald die KI diesen Vorschlag fertig geschrieben hat.
  currentResults   = [];
  suggestionsAbort = new AbortController();
  startResultsStream();

  try {
    const data = await callOpenAI(parts.join('\n'), {
      schema:      SCHEMA_SUGGESTIONS,
      schemaName:  'rezept_vorschlaege',
      temperature: 0.8,
      reasoning:   REASONING.suggestions,
      signal:      suggestionsAbort.signal,
      onText: text => {
        const done = completedObjects(text);
        for (let i = currentResults.length; i < done.length; i++) addStreamedResult(done[i]);
      }
    });

    // Sicherheitsnetz: falls beim Mitlesen ein Vorschlag durchgerutscht ist
    const all = data.recipes || [];
    for (let i = currentResults.length; i < all.length; i++) addStreamedResult(all[i]);
  } catch (err) {
    // Abgebrochen (Nutzer hat schon eine Karte angetippt) oder mittendrin
    // abgerissen: was schon da ist, bleibt einfach stehen.
    if (err.name !== 'AbortError' && currentResults.length === 0) {
      showError(err, () => fetchRecipes());
    }
  } finally {
    seenNames        = seenNames.concat(currentResults.map(r => r.name));
    isLoading        = false;
    suggestionsAbort = null;
    finishResultsStream();
  }
}

// Liest aus dem noch unfertigen Antworttext alle Vorschläge heraus,
// die schon komplett sind. Die Antwort sieht so aus:
//   {"recipes":[ {…fertig…}, {…fertig…}, {…noch am Schreib
// Wir zählen geschweifte Klammern: Jede Klammer der zweiten Ebene,
// die wieder zugeht, ist ein fertiger Vorschlag.
function completedObjects(text) {
  const found = [];
  let depth = 0, inString = false, escaped = false, start = -1;

  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inString) {                       // Klammern in Texten zählen nicht
      if (escaped)         escaped = false;
      else if (c === '\\') escaped = true;
      else if (c === '"')  inString = false;
      continue;
    }
    if (c === '"') inString = true;
    else if (c === '{') { depth++; if (depth === 2) start = i; }
    else if (c === '}') {
      if (depth === 2 && start >= 0) {
        try { found.push(JSON.parse(text.slice(start, i + 1))); } catch {}
        start = -1;
      }
      depth--;
    }
  }
  return found;
}

// "Weitere Ideen" — gleiche Wünsche, aber nichts doppelt.
function fetchMoreIdeas() {
  return fetchRecipes();
}

// ── VERFEINERN ────────────────────────────────────────────────
function toggleRefineBox() {
  const box = document.getElementById('refine-box');
  box.classList.toggle('hidden');
  if (!box.classList.contains('hidden')) {
    document.getElementById('refine-input').focus();
  }
}

function applyRefinement() {
  const input = document.getElementById('refine-input');
  const val   = input.value.trim();
  if (!val) return;

  refinement  = val;
  seenNames   = [];   // Neue Richtung → alte Treffer dürfen wiederkommen
  input.value = '';
  document.getElementById('refine-box').classList.add('hidden');
  return fetchRecipes();
}

function quickRefine(text) {
  document.getElementById('refine-input').value = text;
  return applyRefinement();
}

// ── ERGEBNISSE ANZEIGEN ───────────────────────────────────────
function updateLegend() {
  // Erklärzeile nur mit Kühlschrank-Symbol, wenn es etwas zu zeigen gibt
  document.getElementById('results-legend').textContent = fridgeTerms().length > 0
    ? '⏱ Zeit  ·  ●○○ Aufwand  ·  🧊 aus deinem Kühlschrank'
    : '⏱ Zeit  ·  ●○○ Aufwand';

  const credit = document.getElementById('photo-credit');
  credit.classList.toggle('hidden', getPhotoMode() !== 'search');
  credit.textContent = getUnsplashKey()
    ? 'Fotos: Unsplash'
    : 'Fotos: frei lizenziert via Openverse';
}

// Zeigt die Seite sofort mit fünf grauen Platzhalter-Karten.
function startResultsStream() {
  const list = document.getElementById('results-list');
  list.innerHTML = '';
  usedPhotos = new Set();
  updateLegend();

  for (let i = 0; i < 5; i++) list.appendChild(skeletonCard(i));

  document.getElementById('refine-box').classList.add('hidden');
  document.getElementById('screen-results').classList.add('is-streaming');
  showScreen('screen-results');
}

// Ein Vorschlag ist fertig: Platzhalter gegen echte Karte tauschen.
function addStreamedResult(recipe) {
  const index = currentResults.length;
  currentResults.push(recipe);

  const list        = document.getElementById('results-list');
  const card        = resultCard(recipe, index);
  const placeholder = list.children[index];

  if (placeholder) list.replaceChild(card, placeholder);
  else             list.appendChild(card);
}

// Suche vorbei: übrige Platzhalter weg, Knöpfe wieder freigeben.
function finishResultsStream() {
  document.querySelectorAll('#results-list .is-skeleton').forEach(el => el.remove());
  document.getElementById('screen-results').classList.remove('is-streaming');
}

// Baut die komplette Liste neu auf (ohne Streaming).
function showResults() {
  const list = document.getElementById('results-list');
  list.innerHTML = '';
  usedPhotos = new Set();
  updateLegend();

  currentResults.forEach((r, i) => list.appendChild(resultCard(r, i)));

  finishResultsStream();
  showScreen('screen-results');
}

function skeletonCard(index) {
  const card = document.createElement('div');
  card.className = 'result-card is-skeleton' + (index === 0 ? ' is-top' : '');

  const media = document.createElement('div');
  media.className = 'result-media';

  const facts = document.createElement('div');
  facts.className = 'result-facts';
  facts.append(document.createElement('i'), document.createElement('i'));

  card.append(media, facts);
  return card;
}

// ── FOTOS ─────────────────────────────────────────────────────
// Zwei Arten, ein Foto zu finden:
//   'search' = Bildsuche nach genau diesem Gericht (passt besser,
//              sind aber Fotos von Hobbyköchen)
//   'symbol' = hübsches Profi-Foto aus unserer festen Liste
//              (passt nur ungefähr)
function getPhotoMode() {
  return localStorage.getItem('photo_mode') === 'symbol' ? 'symbol' : 'search';
}

function setPhotoMode(mode) {
  localStorage.setItem('photo_mode', mode);
}

// Symbolfoto aus der festen Liste — ohne Doppelte auf einer Seite.
function pickSymbolPhoto(category) {
  const pool = (CATEGORY_PHOTOS[category] || []).concat(CATEGORY_PHOTOS.sonstiges);
  const id   = pool.find(p => !usedPhotos.has(p)) || pool[0];
  usedPhotos.add(id);
  return id;
}

// Bildsuche. Zwei Quellen:
//   Unsplash  = Profi-Fotos, braucht einen (kostenlosen) eigenen Key
//   Openverse = frei lizenzierte Hobbyfotos, kein Key nötig
// Mit Unsplash-Key nehmen wir Unsplash, sonst Openverse.
const UNSPLASH_URL  = 'https://api.unsplash.com/search/photos';
const OPENVERSE_URL = 'https://api.openverse.org/v1/images/';
const photoCache = {};   // Suchbegriff → Trefferliste (spart Anfragen)

// Unsplash erlaubt kostenlos nur 50 Anfragen pro Stunde. Deshalb:
//  - merken wir uns Treffer dauerhaft im Browser (PHOTO_STORE),
//  - und legen eine Pause ein, sobald das Limit erreicht ist.
const PHOTO_STORE       = 'photo_cache_v1';
const PHOTO_STORE_MAX   = 150;               // so viele Gerichte merken wir uns
const UNSPLASH_PAUSE_MS = 15 * 60 * 1000;    // 15 Minuten
let   unsplashPausedUntil = 0;

function getUnsplashKey() {
  return localStorage.getItem('unsplash_api_key') || '';
}

function photoProvider() {
  if (!getUnsplashKey()) return 'openverse';
  return Date.now() < unsplashPausedUntil ? 'pause' : 'unsplash';
}

async function searchPhoto(query) {
  const words = String(query || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return null;

  const provider = photoProvider();
  if (provider === 'pause') return null;   // Limit erreicht → Symbolfoto

  // Das letzte Wort ist im Englischen das eigentliche Gericht
  // ("chicken zucchini RISOTTO"). Fotos, deren Beschreibung dieses Wort
  // enthält, sind die sichersten Treffer.
  const dishWord = words[words.length - 1];
  const dish     = dishWord.replace(/e?s$/, '');

  // Welche Suchbegriffe probieren wir der Reihe nach?
  //  Unsplash : sparsam — der volle Begriff, nur bei null Treffern das Gericht allein
  //  Openverse: vorne Wörter weglassen ("creamy chicken pasta" → "chicken pasta" → "pasta")
  const queries = provider === 'unsplash'
    ? [words.join(' '), dishWord]
    : [words.join(' '), words.slice(1).join(' '), words.slice(2).join(' ')];

  let secondBest = null;
  const tried = new Set();

  for (const q of queries) {
    if (!q || tried.has(q)) continue;
    tried.add(q);

    const hits = await photoHits(q, provider);
    const free = hits.filter(h => !usedPhotos.has(h.key));

    const sure = free.find(h => h.text.includes(dish));
    if (sure) return usePhoto(sure);

    if (provider === 'unsplash') {
      // Unsplash sortiert selbst gut nach Relevanz — dort darf notfalls der
      // erste Treffer ran. Und: gab es Treffer, sparen wir die zweite Anfrage.
      if (!secondBest && free.length > 0) secondBest = free[0];
      if (hits.length > 0) break;
    }
  }
  return secondBest ? usePhoto(secondBest) : null;
}

function usePhoto(hit) {
  usedPhotos.add(hit.key);
  return hit;
}

async function photoHits(q, provider) {
  const cacheKey = provider + ':' + q;
  if (photoCache[cacheKey]) return photoCache[cacheKey];

  // Unsplash-Treffer von früher? Dann kostet es keine Anfrage.
  if (provider === 'unsplash') {
    const stored = readPhotoStore()[q];
    if (stored) return (photoCache[cacheKey] = stored);
  }

  // Limit gerade erreicht? Dann gar nicht erst anfragen.
  if (provider === 'unsplash' && Date.now() < unsplashPausedUntil) return [];

  try {
    const hits = provider === 'unsplash' ? await unsplashHits(q) : await openverseHits(q);
    photoCache[cacheKey] = hits;
    if (provider === 'unsplash') writePhotoStore(q, hits);
    return hits;
  } catch {
    return [];   // Kein Netz, Key falsch, Limit erreicht → Symbolfoto
  }
}

function readPhotoStore() {
  try { return JSON.parse(localStorage.getItem(PHOTO_STORE) || '{}'); }
  catch { return {}; }
}

function writePhotoStore(q, hits) {
  try {
    const store = readPhotoStore();
    store[q] = hits.slice(0, 6);

    // Wird es zu viel, fliegen die ältesten Einträge raus.
    const keys = Object.keys(store);
    keys.slice(0, Math.max(0, keys.length - PHOTO_STORE_MAX)).forEach(k => delete store[k]);

    localStorage.setItem(PHOTO_STORE, JSON.stringify(store));
  } catch {}   // Speicher voll? Dann eben ohne Merken.
}

async function unsplashHits(q) {
  const params = new URLSearchParams({
    query: q, per_page: '10', orientation: 'landscape', content_filter: 'high'
  });
  const res = await fetch(UNSPLASH_URL + '?' + params, {
    headers: { Authorization: 'Client-ID ' + getUnsplashKey() }
  });

  if (res.status === 403 || res.status === 429) {
    unsplashPausedUntil = Date.now() + UNSPLASH_PAUSE_MS;   // Stundenlimit erreicht
  }
  if (!res.ok) throw new Error('Unsplash ' + res.status);

  const data = await res.json();
  return (data.results || []).map(p => ({
    key:    'unsplash:' + p.id,
    text:   ((p.alt_description || '') + ' ' + (p.description || '')).toLowerCase(),
    thumb:  p.urls.small,
    large:  p.urls.regular,
    credit: `Foto: ${(p.user && p.user.name) || 'unbekannt'} · Unsplash`
  }));
}

async function openverseHits(q) {
  const params = new URLSearchParams({
    q, page_size: '10', category: 'photograph', mature: 'false'
  });
  const res = await fetch(OPENVERSE_URL + '?' + params);
  if (!res.ok) throw new Error('Openverse ' + res.status);

  const data = await res.json();
  return (data.results || []).filter(isUsablePhoto).map(p => ({
    // Gleicher Fotograf + gleicher Titel = meist dieselbe Fotoserie
    key:    (p.creator || '') + '|' + (p.title || p.id),
    text:   ((p.title || '') + ' ' + (p.tags || []).map(t => t.name).join(' ')).toLowerCase(),
    thumb:  p.thumbnail,
    // Flickr liefert handliche 1024px-Bilder; anderswo wären es
    // womöglich riesige Originale, dann lieber das Vorschaubild.
    large:  p.source === 'flickr' ? p.url : p.thumbnail,
    credit: `Foto: ${p.creator || 'unbekannt'} · CC ${String(p.license || '').toUpperCase()} · via Openverse`
  }));
}

// Sortiert Hochkant-Schnipsel und Mini-Bilder aus.
function isUsablePhoto(p) {
  if (!p.url || !p.thumbnail || !p.width || !p.height) return false;
  if (p.width < 500) return false;
  const ratio = p.width / p.height;
  return ratio >= 0.8 && ratio <= 2.2;
}

// Setzt das Foto einer Karte. Reihenfolge: Bildsuche → Symbolfoto → Emoji.
async function loadCardPhoto(img, recipe, big) {
  const show = (url, credit, onFail) => {
    img.onload  = () => img.classList.add('loaded');
    img.onerror = onFail;
    img.title   = credit || '';
    img.src     = url;
  };
  const useSymbol = () => show(imgUrl(pickSymbolPhoto(recipe.category)), '', () => img.remove());

  if (getPhotoMode() !== 'search' || !recipe.photoQuery) return useSymbol();

  const hit = await searchPhoto(recipe.photoQuery);
  if (!hit) return useSymbol();

  show(big ? hit.large : hit.thumb, hit.credit, useSymbol);
}

// Baut eine Vorschlagskarte: Foto mit Titel, darunter die Fakten.
// Die erste Karte (bester Treffer) wird groß dargestellt.
function resultCard(r, index) {
  const card = document.createElement('button');
  card.className = 'result-card' + (index === 0 ? ' is-top' : '');
  card.onclick   = () => fetchRecipeDetail(index);

  // ── Bildbereich ──
  const media = document.createElement('div');
  media.className = 'result-media';

  const fallback = document.createElement('span');
  fallback.className   = 'result-fallback';
  fallback.textContent = r.emoji || '🍽️';

  const img = document.createElement('img');
  img.className = 'result-img';
  img.alt       = '';
  loadCardPhoto(img, r, index === 0);   // läuft im Hintergrund weiter

  const title = document.createElement('div');
  title.className = 'result-title';
  const h3 = document.createElement('h3');
  h3.textContent = r.name;
  title.appendChild(h3);

  // Kurzer Zusatz nur auf der großen Karte — sonst wird es zu voll
  const tagline = r.tagline || r.description;
  if (index === 0 && tagline) {
    const p = document.createElement('p');
    p.textContent = tagline;
    title.appendChild(p);
  }

  media.append(fallback, img, title);

  if (index === 0) {
    const badge = document.createElement('span');
    badge.className   = 'result-badge';
    badge.textContent = '★ Bester Treffer';
    media.appendChild(badge);
  }

  // ── Faktenzeile ──
  const facts = document.createElement('div');
  facts.className = 'result-facts';

  if (r.minutes) {
    facts.appendChild(factChip('⏱ ' + r.minutes + (index === 0 ? ' Min' : '′'), 'Gesamtzeit'));
  }
  if (r.difficulty) {
    facts.appendChild(difficultyDots(r.difficulty, index === 0));
  }

  const total = fridgeTerms().length;
  if (total > 0) {
    const n    = Math.min((r.fridgeUsed || []).length, total);
    const chip = factChip(`🧊 ${n}/${total}`, 'Zutaten aus deinem Kühlschrank');
    if (n > 0) chip.classList.add('is-good');
    facts.appendChild(chip);
  }

  if (index === 0 && r.source) {
    const src = document.createElement('span');
    src.className   = 'result-source';
    src.textContent = r.source;
    media.appendChild(src);
  }

  card.append(media, facts);
  return card;
}

function factChip(text, title) {
  const span = document.createElement('span');
  span.className   = 'fact';
  span.textContent = text;
  span.title       = title;
  return span;
}

// Aufwand als drei Punkte: ●○○ einfach, ●●○ mittel, ●●● anspruchsvoll
function difficultyDots(level, withLabel) {
  const filled = Math.max(1, DIFFICULTY_LEVELS.indexOf(level) + 1);
  const wrap   = document.createElement('span');
  wrap.className = 'fact dots-fact';
  wrap.title     = 'Aufwand: ' + level;

  for (let i = 1; i <= 3; i++) {
    const dot = document.createElement('i');
    if (i <= filled) dot.className = 'on';
    wrap.appendChild(dot);
  }
  if (withLabel) {
    const label = document.createElement('span');
    label.textContent = level;
    wrap.appendChild(label);
  }
  return wrap;
}

// ── API: REZEPT-DETAILS LADEN ─────────────────────────────────
async function fetchRecipeDetail(index) {
  const suggestion = currentResults[index];
  currentResultIdx = index;
  recipeOrigin     = 'results';

  // Schon mal geladen? Dann kostenlos aus dem Speicher.
  if (suggestion.detail) {
    openRecipe(suggestion.detail);
    return;
  }

  if (isLoadingDetail) return;
  if (!requireApiKey()) return;

  // Läuft die Vorschlags-Suche noch? Dann brechen wir sie ab —
  // der Nutzer hat sich ja offenbar schon entschieden.
  if (suggestionsAbort) suggestionsAbort.abort();

  isLoadingDetail = true;
  showLoading('📖', 'Lade Rezept…', suggestion.name);

  const selectedSources = getSelectedSources();

  const parts = [
    `Erstelle ein vollständiges, erprobtes Rezept für "${suggestion.name}". Antworte auf Deutsch.`
  ];
  const chosen = findSource(suggestion.source);
  if (chosen) {
    parts.push(`Orientiere dich an Stil und Art von ${chosen.label}` +
               (chosen.hint ? ` (${chosen.hint})` : '') + '.');
  } else if (selectedSources.length > 0) {
    parts.push(`Orientiere dich an: ${sourcesForPrompt()}.`);
  }
  if (fridge) {
    parts.push(`Diese Zutaten sind vorhanden: ${fridge}.`);
  }
  parts.push(
    'Mengenangaben für 2 Personen, außer es ergibt keinen Sinn.',
    'Jede Zutat als eigener Eintrag mit Menge, z.B. "200 g Mehl".',
    'sourceName: Name der Quelle, an der du dich orientiert hast. sourceUrl: leer lassen.'
  );

  try {
    const detail = await callOpenAI(parts.join('\n'), {
      schema:      SCHEMA_RECIPE,
      schemaName:  'rezept',
      temperature: 0.4,
      reasoning:   REASONING.recipe
    });

    if (!detail.sourceName) detail.sourceName = suggestion.source || '';
    suggestion.detail = detail;   // Für nächstes Mal merken
    openRecipe(detail);
  } catch (err) {
    showError(err, () => fetchRecipeDetail(index));
  } finally {
    isLoadingDetail = false;
  }
}

function openRecipe(recipe) {
  currentRecipe = recipe;
  renderRecipe(recipe);
  setSaveButton(isFavorite(recipe));
  showScreen('screen-recipe');
}

// Baut das Rezept aus echten HTML-Elementen auf.
// Wichtig: textContent statt innerHTML — so kann Text aus der
// KI-Antwort niemals als Code interpretiert werden.
function renderRecipe(r) {
  const box = document.getElementById('recipe-content');
  box.innerHTML = '';

  // Alte Favoriten wurden noch als fertiges HTML gespeichert
  if (!r.ingredients && r.html) {
    box.innerHTML = r.html;
    return;
  }

  const h2 = document.createElement('h2');
  h2.textContent = `${r.emoji || '🍽️'} ${r.title || r.name || 'Rezept'}`;
  box.appendChild(h2);

  if (r.servings || r.totalTime) {
    const meta = document.createElement('div');
    meta.className = 'recipe-meta';
    if (r.servings)  meta.appendChild(metaChip('👥', r.servings));
    if (r.totalTime) meta.appendChild(metaChip('⏱️', r.totalTime));
    box.appendChild(meta);
  }

  if (r.intro) {
    const p = document.createElement('p');
    p.textContent = r.intro;
    box.appendChild(p);
  }

  if (r.ingredients && r.ingredients.length) {
    box.appendChild(sectionTitle('Zutaten'));
    box.appendChild(listOf('ul', r.ingredients));
  }

  if (r.steps && r.steps.length) {
    box.appendChild(sectionTitle('Zubereitung'));
    box.appendChild(listOf('ol', r.steps));
  }

  if (r.sourceName || r.title) {
    // Die KI kann keine Webseiten aufrufen — ihre Links wären oft erfunden.
    // Darum verlinken wir eine Suche nach dem Gericht auf der Quell-Seite.
    const src   = findSource(r.sourceName);
    const title = r.title || r.name || '';
    const query = src && src.domain ? `${title} site:${src.domain}` : `${title} Rezept`;

    const p = document.createElement('p');
    p.className = 'recipe-source';
    if (r.sourceName) {
      p.appendChild(document.createTextNode(`Im Stil von ${src ? src.label : r.sourceName} · `));
    }
    const a = document.createElement('a');
    a.href        = 'https://www.google.com/search?q=' + encodeURIComponent(query);
    a.target      = '_blank';
    a.rel         = 'noopener noreferrer';
    a.textContent = src ? 'Dort ähnliche Rezepte suchen ↗' : 'Ähnliche Rezepte suchen ↗';
    p.appendChild(a);
    box.appendChild(p);
  }
}

// Kleine Helfer, damit renderRecipe lesbar bleibt
function metaChip(icon, text) {
  const span = document.createElement('span');
  span.textContent = `${icon} ${text}`;
  return span;
}

function sectionTitle(text) {
  const h3 = document.createElement('h3');
  h3.textContent = text;
  return h3;
}

function listOf(tag, items) {
  const list = document.createElement(tag);
  items.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    list.appendChild(li);
  });
  return list;
}

function goBackFromRecipe() {
  if (recipeOrigin === 'favorites') showFavorites();
  else                              showScreen('screen-results');
}

// ══════════════════════════════════════════════════════════════
//  EINKAUFSLISTE
// ══════════════════════════════════════════════════════════════

// Dinge, die praktisch jeder im Haus hat oder die man gar nicht
// kaufen kann. Die sollen nicht auf der Einkaufsliste landen.
// Hier kannst du jederzeit etwas ergänzen oder streichen.
const VORRAT = [
  'salz', 'pfeffer', 'wasser', 'muskat', 'zucker',
  'nach belieben', 'etwas ', 'zum abschmecken', 'optional'
];

// Zerlegt das Kühlschrank-Feld in einzelne Begriffe.
function fridgeTerms() {
  return fridge
    .split(/[,;\n]+/)
    .map(s => s.trim().toLowerCase())
    .filter(s => s.length >= 3);
}

// Entscheidet, in welche Gruppe eine Zutat gehört:
//   'fridge' = hast du laut Kühlschrank-Feld
//   'pantry' = Vorrat, muss man nicht kaufen
//   'buy'    = auf die Einkaufsliste
// Per Antippen jederzeit umschaltbar.
function classifyIngredient(ingredient) {
  const low = ingredient.toLowerCase();
  if (fridgeTerms().some(term => low.includes(term))) return 'fridge';
  if (VORRAT.some(term => low.includes(term)))        return 'pantry';
  return 'buy';
}

function shoppingStorageKey() {
  return 'shop:' + recipeKey(currentRecipe || {});
}

function openShoppingList() {
  if (!currentRecipe) return;

  const ingredients = currentRecipe.ingredients || [];
  if (ingredients.length === 0) {
    alert('Für dieses Rezept sind keine Zutaten hinterlegt.');
    return;
  }

  // Früher gesetzte Haken und Umschaltungen wiederherstellen
  let saved = { checked: {}, moved: {} };
  try {
    const raw = JSON.parse(localStorage.getItem(shoppingStorageKey()) || '{}');
    if (raw.checked || raw.moved) saved = { checked: raw.checked || {}, moved: raw.moved || {} };
  } catch {}

  shoppingItems = ingredients.map(text => {
    const auto = classifyIngredient(text);
    // Hat der Nutzer die Zutat selbst umgeschaltet? Dann gilt das.
    const source = saved.moved[text] || auto;
    return {
      text,
      source,                       // 'fridge' | 'pantry' | 'buy'
      have:    source !== 'buy',
      checked: saved.checked[text] === true
    };
  });

  renderShoppingList();
  showScreen('screen-shopping');
}

// Schiebt eine Zutat zwischen "einkaufen" und "hab ich" hin und her.
function toggleItemSource(item) {
  item.source = item.have ? 'buy' : 'pantry';
  item.have   = !item.have;
  persistShopping();
  renderShoppingList();
}

function renderShoppingList() {
  const list = document.getElementById('shopping-list');
  list.innerHTML = '';

  const toBuy  = shoppingItems.filter(i => i.source === 'buy');
  const fromFr = shoppingItems.filter(i => i.source === 'fridge');
  const pantry = shoppingItems.filter(i => i.source === 'pantry');

  document.getElementById('shopping-sub').textContent =
    `${toBuy.length} zu kaufen · ${fromFr.length + pantry.length} hast du schon`;

  if (toBuy.length > 0) {
    list.appendChild(groupTitle('Einkaufen'));
    toBuy.forEach(item => list.appendChild(shoppingRow(item)));
  }
  if (fromFr.length > 0) {
    list.appendChild(groupTitle('Aus deinem Kühlschrank'));
    fromFr.forEach(item => list.appendChild(shoppingRow(item)));
  }
  if (pantry.length > 0) {
    list.appendChild(groupTitle('Vorrat — hat man meistens'));
    pantry.forEach(item => list.appendChild(shoppingRow(item)));
  }
}

function groupTitle(text) {
  const d = document.createElement('div');
  d.className   = 'shop-group-title';
  d.textContent = text;
  return d;
}

function shoppingRow(item) {
  const row = document.createElement('div');
  row.className = 'shop-item' + (item.checked ? ' checked' : '') + (item.have ? ' have' : '');

  const box = document.createElement('input');
  box.type    = 'checkbox';
  box.checked = item.checked;
  box.onchange = () => {
    item.checked = box.checked;
    row.classList.toggle('checked', box.checked);
    persistShopping();
  };

  const span = document.createElement('span');
  span.textContent = item.text;
  span.onclick = () => box.click();   // Text antippen hakt auch ab

  // Knopf zum Verschieben zwischen den Gruppen
  const move = document.createElement('button');
  move.className = 'shop-move';
  move.textContent = item.have ? '+ kaufen' : '✓ hab ich';
  move.title = item.have ? 'Doch auf die Einkaufsliste' : 'Hab ich schon da';
  move.onclick = (e) => { e.stopPropagation(); toggleItemSource(item); };

  row.append(box, span, move);
  return row;
}

function persistShopping() {
  const checked = {}, moved = {};
  shoppingItems.forEach(i => {
    if (i.checked) checked[i.text] = true;
    // Nur speichern, was vom Automatik-Vorschlag abweicht
    if (i.source !== classifyIngredient(i.text)) moved[i.text] = i.source;
  });
  localStorage.setItem(shoppingStorageKey(), JSON.stringify({ checked, moved }));
}

function resetShoppingChecks() {
  localStorage.removeItem(shoppingStorageKey());
  openShoppingList();   // komplett neu aufbauen, inkl. Gruppen
}

// Was noch wirklich gekauft werden muss
function itemsToBuy() {
  return shoppingItems.filter(i => i.source === 'buy' && !i.checked).map(i => i.text);
}

function shoppingText() {
  return `Einkaufsliste: ${recipeTitle()}\n` + itemsToBuy().map(i => '• ' + i).join('\n');
}

// Teilen-Menü des Handys (WhatsApp, Notizen, Mail …).
// Gibt es das nicht (z.B. am PC), wird stattdessen kopiert.
async function shareShoppingList() {
  if (itemsToBuy().length === 0) { alert('Nichts mehr zu kaufen 🎉'); return; }
  if (!navigator.share) { copyShoppingList(); return; }
  try {
    await navigator.share({ title: 'Einkaufsliste', text: shoppingText() });
  } catch (err) {
    if (err && err.name !== 'AbortError') copyShoppingList();   // abgebrochen = ok
  }
}

// Kalenderdatei für jede Kalender-App (Apple, Outlook, Samsung …).
function downloadCalendarFile() {
  const items = itemsToBuy();
  if (items.length === 0) { alert('Nichts mehr zu kaufen 🎉'); return; }

  const today    = new Date();
  const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);
  // Kalenderdateien verlangen: \ , ; und Zeilenumbrüche mit Backslash davor
  const BS  = String.fromCharCode(92);
  const esc = s => String(s)
    .split(BS).join(BS + BS)
    .replace(/[,;]/g, m => BS + m)
    .split('\n').join(BS + 'n');

  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Recipe Compass//DE',
    'BEGIN:VEVENT',
    'UID:' + Date.now() + '@recipe-compass',
    'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''),
    'DTSTART;VALUE=DATE:' + ymd(today),
    'DTEND;VALUE=DATE:'   + ymd(tomorrow),
    'SUMMARY:' + esc('Einkaufsliste: ' + recipeTitle()),
    'DESCRIPTION:' + esc(items.map(i => '• ' + i).join('\n')),
    'END:VEVENT', 'END:VCALENDAR'
  ].join('\r\n');

  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'einkaufsliste.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

function copyShoppingList() {
  const items = itemsToBuy();
  if (items.length === 0) { alert('Nichts mehr zu kaufen 🎉'); return; }

  const text = `Einkaufsliste: ${recipeTitle()}\n` + items.map(i => '• ' + i).join('\n');

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => alert('Einkaufsliste kopiert ✅'))
      .catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity  = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); alert('Einkaufsliste kopiert ✅'); }
  catch { alert('Kopieren hat nicht geklappt.'); }
  document.body.removeChild(ta);
}

function recipeTitle() {
  return (currentRecipe && (currentRecipe.title || currentRecipe.name)) || 'Rezept';
}

// ── GOOGLE KALENDER ───────────────────────────────────────────
// Öffnet Google Kalender mit fertig ausgefülltem Eintrag.
// Du tippst nur noch auf "Speichern".
function addToCalendar() {
  const items = itemsToBuy();
  if (items.length === 0) { alert('Nichts mehr zu kaufen 🎉'); return; }

  const title   = `Einkaufsliste: ${recipeTitle()}`;
  const details = items.map(i => '• ' + i).join('\n');

  // Ganztägiger Eintrag für heute
  const today    = new Date();
  const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);

  const url = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
    + '&text='    + encodeURIComponent(title)
    + '&details=' + encodeURIComponent(details)
    + '&dates='   + ymd(today) + '/' + ymd(tomorrow);

  window.open(url, '_blank', 'noopener');
}

function ymd(date) {
  const pad = n => String(n).padStart(2, '0');
  return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`;
}

// ══════════════════════════════════════════════════════════════

// ── OPENAI HELFER-FUNKTION ────────────────────────────────────
// Diese Funktion macht den eigentlichen API-Call.
// Das ist das "Herzstück" — das gleiche Prinzip gilt für alle KI-Apps.
async function callOpenAI(prompt, options = {}) {
  const { schema = null, schemaName = 'antwort', temperature = 0.7,
          reasoning = '', onText = null, signal = undefined } = options;
  const apiKey = localStorage.getItem('openai_api_key');

  const body = {
    model:    AI_MODEL,
    messages: [{ role: 'user', content: prompt }]
  };

  // Nur mitschicken, wenn das Modell das überhaupt erlaubt.
  if (MODEL_SUPPORTS_TEMPERATURE) body.temperature = temperature;
  if (reasoning) body.reasoning_effort = reasoning;

  // Mit Schema garantiert die API gültiges JSON in genau dieser Form.
  if (schema) {
    body.response_format = {
      type: 'json_schema',
      json_schema: { name: schemaName, strict: true, schema }
    };
  }

  // "Streaming": Die Antwort kommt Stück für Stück statt am Ende
  // auf einmal. So können wir schon anzeigen, was fertig ist.
  if (onText) body.stream = true;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type':  'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify(body),
    signal
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || `API Fehler ${response.status}`);
  }

  let content;
  if (onText) {
    content = await readStream(response, onText);
  } else {
    const data = await response.json();
    content = data.choices[0].message.content;
  }
  content = content.trim();

  return schema ? JSON.parse(content) : content;
}

// Liest eine gestreamte Antwort. Die API schickt viele kleine Zeilen
// der Form   data: {"choices":[{"delta":{"content":"…"}}]}
// Wir hängen die Textstücke aneinander und melden jeden Zwischenstand.
async function readStream(response, onText) {
  const reader  = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';   // noch nicht vollständige Zeile
  let text   = '';   // bisher empfangener Antworttext

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop();

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith('data:')) continue;

      const payload = trimmed.slice(5).trim();
      if (payload === '[DONE]') continue;

      try {
        const piece = JSON.parse(payload).choices?.[0]?.delta?.content;
        if (piece) { text += piece; onText(text); }
      } catch {}
    }
  }
  return text;
}

function requireApiKey() {
  if (localStorage.getItem('openai_api_key')) return true;
  alert('Bitte zuerst deinen OpenAI API-Key in den Einstellungen eintragen.');
  openSettings();
  return false;
}

// ── FEHLERANZEIGE ─────────────────────────────────────────────
// Merkt sich, was fehlgeschlagen ist, damit "Nochmal versuchen"
// genau das wiederholen kann.
let lastFailedAction = null;

function showError(err, retryFn) {
  lastFailedAction = retryFn || null;
  const msg = (err && err.message) ? err.message : String(err);

  document.getElementById('error-msg').textContent = msg;
  document.getElementById('error-hint').textContent = explainError(msg);
  showScreen('screen-error');
}

// Übersetzt die technische API-Meldung in Klartext.
function explainError(msg) {
  const m = msg.toLowerCase();

  if (m.includes('temperature'))
    return 'Das gewählte Modell erlaubt keinen eigenen Temperature-Wert. In app.js MODEL_SUPPORTS_TEMPERATURE auf false setzen.';
  if (m.includes('reasoning_effort'))
    return 'Das Modell kennt diese Denk-Stufe nicht. In app.js bei REASONING einen erlaubten Wert eintragen oder leer lassen.';
  if (m.includes('model') && (m.includes('does not exist') || m.includes('not found')))
    return `Das Modell "${AI_MODEL}" ist für deinen Account nicht verfügbar. Prüfe den Namen in app.js ganz oben.`;
  if (m.includes('quota') || m.includes('insufficient'))
    return 'Kein Guthaben auf dem OpenAI-Konto. Unter platform.openai.com → Settings → Billing aufladen.';
  if (m.includes('invalid api key') || m.includes('incorrect api key') || m.includes('401'))
    return 'Der API-Key wird nicht akzeptiert. Trag ihn in den Einstellungen neu ein — achte darauf, dass kein Leerzeichen mitkopiert wurde.';
  if (m.includes('rate limit') || m.includes('429'))
    return 'Zu viele Anfragen in kurzer Zeit. Kurz warten und nochmal versuchen.';
  if (m.includes('failed to fetch') || m.includes('networkerror'))
    return 'Keine Verbindung zur OpenAI-API. Internetverbindung prüfen.';
  if (m.includes('response_format') || m.includes('json_schema'))
    return 'Das Modell unterstützt Structured Outputs nicht in dieser Form. Ein anderes Modell in app.js eintragen.';
  return 'Falls das wiederholt passiert: Meldung oben kopieren und Claude zeigen.';
}

function retryLastAction() {
  if (lastFailedAction) lastFailedAction();
  else showScreen('screen-start');
}

function showLoading(emoji, title, sub) {
  document.getElementById('loading-emoji').textContent = emoji;
  document.getElementById('loading-title').textContent = title;
  if (sub) document.getElementById('loading-sub').textContent = sub;
  showScreen('screen-loading');
}

// ── FAVORITEN ─────────────────────────────────────────────────
function recipeKey(r) {
  return String(r.title || r.name || '').trim().toLowerCase();
}

function getFavorites() {
  try { return JSON.parse(localStorage.getItem('favorites') || '[]'); }
  catch { return []; }
}

function isFavorite(recipe) {
  const key = recipeKey(recipe);
  return getFavorites().some(f => recipeKey(f) === key);
}

function toggleFavorite() {
  if (!currentRecipe) return;

  const favorites = getFavorites();
  const key       = recipeKey(currentRecipe);
  const index     = favorites.findIndex(f => recipeKey(f) === key);

  if (index >= 0) favorites.splice(index, 1);   // war gespeichert → entfernen
  else            favorites.push(currentRecipe); // war neu → speichern

  localStorage.setItem('favorites', JSON.stringify(favorites));
  setSaveButton(index < 0);
}

// Eine einzige Stelle entscheidet, wie der ❤️-Button aussieht.
function setSaveButton(saved) {
  const btn = document.getElementById('btn-save');
  btn.textContent = saved ? '💔 Aus Favoriten entfernen' : '❤️ Als Favorit speichern';
  btn.classList.toggle('is-saved', saved);
  btn.disabled      = false;
  btn.style.opacity = '';
}

function showFavorites() {
  const favorites = getFavorites();
  const list      = document.getElementById('favorites-list');
  list.innerHTML  = '';

  if (favorites.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    const e = document.createElement('div');
    e.className   = 'empty-emoji';
    e.textContent = '🤷';
    const p = document.createElement('p');
    p.textContent = 'Noch keine Favoriten gespeichert. Finde ein Rezept und tippe auf ❤️.';
    empty.append(e, p);
    list.appendChild(empty);
  } else {
    favorites.forEach((f, i) => {
      const card = document.createElement('div');
      card.className = 'favorite-card';

      const info = document.createElement('div');
      info.className = 'fav-info';
      info.onclick   = () => openFavorite(i);

      const emoji = document.createElement('span');
      emoji.className   = 'fav-emoji';
      emoji.textContent = f.emoji || '🍽️';

      const h3 = document.createElement('h3');
      h3.textContent = f.title || f.name || 'Rezept';

      info.append(emoji, h3);

      const del = document.createElement('button');
      del.className   = 'btn-delete';
      del.title       = 'Löschen';
      del.textContent = '🗑️';
      del.onclick     = () => deleteFavorite(i);

      card.append(info, del);
      list.appendChild(card);
    });
  }

  showScreen('screen-favorites');
}

function openFavorite(index) {
  const favorites = getFavorites();
  recipeOrigin    = 'favorites';   // Zurück-Button soll hierher führen
  openRecipe(favorites[index]);
}

function deleteFavorite(index) {
  if (!confirm('Favorit löschen?')) return;
  const favorites = getFavorites();
  favorites.splice(index, 1);
  localStorage.setItem('favorites', JSON.stringify(favorites));
  showFavorites();
}

// ── QUELLEN (SETTINGS) ────────────────────────────────────────
// Wer die App schon benutzt, hat eine ältere Quellenliste gespeichert.
// Neue Quellen kommen dazu, die eigenen Häkchen bleiben erhalten.
function initSources() {
  const stored   = getSources();
  const defaults = DEFAULT_SOURCES.map(d => ({ ...d }));

  if (stored.length === 0) {
    saveSources(defaults);
    return;
  }

  const merged = stored.map(s => {
    const def = DEFAULT_SOURCES.find(d => d.id === s.id);
    return def ? { ...def, checked: s.checked } : s;   // Domain/Hinweis auffrischen
  });
  defaults.forEach(d => { if (!merged.some(s => s.id === d.id)) merged.push(d); });
  saveSources(merged);
}

function getSources() {
  try { return JSON.parse(localStorage.getItem('sources') || '[]'); }
  catch { return []; }
}

function saveSources(sources) {
  localStorage.setItem('sources', JSON.stringify(sources));
}

function getSelectedSources() {
  return getSources().filter(s => s.checked);
}

// So stehen die Quellen im Prompt: "Kitchen Stories (moderne, …)"
function sourcesForPrompt() {
  return getSelectedSources()
    .map(s => s.hint ? `${s.label} (${s.hint})` : s.label)
    .join('; ');
}

// Findet zu einem Namen wie "Inspiriert von Chefkoch.de" die Quelle.
function findSource(name) {
  const n = String(name || '').toLowerCase();
  if (!n) return null;
  return getSources().find(s =>
    n.includes(s.label.toLowerCase()) ||
    (s.domain && n.includes(s.domain.split('.')[0]))
  ) || null;
}

// Macht aus "www.Beispiel.de/rezepte" → "beispiel.de"
function domainFrom(text) {
  const m = String(text).trim().toLowerCase()
    .replace(/^https?:\/\//, '').replace(/^www\./, '')
    .match(/^[a-z0-9-]+(\.[a-z0-9-]+)+/);
  return m ? m[0] : '';
}

function renderSourcesList() {
  const sources   = getSources();
  const container = document.getElementById('sources-list');
  container.innerHTML = '';

  sources.forEach((s, i) => {
    const label = document.createElement('label');
    label.className = 'source-item';

    const box = document.createElement('input');
    box.type     = 'checkbox';
    box.checked  = s.checked;
    box.onchange = () => toggleSource(i, box.checked);

    const text = document.createElement('span');
    text.textContent = s.label;
    if (s.hint) {
      const small = document.createElement('small');
      small.textContent = s.hint;
      text.appendChild(small);
    }
    label.append(box, text);

    // Eigene Quellen lassen sich wieder entfernen
    if (s.custom) {
      const del = document.createElement('button');
      del.className   = 'source-remove';
      del.textContent = '✕';
      del.title       = 'Quelle entfernen';
      del.onclick     = (ev) => { ev.preventDefault(); removeSource(i); };
      label.appendChild(del);
    }
    container.appendChild(label);
  });
}

function toggleSource(index, checked) {
  const sources = getSources();
  sources[index].checked = checked;
  saveSources(sources);
}

function addCustomSource() {
  const input = document.getElementById('source-input');
  const value = input.value.trim();
  if (!value) return;

  const domain = domainFrom(value);
  const label  = domain && /^(https?:\/\/|www\.)/i.test(value) ? domain : value;
  const sources = getSources();

  if (sources.some(s => s.label.toLowerCase() === label.toLowerCase())) {
    input.value = '';
    return;
  }
  sources.push({ id: 'custom-' + Date.now(), label, domain, checked: true, custom: true });
  saveSources(sources);
  input.value = '';
  renderSourcesList();
}

function removeSource(index) {
  const sources = getSources();
  sources.splice(index, 1);
  saveSources(sources);
  renderSourcesList();
}

// ── SETTINGS MODAL ────────────────────────────────────────────
function saveUnsplashKey() {
  const input = document.getElementById('unsplash-input');
  const key   = input.value.trim();
  if (!key) return;

  localStorage.setItem('unsplash_api_key', key);
  unsplashPausedUntil = 0;
  input.value = '';
  testUnsplash();
}

function removeUnsplashKey() {
  localStorage.removeItem('unsplash_api_key');
  showUnsplashStatus();
}

function showUnsplashStatus(text, cls) {
  const status = document.getElementById('unsplash-status');
  const key    = getUnsplashKey();

  document.getElementById('unsplash-input').placeholder =
    key ? '…' + key.slice(-4) + ' (gespeichert)' : 'Unsplash Access Key';
  document.getElementById('unsplash-remove').classList.toggle('hidden', !key);

  status.textContent = text || (key
    ? '✅ Unsplash-Key gespeichert — Profi-Fotos aktiv'
    : 'Ohne Key: kostenlose Hobbyfotos via Openverse');
  status.className = cls || (key ? 'ok' : '');
}

// Sucht testweise ein Pasta-Foto und sagt, ob der Key funktioniert.
// Kostet eine der 50 Anfragen pro Stunde.
async function testUnsplash() {
  if (!getUnsplashKey()) return;
  showUnsplashStatus('⏳ Teste…', '');

  try {
    const hits = await unsplashHits('pasta');
    showUnsplashStatus(`✅ Unsplash funktioniert — ${hits.length} Testfotos gefunden.`, 'ok');
  } catch (err) {
    const m = String(err.message);
    const msg = m.includes('401')
      ? 'Der Key wird nicht akzeptiert. Es muss der "Access Key" sein, nicht der "Secret Key".'
      : (m.includes('403') || m.includes('429'))
        ? 'Stundenlimit erreicht (50 Anfragen). In einer Stunde geht es wieder.'
        : 'Keine Verbindung zu Unsplash (' + m + ').';
    showUnsplashStatus('❌ ' + msg, 'err');
  }
}

function renderPhotoMode() {
  const mode = getPhotoMode();
  document.querySelectorAll('input[name="photo-mode"]').forEach(radio => {
    radio.checked = radio.value === mode;
  });
}

function openSettings() {
  renderSourcesList();
  renderPhotoMode();
  showUnsplashStatus();
  showApiKeyStatus();

  const key = localStorage.getItem('openai_api_key');
  if (key) {
    document.getElementById('apikey-input').placeholder =
      'sk-…' + key.slice(-4) + ' (gespeichert)';
  }
  document.getElementById('settings-modal').classList.remove('hidden');
}

function closeSettings(event) {
  // Schließt nur bei Klick auf den Hintergrund oder den Fertig-Button
  if (!event || event.target === document.getElementById('settings-modal')) {
    document.getElementById('settings-modal').classList.add('hidden');
  }
}

// ── API-KEY ───────────────────────────────────────────────────
function saveApiKey() {
  const input  = document.getElementById('apikey-input');
  const key    = input.value.trim();
  const status = document.getElementById('apikey-status');

  if (!key.startsWith('sk-')) {
    status.textContent = '⚠️ Der Key muss mit "sk-" beginnen.';
    status.className   = 'err';
    return;
  }

  localStorage.setItem('openai_api_key', key);
  input.value        = '';
  input.placeholder  = 'sk-…' + key.slice(-4) + ' (gespeichert)';
  status.textContent = '✅ Key gespeichert!';
  status.className   = 'ok';
}

// Schickt eine winzige Testanfrage und zeigt im Klartext,
// ob Key, Guthaben und Modell zusammenpassen. Kostet ~0,001 ct.
async function testConnection() {
  const status = document.getElementById('test-status');

  if (!localStorage.getItem('openai_api_key')) {
    status.textContent = '⚠️ Erst einen API-Key speichern.';
    status.className   = 'err';
    return;
  }

  status.textContent = '⏳ Teste…';
  status.className   = '';

  try {
    await callOpenAI('Antworte nur mit dem Wort: ok', { reasoning: REASONING.suggestions });
    status.textContent = `✅ Verbindung steht — Modell ${AI_MODEL} antwortet.`;
    status.className   = 'ok';
  } catch (err) {
    status.textContent = '❌ ' + err.message;
    status.className   = 'err';
    const hint = document.createElement('div');
    hint.className   = 'test-hint';
    hint.textContent = explainError(err.message);
    status.appendChild(hint);
  }
}

function showApiKeyStatus() {
  const status = document.getElementById('apikey-status');
  if (!status) return;

  if (localStorage.getItem('openai_api_key')) {
    status.textContent = '✅ API-Key ist gespeichert';
    status.className   = 'ok';
  } else {
    status.textContent = '⚠️ Kein API-Key gespeichert';
    status.className   = 'err';
  }
}
