const fs = require('fs');

let raw = fs.readFileSync('index.html', 'utf8');

function replaceNormalized(src, search, replacement) {
  const isCrlf = src.includes('\r\n');
  const targetSearch = isCrlf ? search.replace(/\r?\n/g, '\r\n') : search.replace(/\r?\n/g, '\n');
  const targetRepl = isCrlf ? replacement.replace(/\r?\n/g, '\r\n') : replacement.replace(/\r?\n/g, '\n');
  
  const idx = src.indexOf(targetSearch);
  if (idx === -1) {
    throw new Error("Could not find search pattern:\n" + search.slice(0, 120));
  }
  return src.slice(0, idx) + targetRepl + src.slice(idx + targetSearch.length);
}

// -----------------------------------------------------------------------------
// 1. HTML: GLOBAL NAVIGATION
// -----------------------------------------------------------------------------
const oldNav = `<button class="btn-nav" id="btn-nav-admin-history" onclick="handleAdminDashboardClick()" title="Pannello Amministratore: Storico e Metadati Account">👑 Admin: Storico</button>
      <button class="btn-nav" onclick="showPaneDirect('lore')">Lore</button>
      <button class="btn-nav" onclick="showPaneDirect('tutorial')">Tutorial</button>
      <button class="btn-nav" onclick="showPane('home')">Menu</button>
      <button class="btn-nav" onclick="showPane('battle-lobby')">Battaglia</button>
      <button class="btn-nav" onclick="openDeckBuilder()">Grimorio</button>
      <button class="btn-nav" onclick="showPane('packs')">Mercato Box</button>`;

const newNav = `<button class="btn-nav" id="btn-nav-feedback" onclick="openFeedbackModal()" title="Invia Feedback / Submit Beta Feedback" style="border-color: #2ecc71; color: #2ecc71; font-weight: 700;">💬 Feedback</button>
      <button class="btn-nav" id="btn-nav-lang" onclick="toggleLanguage()" title="Cambia Lingua / Switch Language" style="font-weight: 800; border-color: var(--border-gold); color: var(--gold-primary);">🇬🇧 EN</button>
      <button class="btn-nav" id="btn-nav-admin-history" onclick="handleAdminDashboardClick()" title="Pannello Amministratore: Storico e Metadati Account">👑 Admin: Storico</button>
      <button class="btn-nav" id="btn-nav-lore" onclick="showPaneDirect('lore')">Lore</button>
      <button class="btn-nav" id="btn-nav-tutorial" onclick="showPaneDirect('tutorial')">Tutorial</button>
      <button class="btn-nav" id="btn-nav-menu" onclick="showPane('home')">Menu</button>
      <button class="btn-nav" id="btn-nav-battle" onclick="showPane('battle-lobby')">Battaglia</button>
      <button class="btn-nav" id="btn-nav-deck" onclick="openDeckBuilder()">Grimorio</button>
      <button class="btn-nav" id="btn-nav-shop" onclick="showPane('packs')">Mercato Box</button>`;

raw = replaceNormalized(raw, oldNav, newNav);
console.log("1. HTML Nav updated.");

// -----------------------------------------------------------------------------
// 2. HTML: BATTLE HUD ACTIONS
// -----------------------------------------------------------------------------
const oldBattleHud = `<button class="btn btn-hud-action btn-log-toggle" onclick="toggleBattleLogMobile()" title="Visualizza registro eventi">📜 Log</button>
          <button class="btn btn-crimson btn-surrender" id="btn-surrender" onclick="surrenderMatch()" title="Arrenditi ed esci dalla partita">🏳️ Resa</button>`;

const newBattleHud = `<button class="btn btn-hud-action btn-log-toggle" onclick="toggleBattleLogMobile()" title="Visualizza registro eventi">📜 Log</button>
          <button class="btn btn-hud-action" id="btn-battle-feedback" onclick="openFeedbackModal()" title="Invia feedback o segnala un bug durante la partita" style="color: #2ecc71; font-weight: 700;">💬 Feedback</button>
          <button class="btn btn-crimson btn-surrender" id="btn-surrender" onclick="surrenderMatch()" title="Arrenditi ed esci dalla partita">🏳️ Resa</button>`;

raw = replaceNormalized(raw, oldBattleHud, newBattleHud);
console.log("2. HTML Battle HUD updated.");

// -----------------------------------------------------------------------------
// 3. HTML: FEEDBACK MODAL
// -----------------------------------------------------------------------------
const oldToast = `<div id="app-toast">Notifica</div>`;
const newToastWithModal = `<!-- MODAL FEEDBACK BETA TESTER (REDDIT & COMMUNITY) -->
  <div id="modal-feedback-form" class="battle-modal-backdrop" style="z-index: 96000;" onclick="if(event.target===this) closeFeedbackModal()">
    <div class="battle-modal-window" style="max-width: 620px; width: 95%;">
      <div class="battle-modal-header">
        <div class="bmh-title-wrap">
          <span class="bmh-icon">💬</span>
          <div>
            <h3 class="bmh-title" id="fb-modal-title">INVIA FEEDBACK BETA</h3>
            <span class="bmh-subtitle" id="fb-modal-subtitle">I tuoi commenti e segnalazioni guidano lo sviluppo di Crownfall!</span>
          </div>
        </div>
        <button class="btn-close-modal" onclick="closeFeedbackModal()">Chiudi ✖</button>
      </div>

      <div style="padding: 18px 22px; display: flex; flex-direction: column; gap: 14px;">
        <!-- Categoria -->
        <div>
          <label style="display:block; font-size:0.78rem; font-weight:800; color:var(--gold-primary); text-transform:uppercase; margin-bottom:6px;" id="fb-lbl-category">
            Categoria Segnalazione:
          </label>
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap:6px;" id="fb-category-pills">
            <button type="button" class="btn active" id="fb-cat-bug" onclick="selectFeedbackCategory('bug')" style="padding:7px; font-size:0.75rem; text-align:center;">🐛 Bug Report</button>
            <button type="button" class="btn" id="fb-cat-balance" onclick="selectFeedbackCategory('balance')" style="padding:7px; font-size:0.75rem; text-align:center; background:#141724;">⚖️ Balance</button>
            <button type="button" class="btn" id="fb-cat-ui" onclick="selectFeedbackCategory('ui')" style="padding:7px; font-size:0.75rem; text-align:center; background:#141724;">🎨 UI / UX</button>
            <button type="button" class="btn" id="fb-cat-suggestion" onclick="selectFeedbackCategory('suggestion')" style="padding:7px; font-size:0.75rem; text-align:center; background:#141724;">💡 Suggestion</button>
            <button type="button" class="btn" id="fb-cat-general" onclick="selectFeedbackCategory('general')" style="padding:7px; font-size:0.75rem; text-align:center; background:#141724;">⭐ General</button>
          </div>
        </div>

        <!-- Rating / Stelle -->
        <div>
          <label style="display:block; font-size:0.78rem; font-weight:800; color:var(--gold-primary); text-transform:uppercase; margin-bottom:6px;" id="fb-lbl-rating">
            Valutazione Complessiva (1-5):
          </label>
          <div style="display:flex; gap:8px; align-items:center;" id="fb-rating-stars">
            <button type="button" class="btn" onclick="setFeedbackRating(1)" id="fb-star-1" style="padding:6px 12px; font-size:1.05rem; background:#141724;">⭐</button>
            <button type="button" class="btn" onclick="setFeedbackRating(2)" id="fb-star-2" style="padding:6px 12px; font-size:1.05rem; background:#141724;">⭐⭐</button>
            <button type="button" class="btn" onclick="setFeedbackRating(3)" id="fb-star-3" style="padding:6px 12px; font-size:1.05rem; background:#141724;">⭐⭐⭐</button>
            <button type="button" class="btn" onclick="setFeedbackRating(4)" id="fb-star-4" style="padding:6px 12px; font-size:1.05rem; background:#141724;">⭐⭐⭐⭐</button>
            <button type="button" class="btn active" onclick="setFeedbackRating(5)" id="fb-star-5" style="padding:6px 12px; font-size:1.05rem; background:rgba(229,185,88,0.2); border-color:var(--border-gold);">⭐⭐⭐⭐⭐</button>
          </div>
        </div>

        <!-- Titolo / Oggetto -->
        <div>
          <label style="display:block; font-size:0.78rem; font-weight:800; color:var(--text-muted); text-transform:uppercase; margin-bottom:4px;" id="fb-lbl-subject">
            Titolo / Oggetto (Sintesi):
          </label>
          <input type="text" id="fb-input-title" placeholder="Es. 'Blocco su mossa del cavallo', 'Ottimo bilanciamento'..." style="width:100%; padding:8px 12px; background:#080910; border:1px solid var(--border-frame); color:#fff; border-radius:4px; font-size:0.82rem;">
        </div>

        <!-- Messaggio / Descrizione -->
        <div>
          <label style="display:block; font-size:0.78rem; font-weight:800; color:var(--text-muted); text-transform:uppercase; margin-bottom:4px;" id="fb-lbl-message">
            Descrizione Dettagliata: <span style="color:#ff7675;">*</span>
          </label>
          <textarea id="fb-input-message" rows="4" placeholder="Descrivi cosa è successo o cosa vorresti migliorare..." style="width:100%; padding:8px 12px; background:#080910; border:1px solid var(--border-frame); color:#fff; border-radius:4px; font-size:0.82rem; resize:vertical; font-family:inherit;"></textarea>
        </div>

        <!-- Contatto / Reddit username (Opzionale) -->
        <div>
          <label style="display:block; font-size:0.78rem; font-weight:800; color:var(--text-muted); text-transform:uppercase; margin-bottom:4px;" id="fb-lbl-contact">
            Reddit Username o Contatto (Opzionale):
          </label>
          <input type="text" id="fb-input-contact" placeholder="Es. u/yourname, Discord tag o Email..." style="width:100%; padding:8px 12px; background:#080910; border:1px solid var(--border-frame); color:#fff; border-radius:4px; font-size:0.82rem;">
        </div>

        <!-- Box diagnostica automatica -->
        <div style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.07); border-radius:4px; padding:8px 12px; font-size:0.72rem; color:var(--text-muted); display:flex; align-items:center; gap:8px;">
          <span>ℹ️</span>
          <span id="fb-info-diagnostics">Dati tecnici (browser, risoluzione, utente e stato partita) verranno allegati automaticamente per facilitare la risoluzione.</span>
        </div>

        <!-- Pulsanti azione -->
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:4px;">
          <button type="button" class="btn" onclick="closeFeedbackModal()" id="fb-btn-cancel" style="background:#161926;">Annulla</button>
          <button type="button" class="btn btn-gold" onclick="submitUserFeedback()" id="fb-btn-submit" style="font-weight:800; padding:8px 18px;">INVIA SEGNALAZIONE 🚀</button>
        </div>
      </div>
    </div>
  </div>

  <div id="app-toast">Notifica</div>`;

