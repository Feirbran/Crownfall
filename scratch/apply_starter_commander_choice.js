const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Initial userState default unlockedCommanders
const oldUserStateInit = `    let userState = {\r\n      gold: 50,\r\n      unlockedCommanders: ['valeria', 'garek', 'malakor', 'morbida', 'vespera', 'kaelen', 'aurelius', 'justiciar_kael', 'vulkan', 'ignis'],\r\n      collection: {},`;
const newUserStateInit = `    let userState = {\r\n      gold: 50,\r\n      unlockedCommanders: ['valeria'],\r\n      collection: {},`;

if (html.includes(oldUserStateInit)) {
  html = html.replace(oldUserStateInit, newUserStateInit);
  console.log("Updated initial userState unlockedCommanders to ['valeria']!");
} else {
  console.log("oldUserStateInit with CRLF not found, trying regex");
  html = html.replace(/unlockedCommanders:\s*\['valeria',\s*'garek',\s*'malakor',\s*'morbida',\s*'vespera',\s*'kaelen',\s*'aurelius',\s*'justiciar_kael',\s*'vulkan',\s*'ignis'\],/, `unlockedCommanders: ['valeria'],`);
}

// 2. Deck Builder isUnlocked check
const oldDeckBuilderUnlocked = `const isUnlocked = (comm.set === 0 || comm.set === 'α') || (userState.unlockedCommanders && userState.unlockedCommanders.includes(comm.id));`;
const newDeckBuilderUnlocked = `const isUnlocked = Boolean(userState.unlockedCommanders && userState.unlockedCommanders.includes(comm.id)) || (comm.id === (userState.decks[userState.activeDeckName]?.commanderId || 'valeria'));`;

if (html.includes(oldDeckBuilderUnlocked)) {
  html = html.replace(oldDeckBuilderUnlocked, newDeckBuilderUnlocked);
  console.log("Updated Deck Builder isUnlocked check!");
} else {
  console.warn("oldDeckBuilderUnlocked not found directly!");
}

// 3. Lobby Commander Select isUnlocked check
const oldLobbySelectUnlocked = `const isUnlocked = (c.set === 0 || c.set === 'α') || (userState.unlockedCommanders && userState.unlockedCommanders.includes(c.id));`;
const newLobbySelectUnlocked = `const isUnlocked = Boolean(userState.unlockedCommanders && userState.unlockedCommanders.includes(c.id)) || (c.id === (userState.decks[userState.activeDeckName]?.commanderId || 'valeria'));`;

if (html.includes(oldLobbySelectUnlocked)) {
  html = html.replace(oldLobbySelectUnlocked, newLobbySelectUnlocked);
  console.log("Updated Lobby Commander Select isUnlocked check!");
} else {
  console.warn("oldLobbySelectUnlocked not found directly!");
}

// 4. buyExpansion1Pack: drop rate 5% for any locked commander
const oldPackDrop = `      // Possibilità di sbloccare un Comandante del Set 1 (45% probabilità)\r
      const set1Commanders = ['garek', 'morbida', 'kaelen', 'justiciar_kael', 'ignis'];\r
      const lockedCommanders = set1Commanders.filter(c => !userState.unlockedCommanders.includes(c));\r
      let wonComm = null;\r
\r
      if (lockedCommanders.length > 0 && Math.random() < 0.45) {\r
        const commId = lockedCommanders[Math.floor(Math.random() * lockedCommanders.length)];\r
        userState.unlockedCommanders.push(commId);\r
        wonComm = COMMANDERS[commId];\r
      }`;

const newPackDrop = `      // Possibilità rara di sbloccare un Comandante Sigillato nei pacchetti (chance bassa: 5%)\r
      const allCommandersKeys = Object.keys(COMMANDERS);\r
      const lockedCommanders = allCommandersKeys.filter(c => !userState.unlockedCommanders || !userState.unlockedCommanders.includes(c));\r
      let wonComm = null;\r
\r
      if (lockedCommanders.length > 0 && Math.random() < 0.05) {\r
        const commId = lockedCommanders[Math.floor(Math.random() * lockedCommanders.length)];\r
        userState.unlockedCommanders = userState.unlockedCommanders || [];\r
        userState.unlockedCommanders.push(commId);\r
        wonComm = COMMANDERS[commId];\r
      }`;

if (html.includes(oldPackDrop)) {
  html = html.replace(oldPackDrop, newPackDrop);
  console.log("Updated buyExpansion1Pack rare drop logic!");
} else {
  console.log("Trying regex for oldPackDrop");
  html = html.replace(/\/\/\s*Possibilità di sbloccare un Comandante del Set 1[\s\S]*?wonComm = COMMANDERS\[commId\];\s*\}/, newPackDrop.trim());
}

