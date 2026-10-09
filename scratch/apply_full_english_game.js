const fs = require('fs');

console.log("Preparing full game English translation...");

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

// 1. Script inclusion in <head>
const oldScriptTags = `  <script src="cards_alpha.js"></script>
  <script src="cards_beta.js"></script>`;

const newScriptTags = `  <script src="cards_alpha.js"></script>
  <script src="cards_beta.js"></script>
  <script src="cards_i18n.js"></script>
  <script src="lore_tutorial_i18n.js"></script>`;

raw = replaceNormalized(raw, oldScriptTags, newScriptTags);
console.log("1. Added cards_i18n.js and lore_tutorial_i18n.js script tags.");

// 2. Add getCardDisplayName and getCardDisplayDesc to I18N Engine
const oldEngineMarker = `    let currentLanguage = 'en';`;

const newEngineHelpers = `    function getCardDisplayName(cardOrName) {
      if (!cardOrName) return '';
      const rawName = typeof cardOrName === 'string' ? cardOrName : (cardOrName.name || '');
      if (typeof currentLanguage !== 'undefined' && currentLanguage === 'en') {
        if (typeof CARDS_I18N !== 'undefined' && CARDS_I18N[rawName] && CARDS_I18N[rawName].name) {
          return CARDS_I18N[rawName].name;
        }
      }
      return rawName;
    }

    function getCardDisplayDesc(cardOrName) {
      if (!cardOrName) return '';
      const rawName = typeof cardOrName === 'string' ? cardOrName : (cardOrName.name || '');
      const rawDesc = typeof cardOrName === 'object' ? (cardOrName.desc || cardOrName.riteDesc || '') : '';
      if (typeof currentLanguage !== 'undefined' && currentLanguage === 'en') {
        if (typeof CARDS_I18N !== 'undefined' && CARDS_I18N[rawName] && CARDS_I18N[rawName].desc) {
          return CARDS_I18N[rawName].desc;
        }
      }
      return rawDesc;
    }

    let currentLanguage = 'en';`;

raw = replaceNormalized(raw, oldEngineMarker, newEngineHelpers);
console.log("2. Added getCardDisplayName & getCardDisplayDesc.");

// 3. Update applyLanguage to translate Deck Builder, Shop/Packs, Overlays, and Lore/Tutorial
const oldApplyLangMarker = `      // Navigation Bar`;

const newApplyLangExpansions = `      const isEn = (lang === 'en');

      // Lore & Tactical Tutorial Containers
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

      // Deck Builder UI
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

      // Shop / Packs UI
      const shopH2 = document.querySelector('#pane-packs .pack-shop-container h2');
      if (shopH2) shopH2.textContent = isEn ? 'Skirmish Box Market' : 'Mercato Skirmish Box';
      const shopP = document.querySelector('#pane-packs .pack-shop-container > p');
      if (shopP) shopP.textContent = isEn ? 'Spend Gold earned from battles to purchase Expansion 1 Blind Packs and unlock new Commanders and cards!' : 'Spendi l\'Oro guadagnato vincendo le battaglie per acquistare i Blind Pack dell\'Espansione 1 e sbloccare nuovi Comandanti e carte!';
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

      // Overlays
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

      // Refresh deckbuilder if currently active
      if (typeof currentPane !== 'undefined' && currentPane === 'deck') {
        if (typeof renderDeckBuilder === 'function') renderDeckBuilder();
      }

      // Navigation Bar`;

raw = replaceNormalized(raw, oldApplyLangMarker, newApplyLangExpansions);
console.log("3. Expanded applyLanguage for Lore, Tutorial, Deckbuilder, Shop & Overlays.");

// 4. Update showHoverCard to use getCardDisplayName and getCardDisplayDesc
const oldHoverTitle = `      document.getElementById('hcp-title').textContent = card.name;`;
const newHoverTitle = `      const displayName = getCardDisplayName(card);
      document.getElementById('hcp-title').textContent = displayName;`;

raw = replaceNormalized(raw, oldHoverTitle, newHoverTitle);

