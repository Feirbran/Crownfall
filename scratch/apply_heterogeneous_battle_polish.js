const fs = require('fs');
const path = require('path');

const indexFile = path.join(__dirname, '..', 'index.html');
const crownfallFile = path.join(__dirname, '..', 'crownfall.html');

let content = fs.readFileSync(indexFile, 'utf8');
content = content.replace(/\r\n/g, '\n');

// =========================================================================
// 1. FIX COORDINATE CALCULATION IN renderActiveFieldCards
// =========================================================================
content = content.replace(
  "const row = 8 - Math.floor(idx / 8);",
  "const row = Math.floor(idx / 8) + 1;"
);

// =========================================================================
// 2. ENLARGE CHESSBOARD CONTAINER ON DESKTOP & VIEWPORTS >= 768px
// =========================================================================
content = content.replace(
  "width: min(85vw, 540px);\n      height: min(85vw, 540px);",
  "width: min(88vw, calc(100vh - 330px), 620px);\n      height: min(88vw, calc(100vh - 330px), 620px);"
);

// =========================================================================
// 3. ENLARGE HAND CARDS & ART THUMB IN BATTLE
// =========================================================================
content = content.replace(
  "min-width: 134px;\n      width: 134px;\n      height: 154px;",
  "min-width: 140px;\n      width: 140px;\n      height: 156px;"
);

content = content.replace(
  "width: 100%;\n      height: 72px;\n      border-radius: 8px 8px 4px 4px;",
  "width: 100%;\n      height: 76px;\n      border-radius: 8px 8px 4px 4px;"
);

// =========================================================================
// 4. IMPROVE GOTHIC COMBAT CHRONICLE (MINIMIZE / EXPAND TOGGLE & STYLING)
// =========================================================================
const oldDrawerCss = `    /* LOG DI BATTAGLIA — GOTHIC ILLUMINATED CHRONICLE TOME */
    #battle-log-drawer {
      position: absolute;
      bottom: 24px;
      right: 20px;
      width: 310px;
      height: 230px;
      background: linear-gradient(180deg, rgba(14, 17, 26, 0.96) 0%, rgba(8, 10, 16, 0.98) 100%);
      border: 1.5px solid var(--border-gold);
      border-radius: 10px;
      display: flex;
      flex-direction: column;
      z-index: 200;
      box-shadow: 0 12px 35px rgba(0,0,0,0.92), 0 0 20px rgba(212, 175, 55, 0.15), inset 0 1px 0 rgba(255,255,255,0.1);
      overflow: hidden;
    }`;

const newDrawerCss = `    /* LOG DI BATTAGLIA — GOTHIC ILLUMINATED CHRONICLE TOME */
    #battle-log-drawer {
      position: absolute;
      bottom: 18px;
      right: 18px;
      width: 330px;
      height: 245px;
      background: linear-gradient(180deg, rgba(16, 20, 30, 0.97) 0%, rgba(8, 10, 16, 0.98) 100%);
      border: 1.5px solid var(--border-gold);
      border-radius: 10px;
      display: flex;
      flex-direction: column;
      z-index: 200;
      box-shadow: 0 16px 42px rgba(0,0,0,0.95), 0 0 24px rgba(212, 175, 55, 0.18), inset 0 1px 0 rgba(255,255,255,0.12);
      overflow: hidden;
      transition: height 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    #battle-log-drawer.minimized {
      height: 38px !important;
    }
    #battle-log-drawer.minimized .log-entries {
      display: none !important;
    }
    .btn-log-minimize {
      background: transparent;
      border: none;
      color: var(--gold-primary);
      cursor: pointer;
      font-size: 0.85rem;
      padding: 2px 6px;
      border-radius: 3px;
      transition: all 0.15s ease;
    }
    .btn-log-minimize:hover {
      background: rgba(255,255,255,0.1);
      color: #fff;
    }`;

if (!content.includes(oldDrawerCss)) {
  console.error("Could not find oldDrawerCss!");
  process.exit(1);
}
content = content.replace(oldDrawerCss, newDrawerCss);

