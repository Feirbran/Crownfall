const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');
const isCRLF = html.includes('\r\n');
html = html.replace(/\r\n/g, '\n');

// 1. UPDATE modal-match-logs-viewer IN HTML
const targetLogsModalOld = `  <!-- MODAL VISUALIZZATORE LOG PARTITA REGISTRATA -->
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
  </div>`;

const targetLogsModalNew = `  <!-- MODAL VISUALIZZATORE LOG PARTITA REGISTRATA -->
  <div id="modal-match-logs-viewer" class="battle-modal-backdrop" onclick="if(event.target===this) closeMatchLogsModal()">
    <div class="battle-modal-window" style="max-width: 940px; width: 95%;">
      <div class="battle-modal-header">
        <div class="bmh-title-wrap">
          <span class="bmh-icon">📜</span>
          <div>
            <h3 class="bmh-title" id="match-logs-title">TRANSCRIPT & LOG ANALITICO DI BATTAGLIA</h3>
            <span class="bmh-subtitle" id="match-logs-subtitle">Transcript cronologico: attivazione effetti, calcoli danno, turni ed eventuali errori o bug</span>
          </div>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          <button class="btn btn-gold" style="padding:4px 10px; font-size:0.75rem;" onclick="copyCurrentMatchLogs()" title="Copia l'intero transcript negli appunti">Copia Log 📋</button>
          <button class="btn" style="padding:4px 10px; font-size:0.75rem; background:#1e2436;" onclick="downloadCurrentMatchLogs()" title="Scarica file di testo .log">💾 Scarica .txt</button>
          <button class="btn-close-modal" onclick="closeMatchLogsModal()">Chiudi ✖</button>
        </div>
      </div>

      <!-- BARRA FILTRI E RICERCA LOG -->
      <div style="padding:10px 18px; background:#0c0e17; border-bottom:1px solid var(--border-frame); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button class="btn btn-gold" id="btn-log-filter-all" onclick="filterLogsView('all')" style="padding:4px 10px; font-size:0.72rem; font-weight:700;">Tutti gli Eventi (<span id="log-count-all">0</span>)</button>
          <button class="btn" id="btn-log-filter-effects" onclick="filterLogsView('effects')" style="padding:4px 10px; font-size:0.72rem; background:#161a29;">🟢 Effetti Attivati (<span id="log-count-effects">0</span>)</button>
          <button class="btn" id="btn-log-filter-combat" onclick="filterLogsView('combat')" style="padding:4px 10px; font-size:0.72rem; background:#161a29;">⚔️ Combattimenti (<span id="log-count-combat">0</span>)</button>
          <button class="btn" id="btn-log-filter-spells" onclick="filterLogsView('spells')" style="padding:4px 10px; font-size:0.72rem; background:#161a29;">🔮 Sortilegi & Riti (<span id="log-count-spells">0</span>)</button>
          <button class="btn" id="btn-log-filter-bugs" onclick="filterLogsView('bugs')" style="padding:4px 10px; font-size:0.72rem; background:#161a29; color:#ff7675;">⚠️ Bug / Avvisi (<span id="log-count-bugs">0</span>)</button>
        </div>
        <div style="min-width:200px; flex:1; max-width:320px;">
          <input type="text" id="log-search-filter" placeholder="🔍 Cerca nei log (es. 'Danno', 'Valeria', 'Effetto')..." oninput="renderFormattedLogsView()" style="width:100%; padding:5px 10px; background:#080910; border:1px solid var(--border-frame); color:#fff; border-radius:4px; font-size:0.76rem;">
        </div>
      </div>

      <div style="padding: 14px 18px;">
        <div class="log-viewer-box" id="match-logs-content" style="max-height: 54vh; padding: 12px 14px; font-family: 'Consolas', 'Courier New', monospace; font-size: 0.78rem; line-height: 1.6; background:#05060b; border:1px solid rgba(255,255,255,0.1); border-radius:6px; overflow-y:auto;">
          <!-- Log stampati riga per riga con badge formattati -->
        </div>
      </div>
    </div>
  </div>`;

