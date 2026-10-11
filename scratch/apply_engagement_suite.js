const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// Ensure CRLF preservation
const isCRLF = html.includes('\r\n');
function norm(s) { return s.replace(/\r\n/g, '\n'); }

let content = norm(html);

// -------------------------------------------------------------
// 1. INJECT CSS BEFORE </style>
// -------------------------------------------------------------
const engagementCSS = `
    /* ==========================================================================
       CROWNFALL ENGAGEMENT & RETENTION SUITE (DARK FANTASY GOTHIC)
       ========================================================================== */

    /* Hub Card Grid in Home */
    .home-engagement-strip {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 16px;
      margin-top: 18px;
      margin-bottom: 22px;
    }

    .eng-card {
      background: linear-gradient(135deg, rgba(19, 23, 34, 0.95) 0%, rgba(10, 13, 20, 0.98) 100%);
      border: 1.5px solid var(--border-frame);
      border-radius: 12px;
      padding: 16px 18px;
      position: relative;
      overflow: hidden;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.65);
      transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      cursor: pointer;
    }
    .eng-card:hover {
      transform: translateY(-3px);
      border-color: var(--border-gold);
      box-shadow: 0 14px 40px rgba(0, 0, 0, 0.85), 0 0 20px rgba(212, 175, 55, 0.25);
    }
    .eng-card::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; height: 3px;
      background: linear-gradient(90deg, transparent, var(--gold-primary), transparent);
      opacity: 0.5;
    }

    .eng-card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 10px;
    }
    .eng-card-tag {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.72rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: var(--gold-primary);
    }
    .eng-badge {
      padding: 3px 8px;
      border-radius: 20px;
      font-size: 0.68rem;
      font-weight: 800;
      letter-spacing: 0.5px;
      text-transform: uppercase;
    }
    .eng-badge-gold {
      background: rgba(229, 185, 88, 0.15);
      border: 1px solid var(--gold-primary);
      color: var(--gold-primary);
      box-shadow: 0 0 8px rgba(229, 185, 88, 0.3);
    }
    .eng-badge-cyan {
      background: rgba(0, 229, 255, 0.15);
      border: 1px solid var(--mana-cyan);
      color: var(--mana-cyan);
    }
    .eng-badge-crimson {
      background: rgba(192, 57, 43, 0.2);
      border: 1px solid #e74c3c;
      color: #ff7675;
    }
    .eng-badge-green {
      background: rgba(39, 174, 96, 0.2);
      border: 1px solid #27ae60;
      color: #2ecc71;
    }

    .eng-card-title {
      font-size: 1.05rem;
      font-weight: 800;
      color: #fff;
      margin-bottom: 6px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .eng-card-desc {
      font-size: 0.82rem;
      color: var(--text-muted);
      line-height: 1.4;
      margin-bottom: 14px;
    }
    .eng-card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: auto;
      padding-top: 10px;
      border-top: 1px solid rgba(255, 255, 255, 0.06);
    }
    .eng-card-subval {
      font-size: 0.78rem;
      font-weight: 700;
      color: #cad1e8;
    }

    /* 7-Day Login Grid Modal */
    .daily-streak-container {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 10px;
      margin: 18px 0;
    }
    @media (max-width: 768px) {
      .daily-streak-container {
        grid-template-columns: repeat(4, 1fr);
      }
    }
    .daily-day-cell {
      background: rgba(20, 25, 38, 0.9);
      border: 1.5px solid rgba(255, 255, 255, 0.08);
      border-radius: 10px;
      padding: 14px 8px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      position: relative;
      transition: all 0.2s ease;
    }
    .daily-day-cell.current {
      border-color: var(--gold-primary);
      background: linear-gradient(180deg, rgba(229, 185, 88, 0.18) 0%, rgba(20, 25, 38, 0.95) 100%);
      box-shadow: 0 0 18px rgba(229, 185, 88, 0.4);
      animation: pulseGoldBorder 2s infinite;
    }
    .daily-day-cell.claimed {
      opacity: 0.65;
      border-color: #27ae60;
      background: rgba(39, 174, 96, 0.12);
    }
    .daily-day-cell.day-7 {
      border-color: #ffd700;
      background: linear-gradient(135deg, rgba(255, 215, 0, 0.15) 0%, rgba(20, 25, 38, 0.95) 100%);
    }
    .daily-day-num {
      font-size: 0.75rem;
      font-weight: 800;
      color: var(--text-muted);
      text-transform: uppercase;
    }
    .daily-day-icon {
      font-size: 1.8rem;
    }
    .daily-day-reward {
      font-size: 0.80rem;
      font-weight: 800;
      color: #fff;
    }

    /* Ranked & Leaderboard */
    .ranked-summary-box {
      background: linear-gradient(135deg, rgba(25, 30, 48, 0.8) 0%, rgba(12, 16, 26, 0.95) 100%);
      border: 1.5px solid var(--border-gold);
      border-radius: 12px;
      padding: 16px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;
    }
    .ranked-tier-icon {
      font-size: 2.8rem;
    }
    .ranked-tier-title {
      font-size: 1.3rem;
      font-weight: 900;
      color: var(--gold-primary);
    }
    .ranked-elo-pill {
      font-size: 0.95rem;
      font-weight: 800;
      color: #fff;
      background: rgba(0,0,0,0.5);
      padding: 4px 12px;
      border-radius: 20px;
      border: 1px solid rgba(255,255,255,0.15);
    }
    .leaderboard-table-wrap {
      max-height: 400px;
      overflow-y: auto;
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 8px;
    }
    .leaderboard-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.84rem;
    }
    .leaderboard-table th {
      position: sticky;
      top: 0;
      z-index: 2;
      text-align: left;
      padding: 10px 12px;
      background: #0b0e17;
      color: var(--text-muted);
      font-size: 0.72rem;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }
    .leaderboard-table td {
      padding: 10px 12px;
      border-bottom: 1px solid rgba(255,255,255,0.04);
    }
    .leaderboard-table tr:hover td {
      background: rgba(229, 185, 88, 0.05);
    }
    .lb-row-self td {
      background: rgba(229, 185, 88, 0.18) !important;
      color: #ffd700 !important;
      font-weight: 800;
      border-top: 1px solid var(--gold-primary);
      border-bottom: 1px solid var(--gold-primary);
    }

    /* Modal Windows Uniform Style */
    .eng-modal-window {
      width: min(92vw, 760px);
      max-height: 85vh;
      background: linear-gradient(135deg, #131722 0%, #0b0e15 100%);
      border: 2px solid var(--border-gold);
      border-radius: 14px;
      box-shadow: 0 25px 80px rgba(0,0,0,0.95), 0 0 35px rgba(212, 175, 55, 0.3);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    .eng-modal-header {
      padding: 16px 22px;
      background: rgba(10, 13, 20, 0.95);
      border-bottom: 1.5px solid rgba(212, 175, 55, 0.25);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .eng-modal-body {
      padding: 20px 24px;
      overflow-y: auto;
    }
    .starter-kit-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
      margin: 20px 0;
    }
    .starter-gift-card {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(212, 175, 55, 0.3);
      border-radius: 10px;
      padding: 18px 14px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
    }
    .starter-gift-icon {
      font-size: 2.4rem;
    }
    .starter-gift-val {
      font-size: 1.1rem;
      font-weight: 800;
      color: var(--gold-primary);
    }
    .starter-gift-desc {
      font-size: 0.78rem;
      color: var(--text-muted);
    }

    /* First Win & Post Match Badges */
    .bem-extra-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 14px;
      border-radius: 20px;
      font-size: 0.82rem;
      font-weight: 800;
      margin-top: 6px;
      animation: pulseGoldBorder 2.5s infinite;
    }
    .bem-first-win {
      background: rgba(255, 215, 0, 0.15);
      border: 1px solid #ffd700;
      color: #ffd700;
    }
    .bem-elo-change {
      background: rgba(0, 229, 255, 0.15);
      border: 1px solid var(--mana-cyan);
      color: var(--mana-cyan);
    }
    .bem-mastery-xp {
      background: rgba(155, 89, 182, 0.2);
      border: 1px solid #9b59b6;
      color: #e0b0ff;
    }
`;

