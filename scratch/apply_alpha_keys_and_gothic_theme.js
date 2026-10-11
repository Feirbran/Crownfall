const fs = require('fs');

let raw = fs.readFileSync('index.html', 'utf8');
let content = raw.replace(/\r\n/g, '\n');

// 1. DESIGN SYSTEM TOKENS IN :root
const rootNeedle = `    :root {
      --bg-dark: #0a0b10;
      --bg-arena: #12141c;
      --bg-card: #141620;
      --bg-surface: #1d2130;
      --border-frame: #3c425c;
      --border-gold: #c99b42;
      --gold-primary: #e5b958;
      --gold-glow: rgba(229, 185, 88, 0.35);
      --crimson-blood: #990012;
      --mana-cyan: #00e5ff;
      --text-main: #edf0f8;
      --text-muted: #8b93b0;`;

if (!content.includes(rootNeedle)) {
  console.error("ERRORE: rootNeedle non trovato!");
  process.exit(1);
}

const newRootTokens = `    :root {
      --bg-dark: #07080d;
      --bg-arena: #0f1118;
      --bg-card: #131622;
      --bg-surface: #1c202e;
      --border-frame: #343b52;
      --border-gold: #c99b42;
      --gold-primary: #e5b958;
      --gold-glow: rgba(229, 185, 88, 0.35);
      --crimson-blood: #990012;
      --mana-cyan: #00e5ff;
      --text-main: #edf0f8;
      --text-muted: #8b93b0;

      /* DARK FANTASY GOTHIC DESIGN SYSTEM TOKENS */
      --obsidian-deep: #050609;
      --obsidian-surface: #0e111a;
      --gold-ancient: #d4af37;
      --gold-radiant: #ffd700;
      --blood-crimson: #c0392b;
      --mana-cobalt: #0984e3;
      --mana-amethyst: #9b59b6;
      --mana-emerald: #2ecc71;
      --shadow-gothic-card: 0 8px 26px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.08);`;

content = content.replace(rootNeedle, newRootTokens);

// 2. AGGIUNTA CAMPO CHIAVE ALPHA NEL MODALE AUTH
const authHtmlNeedle = `          <div class="form-field" id="field-username" style="display: none;">
            <label>Nome Condottiero</label>
            <input type="text" id="auth-username" placeholder="Inserisci username pubblico...">
          </div>`;

if (!content.includes(authHtmlNeedle)) {
  console.error("ERRORE: authHtmlNeedle non trovato!");
  process.exit(1);
}

const newAuthHtml = `          <div class="form-field" id="field-username" style="display: none;">
            <label>Nome Condottiero</label>
            <input type="text" id="auth-username" placeholder="Inserisci username pubblico...">
          </div>

          <div class="form-field" id="field-alpha-key" style="display: none;">
            <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
              <label style="margin: 0;">Chiave Closed Alpha 🔑</label>
              <button type="button" class="btn" style="padding: 2px 8px; font-size: 0.62rem; color: var(--gold-primary); border-color: var(--border-gold);" onclick="fillDefaultAlphaKey()">Usa Chiave Test</button>
            </div>
            <input type="text" id="auth-alpha-key" placeholder="es. CROWN-ALPHA-FOUNDER" style="letter-spacing: 1px; text-transform: uppercase; font-family: 'Cinzel', monospace; font-weight: 700;">
            <div style="font-size: 0.62rem; color: #8b93b0; margin-top: 2px;">Codice playtest obbligatorio per la Closed Alpha. Sblocca 500 🪙 bonus di benvenuto!</div>
          </div>`;

content = content.replace(authHtmlNeedle, newAuthHtml);

// 3. AGGIORNAMENTO switchAuthMode()
const switchAuthNeedle = `function switchAuthMode(mode) {
      authMode = mode;
      const tLogin = document.getElementById('tab-login');
      const tReg = document.getElementById('tab-register');
      const fUser = document.getElementById('field-username');
      const btnSubmit = document.getElementById('auth-submit-btn');

      if (mode === 'register') {
        tReg.classList.add('active');
        tLogin.classList.remove('active');
        fUser.style.display = 'flex';
        btnSubmit.textContent = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en') ? 'REGISTER IN CLOUD REALM' : 'REGISTRATI E CREA GRIMORIO';
      } else {
        tLogin.classList.add('active');
        tReg.classList.remove('active');
        fUser.style.display = 'none';
        btnSubmit.textContent = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en') ? 'LOGIN TO CLOUD REALM' : 'ACCEDI AL REGNO CLOUD';
      }
    }`;

