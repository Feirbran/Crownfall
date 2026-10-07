const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');
const isCRLF = html.includes('\r\n');
html = html.replace(/\r\n/g, '\n');

console.log('Original index.html length:', html.length, 'isCRLF:', isCRLF);

// 1. ADD CSS
const cssToAdd = `
    /* === MATCH HISTORY & USER STATS STYLES === */
    .home-stats-banner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      background: linear-gradient(135deg, rgba(20, 22, 32, 0.95), rgba(10, 11, 16, 0.98));
      border: 1px solid rgba(229, 185, 88, 0.35);
      border-radius: 8px;
      padding: 12px 18px;
      margin-top: 14px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
    }
    .hsb-stats-row {
      display: flex;
      flex-wrap: wrap;
      gap: 20px;
      align-items: center;
    }
    .hsb-item {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .hsb-icon {
      font-size: 1.5rem;
    }
    .hsb-info {
      display: flex;
      flex-direction: column;
    }
    .hsb-val {
      font-family: 'Cinzel', serif;
      font-size: 1.25rem;
      font-weight: 800;
      color: var(--text-main);
      line-height: 1.1;
    }
    .hsb-val.gold { color: var(--gold-primary); text-shadow: 0 0 8px rgba(229,185,88,0.4); }
    .hsb-val.won { color: #2ecc71; text-shadow: 0 0 8px rgba(46,204,113,0.3); }
    .hsb-val.lost { color: #ff7675; text-shadow: 0 0 8px rgba(255,118,117,0.3); }
    .hsb-val.cyan { color: var(--mana-cyan); }
    .hsb-lbl {
      font-size: 0.68rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .hsb-btn {
      padding: 8px 16px;
      font-size: 0.8rem;
      font-weight: 800;
      white-space: nowrap;
    }

    /* Modal Cronologia Partite */
    .match-history-summary-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
      padding: 14px 18px;
      background: #090b12;
      border-bottom: 1px solid var(--border-frame);
    }
    .mhs-card {
      background: #141724;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 6px;
      padding: 10px;
      text-align: center;
    }
    .mhs-num {
      font-family: 'Cinzel', serif;
      font-size: 1.4rem;
      font-weight: 900;
      color: var(--gold-primary);
    }
    .mhs-num.won { color: #2ecc71; }
    .mhs-num.lost { color: #e74c3c; }
    .mhs-lbl {
      font-size: 0.70rem;
      color: #9bb1cf;
      text-transform: uppercase;
      margin-top: 2px;
    }
    .match-history-list {
      padding: 14px 18px;
      overflow-y: auto;
      max-height: 56vh;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .match-card {
      background: #141722;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-left: 4px solid var(--border-gold);
      border-radius: 6px;
      padding: 12px 14px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      transition: background 0.15s;
    }
    .match-card.won { border-left-color: #2ecc71; }
    .match-card.lost { border-left-color: #e74c3c; }
    .match-card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
    }
    .match-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 8px;
      border-radius: 4px;
      font-size: 0.72rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .match-badge.won { background: rgba(46, 204, 113, 0.18); color: #2ecc71; border: 1px solid rgba(46, 204, 113, 0.4); }
    .match-badge.lost { background: rgba(231, 76, 60, 0.18); color: #ff7675; border: 1px solid rgba(231, 76, 60, 0.4); }
    .match-mode-badge {
      font-size: 0.70rem;
      padding: 2px 6px;
      border-radius: 3px;
      background: #1d2130;
      color: #a4b0be;
    }
    .match-date {
      font-size: 0.72rem;
      color: var(--text-muted);
    }
    .match-details-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 8px;
      background: #0d0f18;
      border-radius: 5px;
      padding: 8px 10px;
      font-size: 0.78rem;
    }
    .md-field strong { color: var(--gold-primary); font-size: 0.74rem; text-transform: uppercase; display: block; margin-bottom: 2px; }
    .actions-badge-list {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      margin-top: 4px;
    }
    .action-step-chip {
      background: #1a1e2e;
      border: 1px solid rgba(229, 185, 88, 0.3);
      color: var(--gold-primary);
      padding: 2px 7px;
      border-radius: 3px;
      font-size: 0.70rem;
      font-weight: 700;
    }
    .cards-played-details {
      margin-top: 6px;
      background: #0a0b12;
      border: 1px dashed rgba(255, 255, 255, 0.12);
      border-radius: 4px;
      padding: 8px 10px;
      font-size: 0.74rem;
      line-height: 1.5;
    }
    .match-card-actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      margin-top: 4px;
    }
    .btn-log-view {
      background: #1d2233;
      border: 1px solid var(--border-frame);
      color: var(--gold-primary);
      padding: 5px 12px;
      font-size: 0.74rem;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 700;
      transition: all 0.15s;
    }
    .btn-log-view:hover {
      background: var(--gold-primary);
      color: #000;
    }
    .log-viewer-box {
      background: #05060a;
      border: 1px solid var(--border-frame);
      border-radius: 6px;
      padding: 12px;
      font-family: 'Consolas', 'Courier New', monospace;
      font-size: 0.74rem;
      color: #edf0f8;
      max-height: 52vh;
      overflow-y: auto;
      white-space: pre-wrap;
      line-height: 1.45;
    }
`;

