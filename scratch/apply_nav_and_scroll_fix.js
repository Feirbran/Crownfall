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

// 1. FIX .home-container (REMOVE height: 100% and overflow-y: auto)
const oldHomeContainer = `.home-container {
      width: 100%;
      max-width: 1060px;
      margin: 0 auto;
      padding: 16px 20px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      height: 100%;
      overflow-y: auto;
    }`;

const newHomeContainer = `.home-container {
      width: 100%;
      max-width: 1060px;
      margin: 0 auto;
      padding: 16px 20px 60px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      min-height: 100%;
    }`;

if (!normHtml.includes(oldHomeContainer)) throw new Error("oldHomeContainer not found");
normHtml = normHtml.replace(oldHomeContainer, newHomeContainer);
console.log("1. .home-container center scroll fixed!");

// 2. ADD GLOBAL SLEEK SCROLLBAR STYLES
const scrollbarMarker = `/* Sleek Custom Scrollbar */`;
if (!normHtml.includes(scrollbarMarker)) {
  const cssInsertPoint = `  <style>\n`;
  const scrollbarCss = `  <style>\n    /* Sleek Custom Scrollbar */
    ::-webkit-scrollbar {
      width: 7px;
      height: 7px;
    }
    ::-webkit-scrollbar-track {
      background: rgba(8, 10, 16, 0.6);
    }
    ::-webkit-scrollbar-thumb {
      background: rgba(212, 175, 55, 0.28);
      border-radius: 4px;
      border: 1px solid rgba(212, 175, 55, 0.4);
    }
    ::-webkit-scrollbar-thumb:hover {
      background: rgba(212, 175, 55, 0.6);
      box-shadow: 0 0 10px rgba(212, 175, 55, 0.5);
    }\n`;
  if (!normHtml.includes(cssInsertPoint)) throw new Error("cssInsertPoint not found");
  normHtml = normHtml.replace(cssInsertPoint, scrollbarCss);
  console.log("2. Global sleek dark fantasy scrollbar styles added!");
}

// 3. REVISE .global-nav AND NAV BUTTON CSS
const oldNavCss = `.global-nav {
      height: 52px;
      background: linear-gradient(180deg, #141722 0%, #08090e 100%);
      border-bottom: 2px solid var(--border-frame);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 20px;
      flex-shrink: 0;
      z-index: 100;
      box-shadow: 0 4px 20px rgba(0,0,0,0.8);
    }

    .brand-title {
      font-size: 1.2rem;
      font-weight: 900;
      letter-spacing: 3px;
      color: var(--gold-primary);
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      text-shadow: 0 0 12px var(--gold-glow);
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .btn-nav {
      background: var(--bg-surface);
      border: 1px solid var(--border-frame);
      color: var(--text-main);
      padding: 6px 14px;
      border-radius: 4px;
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .btn-nav:hover {
      border-color: var(--gold-primary);
      color: var(--gold-primary);
    }

    .user-pill {
      font-size: 0.75rem;
      font-weight: 800;
      color: var(--gold-primary);
      background: #10131c;
      border: 1px solid var(--border-gold);
      padding: 5px 10px;
      border-radius: 4px;
      display: none;
    }

    .gold-pill {
      font-size: 0.75rem;
      font-weight: 900;
      color: #ffd700;
      background: #1c1707;
      border: 1px solid #d4af37;
      padding: 5px 10px;
      border-radius: 4px;
      display: none;
    }`;

