const fs = require('fs');

let raw = fs.readFileSync('index.html', 'utf8');
let content = raw.replace(/\r\n/g, '\n');

// 1. Aggiunta CSS
const cssNeedle = `.ttc-pill.spell strong { color: #d8b4fe; }`;
if (!content.includes(cssNeedle)) {
  console.error("ERRORE: cssNeedle non trovato!");
  process.exit(1);
}

const newCss = `.ttc-pill.spell strong { color: #d8b4fe; }

    /* BARRA DI RIPARTIZIONE VISIVA DEL MAZZO */
    .deck-ratio-bar-wrap {
      display: flex;
      flex-direction: column;
      gap: 3px;
      margin-top: 1px;
    }
    .deck-ratio-bar {
      height: 7px;
      background: rgba(8, 10, 18, 0.9);
      border-radius: 4px;
      overflow: hidden;
      display: flex;
      border: 1px solid rgba(255, 255, 255, 0.08);
      box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.8);
    }
    .drb-segment {
      height: 100%;
      transition: width 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .drb-segment.drb-units {
      background: linear-gradient(90deg, #e74c3c, #f39c12);
    }
    .drb-segment.drb-altars {
      background: linear-gradient(90deg, #00cec9, #0984e3);
    }
    .drb-segment.drb-spells {
      background: linear-gradient(90deg, #9b59b6, #6c5ce7);
    }
    .drb-labels {
      display: flex;
      justify-content: space-between;
      font-size: 0.58rem;
      color: #8b93b0;
      font-weight: 700;
      padding: 0 2px;
    }
    .drb-labels span {
      display: inline-flex;
      align-items: center;
      gap: 2px;
    }

    /* CATEGORIE TRIPARTITE NEL MAZZO */
    .tray-cat-section {
      display: flex;
      flex-direction: column;
      gap: 3px;
      margin-bottom: 6px;
    }
    .tray-cat-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 3px 8px;
      border-radius: 4px;
      background: linear-gradient(90deg, rgba(20, 24, 38, 0.95), rgba(12, 14, 22, 0.75));
      border-left: 3px solid var(--gold-primary);
      font-size: 0.68rem;
      font-weight: 800;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      box-shadow: 0 2px 5px rgba(0,0,0,0.4);
    }
    .tray-cat-header.cat-units {
      border-left-color: #e74c3c;
      color: #ff7675;
    }
    .tray-cat-header.cat-altars {
      border-left-color: #00cec9;
      color: #81ecec;
    }
    .tray-cat-header.cat-spells {
      border-left-color: #a29bfe;
      color: #d8b4fe;
    }
    .tray-cat-count {
      font-size: 0.64rem;
      font-weight: 800;
      padding: 1px 6px;
      border-radius: 8px;
      background: rgba(0, 0, 0, 0.4);
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: #fff;
    }
    .tray-cat-empty {
      font-size: 0.62rem;
      color: #636e72;
      font-style: italic;
      padding: 4px 8px;
      text-align: center;
      background: rgba(0,0,0,0.15);
      border-radius: 4px;
      border: 1px dashed rgba(255,255,255,0.05);
    }`;

content = content.replace(cssNeedle, newCss);

// 2. Aggiunta HTML per la ratio bar
const htmlNeedle = `<div class="tray-type-counters">
              <span class="ttc-pill altar" title="Altari e Strutture nel Mazzo"><span class="ttc-icon">🏛️</span> <strong id="ttc-altari-count">0</strong> Altari</span>
              <span class="ttc-pill unit" title="Creature e Miniature nel Mazzo"><span class="ttc-icon">⚔️</span> <strong id="ttc-creature-count">0</strong> Creature</span>
              <span class="ttc-pill spell" title="Sortilegi e Reazioni nel Mazzo"><span class="ttc-icon">✨</span> <strong id="ttc-sortilegi-count">0</strong> Magie</span>
            </div>`;

if (!content.includes(htmlNeedle)) {
  console.error("ERRORE: htmlNeedle non trovato!");
  process.exit(1);
}

const newHtml = `<div class="tray-type-counters">
              <span class="ttc-pill altar" title="Altari e Strutture nel Mazzo"><span class="ttc-icon">🏛️</span> <strong id="ttc-altari-count">0</strong> Altari</span>
              <span class="ttc-pill unit" title="Creature e Miniature nel Mazzo"><span class="ttc-icon">⚔️</span> <strong id="ttc-creature-count">0</strong> Creature</span>
              <span class="ttc-pill spell" title="Sortilegi e Reazioni nel Mazzo"><span class="ttc-icon">✨</span> <strong id="ttc-sortilegi-count">0</strong> Magie</span>
            </div>

            <!-- Barra di Ripartizione Visiva del Mazzo -->
            <div class="deck-ratio-bar-wrap" title="Ripartizione Mazzo: Rosso Miniature / Ciano Altari / Viola Magie">
              <div class="deck-ratio-bar" id="deck-ratio-bar">
                <div class="drb-segment drb-units" id="drb-units" style="width: 0%;"></div>
                <div class="drb-segment drb-altars" id="drb-altars" style="width: 0%;"></div>
                <div class="drb-segment drb-spells" id="drb-spells" style="width: 0%;"></div>
              </div>
              <div class="drb-labels" id="drb-labels">
                <span id="drb-units-pct">⚔️ 0%</span>
                <span id="drb-altars-pct">⛩️ 0%</span>
                <span id="drb-spells-pct">✨ 0%</span>
              </div>
            </div>`;