raw = replaceNormalized(raw, oldToast, newToastWithModal);
console.log("3. HTML Feedback Modal added.");

// -----------------------------------------------------------------------------
// 4. HTML: ADMIN DASHBOARD TAB
// -----------------------------------------------------------------------------
const oldAdminTabs = `<button class="btn" id="btn-admin-tab-matches" onclick="switchAdminMainTab('matches')" style="font-size:0.80rem; padding:6px 14px; font-weight:700; background:#1a1e2e;">
            📊 Dettaglio Partite & Log
          </button>`;

const newAdminTabs = `<button class="btn" id="btn-admin-tab-matches" onclick="switchAdminMainTab('matches')" style="font-size:0.80rem; padding:6px 14px; font-weight:700; background:#1a1e2e;">
            📊 Dettaglio Partite & Log
          </button>
          <button class="btn" id="btn-admin-tab-feedbacks" onclick="switchAdminMainTab('feedbacks')" style="font-size:0.80rem; padding:6px 14px; font-weight:700; background:#1a1e2e;">
            💬 Feedback Tester (<span id="admin-feedbacks-badge-count">0</span>)
          </button>`;

raw = replaceNormalized(raw, oldAdminTabs, newAdminTabs);
console.log("4. HTML Admin Dashboard tab added.");

// -----------------------------------------------------------------------------
// 5. HTML: ADMIN FEEDBACKS VIEW CONTAINER
// -----------------------------------------------------------------------------
const oldAdminMatchesContainer = `<div class="match-history-list" id="match-history-list-container">
          <!-- Generato dinamicamente da renderMatchHistoryListForUser() -->
        </div>
      </div>`;

const newAdminMatchesAndFeedbacks = `<div class="match-history-list" id="match-history-list-container">
          <!-- Generato dinamicamente da renderMatchHistoryListForUser() -->
        </div>
      </div>

      <!-- VISTA 3: FEEDBACK RICEVUTI DAI TESTER (REDDIT & BETA) -->
      <div id="admin-view-feedbacks" style="display:none;">
        <div style="padding:10px 18px; background:#0c0e17; border-bottom:1px solid var(--border-frame); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <span style="font-size:0.76rem; color:var(--gold-primary); font-weight:800; text-transform:uppercase;">Filtra Categoria:</span>
            <select id="admin-feedback-filter-cat" onchange="renderAdminFeedbacksTable()" style="padding:6px 10px; background:#080910; border:1px solid var(--border-frame); color:#fff; border-radius:4px; font-size:0.76rem;">
              <option value="all">Tutte le Categorie</option>
              <option value="bug">🐛 Solo Bug Report</option>
              <option value="balance">⚖️ Bilanciamento Carte</option>
              <option value="ui">🎨 UI & Grafica</option>
              <option value="suggestion">💡 Suggerimenti & Idee</option>
              <option value="general">⭐ Impressioni Generali</option>
            </select>
          </div>
          <div style="display:flex; gap:8px;">
            <button class="btn btn-gold" style="padding:5px 12px; font-size:0.74rem;" onclick="exportAllFeedbacksJson()" title="Scarica tutti i feedback raccolti in formato JSON">💾 Esporta Feedback JSON</button>
          </div>
        </div>

        <div id="admin-feedbacks-container" style="padding:14px 18px; max-height:52vh; overflow-y:auto; display:flex; flex-direction:column; gap:10px;">
          <!-- Popolato dinamicamente da renderAdminFeedbacksTable() -->
        </div>
      </div>`;

raw = replaceNormalized(raw, oldAdminMatchesContainer, newAdminMatchesAndFeedbacks);
console.log("5. HTML Admin Feedbacks view container added.");