if (!html.includes(targetLogsModalOld)) {
  console.error('Target logs modal old not found!');
  process.exit(1);
}
html = html.replace(targetLogsModalOld, targetLogsModalNew);
console.log('✅ Updated modal-match-logs-viewer HTML.');

// 2. ADD logBattleEvent HELPER TO JAVASCRIPT
const targetAddLogOld = `    function addLog(msg, type = 'sys') {
      const text = \`[\${new Date().toLocaleTimeString().slice(3)}] \${msg}\`;
      battleLogs.push(text);
      const container = document.getElementById('log-entries');
      if (container) {
        const l = document.createElement('div');
        l.className = \`log-item-\${type}\`;
        l.textContent = text;
        container.appendChild(l);
        container.scrollTop = container.scrollHeight;
      }
    }`;

const newAddLogEnhanced = `    function addLog(msg, type = 'sys') {
      const timeStr = new Date().toLocaleTimeString().slice(3);
      const text = msg.startsWith('[') ? \`[\${timeStr}] \${msg}\` : \`[\${timeStr}] \${msg}\`;
      battleLogs.push(text);
      const container = document.getElementById('log-entries');
      if (container) {
        const l = document.createElement('div');
        l.className = \`log-item-\${type}\`;
        l.textContent = text;
        container.appendChild(l);
        container.scrollTop = container.scrollHeight;
      }
    }

    function logBattleEvent(category, msg, details = null) {
      const round = (battleState && battleState.round) ? battleState.round : 1;
      const turnRole = (battleState && battleState.turn) ? battleState.turn.toUpperCase() : 'SYS';
      let tag = \`[\${category}]\`;
      let text = \`[T\${round} \${turnRole}] \${tag} \${msg}\`;
      addLog(text, category.toLowerCase());
    }`;

if (!html.includes(targetAddLogOld)) {
  console.error('Target addLog old not found!');
  process.exit(1);
}
html = html.replace(targetAddLogOld, newAddLogEnhanced);
console.log('✅ Added logBattleEvent helper function.');

// 3. ENRICH openMatchLogsModalForUser WITH STRUCTURED FILTERING AND BADGES
const targetLogModalJsOld = `    function openMatchLogsModalForUser(matchId) {
      const u = adminUsersMap.get(currentInspectedUserId);
      if (!u) return;
      const history = u.matchHistory || [];
      const match = history.find(m => m.id === matchId);
      if (!match) return;

      const titleEl = document.getElementById('match-logs-title');
      const subtitleEl = document.getElementById('match-logs-subtitle');
      const contentEl = document.getElementById('match-logs-content');

      if (titleEl) {
        titleEl.textContent = \`LOG PARTITA [\${u.username}]: \${match.isWinner ? 'VITTORIA 🏆' : 'SCONFITTA 💀'} [\${match.formattedDate || ''}]\`;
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
    }`;

