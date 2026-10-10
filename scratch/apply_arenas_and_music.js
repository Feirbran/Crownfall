const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
const crownfallPath = path.join(__dirname, '..', 'crownfall.html');

let html = fs.readFileSync(indexPath, 'utf8');
const isCrlf = html.includes('\r\n');

function normalize(str) {
  return str.replace(/\r\n/g, '\n');
}

let normHtml = normalize(html);

// 1. UPDATE CSS
const oldCssStart = normHtml.indexOf('/* =============================================================================\n       BATTLEFIELD ENVIRONMENT');
const oldCssEnd = normHtml.indexOf('/* ASYMMETRIC COMMAND CITADEL (TOP HUD) */');
if (oldCssStart === -1 || oldCssEnd === -1) {
  throw new Error("Could not find CSS boundaries");
}

const newCss = `/* =============================================================================
       8 THEMATIC BATTLEFIELD ARENAS & DYNAMIC SCENARIOS OF VERIDIA
       ============================================================================= */
    #pane-battle {
      height: 100%;
      background: #06070a url('assets/arenas/arena_dusk.jpg') no-repeat center center / cover;
      position: relative;
      overflow: hidden;
      transition: background-image 0.6s ease;
    }
    #pane-battle::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 50% 50%, rgba(6, 9, 16, 0.28) 0%, rgba(3, 4, 7, 0.76) 100%);
      pointer-events: none;
      z-index: 1;
      transition: background 0.6s ease;
    }

    /* 1. DUSK (Santuario del Crepuscolo) */
    #pane-battle.arena-dusk {
      background-image: url('assets/arenas/arena_dusk.jpg');
    }
    #pane-battle.arena-dusk::before {
      background: radial-gradient(circle at 50% 50%, rgba(10, 14, 26, 0.22) 0%, rgba(3, 4, 8, 0.78) 100%);
    }
    .arena-dusk #chessboard {
      border-color: #141724;
      outline-color: rgba(212, 175, 55, 0.65);
      box-shadow: 0 30px 90px rgba(0,0,0,0.98), 0 0 35px rgba(212, 175, 55, 0.35), inset 0 0 30px rgba(0,0,0,0.95);
    }
    .arena-dusk #chessboard::before, .arena-dusk #chessboard::after {
      content: '⚜';
      color: rgba(212, 175, 55, 0.85);
      text-shadow: 0 0 10px rgba(212, 175, 55, 0.8);
    }
    .arena-dusk .square.light {
      background: linear-gradient(135deg, #2c3447 0%, #1e2433 100%);
    }
    .arena-dusk .square.dark {
      background: linear-gradient(135deg, #131722 0%, #080a10 100%);
    }

    /* 2. FORGE (Forgia delle Ceneri) */
    #pane-battle.arena-forge {
      background-image: url('assets/arenas/arena_forge.jpg');
    }
    #pane-battle.arena-forge::before {
      background: radial-gradient(circle at 50% 50%, rgba(45, 14, 5, 0.25) 0%, rgba(10, 3, 2, 0.82) 100%);
    }
    .arena-forge #chessboard {
      border-color: #2b120c;
      outline-color: rgba(243, 104, 53, 0.85);
      box-shadow: 0 30px 90px rgba(0,0,0,0.98), 0 0 45px rgba(235, 77, 75, 0.45), inset 0 0 30px rgba(35, 10, 5, 0.95);
    }
    .arena-forge #chessboard::before, .arena-forge #chessboard::after {
      content: '🔥';
      color: #ff793f;
      text-shadow: 0 0 12px rgba(255, 121, 63, 0.9);
    }
    .arena-forge .square.light {
      background: linear-gradient(135deg, #3d2218 0%, #25120c 100%);
      border: 1px solid rgba(243, 104, 53, 0.22);
    }
    .arena-forge .square.dark {
      background: linear-gradient(135deg, #180906 0%, #0c0402 100%);
      border: 1px solid rgba(0,0,0,0.6);
    }
    .arena-forge .square::after {
      color: rgba(243, 104, 53, 0.55);
    }

    /* 3. CRYPT (Cripta del Silenzio) */
    #pane-battle.arena-crypt {
      background-image: url('assets/arenas/arena_crypt.jpg');
    }
    #pane-battle.arena-crypt::before {
      background: radial-gradient(circle at 50% 50%, rgba(30, 28, 18, 0.20) 0%, rgba(5, 5, 4, 0.80) 100%);
    }
    .arena-crypt #chessboard {
      border-color: #332f20;
      outline-color: rgba(241, 196, 15, 0.85);
      box-shadow: 0 30px 90px rgba(0,0,0,0.98), 0 0 45px rgba(241, 196, 15, 0.38), inset 0 0 30px rgba(20, 18, 10, 0.95);
    }
    .arena-crypt #chessboard::before, .arena-crypt #chessboard::after {
      content: '✨';
      color: #f1c40f;
      text-shadow: 0 0 12px rgba(241, 196, 15, 0.9);
    }
    .arena-crypt .square.light {
      background: linear-gradient(135deg, #383424 0%, #252216 100%);
      border: 1px solid rgba(241, 196, 15, 0.25);
    }
    .arena-crypt .square.dark {
      background: linear-gradient(135deg, #191710 0%, #0d0c08 100%);
      border: 1px solid rgba(0,0,0,0.55);
    }
    .arena-crypt .square::after {
      color: rgba(241, 196, 15, 0.55);
    }

    /* 4. TIDE (Abisso delle Maree) */
    #pane-battle.arena-tide {
      background-image: url('assets/arenas/arena_tide.jpg');
    }
    #pane-battle.arena-tide::before {
      background: radial-gradient(circle at 50% 50%, rgba(0, 35, 50, 0.28) 0%, rgba(2, 6, 12, 0.82) 100%);
    }
    .arena-tide #chessboard {
      border-color: #0c2730;
      outline-color: rgba(0, 229, 255, 0.85);
      box-shadow: 0 30px 90px rgba(0,0,0,0.98), 0 0 45px rgba(0, 206, 201, 0.45), inset 0 0 30px rgba(4, 18, 24, 0.95);
    }
    .arena-tide #chessboard::before, .arena-tide #chessboard::after {
      content: '🌊';
      color: #00cec9;
      text-shadow: 0 0 12px rgba(0, 206, 201, 0.9);
    }
    .arena-tide .square.light {
      background: linear-gradient(135deg, #133945 0%, #0b242e 100%);
      border: 1px solid rgba(0, 229, 255, 0.25);
    }
    .arena-tide .square.dark {
      background: linear-gradient(135deg, #071920 0%, #030d12 100%);
      border: 1px solid rgba(0,0,0,0.6);
    }
    .arena-tide .square::after {
      color: rgba(0, 229, 255, 0.55);
    }

    /* 5. IRON (Bastione di Ferro) */
    #pane-battle.arena-iron {
      background-image: url('assets/arenas/arena_iron.jpg');
    }
    #pane-battle.arena-iron::before {
      background: radial-gradient(circle at 50% 50%, rgba(18, 25, 38, 0.25) 0%, rgba(4, 5, 8, 0.80) 100%);
    }
    .arena-iron #chessboard {
      border-color: #1a2230;
      outline-color: rgba(100, 160, 240, 0.85);
      box-shadow: 0 30px 90px rgba(0,0,0,0.98), 0 0 40px rgba(84, 160, 255, 0.35), inset 0 0 30px rgba(10, 14, 22, 0.95);
    }
    .arena-iron #chessboard::before, .arena-iron #chessboard::after {
      content: '🛡️';
      color: #74b9ff;
      text-shadow: 0 0 12px rgba(116, 185, 255, 0.9);
    }
    .arena-iron .square.light {
      background: linear-gradient(135deg, #263346 0%, #192331 100%);
      border: 1px solid rgba(116, 185, 255, 0.22);
    }
    .arena-iron .square.dark {
      background: linear-gradient(135deg, #111822 0%, #090c12 100%);
      border: 1px solid rgba(0,0,0,0.6);
    }
    .arena-iron .square::after {
      color: rgba(116, 185, 255, 0.5);
    }

    /* 6. BLOOD (Rupi del Patto di Sangue) */
    #pane-battle.arena-blood {
      background-image: url('assets/arenas/arena_blood.jpg');
    }
    #pane-battle.arena-blood::before {
      background: radial-gradient(circle at 50% 50%, rgba(48, 8, 14, 0.28) 0%, rgba(10, 2, 4, 0.84) 100%);
    }
    .arena-blood #chessboard {
      border-color: #350c12;
      outline-color: rgba(255, 71, 87, 0.85);
      box-shadow: 0 30px 90px rgba(0,0,0,0.98), 0 0 50px rgba(255, 71, 87, 0.5), inset 0 0 30px rgba(35, 6, 10, 0.95);
    }
    .arena-blood #chessboard::before, .arena-blood #chessboard::after {
      content: '🩸';
      color: #ff4757;
      text-shadow: 0 0 14px rgba(255, 71, 87, 0.95);
    }
    .arena-blood .square.light {
      background: linear-gradient(135deg, #3d141c 0%, #260a10 100%);
      border: 1px solid rgba(255, 71, 87, 0.25);
    }
    .arena-blood .square.dark {
      background: linear-gradient(135deg, #190509 0%, #0b0204 100%);
      border: 1px solid rgba(0,0,0,0.65);
    }
    .arena-blood .square::after {
      color: rgba(255, 71, 87, 0.6);
    }

    /* 7. SHADOW (Bosco delle Ombre) */
    #pane-battle.arena-shadow {
      background-image: url('assets/arenas/arena_shadow.jpg');
    }
    #pane-battle.arena-shadow::before {
      background: radial-gradient(circle at 50% 50%, rgba(36, 14, 52, 0.28) 0%, rgba(6, 2, 9, 0.82) 100%);
    }
    .arena-shadow #chessboard {
      border-color: #261234;
      outline-color: rgba(165, 94, 234, 0.85);
      box-shadow: 0 30px 90px rgba(0,0,0,0.98), 0 0 45px rgba(165, 94, 234, 0.42), inset 0 0 30px rgba(22, 8, 32, 0.95);
    }
    .arena-shadow #chessboard::before, .arena-shadow #chessboard::after {
      content: '🌙';
      color: #a55eea;
      text-shadow: 0 0 12px rgba(165, 94, 234, 0.9);
    }
    .arena-shadow .square.light {
      background: linear-gradient(135deg, #341e45 0%, #20102c 100%);
      border: 1px solid rgba(165, 94, 234, 0.25);
    }
    .arena-shadow .square.dark {
      background: linear-gradient(135deg, #160a20 0%, #0a0310 100%);
      border: 1px solid rgba(0,0,0,0.6);
    }
    .arena-shadow .square::after {
      color: rgba(165, 94, 234, 0.55);
    }

    /* 8. CLOCKWORK (Apice dell'Astrolabio) */
    #pane-battle.arena-clockwork {
      background-image: url('assets/arenas/arena_clockwork.jpg');
    }
    #pane-battle.arena-clockwork::before {
      background: radial-gradient(circle at 50% 50%, rgba(32, 22, 54, 0.25) 0%, rgba(6, 4, 10, 0.82) 100%);
    }
    .arena-clockwork #chessboard {
      border-color: #322514;
      outline-color: rgba(243, 156, 18, 0.85);
      box-shadow: 0 30px 90px rgba(0,0,0,0.98), 0 0 45px rgba(243, 156, 18, 0.42), inset 0 0 30px rgba(26, 18, 8, 0.95);
    }
    .arena-clockwork #chessboard::before, .arena-clockwork #chessboard::after {
      content: '⚙️';
      color: #f39c12;
      text-shadow: 0 0 12px rgba(243, 156, 18, 0.9);
    }
    .arena-clockwork .square.light {
      background: linear-gradient(135deg, #3c2f1f 0%, #251c11 100%);
      border: 1px solid rgba(243, 156, 18, 0.25);
    }
    .arena-clockwork .square.dark {
      background: linear-gradient(135deg, #1b1322 0%, #0c0813 100%);
      border: 1px solid rgba(0,0,0,0.6);
    }
    .arena-clockwork .square::after {
      color: rgba(243, 156, 18, 0.55);
    }

    /* HUD ARENA BADGE & INTRO BANNER */
    .hud-arena-badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      background: rgba(14, 18, 28, 0.85);
      border: 1px solid var(--border-gold);
      border-radius: 6px;
      padding: 4px 10px;
      font-size: 0.74rem;
      font-family: 'Cinzel', serif;
      color: var(--gold-primary);
      letter-spacing: 0.5px;
      cursor: pointer;
      transition: all 0.2s ease;
      user-select: none;
    }
    .hud-arena-badge:hover {
      background: rgba(212, 175, 55, 0.18);
      border-color: #ffd32a;
      transform: translateY(-1px);
    }

    .arena-intro-banner {
      position: absolute;
      top: 68px;
      left: 50%;
      transform: translateX(-50%) translateY(-24px);
      z-index: 50;
      display: flex;
      align-items: center;
      gap: 16px;
      background: linear-gradient(135deg, rgba(14, 18, 28, 0.96) 0%, rgba(6, 8, 13, 0.98) 100%);
      border: 1.5px solid var(--gold-primary);
      border-radius: 12px;
      padding: 12px 28px;
      box-shadow: 0 15px 40px rgba(0,0,0,0.92), 0 0 30px rgba(212, 175, 55, 0.45);
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.5s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .arena-intro-banner.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
    .aib-glyph {
      font-size: 2.2rem;
      filter: drop-shadow(0 0 10px rgba(212, 175, 55, 0.7));
    }
    .aib-tag {
      font-size: 0.68rem;
      font-weight: 800;
      letter-spacing: 2px;
      color: var(--gold-primary);
      text-transform: uppercase;
    }
    .aib-title {
      margin: 2px 0 0 0;
      font-family: 'Cinzel', serif;
      font-size: 1.25rem;
      color: #fff;
      letter-spacing: 1px;
      text-shadow: 0 0 12px rgba(212, 175, 55, 0.5);
    }
    .aib-desc {
      margin: 2px 0 0 0;
      font-size: 0.78rem;
      color: #a4b0be;
    }

    `;

