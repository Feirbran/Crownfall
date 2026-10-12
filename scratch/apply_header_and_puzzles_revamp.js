const fs = require('fs');

console.log("=== APPLICAZIONE HEADER HOME REVAMP & SUITE ENIGMI TATTICI ACCADEMIA ===");

let raw = fs.readFileSync('index.html', 'utf8');
const isCrlf = raw.includes('\r\n');
let html = raw.replace(/\r\n/g, '\n');

// 1. AGGIORNAMENTO CSS HOME HEADER & CORONA VUOTA
const oldHeaderCss = `.home-header {
      text-align: center;
      margin-bottom: 4px;
    }
    .home-title {
      font-size: 2.6rem;
      font-weight: 900;
      letter-spacing: 5px;
      color: var(--gold-primary);
      text-shadow: 0 4px 20px var(--gold-glow);
      margin: 0 0 4px 0;
    }
    .home-subtitle {
      color: var(--text-muted);
      font-size: 0.88rem;
      margin: 0;
      letter-spacing: 0.5px;
    }`;

const newHeaderCss = `.home-header {
      text-align: center;
      margin-bottom: 8px;
      position: relative;
    }
    .home-brand-wrapper {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      position: relative;
      padding: 8px 24px;
      margin-bottom: 2px;
    }
    .crown-symbol-empty {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 170px;
      height: 170px;
      color: rgba(229, 185, 88, 0.14);
      pointer-events: none;
      z-index: 0;
      filter: drop-shadow(0 0 20px rgba(229, 185, 88, 0.20));
    }
    .home-title-row {
      display: inline-flex;
      align-items: center;
      gap: 16px;
      position: relative;
      z-index: 1;
      flex-wrap: wrap;
      justify-content: center;
    }
    .home-title {
      font-size: 2.7rem;
      font-weight: 900;
      letter-spacing: 5px;
      color: var(--gold-primary);
      text-shadow: 0 4px 24px var(--gold-glow);
      margin: 0;
    }
    .home-duel-badge {
      font-family: 'Cinzel', serif;
      font-size: 0.82rem;
      font-weight: 900;
      color: #ffd700;
      letter-spacing: 2px;
      text-transform: uppercase;
      padding: 5px 14px;
      border: 1.5px solid rgba(229, 185, 88, 0.6);
      border-radius: 20px;
      background: rgba(20, 24, 38, 0.75);
      backdrop-filter: blur(6px);
      box-shadow: 0 0 16px rgba(229, 185, 88, 0.25);
    }
    .home-subtitle {
      color: var(--text-muted);
      font-size: 0.90rem;
      margin: 0;
      letter-spacing: 0.5px;
      position: relative;
      z-index: 1;
    }`;

if (!html.includes(oldHeaderCss)) {
  console.error("oldHeaderCss non trovato in index.html!");
  process.exit(1);
}
html = html.replace(oldHeaderCss, newHeaderCss);

// 2. AGGIORNAMENTO HTML HEADER
const oldHeaderHtml = `<header class="home-header">
          <h1 class="home-title">CROWNFALL</h1>
          <p class="home-subtitle">Lo Skirmish Tattico di Miniature, Grimori e Altari di Veridia</p>
        </header>`;

const newHeaderHtml = `<header class="home-header">
          <div class="home-brand-wrapper">
            <svg viewBox="0 0 100 100" class="crown-symbol-empty" aria-hidden="true">
              <path d="M15 72 L24 32 L42 50 L50 22 L58 50 L76 32 L85 72 Z M18 78 H82" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/>
              <circle cx="24" cy="28" r="3.5" fill="none" stroke="currentColor" stroke-width="2.5"/>
              <circle cx="50" cy="18" r="4.2" fill="none" stroke="currentColor" stroke-width="2.5"/>
              <circle cx="76" cy="28" r="3.5" fill="none" stroke="currentColor" stroke-width="2.5"/>
            </svg>
            <div class="home-title-row">
              <h1 class="home-title">CROWNFALL</h1>
              <span class="home-duel-badge">IL DUELLO DELLA CORONA</span>
            </div>
          </div>
          <p class="home-subtitle">Lo Skirmish Tattico di Miniature, Grimori e Altari di Veridia</p>
        </header>`;