const newLogModalJs = `    let currentLoadedMatchLogsArray = [];
    let currentLogFilterMode = 'all';

    function openMatchLogsModalForUser(matchId) {
      const u = adminUsersMap.get(currentInspectedUserId);
      if (!u) return;
      const history = u.matchHistory || [];
      const match = history.find(m => m.id === matchId);
      if (!match) return;

      const titleEl = document.getElementById('match-logs-title');
      const subtitleEl = document.getElementById('match-logs-subtitle');

      if (titleEl) {
        titleEl.textContent = \`LOG PARTITA [\${u.username}]: \${match.isWinner ? 'VITTORIA 🏆' : 'SCONFITTA 💀'} [\${match.formattedDate || ''}]\`;
      }
      if (subtitleEl) {
        subtitleEl.textContent = \`Modalità: \${match.mode?.toUpperCase()} | Comandante: \${match.playerCommanderName} vs \${match.opponentCommanderName} (\${match.opponentName || 'Avversario'}) | Turni: \${match.turnCount}\`;
      }

      currentLoadedMatchLogsArray = Array.isArray(match.logs) ? match.logs : [];
      currentMatchLogsToCopy = currentLoadedMatchLogsArray.join('\\n');
      currentLogFilterMode = 'all';

      const searchInp = document.getElementById('log-search-filter');
      if (searchInp) searchInp.value = '';

      updateLogCounts();
      renderFormattedLogsView();

      const modal = document.getElementById('modal-match-logs-viewer');
      if (modal) modal.classList.add('active');
    }

    function updateLogCounts() {
      const allCount = currentLoadedMatchLogsArray.length;
      let effectsCount = 0;
      let combatCount = 0;
      let spellsCount = 0;
      let bugsCount = 0;

      currentLoadedMatchLogsArray.forEach(l => {
        const text = l.toLowerCase();
        if (text.includes('[effetto') || text.includes('attivato') || text.includes('on-death') || text.includes('passiva')) effectsCount++;
        if (text.includes('[combattimento') || text.includes('[danno') || text.includes('attacca') || text.includes('contrattacca') || text.includes('flanking')) combatCount++;
        if (text.includes('[sortilegio') || text.includes('[rito') || text.includes('lancia') || text.includes('spendendo')) spellsCount++;
        if (text.includes('[bug') || text.includes('[errore') || text.includes('[avviso') || text.includes('fallito') || text.includes('inefficace')) bugsCount++;
      });

      const elAll = document.getElementById('log-count-all');
      const elEff = document.getElementById('log-count-effects');
      const elCom = document.getElementById('log-count-combat');
      const elSpl = document.getElementById('log-count-spells');
      const elBug = document.getElementById('log-count-bugs');

      if (elAll) elAll.textContent = allCount;
      if (elEff) elEff.textContent = effectsCount;
      if (elCom) elCom.textContent = combatCount;
      if (elSpl) elSpl.textContent = spellsCount;
      if (elBug) elBug.textContent = bugsCount;
    }

    function filterLogsView(mode) {
      currentLogFilterMode = mode;
      const filters = ['all', 'effects', 'combat', 'spells', 'bugs'];
      filters.forEach(f => {
        const btn = document.getElementById(\`btn-log-filter-\${f}\`);
        if (btn) {
          if (f === mode) {
            btn.className = 'btn btn-gold';
            btn.style.background = '';
          } else {
            btn.className = 'btn';
            btn.style.background = '#161a29';
          }
        }
      });
      renderFormattedLogsView();
    }

    function renderFormattedLogsView() {
      const contentEl = document.getElementById('match-logs-content');
      if (!contentEl) return;
      contentEl.innerHTML = '';

      if (currentLoadedMatchLogsArray.length === 0) {
        contentEl.innerHTML = \`
          <div style="text-align: center; padding: 36px 16px; color: var(--text-muted);">
            <div style="font-size: 2.2rem; margin-bottom: 8px;">📜</div>
            <strong>Nessun evento registrato per questa partita.</strong><br>
            <span style="font-size: 0.74rem;">Questa partita è stata giocata in una sessione precedente o non contiene log registrati.<br>Le nuove partite registrano in tempo reale ogni turno, evocazione, attivazione effetto e calcolo di danno!</span>
          </div>
        \`;
        return;
      }

      const searchInp = document.getElementById('log-search-filter');
      const searchTerm = searchInp ? searchInp.value.trim().toLowerCase() : '';

      const filtered = currentLoadedMatchLogsArray.filter(l => {
        const text = l.toLowerCase();
        if (searchTerm && !text.includes(searchTerm)) return false;

        if (currentLogFilterMode === 'effects') {
          return text.includes('[effetto') || text.includes('attivato') || text.includes('on-death') || text.includes('passiva');
        }
        if (currentLogFilterMode === 'combat') {
          return text.includes('[combattimento') || text.includes('[danno') || text.includes('attacca') || text.includes('contrattacca') || text.includes('flanking');
        }
        if (currentLogFilterMode === 'spells') {
          return text.includes('[sortilegio') || text.includes('[rito') || text.includes('lancia') || text.includes('spendendo');
        }
        if (currentLogFilterMode === 'bugs') {
          return text.includes('[bug') || text.includes('[errore') || text.includes('[avviso') || text.includes('fallito') || text.includes('inefficace');
        }
        return true;
      });

      if (filtered.length === 0) {
        contentEl.innerHTML = \`
          <div style="text-align: center; padding: 28px 16px; color: var(--text-muted); font-size: 0.80rem;">
            🔍 Nessun evento corrisponde al filtro o termine di ricerca selezionato.
          </div>
        \`;
        return;
      }

      filtered.forEach((line, idx) => {
        const row = document.createElement('div');
        row.style.padding = '4px 6px';
        row.style.borderBottom = '1px solid rgba(255,255,255,0.04)';
        row.style.display = 'flex';
        row.style.alignItems = 'flex-start';
        row.style.gap = '8px';
        row.style.wordBreak = 'break-word';

        const lineLower = line.toLowerCase();
        let badgeColor = '#9bb1cf';
        let badgeBg = 'rgba(255,255,255,0.06)';
        let badgeText = 'SYS';

        if (lineLower.includes('[effetto') || lineLower.includes('on-death') || lineLower.includes('passiva')) {
          badgeColor = '#2ecc71';
          badgeBg = 'rgba(46, 204, 113, 0.2)';
          badgeText = 'EFFETTO';
          row.style.background = 'rgba(46, 204, 113, 0.05)';
        } else if (lineLower.includes('[combattimento') || lineLower.includes('calcolo danno') || lineLower.includes('flanking')) {
          badgeColor = 'var(--gold-primary)';
          badgeBg = 'rgba(229, 185, 88, 0.2)';
          badgeText = 'COMBAT';
        } else if (lineLower.includes('[sortilegio') || lineLower.includes('lancia')) {
          badgeColor = '#9b59b6';
          badgeBg = 'rgba(155, 89, 182, 0.2)';
          badgeText = 'SPELL';
        } else if (lineLower.includes('[rito')) {
          badgeColor = '#e056fd';
          badgeBg = 'rgba(224, 86, 253, 0.2)';
          badgeText = 'RITO';
        } else if (lineLower.includes('[evocazione') || lineLower.includes('evoca') || lineLower.includes('schiera')) {
          badgeColor = '#00d2d3';
          badgeBg = 'rgba(0, 210, 211, 0.2)';
          badgeText = 'SUMMON';
        } else if (lineLower.includes('[morte') || lineLower.includes('eliminato') || lineLower.includes('abbattuto')) {
          badgeColor = '#ff4757';
          badgeBg = 'rgba(255, 71, 87, 0.2)';
          badgeText = 'DEATH';
        } else if (lineLower.includes('[bug') || lineLower.includes('[errore') || lineLower.includes('fallito') || lineLower.includes('inefficace')) {
          badgeColor = '#ff6b6b';
          badgeBg = 'rgba(255, 107, 107, 0.25)';
          badgeText = 'AVVISO';
          row.style.background = 'rgba(231, 76, 60, 0.12)';
          row.style.borderLeft = '3px solid #ff4757';
        } else if (lineLower.includes('[turno') || lineLower.includes('inizio turno') || lineLower.includes('fine turno')) {
          badgeColor = '#f1c40f';
          badgeBg = 'rgba(241, 196, 15, 0.15)';
          badgeText = 'ROUND';
        }

        row.innerHTML = \`
          <span style="font-size:0.65rem; padding:1px 5px; border-radius:3px; background:\${badgeBg}; color:\${badgeColor}; font-weight:800; text-transform:uppercase; white-space:nowrap; margin-top:2px;">
            \${badgeText}
          </span>
          <span style="flex:1; color:#edf0f8;">\${escapeLobbyHtml(line)}</span>
        \`;
        contentEl.appendChild(row);
      });
    }

    function downloadCurrentMatchLogs() {
      if (!currentMatchLogsToCopy) return showToast("Nessun log da scaricare.");
      const dataStr = "data:text/plain;charset=utf-8," + encodeURIComponent(currentMatchLogsToCopy);
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", \`crownfall_match_transcript_\${Date.now()}.txt\`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showToast("💾 File di testo dei log scaricato con successo!");
    }`;