const oldHoverDesc = `      if (isComm) {
        document.getElementById('hcp-desc').innerHTML = formatCommanderDesc(card);
      } else {
        document.getElementById('hcp-desc').innerHTML = formatCardDesc(card.desc || card.riteDesc || '');
      }`;

const newHoverDesc = `      const displayDesc = getCardDisplayDesc(card);
      if (isComm) {
        document.getElementById('hcp-desc').innerHTML = formatCommanderDesc(card);
      } else {
        document.getElementById('hcp-desc').innerHTML = formatCardDesc(displayDesc);
      }`;

raw = replaceNormalized(raw, oldHoverDesc, newHoverDesc);
console.log("4. Updated showHoverCard to use translated card names & descriptions.");

// 5. Update renderDeckBuilder catalog cards
const oldCatalogCard = `          const typeLabel = card.type === 'unit' ? 'Miniatura' : (card.type === 'altar' ? 'Altare' : (card.type === 'reaction' ? 'Reazione' : 'Magia'));
          const ptBoxHtml = card.type === 'unit'
            ? \`<div class="mtg-pt-box">\${card.att}/\${card.hp}</div>\`
            : (card.type === 'altar' ? \`<div class="mtg-pt-box">\${card.hp} PV</div>\` : '');

          cardEl.innerHTML = \`
            <div class="mtg-card-header"><span class="mtg-card-title" title="\${card.name}">\${card.name}</span>\${getCardCostPipsHtml(card)}</div>
            <div class="mtg-card-art">\${card.glyph} \${isMaxedOut ? '<div style="position:absolute;top:2px;right:4px;font-size:0.6rem;background:#000;color:#ff7675;padding:1px 4px;border-radius:3px;z-index:4;">4/4 MAX</div>' : ''}</div>
            <div class="mtg-type-banner"><span>\${typeLabel}</span><span class="rarity-badge \${r}">\${RARITY_NAMES[r]}</span></div>
            <div class="mtg-text-box">\${card.desc}</div>
            <div class="mtg-set-badge">\${card.set || 'α'}</div>
            \${ptBoxHtml}
          \`;`;

const newCatalogCard = `          const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
          const displayName = getCardDisplayName(card);
          const displayDesc = getCardDisplayDesc(card);
          const typeLabel = isEn
            ? (card.type === 'unit' ? 'Miniature' : (card.type === 'altar' ? 'Altar' : (card.type === 'reaction' ? 'Reaction' : 'Spell')))
            : (card.type === 'unit' ? 'Miniatura' : (card.type === 'altar' ? 'Altare' : (card.type === 'reaction' ? 'Reazione' : 'Magia')));
          const ptBoxHtml = card.type === 'unit'
            ? \`<div class="mtg-pt-box">\${card.att}/\${card.hp}</div>\`
            : (card.type === 'altar' ? \`<div class="mtg-pt-box">\${card.hp} \${isEn ? 'HP' : 'PV'}</div>\` : '');

          cardEl.innerHTML = \`
            <div class="mtg-card-header"><span class="mtg-card-title" title="\${displayName}">\${displayName}</span>\${getCardCostPipsHtml(card)}</div>
            <div class="mtg-card-art">\${card.glyph} \${isMaxedOut ? '<div style="position:absolute;top:2px;right:4px;font-size:0.6rem;background:#000;color:#ff7675;padding:1px 4px;border-radius:3px;z-index:4;">4/4 MAX</div>' : ''}</div>
            <div class="mtg-type-banner"><span>\${typeLabel}</span><span class="rarity-badge \${r}">\${isEn ? (RARITY_NAMES_EN[r] || RARITY_NAMES[r]) : RARITY_NAMES[r]}</span></div>
            <div class="mtg-text-box">\${formatCardDesc(displayDesc)}</div>
            <div class="mtg-set-badge">\${card.set || 'α'}</div>
            \${ptBoxHtml}
          \`;`;

raw = replaceNormalized(raw, oldCatalogCard, newCatalogCard);
console.log("5. Updated renderArenaCatalog.");

// 6. Update renderTray in Deck Builder
const oldTrayCardName = `<span class="tray-card-name" title="\${card.name}">\${card.name}</span>`;
const newTrayCardName = `<span class="tray-card-name" title="\${getCardDisplayName(card)}">\${getCardDisplayName(card)}</span>`;