if (!html.includes(oldHeaderHtml)) {
  console.error("oldHeaderHtml non trovato in index.html!");
  process.exit(1);
}
html = html.replace(oldHeaderHtml, newHeaderHtml);

// 3. AGGIORNAMENTO applyLanguage() PER TITOLO HOME E DUEL BADGE
const oldApplyLangHome = `      // --- Home Pane ---
      const homeSub = document.querySelector('#pane-home .home-subtitle');
      if (homeSub) homeSub.textContent = isEn ? 'Dark Fantasy Chess-TCG Arena' : 'Arena TCG Dark Fantasy';
      
      const heroTitle = document.querySelector('#pane-home .hh-title');
      if (heroTitle) heroTitle.textContent = isEn ? 'THE DUEL FOR THE CROWN' : 'IL DUELLO DELLA CORONA';
      const heroDesc = document.querySelector('#pane-home .hh-desc');`;

const newApplyLangHome = `      // --- Home Pane ---
      const homeSub = document.querySelector('#pane-home .home-subtitle');
      if (homeSub) homeSub.textContent = isEn ? 'Dark Fantasy Chess-TCG Arena' : 'Lo Skirmish Tattico di Miniature, Grimori e Altari di Veridia';
      const duelBadge = document.querySelector('#pane-home .home-duel-badge');
      if (duelBadge) duelBadge.textContent = isEn ? 'THE DUEL FOR THE CROWN' : 'IL DUELLO DELLA CORONA';
      const heroTitle = document.querySelector('#pane-home .hh-title');
      if (heroTitle) heroTitle.textContent = isEn ? 'Enter the Battlefield of Veridia' : 'Entra sul Campo di Battaglia di Veridia';
      const heroDesc = document.querySelector('#pane-home .hh-desc');`;

if (!html.includes(oldApplyLangHome)) {
  console.error("oldApplyLangHome non trovato in index.html!");
  process.exit(1);
}
html = html.replace(oldApplyLangHome, newApplyLangHome);

// 4. AGGIORNAMENTO SUITE COMPLETA 7 ENIGMI TATTICI TUTORIAL DELL'ACCADEMIA
const oldPuzzleEngineStart = `    // 4. DAILY TACTICAL PUZZLE ENGINE
    const TACTICAL_PUZZLES = [`;

const oldPuzzleEngineEnd = `    function openTacticalPuzzleModal() {`;

const oldPuzzleBlock = html.slice(html.indexOf(oldPuzzleEngineStart), html.indexOf(oldPuzzleEngineEnd));