content = content.replace(htmlNeedle, newHtml);

// 3. Modifica JS in renderTray()
const jsStartNeedle = `      // 2. Popolamento lista carte con ANTEPRIMA HOVER IN SOVRAIMPRESSIONE
      const stack = document.getElementById('tray-cards-stack');
      stack.innerHTML = '';
      const grouped = {};
      deck.cards.forEach(id => grouped[id] = (grouped[id] || 0) + 1);

      Object.keys(grouped).forEach(id => {
        const card = CARDS_DB[id] || { name: id, faction: 'Neutral' };
        const isCardIllegal = card.faction !== commFaction && card.faction !== 'Neutral';
        const row = document.createElement('div');
        row.className = 'arena-tray-row';
        if (isCardIllegal) {
          row.style.background = 'rgba(199, 0, 57, 0.2)';
          row.style.border = '1px solid #ff7675';
        }

        // ANTEPRIMA IN SOVRAIMPRESSIONE AL PASSAGGIO DEL MOUSE
        row.onmouseenter = (e) => showHoverCard(card, e);
        row.onmousemove = (e) => updateHoverCardPos(e);
        row.onmouseleave = () => hideHoverCard();

        const costDisplay = (card.bloodCost && card.bloodCost > 0)
          ? \`\${card.cost ? card.cost + ' ' : ''}<span style="color:#ff7675; font-size:0.65rem;">\${card.bloodCost}🩸</span>\`
          : \`<span style="color:var(--mana-cyan); font-weight:800; font-size:0.7rem;">\${card.cost !== undefined ? card.cost : 0}💧</span>\`;

        row.innerHTML = \`
          <div class="tray-row-left">
            <span style="min-width: 24px;">\${costDisplay}</span>
            <span class="tray-qty-pill">\${grouped[id]}x</span>
            <span class="tray-card-name" title="\${getCardDisplayName(card)}">\${getCardDisplayName(card)}</span>
            \${isCardIllegal ? \`<span style="color:#ff7675; font-size:0.6rem; font-weight:800; margin-left:4px;">[NON CONFORME]</span>\` : ''}
          </div>
          <button class="btn-tray-minus" onclick="event.stopPropagation(); removeCard('\${id}')" title="Rimuovi 1 copia">−</button>
        \`;
        stack.appendChild(row);
      });`;

if (!content.includes(jsStartNeedle)) {
  console.error("ERRORE: jsStartNeedle non trovato!");
  process.exit(1);
}

