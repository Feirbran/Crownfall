const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Check current size and integrity
console.log('Original index.html size:', html.length);

// 2. Prepare the complete applyLanguage function
const newApplyLanguage = `function applyLanguage() {
      const lang = currentLanguage || 'en';
      const isEn = (lang === 'en');

      // --- Navigation Bar ---
      const navFeedback = document.getElementById('btn-nav-feedback');
      if (navFeedback) navFeedback.textContent = isEn ? '💬 Beta Feedback' : '💬 Feedback Beta';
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
      if (navShop) navShop.textContent = isEn ? '📦 Card Packs' : '📦 Mercato Box';

      if (typeof updateNavGold === 'function') updateNavGold();
      if (typeof updateAdminUIState === 'function') updateAdminUIState();

      // --- Lore & Tactical Tutorial Containers ---
      try {
        if (!window._LORE_HTML_IT) {
          const lEl = document.querySelector('#pane-lore .lore-content-pane');
          if (lEl) window._LORE_HTML_IT = lEl.innerHTML;
        }
        if (!window._TUTORIAL_HTML_IT) {
          const tEl = document.querySelector('#pane-tutorial .tutorial-container');
          if (tEl) window._TUTORIAL_HTML_IT = tEl.innerHTML;
        }

        if (typeof LORE_TUTORIAL_I18N !== 'undefined' && LORE_TUTORIAL_I18N.en) {
          const lEl = document.querySelector('#pane-lore .lore-content-pane');
          if (lEl) lEl.innerHTML = isEn ? LORE_TUTORIAL_I18N.en.lore : window._LORE_HTML_IT;
          const tEl = document.querySelector('#pane-tutorial .tutorial-container');
          if (tEl) tEl.innerHTML = isEn ? LORE_TUTORIAL_I18N.en.tutorial : window._TUTORIAL_HTML_IT;
        }
      } catch(e) {}

      // --- Auth Pane ---
      const authP = document.querySelector('#pane-auth .auth-header p');
      if (authP) authP.innerHTML = isEn ? 'Cloud Authentication & Deck Synchronization.<br>Enter the Dark Fantasy Arena.' : 'Autenticazione Cloud & Deck Synchronization.<br>Entra nell\\'Arena Dark Fantasy.';
      const tabLogin = document.getElementById('tab-login');
      if (tabLogin) tabLogin.textContent = isEn ? 'Login' : 'Accedi';
      const tabReg = document.getElementById('tab-register');
      if (tabReg) tabReg.textContent = isEn ? 'Register' : 'Registrati';
      const authSubBtn = document.getElementById('auth-submit-btn');
      if (authSubBtn) {
        const isReg = (typeof currentAuthMode !== 'undefined' && currentAuthMode === 'register');
        authSubBtn.textContent = isEn
          ? (isReg ? 'REGISTER IN CLOUD REALM' : 'LOGIN TO CLOUD REALM')
          : (isReg ? 'REGISTRATI AL REGNO CLOUD' : 'ACCEDI AL REGNO CLOUD');
      }
      const fieldUserLbl = document.querySelector('#field-username label');
      if (fieldUserLbl) fieldUserLbl.textContent = isEn ? 'Commander Username' : 'Nome Condottiero';
      const inpUser = document.getElementById('auth-username');
      if (inpUser) inpUser.placeholder = isEn ? 'Enter public username...' : 'Inserisci username pubblico...';
      const fieldEmailLbl = document.querySelector('.auth-form .form-field:nth-of-type(2) label');
      if (fieldEmailLbl) fieldEmailLbl.textContent = isEn ? 'Email / Seal' : 'Email Sigillo';
      const fieldEmailInp = document.getElementById('auth-email');
      if (fieldEmailInp) fieldEmailInp.placeholder = isEn ? 'commander@veridia.com' : 'condottiero@veridia.com';
      const fieldPassLbl = document.querySelector('.auth-form .form-field:nth-of-type(3) label');
      if (fieldPassLbl) fieldPassLbl.textContent = isEn ? 'Password / Seal' : 'Password / Sigillo';
      const fieldPassInp = document.getElementById('auth-password');
      if (fieldPassInp) fieldPassInp.placeholder = isEn ? 'Enter password...' : 'Inserisci password...';
      const guestBtn = document.querySelector('#pane-auth button.btn-gold');
      if (guestBtn) guestBtn.textContent = isEn ? 'PLAY AS GUEST (OFFLINE)' : 'GIOCA COME OSPITE (OFFLINE)';
      const guestSub = document.querySelector('#pane-auth .auth-form > p');
      if (guestSub) guestSub.textContent = isEn ? 'Skip login and jump straight into local play' : 'Salta il login e inizia subito a giocare in locale';

      // --- Home Pane ---
      const homeSub = document.querySelector('#pane-home .home-subtitle');
      if (homeSub) homeSub.textContent = isEn ? 'Dark Fantasy Chess-TCG Arena' : 'Arena TCG Dark Fantasy';
      const heroTag = document.querySelector('#pane-home .hh-tag');
      if (heroTag) heroTag.textContent = isEn ? 'VERSION 4.7 • STANDARD LEAGUE' : 'VERSIONE 4.7 • LEGA STANDARD';
      const heroTitle = document.querySelector('#pane-home .hh-title');
      if (heroTitle) heroTitle.textContent = isEn ? 'THE DUEL FOR THE CROWN' : 'IL DUELLO DELLA CORONA';
      const heroDesc = document.querySelector('#pane-home .hh-desc');
      if (heroDesc) heroDesc.textContent = isEn
        ? 'Deploy your army on the 8x8 Board of Judgment, channel Mana through ancient Altars and decapitate the enemy Commander.'
        : 'Schiera la tua armata sulla Zolla del Giudizio 8x8, canalizza il Mana dagli Altari ancestrali e decapita il Comandante nemico.';
      const heroBtnAi = document.querySelector('#pane-home .btn-hero-primary span:last-child');
      if (heroBtnAi) heroBtnAi.textContent = isEn ? 'QUICK DUEL VS AI' : 'BATTAGLIA RAPIDA VS IA';
      const heroBtnSecs = document.querySelectorAll('#pane-home .btn-hero-secondary span:last-child');
      if (heroBtnSecs.length >= 2) {
        heroBtnSecs[0].textContent = isEn ? 'MULTIPLAYER LOBBY' : 'LOBBY MULTIPLAYER';
        heroBtnSecs[1].textContent = isEn ? 'TACTICAL ACADEMY' : 'ACCADEMIA TATTICA';
      }
      const statLbls = document.querySelectorAll('#pane-home .hsb-lbl');
      if (statLbls.length >= 4) {
        statLbls[0].textContent = isEn ? 'Played' : 'Giocate';
        statLbls[1].textContent = isEn ? 'Won' : 'Vinte';
        statLbls[2].textContent = isEn ? 'Lost' : 'Perse';
        statLbls[3].textContent = isEn ? 'Winrate' : 'Winrate';
      }
      const statHeader = document.querySelector('#pane-home .hsb-header span:last-child');
      if (statHeader) statHeader.textContent = isEn ? 'Arena Statistics' : 'Statistiche Arena';
      const profileName = document.querySelector('#pane-home .hp-name');
      if (profileName && (!userState || !userState.username)) {
        profileName.textContent = isEn ? 'Unauthenticated Commander' : 'Condottiero non autenticato';
      }
      const profileSub = document.querySelector('#pane-home .hp-meta');
      if (profileSub && (!userState || !userState.username)) {
        profileSub.textContent = isEn ? 'Offline / Guest Progression' : 'Progressione Offline / Ospite';
      }
      const deckBadgeLbl = document.querySelector('#pane-home .hp-badge');
      if (deckBadgeLbl && deckBadgeLbl.textContent.includes('Mazz') || (deckBadgeLbl && deckBadgeLbl.textContent.includes('Deck'))) {
        const dCount = (userState && userState.decks) ? Object.keys(userState.decks).length : 1;
        deckBadgeLbl.textContent = isEn ? \`\${dCount} Registered Decks\` : \`\${dCount} Mazzi Registrati\`;
      }

      // Home Chronicles Box
      const hlBadge = document.querySelector('#pane-home .hl-badge');
      if (hlBadge) hlBadge.textContent = isEn ? 'CHRONICLES OF VERIDIA' : 'CRONACHE DI VERIDIA';
      const hlTitle = document.querySelector('#pane-home .home-lore-header h3');
      if (hlTitle) hlTitle.textContent = isEn ? '📖 The Five Orders' : '📖 I Cinque Ordini';
      const hlText = document.querySelector('#pane-home .home-lore-text');
      if (hlText) {
        hlText.innerHTML = isEn
          ? 'Following the <em>Subtraction of the Absolute</em>, the Primal Crown shattered. The five reigning Orders clash for dominance: <strong>Iron Bastion</strong>, <strong>Ashes of Judgment</strong>, <strong>Abyssal Tide</strong>, <strong>Eternal Silence</strong>, and <strong>Magma Forge</strong>.'
          : 'Dopo la <em>Sottrazione dell\\'Assoluto</em>, la Corona Primordiale si è spezzata. I cinque Ordini dominanti si sfidano: <strong>Bastione di Ferro</strong>, <strong>Ceneri del Giudizio</strong>, <strong>Marea Abissale</strong>, <strong>Silenzio Eterno</strong> e <strong>Forgia del Magma</strong>.';
      }

      // Home Actions (Right Column)
      const actionsTitle = document.querySelector('#pane-home .actions-title');
      if (actionsTitle) actionsTitle.textContent = isEn ? '⚔️ ARENA & ARMORY' : '⚔️ ARENA & ARMERIA';

      const arenaActionTitle = document.querySelector('.battle-arena-action .action-title');
      if (arenaActionTitle) arenaActionTitle.textContent = isEn ? 'BATTLE LOBBY & LIVE DUELS' : 'LOBBY DI BATTAGLIA & STANZE LIVE';
      const arenaActionDesc = document.querySelector('.battle-arena-action .action-desc');
      if (arenaActionDesc) arenaActionDesc.textContent = isEn
        ? 'Select your opponent Commander, configure custom matches, or duel online against other players in P2P rooms!'
        : 'Scegli il Comandante avversario, configura match personalizzati o duella online contro altri giocatori in stanze P2P!';
      const arenaActionBtn = document.querySelector('.battle-arena-action .action-btn');
      if (arenaActionBtn) arenaActionBtn.textContent = isEn ? 'OPEN LOBBY' : 'APRI LOBBY';

      const deckActionTitle = document.querySelector('.deck-action .action-title');
      if (deckActionTitle) deckActionTitle.textContent = isEn ? 'ARENA DECKBUILDER' : 'DECKBUILDER ARENA';
      const deckActionBadge = document.querySelector('.deck-action .action-badge');
      if (deckActionBadge) deckActionBadge.textContent = isEn ? '40 CARDS STANDARD' : '40 CARTE STANDARD';
      const deckActionDesc = document.querySelector('.deck-action .action-desc');
      if (deckActionDesc) deckActionDesc.textContent = isEn
        ? 'Build your custom spellbook or use the 40-card AI Professional Auto-Complete.'
        : 'Costruisci il tuo grimorio personalizzato o usa l\\'Autocompletamento Professionale IA a 40 carte.';
      const deckActionBtn = document.querySelector('.deck-action .action-btn');
      if (deckActionBtn) deckActionBtn.textContent = isEn ? 'BUILD DECK' : 'COMPONI MAZZO';

      const shopActionTitle = document.querySelector('.pack-shop-action .action-title');
      if (shopActionTitle) shopActionTitle.textContent = isEn ? 'PACK MARKET & CARD UNBOXING' : 'MERCATO BOX & SBUSTA BUSTINE';
      const shopActionBadge = document.querySelector('.pack-shop-action .action-badge');
      if (shopActionBadge) shopActionBadge.textContent = isEn ? 'REWARDS' : 'RICOMPENSE';
      const shopActionDesc = document.querySelector('.pack-shop-action .action-desc');
      if (shopActionDesc) shopActionDesc.textContent = isEn
        ? 'Spend gold coins earned from battles to open expansion boxes and unlock Rare and Mythic cards!'
        : 'Spendi le monete d\\'oro vinte nelle battaglie per aprire box d\\'espansione e sbloccare carte Rare e Mitiche!';
      const shopActionBtn = document.querySelector('.pack-shop-action .action-btn');
      if (shopActionBtn) shopActionBtn.textContent = isEn ? 'OPEN PACK (100 🪙)' : 'SBUSTA (100 🪙)';

      const miniTitles = document.querySelectorAll('#pane-home .mini-title');
      const miniDescs = document.querySelectorAll('#pane-home .mini-desc');
      if (miniTitles.length >= 2) {
        miniTitles[0].textContent = isEn ? 'Tactical Academy' : 'Accademia Tattica';
        miniTitles[1].textContent = isEn ? 'Grimoire of Lore' : 'Grimorio della Lore';
      }
      if (miniDescs.length >= 2) {
        miniDescs[0].textContent = isEn ? 'Guide to movement, range, altars & phases' : 'Guida a movimento, gittata, altari e fasi';
        miniDescs[1].textContent = isEn ? 'The 5 Commanders, the Subtraction & the Shards' : 'I 5 Comandanti, la Sottrazione e i Frammenti';
      }

      const legalFooter = document.querySelector('#pane-home .home-legal-footer');
      if (legalFooter) {
        legalFooter.innerHTML = isEn
          ? '<div>© 2024–2026 <strong>CROWNFALL</strong> — Conceived & Designed by <strong>Federico Navarra (Feirbran)</strong>. All rights reserved.</div>' +
            '<div style="font-size: 0.70rem; color: #6e768e; margin-top: 4px;">Intellectual Property & Game Design protected under the Berne Convention for the Protection of Literary and Artistic Works. Unauthorized reproduction, plagiarism, commercial cloning, or physical production is strictly prohibited.</div>'
          : '<div>© 2024–2026 <strong>CROWNFALL</strong> — Ideato da <strong>Federico Navarra (Feirbran)</strong>. Tutti i diritti riservati.</div>' +
            '<div style="font-size: 0.70rem; color: #6e768e; margin-top: 4px;">Proprietà Intellettuale &amp; Game Design protetti e tutelati ai sensi delle convenzioni internazionali sul diritto d\\'autore (Convenzione di Berna). È severamente vietata la riproduzione, il plagio, la clonazione, la produzione fisica non autorizzata o lo sfruttamento commerciale del sistema di gioco da tavolo, del catalogo carte e dell\\'universo narrativo di Veridia.</div>';
      }

      // --- Deck Builder UI ---
      const arenaSearch = document.getElementById('arena-search');
      if (arenaSearch) arenaSearch.placeholder = isEn ? '🔍 Search card name...' : '🔍 Cerca nome...';
      const fAllMana = document.querySelector('.mana-pip-filter[data-mana="all"]');
      if (fAllMana) fAllMana.textContent = isEn ? 'All' : 'Tutti';
      const fTypeAll = document.getElementById('filter-type-all');
      if (fTypeAll) fTypeAll.textContent = isEn ? 'All' : 'Tutto';
      const fTypeAltar = document.getElementById('filter-type-altar');
      if (fTypeAltar) fTypeAltar.textContent = isEn ? '🏛️ Altars' : '🏛️ Altari';
      const fTypeUnit = document.getElementById('filter-type-unit');
      if (fTypeUnit) fTypeUnit.textContent = isEn ? 'Miniatures' : 'Truppe';
      const fTypeSpell = document.getElementById('filter-type-spell');
      if (fTypeSpell) fTypeSpell.textContent = isEn ? 'Spells' : 'Sortilegi';
      const fSetAll = document.getElementById('filter-set-all');
      if (fSetAll) fSetAll.textContent = isEn ? 'All Sets' : 'Tutti i Set';
      const btnNewDeck = document.querySelector('#pane-deck .arena-filter-group button:nth-of-type(1)');
      if (btnNewDeck) btnNewDeck.textContent = isEn ? '+ New' : '+ Nuovo';
      const btnTutDeck = document.querySelector('#pane-deck .arena-filter-group button:nth-of-type(2)');
      if (btnTutDeck) btnTutDeck.textContent = isEn ? '📖 Deckbuilding Guide' : '📖 Guida Deckbuilding';

      const trayCommLabel = document.querySelector('.tray-commander-banner div div div:first-child');
      if (trayCommLabel) trayCommLabel.textContent = isEn ? 'Commander' : 'Comandante';
      const trayCommSub = document.querySelector('.tray-commander-banner div div div:last-child');
      if (trayCommSub) trayCommSub.textContent = isEn ? 'Click to change' : 'Clicca per cambiare';
      const trayCommEdit = document.querySelector('.tray-commander-banner > span:last-child');
      if (trayCommEdit) trayCommEdit.textContent = isEn ? 'Edit' : 'Modifica';

      const mcTitle = document.querySelector('.tray-mana-curve-wrap .tmc-header span:first-child');
      if (mcTitle) mcTitle.textContent = isEn ? 'Mana Curve 💧' : 'Curva di Mana 💧';
      const archTitle = document.querySelector('.tray-archetypes-wrap .tmc-header span');
      if (archTitle) archTitle.textContent = isEn ? '🎯 Synergies & Archetypes' : '🎯 Sinergie & Archetipi';

      const btnAutoComplete = document.querySelector('.tray-footer-actions button.btn-gold');
      if (btnAutoComplete) btnAutoComplete.textContent = isEn ? '✨ Auto-Complete (40 Cards)' : '✨ Autocompleta (40 Carte)';
      const btnSaveDeck = document.querySelector('.tray-footer-actions button.btn-arena-done');
      if (btnSaveDeck) btnSaveDeck.textContent = isEn ? 'SAVE DECK' : 'SALVA MAZZO';

      // --- Shop / Packs UI ---
      const shopH2 = document.querySelector('#pane-packs .pack-shop-container h2');
      if (shopH2) shopH2.textContent = isEn ? 'Skirmish Box Market' : 'Mercato Skirmish Box';
      const shopP = document.querySelector('#pane-packs .pack-shop-container > p');
      if (shopP) shopP.textContent = isEn ? 'Spend Gold earned from battles to purchase Expansion 1 Blind Packs and unlock new Commanders and cards!' : "Spendi l'Oro guadagnato vincendo le battaglie per acquistare i Blind Pack dell'Espansione 1 e sbloccare nuovi Comandanti e carte!";
      const shopBoxTitle = document.querySelector('.shop-box-card > span:first-child');
      if (shopBoxTitle) shopBoxTitle.textContent = isEn ? 'SET β — HEIRS OF SECESSION' : 'SET β — EREDI DELLA SECESSIONE';
      const shopBoxDesc = document.querySelector('.shop-box-card > p');
      if (shopBoxDesc) {
        shopBoxDesc.innerHTML = isEn
          ? 'Contains <strong>5 Guaranteed Cards</strong>:<br><span style="color:var(--gold-primary); font-weight:700;">⚔️ 2 Miniatures</span> • <span style="color:var(--mana-cyan); font-weight:700;">🏛️ 1 Altar</span> • <span style="color:#ffd32a; font-weight:700;">✨ 2 Spells</span><br><span style="font-size:0.78rem; color:#a55eea;">+ Chance to awaken a Set β Commander!</span>'
          : 'Contiene <strong>5 Carte Garantite</strong>:<br><span style="color:var(--gold-primary); font-weight:700;">⚔️ 2 Miniature</span> • <span style="color:var(--mana-cyan); font-weight:700;">🏛️ 1 Altare</span> • <span style="color:#ffd32a; font-weight:700;">✨ 2 Incantesimi</span><br><span style="font-size:0.78rem; color:#a55eea;">+ Possibilità di risvegliare un Comandante Set β!</span>';
      }
      const shopBoxCost = document.querySelector('.shop-box-card > div:nth-of-type(2)');
      if (shopBoxCost) shopBoxCost.textContent = isEn ? 'Cost: 100 🪙' : 'Costo: 100 🪙';
      const shopBuyBtn = document.querySelector('.shop-box-card button.btn-arena-done');
      if (shopBuyBtn) shopBuyBtn.textContent = isEn ? 'BUY BOX (100 🪙)' : 'ACQUISTA BOX (100 🪙)';

      // --- Battle Lobby ---
      const lobbyH2 = document.querySelector('#pane-battle-lobby .lobby-main-col h2');
      if (lobbyH2) lobbyH2.textContent = isEn ? 'Battle Lobby' : 'Lobby di Battaglia';
      const lobbyP = document.querySelector('#pane-battle-lobby .lobby-main-col p');
      if (lobbyP) lobbyP.textContent = isEn ? 'Train against tactical AI or challenge an online Commander in real-time.' : 'Scegli se allenarti contro l\\'IA tattica o sfidare un Condottiero online in tempo reale.';
      const lobbyCardTitles = document.querySelectorAll('#pane-battle-lobby .lobby-card-title span:last-child');
      if (lobbyCardTitles.length >= 2) {
        lobbyCardTitles[0].textContent = isEn ? 'Skirmish vs AI' : 'Skirmish vs IA';
        lobbyCardTitles[1].textContent = isEn ? 'Online Multiplayer Duel' : 'Duello Multiplayer Online';
      }
      const lobbyLabels = document.querySelectorAll('#pane-battle-lobby .lobby-field-label');
      if (lobbyLabels.length >= 4) {
        lobbyLabels[0].textContent = isEn ? '📜 Your Spellbook:' : '📜 Tuo Grimorio:';
        lobbyLabels[1].textContent = isEn ? '👹 Opponent AI Commander:' : '👹 Condottiero IA Avversario:';
        lobbyLabels[2].textContent = isEn ? '📜 Your Spellbook:' : '📜 Tuo Grimorio:';
        lobbyLabels[3].textContent = isEn ? '🔑 Or join with room code:' : '🔑 Oppure entra con codice:';
      }
      const btnStartAi = document.querySelector('#pane-battle-lobby .lobby-mode-card button.btn-gold');
      if (btnStartAi) btnStartAi.textContent = isEn ? '⚔️ PLAY VS AI' : '⚔️ GIOCA VS IA';
      const btnHost = document.querySelector('#pane-battle-lobby .multiplayer-card button.btn-gold');
      if (btnHost) btnHost.textContent = isEn ? '👑 CREATE ROOM (HOST)' : '👑 CREA STANZA (HOST)';
      const btnJoin = document.querySelector('#pane-battle-lobby .multiplayer-card button.btn-crimson');
      if (btnJoin) btnJoin.textContent = isEn ? '⚔️ JOIN WITH CODE' : '⚔️ ENTRA CON CODICE';
      const btnPaste = document.querySelector('#pane-battle-lobby .lobby-btn-paste');
      if (btnPaste) btnPaste.textContent = isEn ? '📋 Paste' : '📋 Incolla';
      const joinInput = document.getElementById('join-room-input');
      if (joinInput) joinInput.placeholder = isEn ? 'E.G. CF-8492' : 'ES. CF-8492';
      const openRoomsTitle = document.querySelector('#pane-battle-lobby .open-rooms-title span:first-child');
      if (openRoomsTitle) openRoomsTitle.textContent = isEn ? '🏛️ OPEN ROOMS' : '🏛️ STANZE APERTE';
      const openRoomsDesc = document.querySelector('#pane-battle-lobby .lobby-open-rooms-panel p');
      if (openRoomsDesc) openRoomsDesc.innerHTML = isEn
        ? 'Online Commanders appear here in real-time. Click <strong>"CHALLENGE"</strong> to duel instantly!'
        : 'I Condottieri online compaiono qui in tempo reale. Clicca su <strong>"SFIDA ORA"</strong> per duellare istantaneamente!';
      const openRoomsRefresh = document.querySelector('#pane-battle-lobby .open-rooms-header button');
      if (openRoomsRefresh) openRoomsRefresh.textContent = isEn ? '🔄 Refresh' : '🔄 Aggiorna';

      // --- Overlays ---
      const scHeader = document.getElementById('sc-header-text');
      if (scHeader) scHeader.textContent = isEn ? 'CARD SUMMONED' : 'CARTA EVOCATA';
      const clashTitle = document.querySelector('.clash-header .clash-title');
      if (clashTitle) clashTitle.textContent = isEn ? 'TACTICAL COMBAT ON THE BOARD' : 'SCONTRO TATTICO SULLA PLANCIA';
      const clashAttBadge = document.getElementById('clash-att-badge');
      if (clashAttBadge) clashAttBadge.textContent = isEn ? 'ATTACKER' : 'ATTACCANTE';
      const clashDefBadge = document.getElementById('clash-def-badge');
      if (clashDefBadge) clashDefBadge.textContent = isEn ? 'DEFENDER' : 'DIFENSORE';
      const clashDismissBtns = document.querySelectorAll('.clash-dismiss-btn');
      clashDismissBtns.forEach(btn => btn.textContent = isEn ? 'Continue (Space / Click) ➔' : 'Continua (Spazio / Click) ➔');
      const clashHints = document.querySelectorAll('.clash-footer-hint');
      clashHints.forEach(h => h.textContent = isEn ? 'Press Spacebar or click anywhere to close' : 'Premi Barra Spaziatrice o clicca ovunque per chiudere');

      // --- Battle HUD & Phase Tracker ---
      const hudActionLbls = document.querySelectorAll('.hud-actions-label');
      hudActionLbls.forEach(el => el.textContent = (isEn ? 'Actions' : 'Azioni') + ': ');
      const btnSurrender = document.getElementById('btn-surrender');
      if (btnSurrender) btnSurrender.textContent = isEn ? '🏳️ Surrender' : '🏳️ Resa';
      const btnBattleFb = document.getElementById('btn-battle-feedback');
      if (btnBattleFb) btnBattleFb.textContent = isEn ? '💬 Feedback' : '💬 Feedback';
      const activeCardsTitle = document.querySelector('.active-field-header strong');
      if (activeCardsTitle) activeCardsTitle.textContent = isEn ? '🛡️ ACTIVE UNITS & STRUCTURES' : '🛡️ TRUPPE & STRUTTURE IN CAMPO';
      const activeCardsHint = document.querySelector('.active-field-header span:last-child');
      if (activeCardsHint) activeCardsHint.textContent = isEn ? 'Hover or click to highlight piece on the board' : 'Passa sopra o clicca per evidenziare la pedina sulla plancia';

      for (let i = 1; i <= 4; i++) {
        const stepEl = document.getElementById(\`phase-step-\${i}\`);
        if (stepEl) {
          const fullEl = stepEl.querySelector('.phase-label-full');
          const shortEl = stepEl.querySelector('.phase-label-short');
          if (i === 1) {
            if (fullEl) fullEl.textContent = isEn ? 'Phase 1: Upkeep' : '1ª Fase: Mantenimento';
            if (shortEl) shortEl.textContent = isEn ? '1: Upkeep' : '1: Mantenimento';
          } else if (i === 2) {
            if (fullEl) fullEl.textContent = isEn ? 'Phase 2: Actions / Move' : '2ª Fase: Azioni / Movimento';
            if (shortEl) shortEl.textContent = isEn ? '2: Actions ⚔️' : '2: Azioni ⚔️';
          } else if (i === 3) {
            if (fullEl) fullEl.textContent = isEn ? 'Phase 3: Final Upkeep' : '3ª Fase: Mantenimento';
            if (shortEl) shortEl.textContent = isEn ? '3: Upkeep 💧' : '3: Mantenimento';
          } else if (i === 4) {
            if (fullEl) fullEl.textContent = isEn ? 'Phase 4: End Turn' : '4ª Fase: Fine Turno';
            if (shortEl) shortEl.textContent = isEn ? '4: End ⏳' : '4: Fine';
          }
        }
      }

      // --- Feedback Modal ---
      const fbTitle = document.getElementById('fb-modal-title');
      if (fbTitle) fbTitle.textContent = isEn ? 'SUBMIT BETA FEEDBACK' : 'INVIA FEEDBACK BETA';
      const fbSub = document.getElementById('fb-modal-subtitle');
      if (fbSub) fbSub.textContent = isEn ? 'Your comments and bug reports directly shape the future of Crownfall!' : 'I tuoi commenti e segnalazioni guidano lo sviluppo di Crownfall!';
      const fbLblCat = document.getElementById('fb-lbl-category');
      if (fbLblCat) fbLblCat.textContent = isEn ? 'Report Category:' : 'Categoria Segnalazione:';
      const fbCatBug = document.getElementById('fb-cat-bug');
      if (fbCatBug) fbCatBug.textContent = isEn ? '🐛 Bug Report' : '🐛 Bug Report';
      const fbCatBal = document.getElementById('fb-cat-balance');
      if (fbCatBal) fbCatBal.textContent = isEn ? '⚖️ Card Balance' : '⚖️ Balance';
      const fbCatUi = document.getElementById('fb-cat-ui');
      if (fbCatUi) fbCatUi.textContent = isEn ? '🎨 Visuals & UI' : '🎨 UI / UX';
      const fbCatSug = document.getElementById('fb-cat-suggestion');
      if (fbCatSug) fbCatSug.textContent = isEn ? '💡 Suggestion' : '💡 Suggestion';
      const fbCatGen = document.getElementById('fb-cat-general');
      if (fbCatGen) fbCatGen.textContent = isEn ? '⭐ General' : '⭐ General';
      const fbLblRate = document.getElementById('fb-lbl-rating');
      if (fbLblRate) fbLblRate.textContent = isEn ? 'Overall Rating (1-5):' : 'Valutazione Complessiva (1-5):';
      const fbLblSub = document.getElementById('fb-lbl-subject');
      if (fbLblSub) fbLblSub.textContent = isEn ? 'Title / Subject (Summary):' : 'Titolo / Oggetto (Sintesi):';
      const fbInpSub = document.getElementById('fb-input-title');
      if (fbInpSub) fbInpSub.placeholder = isEn ? "E.g. 'Knight move blocked', 'Valeria feels great to play'..." : "Es. 'Blocco su mossa del cavallo', 'Ottimo bilanciamento'...";
      const fbLblMsg = document.getElementById('fb-lbl-message');
      if (fbLblMsg) fbLblMsg.innerHTML = isEn ? 'Detailed Description: <span style="color:#ff7675;">*</span>' : 'Descrizione Dettagliata: <span style="color:#ff7675;">*</span>';
      const fbInpMsg = document.getElementById('fb-input-message');
      if (fbInpMsg) fbInpMsg.placeholder = isEn ? "Describe what happened, what you were doing, or what you'd like improved..." : "Descrivi cosa è successo o cosa vorresti migliorare...";
      const fbLblCt = document.getElementById('fb-lbl-contact');
      if (fbLblCt) fbLblCt.textContent = isEn ? 'Reddit Username or Contact (Optional):' : 'Reddit Username o Contatto (Opzionale):';
      const fbInpCt = document.getElementById('fb-input-contact');
      if (fbInpCt) fbInpCt.placeholder = isEn ? 'E.g. u/yourname, Discord tag, or Email...' : 'Es. u/yourname, Discord tag o Email...';
      const fbInfoDiag = document.getElementById('fb-info-diagnostics');
      if (fbInfoDiag) fbInfoDiag.textContent = isEn ? 'Device, browser, screen resolution, and current match context included automatically.' : 'Dati tecnici (browser, risoluzione, utente e stato partita) verranno allegati automaticamente per facilitare la risoluzione.';
      const fbBtnCancel = document.getElementById('fb-btn-cancel');
      if (fbBtnCancel) fbBtnCancel.textContent = isEn ? 'Cancel' : 'Annulla';
      const fbBtnSubmit = document.getElementById('fb-btn-submit');
      if (fbBtnSubmit) fbBtnSubmit.textContent = isEn ? 'SUBMIT FEEDBACK 🚀' : 'INVIA SEGNALAZIONE 🚀';

      // --- Match Logs Modal Filters ---
      const logSearch = document.getElementById('log-search-filter');
      if (logSearch) logSearch.placeholder = isEn ? "🔍 Search logs (e.g. 'Damage', 'Valeria', 'Spell')..." : "🔍 Cerca nei log (es. 'Danno', 'Valeria', 'Effetto')...";
      const btnLogAll = document.getElementById('btn-log-filter-all');
      if (btnLogAll) {
        const c = document.getElementById('log-count-all');
        btnLogAll.innerHTML = \`\${isEn ? 'TUTTI' : 'TUTTI'} (\${c ? c.outerHTML : '0'})\`;
      }

      // --- Dynamic Re-renders for Active Screen ---
      if (typeof currentPane !== 'undefined') {
        if (currentPane === 'deck' && typeof renderDeckBuilder === 'function') {
          renderDeckBuilder();
        } else if (currentPane === 'battle-lobby') {
          if (typeof updateLobbyP1Preview === 'function') updateLobbyP1Preview();
          if (typeof updateLobbyP2Preview === 'function') updateLobbyP2Preview();
          if (typeof updateLobbyP2PPreview === 'function') updateLobbyP2PPreview();
        }
      }

      if (typeof battleState !== 'undefined' && battleState) {
        if (typeof updateHUD === 'function') updateHUD();
        if (typeof updatePhaseUI === 'function') updatePhaseUI();
        if (typeof renderHand === 'function') renderHand();
        if (typeof renderPieces === 'function') renderPieces();
        if (typeof renderActiveFieldCards === 'function') renderActiveFieldCards();
      }
    }`;

console.log('New applyLanguage built! Length:', newApplyLanguage.length);