if (!content.includes(switchAuthNeedle)) {
  console.error("ERRORE: switchAuthNeedle non trovato!");
  process.exit(1);
}

const newSwitchAuth = `function switchAuthMode(mode) {
      authMode = mode;
      const tLogin = document.getElementById('tab-login');
      const tReg = document.getElementById('tab-register');
      const fUser = document.getElementById('field-username');
      const fAlpha = document.getElementById('field-alpha-key');
      const btnSubmit = document.getElementById('auth-submit-btn');

      if (mode === 'register') {
        tReg.classList.add('active');
        tLogin.classList.remove('active');
        if (fUser) fUser.style.display = 'flex';
        if (fAlpha) fAlpha.style.display = 'flex';
        btnSubmit.textContent = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en') ? 'REGISTER WITH ALPHA KEY' : 'REGISTRATI CON CHIAVE ALPHA';
      } else {
        tLogin.classList.add('active');
        tReg.classList.remove('active');
        if (fUser) fUser.style.display = 'none';
        if (fAlpha) fAlpha.style.display = 'none';
        btnSubmit.textContent = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en') ? 'LOGIN TO CLOUD REALM' : 'ACCEDI AL REGNO CLOUD';
      }
    }

    function fillDefaultAlphaKey() {
      const input = document.getElementById('auth-alpha-key');
      if (input) {
        input.value = 'CROWN-ALPHA-FOUNDER';
        showToast("🔑 Chiave 'CROWN-ALPHA-FOUNDER' inserita con successo!");
      }
    }`;

content = content.replace(switchAuthNeedle, newSwitchAuth);

// 4. SISTEMA DI GESTIONE & VALIDAZIONE CHIAVI ALPHA + HOOK IN handleAuthSubmit
const authSubmitNeedle = `      if (authMode === 'register') {
        const { data, error } = await sbClient.auth.signUp({
          email,
          password: pass,
          options: { data: { username: user } }
        });`;

if (!content.includes(authSubmitNeedle)) {
  console.error("ERRORE: authSubmitNeedle non trovato!");
  process.exit(1);
}

const newAuthSubmitValidation = `      if (authMode === 'register') {
        const keyInput = (document.getElementById('auth-alpha-key')?.value || '').trim().toUpperCase();
        if (!keyInput) {
          return alert("🔑 CODICE CLOSED ALPHA RICHIESTO:\\nPer registrarsi al playtest di Crownfall è necessario un codice di invito Closed Alpha valido.\\n\\nSe sei un tester, puoi inserire 'CROWN-ALPHA-FOUNDER' o cliccare su 'Usa Chiave Test'!");
        }

        const keyResult = validateAndClaimAlphaKey(keyInput, user);
        if (!keyResult.success) {
          return alert(\`❌ CHIAVE NON VALIDA:\\n\${keyResult.reason}\\n\\nInserisci un codice valido o usa la chiave 'CROWN-ALPHA-FOUNDER'.\`);
        }

        const welcomeGold = keyResult.bonusGold || 500;

        const { data, error } = await sbClient.auth.signUp({
          email,
          password: pass,
          options: { data: { username: user } }
        });`;

content = content.replace(authSubmitNeedle, newAuthSubmitValidation);

// 5. BONUS ORO E CHIAVE IN REGISTRAZIONE PROFILO
const profileNeedle = `        const initialProfile = {
          id: data.user.id,
          username: user,
          gold: 100,
          collection: {},
          decks: initialDecks,
          active_deck_name: 'Mazzo Iniziale',
          updated_at: new Date().toISOString()
        };`;

if (!content.includes(profileNeedle)) {
  console.error("ERRORE: profileNeedle non trovato!");
  process.exit(1);
}

const newProfile = `        const initialProfile = {
          id: data.user.id,
          username: user,
          gold: welcomeGold,
          alpha_key: keyInput,
          collection: {},
          decks: initialDecks,
          active_deck_name: 'Mazzo Iniziale',
          updated_at: new Date().toISOString()
        };`;