normHtml = normHtml.slice(0, oldCssStart) + newCss + normHtml.slice(oldCssEnd);
console.log("1. CSS updated successfully.");

// 2. LOBBY AI ARENA SELECTOR
const oldLobbyAi = `              <div>
                <label class="lobby-field-label">👹 Condottiero IA Avversario:</label>
                <select id="lobby-ai-select" class="lobby-custom-select" onchange="updateLobbyP2Preview()"></select>
              </div>`;

const newLobbyAi = `              <div>
                <label class="lobby-field-label">👹 Condottiero IA Avversario:</label>
                <select id="lobby-ai-select" class="lobby-custom-select" onchange="updateLobbyP2Preview()"></select>
              </div>

              <div>
                <label class="lobby-field-label">🏟️ Scenario / Arena di Battaglia:</label>
                <select id="lobby-arena-select-ai" class="lobby-custom-select">
                  <option value="random">🎲 Casuale / Rotazione dei Regni</option>
                  <option value="dusk">⚜️ Santuario del Crepuscolo</option>
                  <option value="forge">🔥 Forgia delle Ceneri</option>
                  <option value="crypt">✨ Cripta del Silenzio</option>
                  <option value="tide">🌊 Abisso delle Maree</option>
                  <option value="iron">🛡️ Bastione di Ferro</option>
                  <option value="blood">🩸 Rupi del Patto di Sangue</option>
                  <option value="shadow">🌙 Bosco delle Ombre</option>
                  <option value="clockwork">⚙️ Apice dell'Astrolabio</option>
                </select>
              </div>`;

