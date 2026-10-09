const fs = require('fs');
const path = require('path');

let html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');

// 1. Ensure `let currentPane = 'auth';` exists before showPaneDirect
if (!html.includes('let currentPane =')) {
  html = html.replace('function showPaneDirect(id) {', "let currentPane = 'auth';\n\n    function showPaneDirect(id) {");
}

// 2. Update showPaneDirect to record currentPane and applyLanguage
html = html.replace(
  /function showPaneDirect\(id\) \{[\s\S]*?if \(id === 'home'\) updateHomeStatsUI\(\);[\s\S]*?\}/,
`function showPaneDirect(id) {
      currentPane = id;
      hideHoverCard();
      document.querySelectorAll('.pane').forEach(p => {
        p.classList.remove('active');
        p.style.display = 'none';
      });
      const target = document.getElementById('pane-' + id);
      if (target) {
        target.classList.add('active');
        target.style.display = 'flex';
      }
      if (id === 'deck') renderDeckBuilder();
      if (id === 'battle-lobby') initLobby();
      if (id === 'home') updateHomeStatsUI();
      if (typeof applyLanguage === 'function') applyLanguage();
    }`
);

// 3. Update detectInitialLanguage to default to 'en'
html = html.replace(
  /function detectInitialLanguage\(\) \{[\s\S]*?return 'en'; \/\/ Default English for Reddit beta launch\s*\}/,
`function detectInitialLanguage() {
      try {
        const saved = localStorage.getItem('crownfall_lang');
        if (saved === 'it' || saved === 'en') return saved;
      } catch (e) {}
      return 'en'; // Default English for global release & Reddit beta launch
    }`
);

// 4. Update switchAuthMode to use isEn
html = html.replace(
  /btnSubmit\.textContent = 'REGISTRATI E CREA GRIMORIO';/g,
  "btnSubmit.textContent = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en') ? 'REGISTER IN CLOUD REALM' : 'REGISTRATI E CREA GRIMORIO';"
);
html = html.replace(
  /btnSubmit\.textContent = 'ACCEDI AL REGNO CLOUD';/g,
  "btnSubmit.textContent = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en') ? 'LOGIN TO CLOUD REALM' : 'ACCEDI AL REGNO CLOUD';"
);

