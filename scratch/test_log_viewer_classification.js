const fs = require('fs');
const vm = require('vm');

const html = fs.readFileSync('index.html', 'utf8');
const scriptStart = html.indexOf('<script>');
const scriptEnd = html.lastIndexOf('</script>');
const jsCode = html.substring(scriptStart + '<script>'.length, scriptEnd);

const domElements = {};
const mockElement = (id) => {
  if (!domElements[id]) {
    domElements[id] = {
      id,
      innerHTML: '',
      textContent: '',
      value: '',
      style: {},
      classList: {
        add: () => {},
        remove: () => {},
        contains: () => false
      },
      appendChild: function(child) {
        this.children = this.children || [];
        this.children.push(child);
      }
    };
  }
  return domElements[id];
};

const domMock = {
  document: {
    getElementById: (id) => mockElement(id),
    querySelector: () => mockElement('qs'),
    querySelectorAll: () => [],
    createElement: (tag) => ({
      tag,
      style: {},
      innerHTML: '',
      textContent: '',
      classList: { add: () => {}, remove: () => {}, contains: () => false }
    })
  },
  window: { addEventListener: () => {}, location: { hash: '' } },
  location: { hash: '' },
  addEventListener: () => {},
  navigator: { clipboard: { writeText: () => Promise.resolve() } },
  localStorage: {
    _data: {},
    getItem(k) { return this._data[k] || null; },
    setItem(k, v) { this._data[k] = String(v); },
    removeItem(k) { delete this._data[k]; },
    key(i) { return Object.keys(this._data)[i] || null; },
    get length() { return Object.keys(this._data).length; }
  },
  setTimeout: (fn) => fn(),
  console: console
};
domMock.window = domMock;
domMock.global = domMock;

const context = vm.createContext(domMock);

// Load cards
let codeA = fs.readFileSync('cards_alpha.js', 'utf8').replace('const CARDS_ALPHA =', 'var CARDS_ALPHA =');
let codeB = fs.readFileSync('cards_beta.js', 'utf8').replace('const CARDS_BETA =', 'var CARDS_BETA =');
vm.runInContext(codeA, context);
vm.runInContext(codeB, context);
vm.runInContext(jsCode, context);

console.log('--- TESTING MATCH LOG CLASSIFICATION & MODAL COUNTERS ---');

const testScript = `
  (() => {
    // Exact lines taken from the user's uploaded match screenshot
    const userScreenshotLines = [
      "[43:45] P1 schiera Scudiero Rovinato [Comune] su cella 34",
      "[43:50] >>> Inizio 2ª Fase: Movimento / Azioni [Azioni: 2]",
      "[43:52] [Garek (P1)] -> [Movimento] -> [Cella 33 ➔ 16] = [Successo (Azioni rimaste: 1)]",
      "[43:54] [Recluta di Leva (P1)] -> [Movimento] -> [Cella 27 ➔ 35] = [Successo (Azioni rimaste: 0)]",
      "[43:56] >>> Inizio 3ª Fase: Mantenimento finale [Mana residuo: 0]",
      "[43:57] >>> 4ª Fase: Conclusione turno P1",
      "[43:57] --- FINE TURNO P1 ---",
      "[43:57] [P2] -> [Pescata] -> [Mano (4/6)] = [1 Carta Pescata]",
      "[43:57] Inizio Turno IA: Mana=2/2, Azioni=2",
      "[43:58] --- TURNO IA AGGRESSIVA --- [Mana: 2/2, Azioni: 2]",
      "[43:58] IA schiera Esploratore delle Cripte (2/3) su cella 60",
      "[43:58] IA (Min-Max) sferra attacco tattico da 42 a 34!",
      "[43:58] [Scudiero Rovinato (P2)] -> [Attacco] -> [Scudiero Rovinato (P1)] = [2 Danni Inflitti (PV residui: 2)]",
      "[43:58] [Scudiero Rovinato (P1)] -> [Contrattacco] -> [Scudiero Rovinato (P2)] = [2 Danni Contrattacco (PV residui: 2)]",
      "[43:59] [Mercenario Veterano (P2)] -> [Movimento] -> [Cella 51 ➔ 50] = [Successo (Azioni rimaste: 0)]",
      "[44:00] [P1] -> [Pescata] -> [Mano (4/6)] = [Barricata Improvvisata (Comune)]",
      "[44:00] --- TUO TURNO (P1) --- [1ª Fase: Mantenimento | Azioni: 2, Mana: 1/1]",
      "[44:07] >>> Inizio 2ª Fase: Movimento / Azioni [Azioni: 2]",
      "[44:09] [Scudiero Rovinato (P1)] -> [Movimento] -> [Cella 34 ➔ 33] = [Successo (Azioni rimaste: 1)]",
      "[44:10] [Recluta di Leva (P1)] -> [Attacco] -> [Scudiero Rovinato (P2)] = [1 Danni Inflitti (PV residui: 1)]",
      "[44:10] [Scudiero Rovinato (P2)] -> [Contrattacco] -> [Recluta di Leva (P1)] = [2 Danni Contrattacco (PV residui: 1)]",
      "[44:15] [P1] -> [Sortilegio: Barricata Improvvisata] -> [Cella 34] = [Lanciato]",
      "[44:15] P1 erige Muro di Detriti (3 PV) sulla cella 34!"
    ];

    currentLoadedMatchLogsArray = [...userScreenshotLines];
    updateLogCounts();

    const counts = {
      all: document.getElementById('log-count-all').textContent,
      effects: document.getElementById('log-count-effects').textContent,
      combat: document.getElementById('log-count-combat').textContent,
      spells: document.getElementById('log-count-spells').textContent,
      moves: document.getElementById('log-count-moves').textContent,
      summons: document.getElementById('log-count-summons').textContent,
      bugs: document.getElementById('log-count-bugs').textContent
    };

    // Test classifications
    const classResults = userScreenshotLines.map(l => ({ line: l, category: classifyLogLine(l) }));

    return { counts, classResults };
  })()
`;

const res = vm.runInContext(testScript, context);
console.log('Log Counts from User Screenshot Excerpt:');
console.log(res.counts);

if (res.counts.combat !== 5) {
  console.error(`Combat count mismatch! Expected 5, got ${res.counts.combat}`);
  process.exit(1);
}

if (res.counts.effects !== 3) {
  console.error(`Effects count mismatch! Expected 3, got ${res.counts.effects}`);
  process.exit(1);
}

if (res.counts.spells !== 1) {
  console.error(`Spells count mismatch! Expected 1, got ${res.counts.spells}`);
  process.exit(1);
}

if (res.counts.moves !== 4) {
  console.error(`Moves count mismatch! Expected 4, got ${res.counts.moves}`);
  process.exit(1);
}

if (res.counts.summons !== 2) {
  console.error(`Summons count mismatch! Expected 2, got ${res.counts.summons}`);
  process.exit(1);
}

console.log('Line by Line Classification Sample:');
res.classResults.forEach(r => {
  console.log(`[${r.category.toUpperCase().padEnd(6)}] ${r.line}`);
});

console.log('🎉 ALL LOG CLASSIFICATION & UI COUNT CHECKS PASSED 100%!');