if (!normHtml.includes(oldLobbyAi)) throw new Error("oldLobbyAi not found");
normHtml = normHtml.replace(oldLobbyAi, newLobbyAi);
console.log("2. Lobby AI arena selector added.");

// 3. LOBBY P2P ARENA SELECTOR
const oldLobbyP2p = `              <div>
                <label class="lobby-field-label">📜 Tuo Grimorio:</label>
                <select id="lobby-deck-select-p2p" class="lobby-custom-select" onchange="onLobbyDeckChanged('p2p')"></select>
              </div>
              
              <div id="lobby-p2p-card"></div>`;

const newLobbyP2p = `              <div>
                <label class="lobby-field-label">📜 Tuo Grimorio:</label>
                <select id="lobby-deck-select-p2p" class="lobby-custom-select" onchange="onLobbyDeckChanged('p2p')"></select>
              </div>

              <div>
                <label class="lobby-field-label">🏟️ Arena del Duello Online:</label>
                <select id="lobby-arena-select-p2p" class="lobby-custom-select">
                  <option value="random">🎲 Casuale / Rotazione dei Regni</option>
                  <option value="dusk">⚜️ Santuario del Crepuscolo</option>
                  <option value="forge">🔥 Forgia delle Ceneri</option>
                  <option value="crypt">✨ Cripta del Silenzio</option>
                  <option value="tide">🌊 Abisso delle Maree</option>
                  <option value="iron">🛡️ Bastione di Ferro</option>
                  <option value="blood">🩸 Rupi del Patto di Sangue</option>
                  <option value="shadow">🌙 Bosco delle Ombre</option>
                  <option value="clockwork">⚙️ Apice dell'Astrolabio</option>
                </select>
              </div>
              
              <div id="lobby-p2p-card"></div>`;