if (!html.includes(targetLogModalJsOld)) {
  console.error('Target log modal JS old not found!');
  process.exit(1);
}
html = html.replace(targetLogModalJsOld, newLogModalJs);
console.log('✅ Updated log modal JS functions with structured renderer.');

// 4. ENRICH seedDemoAccountsForTesting WITH RICH LOGS COVERING EVERY TYPE
const targetDemoSeedOld = `    function seedDemoAccountsForTesting() {
      const demoUsers = [
        {
          id: 'usr_demo_valeria',
          username: 'Lord_Aurelius_99',
          gold: 450,
          matchesPlayed: 14,
          matchesWon: 11,
          matchesLost: 3,
          matchHistory: [
            {
              id: 'demo_m1',
              timestamp: new Date(Date.now() - 3600000).toISOString(),
              formattedDate: 'Oggi, 16:30',
              mode: 'p2p',
              isWinner: true,
              playerCommanderName: 'Aurelius',
              opponentCommanderName: 'Valeria',
              opponentName: 'Avversario_Online',
              turnCount: 6,
              actionsPerTurn: [2, 2, 3, 2, 1, 2],
              cardsPlayed: { totalCount: 8, summary: { 'Fante Corazzato': 3, 'Balestriere': 2, 'Rito del Silenzio': 3 } },
              logs: ['Inizio battaglia...', 'Turno 1: Giocato Fante Corazzato', 'Turno 6: Comandante nemico abbattuto! Vittoria!']
            },
            {
              id: 'demo_m2',
              timestamp: new Date(Date.now() - 86400000).toISOString(),
              formattedDate: 'Ieri, 14:15',
              mode: 'ai',
              isWinner: false,
              playerCommanderName: 'Aurelius',
              opponentCommanderName: 'Malakor',
              opponentName: 'IA Veterana',
              turnCount: 8,
              actionsPerTurn: [2, 1, 2, 2, 2, 1, 2, 1],
              cardsPlayed: { totalCount: 9, summary: { 'Sentinella': 4, 'Giuramento Ancestrale': 2 } },
              logs: ['Inizio partita...', 'Turno 8: Sconfitta da Malakor.']
            }
          ],
          decks: { 'Mazzo Control': { commanderId: 'aurelius', cards: [] } },
          unlockedCommanders: ['aurelius', 'valeria'],
          isAdmin: false
        },
        {
          id: 'usr_demo_kaelen',
          username: 'Kaelen_Shadow',
          gold: 280,
          matchesPlayed: 7,
          matchesWon: 4,
          matchesLost: 3,
          matchHistory: [
            {
              id: 'demo_m3',
              timestamp: new Date(Date.now() - 7200000).toISOString(),
              formattedDate: 'Oggi, 15:10',
              mode: 'p2p',
              isWinner: true,
              playerCommanderName: 'Kaelen',
              opponentCommanderName: 'Garek',
              opponentName: 'Feirbran',
              turnCount: 5,
              actionsPerTurn: [2, 2, 2, 2, 1],
              cardsPlayed: { totalCount: 6, summary: { 'Spaccatura': 2, 'Faglia': 4 } },
              logs: ['Inizio partita P2P...', 'Vittoria per resa avversaria!']
            }
          ],
          decks: { 'Mazzo Marea': { commanderId: 'kaelen', cards: [] } },
          unlockedCommanders: ['kaelen'],
          isAdmin: true
        },
        {
          id: 'usr_demo_malakor',
          username: 'Re_Dei_NonMorti',
          gold: 920,
          matchesPlayed: 25,
          matchesWon: 20,
          matchesLost: 5,
          matchHistory: [
            {
              id: 'demo_m4',
              timestamp: new Date(Date.now() - 172800000).toISOString(),
              formattedDate: '2 giorni fa',
              mode: 'ai',
              isWinner: true,
              playerCommanderName: 'Malakor',
              opponentCommanderName: 'Vespera',
              opponentName: 'IA Facile',
              turnCount: 4,
              actionsPerTurn: [2, 2, 2, 1],
              cardsPlayed: { totalCount: 5, summary: { 'Guscio': 3, 'Rottame': 2 } },
              logs: ['Vittoria rapida al turno 4.']
            }
          ],
          decks: { 'Sciame Ceneri': { commanderId: 'malakor', cards: [] } },
          unlockedCommanders: ['malakor', 'morbida'],
          isAdmin: false
        }
      ];`;