// Insert CSS right after .bpm-tab-btn:hover { ... }
const targetCssHook = '.btn-close-modal:hover {\n      background: #c0392b;\n      border-color: #e74c3c;\n      color: #fff;\n    }';
if (!html.includes(targetCssHook)) {
  console.error('Target CSS hook not found!');
  process.exit(1);
}
html = html.replace(targetCssHook, targetCssHook + '\n' + cssToAdd);
console.log('✅ CSS added.');

// 2. ADD NAVBAR BUTTON
const targetNavHook = '<button class="btn-nav" onclick="showPaneDirect(\'lore\')">Lore</button>';
if (!html.includes(targetNavHook)) {
  console.error('Target Nav hook not found!');
  process.exit(1);
}
html = html.replace(targetNavHook, `<button class="btn-nav" onclick="openMatchHistoryModal()" title="Consulta le statistiche e i metadati delle partite">📊 Statistiche</button>\n      ` + targetNavHook);
console.log('✅ Nav button added.');

// 3. ADD STATS BANNER TO HOME HERO CTA
const targetHeroButtonsHook = `<button class="btn-hero-secondary" onclick="showPaneDirect('tutorial')">\n              <span>🎓</span>\n              <span>Accademia Tattica</span>\n            </button>\n          </div>`;
const bannerHtml = `
          <!-- BANNER STATISTICHE RAPIDE & METADATI -->
          <div class="home-stats-banner" id="home-stats-banner">
            <div class="hsb-stats-row">
              <div class="hsb-item">
                <span class="hsb-icon">⚔️</span>
                <div class="hsb-info">
                  <span class="hsb-val" id="stat-matches-played">0</span>
                  <span class="hsb-lbl">Partite Giocate</span>
                </div>
              </div>
              <div class="hsb-item">
                <span class="hsb-icon">🏆</span>
                <div class="hsb-info">
                  <span class="hsb-val won" id="stat-matches-won">0</span>
                  <span class="hsb-lbl">Vittorie</span>
                </div>
              </div>
              <div class="hsb-item">
                <span class="hsb-icon">💀</span>
                <div class="hsb-info">
                  <span class="hsb-val lost" id="stat-matches-lost">0</span>
                  <span class="hsb-lbl">Sconfitte</span>
                </div>
              </div>
              <div class="hsb-item">
                <span class="hsb-icon">📈</span>
                <div class="hsb-info">
                  <span class="hsb-val cyan" id="stat-win-rate">0%</span>
                  <span class="hsb-lbl">Win Rate</span>
                </div>
              </div>
            </div>
            <button class="btn btn-gold hsb-btn" onclick="openMatchHistoryModal()">
              📜 Cronologia & Dettagli
            </button>
          </div>`;

if (!html.includes(targetHeroButtonsHook)) {
  console.error('Target Hero buttons hook not found!');
  process.exit(1);
}
html = html.replace(targetHeroButtonsHook, targetHeroButtonsHook + bannerHtml);
console.log('✅ Home stats banner added.');

// 4. ADD MODALS BEFORE APP-TOAST
const targetToastHook = '<div id="app-toast">Notifica</div>';
const modalsHtml = `
  <!-- MODAL CRONOLOGIA PARTITE & STATISTICHE CONDOTTIERO -->
  <div id="modal-match-history" class="battle-modal-backdrop" onclick="if(event.target===this) closeMatchHistoryModal()">
    <div class="battle-modal-window" style="max-width: 920px;">
      <div class="battle-modal-header">
        <div class="bmh-title-wrap">
          <span class="bmh-icon">📊</span>
          <div>
            <h3 class="bmh-title">CRONOLOGIA PARTITE & METADATI</h3>
            <span class="bmh-subtitle">Registro analitico delle battaglie: esiti, azioni per turno, carte giocate e log integrali</span>
          </div>
        </div>
        <button class="btn-close-modal" onclick="closeMatchHistoryModal()">Chiudi ✖</button>
      </div>

      <div class="match-history-summary-grid">
        <div class="mhs-card">
          <div class="mhs-num" id="modal-stat-played">0</div>
          <div class="mhs-lbl">Partite Giocate</div>
        </div>
        <div class="mhs-card">
          <div class="mhs-num won" id="modal-stat-won">0</div>
          <div class="mhs-lbl">Vittorie</div>
        </div>
        <div class="mhs-card">
          <div class="mhs-num lost" id="modal-stat-lost">0</div>
          <div class="mhs-lbl">Sconfitte</div>
        </div>
        <div class="mhs-card">
          <div class="mhs-num" id="modal-stat-winrate">0%</div>
          <div class="mhs-lbl">Percentuale Vittoria</div>
        </div>
      </div>

      <div class="bpm-tabs-bar">
        <button class="bpm-tab-btn active" id="tab-mh-all" onclick="filterMatchHistory('all')">Tutte le Partite</button>
        <button class="bpm-tab-btn" id="tab-mh-won" onclick="filterMatchHistory('won')">🏆 Solo Vittorie</button>
        <button class="bpm-tab-btn" id="tab-mh-lost" onclick="filterMatchHistory('lost')">💀 Solo Sconfitte</button>
      </div>

      <div class="match-history-list" id="match-history-list-container">
        <!-- Generato dinamicamente da renderMatchHistoryList() -->
      </div>
    </div>
  </div>

  <!-- MODAL VISUALIZZATORE LOG PARTITA REGISTRATA -->
  <div id="modal-match-logs-viewer" class="battle-modal-backdrop" onclick="if(event.target===this) closeMatchLogsModal()">
    <div class="battle-modal-window" style="max-width: 820px;">
      <div class="battle-modal-header">
        <div class="bmh-title-wrap">
          <span class="bmh-icon">📜</span>
          <div>
            <h3 class="bmh-title" id="match-logs-title">LOG COMPLETI DELLA PARTITA</h3>
            <span class="bmh-subtitle" id="match-logs-subtitle">Transcript cronologico completo degli eventi registrati sul campo</span>
          </div>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn btn-gold" style="padding:4px 10px; font-size:0.75rem;" onclick="copyCurrentMatchLogs()">Copia Log 📋</button>
          <button class="btn-close-modal" onclick="closeMatchLogsModal()">Chiudi ✖</button>
        </div>
      </div>
      <div style="padding: 14px 18px;">
        <div class="log-viewer-box" id="match-logs-content">
          <!-- Log stampati riga per riga -->
        </div>
      </div>
    </div>
  </div>
`;