const newNavCss = `.global-nav {
      height: 48px;
      background: linear-gradient(180deg, #131722 0%, #090b10 100%);
      border-bottom: 1.5px solid var(--border-gold);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 14px;
      flex-shrink: 0;
      z-index: 100;
      box-shadow: 0 4px 20px rgba(0,0,0,0.85);
      overflow-x: auto;
      scrollbar-width: none;
      -ms-overflow-style: none;
    }
    .global-nav::-webkit-scrollbar {
      display: none;
    }

    .brand-title {
      font-size: 1.05rem;
      font-weight: 900;
      letter-spacing: 2px;
      color: var(--gold-primary);
      display: flex;
      align-items: center;
      gap: 7px;
      cursor: pointer;
      text-shadow: 0 0 10px var(--gold-glow);
      flex-shrink: 0;
      margin-right: 8px;
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-shrink: 0;
    }

    .nav-cluster {
      display: flex;
      align-items: center;
      gap: 5px;
      flex-shrink: 0;
    }

    .nav-cluster + .nav-cluster {
      border-left: 1px solid rgba(255, 255, 255, 0.1);
      padding-left: 8px;
    }

    .btn-nav {
      background: rgba(22, 28, 42, 0.65);
      border: 1px solid rgba(212, 175, 55, 0.28);
      color: #cfd4e8;
      padding: 4px 9px;
      border-radius: 5px;
      font-size: 0.73rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.18s ease;
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      line-height: 1.3;
    }

    .btn-nav:hover {
      background: rgba(212, 175, 55, 0.15);
      border-color: var(--gold-primary);
      color: var(--gold-primary);
      transform: translateY(-1px);
    }
    .btn-nav.active {
      background: rgba(212, 175, 55, 0.25);
      border-color: var(--gold-primary);
      color: #ffd700;
      box-shadow: 0 0 10px rgba(212, 175, 55, 0.3);
    }

    .user-pill {
      font-size: 0.72rem;
      font-weight: 800;
      color: var(--gold-primary);
      background: rgba(16, 19, 28, 0.9);
      border: 1px solid var(--border-gold);
      padding: 3px 8px;
      border-radius: 5px;
      display: none;
      white-space: nowrap;
    }

    .gold-pill {
      font-size: 0.72rem;
      font-weight: 900;
      color: #ffd700;
      background: rgba(28, 23, 7, 0.9);
      border: 1px solid #d4af37;
      padding: 3px 8px;
      border-radius: 5px;
      display: none;
      white-space: nowrap;
    }

    .cloud-pill {
      font-size: 0.68rem;
      padding: 3px 6px;
      border-radius: 5px;
      border: 1px solid var(--border-gold);
      background: rgba(229,185,88,0.1);
      color: var(--gold-primary);
      cursor: pointer;
      font-weight: 700;
      display: none;
      white-space: nowrap;
    }

    .admin-pill {
      font-size: 0.68rem;
      padding: 3px 6px;
      border-radius: 5px;
      border: 1px solid #f1c40f;
      background: rgba(241, 196, 15, 0.15);
      color: #f1c40f;
      font-weight: 800;
      display: none;
      white-space: nowrap;
    }`;

if (!normHtml.includes(oldNavCss)) throw new Error("oldNavCss not found");
normHtml = normHtml.replace(oldNavCss, newNavCss);
console.log("3. Compact & clustered navbar CSS applied!");