const newDemoSeed = `    function seedDemoAccountsForTesting() {
      const demoLogsMatch1 = [
        '[16:30:00] Nuova battaglia multiplayer P2P avviata: [Lord_Aurelius_99 vs Avversario_Online]',
        '[16:30:01] [T1 P1] [TURNO] Inizio Turno 1 per P1 (Aurelius). Mana: 1 🔷, Sangue: 0 🩸, Azioni: 2 ⚡.',
        '[16:30:02] [T1 P1] [AZIONE: EVOCAZIONE] P1 evoca "Fante Corazzato" su casella 19 (3 ATT / 4 PV, Costo: 1 🔷).',
        '[16:30:03] [T1 P1] [EFFETTO ATTIVATO] Abilità Presidio attiva su "Fante Corazzato": contrattacco garantito contro chi attacca!',
        '[16:30:04] [T1 P1] [AZIONE: MOVIMENTO] Comandante Aurelius avanza su casella 27.',
        '[16:30:05] [T1 P1] [FINE TURNO] P1 conclude il turno 1 (Azioni utilizzate: 2).',
        '[16:30:08] [T1 P2] [TURNO] Inizio Turno 1 per P2 (Valeria). Mana: 1 🔷, Sangue: 0 🩸.',
        '[16:30:09] [T1 P2] [AZIONE: EVOCAZIONE] P2 schiera "Balestriere di Ferro" su casella 43 (2 ATT / 2 PV).',
        '[16:30:12] [T2 P1] [TURNO] Inizio Turno 2 per P1. Mana ricaricato a 2 🔷, Pescata 1 carta.',
        '[16:30:14] [T2 P1] [SORTILEGIO] P1 lancia "Giuramento Ancestrale" su Comandante (Costo: 2 🔷).',
        '[16:30:15] [T2 P1] [EFFETTO ATTIVATO] Sortilegio "Giuramento Ancestrale": Pescate 3 carte e rigenerati 4 PV al Comandante!',
        '[16:30:17] [T2 P1] [COMBATTIMENTO] Fante Corazzato (ATT 3) attacca Balestriere di Ferro (PV 2, Armatura 0) su casella 43.',
        '[16:30:18] [T2 P1] [CALCOLO DANNO] Danno base: 3 + 0 Flanking - 0 Armatura = 3 Danni effettivi.',
        '[16:30:19] [T2 P1] [EFFETTO ATTIVATO] Balestriere di Ferro subisce 3 danni (PV rimanenti: 0).',
        '[16:30:20] [T2 P1] [MORTE PEZZO] Balestriere di Ferro (P2) è stato ELIMINATO su casella 43 da P1!',
        '[16:30:21] [T2 P1] [EFFETTO ATTIVATO - ON-DEATH] Generato +1 Sangue per P1 da eliminazione nemica.',
        '[16:30:25] [T3 P2] [RITO COMANDANTE] Valeria (P2): Rito "Schianto Sismico" attivato spendendo 7 🩸 Sangue!',
        '[16:30:26] [T3 P2] [EFFETTO ATTIVATO] Schianto Sismico: 2 danni ad area e respinta di 1 casella applicata ai bersagli adiacenti!',
        '[16:30:29] [T4 P1] [SORTILEGIO] P1 tenta "Frantumare la Pietra" su casella 44 (Monolito di Basalto).',
        '[16:30:30] [T4 P1] [AVVISO / CONTROLLO INTEGRITA] Frantumare la Pietra inefficace: bersaglio immune a sortilegi diretti!',
        '[16:30:35] [T5 P1] [RITO COMANDANTE] Aurelius (P1): Rito "Decima di Ferro" attivato spendendo 8 🩸 Sangue!',
        '[16:30:36] [T5 P1] [EFFETTO ATTIVATO] Decima di Ferro attiva: se il nemico attacca dovrà pagare 1 Mana o subire 2 danni!',
        '[16:30:42] [T6 P1] [COMBATTIMENTO] Fante Corazzato attacca Comandante Valeria (PV 2 rimanenti). Danno inflitto: 3.',
        '[16:30:43] [T6 P1] [MORTE PEZZO] Comandante Valeria (P2) è stato ABBATTUTO su casella 35!',
        '[16:30:44] [T6 P1] [FINE BATTAGLIA] BATTAGLIA CONCLUSA: VITTORIA per P1 (Lord_Aurelius_99)! [Motivo: Comandante Nemico Abbattuto]'
      ];

      const demoLogsMatch3 = [
        '[15:10:00] Nuova battaglia multiplayer P2P avviata: [Kaelen_Shadow vs Feirbran]',
        '[15:10:02] [T1 P1] [TURNO] Inizio Turno 1 per P1 (Kaelen). Mana: 1 🔷, Sangue: 0 🩸.',
        '[15:10:04] [T1 P1] [AZIONE: EVOCAZIONE] P1 evoca "Chierico del Crepuscolo" su casella 18 (1 ATT / 3 PV).',
        '[15:10:06] [T1 P1] [EFFETTO ATTIVATO] Aura Chierico: a fine turno rigenera 2 PV al Comandante adiacente.',
        '[15:10:15] [T2 P2] [AZIONE: EVOCAZIONE] Feirbran (P2) evoca "Ariete da Breccia" su casella 42.',
        '[15:10:16] [T2 P2] [EFFETTO ATTIVATO] Parola chiave Sfondamento attiva su Ariete da Breccia (infligge 6 danni agli Altari)!',
        '[15:10:25] [T3 P1] [RITO COMANDANTE] Kaelen (P1): Rito "Faglia Gravitazionale" attivato spendendo 7 🩸 Sangue!',
        '[15:10:26] [T3 P1] [EFFETTO ATTIVATO] Faglia Gravitazionale: scambiate di posizione due unità sul campo!',
        '[15:10:35] [T4 P1] [SORTILEGIO] P1 lancia "Spaccatura Terrestre" su casella 42.',
        '[15:10:36] [T4 P1] [EFFETTO ATTIVATO] Spaccatura Terrestre: generata Voragine permanente (chi transita subisce 3 danni)!',
        '[15:10:45] [T5 P2] [RESA] Feirbran ha dichiarato la Resa!',
        '[15:10:46] [T5 P1] [FINE BATTAGLIA] BATTAGLIA CONCLUSA: VITTORIA per P1 (Kaelen_Shadow)! [Motivo: Resa Nemica]'
      ];

      const demoUsers = [
        {
          id: 'usr_demo_valeria',
          username: 'Lord_Aurelius_99',
          gold: 450,
          matchesPlayed: 14,
          matchesWon: 11,
          matchesLost: 3,
          matchHistory: [
            {
              id: 'demo_m1',
              timestamp: new Date(Date.now() - 3600000).toISOString(),
              formattedDate: 'Oggi, 16:30',
              mode: 'p2p',
              isWinner: true,
              playerCommanderName: 'Aurelius',
              opponentCommanderName: 'Valeria',
              opponentName: 'Avversario_Online',
              turnCount: 6,
              actionsPerTurn: [2, 2, 3, 2, 1, 2],
              cardsPlayed: { totalCount: 8, summary: { 'Fante Corazzato': 3, 'Balestriere': 2, 'Giuramento Ancestrale': 1, 'Frantumare la Pietra': 2 } },
              logs: demoLogsMatch1
            },
            {
              id: 'demo_m2',
              timestamp: new Date(Date.now() - 86400000).toISOString(),
              formattedDate: 'Ieri, 14:15',
              mode: 'ai',
              isWinner: false,
              playerCommanderName: 'Aurelius',
              opponentCommanderName: 'Malakor',
              opponentName: 'IA Veterana',
              turnCount: 8,
              actionsPerTurn: [2, 1, 2, 2, 2, 1, 2, 1],
              cardsPlayed: { totalCount: 9, summary: { 'Sentinella': 4, 'Giuramento Ancestrale': 2 } },
              logs: demoLogsMatch1.slice(0, 15).concat(['[14:15:50] [T8 P2] [MORTE PEZZO] Comandante Aurelius abbattuto da Malakor.', '[14:15:51] [T8 P2] [FINE BATTAGLIA] SCONFITTA per Lord_Aurelius_99.'])
            }
          ],
          decks: { 'Mazzo Control': { commanderId: 'aurelius', cards: [] } },
          unlockedCommanders: ['aurelius', 'valeria'],
          isAdmin: false
        },
        {
          id: 'usr_demo_kaelen',
          username: 'Kaelen_Shadow',
          gold: 280,
          matchesPlayed: 7,
          matchesWon: 4,
          matchesLost: 3,
          matchHistory: [
            {
              id: 'demo_m3',
              timestamp: new Date(Date.now() - 7200000).toISOString(),
              formattedDate: 'Oggi, 15:10',
              mode: 'p2p',
              isWinner: true,
              playerCommanderName: 'Kaelen',
              opponentCommanderName: 'Garek',
              opponentName: 'Feirbran',
              turnCount: 5,
              actionsPerTurn: [2, 2, 2, 2, 1],
              cardsPlayed: { totalCount: 6, summary: { 'Chierico del Crepuscolo': 2, 'Spaccatura Terrestre': 2, 'Faglia Gravitazionale': 2 } },
              logs: demoLogsMatch3
            }
          ],
          decks: { 'Mazzo Marea': { commanderId: 'kaelen', cards: [] } },
          unlockedCommanders: ['kaelen'],
          isAdmin: true
        },
        {
          id: 'usr_demo_malakor',
          username: 'Re_Dei_NonMorti',
          gold: 920,
          matchesPlayed: 25,
          matchesWon: 20,
          matchesLost: 5,
          matchHistory: [
            {
              id: 'demo_m4',
              timestamp: new Date(Date.now() - 172800000).toISOString(),
              formattedDate: '2 giorni fa',
              mode: 'ai',
              isWinner: true,
              playerCommanderName: 'Malakor',
              opponentCommanderName: 'Vespera',
              opponentName: 'IA Facile',
              turnCount: 4,
              actionsPerTurn: [2, 2, 2, 1],
              cardsPlayed: { totalCount: 5, summary: { 'Guscio Esplosivo': 3, 'Rottame Semovente': 2 } },
              logs: demoLogsMatch1
            }
          ],
          decks: { 'Sciame Ceneri': { commanderId: 'malakor', cards: [] } },
          unlockedCommanders: ['malakor', 'morbida'],
          isAdmin: false
        }
      ];`;