content = content.replace('</style>', engagementCSS + '\n  </style>');

// -------------------------------------------------------------
// 2. INJECT ENGAGEMENT STRIP IN PANE-HOME
// -------------------------------------------------------------
const homeStripTarget = '        <!-- BANNER IMPRESE & MISSIONI ATTIVE (QUESTS WIDGET) -->';

const homeStripHTML = `        <!-- HUB EVENTI & PROGRESSIONE DEL CONDOTTIERO -->
        <div class="home-engagement-strip" id="home-engagement-strip">
          
          <!-- 1. RICOMPENSA GIORNALIERA (7-DAY STREAK) -->
          <div class="eng-card" onclick="openDailyLoginModal()">
            <div class="eng-card-header">
              <span class="eng-card-tag">🎁 LOGIN QUOTIDIANO</span>
              <span class="eng-badge eng-badge-gold" id="daily-login-badge-status">RISCATTA ORA</span>
            </div>
            <div>
              <div class="eng-card-title">
                <span>Calendario di Veridia</span>
              </div>
              <p class="eng-card-desc">Accedi ogni giorno per sbloccare Oro, Buste d'espansione e ricompense Mitiche.</p>
            </div>
            <div class="eng-card-footer">
              <span class="eng-card-subval" id="daily-streak-count-text">Giorno 1 di 7 🔥</span>
              <button class="btn btn-gold" style="padding: 4px 10px; font-size: 0.75rem;" onclick="event.stopPropagation(); openDailyLoginModal()">Apri Calendario ➔</button>
            </div>
          </div>

          <!-- 2. RANKED LADDER & CLASSIFICA -->
          <div class="eng-card" onclick="openRankedLeaderboardModal()">
            <div class="eng-card-header">
              <span class="eng-card-tag">🏆 RANKED LADDER</span>
              <span class="eng-badge eng-badge-cyan" id="home-ranked-tier-badge">🥈 ARGENTO</span>
            </div>
            <div>
              <div class="eng-card-title">
                <span id="home-ranked-tier-name">Guardiano d'Argento</span>
              </div>
              <p class="eng-card-desc">Scala le divisioni competitive ELO e conquista il rango di Corona di Veridia.</p>
            </div>
            <div class="eng-card-footer">
              <span class="eng-card-subval" id="home-ranked-elo-text">1000 ELO (Top 50)</span>
              <button class="btn" style="padding: 4px 10px; font-size: 0.75rem; border-color: var(--mana-cyan); color: var(--mana-cyan);" onclick="event.stopPropagation(); openRankedLeaderboardModal()">Classifica ➔</button>
            </div>
          </div>

          <!-- 3. PUZZLE TATTICO DEL GIORNO -->
          <div class="eng-card" onclick="openTacticalPuzzleModal()">
            <div class="eng-card-header">
              <span class="eng-card-tag">🧩 ENIGMA TATTICO</span>
              <span class="eng-badge eng-badge-green" id="puzzle-badge-status">+100 🪙 DISPONIBILE</span>
            </div>
            <div>
              <div class="eng-card-title">
                <span>La Sfida del Giorno</span>
              </div>
              <p class="eng-card-desc">Risolvi l'enigma su scacchiera in 1 singolo turno: trova il letale e vinci oro istantaneo!</p>
            </div>
            <div class="eng-card-footer">
              <span class="eng-card-subval" id="puzzle-title-preview">L'Assedio di Ferro</span>
              <button class="btn btn-crimson" style="padding: 4px 10px; font-size: 0.75rem;" onclick="event.stopPropagation(); openTacticalPuzzleModal()">Gioca Enigma ➔</button>
            </div>
          </div>

        </div>

        <!-- BANNER IMPRESE & MISSIONI ATTIVE (QUESTS WIDGET) -->`;

content = content.replace(homeStripTarget, homeStripHTML);

// -------------------------------------------------------------
// 3. INJECT DECK SHARING BUTTONS IN PANE-DECK
// -------------------------------------------------------------
const deckButtonsTarget = `<button class="btn-arena-done" onclick="finishDeckBuilding()">SALVA MAZZO</button>`;
const deckButtonsHTML = `<button class="btn" style="padding: 6px 10px; font-weight: 700; border-color: var(--border-gold); color: var(--gold-primary);" onclick="exportCurrentDeckCode()" title="Copia il codice del mazzo per condividerlo su Discord o con gli amici">📋 Condividi Mazzo</button>
            <button class="btn" style="padding: 6px 10px; font-weight: 700; border-color: var(--border-frame);" onclick="importDeckCodePrompt()" title="Incolla un codice mazzo per importarlo nel grimorio">📥 Importa Codice</button>
            <button class="btn-arena-done" onclick="finishDeckBuilding()">SALVA MAZZO</button>`;

content = content.replace(deckButtonsTarget, deckButtonsHTML);

