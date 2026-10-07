const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');
const isCRLF = html.includes('\r\n');
html = html.replace(/\r\n/g, '\n');

// 1. REVISE modal-match-history HTML STRUCTURE
const targetModalOld = `  <!-- MODAL CRONOLOGIA PARTITE & STATISTICHE CONDOTTIERO -->
  <div id="modal-match-history" class="battle-modal-backdrop" onclick="if(event.target===this) closeMatchHistoryModal()">
    <div class="battle-modal-window" style="max-width: 920px;">
      <div class="battle-modal-header">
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
  </div>`;

const targetModalNew = `  <!-- MODAL CRONOLOGIA PARTITE & STATISTICHE CONDOTTIERO -->
  <div id="modal-match-history" class="battle-modal-backdrop" onclick="if(event.target===this) closeMatchHistoryModal()">
    <div class="battle-modal-window" style="max-width: 980px; width: 95%;">
      <div class="battle-modal-header">
        <div class="bmh-title-wrap">
          <span class="bmh-icon">👑</span>
          <div>
            <h3 class="bmh-title">PANNELLO AMMINISTRAZIONE & METADATI CONDOTTIERI</h3>
            <span class="bmh-subtitle" id="admin-panel-active-status">Accesso Super Admin autorizzato: gestione utenti, ruoli, azioni per turno e log integrali</span>
          </div>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn" style="padding:4px 8px; font-size:0.72rem; border-color:var(--border-frame); color:#ff7675;" onclick="revokeAdminAccess()" title="Blocca e disconnetti privilegi Admin">🔒 Blocca Admin</button>
          <button class="btn-close-modal" onclick="closeMatchHistoryModal()">Chiudi ✖</button>
        </div>
      </div>

      <!-- NAV BAR PRINCIPALE PANNELLO ADMIN (SCHEDA UTENTI vs SCHEDA PARTITE) -->
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; padding:10px 18px; background:#121522; border-bottom:1px solid var(--border-frame);">
        <div style="display:flex; gap:8px;">
          <button class="btn btn-gold" id="btn-admin-tab-users" onclick="switchAdminMainTab('users')" style="font-size:0.80rem; padding:6px 14px; font-weight:800;">
            👥 Tutti gli Utenti & Ruoli (<span id="admin-users-badge-count">0</span>)
          </button>
          <button class="btn" id="btn-admin-tab-matches" onclick="switchAdminMainTab('matches')" style="font-size:0.80rem; padding:6px 14px; font-weight:700; background:#1a1e2e;">
            📊 Dettaglio Partite & Log
          </button>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          <button class="btn" style="padding:5px 12px; font-size:0.74rem; background:#1d2130;" onclick="loadAllUsersForAdmin(true)" title="Ricarica lista account e ruoli da Supabase Cloud">🔄 Ricarica Cloud</button>
        </div>
      </div>

      <!-- VISTA 1: TUTTI GLI UTENTI & GESTIONE RUOLI -->
      <div id="admin-view-users" style="display:block;">
        <!-- METRICHE GLOBALI SERVER -->
        <div class="match-history-summary-grid">
          <div class="mhs-card">
            <div class="mhs-num" id="global-stat-users">0</div>
            <div class="mhs-lbl">Utenti Registrati</div>
          </div>
          <div class="mhs-card">
            <div class="mhs-num won" id="global-stat-admins">0</div>
            <div class="mhs-lbl">Amministratori 👑</div>
          </div>
          <div class="mhs-card">
            <div class="mhs-num" id="global-stat-matches">0</div>
            <div class="mhs-lbl">Partite Totali Server</div>
          </div>
          <div class="mhs-card">
            <div class="mhs-num" id="global-stat-winrate" style="color:var(--gold-primary);">0%</div>
            <div class="mhs-lbl">Winrate Medio Server</div>
          </div>
        </div>

        <!-- BARRA RICERCA E FILTRI UTENTI -->
        <div style="padding: 10px 18px; background: #0c0e17; border-bottom: 1px solid var(--border-frame); display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;">
          <div style="display: flex; gap: 8px; flex: 1; min-width: 260px;">
            <input type="text" id="admin-user-search-input" placeholder="🔍 Cerca utente per nome o ID..." oninput="renderAdminUsersTable()" style="width: 100%; padding: 7px 12px; background: #080910; border: 1px solid var(--border-frame); color: #fff; border-radius: 4px; font-size: 0.80rem;">
          </div>
          <div style="display: flex; gap: 8px;">
            <select id="admin-user-role-filter" onchange="renderAdminUsersTable()" style="padding: 7px 10px; background: #080910; border: 1px solid var(--border-frame); color: #edf0f8; border-radius: 4px; font-size: 0.78rem;">
              <option value="all">Tutti i Ruoli</option>
              <option value="admin">Solo Admin 👑</option>
              <option value="player">Solo Giocatori 👤</option>
            </select>
          </div>
        </div>

        <!-- CONTENITORE TABELLA / LISTA UTENTI -->
        <div id="admin-users-table-container" style="padding: 14px 18px; max-height: 52vh; overflow-y: auto; display: flex; flex-direction: column; gap: 10px;">
          <!-- Popolato dinamicamente da renderAdminUsersTable() -->
        </div>
      </div>

      <!-- VISTA 2: DETTAGLIO PARTITE & LOG DEL GIOCATORE SELEZIONATO -->
      <div id="admin-view-matches" style="display:none;">
        <div class="admin-selector-bar" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; padding:10px 18px; background:#0c0e17; border-bottom:1px solid var(--border-frame);">
          <div style="display:flex; align-items:center; gap:8px;">
            <button class="btn" style="padding:4px 10px; font-size:0.75rem;" onclick="switchAdminMainTab('users')">⬅ Torna a Tutti gli Utenti</button>
            <span style="font-size:0.76rem; color:var(--gold-primary); font-weight:800; text-transform:uppercase;">Condottiero:</span>
            <select id="admin-user-selector" onchange="onAdminSelectUser(this.value)" style="padding:6px 12px; background:#0a0b12; border:1px solid var(--border-gold); color:#edf0f8; border-radius:4px; font-size:0.80rem; font-weight:700;">
              <!-- Popolato dinamicamente -->
            </select>
          </div>
          <div style="display:flex; gap:8px;">
            <button class="btn btn-gold" style="padding:5px 12px; font-size:0.74rem;" onclick="exportSelectedUserJson()" title="Scarica lo storico completo dell'utente selezionato in formato JSON">💾 Esporta JSON</button>
          </div>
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
          <!-- Generato dinamicamente da renderMatchHistoryListForUser() -->
        </div>
      </div>
    </div>
  </div>`;