if (!html.includes(targetToastHook)) {
  console.error('Target Toast hook not found!');
  process.exit(1);
}
html = html.replace(targetToastHook, modalsHtml + '\n  ' + targetToastHook);
console.log('✅ Modals added.');

// 5. UPDATE USERSTATE DEFAULT DECLARATION
const targetUserState = `let userState = {
      gold: 50,
      unlockedCommanders: ['valeria', 'garek', 'malakor', 'morbida', 'vespera', 'kaelen', 'aurelius', 'justiciar_kael', 'vulkan', 'ignis'],
      collection: {},
      decks: { 'Mazzo Base': { commanderId: 'valeria', cards: [...defaultBaseDeck] } },
      activeDeckName: 'Mazzo Base'
    };`;

const newUserState = `let userState = {
      gold: 50,
      unlockedCommanders: ['valeria', 'garek', 'malakor', 'morbida', 'vespera', 'kaelen', 'aurelius', 'justiciar_kael', 'vulkan', 'ignis'],
      collection: {},
      decks: { 'Mazzo Base': { commanderId: 'valeria', cards: [...defaultBaseDeck] } },
      activeDeckName: 'Mazzo Base',
      matchesPlayed: 0,
      matchesWon: 0,
      matchesLost: 0,
      matchHistory: []
    };`;

if (!html.includes(targetUserState)) {
  console.error('Target userState not found!');
  process.exit(1);
}
html = html.replace(targetUserState, newUserState);
console.log('✅ userState updated.');

// 6. UPDATE normalizeUserState
const targetNorm = `state.collection = (state.collection && typeof state.collection === 'object') ? state.collection : {};`;
const newNorm = `state.matchesPlayed = (typeof state.matchesPlayed === 'number') ? state.matchesPlayed : 0;
      state.matchesWon = (typeof state.matchesWon === 'number') ? state.matchesWon : 0;
      state.matchesLost = (typeof state.matchesLost === 'number') ? state.matchesLost : 0;
      state.matchHistory = Array.isArray(state.matchHistory) ? state.matchHistory : [];

      if (state.collection && state.collection._matchStats) {
        const ms = state.collection._matchStats;
        if (typeof ms.matchesPlayed === 'number' && state.matchesPlayed === 0) state.matchesPlayed = ms.matchesPlayed;
        if (typeof ms.matchesWon === 'number' && state.matchesWon === 0) state.matchesWon = ms.matchesWon;
        if (typeof ms.matchesLost === 'number' && state.matchesLost === 0) state.matchesLost = ms.matchesLost;
        if (Array.isArray(ms.matchHistory) && state.matchHistory.length === 0) state.matchHistory = ms.matchHistory;
      }

      state.collection = (state.collection && typeof state.collection === 'object') ? state.collection : {};`;

if (!html.includes(targetNorm)) {
  console.error('Target normalizeUserState not found!');
  process.exit(1);
}
html = html.replace(targetNorm, newNorm);
console.log('✅ normalizeUserState updated.');

// 7. UPDATE saveCloudState
const targetSavePayload = `const savePayload = {
        gold: userState.gold,
        decks: userState.decks,
        collection: userState.collection,
        activeDeckName: userState.activeDeckName,
        unlockedCommanders: userState.unlockedCommanders,
        _savedAt: new Date().toISOString()
      };`;

const newSavePayload = `const savePayload = {
        gold: userState.gold,
        decks: userState.decks,
        collection: userState.collection,
        activeDeckName: userState.activeDeckName,
        unlockedCommanders: userState.unlockedCommanders,
        matchesPlayed: userState.matchesPlayed || 0,
        matchesWon: userState.matchesWon || 0,
        matchesLost: userState.matchesLost || 0,
        matchHistory: userState.matchHistory || [],
        _savedAt: new Date().toISOString()
      };`;

if (!html.includes(targetSavePayload)) {
  console.error('Target savePayload not found!');
  process.exit(1);
}
html = html.replace(targetSavePayload, newSavePayload);