// -------------------------------------------------------------
// 4. INJECT MODALS RIGHT BEFORE MODAL-QUESTS
// -------------------------------------------------------------
const modalsTarget = '  <!-- MODAL IMPRESE E MISSIONI (QUESTS ENGINE) -->';

const modalsHTML = `  <!-- MODAL 1: PACCHETTO DI BENVENUTO (STARTER KIT) -->
  <div id="modal-starter-kit" class="battle-modal-backdrop" onclick="if(event.target===this) closeStarterKitModal()">
    <div class="eng-modal-window">
      <div class="eng-modal-header">
        <div class="bmh-title-wrap">
          <span class="bmh-icon">👑</span>
          <div>
            <h3 class="bmh-title">BENVENUTO A VERIDIA!</h3>
            <span class="bmh-subtitle">Il Gran Consiglio ti conferisce il Dono del Primo Condottiero</span>
          </div>
        </div>
        <button class="btn-close-modal" onclick="closeStarterKitModal()">✕</button>
      </div>
      <div class="eng-modal-body" style="text-align: center;">
        <p style="font-size: 0.95rem; color: #cad1e8; line-height: 1.6; max-width: 580px; margin: 0 auto;">
          Per iniziare la tua ascesa sul campo di battaglia, la Corona ti dona un contingente iniziale completo per comporre i tuoi grimori e duellare nell'Arena!
        </p>

        <div class="starter-kit-grid">
          <div class="starter-gift-card">
            <span class="starter-gift-icon">🪙</span>
            <span class="starter-gift-val">+500 ORO</span>
            <span class="starter-gift-desc">Monete preziose per acquistare box e bustine nel Mercato.</span>
          </div>
          <div class="starter-gift-card" style="border-color: var(--gold-primary);">
            <span class="starter-gift-icon">📦</span>
            <span class="starter-gift-val">3 BOX CARTE (SET α)</span>
            <span class="starter-gift-desc">15 Carte uniche garantite aggiunte al tuo Grimorio.</span>
          </div>
          <div class="starter-gift-card">
            <span class="starter-gift-icon">🛡️</span>
            <span class="starter-gift-val">10 COMANDANTI</span>
            <span class="starter-gift-desc">Tutti i 10 Condottieri sbloccati e pronti al comando.</span>
          </div>
        </div>

        <button class="btn btn-gold" style="padding: 14px 36px; font-size: 1.05rem; font-weight: 900; margin-top: 10px;" onclick="claimStarterKit()">
          ✨ RISCATTA LO STARTER KIT GRATUITO
        </button>
      </div>
    </div>
  </div>

  <!-- MODAL 2: CALENDARIO RICOMPENSE GIORNALIERE (7-DAY STREAK) -->
  <div id="modal-daily-login" class="battle-modal-backdrop" onclick="if(event.target===this) closeDailyLoginModal()">
    <div class="eng-modal-window">
      <div class="eng-modal-header">
        <div class="bmh-title-wrap">
          <span class="bmh-icon">🎁</span>
          <div>
            <h3 class="bmh-title">CALENDARIO RICOMPENSE GIORNALIERE</h3>
            <span class="bmh-subtitle">Accedi ogni giorno per alimentare la tua streak e sbloccare tesori di Veridia</span>
          </div>
        </div>
        <button class="btn-close-modal" onclick="closeDailyLoginModal()">✕</button>
      </div>
      <div class="eng-modal-body">
        <div class="daily-streak-container" id="daily-streak-container"></div>
        <div style="text-align: center; margin-top: 20px;">
          <button id="btn-claim-daily-login" class="btn btn-gold" style="padding: 12px 28px; font-weight: 800; font-size: 0.95rem;" onclick="claimDailyLoginReward()">
            🎁 RISCATTA RICOMPENSA DI OGGI
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- MODAL 3: RANKED LADDER & LEADERBOARD TOP 50 -->
  <div id="modal-ranked-leaderboard" class="battle-modal-backdrop" onclick="if(event.target===this) closeRankedLeaderboardModal()">
    <div class="eng-modal-window">
      <div class="eng-modal-header">
        <div class="bmh-title-wrap">
          <span class="bmh-icon">🏆</span>
          <div>
            <h3 class="bmh-title">CLASSIFICA CONDOTTIERI & LEGHE</h3>
            <span class="bmh-subtitle">Stagione I — La Guerra dei Frammenti (Top 50 del Reame)</span>
          </div>
        </div>
        <button class="btn-close-modal" onclick="closeRankedLeaderboardModal()">✕</button>
      </div>
      <div class="eng-modal-body">
        <div class="ranked-summary-box" id="modal-ranked-summary-box">
          <div style="display:flex; align-items:center; gap: 16px;">
            <span class="ranked-tier-icon" id="modal-user-rank-icon">🥈</span>
            <div>
              <div class="ranked-tier-title" id="modal-user-rank-title">Guardiano d'Argento</div>
              <div style="font-size: 0.8rem; color: var(--text-muted);" id="modal-user-rank-sub">Divisione II • Stagione Attiva</div>
            </div>
          </div>
          <div class="ranked-elo-pill" id="modal-user-elo-text">1000 ELO</div>
        </div>

        <div class="leaderboard-table-wrap">
          <table class="leaderboard-table">
            <thead>
              <tr>
                <th style="width: 50px;">Rango</th>
                <th>Condottiero</th>
                <th>Comandante</th>
                <th>Lega</th>
                <th style="text-align: right;">ELO</th>
              </tr>
            </thead>
            <tbody id="leaderboard-table-body"></tbody>
          </table>
        </div>
      </div>
    </div>
  </div>

  <!-- MODAL 4: PUZZLE TATTICO DEL GIORNO -->
  <div id="modal-tactical-puzzle" class="battle-modal-backdrop" onclick="if(event.target===this) closeTacticalPuzzleModal()">
    <div class="eng-modal-window">
      <div class="eng-modal-header">
        <div class="bmh-title-wrap">
          <span class="bmh-icon">🧩</span>
          <div>
            <h3 class="bmh-title">ENIGMA TATTICO DEL GIORNO</h3>
            <span class="bmh-subtitle">Trova la sequenza vincente in 1 turno per vincere +100 🪙 Oro istantaneo</span>
          </div>
        </div>
        <button class="btn-close-modal" onclick="closeTacticalPuzzleModal()">✕</button>
      </div>
      <div class="eng-modal-body">
        <div id="puzzle-modal-content"></div>
      </div>
    </div>
  </div>

  <!-- MODAL 5: IMPORTA / ESPORTA CODICE MAZZO -->
  <div id="modal-deck-code" class="battle-modal-backdrop" onclick="if(event.target===this) closeDeckCodeModal()">
    <div class="eng-modal-window" style="max-width: 540px;">
      <div class="eng-modal-header">
        <div class="bmh-title-wrap">
          <span class="bmh-icon">📜</span>
          <div>
            <h3 class="bmh-title">IMPORTA CODICE MAZZO</h3>
            <span class="bmh-subtitle">Incolla un codice grimorio generato da Crownfall</span>
          </div>
        </div>
        <button class="btn-close-modal" onclick="closeDeckCodeModal()">✕</button>
      </div>
      <div class="eng-modal-body">
        <textarea id="deck-code-input" style="width: 100%; height: 110px; background: rgba(0,0,0,0.5); border: 1px solid var(--border-frame); border-radius: 8px; color: #fff; padding: 10px; font-family: monospace; font-size: 0.8rem; resize: none;" placeholder="Incolla qui il codice CF1:..."></textarea>
        <div style="display:flex; justify-content: flex-end; gap: 8px; margin-top: 14px;">
          <button class="btn" onclick="closeDeckCodeModal()">Annulla</button>
          <button class="btn btn-gold" onclick="confirmImportDeckCode()">Conferma &amp; Importa</button>
        </div>
      </div>
    </div>
  </div>

  <!-- MODAL IMPRESE E MISSIONI (QUESTS ENGINE) -->`;