// Update log header HTML to include minimize button:
content = content.replace(
  `          <div class="log-header">
            <span>📜 REGISTRO DI BATTAGLIA</span>
            <button class="btn" style="padding: 2px 6px; font-size: 0.65rem;" onclick="copyBattleLog()">📋 Copia Log</button>
          </div>`,
  `          <div class="log-header">
            <span style="display:flex; align-items:center; gap:5px; font-family:'Cinzel',serif; letter-spacing:0.5px;">📜 CRONACA DELLE IMPRESE</span>
            <div style="display:flex; align-items:center; gap:4px;">
              <button class="btn" style="padding: 2px 6px; font-size: 0.65rem;" onclick="copyBattleLog()" title="Copia registro negli appunti">📋 Copia</button>
              <button class="btn-log-minimize" onclick="toggleBattleLogMinimize()" title="Riduci/Espandi cronaca" id="btn-log-min-toggle">➖</button>
            </div>
          </div>`
);

// Add toggleBattleLogMinimize JS function:
const jsToggleFn = `    function toggleBattleLogMinimize() {
      const drawer = document.getElementById('battle-log-drawer');
      const btn = document.getElementById('btn-log-min-toggle');
      if (!drawer) return;
      drawer.classList.toggle('minimized');
      if (btn) {
        btn.textContent = drawer.classList.contains('minimized') ? '➕' : '➖';
      }
    }
`;

if (!content.includes('function toggleBattleLogMinimize')) {
  content = content.replace('function copyBattleLog() {', jsToggleFn + '    function copyBattleLog() {');
}

// =========================================================================
// 5. TURN PHASE TRACKER & ASYMMETRIC HUD POLISH
// =========================================================================
const oldTrackerCss = `    /* TRACKER DELLE FASI DEL TURNO */
    .turn-phase-tracker {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 6px 14px;
      background: linear-gradient(180deg, #10131d, #090b10);
      border-bottom: 1px solid rgba(212, 175, 55, 0.25);
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 10px rgba(0,0,0,0.5);
      flex-shrink: 0;
      user-select: none;
      flex-wrap: wrap;
    }
    .phase-step {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 4px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.08);
      font-size: 0.74rem;
      color: #718093;
      font-weight: 600;
      transition: all 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .phase-step.active {
      background: linear-gradient(135deg, rgba(212, 175, 55, 0.22), rgba(230, 126, 34, 0.18));
      border: 1px solid var(--gold-primary);
      color: #f5cd79;
      box-shadow: 0 0 14px rgba(212, 175, 55, 0.4);
      font-weight: 800;
      transform: translateY(-1px);
    }`;

const newTrackerCss = `    /* TURN NEXUS & CHRONO-ASTROLABE (ASYMMETRIC CENTER ARCH) */
    .turn-phase-tracker {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 6px 16px;
      background: linear-gradient(180deg, rgba(16, 20, 30, 0.95) 0%, rgba(9, 11, 16, 0.98) 100%);
      border-bottom: 1px solid rgba(212, 175, 55, 0.28);
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.08), 0 6px 16px rgba(0,0,0,0.6);
      flex-shrink: 0;
      user-select: none;
      flex-wrap: wrap;
      position: relative;
      z-index: 9;
    }
    .phase-step {
      display: flex;
      align-items: center;
      gap: 7px;
      padding: 5px 12px;
      border-radius: 6px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.08);
      font-size: 0.76rem;
      color: #718093;
      font-weight: 600;
      transition: all 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .phase-step.active {
      background: linear-gradient(135deg, rgba(212, 175, 55, 0.26), rgba(230, 126, 34, 0.22));
      border: 1.5px solid var(--gold-primary);
      color: #ffeaa7;
      box-shadow: 0 0 16px rgba(212, 175, 55, 0.5), inset 0 1px 0 rgba(255,255,255,0.25);
      font-weight: 800;
      transform: translateY(-2px);
    }`;

if (!content.includes(oldTrackerCss)) {
  console.error("Could not find oldTrackerCss!");
  process.exit(1);
}
content = content.replace(oldTrackerCss, newTrackerCss);

// Convert back to CRLF
content = content.replace(/\n/g, '\r\n');

// Write to index.html and crownfall.html
fs.writeFileSync(indexFile, content, 'utf8');
fs.writeFileSync(crownfallFile, content, 'utf8');

console.log("Successfully polished heterogeneous battle layout and coordinates!");