content = content.replace(profileNeedle, newProfile);

const userStateNeedle = `        userState = normalizeUserState({ gold: 100, collection: {}, decks: initialDecks, activeDeckName: 'Mazzo Iniziale' });`;
if (!content.includes(userStateNeedle)) {
  console.error("ERRORE: userStateNeedle non trovato!");
  process.exit(1);
}

const newUserState = `        userState = normalizeUserState({ gold: welcomeGold, collection: {}, decks: initialDecks, activeDeckName: 'Mazzo Iniziale' });`;
content = content.replace(userStateNeedle, newUserState);

// 6. AGGIUNTA TAB CHIAVI ALPHA NELLA DASHBOARD ADMIN (HTML)
const adminTabsNeedle = `          <button class="btn" id="btn-admin-tab-feedbacks" onclick="switchAdminMainTab('feedbacks')" style="font-size:0.80rem; padding:6px 14px; font-weight:700; background:#1a1e2e;">
            💬 Feedback Tester (<span id="admin-feedbacks-badge-count">0</span>)
          </button>
        </div>`;

if (!content.includes(adminTabsNeedle)) {
  console.error("ERRORE: adminTabsNeedle non trovato!");
  process.exit(1);
}

const newAdminTabs = `          <button class="btn" id="btn-admin-tab-feedbacks" onclick="switchAdminMainTab('feedbacks')" style="font-size:0.80rem; padding:6px 14px; font-weight:700; background:#1a1e2e;">
            💬 Feedback Tester (<span id="admin-feedbacks-badge-count">0</span>)
          </button>
          <button class="btn" id="btn-admin-tab-keys" onclick="switchAdminMainTab('keys')" style="font-size:0.80rem; padding:6px 14px; font-weight:700; background:#1a1e2e;">
            🔑 Chiavi Closed Alpha (<span id="admin-keys-badge-count">0</span>)
          </button>
        </div>`;

content = content.replace(adminTabsNeedle, newAdminTabs);

// 7. AGGIUNTA VISTA VIEW-KEYS IN MODALE ADMIN
const adminViewsNeedle = `      <!-- VISTA 3: FEEDBACK RICEVUTI DAI TESTER (REDDIT & BETA) -->
      <div id="admin-view-feedbacks" style="display:none;">`;

if (!content.includes(adminViewsNeedle)) {
  console.error("ERRORE: adminViewsNeedle non trovato!");
  process.exit(1);
}

const newAdminKeysView = `      <!-- VISTA 4: CHIAVI CLOSED ALPHA PLAYTEST -->
      <div id="admin-view-keys" style="display:none; padding:18px;">
        <div style="background:var(--bg-surface); border:1px solid var(--border-gold); border-radius:6px; padding:14px; margin-bottom:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
            <div>
              <h4 style="font-family:'Cinzel',serif; color:var(--gold-primary); font-size:0.95rem; margin-bottom:3px;">✨ GENERATORE CHIAVI CLOSED ALPHA</h4>
              <p style="font-size:0.72rem; color:#8b93b0;">Crea nuovi codici di invito per tester con bonus in oro e tracciamento utilizzi.</p>
            </div>
            <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
              <select id="gen-key-count" style="padding:5px 8px; font-size:0.75rem; background:#121522; border:1px solid var(--border-frame); color:#fff; border-radius:4px;">
                <option value="5">5 Codici</option>
                <option value="10">10 Codici</option>
                <option value="25">25 Codici</option>
                <option value="50">50 Codici</option>
              </select>
              <select id="gen-key-uses" style="padding:5px 8px; font-size:0.75rem; background:#121522; border:1px solid var(--border-frame); color:#fff; border-radius:4px;">
                <option value="1">1 Uso (Monouso)</option>
                <option value="5">5 Usi</option>
                <option value="10">10 Usi</option>
                <option value="-1">Illimitato</option>
              </select>
              <select id="gen-key-gold" style="padding:5px 8px; font-size:0.75rem; background:#121522; border:1px solid var(--border-frame); color:#fff; border-radius:4px;">
                <option value="500">500 🪙 Bonus</option>
                <option value="750">750 🪙 Bonus</option>
                <option value="1000">1000 🪙 Bonus</option>
              </select>
              <button class="btn btn-gold" style="padding:6px 14px; font-weight:800; font-size:0.75rem;" onclick="generateBatchAlphaKeys()">✨ Genera Batch</button>
              <button class="btn" style="padding:6px 12px; font-size:0.75rem; border-color:var(--border-frame);" onclick="exportAlphaKeysJson()">📋 Esporta JSON</button>
            </div>
          </div>
        </div>

        <div style="background:#141724; border:1px solid var(--border-frame); border-radius:6px; overflow:hidden;">
          <div style="padding:10px 14px; background:#10131e; border-bottom:1px solid var(--border-frame); display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:0.76rem; font-weight:800; font-family:'Cinzel',serif; color:#cfd4e8;">REGISTRO CHIAVI DI ACCESSO ALPHA</span>
            <button class="btn" style="padding:3px 8px; font-size:0.68rem;" onclick="renderAdminAlphaKeysTable()">🔄 Aggiorna</button>
          </div>
          <div id="admin-alpha-keys-table-container" style="max-height:480px; overflow-y:auto; padding:10px;"></div>
        </div>
      </div>

      <!-- VISTA 3: FEEDBACK RICEVUTI DAI TESTER (REDDIT & BETA) -->
      <div id="admin-view-feedbacks" style="display:none;">`;