const newJs = `      // Aggiorna Barra di Ripartizione Visiva del Mazzo
      const totalCards = deck.cards.length;
      const unitPct = totalCards > 0 ? Math.round((unitCount / totalCards) * 100) : 0;
      const altarPct = totalCards > 0 ? Math.round((altarCount / totalCards) * 100) : 0;
      const spellPct = totalCards > 0 ? Math.max(0, 100 - unitPct - altarPct) : 0;

      const elDrbUnits = document.getElementById('drb-units');
      const elDrbAltars = document.getElementById('drb-altars');
      const elDrbSpells = document.getElementById('drb-spells');
      if (elDrbUnits) elDrbUnits.style.width = \`\${unitPct}%\`;
      if (elDrbAltars) elDrbAltars.style.width = \`\${altarPct}%\`;
      if (elDrbSpells) elDrbSpells.style.width = \`\${spellPct}%\`;

      const elDrbUnitsPct = document.getElementById('drb-units-pct');
      const elDrbAltarsPct = document.getElementById('drb-altars-pct');
      const elDrbSpellsPct = document.getElementById('drb-spells-pct');
      if (elDrbUnitsPct) elDrbUnitsPct.textContent = \`⚔️ \${unitPct}% \${isEn ? 'Troops' : 'Truppe'}\`;
      if (elDrbAltarsPct) elDrbAltarsPct.textContent = \`⛩️ \${altarPct}% \${isEn ? 'Altars' : 'Altari'}\`;
      if (elDrbSpellsPct) elDrbSpellsPct.textContent = \`✨ \${spellPct}% \${isEn ? 'Spells' : 'Magie'}\`;

      // 2. Popolamento lista carte TRIPARTITA: Miniature, Altari, Magie
      const stack = document.getElementById('tray-cards-stack');
      stack.innerHTML = '';
      const grouped = {};
      deck.cards.forEach(id => grouped[id] = (grouped[id] || 0) + 1);

      const categories = [
        {
          key: 'units',
          title: isEn ? 'Miniatures & Troops' : 'Miniature & Truppe',
          icon: '⚔️',
          cssClass: 'cat-units',
          match: (c) => c.type === 'unit',
          items: []
        },
        {
          key: 'altars',
          title: isEn ? 'Ancestral Altars' : 'Altari Ancestrali',
          icon: '⛩️',
          cssClass: 'cat-altars',
          match: (c) => c.type === 'altar',
          items: []
        },
        {
          key: 'spells',
          title: isEn ? 'Spells & Hexes' : 'Sortilegi & Magie',
          icon: '✨',
          cssClass: 'cat-spells',
          match: (c) => c.type === 'spell' || c.type === 'reaction' || (c.type !== 'unit' && c.type !== 'altar'),
          items: []
        }
      ];

      Object.keys(grouped).forEach(id => {
        const card = CARDS_DB[id] || { name: id, faction: 'Neutral', type: 'unit' };
        let targetCat = categories.find(cat => cat.match(card)) || categories[2];
        targetCat.items.push({ id, card, count: grouped[id] });
      });

      // Ordinamento per ciascuna categoria: costo mana crescente, poi alfabetico
      categories.forEach(cat => {
        cat.items.sort((a, b) => {
          const costA = a.card.cost !== undefined ? a.card.cost : 0;
          const costB = b.card.cost !== undefined ? b.card.cost : 0;
          if (costA !== costB) return costA - costB;
          return (a.card.name || a.id).localeCompare(b.card.name || b.id);
        });

        const totalInCat = cat.items.reduce((sum, item) => sum + item.count, 0);

        const secEl = document.createElement('div');
        secEl.className = 'tray-cat-section';

        const headEl = document.createElement('div');
        headEl.className = \`tray-cat-header \${cat.cssClass}\`;
        headEl.innerHTML = \`
          <span>\${cat.icon} \${cat.title}</span>
          <span class="tray-cat-count">\${totalInCat}</span>
        \`;
        secEl.appendChild(headEl);

        if (cat.items.length === 0) {
          const emptyEl = document.createElement('div');
          emptyEl.className = 'tray-cat-empty';
          emptyEl.textContent = isEn ? \`No \${cat.title.toLowerCase()} in deck\` : 'Nessuna carta presente';
          secEl.appendChild(emptyEl);
        } else {
          cat.items.forEach(({ id, card, count }) => {
            const isCardIllegal = card.faction !== commFaction && card.faction !== 'Neutral';
            const row = document.createElement('div');
            row.className = 'arena-tray-row';
            if (isCardIllegal) {
              row.style.background = 'rgba(199, 0, 57, 0.2)';
              row.style.border = '1px solid #ff7675';
            }

            // ANTEPRIMA IN SOVRAIMPRESSIONE AL PASSAGGIO DEL MOUSE
            row.onmouseenter = (e) => showHoverCard(card, e);
            row.onmousemove = (e) => updateHoverCardPos(e);
            row.onmouseleave = () => hideHoverCard();

            const costDisplay = (card.bloodCost && card.bloodCost > 0)
              ? \`\${card.cost ? card.cost + ' ' : ''}<span style="color:#ff7675; font-size:0.65rem;">\${card.bloodCost}🩸</span>\`
              : \`<span style="color:var(--mana-cyan); font-weight:800; font-size:0.7rem;">\${card.cost !== undefined ? card.cost : 0}💧</span>\`;

            row.innerHTML = \`
              <div class="tray-row-left">
                <span style="min-width: 24px;">\${costDisplay}</span>
                <span class="tray-qty-pill">\${count}x</span>
                <span class="tray-card-name" title="\${getCardDisplayName(card)}">\${getCardDisplayName(card)}</span>
                \${isCardIllegal ? \`<span style="color:#ff7675; font-size:0.6rem; font-weight:800; margin-left:4px;">[NON CONFORME]</span>\` : ''}
              </div>
              <button class="btn-tray-minus" onclick="event.stopPropagation(); removeCard('\${id}')" title="Rimuovi 1 copia">−</button>
            \`;
            secEl.appendChild(row);
          });
        }

        stack.appendChild(secEl);
      });`;

content = content.replace(jsStartNeedle, newJs);

// Converti tutti i fine riga in CRLF
content = content.replace(/\n/g, '\r\n');

fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');

console.log("SUCCESS: Deckbuilder tripartite patch applied to index.html and crownfall.html!");