const targetSbCollection = `collection: {
              ...userState.collection,
              _unlockedCommanders: userState.unlockedCommanders
            },`;

const newSbCollection = `collection: {
              ...userState.collection,
              _unlockedCommanders: userState.unlockedCommanders,
              _matchStats: {
                matchesPlayed: userState.matchesPlayed || 0,
                matchesWon: userState.matchesWon || 0,
                matchesLost: userState.matchesLost || 0,
                matchHistory: userState.matchHistory || []
              }
            },`;

if (!html.includes(targetSbCollection)) {
  console.error('Target Supabase collection not found!');
  process.exit(1);
}
html = html.replace(targetSbCollection, newSbCollection);
console.log('✅ saveCloudState updated.');

// 8. ADD TRACKING & STATS FUNCTIONS
const trackingFunctions = `
    // === METADATI & CRONOLOGIA PARTITE UTENTE ===
    function trackPlayerCardPlayed(cardId, card) {
      if (!battleState || !battleState.matchTracker) return;
      const t = battleState.matchTracker;
      const cName = card ? (card.name || cardId) : cardId;
      const cType = card ? (card.type || 'unit') : 'unit';
      const cCost = card ? (typeof card.cost === 'number' ? card.cost : 0) : 0;
      t.cardsPlayed.push({
        id: cardId,
        name: cName,
        type: cType,
        cost: cCost,
        turn: t.myTurnCount + 1,
        timestamp: new Date().toLocaleTimeString().slice(3)
      });
      t.cardsSummary[cName] = (t.cardsSummary[cName] || 0) + 1;
    }

    function trackPlayerAction(actionType, details = null) {
      if (!battleState || !battleState.matchTracker) return;
      battleState.matchTracker.currentTurnActions++;
    }

    function handlePlayerTurnEndTracking(role) {
      if (!battleState || !battleState.matchTracker) return;
      if (role === getMyRole()) {
        const t = battleState.matchTracker;
        t.actionsPerTurn.push(t.currentTurnActions);
        t.currentTurnActions = 0;
        t.myTurnCount++;
      }
    }

    function finalizeMatchRecord(isWinner, endReason = '') {
      if (!battleState || !battleState.matchTracker || battleState.matchTracker.isFinalized) return;
      battleState.matchTracker.isFinalized = true;

      const tracker = battleState.matchTracker;
      const myRole = getMyRole();
      const oppRole = getOppRole();

      // Se la partita finisce prima di aver premuto "Fine Turno" per il turno corrente:
      if (battleState.turn === myRole) {
        tracker.actionsPerTurn.push(tracker.currentTurnActions);
        tracker.myTurnCount++;
      }

      const turnCount = Math.max(tracker.myTurnCount, tracker.actionsPerTurn.length, 1);
      const pData = battleState[myRole];
      const oppData = battleState[oppRole];

      const matchRecord = {
        id: 'cf_match_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
        timestamp: new Date().toISOString(),
        formattedDate: new Date().toLocaleString('it-IT', { dateStyle: 'short', timeStyle: 'short' }),
        mode: battleState.isP2P ? 'p2p' : 'ai',
        isWinner: !!isWinner,
        endReason: endReason || (isWinner ? 'victory' : 'defeat'),
        playerRole: myRole,
        playerCommander: pData?.commander?.id || 'valeria',
        playerCommanderName: pData?.commander?.name || 'Valeria',
        opponentCommander: oppData?.commander?.id || 'malakor',
        opponentCommanderName: oppData?.commander?.name || 'Malakor',
        opponentName: oppData?.name || (battleState.isP2P ? 'Avversario Online' : 'IA Avversaria'),
        turnCount: turnCount,
        actionsPerTurn: [...tracker.actionsPerTurn],
        cardsPlayed: {
          totalCount: tracker.cardsPlayed.length,
          list: [...tracker.cardsPlayed],
          summary: { ...tracker.cardsSummary }
        },
        logs: [...battleLogs]
      };

      userState.matchesPlayed = (userState.matchesPlayed || 0) + 1;
      if (isWinner) {
        userState.matchesWon = (userState.matchesWon || 0) + 1;
      } else {
        userState.matchesLost = (userState.matchesLost || 0) + 1;
      }

      if (!Array.isArray(userState.matchHistory)) {
        userState.matchHistory = [];
      }
      userState.matchHistory.unshift(matchRecord);
      if (userState.matchHistory.length > 50) {
        userState.matchHistory.length = 50;
      }

      saveCloudState();
      updateHomeStatsUI();
    }

    let currentMatchLogsToCopy = "";
    let currentMatchHistoryFilter = "all";

    function updateHomeStatsUI() {
      const pEl = document.getElementById('stat-matches-played');
      const wEl = document.getElementById('stat-matches-won');
      const lEl = document.getElementById('stat-matches-lost');
      const rEl = document.getElementById('stat-win-rate');

      const played = userState.matchesPlayed || 0;
      const won = userState.matchesWon || 0;
      const lost = userState.matchesLost || 0;
      const rate = played > 0 ? Math.round((won / played) * 100) : 0;

      if (pEl) pEl.textContent = played;
      if (wEl) wEl.textContent = won;
      if (lEl) lEl.textContent = lost;
      if (rEl) rEl.textContent = rate + '%';
    }

    function openMatchHistoryModal() {
      const modal = document.getElementById('modal-match-history');
      if (!modal) return;

      const played = userState.matchesPlayed || 0;
      const won = userState.matchesWon || 0;
      const lost = userState.matchesLost || 0;
      const rate = played > 0 ? Math.round((won / played) * 100) : 0;

      const mPlayed = document.getElementById('modal-stat-played');
      const mWon = document.getElementById('modal-stat-won');
      const mLost = document.getElementById('modal-stat-lost');
      const mRate = document.getElementById('modal-stat-winrate');

      if (mPlayed) mPlayed.textContent = played;
      if (mWon) mWon.textContent = won;
      if (mLost) mLost.textContent = lost;
      if (mRate) mRate.textContent = rate + '%';

      filterMatchHistory(currentMatchHistoryFilter || 'all');
      modal.classList.add('active');
    }

    function closeMatchHistoryModal() {
      const modal = document.getElementById('modal-match-history');
      if (modal) modal.classList.remove('active');
    }

    function filterMatchHistory(filter) {
      currentMatchHistoryFilter = filter;
      document.querySelectorAll('.bpm-tabs-bar .bpm-tab-btn').forEach(b => b.classList.remove('active'));
      const activeBtn = document.getElementById(\`tab-mh-\${filter}\`);
      if (activeBtn) activeBtn.classList.add('active');

      renderMatchHistoryList();
    }

    function renderMatchHistoryList() {
      const container = document.getElementById('match-history-list-container');
      if (!container) return;
      container.innerHTML = '';

      const history = userState.matchHistory || [];
      const filtered = history.filter(m => {
        if (currentMatchHistoryFilter === 'won') return m.isWinner;
        if (currentMatchHistoryFilter === 'lost') return !m.isWinner;
        return true;
      });

      if (filtered.length === 0) {
        container.innerHTML = \`
          <div style="text-align: center; padding: 36px 16px; color: var(--text-muted); font-size: 0.88rem;">
            <div style="font-size: 2.2rem; margin-bottom: 8px;">⚔️</div>
            <strong>Nessuna partita registrata in questa vista.</strong><br>
            Scendi sul campo di battaglia in Single Player o P2P per archiviare le tue imprese!
          </div>
        \`;
        return;
      }

      filtered.forEach((match, idx) => {
        const card = document.createElement('div');
        card.className = \`match-card \${match.isWinner ? 'won' : 'lost'}\`;

        const actionsChips = (Array.isArray(match.actionsPerTurn) && match.actionsPerTurn.length > 0)
          ? match.actionsPerTurn.map((act, tIdx) => \`<span class="action-step-chip">T\${tIdx + 1}: \${act} ⚡</span>\`).join(' ')
          : '<span style="color:#666;">Nessuna azione</span>';

        const cardsCount = match.cardsPlayed ? (match.cardsPlayed.totalCount || 0) : 0;
        let cardsSummaryText = '';
        if (match.cardsPlayed && match.cardsPlayed.summary) {
          const entries = Object.entries(match.cardsPlayed.summary);
          if (entries.length > 0) {
            cardsSummaryText = entries.map(([name, count]) => \`• <strong>\${escapeLobbyHtml(name)}</strong>: \${count}x\`).join('<br>');
          }
        }

        const detailsId = \`match-cards-detail-\${idx}\`;

        card.innerHTML = \`
          <div class="match-card-header">
            <div style="display:flex; align-items:center; gap:8px;">
              <span class="match-badge \${match.isWinner ? 'won' : 'lost'}">
                \${match.isWinner ? '🏆 Vittoria' : '💀 Sconfitta'}
              </span>
              <span class="match-mode-badge">\${match.mode === 'p2p' ? '🌐 P2P Online' : '🤖 vs IA'}</span>
              <span class="match-date">📅 \${match.formattedDate || match.timestamp?.slice(0, 10) || ''}</span>
            </div>
            <div style="font-size: 0.72rem; color: #a4b0be;">
              Esito: <em>\${match.endReason === 'surrendered' ? 'Resa' : (match.endReason === 'opponent_surrendered' ? 'Resa Nemica' : 'Comandante Abbattuto')}</em>
            </div>
          </div>

          <div class="match-details-grid">
            <div class="md-field">
              <strong>Tuo Comandante</strong>
              <span>👑 \${escapeLobbyHtml(match.playerCommanderName || match.playerCommander || 'Valeria')}</span>
            </div>
            <div class="md-field">
              <strong>Avversario</strong>
              <span>⚔️ \${escapeLobbyHtml(match.opponentCommanderName || match.opponentCommander || 'Nemico')} (\${escapeLobbyHtml(match.opponentName || 'IA')})</span>
            </div>
            <div class="md-field">
              <strong>Turni Giocati</strong>
              <span>⏳ \${match.turnCount || 1} Turni</span>
            </div>
            <div class="md-field">
              <strong>Carte Giocate</strong>
              <span>🃏 \${cardsCount} Carte</span>
            </div>
          </div>

          <div style="font-size: 0.74rem; color: var(--text-muted); margin-top: 4px;">
            <strong style="color:var(--gold-primary);">Azioni per Turno:</strong>
            <div class="actions-badge-list">\${actionsChips}</div>
          </div>

          \${cardsCount > 0 ? \`
            <div style="margin-top: 4px;">
              <button class="btn" style="padding: 2px 8px; font-size: 0.68rem; background: #121520; border-color: rgba(255,255,255,0.15);" onclick="toggleMatchCardsDetails('\${detailsId}')">
                🔍 Dettaglio Carte Giocate (\${cardsCount})
              </button>
              <div id="\${detailsId}" class="cards-played-details" style="display:none; margin-top: 6px;">
                \${cardsSummaryText || '<em>Nessun dettaglio aggiuntivo</em>'}
              </div>
            </div>
          \` : ''}

          <div class="match-card-actions">
            <button class="btn-log-view" onclick="openMatchLogsModal(\${JSON.stringify(match.id)})">
              📜 Visualizza Log Partita (\${Array.isArray(match.logs) ? match.logs.length : 0})
            </button>
          </div>
        \`;
        container.appendChild(card);
      });
    }

    function toggleMatchCardsDetails(elemId) {
      const el = document.getElementById(elemId);
      if (el) {
        el.style.display = (el.style.display === 'none' || !el.style.display) ? 'block' : 'none';
      }
    }

    function openMatchLogsModal(matchId) {
      const history = userState.matchHistory || [];
      const match = history.find(m => m.id === matchId);
      if (!match) return;

      const titleEl = document.getElementById('match-logs-title');
      const subtitleEl = document.getElementById('match-logs-subtitle');
      const contentEl = document.getElementById('match-logs-content');

      if (titleEl) {
        titleEl.textContent = \`LOG PARTITA: \${match.isWinner ? 'VITTORIA 🏆' : 'SCONFITTA 💀'} [\${match.formattedDate || ''}]\`;
      }
      if (subtitleEl) {
        subtitleEl.textContent = \`Modalità: \${match.mode?.toUpperCase()} | Comandante: \${match.playerCommanderName} vs \${match.opponentCommanderName} | Turni: \${match.turnCount}\`;
      }

      const logs = Array.isArray(match.logs) ? match.logs : [];
      currentMatchLogsToCopy = logs.join('\\n');

      if (contentEl) {
        if (logs.length === 0) {
          contentEl.textContent = "Nessun log disponibile per questa partita.";
        } else {
          contentEl.textContent = logs.join('\\n');
        }
      }

      const modal = document.getElementById('modal-match-logs-viewer');
      if (modal) modal.classList.add('active');
    }

    function closeMatchLogsModal() {
      const modal = document.getElementById('modal-match-logs-viewer');
      if (modal) modal.classList.remove('active');
    }

    function copyCurrentMatchLogs() {
      if (!currentMatchLogsToCopy) return showToast("Nessun log da copiare!");
      navigator.clipboard.writeText(currentMatchLogsToCopy).then(() => {
        showToast("📋 Log della partita copiati negli appunti!");
      }).catch(() => {
        showToast("Errore durante la copia dei log.");
      });
    }
`;

