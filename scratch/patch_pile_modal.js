const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

function replaceNormalize(source, searchPattern, replacement) {
  if (source.includes(searchPattern)) {
    return source.replace(searchPattern, replacement);
  }
  const isCRLF = source.includes('\r\n');
  const normalizedSource = source.replace(/\r\n/g, '\n');
  const normalizedSearch = searchPattern.replace(/\r\n/g, '\n');
  if (normalizedSource.includes(normalizedSearch)) {
    let replaced = normalizedSource.replace(normalizedSearch, replacement.replace(/\r\n/g, '\n'));
    if (isCRLF) {
      replaced = replaced.replace(/\n/g, '\r\n');
    }
    return replaced;
  }
  throw new Error('Search pattern not found: ' + searchPattern.slice(0, 100));
}

// 1. renderGroupedCards replacement
const oldRenderGrouped = `function renderGroupedCards(cardIds, containerEl, isGraveyard) {
      containerEl.innerHTML = '';
      if (!cardIds || cardIds.length === 0) {
        containerEl.innerHTML = \`
          <div class="bpm-empty-msg">
            \${isGraveyard ? '🪦 Nessuna carta ancora nel Cimitero. La polvere del conflitto deve ancora posarsi.' : '📚 Il Grimorio è completamente vuoto! Non ci sono più carte da pescare.'}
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
        items = items.filter(item => item.card.name.toLowerCase().includes(currentPileSearchQuery));
      }

      if (items.length === 0) {
        containerEl.innerHTML = \`
          <div class="bpm-empty-msg">Nessuna carta corrisponde ai filtri selezionati.</div>
        \`;
        return;
      }

      items.sort((a, b) => (a.card.cost - b.card.cost) || a.card.name.localeCompare(b.card.name));

      items.forEach(item => {
        const c = item.card;
        const r = c.rarity || 'common';
        const typeLabel = c.type === 'unit' ? 'Miniatura' : (c.type === 'altar' ? 'Altare' : (c.type === 'reaction' ? 'Reazione' : 'Magia'));
        const ptStr = c.type === 'unit' ? \`\${c.att !== undefined ? c.att : 1}/\${c.hp !== undefined ? c.hp : 1}\` : (c.type === 'altar' ? \`\${c.hp || 5} PV\` : '');

        const chip = document.createElement('div');
        chip.className = \`bpm-card-chip rarity-\${r}\`;
        chip.style.borderLeft = \`4px solid var(--rarity-\${r})\`;

        chip.onmouseenter = (e) => showHoverCard(c, e);
        chip.onmousemove = (e) => updateHoverCardPos(e);
        chip.onmouseleave = () => hideHoverCard();

        const costDisplay = (c.bloodCost && c.bloodCost > 0)
          ? \`\${c.cost ? c.cost + ' ' : ''}<span style="color:#ff7675;">\${c.bloodCost}🩸</span>\`
          : \`<span style="color:var(--mana-cyan); font-weight:bold;">\${c.cost !== undefined ? c.cost : 0} 💧</span>\`;

        chip.innerHTML = \`
          <div class="bpm-chip-header">
            <span class="bpm-chip-cost">\${costDisplay}</span>
            <span class="bpm-chip-count-badge \${isGraveyard ? 'grave' : ''}">
              \${item.count}x \${isGraveyard ? 'cadute' : 'rimaste'}
            </span>
          </div>
          <div class="bpm-chip-title" title="\${c.name}">
            <span>\${c.glyph || '⚔️'}</span> \${c.name}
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
    }`;