if (!normHtml.includes(oldLobbyP2p)) throw new Error("oldLobbyP2p not found");
normHtml = normHtml.replace(oldLobbyP2p, newLobbyP2p);
console.log("3. Lobby P2P arena selector added.");

// 4. HUD BADGE
const oldHud = `          <button class="btn btn-hud-action" id="btn-battle-feedback" onclick="openFeedbackModal()" title="Invia feedback o segnala un bug durante la partita" style="color: #2ecc71; font-weight: 700;">💬 Feedback</button>
          <button class="btn btn-crimson btn-surrender" id="btn-surrender" onclick="surrenderMatch()" title="Arrenditi ed esci dalla partita">🏳️ Resa</button>`;

const newHud = `          <span id="hud-arena-badge" class="hud-arena-badge" onclick="showArenaInfoToast()" title="Arena del Duello: Clicca per dettagli">⚜️ Santuario</span>
          <button class="btn btn-hud-action" id="btn-battle-feedback" onclick="openFeedbackModal()" title="Invia feedback o segnala un bug durante la partita" style="color: #2ecc71; font-weight: 700;">💬 Feedback</button>
          <button class="btn btn-crimson btn-surrender" id="btn-surrender" onclick="surrenderMatch()" title="Arrenditi ed esci dalla partita">🏳️ Resa</button>`;

if (!normHtml.includes(oldHud)) throw new Error("oldHud not found");
normHtml = normHtml.replace(oldHud, newHud);
console.log("4. HUD arena badge added.");

// 5. BANNER
const oldWrap = `      <div class="battle-arena-wrap">
        <div id="chessboard" class="chessboard-container"></div>`;

const newWrap = `      <!-- BANNER D'INGRESSO SCENARIO ARENA -->
      <div id="arena-intro-banner" class="arena-intro-banner" style="display:none;">
        <div class="aib-glyph" id="aib-glyph">⚔️</div>
        <div class="aib-text">
          <div class="aib-tag" id="aib-tag">⚔️ CAMPO DI BATTAGLIA ⚔️</div>
          <h2 class="aib-title" id="aib-title">SANTUARIO DEL CREPUSCOLO</h2>
          <p class="aib-desc" id="aib-desc">Rovine Gotiche & Nebbia Lunare di Veridia</p>
        </div>
      </div>

      <div class="battle-arena-wrap">
        <div id="chessboard" class="chessboard-container"></div>`;

if (!normHtml.includes(oldWrap)) throw new Error("oldWrap not found");
normHtml = normHtml.replace(oldWrap, newWrap);
console.log("5. Arena intro banner added.");

// 6. CROWNFALLMUSIC & ARENAS LOGIC
const musicStartIdx = normHtml.indexOf('const CrownfallMusic = (function()');
if (musicStartIdx === -1) throw new Error("const CrownfallMusic not found");
const musicCommentStart = normHtml.lastIndexOf('/* ==========================================================================', musicStartIdx);
const musicEndIdx = normHtml.indexOf('})();', musicStartIdx) + 5;