if (!html.includes(targetModalOld)) {
  console.error('Target modal old not found in index.html!');
  process.exit(1);
}
html = html.replace(targetModalOld, targetModalNew);
console.log('✅ modal-match-history HTML structure updated.');

// 2. REVISE saveCloudState to also record _adminRolesMap
const targetSaveOld = `              _unlockedCommanders: userState.unlockedCommanders,
              _isAdmin: (userState.isAdmin === true || (typeof isCurrentAccountAdmin === 'function' && isCurrentAccountAdmin())),
              _matchStats: {`;

const targetSaveNew = `              _unlockedCommanders: userState.unlockedCommanders,
              _isAdmin: (userState.isAdmin === true || (typeof isCurrentAccountAdmin === 'function' && isCurrentAccountAdmin())),
              _adminRolesMap: (typeof getAdminRolesMap === 'function' ? getAdminRolesMap() : {}),
              _matchStats: {`;

if (!html.includes(targetSaveOld)) {
  console.error('Target saveCloudState payload not found!');
  process.exit(1);
}
html = html.replace(targetSaveOld, targetSaveNew);
console.log('✅ saveCloudState updated with _adminRolesMap.');

// 3. REVISE ADMIN LOGIC JAVASCRIPT
const targetJsOldStart = `    // === GESTIONE PRIVILEGI ADMIN & ISPEZIONE STORICO ===
    const adminUsersMap = new Map();
    let currentInspectedUserId = null;
    let currentMatchLogsToCopy = "";
    let currentMatchHistoryFilter = "all";

    function isCurrentAccountAdmin() {`;