// Insert tracking functions right before startBattle
const targetStartBattleHook = 'function startBattle(mode) {';
if (!html.includes(targetStartBattleHook)) {
  console.error('Target startBattle hook not found!');
  process.exit(1);
}
html = html.replace(targetStartBattleHook, trackingFunctions + '\n    ' + targetStartBattleHook);
console.log('✅ Tracking functions added.');

// 9. INITIALIZE matchTracker IN startBattle & startBattleP2P
const targetSbInit = `p1Placed: false,\n        p2Placed: false,\n        turnPhase: 1,\n        isGameOver: false\n      };`;
const newSbInit = `p1Placed: false,
        p2Placed: false,
        turnPhase: 1,
        isGameOver: false,
        matchTracker: {
          startTime: new Date().toISOString(),
          myRole: 'p1',
          myTurnCount: 0,
          actionsPerTurn: [],
          currentTurnActions: 0,
          cardsPlayed: [],
          cardsSummary: {},
          isFinalized: false
        }
      };`;
if (!html.includes(targetSbInit)) {
  console.error('Target startBattle battleState init not found!');
  process.exit(1);
}
html = html.replace(targetSbInit, newSbInit);

const targetSbP2PInit = `hasDrawnInitialCards: false,\n        turnPhase: 1,\n        isGameOver: false\n      };`;
const newSbP2PInit = `hasDrawnInitialCards: false,
        turnPhase: 1,
        isGameOver: false,
        matchTracker: {
          startTime: new Date().toISOString(),
          myRole: role,
          myTurnCount: 0,
          actionsPerTurn: [],
          currentTurnActions: 0,
          cardsPlayed: [],
          cardsSummary: {},
          isFinalized: false
        }
      };`;