// 5. Update Modal HTML
const oldModalHtmlTarget = `  <!-- MODAL 1: PACCHETTO DI BENVENUTO (STARTER KIT) -->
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
  </div>`;

const newModalHtml = `  <!-- MODAL 1: PACCHETTO DI BENVENUTO (STARTER KIT CON SCELTA 1 COMANDANTE) -->
  <div id="modal-starter-kit" class="battle-modal-backdrop" onclick="if(event.target===this) closeStarterKitModal()">
    <div class="eng-modal-window" style="width: min(94vw, 860px); max-height: 90vh;">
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
        <p style="font-size: 0.90rem; color: #cad1e8; line-height: 1.5; max-width: 650px; margin: 0 auto 12px auto;">
          Per iniziare la tua ascesa sul campo di battaglia, la Corona ti dona un contingente iniziale completo e il comando supremo del tuo primo Condottiero Leggendario!
        </p>

        <div class="starter-kit-grid" style="margin: 0 0 14px 0; gap: 12px;">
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
          <div class="starter-gift-card" style="border-color: #ffd32a;">
            <span class="starter-gift-icon">👑</span>
            <span class="starter-gift-val">1° COMANDANTE A SCELTA</span>
            <span class="starter-gift-desc">Scegli 1 dei 10 Comandanti: sarà il tuo leader iniziale sbloccato!</span>
          </div>
        </div>

        <!-- Selettore Interattivo dei 10 Comandanti -->
        <div style="background: rgba(14, 18, 28, 0.85); border: 1.5px solid rgba(229, 185, 88, 0.4); border-radius: 12px; padding: 12px 14px; margin-bottom: 16px; text-align: left;">
          <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 6px; margin-bottom: 8px;">
            <div>
              <span style="font-family: 'Cinzel', serif; font-size: 0.98rem; font-weight: 900; color: var(--gold-primary); letter-spacing: 1px;">
                👑 SCEGLI IL TUO CONDOTTIERO INIZIALE (1 DI 10)
              </span>
              <div style="font-size: 0.74rem; color: #a4b0be; margin-top: 2px;">
                Seleziona il Comandante che guiderà il tuo Mazzo. Gli altri 9 resteranno <strong>sigillati</strong> (trovabili come ricompensa rara nei box).
              </div>
            </div>
            <div id="starter-selected-badge" style="font-size: 0.78rem; font-weight: 800; color: #ffd32a; background: rgba(229,185,88,0.15); border: 1px solid var(--gold-primary); padding: 3px 10px; border-radius: 20px;">
              👑 Selezionato: Valeria
            </div>
          </div>

          <div id="starter-commanders-grid" class="starter-commanders-grid">
            <!-- Popolato dinamicamente da renderStarterCommanderPicker() -->
          </div>
        </div>

        <button id="btn-claim-starter-kit" class="btn btn-gold" style="padding: 13px 36px; font-size: 1.02rem; font-weight: 900; box-shadow: 0 4px 20px rgba(229, 185, 88, 0.4); letter-spacing: 1px;" onclick="claimStarterKit()">
          ✨ RISCATTA STARTER KIT CON VALERIA
        </button>
      </div>
    </div>
  </div>`;

// Replace modal HTML flexibly
const modalRegex = /<!-- MODAL 1: PACCHETTO DI BENVENUTO \(STARTER KIT\) -->[\s\S]*?<!-- MODAL 2: CALENDARIO/;
if (modalRegex.test(html)) {
  html = html.replace(modalRegex, newModalHtml + "\r\n\r\n  <!-- MODAL 2: CALENDARIO");
  console.log("Updated modal-starter-kit HTML!");
} else {
  console.warn("modalRegex did not match!");
}

