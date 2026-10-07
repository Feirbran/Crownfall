const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');
const isCRLF = html.includes('\r\n');
html = html.replace(/\r\n/g, '\n');

// 1. GIVE modal-match-logs-viewer a higher z-index (95000) so it's always above modal-match-history
const targetModalViewerHeader = `  <!-- MODAL VISUALIZZATORE LOG PARTITA REGISTRATA -->
  <div id="modal-match-logs-viewer" class="battle-modal-backdrop" onclick="if(event.target===this) closeMatchLogsModal()">`;

const newModalViewerHeader = `  <!-- MODAL VISUALIZZATORE LOG PARTITA REGISTRATA -->
  <div id="modal-match-logs-viewer" class="battle-modal-backdrop" style="z-index: 95000;" onclick="if(event.target===this) closeMatchLogsModal()">`;

if (!html.includes(targetModalViewerHeader)) {
  console.error('Target modal viewer header not found!');
  process.exit(1);
}
html = html.replace(targetModalViewerHeader, newModalViewerHeader);
console.log('✅ Updated modal-match-logs-viewer z-index to 95000.');

// 2. FIX BUTTON IN renderMatchHistoryListForUser (line ~11960)
const targetBtnOld1 = `          <div class="match-card-actions">
            <button class="btn-log-view" onclick="openMatchLogsModalForUser(\${JSON.stringify(match.id)})">
              📜 Visualizza Log Partita (\${Array.isArray(match.logs) ? match.logs.length : 0})
            </button>
          </div>
        \`;
        container.appendChild(card);`;

const newBtnFix1 = `          <div class="match-card-actions">
            <button class="btn-log-view" data-match-id="\${escapeLobbyHtml(match.id)}" onclick="openMatchLogsModalForUser(this.getAttribute('data-match-id'))">
              📜 Visualizza Log Partita (\${Array.isArray(match.logs) ? match.logs.length : 0})
            </button>
          </div>
        \`;
        const logBtn = card.querySelector('.btn-log-view');
        if (logBtn) {
          logBtn.onclick = (e) => {
            e.stopPropagation();
            openMatchLogsModalForUser(match.id);
          };
        }
        container.appendChild(card);`;

if (!html.includes(targetBtnOld1)) {
  console.error('Target button 1 not found!');
  process.exit(1);
}
html = html.replace(targetBtnOld1, newBtnFix1);
console.log('✅ Fixed button 1 in renderMatchHistoryListForUser.');

// 3. FIX DUPLICATE/LEFTOVER BUTTON IN renderMatchHistoryList (line ~12330)
const targetBtnOld2 = `          <div class="match-card-actions">
            <button class="btn-log-view" onclick="openMatchLogsModal(\${JSON.stringify(match.id)})">
              📜 Visualizza Log Partita (\${Array.isArray(match.logs) ? match.logs.length : 0})
            </button>
          </div>
        \`;
        container.appendChild(card);`;

const newBtnFix2 = `          <div class="match-card-actions">
            <button class="btn-log-view" data-match-id="\${escapeLobbyHtml(match.id)}" onclick="openMatchLogsModalForUser(this.getAttribute('data-match-id'))">
              📜 Visualizza Log Partita (\${Array.isArray(match.logs) ? match.logs.length : 0})
            </button>
          </div>
        \`;
        const logBtn2 = card.querySelector('.btn-log-view');
        if (logBtn2) {
          logBtn2.onclick = (e) => {
            e.stopPropagation();
            openMatchLogsModalForUser(match.id);
          };
        }
        container.appendChild(card);`;

if (!html.includes(targetBtnOld2)) {
  console.error('Target button 2 not found!');
  process.exit(1);
}
html = html.replace(targetBtnOld2, newBtnFix2);
console.log('✅ Fixed button 2 in renderMatchHistoryList.');

// 4. ROBUST openMatchLogsModalForUser WITH FALLBACK SEARCH ACROSS ALL USERS
const targetFuncStart = `    function openMatchLogsModalForUser(matchId) {
      const u = adminUsersMap.get(currentInspectedUserId);
      if (!u) return;
      const history = u.matchHistory || [];
      const match = history.find(m => m.id === matchId);
      if (!match) return;`;

const newFuncStart = `    function openMatchLogsModalForUser(matchId) {
      if (!matchId) return;
      let u = adminUsersMap.get(currentInspectedUserId);
      let match = (u && u.matchHistory) ? u.matchHistory.find(m => m.id === matchId) : null;

      // Fallback 1: Cerca in tutti gli utenti di adminUsersMap
      if (!match) {
        for (const user of adminUsersMap.values()) {
          if (user.matchHistory) {
            const found = user.matchHistory.find(m => m.id === matchId);
            if (found) {
              u = user;
              match = found;
              currentInspectedUserId = user.id;
              break;
            }
          }
        }
      }

      // Fallback 2: Cerca nello stato utente attivo userState.matchHistory
      if (!match && typeof userState !== 'undefined' && Array.isArray(userState.matchHistory)) {
        match = userState.matchHistory.find(m => m.id === matchId);
        if (match) {
          u = { username: currentUser ? currentUser.username : 'Condottiero', matchHistory: userState.matchHistory };
        }
      }

      if (!match) {
        return showToast("Partita non trovata!");
      }
      if (!u) {
        u = { username: 'Condottiero' };
      }`;

if (!html.includes(targetFuncStart)) {
  console.error('Target function start not found!');
  process.exit(1);
}
html = html.replace(targetFuncStart, newFuncStart);

// Also alias openMatchLogsModal
const targetOldOpenMatchLogsModal = `    function openMatchLogsModal(matchId) {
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
    }`;

const newOpenMatchLogsModalAlias = `    function openMatchLogsModal(matchId) {
      openMatchLogsModalForUser(matchId);
    }`;

if (!html.includes(targetOldOpenMatchLogsModal)) {
  console.error('Target old openMatchLogsModal not found!');
  process.exit(1);
}
html = html.replace(targetOldOpenMatchLogsModal, newOpenMatchLogsModalAlias);
console.log('✅ Aliased openMatchLogsModal to openMatchLogsModalForUser.');

// Restore CRLF if needed
if (isCRLF) {
  html = html.replace(/\n/g, '\r\n');
}

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');

console.log('🎉 Successfully fixed Visualizza Log Partita click handler in index.html & crownfall.html! Final length:', html.length);