if (!html.includes(targetSbP2PInit)) {
  console.error('Target startBattleP2P battleState init not found!');
  process.exit(1);
}
html = html.replace(targetSbP2PInit, newSbP2PInit);
console.log('✅ matchTracker initialized in battleState.');

// 10. HOOK ACTIONS: MOVE, ATTACK, DEPLOY, SPELL, RITE, KAELEN
// Move
const targetMoveHook = `function executeMoveAction(fromIdx, toIdx, player = getMyRole(), isOriginator = true, onDone = null) {\n      const piece = battleState.grid[fromIdx];\n      if (!piece) {\n        if (onDone) onDone();\n        return;\n      }`;
const newMoveHook = `function executeMoveAction(fromIdx, toIdx, player = getMyRole(), isOriginator = true, onDone = null) {
      const piece = battleState.grid[fromIdx];
      if (!piece) {
        if (onDone) onDone();
        return;
      }
      if (player === getMyRole()) {
        trackPlayerAction('move', { from: fromIdx, to: toIdx });
      }`;
if (!html.includes(targetMoveHook)) {
  console.error('Target Move hook not found!');
  process.exit(1);
}
html = html.replace(targetMoveHook, newMoveHook);

// Attack
const targetAttackHook = `function executeAttackAction(from, to, player = getMyRole(), isOriginator = true) {\n      const att = battleState.grid[from];\n      const def = battleState.grid[to];\n      if (!att || !def) return;`;
const newAttackHook = `function executeAttackAction(from, to, player = getMyRole(), isOriginator = true) {
      const att = battleState.grid[from];
      const def = battleState.grid[to];
      if (!att || !def) return;
      if (player === getMyRole()) {
        trackPlayerAction('attack', { from, to });
      }`;