content = content.replace(modalsTarget, modalsHTML);

// -------------------------------------------------------------
// 5. INJECT JAVASCRIPT LOGIC
// -------------------------------------------------------------
const jsTarget = '    function finalizeMatchRecord(isWinner, endReason = \'\') {';

const engagementJS = `
    // =========================================================================
    // CROWNFALL ENGAGEMENT & RETENTION SUITE LOGIC
    // =========================================================================

    // 1. STARTER KIT
    function checkAndShowStarterKit() {
      if (!userState) return;
      if (!userState.starterPackClaimed) {
        setTimeout(() => {
          const m = document.getElementById('modal-starter-kit');
          if (m) m.style.display = 'flex';
        }, 600);
      }
    }

    function closeStarterKitModal() {
      const m = document.getElementById('modal-starter-kit');
      if (m) m.style.display = 'none';
    }

    function claimStarterKit() {
      userState.starterPackClaimed = true;
      userState.gold = (userState.gold || 0) + 500;

      // 3 Buste gratuite Set Alpha
      for (let p = 0; p < 3; p++) {
        grantFreePackReward('alpha');
      }

      updateNavGold();
      saveCloudState();
      closeStarterKitModal();
      playSfx('victory');
      showToast("🎁 Starter Kit riscattato! +500 🪙 e 3 Box aperte!");

      // Controlla subito se c'è anche il daily login
      setTimeout(checkAndShowDailyLogin, 800);
    }

    // Helper per assegnare carte da una busta gratuita
    function grantFreePackReward(setChoice = 'alpha') {
      const setUnits = Object.keys(CARDS_DB).filter(k => CARDS_DB[k].type === 'unit');
      const allAltars = Object.keys(CARDS_DB).filter(k => CARDS_DB[k].type === 'altar');
      const setSpells = Object.keys(CARDS_DB).filter(k => CARDS_DB[k].type === 'spell' || CARDS_DB[k].type === 'reaction');

      const u1 = setUnits[Math.floor(Math.random() * setUnits.length)];
      const u2 = setUnits[Math.floor(Math.random() * setUnits.length)];
      const alt = allAltars[Math.floor(Math.random() * allAltars.length)];
      const sp1 = setSpells[Math.floor(Math.random() * setSpells.length)];
      const sp2 = setSpells[Math.floor(Math.random() * setSpells.length)];

      [u1, u2, alt, sp1, sp2].forEach(id => {
        if (id) userState.collection[id] = (userState.collection[id] || 0) + 1;
      });
    }

    // 2. DAILY LOGIN CALENDAR (7 GIORNI)
    const DAILY_LOGIN_REWARDS = [
      { day: 1, type: 'gold', val: 100, icon: '🪙', label: '+100 Oro' },
      { day: 2, type: 'pack', val: 'alpha', icon: '📦', label: '1 Box Set α' },
      { day: 3, type: 'gold', val: 200, icon: '🪙', label: '+200 Oro' },
      { day: 4, type: 'pack', val: 'beta', icon: '📦', label: '1 Box Set β' },
      { day: 5, type: 'gold', val: 300, icon: '🪙', label: '+300 Oro' },
      { day: 6, type: 'pack', val: 'alpha', icon: '📦', label: '1 Box Set α' },
      { day: 7, type: 'mythic_gold', val: 500, icon: '👑', label: 'Mitica + 500 🪙' }
    ];

    function checkAndShowDailyLogin() {
      if (!userState) return;
      const todayStr = new Date().toISOString().split('T')[0];
      userState.dailyLogin = userState.dailyLogin || { streak: 1, lastClaimDate: null };

      if (userState.dailyLogin.lastClaimDate !== todayStr) {
        setTimeout(openDailyLoginModal, 400);
      }
    }

    function openDailyLoginModal() {
      const todayStr = new Date().toISOString().split('T')[0];
      userState.dailyLogin = userState.dailyLogin || { streak: 1, lastClaimDate: null };

      const container = document.getElementById('daily-streak-container');
      if (!container) return;

      const isClaimedToday = (userState.dailyLogin.lastClaimDate === todayStr);
      let streak = userState.dailyLogin.streak || 1;
      if (streak > 7) streak = 1;

      container.innerHTML = '';
      DAILY_LOGIN_REWARDS.forEach(r => {
        const cell = document.createElement('div');
        cell.className = 'daily-day-cell';
        if (r.day === 7) cell.classList.add('day-7');

        if (r.day < streak || (r.day === streak && isClaimedToday)) {
          cell.classList.add('claimed');
        } else if (r.day === streak && !isClaimedToday) {
          cell.classList.add('current');
        }

        cell.innerHTML = \`
          <span class="daily-day-num">Giorno \${r.day}</span>
          <span class="daily-day-icon">\${r.icon}</span>
          <span class="daily-day-reward">\${r.label}</span>
          \${(r.day < streak || (r.day === streak && isClaimedToday)) ? '<span style="color:#2ecc71; font-size:0.75rem; font-weight:800;">✓ Riscattato</span>' : ''}
          \${(r.day === streak && !isClaimedToday) ? '<span style="color:var(--gold-primary); font-size:0.75rem; font-weight:800;">★ Oggi!</span>' : ''}
        \`;
        container.appendChild(cell);
      });

      const btn = document.getElementById('btn-claim-daily-login');
      if (btn) {
        if (isClaimedToday) {
          btn.disabled = true;
          btn.textContent = "✓ GIÀ RISCATTATO PER OGGI";
          btn.style.opacity = '0.5';
          btn.style.cursor = 'default';
        } else {
          btn.disabled = false;
          btn.textContent = \`🎁 RISCATTA GIORNO \${streak} ORA!\`;
          btn.style.opacity = '1';
          btn.style.cursor = 'pointer';
        }
      }

      const m = document.getElementById('modal-daily-login');
      if (m) m.style.display = 'flex';
      updateEngagementWidgets();
    }

    function closeDailyLoginModal() {
      const m = document.getElementById('modal-daily-login');
      if (m) m.style.display = 'none';
    }

    function claimDailyLoginReward() {
      const todayStr = new Date().toISOString().split('T')[0];
      userState.dailyLogin = userState.dailyLogin || { streak: 1, lastClaimDate: null };

      if (userState.dailyLogin.lastClaimDate === todayStr) {
        return showToast("Hai già riscosso la ricompensa di oggi!");
      }

      let streak = userState.dailyLogin.streak || 1;
      if (streak > 7) streak = 1;

      const reward = DAILY_LOGIN_REWARDS[streak - 1];
      if (reward.type === 'gold') {
        userState.gold = (userState.gold || 0) + reward.val;
      } else if (reward.type === 'pack') {
        grantFreePackReward(reward.val);
        showToast("📦 Busta d'espansione aggiunta al Grimorio!");
      } else if (reward.type === 'mythic_gold') {
        userState.gold = (userState.gold || 0) + reward.val;
        grantFreePackReward('beta');
        showToast("👑 Busta Mitica d'Élite aggiunta!");
      }

      userState.dailyLogin.lastClaimDate = todayStr;
      userState.dailyLogin.streak = (streak % 7) + 1;

      playSfx('gold');
      updateNavGold();
      saveCloudState();
      openDailyLoginModal();
      showToast(\`✨ Ricompensa Giorno \${streak} riscattata con successo!\`);
    }

    // 3. RANKED LADDER & LEADERBOARD TOP 50
    function getRankTier(elo = 1000) {
      if (elo >= 1800) return { title: "Corona di Veridia", tier: "corona", icon: "👑", badgeClass: "eng-badge-gold" };
      if (elo >= 1500) return { title: "Signore di Platino", tier: "platino", icon: "💎", badgeClass: "eng-badge-cyan" };
      if (elo >= 1250) return { title: "Campione d'Oro", tier: "oro", icon: "🥇", badgeClass: "eng-badge-gold" };
      if (elo >= 1000) return { title: "Guardiano d'Argento", tier: "argento", icon: "🥈", badgeClass: "eng-badge-cyan" };
      return { title: "Recluta di Ferro", tier: "bronzo", icon: "🥉", badgeClass: "eng-badge-crimson" };
    }

    const SEED_LEADERBOARD = [
      { rank: 1, name: "Alden_IlPuro", cmd: "Valeria", elo: 1980, wr: "72%" },
      { rank: 2, name: "Vespera_Nightfall", cmd: "Vespera", elo: 1940, wr: "69%" },
      { rank: 3, name: "Forgia_Ignis", cmd: "Ignis", elo: 1890, wr: "68%" },
      { rank: 4, name: "OmbraDiMalakor", cmd: "Malakor", elo: 1845, wr: "66%" },
      { rank: 5, name: "GiustiziaDiKael", cmd: "Justiciar Kael", elo: 1810, wr: "64%" },
      { rank: 6, name: "BastioneDiGarek", cmd: "Garek", elo: 1760, wr: "62%" },
      { rank: 7, name: "SilenzioEterno", cmd: "Aurelius", elo: 1720, wr: "61%" },
      { rank: 8, name: "MareaAbissale", cmd: "Kaelen", elo: 1680, wr: "59%" },
      { rank: 9, name: "TumuliViventi", cmd: "Morbida", elo: 1640, wr: "58%" },
      { rank: 10, name: "GolemMagma", cmd: "Vulkan", elo: 1590, wr: "57%" },
      { rank: 11, name: "SpadaDelSole", cmd: "Valeria", elo: 1480, wr: "56%" },
      { rank: 12, name: "SignoreDeiDadi", cmd: "Malakor", elo: 1420, wr: "55%" },
      { rank: 13, name: "SentinellaGrigia", cmd: "Garek", elo: 1360, wr: "54%" },
      { rank: 14, name: "AlchimistaOscuro", cmd: "Morbida", elo: 1310, wr: "53%" },
      { rank: 15, name: "LamaDiCristallo", cmd: "Vespera", elo: 1240, wr: "52%" },
      { rank: 16, name: "CacciatoreDOmbre", cmd: "Kaelen", elo: 1180, wr: "51%" },
      { rank: 17, name: "GuardiaReale", cmd: "Aurelius", elo: 1120, wr: "50%" },
      { rank: 18, name: "PellegrinoDiVeridia", cmd: "Justiciar Kael", elo: 1060, wr: "49%" }
    ];

    function openRankedLeaderboardModal() {
      const myElo = userState.elo || 1000;
      const myTier = getRankTier(myElo);

      const iconEl = document.getElementById('modal-user-rank-icon');
      const titleEl = document.getElementById('modal-user-rank-title');
      const subEl = document.getElementById('modal-user-rank-sub');
      const eloEl = document.getElementById('modal-user-elo-text');

      if (iconEl) iconEl.textContent = myTier.icon;
      if (titleEl) titleEl.textContent = myTier.title;
      if (subEl) subEl.textContent = \`Lega Competitiva • \${myTier.title.toUpperCase()}\`;
      if (eloEl) eloEl.textContent = \`\${myElo} ELO\`;

      const tbody = document.getElementById('leaderboard-table-body');
      if (tbody) {
        tbody.innerHTML = '';

        // Combina seed con l'utente attuale posizionato in classifica
        const myName = (currentUser && currentUser.email) ? currentUser.email.split('@')[0] : "Tu (Condottiero)";
        const myCmd = userState.activeDeckName ? (userState.decks[userState.activeDeckName]?.commanderId || 'Valeria') : 'Valeria';
        const myWr = userState.matchesPlayed > 0 ? ((userState.matchesWon / userState.matchesPlayed) * 100).toFixed(0) + '%' : '50%';

        const list = SEED_LEADERBOARD.map(p => ({ ...p }));
        list.push({ isSelf: true, name: myName, cmd: myCmd, elo: myElo, wr: myWr });
        list.sort((a, b) => b.elo - a.elo);

        list.forEach((item, idx) => {
          const rankNum = idx + 1;
          const tier = getRankTier(item.elo);
          const tr = document.createElement('tr');
          if (item.isSelf) tr.className = 'lb-row-self';

          tr.innerHTML = \`
            <td style="font-weight: 800;">\${rankNum <= 3 ? (rankNum === 1 ? '🥇 1' : rankNum === 2 ? '🥈 2' : '🥉 3') : '#' + rankNum}</td>
            <td><strong>\${item.name}</strong> \${item.isSelf ? '👑 (TU)' : ''}</td>
            <td>\${item.cmd}</td>
            <td><span class="eng-badge \${tier.badgeClass}">\${tier.icon} \${tier.title}</span></td>
            <td style="text-align: right; font-weight: 800;">\${item.elo}</td>
          \`;
          tbody.appendChild(tr);
        });
      }

      const m = document.getElementById('modal-ranked-leaderboard');
      if (m) m.style.display = 'flex';
    }

    function closeRankedLeaderboardModal() {
      const m = document.getElementById('modal-ranked-leaderboard');
      if (m) m.style.display = 'none';
    }

    // 4. DAILY TACTICAL PUZZLE ENGINE
    const TACTICAL_PUZZLES = [
      {
        id: 'puzzle_valeria_flank',
        title: "L'Imboscata del Bastione",
        commander: 'valeria',
        enemyCommander: 'malakor',
        enemyHp: 6,
        mana: 4,
        blood: 6,
        actions: 2,
        desc: "Il Comandante nemico Malakor ha 6 PV. Sfrutta il posizionamento e l'accerchiamento per trovare il letale in 1 turno!",
        solutionTip: "Schiera l'alleato per attivare Flanking (+2 danni da accerchiamento), colpisci con la truppa adiacente e rifinisci con il sortilegio!",
        hand: ['Fendente d\\'Urto', 'Picchiere di Guardia'],
        pieces: [
          { cell: 27, data: { owner: 'p1', type: 'commander', name: 'Valeria', hp: 20, att: 3, move: 'orth', range: 1, glyph: '🛡️', rarity: 'legendary' } },
          { cell: 29, data: { owner: 'p2', type: 'commander', name: 'Malakor', hp: 6, att: 3, move: 'omni', range: 1, glyph: '💀', rarity: 'legendary' } },
          { cell: 37, data: { owner: 'p1', type: 'unit', name: 'Guerriero del Bastione', hp: 4, att: 2, move: 'orth', range: 1, glyph: '⚔️', rarity: 'common', exhausted: false } }
        ]
      },
      {
        id: 'puzzle_vespera_tide',
        title: "Ritorno di Marea",
        commander: 'vespera',
        enemyCommander: 'garek',
        enemyHp: 4,
        mana: 2,
        blood: 6,
        actions: 2,
        desc: "Garek ha 4 PV ed è protetto dal bastione. Attiva il Rito di Vespera per respingerlo di 1 casella sulla casella adiacente al tuo Golem pronto all'attacco!",
        solutionTip: "Scatena Ritorno di Marea (2 danni + 1 respinta) verso il Golem alleato per il colpo di grazia!",
        hand: ['Dardo d\\'Acqua'],
        pieces: [
          { cell: 27, data: { owner: 'p1', type: 'commander', name: 'Vespera', hp: 18, att: 3, move: 'diag', range: 1, glyph: '🌌', rarity: 'legendary' } },
          { cell: 28, data: { owner: 'p2', type: 'commander', name: 'Garek', hp: 4, att: 3, move: 'knight', range: 1, glyph: '♞', rarity: 'legendary' } },
          { cell: 29, data: { owner: 'p1', type: 'unit', name: 'Golem di Forgia', hp: 6, att: 3, move: 'orth', range: 1, glyph: '🗿', rarity: 'rare', exhausted: false } }
        ]
      }
    ];

    function openTacticalPuzzleModal() {
      const todayStr = new Date().toISOString().split('T')[0];
      userState.tacticalPuzzles = userState.tacticalPuzzles || { lastSolvedDate: null };
      const isSolvedToday = (userState.tacticalPuzzles.lastSolvedDate === todayStr);

      const pIdx = (new Date().getDay()) % TACTICAL_PUZZLES.length;
      const pz = TACTICAL_PUZZLES[pIdx];

      const contentEl = document.getElementById('puzzle-modal-content');
      if (contentEl) {
        contentEl.innerHTML = \`
          <div style="background: rgba(20, 25, 38, 0.8); border: 1.5px solid var(--border-gold); border-radius: 12px; padding: 20px; text-align: center;">
            <div style="font-size: 2.2rem; margin-bottom: 8px;">🧩</div>
            <h3 style="color: var(--gold-primary); font-size: 1.25rem; font-weight: 800; margin-bottom: 6px;">\${pz.title}</h3>
            <p style="color: #cad1e8; font-size: 0.90rem; line-height: 1.5; max-width: 500px; margin: 0 auto 16px;">\${pz.desc}</p>
            <div style="display:flex; justify-content:center; gap: 12px; margin-bottom: 20px;">
              <span class="eng-badge eng-badge-gold">👑 Obiettivo: Elimina il Comandante nemico</span>
              <span class="eng-badge eng-badge-cyan">💧 Mana: \${pz.mana}</span>
              <span class="eng-badge eng-badge-crimson">🩸 Sangue: \${pz.blood}</span>
            </div>
            \${isSolvedToday ? \`
              <div style="padding: 12px; background: rgba(39, 174, 96, 0.15); border: 1px solid #27ae60; border-radius: 8px; color: #2ecc71; font-weight: 800; font-size: 0.95rem;">
                ✓ Enigma Risolto per Oggi! (+100 🪙 Riscattate). Torna domani per una nuova sfida.
              </div>
            \` : \`
              <button class="btn btn-gold" style="padding: 12px 32px; font-weight: 900; font-size: 1rem;" onclick="startDailyTacticalPuzzle(\${pIdx})">
                ⚔️ AVVIA ENIGMA SULLA SCACCHIERA (+100 🪙)
              </button>
            \`}
          </div>
        \`;
      }

      const m = document.getElementById('modal-tactical-puzzle');
      if (m) m.style.display = 'flex';
    }

    function closeTacticalPuzzleModal() {
      const m = document.getElementById('modal-tactical-puzzle');
      if (m) m.style.display = 'none';
    }

    function startDailyTacticalPuzzle(pIdx = 0) {
      closeTacticalPuzzleModal();
      const pz = TACTICAL_PUZZLES[pIdx];

      showPaneDirect('battle');
      setupBattleArena('dusk');

      const p1Cmd = COMMANDERS[pz.commander] || COMMANDERS['valeria'];
      const p2Cmd = COMMANDERS[pz.enemyCommander] || COMMANDERS['malakor'];

      battleState = {
        phase: 'active',
        isGameOver: false,
        isPuzzle: true,
        puzzleId: pz.id,
        firstPlayer: 'p1',
        turn: 'p1',
        round: 1,
        turnPhase: 2,
        grid: new Array(64).fill(null),
        isP2P: false,
        matchTracker: { isFinalized: false, myTurnCount: 1, actionsPerTurn: [], currentTurnActions: 0, cardsPlayed: [], cardsSummary: {} },
        p1: {
          hp: 20,
          mana: pz.mana,
          maxMana: pz.mana,
          blood: pz.blood,
          maxBlood: 10,
          hand: [...pz.hand],
          deck: [],
          cemetery: [],
          commander: p1Cmd,
          actions: pz.actions,
          riteUsedThisTurn: false
        },
        p2: {
          hp: pz.enemyHp,
          mana: 0,
          maxMana: 0,
          blood: 0,
          maxBlood: 10,
          hand: [],
          deck: [],
          cemetery: [],
          commander: p2Cmd,
          actions: 0
        }
      };

      // Posiziona le pedine dell'enigma
      pz.pieces.forEach(p => {
        battleState.grid[p.cell] = { ...p.data };
      });

      renderPieces();
      renderHand();
      updateHUD();
      updatePhaseUI();

      addLog(\`🧩 [ENIGMA TATTICO] \${pz.title} avviato! Trova il letale in 1 turno.\`, 'sys');
      showToast(\`🧩 \${pz.title} — Trova il letale in 1 turno!\`);
    }

    function handlePuzzleSolved() {
      battleState.isGameOver = true;
      const todayStr = new Date().toISOString().split('T')[0];
      userState.tacticalPuzzles = userState.tacticalPuzzles || { lastSolvedDate: null };
      userState.tacticalPuzzles.lastSolvedDate = todayStr;
      userState.gold = (userState.gold || 0) + 100;

      updateNavGold();
      saveCloudState();
      playSfx('victory');

      const overlay = document.getElementById('battle-end-overlay');
      if (overlay) {
        const titleEl = document.getElementById('bem-title');
        const descEl = document.getElementById('bem-desc');
        const rewardEl = document.getElementById('bem-reward');
        if (titleEl) titleEl.textContent = "ENIGMA TATTICO RISOLTO!";
        if (descEl) descEl.textContent = "Brillante mossa strategica! Hai trovato la sequenza letale e annientato il nemico.";
        if (rewardEl) rewardEl.innerHTML = "🏆 +100 🪙 Monete d'Oro Guadagnate!";
        overlay.classList.add('active');
      }
    }

    function handlePuzzleFailed() {
      alert("💀 Enigma non risolto! Il Comandante nemico è sopravvissuto al turno. Riprova la sequenza tattica.");
      showPaneDirect('home');
      setTimeout(openTacticalPuzzleModal, 300);
    }

    // 5. DECK SHARING & IMPORT
    function exportCurrentDeckCode() {
      const deckName = userState.activeDeckName || 'Mazzo Base';
      const deck = userState.decks[deckName];
      if (!deck) return showToast("Nessun mazzo attivo da esportare.");

      const cmd = deck.commanderId || 'valeria';
      const cards = deck.cards || [];
      const code = \`CF1:\${cmd}:\${cards.join(',')}\`;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(() => {
          showToast("📋 Codice mazzo copiato negli appunti! Condividilo con gli amici.");
        }).catch(() => {
          prompt("Copia il codice del tuo mazzo:", code);
        });
      } else {
        prompt("Copia il codice del tuo mazzo:", code);
      }
    }

    function importDeckCodePrompt() {
      const m = document.getElementById('modal-deck-code');
      if (m) m.style.display = 'flex';
    }

    function closeDeckCodeModal() {
      const m = document.getElementById('modal-deck-code');
      if (m) m.style.display = 'none';
    }

    function confirmImportDeckCode() {
      const input = document.getElementById('deck-code-input');
      const val = input ? input.value.trim() : '';
      if (!val || !val.startsWith('CF1:')) {
        return showToast("Codice mazzo non valido! Deve iniziare con CF1:...");
      }

      const parts = val.split(':');
      if (parts.length < 3) return showToast("Formato codice mazzo non valido.");

      const cmdId = parts[1].toLowerCase().trim();
      const rawCards = parts[2].split(',').map(s => s.trim()).filter(Boolean);

      const validCards = rawCards.filter(name => CARDS_DB[name]);
      if (validCards.length === 0) return showToast("Nessuna carta valida trovata nel codice.");

      const newDeckName = "Grimorio Importato " + (Object.keys(userState.decks).length + 1);
      userState.decks[newDeckName] = {
        commanderId: COMMANDERS[cmdId] ? cmdId : 'valeria',
        cards: validCards
      };
      userState.activeDeckName = newDeckName;

      saveCloudState();
      closeDeckCodeModal();
      renderDeckBuilder();
      showToast(\`✅ Grimorio "\${newDeckName}" importato con successo (\${validCards.length} carte)!\`);
    }

    // Aggiorna tutti i widget di engagement nella Home
    function updateEngagementWidgets() {
      if (!userState) return;
      const todayStr = new Date().toISOString().split('T')[0];

      // Daily streak
      userState.dailyLogin = userState.dailyLogin || { streak: 1, lastClaimDate: null };
      const isClaimedToday = (userState.dailyLogin.lastClaimDate === todayStr);
      const streakBadge = document.getElementById('daily-login-badge-status');
      const streakText = document.getElementById('daily-streak-count-text');

      if (streakBadge) {
        if (isClaimedToday) {
          streakBadge.textContent = "✓ RISCATTATO";
          streakBadge.className = "eng-badge eng-badge-green";
        } else {
          streakBadge.textContent = "RISCATTA ORA";
          streakBadge.className = "eng-badge eng-badge-gold";
        }
      }
      if (streakText) {
        streakText.textContent = \`Giorno \${userState.dailyLogin.streak || 1} di 7 🔥\`;
      }

      // Ranked tier
      const myElo = userState.elo || 1000;
      const myTier = getRankTier(myElo);
      const rankedBadge = document.getElementById('home-ranked-tier-badge');
      const rankedName = document.getElementById('home-ranked-tier-name');
      const rankedElo = document.getElementById('home-ranked-elo-text');

      if (rankedBadge) {
        rankedBadge.textContent = \`\${myTier.icon} \${myTier.tier.toUpperCase()}\`;
        rankedBadge.className = \`eng-badge \${myTier.badgeClass}\`;
      }
      if (rankedName) rankedName.textContent = myTier.title;
      if (rankedElo) rankedElo.textContent = \`\${myElo} ELO (Top 50)\`;

      // Tactical puzzle
      userState.tacticalPuzzles = userState.tacticalPuzzles || { lastSolvedDate: null };
      const isPuzzleSolved = (userState.tacticalPuzzles.lastSolvedDate === todayStr);
      const puzzleBadge = document.getElementById('puzzle-badge-status');
      const puzzlePreview = document.getElementById('puzzle-title-preview');
      const pIdx = (new Date().getDay()) % TACTICAL_PUZZLES.length;

      if (puzzleBadge) {
        if (isPuzzleSolved) {
          puzzleBadge.textContent = "✓ COMPLETATO";
          puzzleBadge.className = "eng-badge eng-badge-green";
        } else {
          puzzleBadge.textContent = "+100 🪙 ORA";
          puzzleBadge.className = "eng-badge eng-badge-gold";
        }
      }
      if (puzzlePreview) {
        puzzlePreview.textContent = TACTICAL_PUZZLES[pIdx].title;
      }
    }
`;

