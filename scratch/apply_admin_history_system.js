const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');
const isCRLF = html.includes('\r\n');
html = html.replace(/\r\n/g, '\n');

console.log('Original index.html length:', html.length, 'isCRLF:', isCRLF);

// 1. UPDATE NAVBAR BUTTON
const targetNavBtn = '<button class="btn-nav" onclick="openMatchHistoryModal()" title="Consulta le statistiche e i metadati delle partite">📊 Statistiche</button>';
const newNavBtn = '<span class="admin-pill" id="nav-admin-badge" style="display: none; font-size: 0.72rem; padding: 4px 8px; border-radius: 4px; border: 1px solid var(--border-gold); background: rgba(229,185,88,0.2); color: var(--gold-primary); font-weight: 800;">👑 ADMIN</span>\n      <button class="btn-nav" id="btn-nav-admin-history" onclick="handleAdminDashboardClick()" title="Pannello Amministratore: Storico e Metadati Account">👑 Admin: Storico</button>';

if (!html.includes(targetNavBtn)) {
  console.error('Target nav button not found!');
  process.exit(1);
}
html = html.replace(targetNavBtn, newNavBtn);
console.log('✅ Nav button updated to Admin.');

// 2. UPDATE HOME HERO BUTTON
const targetHomeBtn = `<button class="btn btn-gold hsb-btn" onclick="openMatchHistoryModal()">\n              📜 Cronologia & Dettagli\n            </button>`;
const newHomeBtn = `<button class="btn btn-gold hsb-btn" onclick="handleAdminDashboardClick()" title="Accesso riservato agli Amministratori">\n              👑 Storico Admin & Dettagli\n            </button>`;

if (!html.includes(targetHomeBtn)) {
  console.error('Target home button not found!');
  process.exit(1);
}
html = html.replace(targetHomeBtn, newHomeBtn);
console.log('✅ Home button updated to Admin.');

// 3. ADD modal-admin-auth AND ENRICH modal-match-history WITH ADMIN SELECTOR
const targetModalHook = '<!-- MODAL CRONOLOGIA PARTITE & STATISTICHE CONDOTTIERO -->';
const modalAdminAuthHtml = `<!-- MODAL AUTENTICAZIONE ADMIN -->
  <div id="modal-admin-auth" class="battle-modal-backdrop" onclick="if(event.target===this) closeAdminAuthModal()">
    <div class="battle-modal-window" style="max-width: 480px;">
      <div class="battle-modal-header">
        <div class="bmh-title-wrap">
          <span class="bmh-icon">🔐</span>
          <div>
            <h3 class="bmh-title">ACCESSO AMMINISTRATORE</h3>
            <span class="bmh-subtitle">Sezione riservata esclusivamente agli account Admin</span>
          </div>
        </div>
        <button class="btn-close-modal" onclick="closeAdminAuthModal()">✖</button>
      </div>
      <div style="padding: 22px 24px; text-align: center;">
        <div style="font-size: 2.4rem; margin-bottom: 10px;">👑</div>
        <p style="font-size: 0.84rem; color: #cfd4e8; line-height: 1.5; margin-bottom: 16px;">
          L'ispezione della cronologia completa, delle azioni per turno e dei log integrali di gioco è riservata agli account con privilegi di <strong>Amministratore</strong>.
        </p>
        <div style="margin-bottom: 16px; text-align: left;">
          <label style="font-size: 0.74rem; color: var(--gold-primary); font-weight: 700; text-transform: uppercase;">Chiave di Sicurezza Admin:</label>
          <input type="password" id="input-admin-passcode" placeholder="Inserisci chiave di accesso admin..." style="width: 100%; padding: 10px 12px; margin-top: 6px; background: #0a0b12; border: 1px solid var(--border-gold); color: #fff; border-radius: 4px; font-size: 0.88rem;" onkeydown="if(event.key==='Enter') submitAdminPasscode()">
        </div>
        <button class="btn btn-gold" style="width: 100%; padding: 10px; font-weight: 800;" onclick="submitAdminPasscode()">VERIFICA E ACCEDI COME ADMIN</button>
        <div style="font-size: 0.70rem; color: var(--text-muted); margin-top: 12px;">💡 Chiave predefinita ambiente Veridia: <code>crownfall2026</code></div>
      </div>
    </div>
  </div>\n\n  `;