if (!html.includes(targetAttackHook)) {
  console.error('Target Attack hook not found!');
  process.exit(1);
}
html = html.replace(targetAttackHook, newAttackHook);

// Deploy
const targetDeployHook = `function executeDeployAction(idx, cardId, player = getMyRole(), isOriginator = true) {\n      const card = CARDS_DB[cardId];\n      if (!card) return;`;
const newDeployHook = `function executeDeployAction(idx, cardId, player = getMyRole(), isOriginator = true) {
      const card = CARDS_DB[cardId];
      if (!card) return;
      if (player === getMyRole()) {
        trackPlayerCardPlayed(cardId, card);
        trackPlayerAction('deploy', { cardId, idx });
      }`;
if (!html.includes(targetDeployHook)) {
  console.error('Target Deploy hook not found!');
  process.exit(1);
}
html = html.replace(targetDeployHook, newDeployHook);

// Spell
const targetSpellHook = `function executeSpellAction(targetIdx, cardId, player = getMyRole(), isOriginator = true) {\n      const card = CARDS_DB[cardId];\n      if (!card) return;`;
const newSpellHook = `function executeSpellAction(targetIdx, cardId, player = getMyRole(), isOriginator = true) {
      const card = CARDS_DB[cardId];
      if (!card) return;
      if (player === getMyRole()) {
        trackPlayerCardPlayed(cardId, card);
        trackPlayerAction('spell', { cardId, targetIdx });
      }`;
if (!html.includes(targetSpellHook)) {
  console.error('Target Spell hook not found!');
  process.exit(1);
}
html = html.replace(targetSpellHook, newSpellHook);

// Rite
const targetRiteHook = `function executeRiteAction(player = getMyRole(), isOriginator = true) {\n      const comm = battleState[player].commander;`;
const newRiteHook = `function executeRiteAction(player = getMyRole(), isOriginator = true) {
      const comm = battleState[player].commander;
      if (player === getMyRole()) {
        trackPlayerAction('rite', { commander: comm.id });
      }`;
if (!html.includes(targetRiteHook)) {
  console.error('Target Rite hook not found!');
  process.exit(1);
}
html = html.replace(targetRiteHook, newRiteHook);

// Kaelen Swap
const targetKaelenHook = `function executeKaelenSwap(firstIdx, secondIdx, player = getMyRole(), isOriginator = true) {\n      const p1 = battleState.grid[firstIdx];\n      const p2 = battleState.grid[secondIdx];\n      if (!p1 || !p2) return;`;
const newKaelenHook = `function executeKaelenSwap(firstIdx, secondIdx, player = getMyRole(), isOriginator = true) {
      const p1 = battleState.grid[firstIdx];
      const p2 = battleState.grid[secondIdx];
      if (!p1 || !p2) return;
      if (player === getMyRole()) {
        trackPlayerAction('kaelen_swap', { firstIdx, secondIdx });
      }`;
if (!html.includes(targetKaelenHook)) {
  console.error('Target Kaelen hook not found!');
  process.exit(1);
}
html = html.replace(targetKaelenHook, newKaelenHook);
console.log('✅ Action hooks added.');

// 11. HOOK END TURN
const targetEndTurnHook = `function endTurnP1() {\n      const role = getMyRole();\n      if (battleState.turn !== role) return showToast("Non è il tuo turno!");\n\n      addLog(\`--- FINE TURNO \${role.toUpperCase()} ---\`, role);`;
const newEndTurnHook = `function endTurnP1() {
      const role = getMyRole();
      if (battleState.turn !== role) return showToast("Non è il tuo turno!");

      handlePlayerTurnEndTracking(role);
      addLog(\`--- FINE TURNO \${role.toUpperCase()} ---\`, role);`;
if (!html.includes(targetEndTurnHook)) {
  console.error('Target End Turn hook not found!');
  process.exit(1);
}
html = html.replace(targetEndTurnHook, newEndTurnHook);
console.log('✅ End turn hook added.');

