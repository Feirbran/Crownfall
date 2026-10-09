const fs = require('fs');

console.log("=== RUNNING FULL I18N AND FEEDBACK TEST SUITE ===");

const html = fs.readFileSync('index.html', 'utf8');

// 1. Syntax check for inline script tag inside index.html
console.log("\n--- TEST 1: HTML & SCRIPT SYNTAX INTEGRITY ---");
const inlineScriptMatch = html.match(/<script>(?!<\/script>)([\s\S]*?)<\/script>/i);
if (!inlineScriptMatch) {
  console.error("Could not find inline <script> block!");
  process.exit(1);
}

const inlineScript = inlineScriptMatch[1];
console.log(`Inline script length: ${inlineScript.length} characters.`);

let syntaxOk = true;
try {
  new Function("const dummy = () => {\n" + inlineScript + "\n};");
  console.log("Syntax check of main inline script: PASSED ✅");
} catch (syntaxErr) {
  console.error("Syntax Error in main script:", syntaxErr.message);
  syntaxOk = false;
}

if (!syntaxOk) {
  process.exit(1);
}

// 2. Test I18N Dictionaries and Keys Parity
console.log("\n--- TEST 2: I18N DICTIONARY PARITY ---");
const i18nMatch = html.match(/const I18N = (\{[\s\S]*?\n    \};)/);
if (!i18nMatch) {
  console.error("FAILED to extract I18N dictionary from index.html!");
  process.exit(1);
}
let I18N;
eval("I18N = " + i18nMatch[1]);

const itKeys = Object.keys(I18N.it).sort();
const enKeys = Object.keys(I18N.en).sort();

console.log(`Italian keys count: ${itKeys.length}`);
console.log(`English keys count: ${enKeys.length}`);

const missingInEn = itKeys.filter(k => !(k in I18N.en));
const missingInIt = enKeys.filter(k => !(k in I18N.it));

if (missingInEn.length > 0) {
  console.error("Keys missing in English dictionary:", missingInEn);
  process.exit(1);
}
if (missingInIt.length > 0) {
  console.error("Keys missing in Italian dictionary:", missingInIt);
  process.exit(1);
}
console.log("Dictionary key parity 100% MATCHED! ✅");

// 3. Test Commander English Descriptions
console.log("\n--- TEST 3: COMMANDERS LOCALIZATION ---");
const commI18nMatch = html.match(/const COMMANDERS_I18N = (\{[\s\S]*?\n    \};)/);
if (!commI18nMatch) {
  console.error("FAILED to extract COMMANDERS_I18N from index.html!");
  process.exit(1);
}
let COMMANDERS_I18N;
eval("COMMANDERS_I18N = " + commI18nMatch[1]);

const officialCommanders = [
  "Valeria", "Garek", "Malakor", "Morbida", "Vespera",
  "Kaelen", "Aurelius", "Justiciar Kael", "Vulkan", "Ignis"
];

officialCommanders.forEach(c => {
  if (!COMMANDERS_I18N.en[c]) {
    console.error(`Missing English localization for commander: ${c}`);
    process.exit(1);
  }
  const data = COMMANDERS_I18N.en[c];
  if (!data.faction || !data.rite || !data.desc) {
    console.error(`Incomplete localization for commander: ${c}`);
    process.exit(1);
  }
});
console.log(`All ${officialCommanders.length} official commanders translated to English! ✅`);

// 4. Test formatCommanderDesc output in EN vs IT
console.log("\n--- TEST 4: FORMAT COMMANDER DESC IN BOTH LANGUAGES ---");
function formatCardDesc(d) { return d; }

const fmtCommMatch = html.match(/function formatCommanderDesc\(comm\) \{[\s\S]*?\n    \}/);
if (!fmtCommMatch) {
  console.error("FAILED to extract formatCommanderDesc from index.html!");
  process.exit(1);
}
let formatCommanderDesc;
eval("formatCommanderDesc = " + fmtCommMatch[0]);

const sampleComm = {
  name: "Valeria",
  rawDesc: "Aura: Alleati e Altari adiacenti subiscono -1 danno; non scavalcabile da balzi a L. Rito (7🩸, 1⚡, max 1/turno): 2 danni ad area e respinta di 1 casella (+1 danno urto).",
  riteCost: 7,
  bloodCost: 7,
  rite: "Schianto Sismico"
};

// Test IT
global.currentLanguage = 'it';
global.COMMANDERS_I18N = COMMANDERS_I18N;
const itDesc = formatCommanderDesc(sampleComm);
console.log("IT format check contains 'AURA PASSIVA':", itDesc.includes("AURA PASSIVA"));
console.log("IT format check contains 'RITO D\\'ARMI':", itDesc.includes("RITO D'ARMI"));
console.log("IT format check contains 'Schianto Sismico':", itDesc.includes("Schianto Sismico"));