content = content.replace(jsTarget, engagementJS + '\n    ' + jsTarget);

// -------------------------------------------------------------
// 6. UPDATE FINALIZE MATCH RECORD WITH ELO, FIRST WIN, MASTERY
// -------------------------------------------------------------
const fmrMatchRecordTarget = '      userState.matchesPlayed = (userState.matchesPlayed || 0) + 1;';

const fmrHookLogic = `      // --- CROWNFALL ENGAGEMENT SUITE INTEGRATION ---
      const todayDateStr = new Date().toISOString().split('T')[0];

      // 1. First Win of the Day
      let firstWinBonus = 0;
      if (isWinner && userState.lastFirstWinDate !== todayDateStr) {
        userState.lastFirstWinDate = todayDateStr;
        firstWinBonus = 200;
        userState.gold = (userState.gold || 0) + 200;
      }

      // 2. Ranked ELO Calculation
      userState.elo = userState.elo || 1000;
      const eloDelta = isWinner ? (battleState.isP2P ? 30 : 25) : -15;
      userState.elo = Math.max(800, userState.elo + eloDelta);

      // 3. Commander Mastery XP
      const usedCmdId = pData?.commander?.id || 'valeria';
      userState.commanderMastery = userState.commanderMastery || {};
      if (!userState.commanderMastery[usedCmdId]) {
        userState.commanderMastery[usedCmdId] = { xp: 0, level: 1 };
      }
      const masteryGain = isWinner ? 100 : 50;
      userState.commanderMastery[usedCmdId].xp += masteryGain;
      const curXp = userState.commanderMastery[usedCmdId].xp;
      const newLevel = curXp >= 2000 ? 5 : (curXp >= 1000 ? 4 : (curXp >= 500 ? 3 : (curXp >= 200 ? 2 : 1)));
      const leveledUp = newLevel > userState.commanderMastery[usedCmdId].level;
      userState.commanderMastery[usedCmdId].level = newLevel;

      // Aggiorna l'overlay di fine match (#battle-end-overlay) con i badge celebrazione
      const bemReward = document.getElementById('bem-reward');
      if (bemReward) {
        let badgesHtml = \`\${isWinner ? '+100 🪙 Vittoria' : 'Sconfitta Onorevole'}\`;
        if (firstWinBonus > 0) {
          badgesHtml += \`<br><span class="bem-extra-badge bem-first-win">🌟 PRIMA VITTORIA DEL GIORNO (+200 🪙 BONUS)</span>\`;
        }
        badgesHtml += \`<br><span class="bem-extra-badge bem-elo-change">\${eloDelta >= 0 ? '+' : ''}\${eloDelta} ELO (Attuale: \${userState.elo})</span>\`;
        badgesHtml += \`<br><span class="bem-extra-badge bem-mastery-xp">⭐ Maestria \${usedCmdId.toUpperCase()}: +\${masteryGain} XP (Liv. \${newLevel})</span>\`;
        bemReward.innerHTML = badgesHtml;
      }

      userState.matchesPlayed = (userState.matchesPlayed || 0) + 1;`;