const newPuzzleBlock = `    // 4. DAILY TACTICAL PUZZLE ENGINE (ACCADEMIA TATTICA: 7 LEZIONI TUTORIAL DIDATTICHE)
    const TACTICAL_PUZZLES = [
      {
        id: 'puzzle_lesson_flanking',
        lessonNum: 1,
        title: "Accademia: L'Accerchiamento (Flanking)",
        doctrine: "Quando due unità alleate sono contemporaneamente adiacenti in mischia allo stesso nemico, si attiva la Tenaglia tattica (+2 Danni ad ogni fendente).",
        commander: 'valeria',
        enemyCommander: 'malakor',
        enemyHp: 6,
        mana: 4,
        blood: 6,
        actions: 2,
        desc: "Malakor è intrappolato tra le macerie con 6 PV. Manovra le tue forze per chiuderlo in una morsa prima che la sua aura di carne si risvegli.",
        hand: ['Carica Sfondante', 'Picchiere della Guardia'],
        pieces: [
          { cell: 27, data: { owner: 'p1', type: 'commander', name: 'Valeria', hp: 20, att: 3, move: 'orth', range: 1, glyph: '🛡️', rarity: 'legendary' } },
          { cell: 28, data: { owner: 'p2', type: 'commander', name: 'Malakor', hp: 6, att: 3, move: 'omni', range: 1, glyph: '💀', rarity: 'legendary' } },
          { cell: 36, data: { owner: 'p1', type: 'unit', name: 'Guerriero del Bastione', hp: 4, att: 2, move: 'orth', range: 1, glyph: '⚔️', rarity: 'common', exhausted: false } }
        ]
      },
      {
        id: 'puzzle_lesson_collision',
        lessonNum: 2,
        title: "Accademia: Impatto Tellurico & Urto",
        doctrine: "Respingere o proiettare una pedina nemica contro un ostacolo, un muro o un'altra miniatura provoca collisione violenta con danni diretti da urto.",
        commander: 'vespera',
        enemyCommander: 'garek',
        enemyHp: 4,
        mana: 3,
        blood: 7,
        actions: 2,
        desc: "Il Cavaliere Garek resiste con 4 PV sfruttando la protezione del bastione. Usa le maree telluriche per scagliarlo contro l'ostacolo adiacente.",
        hand: ['Spaccatura Terrestre'],
        pieces: [
          { cell: 27, data: { owner: 'p1', type: 'commander', name: 'Vespera', hp: 18, att: 2, move: 'diag', range: 1, glyph: '🌌', rarity: 'legendary' } },
          { cell: 28, data: { owner: 'p2', type: 'commander', name: 'Garek', hp: 4, att: 3, move: 'knight', range: 1, glyph: '♞', rarity: 'legendary' } },
          { cell: 29, data: { owner: 'p1', type: 'unit', name: 'Golem di Forgia', hp: 6, att: 3, move: 'orth', range: 1, glyph: '🗿', rarity: 'rare', exhausted: false } }
        ]
      },
      {
        id: 'puzzle_lesson_knight_leap',
        lessonNum: 3,
        title: "Accademia: Il Balzo della Cavalleria",
        doctrine: "Le unità a cavallo muovono con traiettoria a 'L' scavalcando qualsiasi pedina o muro intermedio, rendendo vane le fortificazioni lineari.",
        commander: 'garek',
        enemyCommander: 'ignis',
        enemyHp: 5,
        mana: 3,
        blood: 7,
        actions: 2,
        desc: "Ignis si fa scudo con uno sbarramento insormontabile per la fanteria comune. Trova l'angolo a 'L' per scavalcare il fronte nemico.",
        hand: ['Carica d\'Acciaio'],
        pieces: [
          { cell: 34, data: { owner: 'p1', type: 'commander', name: 'Garek', hp: 20, att: 3, move: 'knight', range: 1, glyph: '♞', rarity: 'legendary' } },
          { cell: 26, data: { owner: 'p2', type: 'wall', name: 'Barricata Nemica', hp: 6, att: 0, move: 'none', range: 0, glyph: '🧱', rarity: 'common' } },
          { cell: 27, data: { owner: 'p2', type: 'commander', name: 'Ignis', hp: 5, att: 4, move: 'orth', range: 1, glyph: '🔥', rarity: 'legendary' } },
          { cell: 18, data: { owner: 'p1', type: 'unit', name: 'Cavaliere Corazzato', hp: 5, att: 3, move: 'knight', range: 1, glyph: '🐎', rarity: 'rare', exhausted: false } }
        ]
      },
      {
        id: 'puzzle_lesson_long_reach',
        lessonNum: 4,
        title: "Accademia: Allungo & Difesa Sicura",
        doctrine: "Le armi con Allungo colpiscono a 2 caselle in linea retta senza subire contrattacco da parte del difensore in mischia.",
        commander: 'aurelius',
        enemyCommander: 'morbida',
        enemyHp: 4,
        mana: 2,
        blood: 8,
        actions: 2,
        desc: "Morbida infligge ritorsioni mortali a chi si avvicina corpo a corpo. Mantieni la distanza lineare per neutralizzarla senza esporti.",
        hand: ['Decima di Ferro'],
        pieces: [
          { cell: 27, data: { owner: 'p1', type: 'commander', name: 'Aurelius', hp: 18, att: 3, move: 'orth', range: 1, glyph: '⚖️', rarity: 'legendary' } },
          { cell: 29, data: { owner: 'p2', type: 'commander', name: 'Morbida', hp: 4, att: 3, move: 'diag', range: 1, glyph: '🪱', rarity: 'legendary' } },
          { cell: 11, data: { owner: 'p1', type: 'unit', name: 'Picchiere di Presidio', hp: 4, att: 2, move: 'orth', range: 2, glyph: '🔱', rarity: 'uncommon', exhausted: false } }
        ]
      },
      {
        id: 'puzzle_lesson_blood_rite',
        lessonNum: 5,
        title: "Accademia: Il Tributo del Sangue",
        doctrine: "La caduta delle truppe sul campo alimenta la riserva di Sangue (🩸), permettendo di scatenare i micidiali Riti d'Arma dei Comandanti.",
        commander: 'malakor',
        enemyCommander: 'aurelius',
        enemyHp: 5,
        mana: 3,
        blood: 6,
        actions: 2,
        desc: "Aurelius incombe col suo scudo dorato. Ti manca il Sangue per risvegliare il Vincolo di Carne: accetta il tributo necessario per sbloccarlo.",
        hand: ['Salasso Crudele'],
        pieces: [
          { cell: 27, data: { owner: 'p1', type: 'commander', name: 'Malakor', hp: 14, att: 2, move: 'omni', range: 1, glyph: '💀', rarity: 'legendary' } },
          { cell: 35, data: { owner: 'p2', type: 'commander', name: 'Aurelius', hp: 5, att: 3, move: 'orth', range: 1, glyph: '⚖️', rarity: 'legendary' } },
          { cell: 26, data: { owner: 'p1', type: 'unit', name: 'Kamikaze di Braci', hp: 1, att: 2, move: 'orth', range: 1, glyph: '💣', rarity: 'common', exhausted: false } }
        ]
      },
      {
        id: 'puzzle_lesson_altar_shatter',
        lessonNum: 6,
        title: "Accademia: Sfondamento degli Altari",
        doctrine: "Gli Altari canalizzano il Mana dell'armata. Abbattere la struttura avversaria priva il nemico del flusso e provoca contraccolpo tellurico.",
        commander: 'vulkan',
        enemyCommander: 'valeria',
        enemyHp: 4,
        mana: 3,
        blood: 7,
        actions: 2,
        desc: "Valeria attinge vigore dalla risonanza del proprio Altare tellurico. Colpisci il pilastro per mandare in frantumi la sua concentrazione.",
        hand: ['Furia dei Relitti'],
        pieces: [
          { cell: 27, data: { owner: 'p1', type: 'commander', name: 'Vulkan', hp: 20, att: 4, move: 'orth', range: 1, glyph: '🌋', rarity: 'legendary' } },
          { cell: 36, data: { owner: 'p2', type: 'commander', name: 'Valeria', hp: 4, att: 3, move: 'orth', range: 1, glyph: '🛡️', rarity: 'legendary' } },
          { cell: 35, data: { owner: 'p2', type: 'altar', name: 'Altare della Fortezza', hp: 3, att: 0, move: 'none', range: 0, glyph: '🏛️', rarity: 'rare' } },
          { cell: 34, data: { owner: 'p1', type: 'unit', name: 'Ariete da Breccia', hp: 6, att: 3, move: 'orth', range: 1, glyph: '💥', rarity: 'rare', exhausted: false } }
        ]
      },
      {
        id: 'puzzle_lesson_spatial_shift',
        lessonNum: 7,
        title: "Accademia: La Distorsione Spaziale",
        doctrine: "I maestri dell'etere alterano la griglia scambiando o attirando posizioni dei pezzi per forzare il nemico nella zona di tiro alleata.",
        commander: 'kaelen',
        enemyCommander: 'vulkan',
        enemyHp: 5,
        mana: 3,
        blood: 7,
        actions: 2,
        desc: "Vulkan è al riparo fuori dalla portata dei tuoi colpi. Piega lo spazio tellurico per avvicinarlo al fuoco incrociato dei tuoi automi.",
        hand: ['Faglia Gravitazionale'],
        pieces: [
          { cell: 27, data: { owner: 'p1', type: 'commander', name: 'Kaelen', hp: 16, att: 2, move: 'orth2', range: 1, glyph: '🌀', rarity: 'legendary' } },
          { cell: 19, data: { owner: 'p2', type: 'commander', name: 'Vulkan', hp: 5, att: 4, move: 'orth', range: 1, glyph: '🌋', rarity: 'legendary' } },
          { cell: 43, data: { owner: 'p1', type: 'unit', name: 'Golem di Faglia', hp: 5, att: 3, move: 'orth', range: 1, glyph: '🗿', rarity: 'uncommon', exhausted: false } }
        ]
      }
    ];\n\n`;