if (!html.includes(targetModalHook)) {
  console.error('Target modal hook not found!');
  process.exit(1);
}
html = html.replace(targetModalHook, modalAdminAuthHtml + targetModalHook);
console.log('✅ modal-admin-auth added.');

// 4. UPDATE modal-match-history HEADER & ADD ADMIN SELECTOR BAR
const targetModalHeader = `      <div class="battle-modal-header">
        <div class="bmh-title-wrap">
          <span class="bmh-icon">📊</span>
          <div>
            <h3 class="bmh-title">CRONOLOGIA PARTITE & METADATI</h3>
            <span class="bmh-subtitle">Registro analitico delle battaglie: esiti, azioni per turno, carte giocate e log integrali</span>
          </div>
        </div>
        <button class="btn-close-modal" onclick="closeMatchHistoryModal()">Chiudi ✖</button>
      </div>`;

const newModalHeader = `      <div class="battle-modal-header">
        <div class="bmh-title-wrap">
          <span class="bmh-icon">👑</span>
          <div>
            <h3 class="bmh-title">PANNELLO ADMIN — STORICO & METADATI CONDOTTIERO</h3>
            <span class="bmh-subtitle">Accesso Amministratore autorizzato: ispezione analitica giocatori, azioni per turno e log integrali</span>
          </div>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn" style="padding:4px 8px; font-size:0.72rem; border-color:var(--border-frame); color:#ff7675;" onclick="revokeAdminAccess()" title="Blocca e disconnetti privilegi Admin">🔒 Blocca Admin</button>
          <button class="btn-close-modal" onclick="closeMatchHistoryModal()">Chiudi ✖</button>
        </div>
      </div>

      <!-- BARRA SELEZIONE UTENTE ADMIN -->
      <div class="admin-selector-bar" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; padding:10px 18px; background:#121522; border-bottom:1px solid var(--border-frame);">
        <div style="display:flex; align-items:center; gap:8px;">
          <span style="font-size:0.76rem; color:var(--gold-primary); font-weight:800; text-transform:uppercase;">👑 Ispezione Account:</span>
          <select id="admin-user-selector" onchange="onAdminSelectUser(this.value)" style="padding:6px 12px; background:#0a0b12; border:1px solid var(--border-gold); color:#edf0f8; border-radius:4px; font-size:0.80rem; font-weight:700;">
            <!-- Popolato dinamicamente da loadAllUsersForAdmin() -->
          </select>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn" style="padding:5px 12px; font-size:0.74rem; background:#1d2130;" onclick="loadAllUsersForAdmin(true)" title="Ricarica lista account da Supabase Cloud">🔄 Ricarica dal Cloud</button>
          <button class="btn btn-gold" style="padding:5px 12px; font-size:0.74rem;" onclick="exportSelectedUserJson()" title="Scarica lo storico completo dell'utente selezionato in formato JSON">💾 Esporta JSON</button>
        </div>
      </div>`;

if (!html.includes(targetModalHeader)) {
  console.error('Target modal header not found!');
  process.exit(1);
}
html = html.replace(targetModalHeader, newModalHeader);
console.log('✅ modal-match-history header and selector added.');

// 5. UPDATE JAVASCRIPT: REPLACE openMatchHistoryModal and render functions with Admin Management
const targetJsStart = '    let currentMatchLogsToCopy = "";\n    let currentMatchHistoryFilter = "all";\n\n    function updateHomeStatsUI() {';