// -----------------------------------------------------------------------------
// 6. JS: ENGINE & DICTIONARIES INJECTION
// -----------------------------------------------------------------------------
const engineCode = `
    /* ==========================================================================
       I18N LOCALIZATION ENGINE & TRANSLATIONS (EN / IT)
       Default: Auto-detect (EN for Reddit/global testers, IT for Italian browsers)
       ========================================================================== */
    const I18N = {
      it: {
        // Nav & Header
        nav_gold: "🪙 {n} Oro",
        nav_lore: "Lore",
        nav_tutorial: "Tutorial",
        nav_menu: "Menu",
        nav_battle: "Battaglia",
        nav_deck: "Grimorio",
        nav_shop: "Mercato Box",
        nav_logout: "Esci",
        nav_feedback: "💬 Feedback",
        nav_admin: "👑 Admin: Storico",
        lang_btn: "🇮🇹 IT",

        // Auth
        auth_title: "CROWNFALL",
        auth_subtitle: "Autenticazione Cloud & Deck Synchronization.<br>Entra nell'Arena Dark Fantasy.",
        auth_tab_login: "Accedi",
        auth_tab_register: "Registrati",
        auth_field_username: "Nome Condottiero",
        auth_field_email: "Email Sigillo",
        auth_field_password: "Password / Sigillo",
        auth_submit_login: "ACCEDI AL REGNO CLOUD",
        auth_submit_register: "CREA ACCOUNT CONDOTTIERO",
        auth_guest_btn: "⚔️ GIOCA SUBITO (ACCESSO OSPITE IMMEDIATO)",
        auth_back_home: "🏛️ Torna al Menu Principale",
        auth_read_lore: "📖 Leggi la Lore",
        auth_tactical_academy: "⚔️ Accademia Tattica",

        // Home
        home_subtitle: "Lo Skirmish Tattico di Miniature, Grimori e Altari di Veridia",
        home_hero_tag: "⚡ SKIRMISH TATTICO DARK FANTASY",
        home_hero_title: "Entra sul Campo di Battaglia di Veridia",
        home_hero_desc: "Schiera Altari per canalizzare Mana, muovi le tue miniature con precisione scacchistica e scatena i devastanti Riti d'Arma del tuo Comandante per frantumare la corona avversaria.",
        home_quick_ai: "BATTAGLIA RAPIDA VS IA (+100 🪙)",
        home_lobby_p2p: "Lobby & Duello P2P (+200 🪙)",
        home_academy: "Accademia Tattica",
        home_stat_played: "Partite Giocate",
        home_stat_won: "Vittorie",
        home_stat_lost: "Sconfitte",
        home_stat_winrate: "Win Rate",
        home_admin_history_btn: "👑 Storico Admin & Dettagli",

        // Lobby
        lobby_title: "Lobby di Battaglia",
        lobby_subtitle: "Scegli se allenarti contro l'IA tattica o sfidare un Condottiero online in tempo reale.",
        lobby_ai_title: "Skirmish vs IA",
        lobby_ai_start_btn: "⚔️ GIOCA VS IA",
        lobby_p2p_title: "Duello Multiplayer Online",
        lobby_host_btn: "👑 CREA STANZA (HOST)",
        lobby_join_title: "🔑 Oppure entra con codice:",
        lobby_join_btn: "⚔️ ENTRA CON CODICE",
        lobby_paste_code: "📋 Incolla",
        lobby_open_rooms: "🏛️ STANZE APERTE",
        lobby_open_rooms_sub: "I Condottieri online compaiono qui in tempo reale. Clicca su <strong>'SFIDA ORA'</strong> per duellare istantaneamente!",
        lobby_challenge_now: "SFIDA ORA",
        lobby_refresh: "🔄 Aggiorna",
        lobby_active_deck_lbl: "📜 Tuo Grimorio:",
        lobby_ai_opp_lbl: "👹 Condottiero IA Avversario:",

        // Battle HUD
        hud_mana: "💧 Mana",
        hud_blood: "🩸 Sangue",
        hud_actions: "Azioni",
        hud_deck_tooltip: "Esamina carte rimaste nel tuo Grimorio",
        hud_grave_tooltip: "Esamina carte giocate e caduti nel Cimitero",
        hud_rite_btn: "🩸 Rito",
        hud_log_btn: "📜 Log",
        hud_surrender_btn: "🏳️ Resa",
        hud_feedback_btn: "💬 Feedback",
        hud_phase_1: "1ª Fase: Mantenimento",
        hud_phase_2: "2ª Fase: Azioni / Movimento",
        hud_phase_3: "3ª Fase: Mantenimento",
        hud_phase_4: "4ª Fase: Fine Turno",
        hud_phase_1_short: "1: Mant.",
        hud_phase_2_short: "2: Azioni ⚔️",
        hud_phase_3_short: "3: Mant.",
        hud_phase_4_short: "4: Fine",
        hud_pass_phase_2: "Passa a Fase 2: Azioni ⚔️",
        hud_pass_phase_3: "Passa a Fase 3: Mantenimento 💧",
        hud_pass_phase_4: "Passa a Fase 4: Fine Turno ⏳",
        hud_end_turn: "Fine Turno ⏳",
        hud_opp_turn: "Turno Avversario...",
        hud_active_units: "🛡️ CARTE ATTIVE IN CAMPO",
        hud_active_units_hint: "Passa il cursore o clicca per individuare la pedina sulla plancia",
        hud_victory_alert: "🏆 VITTORIA! Il Comandante nemico è stato abbattuto. Guadagni +{n} Oro 🪙!",
        hud_defeat_alert: "💀 SCONFITTA! Il tuo Comandante è caduto sul campo di battaglia.",
        hud_surrender_confirm: "Sei sicuro di voler abbandonare la partita? La resa comporterà la sconfitta.",
        hud_surrender_alert: "💀 Ti sei arreso. La vittoria va al tuo avversario.",
        type_unit: "MINIATURA",
        type_altar: "ALTARE",
        type_spell: "MAGIA",
        type_reaction: "REAZIONE",
        type_commander: "CAMPIONE",

        // Feedback Modal
        feedback_title: "INVIA FEEDBACK BETA",
        feedback_subtitle: "I tuoi commenti e segnalazioni guidano lo sviluppo di Crownfall!",
        feedback_cat_lbl: "Categoria Segnalazione:",
        feedback_cat_bug: "🐛 Segnalazione Bug",
        feedback_cat_balance: "⚖️ Bilanciamento Carte",
        feedback_cat_ui: "🎨 UI & Grafica",
        feedback_cat_suggestion: "💡 Suggerimento",
        feedback_cat_general: "⭐ Generale",
        feedback_rating_lbl: "Valutazione Complessiva (1-5):",
        feedback_subject_lbl: "Titolo / Oggetto (Sintesi):",
        feedback_subject_ph: "Es. 'Blocco su mossa del cavallo', 'Ottimo bilanciamento'...",
        feedback_msg_lbl: "Descrizione Dettagliata:",
        feedback_msg_ph: "Descrivi cosa è successo o cosa vorresti migliorare...",
        feedback_contact_lbl: "Reddit Username o Contatto (Opzionale):",
        feedback_contact_ph: "Es. u/yourname, Discord tag o Email...",
        feedback_diag_info: "Dati tecnici (browser, risoluzione, utente e stato partita) verranno allegati automaticamente per facilitare la risoluzione.",
        feedback_submit_btn: "INVIA SEGNALAZIONE 🚀",
        feedback_cancel_btn: "Annulla",
        feedback_success_toast: "Grazie! Il tuo feedback è stato registrato con successo. 🙏",
        feedback_empty_err: "Inserisci una descrizione prima di inviare il feedback!"
      },
      en: {
        // Nav & Header
        nav_gold: "🪙 {n} Gold",
        nav_lore: "Lore",
        nav_tutorial: "Tutorial",
        nav_menu: "Menu",
        nav_battle: "Battle",
        nav_deck: "Spellbook",
        nav_shop: "Card Packs",
        nav_logout: "Logout",
        nav_feedback: "💬 Feedback",
        nav_admin: "👑 Admin: History",
        lang_btn: "🇬🇧 EN",

        // Auth
        auth_title: "CROWNFALL",
        auth_subtitle: "Cloud Authentication & Deck Synchronization.<br>Enter the Dark Fantasy Arena.",
        auth_tab_login: "Login",
        auth_tab_register: "Register",
        auth_field_username: "Commander Name",
        auth_field_email: "Account Email",
        auth_field_password: "Password / Sigil",
        auth_submit_login: "ENTER THE CLOUD REALM",
        auth_submit_register: "CREATE COMMANDER ACCOUNT",
        auth_guest_btn: "⚔️ PLAY NOW (INSTANT GUEST ACCESS)",
        auth_back_home: "🏛️ Return to Main Menu",
        auth_read_lore: "📖 Read the Lore",
        auth_tactical_academy: "⚔️ Tactical Academy",

        // Home
        home_subtitle: "The Tactical Skirmish of Miniatures, Spellbooks and Altars of Veridia",
        home_hero_tag: "⚡ DARK FANTASY TACTICAL SKIRMISH",
        home_hero_title: "Enter the Battlefields of Veridia",
        home_hero_desc: "Consecrate Altars to channel Mana, maneuver your miniatures with chess-like precision, and unleash devastating Supreme Rites to shatter the enemy crown.",
        home_quick_ai: "QUICK BATTLE VS AI (+100 🪙)",
        home_lobby_p2p: "Lobby & P2P Duel (+200 🪙)",
        home_academy: "Tactical Academy",
        home_stat_played: "Matches Played",
        home_stat_won: "Victories",
        home_stat_lost: "Defeats",
        home_stat_winrate: "Win Rate",
        home_admin_history_btn: "👑 Admin History & Analytics",

        // Lobby
        lobby_title: "Battle Lobby",
        lobby_subtitle: "Train against the tactical AI or challenge an online Commander in real-time.",
        lobby_ai_title: "Skirmish vs AI",
        lobby_ai_start_btn: "⚔️ PLAY VS AI",
        lobby_p2p_title: "Online Multiplayer Duel",
        lobby_host_btn: "👑 CREATE ROOM (HOST)",
        lobby_join_title: "🔑 Or join with room code:",
        lobby_join_btn: "⚔️ JOIN WITH CODE",
        lobby_paste_code: "📋 Paste",
        lobby_open_rooms: "🏛️ OPEN ROOMS",
        lobby_open_rooms_sub: "Online Commanders appear here in real-time. Click <strong>'CHALLENGE'</strong> to duel instantly!",
        lobby_challenge_now: "CHALLENGE",
        lobby_refresh: "🔄 Refresh",
        lobby_active_deck_lbl: "📜 Your Spellbook:",
        lobby_ai_opp_lbl: "👹 Opponent AI Commander:",

        // Battle HUD
        hud_mana: "💧 Mana",
        hud_blood: "🩸 Blood",
        hud_actions: "Actions",
        hud_deck_tooltip: "Inspect remaining cards in your Spellbook",
        hud_grave_tooltip: "Inspect played cards and fallen units in Graveyard",
        hud_rite_btn: "🩸 Rite",
        hud_log_btn: "📜 Log",
        hud_surrender_btn: "🏳️ Surrender",
        hud_feedback_btn: "💬 Feedback",
        hud_phase_1: "Phase 1: Upkeep",
        hud_phase_2: "Phase 2: Actions / Move",
        hud_phase_3: "Phase 3: Final Upkeep",
        hud_phase_4: "Phase 4: End Turn",
        hud_phase_1_short: "1: Upkeep",
        hud_phase_2_short: "2: Actions ⚔️",
        hud_phase_3_short: "3: Upkeep",
        hud_phase_4_short: "4: End",
        hud_pass_phase_2: "Advance to Phase 2: Actions ⚔️",
        hud_pass_phase_3: "Advance to Phase 3: Final Upkeep 💧",
        hud_pass_phase_4: "Advance to Phase 4: End Turn ⏳",
        hud_end_turn: "End Turn ⏳",
        hud_opp_turn: "Opponent's Turn...",
        hud_active_units: "🛡️ ACTIVE UNITS & STRUCTURES",
        hud_active_units_hint: "Hover or click to highlight piece on the board",
        hud_victory_alert: "🏆 VICTORY! The enemy Commander has been slain. You earned +{n} Gold 🪙!",
        hud_defeat_alert: "💀 DEFEAT! Your Commander has fallen in battle.",
        hud_surrender_confirm: "Are you sure you want to surrender? Conceding will result in defeat.",
        hud_surrender_alert: "💀 You surrendered. Victory goes to your opponent.",
        type_unit: "MINIATURE",
        type_altar: "ALTAR",
        type_spell: "SPELL",
        type_reaction: "REACTION",
        type_commander: "CHAMPION",

        // Feedback Modal
        feedback_title: "SUBMIT BETA FEEDBACK",
        feedback_subtitle: "Your comments and bug reports directly shape the future of Crownfall!",
        feedback_cat_lbl: "Report Category:",
        feedback_cat_bug: "🐛 Bug Report",
        feedback_cat_balance: "⚖️ Card Balance",
        feedback_cat_ui: "🎨 Visuals & UI",
        feedback_cat_suggestion: "💡 Suggestion",
        feedback_cat_general: "⭐ General",
        feedback_rating_lbl: "Overall Rating (1-5):",
        feedback_subject_lbl: "Title / Subject (Summary):",
        feedback_subject_ph: "E.g. 'Knight move blocked', 'Valeria feels great to play'...",
        feedback_msg_lbl: "Detailed Description:",
        feedback_msg_ph: "Describe what happened, what you were doing, or what you'd like improved...",
        feedback_contact_lbl: "Reddit Username or Contact (Optional):",
        feedback_contact_ph: "E.g. u/yourname, Discord tag, or Email...",
        feedback_diag_info: "Device, browser, screen resolution, and current match context included automatically.",
        feedback_submit_btn: "SUBMIT FEEDBACK 🚀",
        feedback_cancel_btn: "Cancel",
        feedback_success_toast: "Thank you! Your feedback has been successfully submitted. 🙏",
        feedback_empty_err: "Please enter a description before submitting feedback!"
      }
    };

    const COMMANDERS_I18N = {
      en: {
        "Valeria": {
          faction: "Iron",
          rite: "Seismic Slam",
          desc: "Aura: Adjacent allies and Altars take -1 damage; cannot be leaped over by L-shaped jumps. Rite (7🩸, 1⚡, max 1/turn): 2 area damage and 1-tile knockback (+1 collision damage)."
        },
        "Garek": {
          faction: "Iron",
          rite: "Bastion Roar",
          desc: "Aura: Adjacent enemy troops cannot move. Rite (7🩸, 1⚡, max 1/turn): Restores 4 HP to a friendly Altar and grants it 2 ATK counterattack."
        },
        "Malakor": {
          faction: "Ashes",
          rite: "Flesh Bond",
          desc: "Aura: Gains 2 Blood per casualty; summons troops adjacent to friendly Altars as well. Rite (8🩸, 1⚡, max 1/turn): Reflects 50% of damage taken back to the target for 1 round."
        },
        "Morbida": {
          faction: "Ashes",
          rite: "Mastication",
          desc: "Aura: Fallen allies spawn Graveyards (1 damage to enemies passing through). Rite (8🩸, 1⚡, max 1/turn): Consumes a Graveyard to deal 3 direct line-of-sight damage."
        },
        "Vespera": {
          faction: "Tide",
          rite: "Tidal Recoil",
          desc: "Aura: Pulls an enemy within 3 steps by 1 tile at turn start. Rite (7🩸, 1⚡, max 1/turn): Pushes a piece up to 3 tiles in a straight line (+2 damage on wall collision)."
        },
        "Kaelen": {
          faction: "Tide",
          rite: "Gravitational Rift",
          desc: "Aura: Knocks back by 1 tile anyone entering adjacent spaces. Rite (7🩸, 1⚡, max 1/turn): Swaps the positions of any two units within 4 steps."
        },
        "Aurelius": {
          faction: "Silence",
          rite: "Iron Tithe",
          desc: "Aura: Anyone dying within 2 tiles from him generates no Blood for either player. Rite (8🩸, 1⚡, max 1/turn): If the enemy attacks, they must pay 1 Mana or suffer 2 damage."
        },
        "Justiciar Kael": {
          faction: "Silence",
          rite: "Seal of Law",
          desc: "Aura: The opponent suffers 1 direct damage if they gain 3+ Blood in a turn. Rite (8🩸, 1⚡, max 1/turn): Locks down enemy [1⚡] abilities and Supreme Rites for 1 turn."
        },
        "Vulkan": {
          faction: "Forge",
          rite: "Automated Altar",
          desc: "Aura: Can sacrifice an adjacent Altar to heal 4 HP or grant +2/+2 to an automaton. Rite (7🩸, 1⚡, max 1/turn): Animates an Altar into a 3/5 unit that attacks immediately."
        },
        "Ignis": {
          faction: "Forge",
          rite: "Slag Eruption",
          desc: "Aura: Permanently gains +1 ATK whenever a friendly Altar falls. Rite (7🩸, 1⚡, max 1/turn): Sacrifices an Altar to deal 3 damage in an orthogonal cross area."
        }
      }
    };

    const RARITY_NAMES_EN = {
      common: 'Common', uncommon: 'Uncommon', rare: 'Rare', mythic: 'Mythic', legendary: 'Legendary',
      C: 'Common', U: 'Uncommon', R: 'Rare', M: 'Mythic', L: 'Legendary'
    };

    let currentLanguage = 'en';

    function detectInitialLanguage() {
      try {
        const saved = localStorage.getItem('crownfall_lang');
        if (saved === 'it' || saved === 'en') return saved;
        const navLangs = navigator.languages || [navigator.language || navigator.userLanguage || ''];
        for (let i = 0; i < navLangs.length; i++) {
          const l = (navLangs[i] || '').toLowerCase();
          if (l.startsWith('it')) return 'it';
        }
      } catch (e) {}
      return 'en'; // Default English for Reddit beta launch
    }

    function t(key, fallback = '') {
      const dict = I18N[currentLanguage] || I18N['en'];
      if (dict && dict[key] !== undefined) return dict[key];
      if (I18N['it'] && I18N['it'][key] !== undefined) return I18N['it'][key];
      return fallback || key;
    }

    function setLanguage(lang) {
      if (lang !== 'it' && lang !== 'en') lang = 'en';
      currentLanguage = lang;
      try {
        localStorage.setItem('crownfall_lang', lang);
      } catch (e) {}
      applyLanguage();
    }

    function toggleLanguage() {
      const next = currentLanguage === 'it' ? 'en' : 'it';
      setLanguage(next);
      showToast(next === 'en' ? "Language: English 🇬🇧" : "Lingua: Italiano 🇮🇹");
    }

    function initLanguage() {
      currentLanguage = detectInitialLanguage();
      applyLanguage();
    }

    function applyLanguage() {
      const lang = currentLanguage || 'en';

      // Navigation Bar
      const navFeedback = document.getElementById('btn-nav-feedback');
      if (navFeedback) navFeedback.textContent = t('nav_feedback');
      const navLang = document.getElementById('btn-nav-lang');
      if (navLang) {
        navLang.textContent = lang === 'it' ? '🇮🇹 IT' : '🇬🇧 EN';
        navLang.title = lang === 'it' ? 'Cambia lingua in Inglese' : 'Switch language to Italian';
      }
      const navLore = document.getElementById('btn-nav-lore');
      if (navLore) navLore.textContent = t('nav_lore');
      const navTut = document.getElementById('btn-nav-tutorial');
      if (navTut) navTut.textContent = t('nav_tutorial');
      const navMenu = document.getElementById('btn-nav-menu');
      if (navMenu) navMenu.textContent = t('nav_menu');
      const navBattle = document.getElementById('btn-nav-battle');
      if (navBattle) navBattle.textContent = t('nav_battle');
      const navDeck = document.getElementById('btn-nav-deck');
      if (navDeck) navDeck.textContent = t('nav_deck');
      const navShop = document.getElementById('btn-nav-shop');
      if (navShop) navShop.textContent = t('nav_shop');

      if (typeof updateNavGold === 'function') updateNavGold();
      if (typeof updateAdminUIState === 'function') updateAdminUIState();

      // Auth Pane
      const authP = document.querySelector('#pane-auth .auth-header p');
      if (authP) authP.innerHTML = t('auth_subtitle');
      const tabLogin = document.getElementById('tab-login');
      if (tabLogin) tabLogin.textContent = t('auth_tab_login');
      const tabReg = document.getElementById('tab-register');
      if (tabReg) tabReg.textContent = t('auth_tab_register');
      const authSubBtn = document.getElementById('auth-submit-btn');
      if (authSubBtn) {
        authSubBtn.textContent = (typeof currentAuthMode !== 'undefined' && currentAuthMode === 'register')
          ? t('auth_submit_register') : t('auth_submit_login');
      }

      // Home Pane
      const homeSub = document.querySelector('#pane-home .home-subtitle');
      if (homeSub) homeSub.textContent = t('home_subtitle');
      const heroTag = document.querySelector('#pane-home .hh-tag');
      if (heroTag) heroTag.textContent = t('home_hero_tag');
      const heroTitle = document.querySelector('#pane-home .hh-title');
      if (heroTitle) heroTitle.textContent = t('home_hero_title');
      const heroDesc = document.querySelector('#pane-home .hh-desc');
      if (heroDesc) heroDesc.textContent = t('home_hero_desc');
      const heroBtnAi = document.querySelector('#pane-home .btn-hero-primary span:last-child');
      if (heroBtnAi) heroBtnAi.textContent = t('home_quick_ai');
      const heroBtnSecs = document.querySelectorAll('#pane-home .btn-hero-secondary span:last-child');
      if (heroBtnSecs.length >= 2) {
        heroBtnSecs[0].textContent = t('home_lobby_p2p');
        heroBtnSecs[1].textContent = t('home_academy');
      }
      const statLbls = document.querySelectorAll('#pane-home .hsb-lbl');
      if (statLbls.length >= 4) {
        statLbls[0].textContent = t('home_stat_played');
        statLbls[1].textContent = t('home_stat_won');
        statLbls[2].textContent = t('home_stat_lost');
        statLbls[3].textContent = t('home_stat_winrate');
      }

      // Lobby Pane
      const lobbyH2 = document.querySelector('#pane-battle-lobby .lobby-main-col h2');
      if (lobbyH2) lobbyH2.textContent = t('lobby_title');
      const lobbyP = document.querySelector('#pane-battle-lobby .lobby-main-col p');
      if (lobbyP) lobbyP.textContent = t('lobby_subtitle');
      const lobbyCardTitles = document.querySelectorAll('#pane-battle-lobby .lobby-card-title span:last-child');
      if (lobbyCardTitles.length >= 2) {
        lobbyCardTitles[0].textContent = t('lobby_ai_title');
        lobbyCardTitles[1].textContent = t('lobby_p2p_title');
      }
      const lobbyLabels = document.querySelectorAll('#pane-battle-lobby .lobby-field-label');
      if (lobbyLabels.length >= 3) {
        lobbyLabels[0].textContent = t('lobby_active_deck_lbl');
        lobbyLabels[1].textContent = t('lobby_ai_opp_lbl');
        lobbyLabels[2].textContent = t('lobby_active_deck_lbl');
      }
      const btnStartAi = document.querySelector('#pane-battle-lobby .lobby-mode-card button.btn-gold');
      if (btnStartAi) btnStartAi.textContent = t('lobby_ai_start_btn');
      const btnHost = document.querySelector('#pane-battle-lobby .multiplayer-card button.btn-gold');
      if (btnHost) btnHost.textContent = t('lobby_host_btn');
      const btnJoin = document.querySelector('#pane-battle-lobby .multiplayer-card button.btn-crimson');
      if (btnJoin) btnJoin.textContent = t('lobby_join_btn');
      const btnPaste = document.querySelector('#pane-battle-lobby .lobby-btn-paste');
      if (btnPaste) btnPaste.textContent = t('lobby_paste_code');
      const openRoomsTitle = document.querySelector('#pane-battle-lobby .open-rooms-title span:first-child');
      if (openRoomsTitle) openRoomsTitle.textContent = t('lobby_open_rooms');
      const openRoomsDesc = document.querySelector('#pane-battle-lobby .lobby-open-rooms-panel p');
      if (openRoomsDesc) openRoomsDesc.innerHTML = t('lobby_open_rooms_sub');

      // Battle HUD
      const hudActionLbls = document.querySelectorAll('.hud-actions-label');
      hudActionLbls.forEach(el => el.textContent = t('hud_actions') + ': ');
      const btnSurrender = document.getElementById('btn-surrender');
      if (btnSurrender) btnSurrender.textContent = t('hud_surrender_btn');
      const btnBattleFb = document.getElementById('btn-battle-feedback');
      if (btnBattleFb) btnBattleFb.textContent = t('hud_feedback_btn');
      const activeCardsTitle = document.querySelector('.active-field-header strong');
      if (activeCardsTitle) activeCardsTitle.textContent = t('hud_active_units');
      const activeCardsHint = document.querySelector('.active-field-header span:last-child');
      if (activeCardsHint) activeCardsHint.textContent = t('hud_active_units_hint');

      // Phase Tracker
      for (let i = 1; i <= 4; i++) {
        const stepEl = document.getElementById(\`phase-step-\${i}\`);
        if (stepEl) {
          const fullEl = stepEl.querySelector('.phase-label-full');
          const shortEl = stepEl.querySelector('.phase-label-short');
          if (fullEl) fullEl.textContent = t(\`hud_phase_\${i}\`);
          if (shortEl) shortEl.textContent = t(\`hud_phase_\${i}_short\`);
        }
      }

      // Feedback Modal
      const fbTitle = document.getElementById('fb-modal-title');
      if (fbTitle) fbTitle.textContent = t('feedback_title');
      const fbSub = document.getElementById('fb-modal-subtitle');
      if (fbSub) fbSub.textContent = t('feedback_subtitle');
      const fbLblCat = document.getElementById('fb-lbl-category');
      if (fbLblCat) fbLblCat.textContent = t('feedback_cat_lbl');
      const fbCatBug = document.getElementById('fb-cat-bug');
      if (fbCatBug) fbCatBug.textContent = t('feedback_cat_bug');
      const fbCatBal = document.getElementById('fb-cat-balance');
      if (fbCatBal) fbCatBal.textContent = t('feedback_cat_balance');
      const fbCatUi = document.getElementById('fb-cat-ui');
      if (fbCatUi) fbCatUi.textContent = t('feedback_cat_ui');
      const fbCatSug = document.getElementById('fb-cat-suggestion');
      if (fbCatSug) fbCatSug.textContent = t('feedback_cat_suggestion');
      const fbCatGen = document.getElementById('fb-cat-general');
      if (fbCatGen) fbCatGen.textContent = t('feedback_cat_general');
      const fbLblRate = document.getElementById('fb-lbl-rating');
      if (fbLblRate) fbLblRate.textContent = t('feedback_rating_lbl');
      const fbLblSub = document.getElementById('fb-lbl-subject');
      if (fbLblSub) fbLblSub.textContent = t('feedback_subject_lbl');
      const fbInpSub = document.getElementById('fb-input-title');
      if (fbInpSub) fbInpSub.placeholder = t('feedback_subject_ph');
      const fbLblMsg = document.getElementById('fb-lbl-message');
      if (fbLblMsg) fbLblMsg.innerHTML = \`\${t('feedback_msg_lbl')} <span style="color:#ff7675;">*</span>\`;
      const fbInpMsg = document.getElementById('fb-input-message');
      if (fbInpMsg) fbInpMsg.placeholder = t('feedback_msg_ph');
      const fbLblCt = document.getElementById('fb-lbl-contact');
      if (fbLblCt) fbLblCt.textContent = t('feedback_contact_lbl');
      const fbInpCt = document.getElementById('fb-input-contact');
      if (fbInpCt) fbInpCt.placeholder = t('feedback_contact_ph');
      const fbInfoDiag = document.getElementById('fb-info-diagnostics');
      if (fbInfoDiag) fbInfoDiag.textContent = t('feedback_diag_info');
      const fbBtnCancel = document.getElementById('fb-btn-cancel');
      if (fbBtnCancel) fbBtnCancel.textContent = t('feedback_cancel_btn');
      const fbBtnSubmit = document.getElementById('fb-btn-submit');
      if (fbBtnSubmit) fbBtnSubmit.textContent = t('feedback_submit_btn');

      if (typeof battleState !== 'undefined' && battleState) {
        if (typeof updateHUD === 'function') updateHUD();
        if (typeof updatePhaseUI === 'function') updatePhaseUI();
      }
    }

    /* ==========================================================================
       FEEDBACK SYSTEM FOR BETA TESTERS (REDDIT & COMMUNITY)
       ========================================================================== */
    let currentFeedbackCategory = 'bug';
    let currentFeedbackRating = 5;

    function openFeedbackModal() {
      const modal = document.getElementById('modal-feedback-form');
      if (!modal) return;
      selectFeedbackCategory('bug');
      setFeedbackRating(5);

      const titleInp = document.getElementById('fb-input-title');
      const msgInp = document.getElementById('fb-input-message');
      const contactInp = document.getElementById('fb-input-contact');

      if (titleInp) titleInp.value = '';
      if (msgInp) msgInp.value = '';
      if (contactInp && !contactInp.value) {
        const savedContact = localStorage.getItem('crownfall_feedback_contact') || '';
        const userContact = (typeof currentUser !== 'undefined' && currentUser && currentUser.username) ? currentUser.username : '';
        contactInp.value = savedContact || userContact;
      }

      applyLanguage();
      modal.classList.add('active');
      setTimeout(() => { if (msgInp) msgInp.focus(); }, 150);
    }

    function closeFeedbackModal() {
      const modal = document.getElementById('modal-feedback-form');
      if (modal) modal.classList.remove('active');
    }

    function selectFeedbackCategory(cat) {
      currentFeedbackCategory = cat;
      const cats = ['bug', 'balance', 'ui', 'suggestion', 'general'];
      cats.forEach(c => {
        const btn = document.getElementById(\`fb-cat-\${c}\`);
        if (btn) {
          if (c === cat) {
            btn.className = 'btn active';
            btn.style.background = 'var(--bg-gold-glow, rgba(229,185,88,0.2))';
            btn.style.borderColor = 'var(--gold-primary)';
          } else {
            btn.className = 'btn';
            btn.style.background = '#141724';
            btn.style.borderColor = 'var(--border-frame)';
          }
        }
      });
    }

    function setFeedbackRating(stars) {
      currentFeedbackRating = Math.max(1, Math.min(5, stars));
      for (let i = 1; i <= 5; i++) {
        const btn = document.getElementById(\`fb-star-\${i}\`);
        if (btn) {
          if (i <= currentFeedbackRating) {
            btn.style.background = 'rgba(229,185,88,0.2)';
            btn.style.borderColor = 'var(--border-gold)';
            btn.style.color = '#fff';
          } else {
            btn.style.background = '#141724';
            btn.style.borderColor = 'var(--border-frame)';
            btn.style.color = 'var(--text-muted)';
          }
        }
      }
    }

    async function submitUserFeedback() {
      const msgInp = document.getElementById('fb-input-message');
      const msg = msgInp ? msgInp.value.trim() : '';

      if (!msg) {
        showToast(t('feedback_empty_err'));
        if (msgInp) msgInp.focus();
        return;
      }

      const titleInp = document.getElementById('fb-input-title');
      const contactInp = document.getElementById('fb-input-contact');
      const title = (titleInp && titleInp.value.trim()) ? titleInp.value.trim() : (currentFeedbackCategory.toUpperCase() + ' - Beta Feedback');
      const contact = contactInp ? contactInp.value.trim() : '';

      if (contact) {
        try { localStorage.setItem('crownfall_feedback_contact', contact); } catch (e) {}
      }

      // Raccolta diagnostica automatica
      const diag = {
        userAgent: navigator.userAgent,
        language: currentLanguage,
        screen: \`\${window.innerWidth}x\${window.innerHeight} (screen: \${window.screen.width}x\${window.screen.height})\`,
        user: (typeof currentUser !== 'undefined' && currentUser) ? currentUser.username : 'Guest',
        userId: (typeof currentUser !== 'undefined' && currentUser) ? currentUser.id : 'guest',
        inMatch: false
      };

      if (typeof battleState !== 'undefined' && battleState) {
        diag.inMatch = true;
        diag.turn = battleState.turn;
        diag.turnPhase = battleState.turnPhase;
        diag.isP2P = !!battleState.isP2P;
        diag.player1 = (battleState.p1 && battleState.p1.commander) ? battleState.p1.commander.name : null;
        diag.player2 = (battleState.p2 && battleState.p2.commander) ? battleState.p2.commander.name : null;
        diag.recentLogs = Array.isArray(battleState.logs) ? battleState.logs.slice(-8) : [];
      }

      const feedbackItem = {
        id: 'fb_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
        timestamp: new Date().toISOString(),
        formattedDate: new Date().toLocaleString(),
        category: currentFeedbackCategory,
        rating: currentFeedbackRating,
        title: title,
        message: msg,
        contact: contact,
        user: diag.user,
        userId: diag.userId,
        diagnostics: diag
      };

      // 1. Salva in LocalStorage
      let localFeedbacks = [];
      try {
        localFeedbacks = JSON.parse(localStorage.getItem('crownfall_feedbacks') || '[]');
      } catch (e) {}
      localFeedbacks.unshift(feedbackItem);
      try {
        localStorage.setItem('crownfall_feedbacks', JSON.stringify(localFeedbacks));
      } catch (e) {}

      // 2. Tenta invio a Supabase Cloud
      if (typeof sbClient !== 'undefined' && sbClient) {
        try {
          const { error } = await sbClient.from('feedbacks').insert([feedbackItem]);
          if (error) {
            console.warn("Supabase table 'feedbacks' insert fallback:", error.message);
            // Salva nel record profilo utente se disponibile
            if (typeof userState !== 'undefined' && userState) {
              userState._feedbacks = userState._feedbacks || [];
              userState._feedbacks.unshift(feedbackItem);
              if (typeof saveCloudState === 'function') saveCloudState();
            }
          }
        } catch (e) {
          console.warn("Errore salvataggio feedback su cloud:", e);
        }
      }

      closeFeedbackModal();
      showToast(t('feedback_success_toast'));

      // Se il pannello admin è aperto, aggiorna la cache e la vista
      if (typeof loadAllFeedbacksForAdmin === 'function') {
        loadAllFeedbacksForAdmin().then(() => {
          if (typeof renderAdminFeedbacksTable === 'function' && currentAdminActiveTab === 'feedbacks') {
            renderAdminFeedbacksTable();
          }
        });
      }
    }

    /* ==========================================================================
       ADMIN FEEDBACKS VIEWER & EXPORTER
       ========================================================================== */
    let adminFeedbacksCache = [];

    async function loadAllFeedbacksForAdmin() {
      adminFeedbacksCache = [];
      const fbMap = new Map();

      // 1. Leggi da localStorage
      try {
        const localList = JSON.parse(localStorage.getItem('crownfall_feedbacks') || '[]');
        if (Array.isArray(localList)) {
          localList.forEach(fb => { if (fb && fb.id) fbMap.set(fb.id, fb); });
        }
      } catch (e) {}

      // 2. Leggi dai profili utenti in adminUsersMap
      if (typeof adminUsersMap !== 'undefined' && adminUsersMap) {
        adminUsersMap.forEach(u => {
          if (u.rawCollection && Array.isArray(u.rawCollection._feedbacks)) {
            u.rawCollection._feedbacks.forEach(fb => { if (fb && fb.id) fbMap.set(fb.id, fb); });
          }
          if (u.rawCollection && Array.isArray(u.rawCollection.feedbacks)) {
            u.rawCollection.feedbacks.forEach(fb => { if (fb && fb.id) fbMap.set(fb.id, fb); });
          }
        });
      }

      // 3. Leggi da tabella Supabase 'feedbacks' se esistente
      if (typeof sbClient !== 'undefined' && sbClient) {
        try {
          const { data, error } = await sbClient.from('feedbacks').select('*');
          if (!error && Array.isArray(data)) {
            data.forEach(fb => { if (fb && fb.id) fbMap.set(fb.id, fb); });
          }
        } catch (e) {}
      }

      adminFeedbacksCache = Array.from(fbMap.values()).sort((a, b) => {
        return new Date(b.timestamp || 0) - new Date(a.timestamp || 0);
      });

      const badgeCount = document.getElementById('admin-feedbacks-badge-count');
      if (badgeCount) badgeCount.textContent = adminFeedbacksCache.length;

      return adminFeedbacksCache;
    }

    function renderAdminFeedbacksTable() {
      const container = document.getElementById('admin-feedbacks-container');
      if (!container) return;
      container.innerHTML = '';

      const filterSelect = document.getElementById('admin-feedback-filter-cat');
      const catFilter = filterSelect ? filterSelect.value : 'all';

      const filtered = adminFeedbacksCache.filter(fb => {
        if (catFilter === 'all') return true;
        return fb.category === catFilter;
      });

      if (filtered.length === 0) {
        container.innerHTML = \`
          <div style="text-align: center; padding: 40px 16px; color: var(--text-muted); font-size: 0.88rem;">
            <div style="font-size: 2.2rem; margin-bottom: 8px;">💬</div>
            <strong>Nessun feedback registrato per questa categoria.</strong><br>
            I feedback inviati dai beta tester di Reddit e della community compariranno qui in tempo reale!
          </div>
        \`;
        return;
      }

      const catBadges = {
        'bug': '<span style="background:rgba(231,76,60,0.2); color:#ff7675; border:1px solid #e74c3c; padding:2px 8px; border-radius:4px; font-size:0.72rem; font-weight:800;">🐛 BUG</span>',
        'balance': '<span style="background:rgba(229,185,88,0.2); color:var(--gold-primary); border:1px solid var(--border-gold); padding:2px 8px; border-radius:4px; font-size:0.72rem; font-weight:800;">⚖️ BALANCE</span>',
        'ui': '<span style="background:rgba(155,89,182,0.2); color:#c39bd3; border:1px solid #9b59b6; padding:2px 8px; border-radius:4px; font-size:0.72rem; font-weight:800;">🎨 UI/UX</span>',
        'suggestion': '<span style="background:rgba(46,204,113,0.2); color:#2ecc71; border:1px solid #2ecc71; padding:2px 8px; border-radius:4px; font-size:0.72rem; font-weight:800;">💡 IDEA</span>',
        'general': '<span style="background:rgba(52,152,219,0.2); color:#74b9ff; border:1px solid #3498db; padding:2px 8px; border-radius:4px; font-size:0.72rem; font-weight:800;">⭐ GENERAL</span>'
      };

      filtered.forEach((fb, idx) => {
        const stars = '⭐'.repeat(fb.rating || 5);
        const card = document.createElement('div');
        card.style.background = '#0e111a';
        card.style.border = '1px solid var(--border-frame)';
        card.style.borderRadius = '6px';
        card.style.padding = '12px 16px';
        card.style.display = 'flex';
        card.style.flexDirection = 'column';
        card.style.gap = '8px';

        const contactText = fb.contact ? \`<span style="color:#74b9ff; font-weight:700;">👤 \${escapeLobbyHtml(fb.contact)}</span>\` : '<span style="color:var(--text-muted);">Anonimo</span>';
        const diagInfo = fb.diagnostics ? \`
          <details style="margin-top:4px; font-size:0.72rem; color:var(--text-muted); background:rgba(0,0,0,0.25); padding:6px 10px; border-radius:4px;">
            <summary style="cursor:pointer; font-weight:700; color:var(--gold-primary);">🔍 Diagnostica Tecnica & Stato Partita</summary>
            <div style="margin-top:6px; font-family:monospace; line-height:1.4;">
              <div>• <strong>Browser:</strong> \${escapeLobbyHtml(fb.diagnostics.userAgent || 'N/D')}</div>
              <div>• <strong>Lingua / Schermo:</strong> \${escapeLobbyHtml(fb.diagnostics.language || 'en')} | \${escapeLobbyHtml(fb.diagnostics.screen || 'N/D')}</div>
              <div>• <strong>In Match:</strong> \${fb.diagnostics.inMatch ? \`Sì (Turno \${fb.diagnostics.turn}, Fase \${fb.diagnostics.turnPhase}, \${fb.diagnostics.player1} vs \${fb.diagnostics.player2})\` : 'No (Lobby/Menu)'}</div>
              \${Array.isArray(fb.diagnostics.recentLogs) && fb.diagnostics.recentLogs.length > 0 ? \`
                <div style="margin-top:4px;">• <strong>Ultimi Log:</strong></div>
                <div style="background:#050608; padding:4px 8px; border-radius:3px; margin-top:2px;">
                  \${fb.diagnostics.recentLogs.map(l => \`<div>\${escapeLobbyHtml(l)}</div>\`).join('')}
                </div>
              \` : ''}
            </div>
          </details>
        \` : '';

        card.innerHTML = \`
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
            <div style="display:flex; align-items:center; gap:8px;">
              \${catBadges[fb.category] || catBadges['general']}
              <span style="font-weight:800; font-size:0.86rem; color:#fff;">\${escapeLobbyHtml(fb.title || 'Feedback')}</span>
              <span style="font-size:0.78rem;">\${stars}</span>
            </div>
            <div style="font-size:0.72rem; color:var(--text-muted);">
              \${escapeLobbyHtml(fb.formattedDate || fb.timestamp || '')}
            </div>
          </div>

          <div style="font-size:0.82rem; color:#dfe6e9; white-space:pre-wrap; line-height:1.45; background:#080910; padding:8px 12px; border-radius:4px; border:1px solid rgba(255,255,255,0.04);">
            \${escapeLobbyHtml(fb.message || '')}
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.75rem;">
            <div>Inviato da: \${contactText} \${fb.user && fb.user !== 'Guest' ? \`(\${escapeLobbyHtml(fb.user)})\` : ''}</div>
          </div>
          \${diagInfo}
        \`;

        container.appendChild(card);
      });
    }

    function exportAllFeedbacksJson() {
      if (!adminFeedbacksCache || adminFeedbacksCache.length === 0) {
        showToast("Nessun feedback disponibile per l'esportazione.");
        return;
      }
      try {
        const jsonStr = JSON.stringify(adminFeedbacksCache, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = \`crownfall_beta_feedbacks_\${new Date().toISOString().slice(0, 10)}.json\`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("💾 Feedback esportati in JSON con successo!");
      } catch (e) {
        console.error("Errore export feedback JSON:", e);
        showToast("Errore durante l'esportazione del file.");
      }
    }
`;