// 4. REORGANIZE <header class="global-nav"> MARKUP
const oldHeaderMarkup = `  <header class="global-nav">
    <div class="brand-title" onclick="showPane(currentUser ? 'home' : 'auth')">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 18l3-10 4 6 4-6 3 10H5z"/></svg>
      CROWNFALL
    </div>
    <div class="nav-actions">
      <span class="gold-pill" id="nav-gold-label">🪙 0 Oro</span>
      <span class="user-pill" id="nav-user-label"></span>
      <span class="cloud-pill" id="nav-cloud-status" style="display: none; font-size: 0.72rem; padding: 4px 8px; border-radius: 4px; border: 1px solid var(--border-gold); background: rgba(229,185,88,0.1); color: var(--gold-primary); cursor: pointer; font-weight: 700;" onclick="testDBConnection()" title="Clicca per testare la connessione al Database">☁️ Sincronizzato</span>
      <span class="admin-pill" id="nav-admin-badge" style="display: none; font-size: 0.72rem; padding: 4px 8px; border-radius: 4px; border: 1px solid var(--border-gold); background: rgba(229,185,88,0.2); color: var(--gold-primary); font-weight: 800;">👑 ADMIN</span>
      <button class="btn-nav" id="btn-audio-toggle" onclick="toggleAudioMute()" title="Effetti Sonori (SFX) / Sound Effects" style="font-weight: 700; border-color: #4a69bd; color: #70a1ff;">🔊 SFX</button>
      <button class="btn-nav" id="btn-music-toggle" onclick="toggleMusic()" title="Musica Dark Fantasy Ambientale / Ambient Music" style="font-weight: 700; border-color: var(--border-gold); color: var(--gold-primary);">🎵 Musica</button>
      <button class="btn-nav" id="btn-nav-feedback" onclick="openFeedbackModal()" title="Invia Feedback / Submit Alpha Feedback" style="border-color: #2ecc71; color: #2ecc71; font-weight: 700;">💬 Feedback</button>
      <button class="btn-nav" id="btn-nav-lang" onclick="toggleLanguage()" title="Cambia Lingua / Switch Language" style="font-weight: 800; border-color: var(--border-gold); color: var(--gold-primary);">🇬🇧 EN</button>
      <button class="btn-nav" id="btn-nav-admin-history" onclick="handleAdminDashboardClick()" title="Pannello Amministratore: Storico e Metadati Account">👑 Admin: Storico</button>
      <button class="btn-nav" id="btn-nav-lore" onclick="showPaneDirect('lore')">Lore</button>
      <button class="btn-nav" id="btn-nav-tutorial" onclick="showPaneDirect('tutorial')">Tutorial</button>
      <button class="btn-nav" id="btn-nav-menu" onclick="showPane('home')">Menu</button>
      <button class="btn-nav" id="btn-nav-battle" onclick="showPane('battle-lobby')">Battaglia</button>
      <button class="btn-nav" id="btn-nav-quests" onclick="openQuestsModal()" title="Imprese e Ricompense del Condottiero" style="font-weight: 700; border-color: var(--border-gold); color: var(--gold-primary);">📜 Imprese <span id="nav-quests-badge" class="nav-quests-badge" style="display:none;">0</span></button>
      <button class="btn-nav" id="btn-nav-deck" onclick="openDeckBuilder()">Grimorio</button>
      <button class="btn-nav" id="btn-nav-shop" onclick="showPane('packs')">Mercato Box</button>
      <button class="btn-nav" id="btn-nav-logout" style="display: none; border-color: var(--crimson-blood); color: #ff7675;" onclick="handleLogout()">Esci</button>
    </div>
  </header>`;