// 6. CSS for Starter Commander Picker
const pickerCss = `
    /* STILI SELETTORE COMANDANTE STARTER KIT */
    .starter-commanders-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
      gap: 8px;
      max-height: 240px;
      overflow-y: auto;
      padding: 4px;
    }
    .starter-comm-card {
      background: rgba(11, 14, 22, 0.85);
      border: 1.5px solid rgba(255, 255, 255, 0.12);
      border-radius: 8px;
      padding: 8px 6px;
      text-align: center;
      cursor: pointer;
      transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 3px;
      user-select: none;
    }
    .starter-comm-card:hover {
      border-color: rgba(229, 185, 88, 0.65);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.6);
      background: rgba(20, 26, 40, 0.95);
    }
    .starter-comm-card.selected {
      border-color: var(--gold-primary);
      background: linear-gradient(180deg, rgba(229, 185, 88, 0.20) 0%, rgba(15, 20, 32, 0.95) 100%);
      box-shadow: 0 0 14px rgba(229, 185, 88, 0.5), inset 0 0 8px rgba(229, 185, 88, 0.15);
    }
    .starter-comm-card .comm-check {
      position: absolute;
      top: 4px;
      right: 4px;
      font-size: 0.65rem;
      background: var(--gold-primary);
      color: #0b0d12;
      border-radius: 50%;
      width: 15px;
      height: 15px;
      display: none;
      align-items: center;
      justify-content: center;
      font-weight: 900;
    }
    .starter-comm-card.selected .comm-check {
      display: flex;
    }
`;

if (!html.includes('.starter-commanders-grid')) {
  html = html.replace('.starter-gift-card {', pickerCss + '\r\n    .starter-gift-card {');
  console.log("Injected picker CSS!");
}

// 7. JS logic for Starter Commander Selection & Claiming
const oldStarterJs = `    // 1. STARTER KIT
    function checkAndShowStarterKit() {
      if (!userState) return;
      if (!userState.starterPackClaimed) {
        setTimeout(() => {
          const m = document.getElementById('modal-starter-kit');
          if (m) {
            m.classList.add('active');
            m.style.display = 'flex';
            m.style.opacity = '1';
            m.style.pointerEvents = 'auto';
          }
        }, 600);
      }
    }

    function openStarterKitModal() {
      const m = document.getElementById('modal-starter-kit');
      if (m) {
        m.classList.add('active');
        m.style.display = 'flex';
        m.style.opacity = '1';
        m.style.pointerEvents = 'auto';
      }
    }

    function closeStarterKitModal() {
      const m = document.getElementById('modal-starter-kit');
      if (m) {
        m.classList.remove('active');
        m.style.display = 'none';
        m.style.opacity = '';
        m.style.pointerEvents = '';
      }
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
    }`;