content = content.replace(fmrMatchRecordTarget, fmrHookLogic);

// -------------------------------------------------------------
// 7. HOOK CHECKWIN PUZZLE OVERRIDES
// -------------------------------------------------------------
const checkWinTarget = '      if (!p2Alive) {\n        battleState.isGameOver = true;';

const checkWinPuzzleLogic = `      if (!p2Alive) {
        if (battleState && battleState.isPuzzle) {
          handlePuzzleSolved();
          return;
        }
        battleState.isGameOver = true;`;

content = content.replace(checkWinTarget, checkWinPuzzleLogic);

const checkWinP1DeadTarget = '      } else if (!p1Alive) {\n        battleState.isGameOver = true;';
const checkWinP1DeadLogic = `      } else if (!p1Alive) {
        if (battleState && battleState.isPuzzle) {
          handlePuzzleFailed();
          return;
        }
        battleState.isGameOver = true;`;

content = content.replace(checkWinP1DeadTarget, checkWinP1DeadLogic);

// -------------------------------------------------------------
// 8. HOOK SHOWPANEDIRECT('HOME') TO REFRESH WIDGETS AND CHECK POPUPS
// -------------------------------------------------------------
const showPaneHomeTarget = "      if (id === 'home') updateHomeStatsUI();";
const showPaneHomeLogic = `      if (id === 'home') {
        updateHomeStatsUI();
        updateEngagementWidgets();
        checkAndShowStarterKit();
      }`;

content = content.replace(showPaneHomeTarget, showPaneHomeLogic);

// -------------------------------------------------------------
// RESTORE CRLF IF NEEDED AND WRITE OUT
// -------------------------------------------------------------
if (isCRLF) {
  content = content.replace(/\n/g, '\r\n');
}

fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');

console.log("Successfully applied the entire Crownfall Engagement Suite to index.html and crownfall.html!");