// 12. HOOK MATCH FINALIZATION (CHECKWIN, SURRENDER, NET SURRENDER)
// Net Surrender
const targetNetSurrenderHook = `} else if (data.type === 'ACTION_SURRENDER') {\n        if (battleState && !battleState.isGameOver) {\n          battleState.isGameOver = true;\n          const winnerRole = (data.player === 'p1') ? 'p2' : 'p1';\n          const myRole = getMyRole();\n          addLog(\`BATTAGLIA CONCLUSA: \${data.player.toUpperCase()} si è arreso!\`, 'sys');`;
const newNetSurrenderHook = `} else if (data.type === 'ACTION_SURRENDER') {
        if (battleState && !battleState.isGameOver) {
          battleState.isGameOver = true;
          const winnerRole = (data.player === 'p1') ? 'p2' : 'p1';
          const myRole = getMyRole();
          addLog(\`BATTAGLIA CONCLUSA: \${data.player.toUpperCase()} si è arreso!\`, 'sys');
          const isWinner = (myRole === winnerRole);
          finalizeMatchRecord(isWinner, isWinner ? 'opponent_surrendered' : 'surrendered');`;
if (!html.includes(targetNetSurrenderHook)) {
  console.error('Target Net Surrender hook not found!');
  process.exit(1);
}
html = html.replace(targetNetSurrenderHook, newNetSurrenderHook);

// Local Surrender
const targetLocalSurrenderHook = `const myRole = getMyRole();\n      battleState.isGameOver = true;\n      addLog(\`RESA: \${myRole.toUpperCase()} ha abbandonato la battaglia!\`, 'sys');`;
const newLocalSurrenderHook = `const myRole = getMyRole();
      battleState.isGameOver = true;
      addLog(\`RESA: \${myRole.toUpperCase()} ha abbandonato la battaglia!\`, 'sys');
      finalizeMatchRecord(false, 'surrendered');`;
if (!html.includes(targetLocalSurrenderHook)) {
  console.error('Target Local Surrender hook not found!');
  process.exit(1);
}
html = html.replace(targetLocalSurrenderHook, newLocalSurrenderHook);

// checkWin P1
const targetCheckWinP1Hook = `if (!p2Alive) {\n        battleState.isGameOver = true;\n        addLog("BATTAGLIA CONCLUSA: VITTORIA DI P1!", 'sys');\n        if (role === 'p1') {`;
const newCheckWinP1Hook = `if (!p2Alive) {
        battleState.isGameOver = true;
        addLog("BATTAGLIA CONCLUSA: VITTORIA DI P1!", 'sys');
        const isWinner = (role === 'p1');
        finalizeMatchRecord(isWinner, isWinner ? 'commander_slain' : 'defeat');
        if (role === 'p1') {`;
if (!html.includes(targetCheckWinP1Hook)) {
  console.error('Target checkWin P1 hook not found!');
  process.exit(1);
}
html = html.replace(targetCheckWinP1Hook, newCheckWinP1Hook);

// checkWin P2
const targetCheckWinP2Hook = `} else if (!p1Alive) {\n        battleState.isGameOver = true;\n        addLog("BATTAGLIA CONCLUSA: VITTORIA DI P2!", 'sys');\n        if (role === 'p2') {`;
const newCheckWinP2Hook = `} else if (!p1Alive) {
        battleState.isGameOver = true;
        addLog("BATTAGLIA CONCLUSA: VITTORIA DI P2!", 'sys');
        const isWinner = (role === 'p2');
        finalizeMatchRecord(isWinner, isWinner ? 'commander_slain' : 'defeat');
        if (role === 'p2') {`;
if (!html.includes(targetCheckWinP2Hook)) {
  console.error('Target checkWin P2 hook not found!');
  process.exit(1);
}
html = html.replace(targetCheckWinP2Hook, newCheckWinP2Hook);
console.log('✅ checkWin hooks added.');

// 13. HOOK showPaneDirect('home') & onLoginSuccess
const targetShowPaneHome = `if (id === 'battle-lobby') initLobby();`;
const newShowPaneHome = `if (id === 'battle-lobby') initLobby();\n      if (id === 'home') updateHomeStatsUI();`;
if (!html.includes(targetShowPaneHome)) {
  console.error('Target showPaneDirect hook not found!');
  process.exit(1);
}
html = html.replace(targetShowPaneHome, newShowPaneHome);

const targetLoginSuccessHook = `updateNavGold();\n      document.getElementById('btn-nav-logout').style.display = 'inline-block';`;
const newLoginSuccessHook = `updateNavGold();\n      updateHomeStatsUI();\n      document.getElementById('btn-nav-logout').style.display = 'inline-block';`;
if (!html.includes(targetLoginSuccessHook)) {
  console.error('Target onLoginSuccess hook not found!');
  process.exit(1);
}
html = html.replace(targetLoginSuccessHook, newLoginSuccessHook);
console.log('✅ UI hooks added.');

// Restore CRLF if needed
if (isCRLF) {
  html = html.replace(/\n/g, '\r\n');
}

// Save updated index.html and mirror to crownfall.html
fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log('🎉 Successfully written index.html and crownfall.html! New length:', html.length);