raw = replaceNormalized(raw, oldTrayCardName, newTrayCardName);

const oldTrayCounter = `      if (hasIllegal) {
        count.textContent = \`\${deck.cards.length}/40 (Fazione Errata!)\`;
        count.className = 'tray-card-counter invalid';
      } else {
        count.textContent = \`\${deck.cards.length}/40 (min 30)\`;
        count.className = \`tray-card-counter \${isValid ? 'valid' : 'invalid'}\`;
      }`;

const newTrayCounter = `      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      if (hasIllegal) {
        count.textContent = isEn ? \`\${deck.cards.length}/40 (Illegal Faction!)\` : \`\${deck.cards.length}/40 (Fazione Errata!)\`;
        count.className = 'tray-card-counter invalid';
      } else {
        count.textContent = \`\${deck.cards.length}/40 (min 30)\`;
        count.className = \`tray-card-counter \${isValid ? 'valid' : 'invalid'}\`;
      }`;

raw = replaceNormalized(raw, oldTrayCounter, newTrayCounter);
console.log("6. Updated renderTray.");

// 7. Update renderHand in Battle HUD
const oldHandCardName = `<div style="font-size:0.72rem; font-weight:800; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; text-align:center;" title="\${c.name}">\${c.name}</div>`;
const newHandCardName = `<div style="font-size:0.72rem; font-weight:800; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; text-align:center;" title="\${getCardDisplayName(c)}">\${getCardDisplayName(c)}</div>`;

raw = replaceNormalized(raw, oldHandCardName, newHandCardName);

const oldHandPilesLabels = `          <span class="pile-label">MAZZO</span>
        </div>
        <div class="pile-slot grave-slot" onclick="openGraveyardModal('\${role}')" title="Visualizza Carte nel tuo Cimitero (\${myGraveCount} giocate e caduti)">
          <div class="pile-card-back grave">
            <span class="pile-glyph">🪦</span>
            <span class="pile-counter" id="hand-grave-count">\${myGraveCount}</span>
          </div>
          <span class="pile-label">CIMITERO</span>`;

const newHandPilesLabels = `          <span class="pile-label">\${(typeof currentLanguage !== 'undefined' && currentLanguage === 'en') ? 'DECK' : 'MAZZO'}</span>
        </div>
        <div class="pile-slot grave-slot" onclick="openGraveyardModal('\${role}')" title="Visualizza Carte nel tuo Cimitero (\${myGraveCount} giocate e caduti)">
          <div class="pile-card-back grave">
            <span class="pile-glyph">🪦</span>
            <span class="pile-counter" id="hand-grave-count">\${myGraveCount}</span>
          </div>
          <span class="pile-label">\${(typeof currentLanguage !== 'undefined' && currentLanguage === 'en') ? 'GRAVEYARD' : 'CIMITERO'}</span>`;

raw = replaceNormalized(raw, oldHandPilesLabels, newHandPilesLabels);
console.log("7. Updated renderHand card and pile labels.");

// 8. Update renderActiveFieldCards
const oldActiveFieldCardName = `<div class="field-card-name" title="\${p.name}">\${p.name}</div>`;
const newActiveFieldCardName = `<div class="field-card-name" title="\${getCardDisplayName(p)}">\${getCardDisplayName(p)}</div>`;

raw = replaceNormalized(raw, oldActiveFieldCardName, newActiveFieldCardName);
console.log("8. Updated renderActiveFieldCards.");

// 9. Update showCardPlayedBanner
const oldCardPlayedTitle = `if (titleEl) titleEl.textContent = card.name || 'Carta';`;
const newCardPlayedTitle = `if (titleEl) titleEl.textContent = getCardDisplayName(card) || 'Card';`;

raw = replaceNormalized(raw, oldCardPlayedTitle, newCardPlayedTitle);
console.log("9. Updated showCardPlayedBanner.");

// 10. Write both index.html and crownfall.html
fs.writeFileSync('index.html', raw, 'utf8');
fs.writeFileSync('crownfall.html', raw, 'utf8');
console.log("SUCCESS! Both index.html and crownfall.html updated cleanly!");