const newRenderGrouped = `function renderGroupedCards(cardIds, containerEl, isGraveyard) {
      containerEl.innerHTML = '';
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      if (!cardIds || cardIds.length === 0) {
        containerEl.innerHTML = \`
          <div class="bpm-empty-msg">
            \${isGraveyard
              ? (isEn ? '🪦 No cards in Graveyard yet. The dust of conflict has yet to settle.' : '🪦 Nessuna carta ancora nel Cimitero. La polvere del conflitto deve ancora posarsi.')
              : (isEn ? '📚 The Spellbook is completely empty! No more cards to draw.' : '📚 Il Grimorio è completamente vuoto! Non ci sono più carte da pescare.')}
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
          const dn = getCardDisplayName(item.card).toLowerCase();
          const rn = item.card.name.toLowerCase();
          return dn.includes(currentPileSearchQuery) || rn.includes(currentPileSearchQuery);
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
        const displayName = getCardDisplayName(c);
        const typeLabel = isEn
          ? (c.type === 'unit' ? 'Miniature' : (c.type === 'altar' ? 'Altar' : (c.type === 'reaction' ? 'Reaction' : 'Spell')))
          : (c.type === 'unit' ? 'Miniatura' : (c.type === 'altar' ? 'Altare' : (c.type === 'reaction' ? 'Reazione' : 'Magia')));
        const ptStr = c.type === 'unit'
          ? \`\${c.att !== undefined ? c.att : 1}/\${c.hp !== undefined ? c.hp : 1}\`
          : (c.type === 'altar' ? \`\${c.hp || 5} \${isEn ? 'HP' : 'PV'}\` : '');

        const chip = document.createElement('div');
        chip.className = \`bpm-card-chip rarity-\${r}\`;
        chip.style.borderLeft = \`4px solid var(--rarity-\${r})\`;

        chip.onmouseenter = (e) => showHoverCard(c, e);
        chip.onmousemove = (e) => updateHoverCardPos(e);
        chip.onmouseleave = () => hideHoverCard();

        const costDisplay = (c.bloodCost && c.bloodCost > 0)
          ? \`\${c.cost ? c.cost + ' ' : ''}<span style="color:#ff7675;">\${c.bloodCost}🩸</span>\`
          : \`<span style="color:var(--mana-cyan); font-weight:bold;">\${c.cost !== undefined ? c.cost : 0} 💧</span>\`;

        const countBadgeText = isEn
          ? \`\${item.count}x \${isGraveyard ? 'fallen' : 'remaining'}\`
          : \`\${item.count}x \${isGraveyard ? 'cadute' : 'rimaste'}\`;

        chip.innerHTML = \`
          <div class="bpm-chip-header">
            <span class="bpm-chip-cost">\${costDisplay}</span>
            <span class="bpm-chip-count-badge \${isGraveyard ? 'grave' : ''}">
              \${countBadgeText}
            </span>
          </div>
          <div class="bpm-chip-title" title="\${displayName}">
            <span>\${c.glyph || '⚔️'}</span> \${displayName}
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
    }`;

html = replaceNormalize(html, oldRenderGrouped, newRenderGrouped);
console.log('1. renderGroupedCards updated.');