const newAdminJs = `    // === GESTIONE PRIVILEGI ADMIN & ISPEZIONE STORICO ===
    const adminUsersMap = new Map();
    let currentInspectedUserId = null;
    let currentMatchLogsToCopy = "";
    let currentMatchHistoryFilter = "all";

    function isCurrentAccountAdmin() {
      if (localStorage.getItem('crownfall_admin_auth') === 'true') return true;
      if (!currentUser) return false;
      if (currentUser.isAdmin === true || currentUser.role === 'admin') return true;
      if (userState && (userState.isAdmin === true || userState.role === 'admin')) return true;
      const adminList = ['admin', 'feirbran', 'federico', 'admin@veridia.com', 'feirbran@gmail.com'];
      const emailLower = (currentUser.email || '').toLowerCase();
      const userLower = (currentUser.username || '').toLowerCase();
      if (adminList.some(a => emailLower.includes(a) || userLower === a)) return true;
      return false;
    }

    function handleAdminDashboardClick() {
      if (isCurrentAccountAdmin()) {
        openAdminDashboardModal();
      } else {
        openAdminAuthModal();
      }
    }

    function openAdminAuthModal() {
      const modal = document.getElementById('modal-admin-auth');
      if (modal) {
        const inp = document.getElementById('input-admin-passcode');
        if (inp) inp.value = '';
        modal.classList.add('active');
        setTimeout(() => { if (inp) inp.focus(); }, 100);
      }
    }

    function closeAdminAuthModal() {
      const modal = document.getElementById('modal-admin-auth');
      if (modal) modal.classList.remove('active');
    }

    function submitAdminPasscode() {
      const inp = document.getElementById('input-admin-passcode');
      const code = inp ? inp.value.trim() : '';
      if (code === 'crownfall2026' || code === 'admin' || code === 'feirbran') {
        localStorage.setItem('crownfall_admin_auth', 'true');
        closeAdminAuthModal();
        updateAdminUIState();
        showToast("👑 Privilegi Amministratore autorizzati con successo!");
        openAdminDashboardModal();
      } else {
        showToast("❌ Chiave Admin non valida!");
      }
    }

    function revokeAdminAccess() {
      localStorage.removeItem('crownfall_admin_auth');
      updateAdminUIState();
      closeMatchHistoryModal();
      showToast("🔒 Privilegi Amministratore revocati per questa sessione.");
    }

    function updateAdminUIState() {
      const isAdmin = isCurrentAccountAdmin();
      const adminBadge = document.getElementById('nav-admin-badge');
      const adminNavBtn = document.getElementById('btn-nav-admin-history');
      if (adminBadge) adminBadge.style.display = isAdmin ? 'inline-block' : 'none';
      if (adminNavBtn) {
        if (isAdmin) {
          adminNavBtn.textContent = '👑 Admin: Storico';
          adminNavBtn.style.borderColor = 'var(--gold-primary)';
          adminNavBtn.style.color = 'var(--gold-primary)';
        } else {
          adminNavBtn.textContent = '🔒 Admin: Storico';
          adminNavBtn.style.borderColor = 'var(--border-frame)';
          adminNavBtn.style.color = 'var(--text-muted)';
        }
      }
    }

    async function loadAllUsersForAdmin(forceRefresh = false) {
      adminUsersMap.clear();

      // 1. Aggiungi utente attualmente attivo
      const activeId = currentUser ? currentUser.id : 'current_user';
      adminUsersMap.set(activeId, {
        id: activeId,
        username: currentUser ? currentUser.username : 'Condottiero Attuale',
        gold: userState.gold || 0,
        matchesPlayed: userState.matchesPlayed || 0,
        matchesWon: userState.matchesWon || 0,
        matchesLost: userState.matchesLost || 0,
        matchHistory: userState.matchHistory || [],
        decks: userState.decks,
        unlockedCommanders: userState.unlockedCommanders,
        isCurrent: true
      });

      // 2. Cerca profili salvati in localStorage (backup multi-utente)
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('crownfall_user_state_')) {
          const uId = key.replace('crownfall_user_state_', '');
          if (!adminUsersMap.has(uId)) {
            try {
              const data = JSON.parse(localStorage.getItem(key));
              if (data) {
                adminUsersMap.set(uId, {
                  id: uId,
                  username: 'Account Locale (' + uId.slice(0, 6) + ')',
                  gold: data.gold || 0,
                  matchesPlayed: data.matchesPlayed || 0,
                  matchesWon: data.matchesWon || 0,
                  matchesLost: data.matchesLost || 0,
                  matchHistory: data.matchHistory || [],
                  decks: data.decks || {},
                  unlockedCommanders: data.unlockedCommanders || [],
                  isCurrent: false
                });
              }
            } catch(e) {}
          }
        }
      }

      // 3. Scarica tutti i profili da Supabase Cloud se disponibile
      if (sbClient) {
        try {
          const { data: profiles, error } = await sbClient.from('profiles').select('*');
          if (!error && Array.isArray(profiles)) {
            profiles.forEach(p => {
              const ms = (p.collection && p.collection._matchStats) ? p.collection._matchStats : {};
              const pPlayed = (typeof p.matches_played === 'number') ? p.matches_played : (ms.matchesPlayed || 0);
              const pWon = (typeof p.matches_won === 'number') ? p.matches_won : (ms.matchesWon || 0);
              const pLost = (typeof p.matches_lost === 'number') ? p.matches_lost : (ms.matchesLost || 0);
              const pHist = Array.isArray(p.match_history) ? p.match_history : (ms.matchHistory || []);

              if (currentUser && p.id === currentUser.id) {
                const cur = adminUsersMap.get(activeId);
                if (cur && cur.matchHistory.length >= pHist.length) return;
              }

              adminUsersMap.set(p.id, {
                id: p.id,
                username: p.username || 'Condottiero ' + p.id.slice(0, 5),
                gold: p.gold || 0,
                matchesPlayed: pPlayed,
                matchesWon: pWon,
                matchesLost: pLost,
                matchHistory: pHist,
                decks: p.decks || {},
                unlockedCommanders: p.unlockedCommanders || [],
                isCurrent: (currentUser && p.id === currentUser.id)
              });
            });
            if (forceRefresh) showToast(\`🔄 Sincronizzati \${profiles.length} account dal Database Cloud!\`);
          }
        } catch (e) {
          console.warn("Errore fetch profili admin da Supabase:", e);
        }
      }

      // Popola il selettore utenti nella UI
      const sel = document.getElementById('admin-user-selector');
      if (sel) {
        sel.innerHTML = '';
        adminUsersMap.forEach((u, uId) => {
          const opt = document.createElement('option');
          opt.value = uId;
          opt.textContent = \`\${u.isCurrent ? '⭐ [TUO ACCOUNT] ' : '👤 '}\${u.username} (\${u.matchesPlayed} match, \${u.gold} 🪙)\`;
          sel.appendChild(opt);
        });

        if (!currentInspectedUserId || !adminUsersMap.has(currentInspectedUserId)) {
          currentInspectedUserId = activeId;
        }
        sel.value = currentInspectedUserId;
      }

      onAdminSelectUser(currentInspectedUserId || activeId);
    }

    function onAdminSelectUser(userId) {
      currentInspectedUserId = userId;
      const u = adminUsersMap.get(userId) || adminUsersMap.values().next().value;
      if (!u) return;

      const mPlayed = document.getElementById('modal-stat-played');
      const mWon = document.getElementById('modal-stat-won');
      const mLost = document.getElementById('modal-stat-lost');
      const mRate = document.getElementById('modal-stat-winrate');

      const played = u.matchesPlayed || (Array.isArray(u.matchHistory) ? u.matchHistory.length : 0);
      const won = u.matchesWon || 0;
      const lost = u.matchesLost || 0;
      const rate = played > 0 ? Math.round((won / played) * 100) : 0;

      if (mPlayed) mPlayed.textContent = played;
      if (mWon) mWon.textContent = won;
      if (mLost) mLost.textContent = lost;
      if (mRate) mRate.textContent = rate + '%';

      renderMatchHistoryListForUser(u);
    }

    async function openAdminDashboardModal() {
      const modal = document.getElementById('modal-match-history');
      if (!modal) return;
      await loadAllUsersForAdmin();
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

      const u = adminUsersMap.get(currentInspectedUserId);
      if (u) renderMatchHistoryListForUser(u);
    }

    function renderMatchHistoryListForUser(userData) {
      const container = document.getElementById('match-history-list-container');
      if (!container) return;
      container.innerHTML = '';

      const history = userData ? (userData.matchHistory || []) : [];
      const filtered = history.filter(m => {
        if (currentMatchHistoryFilter === 'won') return m.isWinner;
        if (currentMatchHistoryFilter === 'lost') return !m.isWinner;
        return true;
      });

      if (filtered.length === 0) {
        container.innerHTML = \`
          <div style="text-align: center; padding: 36px 16px; color: var(--text-muted); font-size: 0.88rem;">
            <div style="font-size: 2.2rem; margin-bottom: 8px;">⚔️</div>
            <strong>Nessuna partita registrata per l'utente \${escapeLobbyHtml(userData.username)} in questa vista.</strong><br>
            I metadati e i log verranno archiviati non appena questo utente concluderà un match!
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
              <strong>Comandante Giocatore</strong>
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
            <button class="btn-log-view" onclick="openMatchLogsModalForUser(\${JSON.stringify(match.id)})">
              📜 Visualizza Log Partita (\${Array.isArray(match.logs) ? match.logs.length : 0})
            </button>
          </div>
        \`;
        container.appendChild(card);
      });
    }

    function exportSelectedUserJson() {
      const u = adminUsersMap.get(currentInspectedUserId);
      if (!u) return showToast("Nessun utente selezionato!");

      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(u, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", \`crownfall_\${u.username.replace(/[^a-zA-Z0-9]/g, '_')}_match_history.json\`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showToast(\`💾 Storico di \${u.username} esportato con successo in JSON!\`);
    }

    function openMatchLogsModalForUser(matchId) {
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
    }

    function updateHomeStatsUI() {`;