html = html.replace(oldPuzzleBlock, newPuzzleBlock);

// 5. AGGIORNAMENTO MODALE ENIGMA TATTICO
const oldModalContentSearch = `<h3 style="color: var(--gold-primary); font-size: 1.25rem; font-weight: 800; margin-bottom: 6px;">\${pz.title}</h3>
            <p style="color: #cad1e8; font-size: 0.90rem; line-height: 1.5; max-width: 500px; margin: 0 auto 16px;">\${pz.desc}</p>`;

const newModalContent = `<div style="display:inline-block; font-size:0.75rem; font-weight:900; color:#ffd700; background:rgba(229,185,88,0.15); border:1px solid var(--border-gold); padding:2px 10px; border-radius:12px; margin-bottom:8px; text-transform:uppercase; letter-spacing:1px;">Lezione \${pz.lessonNum || 1} • Accademia Tattica</div>
            <h3 style="color: var(--gold-primary); font-size: 1.35rem; font-weight: 800; margin-bottom: 8px;">\${pz.title}</h3>
            <p style="color: #cad1e8; font-size: 0.92rem; line-height: 1.5; max-width: 540px; margin: 0 auto 12px;">\${pz.desc}</p>
            <div style="background: rgba(14, 18, 28, 0.9); border-left: 3px solid var(--gold-primary); padding: 10px 14px; border-radius: 4px; text-align: left; max-width: 540px; margin: 0 auto 16px; font-size: 0.82rem; color: #d0d7ee; line-height: 1.45;">
              <strong style="color: var(--gold-primary);">📖 Dottrina dell'Accademia:</strong> \${pz.doctrine}
            </div>`;