const newMusicAndArenas = `/* ==========================================================================
       ARENAS DATABASE & DYNAMIC THEMES OF VERIDIA
       ========================================================================== */
    const BATTLE_ARENAS = {
      dusk: {
        id: 'dusk',
        name: 'Santuario del Crepuscolo',
        nameEn: 'Dusk Sanctuary',
        subtitle: 'Rovine Gotiche & Nebbia Lunare di Veridia',
        subtitleEn: 'Gothic Ruins & Lunar Mist of Veridia',
        bg: 'assets/arenas/arena_dusk.jpg',
        glyph: '⚜',
        theme: 'dusk',
        accent: '#d4af37'
      },
      forge: {
        id: 'forge',
        name: 'Forgia delle Ceneri',
        nameEn: 'Forge of Embers',
        subtitle: 'Crateri Vulcanici, Basalto & Fiumi di Magma',
        subtitleEn: 'Volcanic Craters, Basalt & Magma Rivers',
        bg: 'assets/arenas/arena_forge.jpg',
        glyph: '🔥',
        theme: 'forge',
        accent: '#ff793f'
      },
      crypt: {
        id: 'crypt',
        name: 'Cripta del Silenzio',
        nameEn: 'Crypt of Silence',
        subtitle: 'Alabastro Sacro, Runi Auree & Luce Celestiale',
        subtitleEn: 'Sacred Alabaster, Golden Runes & Celestial Light',
        bg: 'assets/arenas/arena_crypt.jpg',
        glyph: '✨',
        theme: 'crypt',
        accent: '#f1c40f'
      },
      tide: {
        id: 'tide',
        name: 'Abisso delle Maree',
        nameEn: 'Abyss of Tides',
        subtitle: 'Rovine Sommerse, Coralli Bioluminescenti & Zaffiro',
        subtitleEn: 'Sunken Ruins, Bioluminescent Coral & Deep Sapphire',
        bg: 'assets/arenas/arena_tide.jpg',
        glyph: '🌊',
        theme: 'tide',
        accent: '#00cec9'
      },
      iron: {
        id: 'iron',
        name: 'Bastione di Ferro',
        nameEn: 'Iron Bastion',
        subtitle: 'Cittadella Fortificata, Granito & Stendardi di Guerra',
        subtitleEn: 'Fortified Citadel, Granite & War Banners',
        bg: 'assets/arenas/arena_iron.jpg',
        glyph: '🛡️',
        theme: 'iron',
        accent: '#74b9ff'
      },
      blood: {
        id: 'blood',
        name: 'Rupi del Patto di Sangue',
        nameEn: 'Blood Covenant Crags',
        subtitle: 'Eclissi Cremisi, Ossidiana & Antichi Glifi di Sangue',
        subtitleEn: 'Crimson Eclipse, Obsidian & Ancient Blood Runes',
        bg: 'assets/arenas/arena_blood.jpg',
        glyph: '🩸',
        theme: 'blood',
        accent: '#ff4757'
      },
      shadow: {
        id: 'shadow',
        name: 'Bosco delle Ombre',
        nameEn: 'Shadow Grove',
        subtitle: 'Foresta Notturna, Funghi Eterei & Bruma Violacea',
        subtitleEn: 'Night Forest, Ethereal Spores & Violet Mist',
        bg: 'assets/arenas/arena_shadow.jpg',
        glyph: '🌙',
        theme: 'shadow',
        accent: '#a55eea'
      },
      clockwork: {
        id: 'clockwork',
        name: "Apice dell'Astrolabio",
        nameEn: 'Astrolabe Apex',
        subtitle: 'Terrazza Stellare, Sfere Armillari & Ingranaggi Celesti',
        subtitleEn: 'Star Terrace, Armillary Spheres & Celestial Cogs',
        bg: 'assets/arenas/arena_clockwork.jpg',
        glyph: '⚙️',
        theme: 'clockwork',
        accent: '#f39c12'
      }
    };

    /* AUDIO PRESETS FOR EACH ARENA */
    const ARENA_AUDIO_PRESETS = {
      dusk: {
        chords: [
          [146.83, 174.61, 220.00, 293.66], // Dm
          [130.81, 164.81, 196.00, 261.63], // C
          [116.54, 146.83, 174.61, 233.08], // Bb
          [110.00, 164.81, 220.00, 261.63]  // Asus4
        ],
        scale: [220.00, 246.94, 261.63, 293.66, 329.63, 349.23, 392.00, 440.00],
        tempoMs: 2200,
        percussionType: 'war_drum'
      },
      forge: {
        chords: [
          [146.83, 174.61, 220.00, 293.66], // Dm
          [155.56, 196.00, 233.08, 311.13], // Eb (Phrygian)
          [130.81, 155.56, 196.00, 261.63], // Cm
          [146.83, 185.00, 220.00, 293.66]  // D
        ],
        scale: [146.83, 155.56, 174.61, 196.00, 220.00, 233.08, 261.63, 293.66],
        tempoMs: 1600,
        percussionType: 'anvil_strike'
      },
      crypt: {
        chords: [
          [174.61, 220.00, 261.63, 329.63], // Fmaj7
          [146.83, 174.61, 220.00, 261.63], // Dm7
          [220.00, 261.63, 329.63, 392.00], // Am7
          [130.81, 164.81, 196.00, 246.94]  // Cmaj7
        ],
        scale: [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25],
        tempoMs: 2600,
        percussionType: 'sacred_gong'
      },
      tide: {
        chords: [
          [98.00, 146.83, 196.00, 233.08],  // Gm
          [116.54, 146.83, 174.61, 233.08], // Bb
          [87.31, 130.81, 174.61, 220.00],  // F
          [146.83, 174.61, 220.00, 261.63]  // Dm
        ],
        scale: [196.00, 233.08, 261.63, 293.66, 349.23, 392.00, 466.16],
        tempoMs: 2400,
        percussionType: 'deep_surge'
      },
      iron: {
        chords: [
          [146.83, 220.00, 293.66, 440.00], // D5
          [116.54, 174.61, 233.08, 349.23], // Bb5
          [130.81, 196.00, 261.63, 392.00], // C5
          [98.00, 146.83, 196.00, 293.66]   // G5
        ],
        scale: [146.83, 164.81, 174.61, 220.00, 246.94, 293.66, 329.63, 440.00],
        tempoMs: 1800,
        percussionType: 'iron_march'
      },
      blood: {
        chords: [
          [146.83, 174.61, 220.00, 277.18], // Dm(maj7)
          [155.56, 185.00, 220.00, 261.63], // Ebdim
          [116.54, 146.83, 174.61, 220.00], // Bb
          [138.59, 174.61, 207.65, 246.94]  // C#dim
        ],
        scale: [146.83, 164.81, 174.61, 207.65, 220.00, 233.08, 277.18, 293.66],
        tempoMs: 1500,
        percussionType: 'blood_heartbeat'
      },
      shadow: {
        chords: [
          [110.00, 164.81, 220.00, 261.63], // Am
          [82.41, 123.47, 164.81, 196.00],  // Em
          [87.31, 130.81, 174.61, 220.00],  // F
          [98.00, 146.83, 196.00, 246.94]   // G
        ],
        scale: [220.00, 261.63, 293.66, 329.63, 349.23, 440.00, 523.25],
        tempoMs: 2500,
        percussionType: 'shadow_pulse'
      },
      clockwork: {
        chords: [
          [130.81, 164.81, 196.00, 246.94], // Cmaj7
          [146.83, 185.00, 220.00, 293.66], // D
          [98.00, 146.83, 196.00, 246.94],  // G
          [164.81, 196.00, 246.94, 293.66]  // Em
        ],
        scale: [261.63, 293.66, 329.63, 369.99, 392.00, 440.00, 493.88, 523.25],
        tempoMs: 1700,
        percussionType: 'clockwork_tick'
      }
    };

    const MENU_CHORDS = [
      [146.83, 174.61, 220.00, 261.63, 329.63], // Dm9
      [116.54, 146.83, 174.61, 220.00, 293.66], // Bbmaj7
      [174.61, 220.00, 261.63, 329.63, 392.00], // Fmaj9
      [130.81, 164.81, 196.00, 246.94, 293.66]  // Cmaj7
    ];
    const MENU_HARP_SCALE = [220.00, 261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 523.25, 587.33, 659.25];

    /* ==========================================================================
       PROCEDURAL DUAL-MODE MUSIC ENGINE (SYNTHESIZED LIVE IN WEB AUDIO)
       Mode 1: Regal Tavern/Citadel Harp & Pad (Menu)
       Mode 2: 8 Dynamic Thematic Skirmish Soundscapes (Battle Arenas)
       ========================================================================== */
    const CrownfallMusic = (function() {
      let masterGain = null;
      let isPlaying = false;
      let isEnabled = localStorage.getItem('crownfall_music_enabled') !== 'false';
      let mode = 'ambient'; // 'ambient' | 'battle'
      let currentArena = 'dusk';
      let chordIndex = 0;
      let chordTimer = null;
      let melodyTimer = null;
      let drumTimer = null;
      let activeNodes = [];

      function ensureMaster() {
        const c = getCrownfallAudioContext();
        if (!c) return null;
        if (!masterGain) {
          masterGain = c.createGain();
          masterGain.gain.setValueAtTime(0.38, c.currentTime);
          masterGain.connect(c.destination);
        }
        return masterGain;
      }

      function playDrone() {
        const c = getCrownfallAudioContext();
        if (!c || !isPlaying) return;
        try {
          const mg = ensureMaster();
          if (!mg) return;
          const t = c.currentTime;
          const baseFreq = mode === 'battle' && currentArena === 'tide' ? 65.41 : 73.42;

          [baseFreq, baseFreq * 1.5].forEach((freq, idx) => {
            const osc = c.createOscillator();
            const filter = c.createBiquadFilter();
            const gain = c.createGain();

            osc.type = idx === 0 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(freq, t);

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(mode === 'battle' ? 220 : 160, t);

            gain.gain.setValueAtTime(0.16 / (idx + 1), t);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(mg);

            osc.start(t);
            activeNodes.push(osc);
          });
        } catch(e) {}
      }

      function playPadChord() {
        const c = getCrownfallAudioContext();
        if (!c || !isPlaying) return;
        try {
          const mg = ensureMaster();
          if (!mg) return;
          const t = c.currentTime;
          let chordsList = MENU_CHORDS;
          if (mode === 'battle') {
            const preset = ARENA_AUDIO_PRESETS[currentArena] || ARENA_AUDIO_PRESETS.dusk;
            chordsList = preset.chords;
          }

          const chord = chordsList[chordIndex % chordsList.length];
          chordIndex++;
          const duration = mode === 'battle' ? 5.5 : 7.5;

          chord.forEach((freq, i) => {
            const osc = c.createOscillator();
            const filter = c.createBiquadFilter();
            const gain = c.createGain();

            if (mode === 'ambient') {
              osc.type = i % 2 === 0 ? 'triangle' : 'sine';
            } else {
              osc.type = i % 2 === 0 ? 'triangle' : 'sawtooth';
            }

            osc.frequency.setValueAtTime(freq + (Math.random() * 0.3 - 0.15), t);

            filter.type = mode === 'ambient' ? 'lowpass' : 'bandpass';
            filter.frequency.setValueAtTime(freq * (mode === 'ambient' ? 2.0 : 1.6), t);
            filter.Q.setValueAtTime(mode === 'ambient' ? 1.0 : 2.2, t);

            const targetGain = mode === 'ambient' ? 0.14 : 0.18;
            gain.gain.setValueAtTime(0.001, t);
            gain.gain.linearRampToValueAtTime(targetGain, t + (mode === 'ambient' ? 2.5 : 1.8));
            gain.gain.setValueAtTime(targetGain, t + duration - 2.0);
            gain.gain.exponentialRampToValueAtTime(0.001, t + duration);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(mg);

            osc.start(t);
            osc.stop(t + duration);
          });
        } catch(e) {}
      }

      function playMelodicNote() {
        const c = getCrownfallAudioContext();
        if (!c || !isPlaying) return;
        try {
          const mg = ensureMaster();
          if (!mg) return;
          const t = c.currentTime;

          let scale = MENU_HARP_SCALE;
          let oscType = 'triangle';
          let decay = 1.8;

          if (mode === 'battle') {
            const preset = ARENA_AUDIO_PRESETS[currentArena] || ARENA_AUDIO_PRESETS.dusk;
            scale = preset.scale;
            if (currentArena === 'forge') oscType = 'sawtooth';
            else if (currentArena === 'crypt' || currentArena === 'clockwork') oscType = 'sine';
          }

          const freq = scale[Math.floor(Math.random() * scale.length)];
          const osc = c.createOscillator();
          const filter = c.createBiquadFilter();
          const gain = c.createGain();

          osc.type = oscType;
          osc.frequency.setValueAtTime(freq, t);

          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(freq * 3.0, t);

          gain.gain.setValueAtTime(mode === 'ambient' ? 0.20 : 0.24, t);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + decay);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(mg);

          osc.start(t);
          osc.stop(t + decay + 0.1);
        } catch(e) {}
      }

      function playArenaPercussion() {
        const c = getCrownfallAudioContext();
        if (!c || !isPlaying || mode !== 'battle') return;
        try {
          const mg = ensureMaster();
          if (!mg) return;
          const t = c.currentTime;
          const preset = ARENA_AUDIO_PRESETS[currentArena] || ARENA_AUDIO_PRESETS.dusk;
          const pType = preset.percussionType;

          if (pType === 'war_drum') {
            const osc = c.createOscillator();
            const gain = c.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(95, t);
            osc.frequency.exponentialRampToValueAtTime(32, t + 0.38);
            gain.gain.setValueAtTime(0.35, t);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
            osc.connect(gain);
            gain.connect(mg);
            osc.start(t);
            osc.stop(t + 0.45);
          } else if (pType === 'anvil_strike') {
            const oscClank = c.createOscillator();
            const clankFilter = c.createBiquadFilter();
            const clankGain = c.createGain();
            oscClank.type = 'square';
            oscClank.frequency.setValueAtTime(760, t);
            clankFilter.type = 'bandpass';
            clankFilter.frequency.setValueAtTime(1200, t);
            clankFilter.Q.setValueAtTime(6.0, t);
            clankGain.gain.setValueAtTime(0.22, t);
            clankGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
            oscClank.connect(clankFilter);
            clankFilter.connect(clankGain);
            clankGain.connect(mg);
            oscClank.start(t);
            oscClank.stop(t + 0.16);

            const oscBass = c.createOscillator();
            const bassGain = c.createGain();
            oscBass.type = 'triangle';
            oscBass.frequency.setValueAtTime(130, t);
            oscBass.frequency.exponentialRampToValueAtTime(36, t + 0.30);
            bassGain.gain.setValueAtTime(0.34, t);
            bassGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
            oscBass.connect(bassGain);
            bassGain.connect(mg);
            oscBass.start(t);
            oscBass.stop(t + 0.38);
          } else if (pType === 'sacred_gong') {
            [110.00, 275.00].forEach((f, idx) => {
              const osc = c.createOscillator();
              const gain = c.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(f, t);
              gain.gain.setValueAtTime(idx === 0 ? 0.30 : 0.18, t);
              gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
              osc.connect(gain);
              gain.connect(mg);
              osc.start(t);
              osc.stop(t + 1.25);
            });
          } else if (pType === 'deep_surge') {
            const osc = c.createOscillator();
            const gain = c.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(68, t);
            osc.frequency.exponentialRampToValueAtTime(38, t + 0.7);
            gain.gain.setValueAtTime(0.32, t);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.85);
            osc.connect(gain);
            gain.connect(mg);
            osc.start(t);
            osc.stop(t + 0.9);
          } else if (pType === 'iron_march') {
            const osc = c.createOscillator();
            const gain = c.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(110, t);
            osc.frequency.exponentialRampToValueAtTime(42, t + 0.28);
            gain.gain.setValueAtTime(0.36, t);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
            osc.connect(gain);
            gain.connect(mg);
            osc.start(t);
            osc.stop(t + 0.35);
          } else if (pType === 'blood_heartbeat') {
            [0, 0.22].forEach((offset, idx) => {
              const osc = c.createOscillator();
              const gain = c.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(idx === 0 ? 88 : 82, t + offset);
              osc.frequency.exponentialRampToValueAtTime(32, t + offset + 0.20);
              gain.gain.setValueAtTime(idx === 0 ? 0.32 : 0.38, t + offset);
              gain.gain.exponentialRampToValueAtTime(0.0001, t + offset + 0.22);
              osc.connect(gain);
              gain.connect(mg);
              osc.start(t + offset);
              osc.stop(t + offset + 0.25);
            });
          } else if (pType === 'shadow_pulse') {
            const osc = c.createOscillator();
            const filter = c.createBiquadFilter();
            const gain = c.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(210, t);
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(340, t);
            gain.gain.setValueAtTime(0.28, t);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
            osc.connect(filter);
            filter.connect(gain);
            gain.connect(mg);
            osc.start(t);
            osc.stop(t + 0.2);
          } else if (pType === 'clockwork_tick') {
            const osc = c.createOscillator();
            const filter = c.createBiquadFilter();
            const gain = c.createGain();
            osc.type = 'square';
            osc.frequency.setValueAtTime(1400, t);
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(2200, t);
            filter.Q.setValueAtTime(8.0, t);
            gain.gain.setValueAtTime(0.18, t);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
            osc.connect(filter);
            filter.connect(gain);
            gain.connect(mg);
            osc.start(t);
            osc.stop(t + 0.06);
          }
        } catch(e) {}
      }

      function restartLoops() {
        clearInterval(chordTimer);
        clearTimeout(melodyTimer);
        clearInterval(drumTimer);

        if (!isPlaying) return;

        const chordInterval = mode === 'battle' ? 5200 : 7200;
        chordTimer = setInterval(playPadChord, chordInterval);

        function scheduleMelody() {
          if (!isPlaying) return;
          playMelodicNote();
          const delay = mode === 'battle' ? (1500 + Math.random() * 1900) : (2400 + Math.random() * 2600);
          melodyTimer = setTimeout(scheduleMelody, delay);
        }
        scheduleMelody();

        if (mode === 'battle') {
          const preset = ARENA_AUDIO_PRESETS[currentArena] || ARENA_AUDIO_PRESETS.dusk;
          drumTimer = setInterval(playArenaPercussion, preset.tempoMs || 2200);
          playArenaPercussion();
        }
      }

      return {
        isEnabled() {
          return isEnabled;
        },
        isPlaying() {
          return isPlaying;
        },
        start() {
          if (isPlaying) return;
          const c = getCrownfallAudioContext();
          if (!c) return;
          isPlaying = true;

          if (c.state === 'suspended') {
            c.resume().then(() => {
              if (isPlaying) {
                playDrone();
                playPadChord();
                restartLoops();
              }
            }).catch(() => {});
          } else {
            playDrone();
            playPadChord();
            restartLoops();
          }
          this.updateUi();
        },
        stop() {
          if (!isPlaying) return;
          isPlaying = false;
          clearInterval(chordTimer);
          clearTimeout(melodyTimer);
          clearInterval(drumTimer);
          activeNodes.forEach(node => {
            try { node.stop(); node.disconnect(); } catch(e) {}
          });
          activeNodes = [];
          this.updateUi();
        },
        toggle() {
          isEnabled = !isEnabled;
          localStorage.setItem('crownfall_music_enabled', isEnabled);
          unlockCrownfallAudio();
          if (isEnabled) {
            this.start();
            SoundEngine.play('pack_open');
          } else {
            this.stop();
          }
          this.updateUi();
          return isEnabled;
        },
        setMode(newMode) {
          if (mode === newMode) return;
          mode = newMode;
          const c = getCrownfallAudioContext();
          if (masterGain && c) {
            masterGain.gain.setValueAtTime(mode === 'battle' ? 0.44 : 0.36, c.currentTime);
          }
          restartLoops();
        },
        setArena(arenaId) {
          if (!ARENA_AUDIO_PRESETS[arenaId]) return;
          currentArena = arenaId;
          if (mode === 'battle' && isPlaying) {
            restartLoops();
          }
        },
        getArena() {
          return currentArena;
        },
        getMode() {
          return mode;
        },
        updateUi() {
          const btn = document.getElementById('btn-music-toggle');
          if (btn) {
            const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
            btn.textContent = isEnabled ? '🎵 Musica' : (isEn ? '🔇 Mute Music' : '🔇 No Musica');
            btn.style.color = isEnabled ? 'var(--gold-primary)' : 'var(--text-muted)';
            btn.style.borderColor = isEnabled ? 'var(--border-gold)' : 'var(--border-frame)';
          }
        }
      };
    })();

    /* ARENA SETUP & THEMATIC ROTATION CONTROLLER */
    function setupBattleArena(arenaId) {
      if (!arenaId || arenaId === 'random' || !BATTLE_ARENAS[arenaId]) {
        const keys = Object.keys(BATTLE_ARENAS);
        arenaId = keys[Math.floor(Math.random() * keys.length)];
      }
      const arena = BATTLE_ARENAS[arenaId] || BATTLE_ARENAS.dusk;
      if (typeof battleState !== 'undefined' && battleState) {
        battleState.arenaId = arena.id;
      }

      const pane = document.getElementById('pane-battle');
      if (pane) {
        Object.keys(BATTLE_ARENAS).forEach(k => pane.classList.remove('arena-' + k));
        pane.classList.add('arena-' + arena.id);
      }

      const board = document.getElementById('chessboard');
      if (board) {
        Object.keys(BATTLE_ARENAS).forEach(k => board.classList.remove('arena-' + k));
        board.classList.add('arena-' + arena.id);
      }

      const badge = document.getElementById('hud-arena-badge');
      if (badge) {
        badge.textContent = \`\${arena.glyph} \${arena.name.split(' ')[0]}\`;
        badge.title = \`\${arena.name} — \${arena.subtitle}\`;
      }

      if (typeof CrownfallMusic !== 'undefined') {
        CrownfallMusic.setArena(arena.id);
        CrownfallMusic.setMode('battle');
      }

      showArenaIntroBanner(arena);
      return arena;
    }

    function showArenaIntroBanner(arena) {
      const banner = document.getElementById('arena-intro-banner');
      if (!banner) return;
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      const gEl = document.getElementById('aib-glyph');
      const tEl = document.getElementById('aib-title');
      const dEl = document.getElementById('aib-desc');
      const tagEl = document.getElementById('aib-tag');

      if (gEl) gEl.textContent = arena.glyph || '⚔️';
      if (tEl) tEl.textContent = isEn ? (arena.nameEn || arena.name) : arena.name;
      if (dEl) dEl.textContent = isEn ? (arena.subtitleEn || arena.subtitle) : arena.subtitle;
      if (tagEl) tagEl.textContent = isEn ? '⚔️ BATTLE ARENA ⚔️' : '⚔️ CAMPO DI BATTAGLIA ⚔️';

      banner.style.display = 'flex';
      banner.classList.remove('show');
      void banner.offsetWidth; // Reflow
      banner.classList.add('show');

      setTimeout(() => {
        banner.classList.remove('show');
        setTimeout(() => {
          banner.style.display = 'none';
        }, 550);
      }, 2900);
    }

    function showArenaInfoToast() {
      const arenaId = (typeof battleState !== 'undefined' && battleState && battleState.arenaId) ? battleState.arenaId : (CrownfallMusic.getArena ? CrownfallMusic.getArena() : 'dusk');
      const arena = BATTLE_ARENAS[arenaId] || BATTLE_ARENAS.dusk;
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      const name = isEn ? (arena.nameEn || arena.name) : arena.name;
      const desc = isEn ? (arena.subtitleEn || arena.subtitle) : arena.subtitle;
      showToast(\`\${arena.glyph} \${name}: \${desc}\`);
    }`;