content = content.replace(adminViewsNeedle, newAdminKeysView);

// 8. JS SWITCH TAB ADMIN PER 'keys'
const adminSwitchTarget = `      } else if (tabName === 'feedbacks') {
        if (viewUsers) viewUsers.style.display = 'none';
        if (viewMatches) viewMatches.style.display = 'none';
        if (viewFeedbacks) viewFeedbacks.style.display = 'block';
        if (btnUsers) { btnUsers.className = 'btn'; btnUsers.style.background = '#1a1e2e'; }
        if (btnMatches) { btnMatches.className = 'btn'; btnMatches.style.background = '#1a1e2e'; }
        if (btnFeedbacks) { btnFeedbacks.className = 'btn btn-gold'; btnFeedbacks.style.background = ''; }
        renderAdminFeedbacksTable();
      }`;

if (!content.includes(adminSwitchTarget)) {
  console.error("ERRORE: adminSwitchTarget non trovato!");
  process.exit(1);
}

const newAdminSwitch = `      } else if (tabName === 'feedbacks') {
        if (viewUsers) viewUsers.style.display = 'none';
        if (viewMatches) viewMatches.style.display = 'none';
        if (viewFeedbacks) viewFeedbacks.style.display = 'block';
        const vKeys = document.getElementById('admin-view-keys'); if (vKeys) vKeys.style.display = 'none';
        if (btnUsers) { btnUsers.className = 'btn'; btnUsers.style.background = '#1a1e2e'; }
        if (btnMatches) { btnMatches.className = 'btn'; btnMatches.style.background = '#1a1e2e'; }
        if (btnFeedbacks) { btnFeedbacks.className = 'btn btn-gold'; btnFeedbacks.style.background = ''; }
        const bKeys = document.getElementById('btn-admin-tab-keys'); if (bKeys) { bKeys.className = 'btn'; bKeys.style.background = '#1a1e2e'; }
        renderAdminFeedbacksTable();
      } else if (tabName === 'keys') {
        if (viewUsers) viewUsers.style.display = 'none';
        if (viewMatches) viewMatches.style.display = 'none';
        if (viewFeedbacks) viewFeedbacks.style.display = 'none';
        const vKeys = document.getElementById('admin-view-keys'); if (vKeys) vKeys.style.display = 'block';
        if (btnUsers) { btnUsers.className = 'btn'; btnUsers.style.background = '#1a1e2e'; }
        if (btnMatches) { btnMatches.className = 'btn'; btnMatches.style.background = '#1a1e2e'; }
        if (btnFeedbacks) { btnFeedbacks.className = 'btn'; btnFeedbacks.style.background = '#1a1e2e'; }
        const bKeys = document.getElementById('btn-admin-tab-keys'); if (bKeys) { bKeys.className = 'btn btn-gold'; bKeys.style.background = ''; }
        renderAdminAlphaKeysTable();
      }`;

content = content.replace(adminSwitchTarget, newAdminSwitch);