// 5. Update showCardPlayedBanner to use bilingual banners
html = html.replace(
  /function showCardPlayedBanner\(card\) \{[\s\S]*?if \(typeEl\) \{[\s\S]*?typeEl\.textContent = typeLabels\[card\.type\] \|\| \(card\.type \|\| ''\)\.toUpperCase\(\);\s*\}\s*banner\.classList\.add\('active'\);/,
`function showCardPlayedBanner(card) {
      const banner = document.getElementById('card-played-banner');
      if (!banner) return;
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      const glyphEl = document.getElementById('cpb-glyph');
      const titleEl = document.getElementById('cpb-title');
      const typeEl = document.getElementById('cpb-type');
      if (glyphEl) glyphEl.textContent = card.glyph || '⚔️';
      if (titleEl) titleEl.textContent = getCardDisplayName(card) || 'Card';
      if (typeEl) {
        const typeLabels = isEn ? {
          'unit': 'MINIATURE DEPLOYED',
          'altar': 'ALTAR CONSECRATED',
          'spell': 'SPELL CAST',
          'reaction': 'REACTION ACTIVATED'
        } : {
          'unit': 'MINIATURA SCHIERATA',
          'altar': 'ALTARE CONSACRATO',
          'spell': 'SORTILEGIO LANCIATO',
          'reaction': 'REAZIONE'
        };
        typeEl.textContent = typeLabels[card.type] || (card.type || '').toUpperCase();
      }
      banner.classList.add('active');`
);

// 6. Update renderGroupedCards to use getCardDisplayName, isEn, and bilingual chip/type labels
html = html.replace(
  /function renderGroupedCards\(cardIds, containerEl, isGraveyard\) \{[\s\S]*?containerEl\.appendChild\(chip\);\s*\}\s*\}\s*window\.addEventListener\('keydown'/,
`function renderGroupedCards(cardIds, containerEl, isGraveyard) {
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      containerEl.innerHTML = '';
      if (!cardIds || cardIds.length === 0) {
        containerEl.innerHTML = \`
          <div class="bpm-empty-msg">
            \${isGraveyard
              ? (isEn ? '🪦 No cards in the Graveyard yet. The dust of battle has yet to settle.' : '🪦 Nessuna carta ancora nel Cimitero. La polvere del conflitto deve ancora posarsi.')
              : (isEn ? '📚 The Grimoire is completely empty! No more cards to draw.' : '📚 Il Grimorio è completamente vuoto! Non ci sono più carte da pescare.')}
          </div>
        \`;
        return;
      }

      const counts = {};
      cardIds.forEach(id => {
        counts[id] = (counts[id] || 0) + 1;
      });

      let items = Object.entries(counts).map(([id, count]) => {
        const c = CARDS_DB[id] || { id, name: id, cost: 0, type: 'unit', rarity: 'common', glyph: '⚔️', set: 'α' };
        return { id, card: c, count };
      });

      if (currentPileTypeFilter !== 'all') {
        items = items.filter(item => {
          if (currentPileTypeFilter === 'spell') {
            return item.card.type === 'spell' || item.card.type === 'reaction';
          }
          return item.card.type === currentPileTypeFilter;
        });
      }

      if (currentPileSearchQuery) {
        items = items.filter(item => {
          const dName = getCardDisplayName(item.card).toLowerCase();
          const rName = (item.card.name || '').toLowerCase();
          return dName.includes(currentPileSearchQuery) || rName.includes(currentPileSearchQuery);
        });
      }

      if (items.length === 0) {
        containerEl.innerHTML = \`
          <div class="bpm-empty-msg">\${isEn ? 'No cards match the selected filters.' : 'Nessuna carta corrisponde ai filtri selezionati.'}</div>
        \`;
        return;
      }

      items.sort((a, b) => (a.card.cost - b.card.cost) || getCardDisplayName(a.card).localeCompare(getCardDisplayName(b.card)));

      items.forEach(item => {
        const c = item.card;
        const r = c.rarity || 'common';
        const typeLabel = isEn ? {
          'unit': 'Miniature',
          'altar': 'Altar',
          'reaction': 'Reaction',
          'spell': 'Spell'
        }[c.type] || c.type : (c.type === 'unit' ? 'Miniatura' : (c.type === 'altar' ? 'Altare' : (c.type === 'reaction' ? 'Reazione' : 'Magia')));
        const ptStr = c.type === 'unit' ? \`\${c.att !== undefined ? c.att : 1}/\${c.hp !== undefined ? c.hp : 1}\` : (c.type === 'altar' ? \`\${c.hp || 5} \${isEn ? 'HP' : 'PV'}\` : '');

        const chip = document.createElement('div');
        chip.className = \`bpm-card-chip rarity-\${r}\`;
        chip.style.borderLeft = \`4px solid var(--rarity-\${r})\`;

        chip.onmouseenter = (e) => showHoverCard(c, e);
        chip.onmousemove = (e) => updateHoverCardPos(e);
        chip.onmouseleave = () => hideHoverCard();

        const costDisplay = (c.bloodCost && c.bloodCost > 0)
          ? \`\${c.cost ? c.cost + ' ' : ''}<span style="color:#ff7675;">\${c.bloodCost}🩸</span>\`
          : \`<span style="color:var(--mana-cyan); font-weight:bold;">\${c.cost !== undefined ? c.cost : 0} 💧</span>\`;

        const dispName = getCardDisplayName(c);
        chip.innerHTML = \`
          <div class="bpm-chip-header">
            <span class="bpm-chip-cost">\${costDisplay}</span>
            <span class="bpm-chip-count-badge \${isGraveyard ? 'grave' : ''}">
              \${item.count}x \${isGraveyard ? (isEn ? 'fallen' : 'cadute') : (isEn ? 'remaining' : 'rimaste')}
            </span>
          </div>
          <div class="bpm-chip-title" title="\${dispName}">
            <span>\${c.glyph || '⚔️'}</span> \${dispName}
          </div>
          <div class="bpm-chip-footer">
            <span>\${typeLabel}</span>
            <div style="display:flex; gap:6px; align-items:center;">
              <span style="font-family:'Cinzel',serif; font-weight:800; color:var(--gold-primary); font-size:0.7rem;">\${c.set || 'α'}</span>
              \${ptStr ? \`<span style="font-weight:900; color:#fff;">\${ptStr}</span>\` : ''}
            </div>
          </div>
        \`;

        containerEl.appendChild(chip);
      });
    }

    window.addEventListener('keydown'`
);

// 7. Add translateToast function and connect to showToast
const translateToastFunc = `
    function translateToast(msg) {
      if (!msg || typeof msg !== 'string') return msg;
      let s = msg;
      const toastMap = [
        [/Non è il tuo turno!?/i, "Not your turn!"],
        [/Attendi il tuo turno!?/i, "Wait for your turn!"],
        [/Attendi il turno dell'avversario!?/i, "Wait for the opponent's turn!"],
        [/Turno avversario\\.\\.\\./i, "Opponent's turn..."],
        [/Turno dell'avversario\\.\\.\\./i, "Opponent's turn..."],
        [/Turno avversario \\(IA\\)/i, "Opponent's turn (AI)"],
        [/È il tuo Turno!\\s*\\(1ª Fase:\\s*Mantenimento\\)/i, "It's your Turn! (Phase 1: Upkeep)"],
        [/Tuo Turno!\\s*\\(1ª Fase:\\s*Mantenimento\\)/i, "Your Turn! (Phase 1: Upkeep)"],
        [/⚔️ 2ª Fase:\\s*Movimento e Azioni! Spendi le tue 2 Azioni ⚡\\./i, "⚔️ Phase 2: Movement & Actions! Spend your 2 Actions ⚡."],
        [/💧 3ª Fase:\\s*Mantenimento! Puoi schierare truppe o usare magie residue\\./i, "💧 Phase 3: Upkeep! You may deploy units or cast remaining spells."],
        [/⏳ 4ª Fase:\\s*Fine Turno! Passaggio del turno in corso\\.\\.\\./i, "⏳ Phase 4: End Turn! Ending your turn..."],
        [/🏰 Schieramento truppe\\/altari disponibile solo in Fase 1 o 3!/i, "🏰 Unit/Altar deployment available only in Phase 1 or 3!"],
        [/🏰 Lo schieramento truppe\\/altari avviene in Fase Mantenimento/i, "🏰 Deployment happens in the Upkeep Phase"],
        [/⚔️ Movimenti e attacchi richiedono la 2ª Fase \\(Azioni\\)/i, "⚔️ Movement and attacks require Phase 2 (Actions)"],
        [/Questa unità ha già agito in questo turno!/i, "This unit has already acted this turn!"],
        [/⚠️ Mana insufficiente!\\s*\\(Richiede (\\d+) Mana,\\s*hai (\\d+) Mana\\)/i, "⚠️ Insufficient Mana! (Requires $1 Mana, you have $2 Mana)"],
        [/⚠️ Sangue insufficiente!\\s*\\(Richiede (\\d+)🩸,\\s*hai (\\d+)🩸\\)/i, "⚠️ Insufficient Blood! (Requires $1🩸, you have $2🩸)"],
        [/Mana insufficiente!?/i, "Insufficient Mana!"],
        [/Sangue insufficiente!?/i, "Insufficient Blood!"],
        [/⚠️ Limite raggiunto:\\s*massimo 4 Altari contemporanei sulla plancia!/i, "⚠️ Limit reached: maximum 4 Altars on the board!"],
        [/⚠️ Puoi schierare al massimo 1 Altare per turno!/i, "⚠️ You can deploy at most 1 Altar per turn!"],
        [/Limite raggiunto:\\s*massimo 4 Altari contemporanei!?/i, "Limit reached: maximum 4 Altars!"],
        [/Puoi schierare al massimo 1 Altare per turno!?/i, "You can deploy at most 1 Altar per turn!"],
        [/Altare attivo!\\s*\\+1 Mana subito!/i, "Altar active! +1 Mana immediately!"],
        [/Nessuna casella adiacente libera attorno a questa unità!/i, "No free adjacent tiles around this unit!"],
        [/Rito d'Armi scatenato con successo!?/i, "Supreme Rite unleashed successfully!"],
        [/I Riti possono essere usati al MASSIMO una volta per turno!/i, "Rites can be used at MOST once per turn!"],
        [/Sangue insufficiente!\\s*Richiede (\\d+)\\s*🩸\\./i, "Insufficient Blood! Requires $1 🩸."],
        [/Entrambi i Comandanti schierati!\\s*Turno di P1\\./i, "Both Commanders deployed! Turn of P1."],
        [/Entrambi i Comandanti schierati!\\s*Inizia il duello\\.\\s*Turno di P1\\./i, "Both Commanders deployed! Duel begins. Turn of P1."],
        [/Comandante schierato!\\s*In attesa che l'avversario piazzi il suo\\.\\.\\./i, "Commander deployed! Waiting for opponent to place theirs..."],
        [/Comandante schierato!\\s*In attesa che P1 piazzi il suo\\.\\.\\./i, "Commander deployed! Waiting for P1 to place theirs..."],
        [/Comandanti schierati!\\s*Inizia la battaglia\\./i, "Commanders deployed! Battle begins."],
        [/Piazza il tuo Comandante sulla prima riga\\s*\\(a1–h1\\)/i, "Place your Commander on the 1st row (a1–h1)"],
        [/Piazza il tuo Comandante sull'ottava riga\\s*\\(a8–h8\\)/i, "Place your Commander on the 8th row (a8–h8)"],
        [/Hai già piazzato il tuo Comandante!/i, "You have already placed your Commander!"],
        [/Sei P1 \\(Host\\)/i, "You are P1 (Host)"],
        [/Sei P2 \\(Ospite\\)/i, "You are P2 (Guest)"],
        [/📋 Codice Stanza copiato:\\s*(.+)/i, "📋 Room Code copied: $1"],
        [/Codice incollato!/i, "Code pasted!"],
        [/Incolla manualmente con Ctrl\\+V/i, "Paste manually with Ctrl+V"],
        [/Seleziona e copia il codice manualmente\\./i, "Select and copy code manually."],
        [/🔄 Elenco stanze aggiornato!/i, "🔄 Room list refreshed!"],
        [/Stanza annullata\\./i, "Room cancelled."],
        [/Stanza (.+) creata e pubblicata nell'elenco!/i, "Room $1 created and published!"],
        [/Inserisci il codice della stanza fornito dall'Host!/i, "Enter the room code provided by Host!"],
        [/Connessione alla stanza (.+)\\.\\.\\./i, "Connecting to room $1..."],
        [/Tempo scaduto\\.\\s*Verifica che l'Host abbia la stanza aperta!/i, "Timed out. Check that Host has the room open!"],
        [/Grimorio al completo\\s*\\(massimo 40 carte\\)/i, "Grimoire full (maximum 40 cards)"],
        [/Il grimorio ha già raggiunto le 40 carte massime consentite!/i, "Grimoire has already reached the maximum 40 cards allowed!"],
        [/Limite 4x raggiunto per (.+)!/i, "4x limit reached for $1!"],
        [/Il mazzo deve avere tra 30 e 40 carte per il formato Standard!/i, "Deck must have between 30 and 40 cards for Standard!"],
        [/Mazzo non valido!\\s*Contiene carte di fazioni nemiche per (.+):/i, "Invalid deck! Contains enemy faction cards for $1:"],
        [/👑 Clicca su un Comandante per renderlo leader del Grimorio!/i, "👑 Click a Commander to make them Grimoire leader!"],
        [/👑 Leader impostato:\\s*(.+)/i, "👑 Leader set: $1"],
        [/✨ Grimorio completato professionalmente a 40 carte/i, "✨ Grimoire professionally filled to 40 cards"],
        [/Accedi prima di continuare!/i, "Sign in before continuing!"],
        [/Disconnesso\\./i, "Signed out."],
        [/☁️ Dati salvati nel Cloud DB!/i, "☁️ Data saved to Cloud DB!"],
        [/📋 Log della partita copiati negli appunti!/i, "📋 Match logs copied to clipboard!"],
        [/Log copiato!/i, "Log copied!"],
        [/💾 File di testo dei log scaricato con successo!/i, "💾 Log text file downloaded successfully!"],
        [/Nessun log da scaricare\\./i, "No logs to download."],
        [/Nessun log da copiare!/i, "No logs to copy!"]
      ];
      for (const [re, repl] of toastMap) {
        if (re.test(s)) return s.replace(re, repl);
      }
      return s;
    }
`;

if (!html.includes('function translateToast(')) {
  html = html.replace('function showToast(msg) {', translateToastFunc + '\n    function showToast(msg) {');
  html = html.replace(
    'function showToast(msg) {',
    "function showToast(msg) {\n      if (typeof currentLanguage !== 'undefined' && currentLanguage === 'en') msg = translateToast(msg);"
  );
}

// 8. Add extra DOM items into applyLanguage
const extraApplyLang = `
      // Additional elements translated
      const guestBtn = document.querySelector('#pane-auth button.btn-gold');
      if (guestBtn) guestBtn.textContent = isEn ? '⚔️ PLAY NOW (INSTANT GUEST ACCESS)' : '⚔️ GIOCA SUBITO (ACCESSO OSPITE IMMEDIATO)';
      const menuBackAuthBtn = document.querySelector('#pane-auth button[onclick*=\"showPaneDirect(\'home\')\"]');
      if (menuBackAuthBtn) menuBackAuthBtn.textContent = isEn ? '🏛️ Return to Main Menu' : '🏛️ Torna al Menu Principale';
      const authLinks = document.querySelectorAll('#pane-auth .auth-links a');
      if (authLinks.length >= 2) {
        authLinks[0].textContent = isEn ? '📖 Read the Lore' : '📖 Leggi la Lore';
        authLinks[1].textContent = isEn ? '⚔️ Tactical Academy' : '⚔️ Accademia Tattica';
      }

      // Deckbuilder Extra Controls
      const fTypeAll = document.getElementById('filter-type-all');
      if (fTypeAll) fTypeAll.textContent = isEn ? 'All Types' : 'Tutto';
      const fTypeAltar = document.getElementById('filter-type-altar');
      if (fTypeAltar) fTypeAltar.textContent = isEn ? '🏛️ Altars' : '🏛️ Altari';
      const fTypeUnit = document.getElementById('filter-type-unit');
      if (fTypeUnit) fTypeUnit.textContent = isEn ? 'Units' : 'Truppe';
      const fTypeSpell = document.getElementById('filter-type-spell');
      if (fTypeSpell) fTypeSpell.textContent = isEn ? 'Spells' : 'Sortilegi';
      const fSetAll = document.getElementById('filter-set-all');
      if (fSetAll) fSetAll.textContent = isEn ? 'All Sets' : 'Tutti i Set';
      const manaPipAll = document.querySelector('.mana-pip-filter[data-mana=\"all\"]');
      if (manaPipAll) manaPipAll.textContent = isEn ? 'All' : 'Tutti';
      const searchInp = document.getElementById('arena-search');
      if (searchInp) searchInp.placeholder = isEn ? '🔍 Search by name, text or type...' : '🔍 Cerca nome...';
      const btnNewDeck = document.querySelector('#pane-deck .arena-filter-group button:nth-of-type(1)');
      if (btnNewDeck) btnNewDeck.textContent = isEn ? '+ New Deck' : '+ Nuovo';
      const btnGuideDeck = document.querySelector('#pane-deck .arena-filter-group button:nth-of-type(2)');
      if (btnGuideDeck) {
        btnGuideDeck.textContent = isEn ? '📖 Deckbuilding Guide' : '📖 Guida Deckbuilding';
        btnGuideDeck.title = isEn ? 'Consult the Grimoire Tactical Construction Manual' : 'Consulta il Manuale Strategico di Costruzione del Grimorio';
      }

      // Battle HUD Controls
      const btnRiteP1 = document.getElementById('btn-rite-p1');
      if (btnRiteP1) btnRiteP1.textContent = isEn ? '🩸 Rite' : '🩸 Rito';
      const btnLogToggle = document.querySelector('.btn-log-toggle');
      if (btnLogToggle) {
        btnLogToggle.textContent = isEn ? '📜 Log' : '📜 Log';
        btnLogToggle.title = isEn ? 'View battle event transcript' : 'Visualizza registro eventi';
      }
      const hudP2Grave = document.getElementById('btn-hud-p2-grave');
      if (hudP2Grave) hudP2Grave.title = isEn ? 'Examine enemy Graveyard' : 'Esamina Cimitero nemico';
      const hudP2Deck = document.getElementById('btn-hud-p2-deck');
      if (hudP2Deck) hudP2Deck.title = isEn ? 'Enemy Grimoire card count' : 'Conteggio carte Grimorio nemico';
      const logDrawerTitle = document.querySelector('#battle-log-drawer .bld-header span:first-child');
      if (logDrawerTitle) logDrawerTitle.textContent = isEn ? '📜 BATTLE TRANSCRIPT' : '📜 REGISTRO DI BATTAGLIA';
      const btnCopyLog = document.querySelector('#battle-log-drawer .bld-header button');
      if (btnCopyLog) btnCopyLog.textContent = isEn ? '📋 Copy Log' : '📋 Copia Log';

      // Battle Pile Modal Controls
      const bpmSubtitle = document.getElementById('bpm-subtitle');
      if (bpmSubtitle && currentPileModalView === 'my-deck') {
        bpmSubtitle.textContent = isEn ? 'Remaining Cards to Draw' : 'Carte Rimanenti da Pescare';
      }
      const bpmCloseBtn = document.querySelector('#battle-pile-modal .btn-close-modal');
      if (bpmCloseBtn) bpmCloseBtn.textContent = isEn ? 'CLOSE ✕' : 'CHIUDI ✕';
      const bpmFAll = document.getElementById('bpm-f-all');
      if (bpmFAll) bpmFAll.textContent = isEn ? 'All' : 'Tutte';
      const bpmSearch = document.getElementById('bpm-search');
      if (bpmSearch) bpmSearch.placeholder = isEn ? 'Search card...' : 'Cerca carta...';

      // Battle End Overlay
      const bemActions = document.querySelectorAll('#battle-end-overlay .bem-actions button');
      if (bemActions.length >= 3) {
        bemActions[0].textContent = isEn ? '⚔️ PLAY AGAIN (QUICK BATTLE)' : '⚔️ GIOCA ANCORA (BATTAGLIA RAPIDA)';
        bemActions[1].textContent = isEn ? '📦 Open Packs in Market' : '📦 Apri Box nel Mercato';
        bemActions[2].textContent = isEn ? '🏛️ Return to Main Menu' : '🏛️ Torna al Menu Principale';
      }
`;

if (!html.includes('btnRiteP1.textContent = isEn')) {
  html = html.replace(
    "const logSearch = document.getElementById('log-search-filter');",
    extraApplyLang + "\n      const logSearch = document.getElementById('log-search-filter');"
  );
}

fs.writeFileSync(path.join(__dirname, '../index.html'), html, 'utf8');
fs.writeFileSync(path.join(__dirname, '../crownfall.html'), html, 'utf8');

console.log('Updated index.html and crownfall.html successfully!');