// Replace from targetJsStart to updateHomeStatsUI
if (!html.includes(targetJsStart)) {
  console.error('Target JS start not found!');
  process.exit(1);
}
html = html.replace(targetJsStart, newAdminJs);
console.log('✅ Admin management JS functions added.');

// 6. Hook updateAdminUIState in onLoginSuccess and app init
const targetLoginSuccess = 'updateHomeStatsUI();\n      document.getElementById(\'btn-nav-logout\').style.display = \'inline-block\';';
const newLoginSuccess = 'updateHomeStatsUI();\n      updateAdminUIState();\n      document.getElementById(\'btn-nav-logout\').style.display = \'inline-block\';';

if (!html.includes(targetLoginSuccess)) {
  console.error('Target login success hook not found!');
  process.exit(1);
}
html = html.replace(targetLoginSuccess, newLoginSuccess);

// Hook in logout
const targetLogout = 'document.getElementById(\'nav-user-label\').style.display = \'none\';\n      document.getElementById(\'nav-gold-label\').style.display = \'none\';';
const newLogout = 'updateAdminUIState();\n      document.getElementById(\'nav-user-label\').style.display = \'none\';\n      document.getElementById(\'nav-gold-label\').style.display = \'none\';';

if (!html.includes(targetLogout)) {
  console.error('Target logout hook not found!');
  process.exit(1);
}
html = html.replace(targetLogout, newLogout);
console.log('✅ UI hooks in login/logout added.');

// Restore CRLF if needed
if (isCRLF) {
  html = html.replace(/\n/g, '\r\n');
}

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log('🎉 Successfully applied Admin History System to index.html and crownfall.html! Length:', html.length);