const newHeaderMarkup = `  <header class="global-nav">
    <div class="brand-title" onclick="showPane(currentUser ? 'home' : 'auth')">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 18l3-10 4 6 4-6 3 10H5z"/></svg>
      CROWNFALL
    </div>
    <div class="nav-actions">
      <!-- CLUSTER 1: PROFILO & ORO -->
      <div class="nav-cluster nav-cluster-player">
        <span class="gold-pill" id="nav-gold-label">🪙 0 Oro</span>
        <span class="user-pill" id="nav-user-label"></span>
        <span class="cloud-pill" id="nav-cloud-status" style="display: none;" onclick="testDBConnection()" title="Connessione Database Cloud">☁️</span>
        <span class="admin-pill" id="nav-admin-badge" style="display: none;">👑 ADMIN</span>
      </div>

      <!-- CLUSTER 2: NAVIGAZIONE PRINCIPALE -->
      <div class="nav-cluster nav-cluster-main">
        <button class="btn-nav" id="btn-nav-menu" onclick="showPane('home')" title="Menu Principale">🏛️ Menu</button>
        <button class="btn-nav" id="btn-nav-battle" onclick="showPane('battle-lobby')" title="Lobby di Battaglia">⚔️ Battaglia</button>
        <button class="btn-nav" id="btn-nav-quests" onclick="openQuestsModal()" title="Imprese del Condottiero">📜 Imprese <span id="nav-quests-badge" class="nav-quests-badge" style="display:none;">0</span></button>
        <button class="btn-nav" id="btn-nav-deck" onclick="openDeckBuilder()" title="Costruzione Mazzi">🎴 Grimorio</button>
        <button class="btn-nav" id="btn-nav-shop" onclick="showPane('packs')" title="Mercato e Bustine">📦 Mercato</button>
      </div>

      <!-- CLUSTER 3: STRUMENTI & SISTEMA -->
      <div class="nav-cluster nav-cluster-tools">
        <button class="btn-nav" id="btn-nav-feedback" onclick="openFeedbackModal()" title="Invia Feedback / Segnala Bug" style="border-color: #2ecc71; color: #2ecc71;">💬 Feedback</button>
        <button class="btn-nav" id="btn-audio-toggle" onclick="toggleAudioMute()" title="Effetti Sonori (SFX)" style="border-color: #4a69bd; color: #70a1ff;">🔊 SFX</button>
        <button class="btn-nav" id="btn-music-toggle" onclick="toggleMusic()" title="Musica Ambientale">🎵 BGM</button>
        <button class="btn-nav" id="btn-nav-lang" onclick="toggleLanguage()" title="Cambia Lingua">🇬🇧 EN</button>
        <button class="btn-nav" id="btn-nav-admin-history" onclick="handleAdminDashboardClick()" title="Storico Admin" style="display: none;">👑 Admin</button>
        <button class="btn-nav" id="btn-nav-lore" onclick="showPaneDirect('lore')" title="Lore di Veridia">📖 Lore</button>
        <button class="btn-nav" id="btn-nav-tutorial" onclick="showPaneDirect('tutorial')" title="Guida & Manuale Tattico">🎓 Guida</button>
        <button class="btn-nav" id="btn-nav-logout" style="display: none; border-color: var(--crimson-blood); color: #ff7675;" onclick="handleLogout()" title="Disconnetti">🚪 Esci</button>
      </div>
    </div>
  </header>`;

if (!normHtml.includes(oldHeaderMarkup)) throw new Error("oldHeaderMarkup not found");
normHtml = normHtml.replace(oldHeaderMarkup, newHeaderMarkup);
console.log("4. Header markup reorganized into 3 clean clusters!");

// 5. UPDATE applyLanguage FOR COMPACT LABELS
const oldApplyLangNav = `      // --- Navigation Bar ---
      const navFeedback = document.getElementById('btn-nav-feedback');
      if (navFeedback) navFeedback.textContent = isEn ? '💬 Alpha Feedback' : '💬 Feedback Alpha';
      const navLang = document.getElementById('btn-nav-lang');
      if (navLang) {
        navLang.textContent = isEn ? '🇬🇧 EN' : '🇮🇹 IT';
        navLang.title = isEn ? 'Switch language to Italian' : 'Cambia lingua in Inglese';
      }
      const navLore = document.getElementById('btn-nav-lore');
      if (navLore) navLore.textContent = isEn ? '📖 Lore & Universe' : '📖 Lore & Universo';
      const navTut = document.getElementById('btn-nav-tutorial');
      if (navTut) navTut.textContent = isEn ? '⚔️ Tactical Manual' : '⚔️ Accademia Tattica';
      const navMenu = document.getElementById('btn-nav-menu');
      if (navMenu) navMenu.textContent = isEn ? '🏛️ Menu' : '🏛️ Menu';
      const navBattle = document.getElementById('btn-nav-battle');
      if (navBattle) navBattle.textContent = isEn ? '⚔️ Battle' : '⚔️ Battaglia';
      const navDeck = document.getElementById('btn-nav-deck');
      if (navDeck) navDeck.textContent = isEn ? '📜 Decks' : '📜 Mazzi';
      const navShop = document.getElementById('btn-nav-shop');
      if (navShop) navShop.textContent = isEn ? '📦 Card Packs' : '📦 Mercato Box';`;