raw = replaceNormalized(raw, "    /* FLOATING COMBAT TEXT & SCREEN SHAKE */", engineCode + "\n    /* FLOATING COMBAT TEXT & SCREEN SHAKE */");
console.log("6. JS Engine & Dictionaries injected.");

// -----------------------------------------------------------------------------
// 7. JS: switchAdminMainTab
// -----------------------------------------------------------------------------
const oldSwitchAdmin = `    function switchAdminMainTab(tabName) {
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
    }`;

const newSwitchAdmin = `    function switchAdminMainTab(tabName) {
      currentAdminActiveTab = tabName;
      const viewUsers = document.getElementById('admin-view-users');
      const viewMatches = document.getElementById('admin-view-matches');
      const viewFeedbacks = document.getElementById('admin-view-feedbacks');
      const btnUsers = document.getElementById('btn-admin-tab-users');
      const btnMatches = document.getElementById('btn-admin-tab-matches');
      const btnFeedbacks = document.getElementById('btn-admin-tab-feedbacks');

      if (tabName === 'users') {
        if (viewUsers) viewUsers.style.display = 'block';
        if (viewMatches) viewMatches.style.display = 'none';
        if (viewFeedbacks) viewFeedbacks.style.display = 'none';
        if (btnUsers) { btnUsers.className = 'btn btn-gold'; btnUsers.style.background = ''; }
        if (btnMatches) { btnMatches.className = 'btn'; btnMatches.style.background = '#1a1e2e'; }
        if (btnFeedbacks) { btnFeedbacks.className = 'btn'; btnFeedbacks.style.background = '#1a1e2e'; }
        renderAdminUsersTable();
      } else if (tabName === 'feedbacks') {
        if (viewUsers) viewUsers.style.display = 'none';
        if (viewMatches) viewMatches.style.display = 'none';
        if (viewFeedbacks) viewFeedbacks.style.display = 'block';
        if (btnUsers) { btnUsers.className = 'btn'; btnUsers.style.background = '#1a1e2e'; }
        if (btnMatches) { btnMatches.className = 'btn'; btnMatches.style.background = '#1a1e2e'; }
        if (btnFeedbacks) { btnFeedbacks.className = 'btn btn-gold'; btnFeedbacks.style.background = ''; }
        renderAdminFeedbacksTable();
      } else {
        if (viewUsers) viewUsers.style.display = 'none';
        if (viewMatches) viewMatches.style.display = 'block';
        if (viewFeedbacks) viewFeedbacks.style.display = 'none';
        if (btnUsers) { btnUsers.className = 'btn'; btnUsers.style.background = '#1a1e2e'; }
        if (btnMatches) { btnMatches.className = 'btn btn-gold'; btnMatches.style.background = ''; }
        if (btnFeedbacks) { btnFeedbacks.className = 'btn'; btnFeedbacks.style.background = '#1a1e2e'; }
        if (currentInspectedUserId) {
          onAdminSelectUser(currentInspectedUserId);
        }
      }
    }`;