// 9. FUNZIONI LOGICHE ALPHA KEYS
const alphaKeysEngineJs = `
    /* === SISTEMA GESTIONE CHIAVI CLOSED ALPHA PLAYTEST === */
    const DEFAULT_ALPHA_KEYS = [
      { key: 'CROWN-ALPHA-FOUNDER', max_uses: 100, uses_count: 0, claimed_by: [], bonus_gold: 500, status: 'active', notes: 'Chiave Fondatore Pubblica Playtest' },
      { key: 'VERIDIA-2026-PLAYTEST', max_uses: 50, uses_count: 0, claimed_by: [], bonus_gold: 500, status: 'active', notes: 'Batch Alpha Tester Veridia' },
      { key: 'ALPHA-GOLD-TESTER', max_uses: 25, uses_count: 0, claimed_by: [], bonus_gold: 750, status: 'active', notes: 'Tester VIP Gold' },
      { key: 'CROWNFALL-VIP-ALPHA', max_uses: 20, uses_count: 0, claimed_by: [], bonus_gold: 1000, status: 'active', notes: 'Accesso Master VIP' }
    ];

    function getAlphaKeysPool() {
      try {
        const stored = localStorage.getItem('crownfall_alpha_keys');
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch (e) {
        console.warn("Lettura chiavi alpha fallita, ripristino default:", e);
      }
      localStorage.setItem('crownfall_alpha_keys', JSON.stringify(DEFAULT_ALPHA_KEYS));
      return [...DEFAULT_ALPHA_KEYS];
    }

    function saveAlphaKeysPool(pool) {
      localStorage.setItem('crownfall_alpha_keys', JSON.stringify(pool));
      updateAdminAlphaKeysBadge();
    }

    function updateAdminAlphaKeysBadge() {
      const badge = document.getElementById('admin-keys-badge-count');
      if (badge) {
        const pool = getAlphaKeysPool();
        badge.textContent = pool.length;
      }
    }

    function validateAndClaimAlphaKey(enteredKey, username) {
      const clean = (enteredKey || '').trim().toUpperCase();
      const pool = getAlphaKeysPool();
      const found = pool.find(k => k.key === clean);

      if (!found) {
        return { success: false, reason: "Il codice inserito non esiste nel registro della Closed Alpha." };
      }
      if (found.status === 'revoked') {
        return { success: false, reason: "Questo codice di invito è stato revocato." };
      }
      if (found.max_uses !== -1 && found.uses_count >= found.max_uses) {
        found.status = 'exhausted';
        saveAlphaKeysPool(pool);
        return { success: false, reason: "Questo codice di invito ha raggiunto il numero massimo di attivazioni." };
      }

      found.uses_count++;
      if (!found.claimed_by.includes(username)) {
        found.claimed_by.push(username);
      }
      if (found.max_uses !== -1 && found.uses_count >= found.max_uses) {
        found.status = 'exhausted';
      }

      saveAlphaKeysPool(pool);
      return { success: true, bonusGold: found.bonus_gold || 500, key: found.key };
    }

    function generateRandomAlphaCode(prefix = 'CROWN-ALPHA-') {
      const seg1 = Math.random().toString(36).substring(2, 6).toUpperCase();
      const seg2 = Math.random().toString(36).substring(2, 6).toUpperCase();
      return prefix + seg1 + '-' + seg2;
    }

    function generateBatchAlphaKeys() {
      const count = parseInt(document.getElementById('gen-key-count')?.value || '5', 10);
      const maxUses = parseInt(document.getElementById('gen-key-uses')?.value || '1', 10);
      const bonusGold = parseInt(document.getElementById('gen-key-gold')?.value || '500', 10);

      const pool = getAlphaKeysPool();
      const newKeys = [];

      for (let i = 0; i < count; i++) {
        let code;
        do {
          code = generateRandomAlphaCode();
        } while (pool.some(k => k.key === code));

        const entry = {
          key: code,
          max_uses: maxUses,
          uses_count: 0,
          claimed_by: [],
          bonus_gold: bonusGold,
          status: 'active',
          created_at: new Date().toISOString(),
          notes: 'Batch playtest (' + new Date().toLocaleDateString() + ')'
        };
        pool.unshift(entry);
        newKeys.push(code);
      }

      saveAlphaKeysPool(pool);
      renderAdminAlphaKeysTable();
      showToast('✨ Generati ' + count + ' nuovi codici Closed Alpha!');
    }

    function renderAdminAlphaKeysTable() {
      const container = document.getElementById('admin-alpha-keys-table-container');
      if (!container) return;
      const pool = getAlphaKeysPool();
      updateAdminAlphaKeysBadge();

      if (pool.length === 0) {
        container.innerHTML = '<div style="padding:20px; text-align:center; color:#8b93b0; font-size:0.75rem;">Nessuna chiave registrata. Generane una batch sopra!</div>';
        return;
      }

      let html = '<table style="width:100%; border-collapse:collapse; font-size:0.73rem;">';
      html += '<tr style="background:#0e101a; color:#8b93b0; text-align:left; border-bottom:1px solid var(--border-frame);">';
      html += '<th style="padding:8px 10px;">Codice Chiave</th>';
      html += '<th style="padding:8px 10px;">Usi / Limite</th>';
      html += '<th style="padding:8px 10px;">Bonus Oro</th>';
      html += '<th style="padding:8px 10px;">Stato</th>';
      html += '<th style="padding:8px 10px;">Tester Claim</th>';
      html += '<th style="padding:8px 10px; text-align:right;">Azioni</th>';
      html += '</tr>';

      pool.forEach(k => {
        const isExhausted = (k.max_uses !== -1 && k.uses_count >= k.max_uses);
        const statusBadge = isExhausted ? '<span style="color:#e74c3c; font-weight:800;">🔒 ESAURITA</span>' : '<span style="color:#2ecc71; font-weight:800;">✅ ATTIVA</span>';
        const usesDisplay = k.max_uses === -1 ? k.uses_count + ' / ∞' : k.uses_count + ' / ' + k.max_uses;
        const claimedStr = k.claimed_by && k.claimed_by.length > 0 ? k.claimed_by.join(', ') : '<span style="color:#636e72;">Nessuno</span>';

        html += '<tr style="border-bottom:1px solid rgba(255,255,255,0.05);">';
        html += '<td style="padding:8px 10px; font-family:\'Cinzel\',monospace; font-weight:700; color:var(--gold-primary);">' + k.key + '</td>';
        html += '<td style="padding:8px 10px;">' + usesDisplay + '</td>';
        html += '<td style="padding:8px 10px; color:#ffd32a; font-weight:700;">' + (k.bonus_gold || 500) + ' 🪙</td>';
        html += '<td style="padding:8px 10px;">' + statusBadge + '</td>';
        html += '<td style="padding:8px 10px; max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">' + claimedStr + '</td>';
        html += '<td style="padding:8px 10px; text-align:right;">';
        html += '<button class="btn" style="padding:2px 7px; font-size:0.65rem;" onclick="copyAlphaKeyToClipboard(\'' + k.key + '\')">📋 Copia</button>';
        html += '</td>';
        html += '</tr>';
      });

      html += '</table>';
      container.innerHTML = html;
    }

    function copyAlphaKeyToClipboard(key) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(key).then(() => {
          showToast('📋 Codice ' + key + ' copiato negli appunti!');
        });
      } else {
        showToast('Chiave: ' + key);
      }
    }

    function exportAlphaKeysJson() {
      try {
        const pool = getAlphaKeysPool();
        const blob = new Blob([JSON.stringify(pool, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'crownfall_alpha_keys_' + new Date().toISOString().slice(0, 10) + '.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast('💾 Chiavi Alpha esportate con successo!');
      } catch (e) {
        showToast('Errore esportazione chiavi.');
      }
    }
`;

const jsInsertionTarget = `    window.addEventListener('keydown', (e) => {`;
if (!content.includes(jsInsertionTarget)) {
  console.error("ERRORE: jsInsertionTarget non trovato!");
  process.exit(1);
}

content = content.replace(jsInsertionTarget, alphaKeysEngineJs + '\n    window.addEventListener(\'keydown\', (e) => {');

// Converti fine riga in CRLF
content = content.replace(/\n/g, '\r\n');

fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');

console.log("SUCCESS: Closed Alpha access keys system and gothic design tokens applied to index.html and crownfall.html!");