if (!html.includes(targetDemoSeedOld)) {
  console.error('Target demo seed old not found!');
  process.exit(1);
}
html = html.replace(targetDemoSeedOld, newDemoSeed);
console.log('✅ Updated seedDemoAccountsForTesting with deep realistic event logs.');

// 5. WRAP executeSpellAction WITH DETAILED LOGS AND TRY/CATCH BUG DETECTION
const targetSpellExecStart = `      animateCardPlayed(card, () => {
        const target = battleState.grid[targetIdx];`;

const newSpellExecStart = `      animateCardPlayed(card, () => {
        try {
        const target = battleState.grid[targetIdx];
        let effectHandled = false;`;

if (!html.includes(targetSpellExecStart)) {
  console.error('Target spell exec start not found!');
  process.exit(1);
}
html = html.replace(targetSpellExecStart, newSpellExecStart);

const targetSpellExecEnd = `        if (isP2P && isOriginator) {
          sendNetMsg({ type: 'ACTION_SPELL', targetIdx, cardId, player });
        }

        clearHighlights();
        renderPieces();
        updateHUD();
        renderHand();
        checkWin();
      });`;

const newSpellExecEnd = `        } catch (spellErr) {
          logBattleEvent('BUG', \`ERRORE CRITICO / BUG rilevato durante l'attivazione di "\${card.name}": \${spellErr.message}\`);
          console.error("Bug in spell execution:", spellErr);
        }

        if (isP2P && isOriginator) {
          sendNetMsg({ type: 'ACTION_SPELL', targetIdx, cardId, player });
        }

        clearHighlights();
        renderPieces();
        updateHUD();
        renderHand();
        checkWin();
      });`;

if (!html.includes(targetSpellExecEnd)) {
  console.error('Target spell exec end not found!');
  process.exit(1);
}
html = html.replace(targetSpellExecEnd, newSpellExecEnd);
console.log('✅ Wrapped executeSpellAction with try/catch bug protection.');

// Restore CRLF if needed
if (isCRLF) {
  html = html.replace(/\n/g, '\r\n');
}

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');

console.log('🎉 Successfully applied comprehensive logging engine to index.html and crownfall.html! Final length:', html.length);