raw = replaceNormalized(raw, oldSwitchAdmin, newSwitchAdmin);
console.log("7. JS switchAdminMainTab updated.");

// -----------------------------------------------------------------------------
// 8. JS: openAdminDashboardModal
// -----------------------------------------------------------------------------
const oldOpenAdmin = `    async function openAdminDashboardModal() {
      const modal = document.getElementById('modal-match-history');
      if (!modal) return;
      await loadAllUsersForAdmin();
      switchAdminMainTab('users');
      modal.classList.add('active');
    }`;

const newOpenAdmin = `    async function openAdminDashboardModal() {
      const modal = document.getElementById('modal-match-history');
      if (!modal) return;
      await loadAllUsersForAdmin();
      if (typeof loadAllFeedbacksForAdmin === 'function') {
        await loadAllFeedbacksForAdmin();
      }
      switchAdminMainTab('users');
      modal.classList.add('active');
    }`;

raw = replaceNormalized(raw, oldOpenAdmin, newOpenAdmin);
console.log("8. JS openAdminDashboardModal updated.");

// -----------------------------------------------------------------------------
// 9. JS: formatCommanderDesc
// -----------------------------------------------------------------------------
const oldFormatCommanderDesc = `    function formatCommanderDesc(comm) {
      if (!comm) return '';
      const rawDesc = comm.rawDesc || comm.desc || comm.riteDesc || '';
      
      let auraText = '';
      let riteText = '';

      const auraMatch = rawDesc.match(/Aura:\\s*([^.]+(?:\\.[^Rito]+)?)/i);
      const riteMatch = rawDesc.match(/Rito[^:]*:\\s*(.+)/i);

      if (auraMatch) auraText = auraMatch[1].trim();
      if (riteMatch) riteText = riteMatch[1].trim();

      if (!auraText && !riteText) {
        auraText = rawDesc;
      }

      const riteCost = comm.riteCost || comm.bloodCost || 7;
      const riteName = comm.rite || "Rito d'Armi";

      return \`
        <div class="commander-skills-wrap">
          \${auraText ? \`
          <div class="commander-skill-block passive">
            <div class="skill-header">
              <span class="skill-pill passive-pill">🛡️ AURA PASSIVA</span>
            </div>
            <div class="skill-body">\${formatCardDesc(auraText)}</div>
          </div>\` : ''}
          \${(riteText || comm.rite) ? \`
          <div class="commander-skill-block active">
            <div class="skill-header">
              <span class="skill-pill active-pill">⚡ RITO D'ARMI (\${riteCost}🩸, 1⚡)</span>
              <span class="skill-name">\${riteName}</span>
            </div>
            <div class="skill-body">\${formatCardDesc(riteText || comm.riteDesc || '')}</div>
          </div>\` : ''}
        </div>
      \`;
    }`;