const newApplyLangNav = `      // --- Navigation Bar ---
      const navFeedback = document.getElementById('btn-nav-feedback');
      if (navFeedback) navFeedback.textContent = isEn ? '💬 Feedback' : '💬 Feedback';
      const navLang = document.getElementById('btn-nav-lang');
      if (navLang) {
        navLang.textContent = isEn ? '🇬🇧 EN' : '🇮🇹 IT';
        navLang.title = isEn ? 'Switch language to Italian' : 'Cambia lingua in Italiano';
      }
      const navLore = document.getElementById('btn-nav-lore');
      if (navLore) navLore.textContent = isEn ? '📖 Lore' : '📖 Lore';
      const navTut = document.getElementById('btn-nav-tutorial');
      if (navTut) navTut.textContent = isEn ? '🎓 Guide' : '🎓 Guida';
      const navMenu = document.getElementById('btn-nav-menu');
      if (navMenu) navMenu.textContent = isEn ? '🏛️ Menu' : '🏛️ Menu';
      const navBattle = document.getElementById('btn-nav-battle');
      if (navBattle) navBattle.textContent = isEn ? '⚔️ Battle' : '⚔️ Battaglia';
      const navDeck = document.getElementById('btn-nav-deck');
      if (navDeck) navDeck.textContent = isEn ? '🎴 Decks' : '🎴 Grimorio';
      const navShop = document.getElementById('btn-nav-shop');
      if (navShop) navShop.textContent = isEn ? '📦 Market' : '📦 Mercato';
      const navAdminHist = document.getElementById('btn-nav-admin-history');
      if (navAdminHist) navAdminHist.textContent = isEn ? '👑 Admin' : '👑 Admin';
      const navLogout = document.getElementById('btn-nav-logout');
      if (navLogout) navLogout.textContent = isEn ? '🚪 Exit' : '🚪 Esci';`;

if (!normHtml.includes(oldApplyLangNav)) throw new Error("oldApplyLangNav not found");
normHtml = normHtml.replace(oldApplyLangNav, newApplyLangNav);
console.log("5. applyLanguage updated for sleek, compact navigation labels!");

// 6. UPDATE updateAdminUIState FOR COMPACT ADMIN BUTTON
const oldAdminUI = `      if (adminNavBtn) {
        if (isAdmin) {
          adminNavBtn.textContent = '👑 Admin: Storico';
          adminNavBtn.style.borderColor = 'var(--gold-primary)';
          adminNavBtn.style.color = 'var(--gold-primary)';
        } else {
          adminNavBtn.textContent = '🔒 Admin: Storico';
          adminNavBtn.style.borderColor = 'var(--border-frame)';
          adminNavBtn.style.color = 'var(--text-muted)';
        }
      }`;

const newAdminUI = `      if (adminNavBtn) {
        if (isAdmin) {
          adminNavBtn.textContent = '👑 Admin';
          adminNavBtn.style.display = 'inline-flex';
          adminNavBtn.style.borderColor = 'var(--gold-primary)';
          adminNavBtn.style.color = 'var(--gold-primary)';
        } else {
          adminNavBtn.style.display = 'none';
        }
      }`;

if (!normHtml.includes(oldAdminUI)) throw new Error("oldAdminUI not found");
normHtml = normHtml.replace(oldAdminUI, newAdminUI);
console.log("6. updateAdminUIState updated to keep Admin button compact and visible only to admins!");

// Restore CRLF
const finalOutput = isCrlf ? normHtml.replace(/\n/g, '\r\n') : normHtml;

fs.writeFileSync(indexPath, finalOutput, 'utf8');
fs.writeFileSync(crownfallPath, finalOutput, 'utf8');

console.log("SUCCESS: Top banner compactness and center scroll fixed across index.html and crownfall.html!");