const newStarterJs = `    // 1. STARTER KIT CON SCELTA DEL PRIMO CONDOTTIERO
    let selectedStarterCommanderId = 'valeria';

    function getStarterFactionInfo(faction) {
      const f = (faction || '').toLowerCase();
      if (f.includes('ferro') || f.includes('bastione')) return { icon: '🛡️', color: '#e67e22', name: 'Bastione di Ferro' };
      if (f.includes('ombra') || f.includes('cenere') || f.includes('necro')) return { icon: '💀', color: '#a55eea', name: 'Regno delle Ceneri' };
      if (f.includes('marea') || f.includes('acqua') || f.includes('flutti')) return { icon: '🌊', color: '#00d2d3', name: 'Dominio delle Maree' };
      if (f.includes('luce') || f.includes('aurora') || f.includes('giudizio')) return { icon: '⚖️', color: '#fed330', name: 'Enclave della Luce' };
      if (f.includes('fiamma') || f.includes('forgia') || f.includes('fuoco')) return { icon: '🔥', color: '#eb3b5a', name: 'Forgia Vivente' };
      return { icon: '👑', color: '#e5b958', name: faction || 'Neutrale' };
    }

    function renderStarterCommanderPicker() {
      const container = document.getElementById('starter-commanders-grid');
      if (!container) return;
      container.innerHTML = '';

      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      const allComms = Object.values(COMMANDERS);

      allComms.forEach(comm => {
        const isSelected = (comm.id === selectedStarterCommanderId);
        const card = document.createElement('div');
        card.className = \`starter-comm-card \${isSelected ? 'selected' : ''}\`;
        card.onclick = () => selectStarterCommander(comm.id);

        const fInfo = getStarterFactionInfo(comm.faction);
        const moveLabel = (typeof getLobbyMoveLabel === 'function') ? getLobbyMoveLabel(comm.move) : comm.move;

        card.innerHTML = \`
          <div class="comm-check">✓</div>
          <div style="font-size: 1.6rem; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.8)); margin-bottom: 1px;">
            \${comm.glyph || '👑'}
          </div>
          <div style="font-family: 'Cinzel', serif; font-size: 0.80rem; font-weight: 900; color: #fff; text-shadow: 0 1px 3px #000; line-height: 1.1;">
            \${comm.name}
          </div>
          <span style="font-size: 0.62rem; color: \${fInfo.color}; font-weight: 800; margin-top: 1px;">
            \${fInfo.icon} \${fInfo.name}
          </span>
          <div style="font-size: 0.64rem; font-weight: 700; color: #cad1e8; margin-top: 3px; background: rgba(0,0,0,0.45); padding: 2px 5px; border-radius: 4px;">
            🩸 <span style="color:#ff7675;">\${comm.hp}</span> • ⚔️ <span style="color:#ffd32a;">\${comm.att}</span>
          </div>
          <div style="font-size: 0.58rem; color: #8fa0b5; margin-top: 1px;">
            👣 \${moveLabel}
          </div>
        \`;
        container.appendChild(card);
      });

      updateStarterClaimButton();
    }

    function selectStarterCommander(commId) {
      if (!COMMANDERS[commId]) return;
      selectedStarterCommanderId = commId;
      if (typeof playSfx === 'function') playSfx('turn');

      const container = document.getElementById('starter-commanders-grid');
      if (container) {
        const cards = container.querySelectorAll('.starter-comm-card');
        const allComms = Object.values(COMMANDERS);
        cards.forEach((c, idx) => {
          if (allComms[idx] && allComms[idx].id === commId) {
            c.classList.add('selected');
          } else {
            c.classList.remove('selected');
          }
        });
      }

      const badge = document.getElementById('starter-selected-badge');
      if (badge) {
        badge.textContent = \`👑 Selezionato: \${COMMANDERS[commId].name}\`;
      }

      updateStarterClaimButton();
    }

    function updateStarterClaimButton() {
      const btn = document.getElementById('btn-claim-starter-kit');
      if (!btn) return;
      const comm = COMMANDERS[selectedStarterCommanderId] || COMMANDERS['valeria'];
      btn.innerHTML = \`✨ RISCATTA STARTER KIT CON <strong>\${comm.name.toUpperCase()}</strong>\`;
    }

    function checkAndShowStarterKit() {
      if (!userState) return;
      // Se l'utente non ha riscattato il kit o ha il vecchio array con tutti e 10 sbloccati senza partite
      if (!userState.starterPackClaimed || (userState.unlockedCommanders && userState.unlockedCommanders.length === 10 && (!userState.matchesPlayed || userState.matchesPlayed === 0))) {
        userState.starterPackClaimed = false;
        setTimeout(() => {
          openStarterKitModal();
        }, 600);
      }
    }

    function openStarterKitModal() {
      renderStarterCommanderPicker();
      const m = document.getElementById('modal-starter-kit');
      if (m) {
        m.classList.add('active');
        m.style.display = 'flex';
        m.style.opacity = '1';
        m.style.pointerEvents = 'auto';
        if (typeof playSfx === 'function') playSfx('turn');
      }
    }

    function closeStarterKitModal() {
      const m = document.getElementById('modal-starter-kit');
      if (m) {
        m.classList.remove('active');
        m.style.display = 'none';
        m.style.opacity = '';
        m.style.pointerEvents = '';
      }
    }

    function claimStarterKit() {
      const chosenId = selectedStarterCommanderId || 'valeria';
      const chosenComm = COMMANDERS[chosenId] || COMMANDERS['valeria'];

      userState.starterPackClaimed = true;
      userState.unlockedCommanders = [chosenId]; // SOLO IL COMANDANTE SCELTO!
      userState.gold = (userState.gold || 0) + 500;

      // Imposta il comandante scelto come leader del Mazzo Base
      if (userState.decks && userState.decks['Mazzo Base']) {
        userState.decks['Mazzo Base'].commanderId = chosenId;
      }
      userState.activeDeckName = 'Mazzo Base';

      // 3 Buste gratuite Set Alpha
      for (let p = 0; p < 3; p++) {
        grantFreePackReward('alpha');
      }

      updateNavGold();
      saveCloudState();
      closeStarterKitModal();
      if (typeof playSfx === 'function') playSfx('victory');
      showToast(\`👑 \${chosenComm.name} è al tuo comando! Starter Kit riscattato (+500 🪙 e 3 Box aperte)!\`);

      if (typeof renderDeckBuilder === 'function') {
        renderDeckBuilder();
      }

      // Controlla subito se c'è anche il daily login
      setTimeout(checkAndShowDailyLogin, 800);
    }`;

const oldStarterJsRegex = /\/\/\s*1\.\s*STARTER KIT[\s\S]*?setTimeout\(checkAndShowDailyLogin,\s*800\);\s*\}/;
if (oldStarterJsRegex.test(html)) {
  html = html.replace(oldStarterJsRegex, newStarterJs);
  console.log("Updated Starter Kit JS logic!");
} else {
  console.warn("oldStarterJsRegex did not match!");
}

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log("Saved index.html and crownfall.html!");