const newFormatCommanderDesc = `    function formatCommanderDesc(comm) {
      if (!comm) return '';
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      let rawDesc = comm.rawDesc || comm.desc || comm.riteDesc || '';
      let riteCost = comm.riteCost || comm.bloodCost || 7;
      let riteName = comm.rite || (isEn ? "Supreme Rite" : "Rito d'Armi");

      if (isEn && typeof COMMANDERS_I18N !== 'undefined' && COMMANDERS_I18N.en && COMMANDERS_I18N.en[comm.name]) {
        const enData = COMMANDERS_I18N.en[comm.name];
        rawDesc = enData.desc;
        if (enData.rite) riteName = enData.rite;
      }
      
      let auraText = '';
      let riteText = '';

      const auraMatch = rawDesc.match(/Aura:\\s*([^.]+(?:\\.[^Rito^Rite]+)?)/i);
      const riteMatch = rawDesc.match(/(?:Rito|Rite)[^:]*:\\s*(.+)/i);

      if (auraMatch) auraText = auraMatch[1].trim();
      if (riteMatch) riteText = riteMatch[1].trim();

      if (!auraText && !riteText) {
        auraText = rawDesc;
      }

      const auraLabel = isEn ? "🛡️ PASSIVE AURA" : "🛡️ AURA PASSIVA";
      const riteLabel = isEn ? \`⚡ SUPREME RITE (\${riteCost}🩸, 1⚡)\` : \`⚡ RITO D'ARMI (\${riteCost}🩸, 1⚡)\`;

      return \`
        <div class="commander-skills-wrap">
          \${auraText ? \`
          <div class="commander-skill-block passive">
            <div class="skill-header">
              <span class="skill-pill passive-pill">\${auraLabel}</span>
            </div>
            <div class="skill-body">\${formatCardDesc(auraText)}</div>
          </div>\` : ''}
          \${(riteText || comm.rite) ? \`
          <div class="commander-skill-block active">
            <div class="skill-header">
              <span class="skill-pill active-pill">\${riteLabel}</span>
              <span class="skill-name">\${riteName}</span>
            </div>
            <div class="skill-body">\${formatCardDesc(riteText || comm.riteDesc || '')}</div>
          </div>\` : ''}
        </div>
      \`;
    }`;

