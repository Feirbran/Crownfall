const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');
const isCRLF = html.includes('\r\n');
html = html.replace(/\r\n/g, '\n');

// 1. UPDATE normalizeUserState to restore isAdmin from collection._isAdmin
const targetNorm = `      if (state.collection && state.collection._matchStats) {
        const ms = state.collection._matchStats;
        if (typeof ms.matchesPlayed === 'number' && state.matchesPlayed === 0) state.matchesPlayed = ms.matchesPlayed;
        if (typeof ms.matchesWon === 'number' && state.matchesWon === 0) state.matchesWon = ms.matchesWon;
        if (typeof ms.matchesLost === 'number' && state.matchesLost === 0) state.matchesLost = ms.matchesLost;
        if (Array.isArray(ms.matchHistory) && state.matchHistory.length === 0) state.matchHistory = ms.matchHistory;
      }`;

const newNorm = `      if (state.collection && state.collection._matchStats) {
        const ms = state.collection._matchStats;
        if (typeof ms.matchesPlayed === 'number' && state.matchesPlayed === 0) state.matchesPlayed = ms.matchesPlayed;
        if (typeof ms.matchesWon === 'number' && state.matchesWon === 0) state.matchesWon = ms.matchesWon;
        if (typeof ms.matchesLost === 'number' && state.matchesLost === 0) state.matchesLost = ms.matchesLost;
        if (Array.isArray(ms.matchHistory) && state.matchHistory.length === 0) state.matchHistory = ms.matchHistory;
      }

      if (state.collection && (state.collection._isAdmin === true || state.collection.isAdmin === true)) {
        state.isAdmin = true;
      }`;

if (!html.includes(targetNorm)) {
  console.error('Target normalizeUserState not found!');
  process.exit(1);
}
html = html.replace(targetNorm, newNorm);
console.log('✅ normalizeUserState updated.');

// 2. UPDATE saveCloudState to persist _isAdmin
const targetSave = `            collection: {
              ...userState.collection,
              _unlockedCommanders: userState.unlockedCommanders,
              _matchStats: {
                matchesPlayed: userState.matchesPlayed || 0,
                matchesWon: userState.matchesWon || 0,
                matchesLost: userState.matchesLost || 0,
                matchHistory: userState.matchHistory || []
              }
            },`;

const newSave = `            collection: {
              ...userState.collection,
              _unlockedCommanders: userState.unlockedCommanders,
              _isAdmin: (userState.isAdmin === true || (typeof isCurrentAccountAdmin === 'function' && isCurrentAccountAdmin())),
              _matchStats: {
                matchesPlayed: userState.matchesPlayed || 0,
                matchesWon: userState.matchesWon || 0,
                matchesLost: userState.matchesLost || 0,
                matchHistory: userState.matchHistory || []
              }
            },`;

if (!html.includes(targetSave)) {
  console.error('Target saveCloudState not found!');
  process.exit(1);
}
html = html.replace(targetSave, newSave);
console.log('✅ saveCloudState updated.');

// 3. UPDATE onLoginSuccess to sync admin flag to userState / currentUser
const targetLoginSuccess = `    function onLoginSuccess(msg) {
      document.getElementById('nav-user-label').textContent = \`👤 \${currentUser.username}\`;`;

const newLoginSuccess = `    function onLoginSuccess(msg) {
      if (typeof isCurrentAccountAdmin === 'function' && isCurrentAccountAdmin()) {
        if (userState) userState.isAdmin = true;
        if (currentUser) currentUser.isAdmin = true;
      }
      document.getElementById('nav-user-label').textContent = \`👤 \${currentUser.username}\`;`;

if (!html.includes(targetLoginSuccess)) {
  console.error('Target onLoginSuccess not found!');
  process.exit(1);
}
html = html.replace(targetLoginSuccess, newLoginSuccess);
console.log('✅ onLoginSuccess updated.');

// 4. UPDATE isCurrentAccountAdmin whitelist to include federiconavarra93@gmail.com explicitly
const targetIsAdmin = `      const adminList = ['admin', 'feirbran', 'federico', 'admin@veridia.com', 'feirbran@gmail.com'];`;
const newIsAdmin = `      const adminList = [
        'admin',
        'feirbran',
        'federico',
        'federiconavarra93@gmail.com',
        'feirbran@gmail.com',
        'admin@veridia.com'
      ];`;

if (!html.includes(targetIsAdmin)) {
  console.error('Target isCurrentAccountAdmin whitelist not found!');
  process.exit(1);
}
html = html.replace(targetIsAdmin, newIsAdmin);
console.log('✅ isCurrentAccountAdmin whitelist updated.');

// 5. UPDATE submitAdminPasscode & revokeAdminAccess to persist changes
const targetPasscode = `    function submitAdminPasscode() {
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
    }`;

const newPasscode = `    function submitAdminPasscode() {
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
    }`;

if (!html.includes(targetPasscode)) {
  console.error('Target passcode functions not found!');
  process.exit(1);
}
html = html.replace(targetPasscode, newPasscode);
console.log('✅ submitAdminPasscode and revokeAdminAccess updated.');

// 6. UPDATE loadAllUsersForAdmin to tag Admin badge in selector
const targetProfileMap = `              adminUsersMap.set(p.id, {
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
              });`;

const newProfileMap = `              const pIsAdmin = (p.isAdmin === true || (p.collection && p.collection._isAdmin === true));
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
                isAdmin: pIsAdmin,
                isCurrent: (currentUser && p.id === currentUser.id)
              });`;

if (!html.includes(targetProfileMap)) {
  console.error('Target profile map not found!');
  process.exit(1);
}
html = html.replace(targetProfileMap, newProfileMap);

const targetOptText = `opt.textContent = \`\${u.isCurrent ? '⭐ [TUO ACCOUNT] ' : '👤 '}\${u.username} (\${u.matchesPlayed} match, \${u.gold} 🪙)\`;`;
const newOptText = `opt.textContent = \`\${u.isCurrent ? '⭐ [TUO ACCOUNT] ' : (u.isAdmin ? '👑 [ADMIN] ' : '👤 ')}\${u.username} (\${u.matchesPlayed} match, \${u.gold} 🪙)\`;`;

if (!html.includes(targetOptText)) {
  console.error('Target option text not found!');
  process.exit(1);
}
html = html.replace(targetOptText, newOptText);
console.log('✅ loadAllUsersForAdmin selector options updated.');

// Restore CRLF if needed
if (isCRLF) {
  html = html.replace(/\n/g, '\r\n');
}

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');

console.log('🎉 Successfully persisted admin promotion in index.html & crownfall.html!');
