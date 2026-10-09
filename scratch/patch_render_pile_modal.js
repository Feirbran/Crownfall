const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const p = html.indexOf('const filterBar = document.querySelector(\'.bpm-filter-bar\');');
const pEnd = html.indexOf('function renderGroupedCards(');

if (p === -1 || pEnd === -1) {
  console.error('Boundaries not found!');
  process.exit(1);
}

const newBody = `const filterBar = document.querySelector('.bpm-filter-bar');
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');

      // Update tabs and filters in modal
      const tabMyDeck = document.getElementById('bpm-tab-my-deck');
      if (tabMyDeck && tabMyDeck.firstChild) tabMyDeck.firstChild.textContent = isEn ? '📚 YOUR DECK ' : '📚 TUO MAZZO ';
      const tabMyGrave = document.getElementById('bpm-tab-my-grave');
      if (tabMyGrave && tabMyGrave.firstChild) tabMyGrave.firstChild.textContent = isEn ? '🪦 YOUR GRAVEYARD ' : '🪦 TUO CIMITERO ';
      const tabOppGrave = document.getElementById('bpm-tab-opp-grave');
      if (tabOppGrave && tabOppGrave.firstChild) tabOppGrave.firstChild.textContent = isEn ? '💀 OPPONENT GRAVEYARD ' : '💀 CIMITERO NEMICO ';
      const tabOppDeck = document.getElementById('bpm-tab-opp-deck');
      if (tabOppDeck && tabOppDeck.firstChild) tabOppDeck.firstChild.textContent = isEn ? '👁️‍🗨️ OPPONENT DECK ' : '👁️‍🗨️ MAZZO NEMICO ';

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
               <div style="font-size:0.74rem; color:#a4b0be;">These cards have been spent or destroyed and cannot be drawn normally in this duel.</div>\`
            : \`<div><strong>Scarti & Caduti:</strong> <span style="color:#ff7675; font-weight:800;">\${myGrave.length} carte totali</span> | ⚔️ \${deadUnits} Miniature perse • ✨ \${spentSpells} Sortilegi usati</div>
               <div style="font-size:0.74rem; color:#a4b0be;">Queste carte sono state consumate e non possono più essere pescate in questo scontro.</div>\`;
        }

        renderGroupedCards(myGrave, body, true);

      } else if (currentPileModalView === 'opp-grave') {
        if (iconEl) iconEl.textContent = '💀';
        if (titleEl) titleEl.textContent = isEn ? "ENEMY GRAVEYARD (FALLEN & SPENT SPELLS)" : "CIMITERO AVVERSARIO (CADUTI & SORTILEGI NEMICI)";
        if (subEl) subEl.textContent = isEn ? \`\${oppGrave.length} Enemy Cards Played or Destroyed\` : \`\${oppGrave.length} Carte Nemiche Giocate o Distrutte\`;
        if (filterBar) filterBar.style.display = 'flex';

        if (summaryBar) {
          summaryBar.innerHTML = isEn
            ? \`<div><strong>Enemy Resources Spent:</strong> <span style="color:#ff7675; font-weight:800;">\${oppGrave.length} cards fallen/played</span></div>
               <div style="font-size:0.74rem; color:#a4b0be;">Inspect enemy spells and fallen units to anticipate their next moves!</div>\`
            : \`<div><strong>Risorse Spese dall'Avversario:</strong> <span style="color:#ff7675; font-weight:800;">\${oppGrave.length} carte cadute/giocate</span></div>
               <div style="font-size:0.74rem; color:#a4b0be;">Consulta i sortilegi e le truppe già spesi dal nemico per anticipare le sue prossime mosse!</div>\`;
        }

        renderGroupedCards(oppGrave, body, true);

      } else if (currentPileModalView === 'opp-deck') {
        if (iconEl) iconEl.textContent = '👁️';
        if (titleEl) titleEl.textContent = isEn ? "OPPONENT'S SPELLBOOK" : "GRIMORIO DELL'AVVERSARIO";
        if (subEl) subEl.textContent = isEn ? \`\${oppDeck.length} Cards Remaining in Enemy Deck\` : \`\${oppDeck.length} Carte Rimanenti nel Mazzo Nemico\`;
        if (filterBar) filterBar.style.display = 'none';

        if (summaryBar) {
          summaryBar.innerHTML = isEn
            ? '<div style="color: #ffd32a;">🔒 Under Veridian rules, the undrawn opponent deck is protected by fog of war.</div>'
            : '<div style="color: #ffd32a;">🔒 Nei regolamenti di Veridia, la composizione del mazzo nemico non ancora pescato è protetta dalla nebbia di guerra.</div>';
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
      }
    }

    `;

const isCRLF = html.includes('\r\n');
const lineEnding = isCRLF ? '\r\n' : '\n';
const cleanBody = newBody.replace(/\r?\n/g, lineEnding);

html = html.slice(0, p) + cleanBody + html.slice(pEnd);

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log('Successfully patched renderPileModal in index.html and crownfall.html!');