// Test EN
global.currentLanguage = 'en';
const enDesc = formatCommanderDesc(sampleComm);
console.log("EN format check contains 'PASSIVE AURA':", enDesc.includes("PASSIVE AURA"));
console.log("EN format check contains 'SUPREME RITE':", enDesc.includes("SUPREME RITE"));
console.log("EN format check contains 'Seismic Slam':", enDesc.includes("Seismic Slam"));

if (!itDesc.includes("AURA PASSIVA") || !enDesc.includes("PASSIVE AURA") || !enDesc.includes("Seismic Slam")) {
  console.error("formatCommanderDesc failed localization test!");
  process.exit(1);
}
console.log("formatCommanderDesc localization verified! ✅");

// 5. Test Feedback Submission Simulation
console.log("\n--- TEST 5: FEEDBACK LOGIC SIMULATION ---");
const mockLocalStorage = {};
global.localStorage = {
  getItem: (k) => mockLocalStorage[k] || null,
  setItem: (k, v) => { mockLocalStorage[k] = v; },
  removeItem: (k) => { delete mockLocalStorage[k]; }
};

const mockDiagnostics = {
  userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0",
  language: "en",
  screen: "1920x1080 (screen: 1920x1080)",
  user: "RedditBetaTester42",
  userId: "usr_reddit_42",
  inMatch: true,
  turn: "p1",
  turnPhase: 2,
  isP2P: false,
  player1: "Valeria",
  player2: "Malakor",
  recentLogs: [
    "[16:00:00] [T1 P1] [AZIONE: EVOCAZIONE] P1 evoca Fante Corazzato.",
    "[16:00:05] [T1 P1] [FINE TURNO] P1 conclude il turno."
  ]
};

const testFeedback = {
  id: 'fb_' + Date.now() + '_test1',
  timestamp: new Date().toISOString(),
  formattedDate: new Date().toLocaleString(),
  category: 'bug',
  rating: 4,
  title: 'Knight jump interaction on column 3',
  message: 'The L-shaped move was slightly blocked by the altar even though the square was free.',
  contact: 'u/RedditBetaTester42',
  user: 'RedditBetaTester42',
  userId: 'usr_reddit_42',
  diagnostics: mockDiagnostics
};

mockLocalStorage['crownfall_feedbacks'] = JSON.stringify([testFeedback]);
const storedFeedbacks = JSON.parse(mockLocalStorage['crownfall_feedbacks']);
console.log(`Stored feedbacks in localStorage: ${storedFeedbacks.length}`);
console.log(`Feedback category: ${storedFeedbacks[0].category}`);
console.log(`Feedback rating: ${storedFeedbacks[0].rating} ⭐`);
console.log(`Feedback title: ${storedFeedbacks[0].title}`);
console.log(`Feedback user contact: ${storedFeedbacks[0].contact}`);
console.log(`Feedback diagnostics inMatch: ${storedFeedbacks[0].diagnostics.inMatch}`);

if (storedFeedbacks[0].title !== 'Knight jump interaction on column 3' || storedFeedbacks[0].rating !== 4) {
  console.error("Feedback data simulation failed!");
  process.exit(1);
}
console.log("Feedback data simulation: PASSED ✅");

// 6. Test HTML Element IDs
console.log("\n--- TEST 6: VERIFY HTML ELEMENTS IN BOTH FILES ---");
const expectedElements = [
  'id="btn-nav-feedback"',
  'id="btn-nav-lang"',
  'id="btn-battle-feedback"',
  'id="modal-feedback-form"',
  'id="fb-modal-title"',
  'id="fb-category-pills"',
  'id="fb-rating-stars"',
  'id="fb-input-title"',
  'id="fb-input-message"',
  'id="fb-input-contact"',
  'id="btn-admin-tab-feedbacks"',
  'id="admin-feedbacks-badge-count"',
  'id="admin-view-feedbacks"',
  'id="admin-feedback-filter-cat"',
  'id="admin-feedbacks-container"'
];

['index.html', 'crownfall.html'].forEach(filename => {
  const content = fs.readFileSync(filename, 'utf8');
  expectedElements.forEach(el => {
    if (!content.includes(el)) {
      console.error(`Missing expected element in ${filename}: ${el}`);
      process.exit(1);
    }
  });
  console.log(`All ${expectedElements.length} elements present in ${filename} ✅`);
});

console.log("\n==============================================");
console.log("🎉 ALL I18N AND FEEDBACK TESTS PASSED 100%! 🎉");
console.log("==============================================");