const targetJsOldEnd = `    function openMatchLogsModalForUser(matchId) {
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

const oldJsSlice = html.substring(html.indexOf(targetJsOldStart), html.indexOf(targetJsOldEnd) + targetJsOldEnd.length);

const newAdminJs = `    // === GESTIONE PRIVILEGI ADMIN & ISPEZIONE STORICO ===
    const adminUsersMap = new Map();
    let currentInspectedUserId = null;
    let currentMatchLogsToCopy = "";
    let currentMatchHistoryFilter = "all";
    let currentAdminActiveTab = "users"; // "users" o "matches"

    function getAdminRolesMap() {
      try {
        const raw = localStorage.getItem('crownfall_admin_roles_map');
        return raw ? JSON.parse(raw) : {};
      } catch (e) {
        return {};
      }
    }

    function saveAdminRolesMap(map) {
      try {
        localStorage.setItem('crownfall_admin_roles_map', JSON.stringify(map));
      } catch (e) {}
    }

    function isSuperAdminUser(u) {
      if (!u) return false;
      const superList = [
        'admin',
        'feirbran',
        'federico',
        'federiconavarra93@gmail.com',
        'feirbran@gmail.com',
        'admin@veridia.com'
      ];
      const emailLower = (u.email || '').toLowerCase();
      const userLower = (u.username || '').toLowerCase();
      return superList.some(s => emailLower.includes(s) || userLower === s);
    }

    function isCurrentAccountAdmin() {
      if (localStorage.getItem('crownfall_admin_auth') === 'true') return true;
      if (!currentUser) return false;
      if (currentUser.isAdmin === true || currentUser.role === 'admin') return true;
      if (userState && (userState.isAdmin === true || userState.role === 'admin')) return true;

      // Whitelist Super Admin
      if (isSuperAdminUser(currentUser)) return true;

      // Mappa ruoli dinamici
      const rolesMap = getAdminRolesMap();
      if (rolesMap[currentUser.id] === true) return true;
      if (currentUser.email && rolesMap[currentUser.email.toLowerCase()] === true) return true;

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
        if (userState) userState.isAdmin = true;
        if (currentUser) currentUser.isAdmin = true;
        saveCloudState();
        closeAdminAuthModal();
        updateAdminUIState();
        showToast("👑 Privilegi Amministratore autorizzati e salvati!");
        openAdminDashboardModal();
      } else {
        showToast("❌ Chiave Admin non valida!");
      }
    }

    function revokeAdminAccess() {
      localStorage.removeItem('crownfall_admin_auth');
      if (userState) userState.isAdmin = false;
      if (currentUser) currentUser.isAdmin = false;
      saveCloudState();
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

    function switchAdminMainTab(tabName) {
      currentAdminActiveTab = tabName;
      const viewUsers = document.getElementById('admin-view-users');
      const viewMatches = document.getElementById('admin-view-matches');
      const btnUsers = document.getElementById('btn-admin-tab-users');
      const btnMatches = document.getElementById('btn-admin-tab-matches');

      if (tabName === 'users') {
        if (viewUsers) viewUsers.style.display = 'block';
        if (viewMatches) viewMatches.style.display = 'none';
        if (btnUsers) {
          btnUsers.className = 'btn btn-gold';
          btnUsers.style.background = '';
        }
        if (btnMatches) {
          btnMatches.className = 'btn';
          btnMatches.style.background = '#1a1e2e';
        }
        renderAdminUsersTable();
      } else {
        if (viewUsers) viewUsers.style.display = 'none';
        if (viewMatches) viewMatches.style.display = 'block';
        if (btnUsers) {
          btnUsers.className = 'btn';
          btnUsers.style.background = '#1a1e2e';
        }
        if (btnMatches) {
          btnMatches.className = 'btn btn-gold';
          btnMatches.style.background = '';
        }
        if (currentInspectedUserId) {
          onAdminSelectUser(currentInspectedUserId);
        }
      }
    }

    async function loadAllUsersForAdmin(forceRefresh = false) {
      adminUsersMap.clear();
      const rolesMap = getAdminRolesMap();

      // 1. Aggiungi utente attualmente attivo
      const activeId = currentUser ? currentUser.id : 'current_user';
      const curIsAdmin = isCurrentAccountAdmin();
      adminUsersMap.set(activeId, {
        id: activeId,
        username: currentUser ? currentUser.username : 'Condottiero Attuale',
        email: currentUser ? currentUser.email : '',
        gold: userState.gold || 0,
        matchesPlayed: userState.matchesPlayed || 0,
        matchesWon: userState.matchesWon || 0,
        matchesLost: userState.matchesLost || 0,
        matchHistory: userState.matchHistory || [],
        decks: userState.decks,
        unlockedCommanders: userState.unlockedCommanders,
        isAdmin: curIsAdmin,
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
                const uAdmin = data.isAdmin === true || (data.collection && data.collection._isAdmin === true) || rolesMap[uId] === true;
                adminUsersMap.set(uId, {
                  id: uId,
                  username: 'Account Locale (' + uId.slice(0, 6) + ')',
                  email: '',
                  gold: data.gold || 0,
                  matchesPlayed: data.matchesPlayed || 0,
                  matchesWon: data.matchesWon || 0,
                  matchesLost: data.matchesLost || 0,
                  matchHistory: data.matchHistory || [],
                  decks: data.decks || {},
                  unlockedCommanders: data.unlockedCommanders || [],
                  isAdmin: uAdmin,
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
            // Sincronizza eventuali mappe ruoli salvate nei profili admin
            profiles.forEach(p => {
              if (p.collection && p.collection._adminRolesMap && typeof p.collection._adminRolesMap === 'object') {
                Object.assign(rolesMap, p.collection._adminRolesMap);
              }
            });
            saveAdminRolesMap(rolesMap);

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

              let pIsAdmin = (p.isAdmin === true || (p.collection && p.collection._isAdmin === true) || rolesMap[p.id] === true || isSuperAdminUser(p));
              if (rolesMap[p.id] === false && !isSuperAdminUser(p)) {
                pIsAdmin = false;
              }

              adminUsersMap.set(p.id, {
                id: p.id,
                username: p.username || 'Condottiero ' + p.id.slice(0, 5),
                email: p.email || '',
                gold: p.gold || 0,
                matchesPlayed: pPlayed,
                matchesWon: pWon,
                matchesLost: pLost,
                matchHistory: pHist,
                decks: p.decks || {},
                unlockedCommanders: p.unlockedCommanders || [],
                rawCollection: p.collection || {},
                isAdmin: pIsAdmin,
                isCurrent: (currentUser && p.id === currentUser.id)
              });
            });
            if (forceRefresh) showToast(\`🔄 Sincronizzati \${profiles.length} account dal Database Cloud!\`);
          }
        } catch (e) {
          console.warn("Errore fetch profili admin da Supabase:", e);
        }
      }

      // Calcola statistiche globali server
      let totalMatches = 0;
      let totalWon = 0;
      let totalAdmins = 0;
      adminUsersMap.forEach(u => {
        totalMatches += (u.matchesPlayed || 0);
        totalWon += (u.matchesWon || 0);
        if (u.isAdmin) totalAdmins++;
      });
      const avgRate = totalMatches > 0 ? Math.round((totalWon / totalMatches) * 100) : 0;

      const gUsers = document.getElementById('global-stat-users');
      const gAdmins = document.getElementById('global-stat-admins');
      const gMatches = document.getElementById('global-stat-matches');
      const gWinrate = document.getElementById('global-stat-winrate');
      const badgeCount = document.getElementById('admin-users-badge-count');

      if (gUsers) gUsers.textContent = adminUsersMap.size;
      if (gAdmins) gAdmins.textContent = totalAdmins;
      if (gMatches) gMatches.textContent = totalMatches;
      if (gWinrate) gWinrate.textContent = avgRate + '%';
      if (badgeCount) badgeCount.textContent = adminUsersMap.size;

      // Popola il selettore rapido nella vista match
      const sel = document.getElementById('admin-user-selector');
      if (sel) {
        sel.innerHTML = '';
        adminUsersMap.forEach((u, uId) => {
          const opt = document.createElement('option');
          opt.value = uId;
          opt.textContent = \`\${u.isCurrent ? '⭐ [TU] ' : (u.isAdmin ? '👑 [ADMIN] ' : '👤 ')}\${u.username} (\${u.matchesPlayed} match, \${u.gold} 🪙)\`;
          sel.appendChild(opt);
        });

        if (!currentInspectedUserId || !adminUsersMap.has(currentInspectedUserId)) {
          currentInspectedUserId = activeId;
        }
        sel.value = currentInspectedUserId;
      }

      // Aggiorna sottotitolo pannello admin con utente attivo
      const statusSub = document.getElementById('admin-panel-active-status');
      if (statusSub) {
        const myName = currentUser ? currentUser.username : 'Condottiero';
        const myMail = (currentUser && currentUser.email) ? \` (\${currentUser.email})\` : '';
        statusSub.innerHTML = \`👑 Connesso come Super Admin: <strong>\${escapeLobbyHtml(myName)}\${escapeLobbyHtml(myMail)}</strong> • Gestione globale utenti e partite\`;
      }

      // Renderizza la tabella utenti
      renderAdminUsersTable();
      if (currentInspectedUserId) {
        onAdminSelectUser(currentInspectedUserId);
      }
    }

    function renderAdminUsersTable() {
      const container = document.getElementById('admin-users-table-container');
      if (!container) return;
      container.innerHTML = '';

      const searchInput = document.getElementById('admin-user-search-input');
      const filterTerm = searchInput ? searchInput.value.trim().toLowerCase() : '';

      const roleSelect = document.getElementById('admin-user-role-filter');
      const roleFilter = roleSelect ? roleSelect.value : 'all';

      const usersList = Array.from(adminUsersMap.values());
      const filtered = usersList.filter(u => {
        if (filterTerm) {
          const matchesName = (u.username || '').toLowerCase().includes(filterTerm);
          const matchesId = (u.id || '').toLowerCase().includes(filterTerm);
          const matchesEmail = (u.email || '').toLowerCase().includes(filterTerm);
          if (!matchesName && !matchesId && !matchesEmail) return false;
        }
        if (roleFilter === 'admin' && !u.isAdmin) return false;
        if (roleFilter === 'player' && u.isAdmin) return false;
        return true;
      });

      if (filtered.length === 0) {
        container.innerHTML = \`
          <div style="text-align:center; padding:32px 16px; color:var(--text-muted); font-size:0.88rem;">
            <div style="font-size:2rem; margin-bottom:8px;">🔍</div>
            Nessun utente trovato con i filtri attuali.
          </div>
        \`;
        return;
      }

      filtered.forEach(u => {
        const rate = (u.matchesPlayed > 0) ? Math.round(((u.matchesWon || 0) / u.matchesPlayed) * 100) : 0;
        const isSuper = isSuperAdminUser(u);

        const row = document.createElement('div');
        row.style.background = '#131624';
        row.style.border = '1px solid rgba(255,255,255,0.08)';
        row.style.borderLeft = u.isAdmin ? '4px solid var(--gold-primary)' : '4px solid #57606f';
        row.style.borderRadius = '6px';
        row.style.padding = '12px 16px';
        row.style.display = 'flex';
        row.style.justifyContent = 'space-between';
        row.style.alignItems = 'center';
        row.style.flexWrap = 'wrap';
        row.style.gap = '12px';

        row.innerHTML = \`
          <div style="display:flex; align-items:center; gap:12px; min-width:240px;">
            <div style="font-size:1.8rem;">\${u.isAdmin ? '👑' : '👤'}</div>
            <div>
              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <span style="font-weight:800; font-size:0.92rem; color:#fff;">\${escapeLobbyHtml(u.username)}</span>
                \${u.isCurrent ? '<span style="background:rgba(229,185,88,0.2); color:var(--gold-primary); border:1px solid var(--border-gold); font-size:0.65rem; padding:1px 6px; border-radius:3px; font-weight:800;">⭐ TU (SESSIONE ATTIVA)</span>' : ''}
                <span style="background:\${u.isAdmin ? 'rgba(229,185,88,0.2)' : 'rgba(255,255,255,0.08)'}; color:\${u.isAdmin ? 'var(--gold-primary)' : '#9bb1cf'}; font-size:0.68rem; padding:2px 7px; border-radius:4px; font-weight:700; text-transform:uppercase;">
                  \${u.isAdmin ? '👑 ADMIN' : '👤 GIOCATORE'}
                </span>
              </div>
              <div style="font-size:0.72rem; color:var(--text-muted); margin-top:3px;">
                ID: <code style="color:#cfd4e8;">\${u.id.length > 16 ? u.id.slice(0, 8) + '...' + u.id.slice(-6) : u.id}</code> • 🪙 \${u.gold || 0} Oro • 🃏 \${Object.keys(u.decks || {}).length} Mazzi
              </div>
            </div>
          </div>

          <div style="display:flex; gap:18px; align-items:center; font-size:0.78rem;">
            <div>
              <span style="color:var(--text-muted); font-size:0.70rem; text-transform:uppercase; display:block;">Partite</span>
              <strong>\${u.matchesPlayed || 0}</strong> <span style="color:#2ecc71;">(\${u.matchesWon || 0} V)</span> / <span style="color:#e74c3c;">(\${u.matchesLost || 0} P)</span>
            </div>
            <div>
              <span style="color:var(--text-muted); font-size:0.70rem; text-transform:uppercase; display:block;">Winrate</span>
              <strong style="color:\${rate >= 50 ? '#2ecc71' : '#e74c3c'};">\${rate}%</strong>
            </div>
          </div>

          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <button class="btn btn-gold" style="padding:6px 14px; font-size:0.76rem;" onclick="adminInspectUser('\${u.id}')" title="Apri tutte le partite, i turni e i log completi di questo giocatore">
              📊 Ispeziona Partite (\${u.matchesPlayed || 0})
            </button>
            \${isSuper ? \`
              <span style="font-size:0.70rem; color:var(--gold-primary); font-weight:700; padding:4px 8px; border:1px solid rgba(229,185,88,0.3); border-radius:4px;" title="Super Admin di sistema inamovibile">
                👑 SUPER ADMIN
              </span>
            \` : \`
              <button class="btn" style="padding:6px 10px; font-size:0.74rem; \${u.isAdmin ? 'color:#ff7675; border-color:rgba(231,76,60,0.5);' : 'color:var(--gold-primary); border-color:var(--border-gold);'}" onclick="toggleUserAdminRole('\${u.id}')" title="\${u.isAdmin ? 'Rimuovi privilegi di amministratore' : 'Concedi privilegi di amministratore'}">
                \${u.isAdmin ? '👤 Revoca Admin' : '👑 Rendi Admin'}
              </button>
            \`}
            <button class="btn" style="padding:6px 9px; font-size:0.74rem; background:#191d2c;" onclick="exportSingleUserJson('\${u.id}')" title="Esporta JSON completo per \${escapeLobbyHtml(u.username)}">
              💾 JSON
            </button>
          </div>
        \`;
        container.appendChild(row);
      });
    }

    function adminInspectUser(userId) {
      currentInspectedUserId = userId;
      const sel = document.getElementById('admin-user-selector');
      if (sel) sel.value = userId;
      onAdminSelectUser(userId);
      switchAdminMainTab('matches');
    }

    async function toggleUserAdminRole(userId) {
      const u = adminUsersMap.get(userId);
      if (!u) return showToast("Utente non trovato!");

      if (isSuperAdminUser(u)) {
        return alert("⚠️ Questo utente è un Super Admin di sistema configurato nel codice sorgente e non può essere degradato.");
      }

      const newAdminStatus = !u.isAdmin;
      u.isAdmin = newAdminStatus;

      // Aggiorna registro ruoli locale
      const rolesMap = getAdminRolesMap();
      rolesMap[userId] = newAdminStatus;
      if (u.email) rolesMap[u.email.toLowerCase()] = newAdminStatus;
      saveAdminRolesMap(rolesMap);

      // Se è l'utente corrente in sessione, aggiorna lo stato locale
      if (currentUser && currentUser.id === userId) {
        currentUser.isAdmin = newAdminStatus;
        if (userState) userState.isAdmin = newAdminStatus;
        updateAdminUIState();
      }

      // Sincronizza sul Cloud DB
      if (sbClient) {
        try {
          // 1. Prova aggiornamento diretto sul profilo del giocatore
          await sbClient.from('profiles').update({
            collection: {
              ...(u.rawCollection || {}),
              _isAdmin: newAdminStatus
            }
          }).eq('id', userId);
        } catch (e) {
          console.warn("Aggiornamento diretto profilo saltato:", e);
        }

        // 2. Salva nel registro ruoli dell'admin corrente per sincronizzazione globale
        try {
          if (userState) {
            userState._adminRolesMap = rolesMap;
          }
          await saveCloudState();
        } catch (e) {}
      }

      renderAdminUsersTable();

      // Ricalcola conteggi admin
      let totalAdmins = 0;
      adminUsersMap.forEach(usr => { if (usr.isAdmin) totalAdmins++; });
      const gAdmins = document.getElementById('global-stat-admins');
      if (gAdmins) gAdmins.textContent = totalAdmins;

      if (newAdminStatus) {
        showToast(\`👑 \${u.username} è stato promosso ad AMMINISTRATORE!\`);
      } else {
        showToast(\`👤 Privilegi Admin revocati per \${u.username}.\`);
      }
    }

    function exportSingleUserJson(userId) {
      const u = adminUsersMap.get(userId);
      if (!u) return showToast("Utente non trovato!");
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(u, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", \`crownfall_\${u.username.replace(/[^a-zA-Z0-9]/g, '_')}_profile.json\`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showToast(\`💾 File JSON di \${u.username} esportato con successo!\`);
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
      switchAdminMainTab('users');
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
    }`;

if (!oldJsSlice || oldJsSlice.length < 50) {
  console.error('Target JS slice not found properly!');
  process.exit(1);
}

html = html.replace(oldJsSlice, newAdminJs);
console.log('✅ Admin management JS replaced successfully.');

// Restore CRLF if needed
if (isCRLF) {
  html = html.replace(/\n/g, '\r\n');
}

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');

console.log('🎉 Successfully upgraded Admin Dashboard in index.html & crownfall.html! Final length:', html.length);