raw = replaceNormalized(raw, oldFormatCommanderDesc, newFormatCommanderDesc);
console.log("9. JS formatCommanderDesc updated.");

// -----------------------------------------------------------------------------
// 10. JS: showRiteHoverCard
// -----------------------------------------------------------------------------
const oldShowRiteHoverCard = `    function showRiteHoverCard(e) {
      if (!battleState) return;
      const role = getMyRole();
      if (!battleState[role] || !battleState[role].commander) return;
      const comm = battleState[role].commander;
      const blood = battleState[role].blood;
      const cost = comm.riteCost;
      const isReady = blood >= cost;
      
      showHoverCard({
        name: \`Rito d'Armi: \${comm.name}\`,
        cost: \`\${cost} 🩸\`,
        type: isReady ? 'RITO SUPREMO (PRONTO ALL\\'USO)' : \`RITO SUPREMO (RICHIEDE \${cost} 🩸)\`,
        glyph: comm.glyph || '🩸',
        rarity: comm.rarity || 'legendary',
        desc: \`⚡ EFFETTO SUPREMO:\\n\${comm.riteDesc}\\n\\n🩸 Riserva Sangue: \${blood}/\${cost}\\n\${isReady ? '👉 PRONTO: Clicca sul pulsante per scatenare il Rito!' : '⏳ Ti serve più Sangue (guadagni +2 Sangue eliminando nemici, +1 quando muore un tuo pezzo).'}\`
      }, e);
    }`;

const newShowRiteHoverCard = `    function showRiteHoverCard(e) {
      if (!battleState) return;
      const role = getMyRole();
      if (!battleState[role] || !battleState[role].commander) return;
      const comm = battleState[role].commander;
      const blood = battleState[role].blood;
      const cost = comm.riteCost;
      const isReady = blood >= cost;
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');

      let riteDesc = comm.riteDesc;
      if (isEn && typeof COMMANDERS_I18N !== 'undefined' && COMMANDERS_I18N.en && COMMANDERS_I18N.en[comm.name]) {
        const enData = COMMANDERS_I18N.en[comm.name];
        if (enData.desc) {
          const riteMatch = enData.desc.match(/(?:Rite)[^:]*:\\s*(.+)/i);
          if (riteMatch) riteDesc = riteMatch[1].trim();
        }
      }

      const titleStr = isEn ? \`Supreme Rite: \${comm.name}\` : \`Rito d'Armi: \${comm.name}\`;
      const typeStr = isEn
        ? (isReady ? 'SUPREME RITE (READY TO CAST)' : \`SUPREME RITE (REQUIRES \${cost} 🩸)\`)
        : (isReady ? 'RITO SUPREMO (PRONTO ALL\\'USO)' : \`RITO SUPREMO (RICHIEDE \${cost} 🩸)\`);
      const readyHint = isEn
        ? (isReady ? '👉 READY: Click the button to unleash Supreme Rite!' : '⏳ You need more Blood (+2 per enemy killed, +1 when a friendly unit falls).')
        : (isReady ? '👉 PRONTO: Clicca sul pulsante per scatenare il Rito!' : '⏳ Ti serve più Sangue (guadagni +2 Sangue eliminando nemici, +1 quando muore un tuo pezzo).');
      const bloodReserveLbl = isEn ? 'Blood Reserve' : 'Riserva Sangue';
      const effectLbl = isEn ? 'SUPREME EFFECT' : 'EFFETTO SUPREMO';

      showHoverCard({
        name: titleStr,
        cost: \`\${cost} 🩸\`,
        type: typeStr,
        glyph: comm.glyph || '🩸',
        rarity: comm.rarity || 'legendary',
        desc: \`⚡ \${effectLbl}:\\n\${riteDesc}\\n\\n🩸 \${bloodReserveLbl}: \${blood}/\${cost}\\n\${readyHint}\`
      }, e);
    }`;

raw = replaceNormalized(raw, oldShowRiteHoverCard, newShowRiteHoverCard);
console.log("10. JS showRiteHoverCard updated.");