normHtml = normHtml.slice(0, musicCommentStart) + newMusicAndArenas + normHtml.slice(musicEndIdx);
console.log("6. CrownfallMusic & arenas logic updated.");

// 7. START BATTLE UPDATES
const oldStart = `    function startBattle(mode) {
      unlockCrownfallAudio();
      if (typeof CrownfallMusic !== 'undefined' && CrownfallMusic.isEnabled()) {
        CrownfallMusic.start();
        CrownfallMusic.setMode('battle');
      }`;

const newStart = `    function startBattle(mode) {
      unlockCrownfallAudio();
      if (typeof CrownfallMusic !== 'undefined' && CrownfallMusic.isEnabled()) {
        CrownfallMusic.start();
      }
      const arenaSelect = document.getElementById(mode === 'p2p' ? 'lobby-arena-select-p2p' : 'lobby-arena-select-ai');
      const chosenArenaId = arenaSelect ? arenaSelect.value : 'random';
      const activeArena = setupBattleArena(chosenArenaId);`;

if (!normHtml.includes(oldStart)) throw new Error("oldStart not found");
normHtml = normHtml.replace(oldStart, newStart);
console.log("7. startBattle updated.");

const oldP2p = `    function startBattleP2P(hostData, guestData, role) {
      unlockCrownfallAudio();
      if (typeof CrownfallMusic !== 'undefined' && CrownfallMusic.isEnabled()) {
        CrownfallMusic.start();
        CrownfallMusic.setMode('battle');
      }`;

const newP2p = `    function startBattleP2P(hostData, guestData, role) {
      unlockCrownfallAudio();
      if (typeof CrownfallMusic !== 'undefined' && CrownfallMusic.isEnabled()) {
        CrownfallMusic.start();
      }
      const p2pArenaId = (hostData && hostData.arenaId) ? hostData.arenaId : 'random';
      const activeArena = setupBattleArena(p2pArenaId);`;

if (!normHtml.includes(oldP2p)) throw new Error("oldP2p not found");
normHtml = normHtml.replace(oldP2p, newP2p);
console.log("8. startBattleP2P updated.");

// Convert back to CRLF if needed
const finalOutput = isCrlf ? normHtml.replace(/\n/g, '\r\n') : normHtml;

fs.writeFileSync(indexPath, finalOutput, 'utf8');
fs.writeFileSync(crownfallPath, finalOutput, 'utf8');

console.log("SUCCESS: index.html and crownfall.html updated identically!");