if (!html.includes(oldModalContentSearch)) {
  console.error("oldModalContentSearch non trovato in index.html!");
  process.exit(1);
}
html = html.replace(oldModalContentSearch, newModalContent);

// 6. GESTIONE FINE TURNO NELL'ENIGMA TATTICO
const oldEndTurnCheck = `      const nextTurn = (role === 'p1') ? 'p2' : 'p1';
      if (isP2P) {
        sendNetMsg({ type: 'SYNC_END_TURN', nextTurn });
        showToast("Turno avversario...");
      }

      startTurnFor(nextTurn);`;

const newEndTurnCheck = `      if (battleState && battleState.isPuzzle) {
        handlePuzzleFailed();
        return;
      }

      const nextTurn = (role === 'p1') ? 'p2' : 'p1';
      if (isP2P) {
        sendNetMsg({ type: 'SYNC_END_TURN', nextTurn });
        showToast("Turno avversario...");
      }

      startTurnFor(nextTurn);`;

if (!html.includes(oldEndTurnCheck)) {
  console.error("oldEndTurnCheck non trovato in index.html!");
  process.exit(1);
}
html = html.replace(oldEndTurnCheck, newEndTurnCheck);

// Salva con terminatore originale
if (isCrlf) {
  html = html.replace(/\n/g, '\r\n');
}

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');

console.log("Header Home e Suite Enigmi Tattici applicati con successo!");
