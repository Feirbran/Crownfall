const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const p = html.indexOf('function buyExpansion1Pack()');
const pEnd = html.indexOf('function selectStrategicAIPlacement(', p);

if (p === -1 || pEnd === -1) {
  console.error('buyExpansion1Pack bounds not found');
  process.exit(1);
}

const newBuyExpansion1Pack = `function buyExpansion1Pack() {
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      if ((userState.gold || 0) < 100) return showToast(isEn ? "Insufficient Gold! Win more battles (100 🪙 needed)." : "Oro insufficiente! Vinci altre partite (serve 100 🪙).");
      userState.gold -= 100;
      
      // Separazione categorie dal database carte
      const set1Units = Object.keys(CARDS_DB).filter(k => CARDS_DB[k].type === 'unit' && (CARDS_DB[k].set === 1 || CARDS_DB[k].set === 'β'));
      const set0Units = Object.keys(CARDS_DB).filter(k => CARDS_DB[k].type === 'unit' && (CARDS_DB[k].set === 0 || CARDS_DB[k].set === 'α'));
      const allAltars = Object.keys(CARDS_DB).filter(k => CARDS_DB[k].type === 'altar');
      const set1Spells = Object.keys(CARDS_DB).filter(k => (CARDS_DB[k].type === 'spell' || CARDS_DB[k].type === 'reaction') && (CARDS_DB[k].set === 1 || CARDS_DB[k].set === 'β'));
      const set0Spells = Object.keys(CARDS_DB).filter(k => (CARDS_DB[k].type === 'spell' || CARDS_DB[k].type === 'reaction') && (CARDS_DB[k].set === 0 || CARDS_DB[k].set === 'α'));

      // Helper estrazione distinta con priorità Set 1
      function pickWeightedDistinct(set1List, set0List, count) {
        let weightedPool = [...set1List, ...set1List, ...set1List, ...set0List];
        const drawn = [];
        for (let i = 0; i < count; i++) {
          const available = weightedPool.filter(id => !drawn.includes(id));
          const poolToUse = available.length > 0 ? available : weightedPool;
          const picked = poolToUse[Math.floor(Math.random() * poolToUse.length)];
          drawn.push(picked);
        }
        return drawn;
      }

      // 1. Esattamente 2 Miniature (unit)
      const wonUnits = pickWeightedDistinct(set1Units, set0Units, 2);

      // 2. Esattamente 1 Altare (altar)
      const wonAltar = allAltars[Math.floor(Math.random() * allAltars.length)];

      // 3. Esattamente 2 Carte Magia / Incantesimo (spell)
      const wonSpells = pickWeightedDistinct(set1Spells, set0Spells, 2);

      // Le 5 carte garantite nell'ordine esatto concordato
      const packCards = [
        { id: wonUnits[0], slotName: isEn ? '⚔️ Miniature 1' : '⚔️ Miniatura 1' },
        { id: wonUnits[1], slotName: isEn ? '⚔️ Miniature 2' : '⚔️ Miniatura 2' },
        { id: wonAltar, slotName: isEn ? '🏛️ Altar' : '🏛️ Altare' },
        { id: wonSpells[0], slotName: isEn ? '✨ Spell 1' : '✨ Magia 1' },
        { id: wonSpells[1], slotName: isEn ? '✨ Spell 2' : '✨ Magia 2' }
      ];

      // Aggiunge tutte e 5 le carte alla collezione
      packCards.forEach(item => {
        userState.collection[item.id] = (userState.collection[item.id] || 0) + 1;
      });

      // Possibilità di sbloccare un Comandante del Set 1 (45% probabilità)
      const set1Commanders = ['garek', 'morbida', 'kaelen', 'justiciar_kael', 'ignis'];
      const lockedCommanders = set1Commanders.filter(c => !userState.unlockedCommanders.includes(c));
      let wonComm = null;

      if (lockedCommanders.length > 0 && Math.random() < 0.45) {
        const commId = lockedCommanders[Math.floor(Math.random() * lockedCommanders.length)];
        userState.unlockedCommanders.push(commId);
        wonComm = COMMANDERS[commId];
      }

      saveCloudState();
      updateNavGold();

      let toastMsg = isEn
        ? "Box opened! Obtained 5 cards (2 Miniatures, 1 Altar, 2 Spells)"
        : "Box aperto! Ottenute 5 carte (2 Miniature, 1 Altare, 2 Magie)";
      if (wonComm) toastMsg += isEn ? \` and unlocked Commander \${wonComm.name}!\` : \` e sbloccato il Comandante \${wonComm.name}!\`;
      showToast(toastMsg);

      // Renderizzazione nel Mercato
      const resContainer = document.getElementById('pack-results');
      resContainer.innerHTML = \`
        <div style="width: 100%; text-align: center; margin-top: 10px; margin-bottom: 6px;">
          <h3 style="color: var(--gold-primary); font-size: 1.25rem; font-weight: 900; letter-spacing: 1px; margin-bottom: 4px;">
            \${isEn ? '🎉 PACK OPENED — 5 CARDS FOUND!' : '🎉 BUSTA APERTA — 5 CARTE TROVATE!'}
          </h3>
          <p style="font-size: 0.82rem; color: var(--text-muted);">
            \${isEn
              ? '2 Miniatures, 1 Altar, and 2 Spells have been added to your Collection. Hover for details.'
              : '2 Miniature, 1 Altare e 2 Magie sono state aggiunte alla tua Collezione. Passa sopra per i dettagli.'}
          </p>
        </div>
      \`;

      if (wonComm) {
        const commBanner = document.createElement('div');
        commBanner.style.cssText = 'width: 100%; background: linear-gradient(90deg, rgba(229,185,88,0.2) 0%, rgba(229,185,88,0.05) 100%); border: 2px solid var(--gold-primary); border-radius: 8px; padding: 12px; margin-bottom: 8px; text-align: center;';
        commBanner.innerHTML = \`
          <div style="font-size: 1.1rem; font-weight: 900; color: var(--gold-primary);">\${isEn ? '👑 COMMANDER AWAKENED:' : '👑 COMANDANTE RISVEGLIATO:'} \${wonComm.name}!</div>
          <div style="font-size: 0.78rem; color: #f1f2f6; margin-top: 2px;">\${isEn ? 'You can now select them in your Spellbook or Lobby to lead your army!' : 'Ora puoi selezionarlo nel Grimorio o nella Lobby per guidare il tuo esercito!'}</div>
        \`;
        resContainer.appendChild(commBanner);
      }

      const gridEl = document.createElement('div');
      gridEl.style.cssText = 'display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; width: 100%;';

      // Se è stato sbloccato un comandante, mostralo in evidenza
      if (wonComm) {
        const r = wonComm.rarity || 'legendary';
        const cEl = document.createElement('div');
        cEl.className = \`mtg-card rarity-\${r}\`;
        cEl.style.cssText = 'animation: packCardReveal 0.45s cubic-bezier(0.2, 0.9, 0.3, 1.2) forwards; box-shadow: 0 0 22px var(--gold-primary); border-color: var(--gold-primary);';
        cEl.onmouseenter = (e) => showHoverCard(wonComm, e);
        cEl.onmousemove = (e) => updateHoverCardPos(e);
        cEl.onmouseleave = () => hideHoverCard();
        const wonCommDisplayName = getCardDisplayName(wonComm);
        cEl.innerHTML = \`
          <div style="background: rgba(229,185,88,0.25); color: var(--gold-primary); font-size: 0.6rem; font-weight: 900; padding: 2px; text-align: center; border-bottom: 1px solid var(--border-gold);">
            \${isEn ? '👑 COMMANDER UNLOCKED' : '👑 COMANDANTE SBLOCCATO'}
          </div>
          <div class="mtg-card-header">
            <span class="mtg-card-title" title="\${wonCommDisplayName}">\${wonCommDisplayName}</span>
            <span class="mtg-cost-pip gold">👑</span>
          </div>
          <div class="mtg-card-art"><div class="mtg-card-art-glyph">\${wonComm.glyph}</div></div>
          <div class="mtg-type-banner">
            <span>\${isEn ? 'CHAMPION' : 'CAMPIONE'}</span>
            <span class="rarity-badge \${r}">\${isEn ? (RARITY_NAMES_EN[r] || 'LEGENDARY') : RARITY_NAMES[r]}</span>
          </div>
          <div class="mtg-text-box">\${formatCommanderDesc(wonComm)}</div>
          <div class="mtg-set-badge">\${wonComm.set || 'β'}</div>
          <div class="mtg-pt-box">\${wonComm.att}/\${wonComm.hp}</div>
        \`;
        gridEl.appendChild(cEl);
      }

      // Mostra le 5 carte garantite
      packCards.forEach((item, idx) => {
        const card = CARDS_DB[item.id];
        const r = card.rarity || 'common';
        const cardEl = document.createElement('div');
        cardEl.className = \`mtg-card rarity-\${r}\`;
        const delay = (idx + (wonComm ? 1 : 0)) * 0.08;
        cardEl.style.cssText = \`animation: packCardReveal 0.45s cubic-bezier(0.2, 0.9, 0.3, 1.2) forwards; animation-delay: \${delay}s; opacity: 0;\`;
        
        cardEl.onmouseenter = (e) => showHoverCard(card, e);
        cardEl.onmousemove = (e) => updateHoverCardPos(e);
        cardEl.onmouseleave = () => hideHoverCard();

        const displayName = getCardDisplayName(card);
        const displayDesc = getCardDisplayDesc(card);
        const typeLabel = isEn
          ? (card.type === 'unit' ? 'MINIATURE' : (card.type === 'altar' ? 'ALTAR' : (card.type === 'reaction' ? 'REACTION' : 'SPELL')))
          : (card.type === 'unit' ? 'TRUPPA' : (card.type === 'altar' ? 'ALTARE' : (card.type === 'reaction' ? 'REAZIONE' : 'INCANTESIMO')));
        const ptBox = card.type === 'unit'
          ? \`<div class="mtg-pt-box">\${card.att}/\${card.hp}</div>\`
          : (card.type === 'altar' ? \`<div class="mtg-pt-box">\${card.hp} \${isEn ? 'HP' : 'PV'}</div>\` : '');

        cardEl.innerHTML = \`
          <div style="background: rgba(0,0,0,0.6); color: var(--gold-primary); font-size: 0.6rem; font-weight: 800; padding: 2px; text-align: center; border-bottom: 1px solid var(--border-frame);">
            \${item.slotName}
          </div>
          <div class="mtg-card-header">
            <span class="mtg-card-title" title="\${displayName}">\${displayName}</span>
            \${getCardCostPipsHtml(card)}
          </div>
          <div class="mtg-card-art"><div class="mtg-card-art-glyph">\${card.glyph}</div></div>
          <div class="mtg-type-banner">
            <span>\${typeLabel}</span>
            <span class="rarity-badge \${r}">\${isEn ? (RARITY_NAMES_EN[r] || RARITY_NAMES[r]) : RARITY_NAMES[r]}</span>
          </div>
          <div class="mtg-text-box">\${formatCardDesc(displayDesc)}</div>
          <div class="mtg-set-badge">\${card.set || 'α'}</div>
          \${ptBox}
        \`;
        gridEl.appendChild(cardEl);
      });

      resContainer.appendChild(gridEl);
    }

    `;

const isCRLF = html.includes('\r\n');
const lineEnding = isCRLF ? '\r\n' : '\n';
const cleanCode = newBuyExpansion1Pack.replace(/\r?\n/g, lineEnding);

html = html.slice(0, p) + cleanCode + html.slice(pEnd);

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log('Successfully patched buyExpansion1Pack in index.html and crownfall.html!');