// 2. renderPileModal updates
const oldPileTabs = `      if (currentPileModalView === 'my-deck') {
        if (iconEl) iconEl.textContent = '📚';
        if (titleEl) titleEl.textContent = 'ISPETTORE TATTICO: IL TUO GRIMORIO';
        if (subEl) subEl.textContent = \`\${myDeck.length} Carte Rimanenti da Pescare\`;
        if (filterBar) filterBar.style.display = 'flex';

        const inHandCount = (battleState[role].hand || []).length;
        const onBoardCount = battleState.grid.filter(p => p && p.owner === role && p.type !== 'commander').length;
        const inGraveCount = myGrave.length;
        const totalKnown = myDeck.length + inHandCount + onBoardCount + inGraveCount;

        let uCount = 0, aCount = 0, sCount = 0;
        myDeck.forEach(id => {
          const c = CARDS_DB[id];
          if (!c) return;
          if (c.type === 'unit') uCount++;
          else if (c.type === 'altar') aCount++;
          else sCount++;
        });

        if (summaryBar) {
          summaryBar.innerHTML = \`
            <div><strong>Rimanenti nel Mazzo:</strong> <span style="color:var(--gold-primary); font-weight:800;">\${myDeck.length} carte</span> | ⚔️ \${uCount} Miniature • 🏛️ \${aCount} Altari • ✨ \${sCount} Sortilegi</div>
            <div style="font-size:0.74rem; color:#a4b0be;">🖐️ In Mano: <strong>\${inHandCount}</strong> • 🛡️ In Campo: <strong>\${onBoardCount}</strong> • 🪦 Cimitero: <strong>\${inGraveCount}</strong> (Mazzo Totale: \${totalKnown})</div>
          \`;
        }

        renderGroupedCards(myDeck, body, false);

      } else if (currentPileModalView === 'my-grave') {
        if (iconEl) iconEl.textContent = '🪦';
        if (titleEl) titleEl.textContent = 'CIMITERO ALLEATO (CARTE GIOCATE & CADUTI)';
        if (subEl) subEl.textContent = \`\${myGrave.length} Carte Giocate o Distrutte in Battaglia\`;
        if (filterBar) filterBar.style.display = 'flex';

        let deadUnits = 0, spentSpells = 0;
        myGrave.forEach(id => {
          const c = CARDS_DB[id];
          if (c && c.type === 'unit') deadUnits++;
          else if (c && c.type === 'spell') spentSpells++;
        });

        if (summaryBar) {
          summaryBar.innerHTML = \`
            <div><strong>Scarti & Caduti:</strong> <span style="color:#ff7675; font-weight:800;">\${myGrave.length} carte totali</span> | ⚔️ \${deadUnits} Miniature perse • ✨ \${spentSpells} Sortilegi usati</div>
            <div style="font-size:0.74rem; color:#a4b0be;">Queste carte sono state consumate o distrutte e non possono più essere pescate normalmente.</div>
          \`;
        }

        renderGroupedCards(myGrave, body, true);

      } else if (currentPileModalView === 'opp-grave') {
        if (iconEl) iconEl.textContent = '💀';
        if (titleEl) titleEl.textContent = 'CIMITERO NEMICO (CARTE GIOCATE DALL\\'AVVERSARIO)';
        if (subEl) subEl.textContent = \`\${oppGrave.length} Carte Note Utilizzate dall\\'Avversario\`;
        if (filterBar) filterBar.style.display = 'flex';

        let oppDeadUnits = 0, oppSpentSpells = 0;
        oppGrave.forEach(id => {
          const c = CARDS_DB[id];
          if (c && c.type === 'unit') oppDeadUnits++;
          else if (c && c.type === 'spell') oppSpentSpells++;
        });

        if (summaryBar) {
          summaryBar.innerHTML = \`
            <div><strong>Cimitero Avversario:</strong> <span style="color:#ff7675; font-weight:800;">\${oppGrave.length} carte visibili</span> | ⚔️ \${oppDeadUnits} Truppe abbattute • ✨ \${oppSpentSpells} Magie giocate</div>
            <div style="font-size:0.74rem; color:#a4b0be;">Informazioni pubbliche: conosci le carte che l\\'avversario non ha più a disposizione nel mazzo.</div>
          \`;
        }

        renderGroupedCards(oppGrave, body, true);

      } else if (currentPileModalView === 'opp-deck') {
        if (iconEl) iconEl.textContent = '👁️‍🗨️';
        if (titleEl) titleEl.textContent = 'GRIMORIO SEGRETO DELL\\'AVVERSARIO';
        if (subEl) subEl.textContent = \`\${oppDeck.length} Carte Segrete Rimanenti\`;
        if (filterBar) filterBar.style.display = 'none';

        if (summaryBar) {
          summaryBar.innerHTML = \`
            <div style="color: #ffd32a;">🔒 Le carte nel mazzo dell\\'avversario sono coperte dalla nebbia di guerra per regole TCG.</div>
          \`;
        }

        body.innerHTML = \`
          <div class="bpm-empty-msg" style="padding: 48px 20px;">
            <div style="font-size: 3rem; margin-bottom: 10px;">👁️‍🗨️</div>
            <div style="font-size: 1.1rem; color: #fff; font-weight: 800; margin-bottom: 6px;">L'Avversario ha ancora \${oppDeck.length} carte nel proprio Grimorio</div>
            <div style="max-width: 440px; margin: 0 auto; line-height: 1.5; color: #a4b0be;">
              Le carte che l'avversario deve ancora pescare sono segrete. Puoi tuttavia ispezionare liberamente il suo <strong>Cimitero</strong> per scoprire quali carte ha già utilizzato!
            </div>
            <button class="btn btn-gold" style="margin-top: 18px; padding: 6px 16px;" onclick="setPileModalView('opp-grave')">
              💀 Esamina Cimitero Nemico (\${oppGrave.length})
            </button>
          </div>
        \`;
      }`;