// -----------------------------------------------------------------------------
// 11. JS: showHoverCard
// -----------------------------------------------------------------------------
const oldHoverType = `      const typeLabels = {
        'unit': 'MINIATURA',
        'altar': 'ALTARE',
        'spell': 'MAGIA',
        'reaction': 'REAZIONE'
      };
      const isComm = !!card.riteDesc;
      const typeStr = isComm ? 'CAMPIONE' : (typeLabels[card.type] || (card.type || '').toUpperCase());
      document.getElementById('hcp-type-text').textContent = typeStr;
      
      const rb = document.getElementById('hcp-rarity-badge');
      const r = card.rarity || 'common';
      rb.className = \`rarity-badge \${r}\`;
      rb.textContent = (RARITY_NAMES[r] || 'COMUNE').toUpperCase();`;

const newHoverType = `      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      const typeLabels = isEn ? {
        'unit': 'MINIATURE',
        'altar': 'ALTAR',
        'spell': 'SPELL',
        'reaction': 'REACTION'
      } : {
        'unit': 'MINIATURA',
        'altar': 'ALTARE',
        'spell': 'MAGIA',
        'reaction': 'REAZIONE'
      };
      const isComm = !!card.riteDesc;
      const typeStr = isComm ? (isEn ? 'CHAMPION' : 'CAMPIONE') : (typeLabels[card.type] || (card.type || '').toUpperCase());
      document.getElementById('hcp-type-text').textContent = typeStr;
      
      const rb = document.getElementById('hcp-rarity-badge');
      const r = card.rarity || 'common';
      rb.className = \`rarity-badge \${r}\`;
      const rarityStr = isEn ? (RARITY_NAMES_EN[r] || 'COMMON') : (RARITY_NAMES[r] || 'COMUNE');
      rb.textContent = rarityStr.toUpperCase();`;

raw = replaceNormalized(raw, oldHoverType, newHoverType);
console.log("11. JS showHoverCard updated.");

// -----------------------------------------------------------------------------
// 12. JS: updatePhaseUI button labels
// -----------------------------------------------------------------------------
const oldPhaseBtn = `      const btn = document.getElementById('btn-end-turn');
      if (btn) {
        if (!isMyTurn) {
          btn.textContent = "Turno Avversario...";
          btn.disabled = true;
          btn.style.opacity = "0.5";
          btn.style.cursor = "not-allowed";
        } else {
          btn.disabled = false;
          btn.style.opacity = "1";
          btn.style.cursor = "pointer";
          if (phase === 1) {
            btn.innerHTML = '<span class="phase-label-full">Passa a Fase 2: Azioni ⚔️</span><span class="phase-label-short">Fase 2: Azioni ⚔️</span>';
            btn.className = "btn btn-gold btn-hud-action";
          } else if (phase === 2) {
            btn.innerHTML = '<span class="phase-label-full">Passa a Fase 3: Mantenimento 💧</span><span class="phase-label-short">Fase 3: Mant. 💧</span>';
            btn.className = "btn btn-crimson btn-hud-action";
          } else if (phase === 3) {
            btn.innerHTML = '<span class="phase-label-full">Passa a Fase 4: Fine Turno ⏳</span><span class="phase-label-short">Fase 4: Fine ⏳</span>';
            btn.className = "btn btn-crimson btn-hud-action";
          } else {
            btn.innerHTML = '<span class="phase-label-full">Fine Turno ⏳</span><span class="phase-label-short">Fine Turno ⏳</span>';
            btn.className = "btn btn-crimson btn-hud-action";
          }
        }
      }`;

const newPhaseBtn = `      const btn = document.getElementById('btn-end-turn');
      if (btn) {
        const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
        if (!isMyTurn) {
          btn.textContent = isEn ? "Opponent's Turn..." : "Turno Avversario...";
          btn.disabled = true;
          btn.style.opacity = "0.5";
          btn.style.cursor = "not-allowed";
        } else {
          btn.disabled = false;
          btn.style.opacity = "1";
          btn.style.cursor = "pointer";
          if (phase === 1) {
            const pFull = isEn ? "Advance to Phase 2: Actions ⚔️" : "Passa a Fase 2: Azioni ⚔️";
            const pShort = isEn ? "Phase 2: Actions ⚔️" : "Fase 2: Azioni ⚔️";
            btn.innerHTML = \`<span class="phase-label-full">\${pFull}</span><span class="phase-label-short">\${pShort}</span>\`;
            btn.className = "btn btn-gold btn-hud-action";
          } else if (phase === 2) {
            const pFull = isEn ? "Advance to Phase 3: Final Upkeep 💧" : "Passa a Fase 3: Mantenimento 💧";
            const pShort = isEn ? "Phase 3: Upkeep 💧" : "Fase 3: Mant. 💧";
            btn.innerHTML = \`<span class="phase-label-full">\${pFull}</span><span class="phase-label-short">\${pShort}</span>\`;
            btn.className = "btn btn-crimson btn-hud-action";
          } else if (phase === 3) {
            const pFull = isEn ? "Advance to Phase 4: End Turn ⏳" : "Passa a Fase 4: Fine Turno ⏳";
            const pShort = isEn ? "Phase 4: End ⏳" : "Fase 4: Fine ⏳";
            btn.innerHTML = \`<span class="phase-label-full">\${pFull}</span><span class="phase-label-short">\${pShort}</span>\`;
            btn.className = "btn btn-crimson btn-hud-action";
          } else {
            const pFull = isEn ? "End Turn ⏳" : "Fine Turno ⏳";
            const pShort = isEn ? "End Turn ⏳" : "Fine Turno ⏳";
            btn.innerHTML = \`<span class="phase-label-full">\${pFull}</span><span class="phase-label-short">\${pShort}</span>\`;
            btn.className = "btn btn-crimson btn-hud-action";
          }
        }
      }`;

raw = replaceNormalized(raw, oldPhaseBtn, newPhaseBtn);
console.log("12. JS updatePhaseUI button labels updated.");

// -----------------------------------------------------------------------------
// 13. JS: surrenderMatch
// -----------------------------------------------------------------------------
const oldSurrender = `    function surrenderMatch() {
      if (!battleState || battleState.isGameOver) {
        showPaneDirect('home');
        return;
      }
      if (!confirm("Sei sicuro di voler abbandonare la partita? La resa comporterà la sconfitta.")) {
        return;
      }
      const myRole = getMyRole();
      battleState.isGameOver = true;
      addLog(\`RESA: \${myRole.toUpperCase()} ha abbandonato la battaglia!\`, 'sys');
      finalizeMatchRecord(false, 'surrendered');

      if (battleState.isP2P) {
        sendNetMsg({
          type: 'ACTION_SURRENDER',
          player: myRole
        });
      }

      alert("💀 Ti sei arreso. La vittoria va al tuo avversario.");
      showPaneDirect('home');
    }`;

const newSurrender = `    function surrenderMatch() {
      if (!battleState || battleState.isGameOver) {
        showPaneDirect('home');
        return;
      }
      const confirmMsg = t('hud_surrender_confirm', "Sei sicuro di voler abbandonare la partita? La resa comporterà la sconfitta.");
      if (!confirm(confirmMsg)) {
        return;
      }
      const myRole = getMyRole();
      battleState.isGameOver = true;
      addLog(\`RESA: \${myRole.toUpperCase()} ha abbandonato la battaglia!\`, 'sys');
      finalizeMatchRecord(false, 'surrendered');

      if (battleState.isP2P) {
        sendNetMsg({
          type: 'ACTION_SURRENDER',
          player: myRole
        });
      }

      alert(t('hud_surrender_alert', "💀 Ti sei arreso. La vittoria va al tuo avversario."));
      showPaneDirect('home');
    }`;

raw = replaceNormalized(raw, oldSurrender, newSurrender);
console.log("13. JS surrenderMatch updated.");

// -----------------------------------------------------------------------------
// 14. JS: checkWin
// -----------------------------------------------------------------------------
const oldCheckWin = `        if (role === 'p1') {
          userState.gold = (userState.gold || 0) + goldReward;
          updateNavGold();
          saveCloudState();
          alert(\`🏆 VITTORIA! Il Comandante nemico è stato abbattuto. Guadagni +\${goldReward} Oro 🪙!\`);
        } else {
          alert("💀 SCONFITTA! Il tuo Comandante è caduto sul campo di battaglia.");
        }`;

const newCheckWin = `        if (role === 'p1') {
          userState.gold = (userState.gold || 0) + goldReward;
          updateNavGold();
          saveCloudState();
          const winMsg = t('hud_victory_alert', "🏆 VITTORIA! Il Comandante nemico è stato abbattuto. Guadagni +{n} Oro 🪙!").replace('{n}', goldReward);
          alert(winMsg);
        } else {
          alert(t('hud_defeat_alert', "💀 SCONFITTA! Il tuo Comandante è caduto sul campo di battaglia."));
        }`;

raw = replaceNormalized(raw, oldCheckWin, newCheckWin);
console.log("14. JS checkWin updated.");

// -----------------------------------------------------------------------------
// 15. JS: DOMContentLoaded initLanguage()
// -----------------------------------------------------------------------------
const oldDomLoaded = `    window.addEventListener('DOMContentLoaded', async () => {
      showPaneDirect('auth');`;

const newDomLoaded = `    window.addEventListener('DOMContentLoaded', async () => {
      if (typeof initLanguage === 'function') initLanguage();
      showPaneDirect('auth');`;

raw = replaceNormalized(raw, oldDomLoaded, newDomLoaded);
console.log("15. JS DOMContentLoaded initLanguage added.");

// -----------------------------------------------------------------------------
// 16. SAVE FILES
// -----------------------------------------------------------------------------
fs.writeFileSync('index.html', raw, 'utf8');
fs.writeFileSync('crownfall.html', raw, 'utf8');
console.log("SUCCESS! index.html and crownfall.html regenerated flawlessly.");