const newPileTabs = `      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      // Aggiorna etichette tab
      const tabMyDeck = document.getElementById('bpm-tab-my-deck');
      if (tabMyDeck) tabMyDeck.firstChild.textContent = isEn ? '📚 YOUR DECK ' : '📚 TUO MAZZO ';
      const tabMyGrave = document.getElementById('bpm-tab-my-grave');
      if (tabMyGrave) tabMyGrave.firstChild.textContent = isEn ? '🪦 YOUR GRAVEYARD ' : '🪦 TUO CIMITERO ';
      const tabOppGrave = document.getElementById('bpm-tab-opp-grave');
      if (tabOppGrave) tabOppGrave.firstChild.textContent = isEn ? '💀 OPPONENT GRAVEYARD ' : '💀 CIMITERO NEMICO ';
      const tabOppDeck = document.getElementById('bpm-tab-opp-deck');
      if (tabOppDeck) tabOppDeck.firstChild.textContent = isEn ? '👁️‍🗨️ OPPONENT DECK ' : '👁️‍🗨️ MAZZO NEMICO ';

      // Aggiorna filtri tipo
      const fAll = document.getElementById('bpm-f-all'); if (fAll) fAll.textContent = isEn ? 'All' : 'Tutte';
      const fUnit = document.getElementById('bpm-f-unit'); if (fUnit) fUnit.textContent = isEn ? 'Miniatures' : 'Truppe';
      const fAltar = document.getElementById('bpm-f-altar'); if (fAltar) fAltar.textContent = isEn ? '🏛️ Altars' : '🏛️ Altari';
      const fSpell = document.getElementById('bpm-f-spell'); if (fSpell) fSpell.textContent = isEn ? 'Spells' : 'Sortilegi';
      const pSearch = document.getElementById('bpm-search-filter');
      if (pSearch) pSearch.placeholder = isEn ? '🔍 Search in pile...' : '🔍 Cerca nel mazzo / cimitero...';

      if (currentPileModalView === 'my-deck') {
        if (iconEl) iconEl.textContent = '📚';
        if (titleEl) titleEl.textContent = isEn ? 'TACTICAL INSPECTOR: YOUR SPELLBOOK' : 'ISPETTORE TATTICO: IL TUO GRIMORIO';
        if (subEl) subEl.textContent = isEn ? \`\${myDeck.length} Cards Remaining to Draw\` : \`\${myDeck.length} Carte Rimanenti da Pescare\`;
        if (filterBar) filterBar.style.display = 'flex';

        const inHandCount = (battleState[role].hand || []).length;
        const onBoardCount = battleState.grid.filter(p => p && p.owner === role && p.type !== 'commander').length;
        const inGraveCount = myGrave.length;
        const totalKnown = myDeck.length + inHandCount + onBoardCount + inGraveCount;

        let uCount = 0, aCount = 0, sCount = 0;
        myDeck.forEach(id => {
          const c = CARDS_DB[id];
          if (!c) return;
          if (c.type === 'unit') uCount++;
          else if (c.type === 'altar') aCount++;
          else sCount++;
        });

        if (summaryBar) {
          summaryBar.innerHTML = isEn
            ? \`<div><strong>Remaining in Deck:</strong> <span style="color:var(--gold-primary); font-weight:800;">\${myDeck.length} cards</span> | ⚔️ \${uCount} Miniatures • 🏛️ \${aCount} Altars • ✨ \${sCount} Spells</div>
               <div style="font-size:0.74rem; color:#a4b0be;">🖐️ In Hand: <strong>\${inHandCount}</strong> • 🛡️ On Board: <strong>\${onBoardCount}</strong> • 🪦 Graveyard: <strong>\${inGraveCount}</strong> (Total Deck: \${totalKnown})</div>\`
            : \`<div><strong>Rimanenti nel Mazzo:</strong> <span style="color:var(--gold-primary); font-weight:800;">\${myDeck.length} carte</span> | ⚔️ \${uCount} Miniature • 🏛️ \${aCount} Altari • ✨ \${sCount} Sortilegi</div>
               <div style="font-size:0.74rem; color:#a4b0be;">🖐️ In Mano: <strong>\${inHandCount}</strong> • 🛡️ In Campo: <strong>\${onBoardCount}</strong> • 🪦 Cimitero: <strong>\${inGraveCount}</strong> (Mazzo Totale: \${totalKnown})</div>\`;
        }

        renderGroupedCards(myDeck, body, false);

      } else if (currentPileModalView === 'my-grave') {
        if (iconEl) iconEl.textContent = '🪦';
        if (titleEl) titleEl.textContent = isEn ? 'FRIENDLY GRAVEYARD (PLAYED CARDS & FALLEN)' : 'CIMITERO ALLEATO (CARTE GIOCATE & CADUTI)';
        if (subEl) subEl.textContent = isEn ? \`\${myGrave.length} Cards Played or Fallen in Battle\` : \`\${myGrave.length} Carte Giocate o Distrutte in Battaglia\`;
        if (filterBar) filterBar.style.display = 'flex';

        let deadUnits = 0, spentSpells = 0;
        myGrave.forEach(id => {
          const c = CARDS_DB[id];
          if (c && c.type === 'unit') deadUnits++;
          else if (c && c.type === 'spell') spentSpells++;
        });

        if (summaryBar) {
          summaryBar.innerHTML = isEn
            ? \`<div><strong>Discards & Casualties:</strong> <span style="color:#ff7675; font-weight:800;">\${myGrave.length} total cards</span> | ⚔️ \${deadUnits} Miniatures lost • ✨ \${spentSpells} Spells used</div>
               <div style="font-size:0.74rem; color:#a4b0be;">These cards have been spent or destroyed and cannot be drawn normally.</div>\`
            : \`<div><strong>Scarti & Caduti:</strong> <span style="color:#ff7675; font-weight:800;">\${myGrave.length} carte totali</span> | ⚔️ \${deadUnits} Miniature perse • ✨ \${spentSpells} Sortilegi usati</div>
               <div style="font-size:0.74rem; color:#a4b0be;">Queste carte sono state consumate o distrutte e non possono più essere pescate normalmente.</div>\`;
        }

        renderGroupedCards(myGrave, body, true);

      } else if (currentPileModalView === 'opp-grave') {
        if (iconEl) iconEl.textContent = '💀';
        if (titleEl) titleEl.textContent = isEn ? "ENEMY GRAVEYARD (OPPONENT'S PLAYED CARDS)" : "CIMITERO NEMICO (CARTE GIOCATE DALL'AVVERSARIO)";
        if (subEl) subEl.textContent = isEn ? \`\${oppGrave.length} Revealed Cards Used by the Opponent\` : \`\${oppGrave.length} Carte Note Utilizzate dall'Avversario\`;
        if (filterBar) filterBar.style.display = 'flex';

        let oppDeadUnits = 0, oppSpentSpells = 0;
        oppGrave.forEach(id => {
          const c = CARDS_DB[id];
          if (c && c.type === 'unit') oppDeadUnits++;
          else if (c && c.type === 'spell') oppSpentSpells++;
        });

        if (summaryBar) {
          summaryBar.innerHTML = isEn
            ? \`<div><strong>Enemy Discards:</strong> <span style="color:#ff7675; font-weight:800;">\${oppGrave.length} revealed cards</span> | ⚔️ \${oppDeadUnits} Fallen Units • ✨ \${oppSpentSpells} Spells Cast</div>
               <div style="font-size:0.74rem; color:#a4b0be;">Public intelligence: track which cards the opponent no longer has available in their spellbook.</div>\`
            : \`<div><strong>Cimitero Avversario:</strong> <span style="color:#ff7675; font-weight:800;">\${oppGrave.length} carte visibili</span> | ⚔️ \${oppDeadUnits} Truppe abbattute • ✨ \${oppSpentSpells} Magie giocate</div>
               <div style="font-size:0.74rem; color:#a4b0be;">Informazioni pubbliche: conosci le carte che l'avversario non ha più a disposizione nel mazzo.</div>\`;
        }

        renderGroupedCards(oppGrave, body, true);

      } else if (currentPileModalView === 'opp-deck') {
        if (iconEl) iconEl.textContent = '👁️‍🗨️';
        if (titleEl) titleEl.textContent = isEn ? "OPPONENT'S SECRET SPELLBOOK" : "GRIMORIO SEGRETO DELL'AVVERSARIO";
        if (subEl) subEl.textContent = isEn ? \`\${oppDeck.length} Undrawn Cards Remaining\` : \`\${oppDeck.length} Carte Segrete Rimanenti\`;
        if (filterBar) filterBar.style.display = 'none';

        if (summaryBar) {
          summaryBar.innerHTML = isEn
            ? '<div style="color: #ffd32a;">🔒 Cards in the opponent spellbook are concealed by the fog of war under TCG rules.</div>'
            : '<div style="color: #ffd32a;">🔒 Le carte nel mazzo dell\\'avversario sono coperte dalla nebbia di guerra per regole TCG.</div>';
        }

        body.innerHTML = isEn
          ? \`<div class="bpm-empty-msg" style="padding: 48px 20px;">
               <div style="font-size: 3rem; margin-bottom: 10px;">👁️‍🗨️</div>
               <div style="font-size: 1.1rem; color: #fff; font-weight: 800; margin-bottom: 6px;">The Opponent still has \${oppDeck.length} cards in their Spellbook</div>
               <div style="max-width: 440px; margin: 0 auto; line-height: 1.5; color: #a4b0be;">
                 Undrawn cards are secret. However, you may freely inspect their <strong>Graveyard</strong> to see what cards they have already used!
               </div>
               <button class="btn btn-gold" style="margin-top: 18px; padding: 6px 16px;" onclick="setPileModalView('opp-grave')">
                 💀 Inspect Enemy Graveyard (\${oppGrave.length})
               </button>
             </div>\`
          : \`<div class="bpm-empty-msg" style="padding: 48px 20px;">
               <div style="font-size: 3rem; margin-bottom: 10px;">👁️‍🗨️</div>
               <div style="font-size: 1.1rem; color: #fff; font-weight: 800; margin-bottom: 6px;">L'Avversario ha ancora \${oppDeck.length} carte nel proprio Grimorio</div>
               <div style="max-width: 440px; margin: 0 auto; line-height: 1.5; color: #a4b0be;">
                 Le carte che l'avversario deve ancora pescare sono segrete. Puoi tuttavia ispezionare liberamente il suo <strong>Cimitero</strong> per scoprire quali carte ha già utilizzato!
               </div>
               <button class="btn btn-gold" style="margin-top: 18px; padding: 6px 16px;" onclick="setPileModalView('opp-grave')">
                 💀 Esamina Cimitero Nemico (\${oppGrave.length})
               </button>
             </div>\`;
      }`;

html = replaceNormalize(html, oldPileTabs, newPileTabs);
console.log('2. renderPileModal updated.');

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log('Saved to index.html and crownfall.html successfully!');
