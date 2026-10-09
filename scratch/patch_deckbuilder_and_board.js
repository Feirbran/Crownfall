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

// --- 1. Step Banner & Commander Cards in renderDeckBuilder ---
const oldCommSelectBanner = `      if (deckFilters.mode === 'commander_select') {
        document.getElementById('arena-step-banner').innerHTML = \`
          <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
            <span>👑 Scegli il Comandante per <strong>\${userState.activeDeckName}</strong> (Attuale: <strong>\${COMMANDERS[deck.commanderId].name}</strong>)</span>
            <button class="btn" style="padding: 3px 10px; font-size: 0.72rem;" onclick="exitCommanderSelectionMode()">✖ Chiudi / Torna alle Carte</button>
          </div>
        \`;`;

const newCommSelectBanner = `      if (deckFilters.mode === 'commander_select') {
        const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
        const commObj = COMMANDERS[deck.commanderId];
        const commDispName = getCardDisplayName(commObj) || (commObj ? commObj.name : '');
        document.getElementById('arena-step-banner').innerHTML = \`
          <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
            <span>👑 \${isEn ? 'Choose Commander for' : 'Scegli il Comandante per'} <strong>\${userState.activeDeckName}</strong> (\${isEn ? 'Current:' : 'Attuale:'} <strong>\${commDispName}</strong>)</span>
            <button class="btn" style="padding: 3px 10px; font-size: 0.72rem;" onclick="exitCommanderSelectionMode()">\${isEn ? '✖ Close / Return to Cards' : '✖ Chiudi / Torna alle Carte'}</button>
          </div>
        \`;`;

html = replaceNormalize(html, oldCommSelectBanner, newCommSelectBanner);
console.log('1. Commander select banner updated.');

// --- 2. Commander card rendering inside commander_select mode ---
const oldCommCardRender = `          cardEl.innerHTML = \`
            <div class="mtg-card-header"><span class="mtg-card-title" title="\${comm.name}">\${comm.name}</span><span class="mtg-cost-pip gold">👑</span></div>
            <div class="mtg-card-art"><div class="mtg-card-art-glyph">\${comm.glyph}</div></div>
            <div class="mtg-type-banner">
              <span>CAMPIONE</span>
              <span class="rarity-badge \${r}">\${RARITY_NAMES[r]}</span>
            </div>
            <div class="mtg-text-box">\${formatCommanderDesc(comm)}</div>
            <div class="mtg-set-badge">\${comm.set || 'α'}</div>
            <div class="mtg-pt-box">\${comm.att}/\${comm.hp}</div>
          \`;`;

const newCommCardRender = `          const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
          const commDisplayName = getCardDisplayName(comm);
          cardEl.innerHTML = \`
            <div class="mtg-card-header"><span class="mtg-card-title" title="\${commDisplayName}">\${commDisplayName}</span><span class="mtg-cost-pip gold">👑</span></div>
            <div class="mtg-card-art"><div class="mtg-card-art-glyph">\${comm.glyph}</div></div>
            <div class="mtg-type-banner">
              <span>\${isEn ? 'CHAMPION' : 'CAMPIONE'}</span>
              <span class="rarity-badge \${r}">\${isEn ? (RARITY_NAMES_EN[r] || 'LEGENDARY') : RARITY_NAMES[r]}</span>
            </div>
            <div class="mtg-text-box">\${formatCommanderDesc(comm)}</div>
            <div class="mtg-set-badge">\${comm.set || 'α'}</div>
            <div class="mtg-pt-box">\${comm.att}/\${comm.hp}</div>
          \`;`;

html = replaceNormalize(html, oldCommCardRender, newCommCardRender);
console.log('2. Commander card render in deckbuilder updated.');

// --- 3. Step banner in normal cards mode ---
const oldNormalStepBanner = `      } else {
        const comm = COMMANDERS[deck.commanderId] || COMMANDERS['valeria'];
        const commFaction = comm ? comm.faction : 'Neutral';
        const factionNames = {
          Ferro: 'Bastione di Ferro 🛡️',
          Ceneri: 'Ceneri del Giudizio 💀',
          Marea: 'Marea Abissale 🌊',
          Silenzio: 'Silenzio Eterno ⚖️',
          Forgia: 'Forgia del Magma 🌋'
        };
        const fName = factionNames[commFaction] || commFaction;

        document.getElementById('arena-step-banner').innerHTML = \`
          <div style="display: flex; justify-content: space-between; align-items: center; width: 100%; flex-wrap: wrap; gap: 8px;">
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
              <span>Comandante: <strong>\${comm.name}</strong> (\${comm.glyph} PV: \${comm.hp}, ATT: \${comm.att})</span>
              <span style="background: rgba(212, 175, 55, 0.15); border: 1px solid var(--border-gold); padding: 2px 8px; border-radius: 4px; font-size: 0.72rem; font-weight: 800; color: var(--gold-primary);">
                Fazione: \${fName.toUpperCase()} + NEUTRALE ⚔️
              </span>
            </div>
            <button class="btn" style="padding: 3px 10px; font-size: 0.72rem; color: var(--gold-primary); border-color: var(--border-gold);" onclick="startCommanderSelectionMode()">👑 Cambia Comandante</button>
          </div>
        \`;`;

const newNormalStepBanner = `      } else {
        const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
        const comm = COMMANDERS[deck.commanderId] || COMMANDERS['valeria'];
        const commFaction = comm ? comm.faction : 'Neutral';
        const factionNames = isEn ? {
          Ferro: 'Iron Bastion 🛡️',
          Ceneri: 'Ashes of Judgment 💀',
          Marea: 'Abyssal Tide 🌊',
          Silenzio: 'Eternal Silence ⚖️',
          Forgia: 'Magma Forge 🌋',
          Neutral: 'Neutral ⚔️'
        } : {
          Ferro: 'Bastione di Ferro 🛡️',
          Ceneri: 'Ceneri del Giudizio 💀',
          Marea: 'Marea Abissale 🌊',
          Silenzio: 'Silenzio Eterno ⚖️',
          Forgia: 'Forgia del Magma 🌋',
          Neutral: 'Neutrale ⚔️'
        };
        const fName = factionNames[commFaction] || commFaction;
        const commName = getCardDisplayName(comm);

        document.getElementById('arena-step-banner').innerHTML = \`
          <div style="display: flex; justify-content: space-between; align-items: center; width: 100%; flex-wrap: wrap; gap: 8px;">
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
              <span>\${isEn ? 'Commander:' : 'Comandante:'} <strong>\${commName}</strong> (\${comm.glyph} \${isEn ? 'HP' : 'PV'}: \${comm.hp}, \${isEn ? 'ATK' : 'ATT'}: \${comm.att})</span>
              <span style="background: rgba(212, 175, 55, 0.15); border: 1px solid var(--border-gold); padding: 2px 8px; border-radius: 4px; font-size: 0.72rem; font-weight: 800; color: var(--gold-primary);">
                \${isEn ? 'Faction:' : 'Fazione:'} \${fName.toUpperCase()} + \${isEn ? 'NEUTRAL ⚔️' : 'NEUTRALE ⚔️'}
              </span>
            </div>
            <button class="btn" style="padding: 3px 10px; font-size: 0.72rem; color: var(--gold-primary); border-color: var(--border-gold);" onclick="startCommanderSelectionMode()">\${isEn ? '👑 Change Commander' : '👑 Cambia Comandante'}</button>
          </div>
        \`;`;

html = replaceNormalize(html, oldNormalStepBanner, newNormalStepBanner);
console.log('3. Normal step banner updated.');

// --- 4. Archetype scores in renderTray ---
const oldArchetypeScores = `      const archetypeScores = {
        slancio: { label: 'Slancio', icon: '🏃', count: 0 },
        balzo: { label: 'Balzo a L', icon: '♞', count: 0 },
        difesa: { label: 'Bastione/Armatura', icon: '🛡️', count: 0 },
        gittata: { label: 'Gittata/Allungo', icon: '🏹', count: 0 },
        urto: { label: 'Spinta & Urto', icon: '💥', count: 0 },
        sangue: { label: 'Sangue & Sacrificio', icon: '🩸', count: 0 },
        altari: { label: 'Dominio Altari', icon: '🏛️', count: 0 }
      };`;

const newArchetypeScores = `      const archetypeScores = isEn ? {
        slancio: { label: 'Momentum', icon: '🏃', count: 0 },
        balzo: { label: 'L-Leap', icon: '♞', count: 0 },
        difesa: { label: 'Armor / Bastion', icon: '🛡️', count: 0 },
        gittata: { label: 'Range / Reach', icon: '🏹', count: 0 },
        urto: { label: 'Push & Impact', icon: '💥', count: 0 },
        sangue: { label: 'Blood & Sacrifice', icon: '🩸', count: 0 },
        altari: { label: 'Altar Domain', icon: '🏛️', count: 0 }
      } : {
        slancio: { label: 'Slancio', icon: '🏃', count: 0 },
        balzo: { label: 'Balzo a L', icon: '♞', count: 0 },
        difesa: { label: 'Bastione/Armatura', icon: '🛡️', count: 0 },
        gittata: { label: 'Gittata/Allungo', icon: '🏹', count: 0 },
        urto: { label: 'Spinta & Urto', icon: '💥', count: 0 },
        sangue: { label: 'Sangue & Sacrificio', icon: '🩸', count: 0 },
        altari: { label: 'Dominio Altari', icon: '🏛️', count: 0 }
      };`;

html = replaceNormalize(html, oldArchetypeScores, newArchetypeScores);
console.log('4. Archetype scores updated.');

// --- 5. renderTray average and empty state ---
const oldTrayAvg = `      const elAvg = document.getElementById('tmc-cost-avg');
      if (elAvg) {
        const avg = deck.cards.length > 0 ? (totalCostSum / deck.cards.length).toFixed(1) : '0.0';
        elAvg.textContent = \`Medio: \${avg}💧\`;
      }`;

const newTrayAvg = `      const elAvg = document.getElementById('tmc-cost-avg');
      if (elAvg) {
        const avg = deck.cards.length > 0 ? (totalCostSum / deck.cards.length).toFixed(1) : '0.0';
        elAvg.textContent = isEn ? \`Avg: \${avg}💧\` : \`Medio: \${avg}💧\`;
      }`;

html = replaceNormalize(html, oldTrayAvg, newTrayAvg);
console.log('5. Tray average cost updated.');

// --- 6. renderPieces hover card ---
const oldPiecesHover = `            const commData = (p.type === 'commander') ? (p.owner === 'p1' ? battleState.p1.commander : battleState.p2.commander) : null;
            const descText = p.desc || (commData ? '👑 Leader (' + (commData.archetype || 'Campione') + ')\\nPasso: ' + commData.move + '\\n🩸 Rito d\\'Armi (' + commData.riteCost + '🩸):\\n' + commData.riteDesc : '');
            showHoverCard({
              name: p.name,
              cost: p.type === 'commander' ? '👑' : (p.type === 'altar' ? 0 : 1),
              type: p.type === 'commander' ? 'COMANDANTE' : (p.type === 'altar' ? 'ALTARE' : (p.type === 'wall' ? 'MURO' : p.type.toUpperCase())),
              glyph: p.glyph,
              desc: descText,
              att: p.att,
              hp: p.hp,
              rarity: p.rarity || 'common'
            }, e);`;

const newPiecesHover = `            const commData = (p.type === 'commander') ? (p.owner === 'p1' ? battleState.p1.commander : battleState.p2.commander) : null;
            const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
            const descText = getCardDisplayDesc(p) || (commData ? (isEn
              ? '👑 Leader (' + (commData.archetype || 'Champion') + ')\\nStep: ' + getLobbyMoveLabel(commData.move) + '\\n🩸 Supreme Rite (' + commData.riteCost + '🩸):\\n' + (COMMANDERS_I18N?.en?.[commData.name]?.desc || commData.riteDesc)
              : '👑 Leader (' + (commData.archetype || 'Campione') + ')\\nPasso: ' + commData.move + '\\n🩸 Rito d\\'Armi (' + commData.riteCost + '🩸):\\n' + commData.riteDesc) : '');
            showHoverCard({
              name: getCardDisplayName(p),
              cost: p.type === 'commander' ? '👑' : (p.type === 'altar' ? 0 : 1),
              type: p.type === 'commander' ? (isEn ? 'CHAMPION' : 'COMANDANTE') : (p.type === 'altar' ? (isEn ? 'ALTAR' : 'ALTARE') : (p.type === 'wall' ? (isEn ? 'WALL' : 'MURO') : p.type.toUpperCase())),
              glyph: p.glyph,
              desc: descText,
              att: p.att,
              hp: p.hp,
              rarity: p.rarity || 'common'
            }, e);`;

html = replaceNormalize(html, oldPiecesHover, newPiecesHover);
console.log('6. Pieces hover card updated.');

// --- 7. renderActiveFieldCards translations ---
const oldActiveEmpty = `      if (pieces.length === 0) {
        container.innerHTML = '<div style="font-size:0.72rem; color:#8b93b0; font-style:italic; padding:4px;">Nessuna truppa schierata sulla plancia.</div>';
        return;
      }`;

const newActiveEmpty = `      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      if (pieces.length === 0) {
        container.innerHTML = \`<div style="font-size:0.72rem; color:#8b93b0; font-style:italic; padding:4px;">\${isEn ? 'No units deployed on the board.' : 'Nessuna truppa schierata sulla plancia.'}</div>\`;
        return;
      }`;

html = replaceNormalize(html, oldActiveEmpty, newActiveEmpty);

const oldActiveStatus = `        const isDamaged = (p.maxHp && p.hp < p.maxHp) || false;
        const hpClass = isDamaged ? 'damaged' : '';
        const statusIcon = p.exhausted ? '💤' : '⚡';
        const statusTitle = p.exhausted ? 'Esausta (ha già agito questo turno)' : 'Pronta ad agire';`;

const newActiveStatus = `        const isDamaged = (p.maxHp && p.hp < p.maxHp) || false;
        const hpClass = isDamaged ? 'damaged' : '';
        const statusIcon = p.exhausted ? '💤' : '⚡';
        const statusTitle = p.exhausted
          ? (isEn ? 'Exhausted (already acted this turn)' : 'Esausta (ha già agito questo turno)')
          : (isEn ? 'Ready to act' : 'Pronta ad agire');`;

html = replaceNormalize(html, oldActiveStatus, newActiveStatus);

const oldActiveCardInner = `            <div class="field-card-type-row">
              <span class="field-card-badge \${p.owner}">\${isMine ? 'ALLEATO' : 'NEMICO'}</span>
              <span class="field-card-status" title="\${statusTitle}">\${statusIcon}</span>
            </div>
          </div>
          <div class="field-card-stats-box">
            \${p.type !== 'altar' && p.type !== 'wall' ? '<span class="fc-stat atk" title="Attacco: ' + p.att + '">⚔️' + p.att + '</span>' : ''}
            <span class="fc-stat hp ' + hpClass + '" title="Punti Vita: ' + p.hp + '">❤️' + p.hp + '</span>
          </div>`;

const newActiveCardInner = `            <div class="field-card-type-row">
              <span class="field-card-badge \${p.owner}">\${isMine ? (isEn ? 'ALLY' : 'ALLEATO') : (isEn ? 'ENEMY' : 'NEMICO')}</span>
              <span class="field-card-status" title="\${statusTitle}">\${statusIcon}</span>
            </div>
          </div>
          <div class="field-card-stats-box">
            \${p.type !== 'altar' && p.type !== 'wall' ? '<span class="fc-stat atk" title="' + (isEn ? 'Attack: ' : 'Attacco: ') + p.att + '">⚔️' + p.att + '</span>' : ''}
            <span class="fc-stat hp ' + hpClass + '" title="' + (isEn ? 'Health: ' : 'Punti Vita: ') + p.hp + '">❤️' + p.hp + '</span>
          </div>`;

html = replaceNormalize(html, oldActiveCardInner, newActiveCardInner);
console.log('7. renderActiveFieldCards updated.');

// --- 8. showCombatClashOverlay stats & names ---
const oldClashStats = `      // Attacker data
      const attInitialHp = attPiece.hp;
      const attResultHp = Math.max(0, attPiece.hp - (counterDmg || 0));
      document.getElementById('clash-att-glyph').textContent = attPiece.glyph || (attPiece.type === 'commander' ? '👑' : '⚔️');
      document.getElementById('clash-att-name').textContent = attPiece.name || 'Attaccante';
      if (counterDmg > 0) {
        document.getElementById('clash-att-stats').textContent = \`⚔️ \${attPiece.att} ATT  •  ❤️ \${attInitialHp} ➔ \${attResultHp <= 0 ? '💀 CADUTO' : attResultHp + ' PV'}\`;
      } else {
        document.getElementById('clash-att-stats').textContent = \`⚔️ \${attPiece.att} ATT  •  ❤️ \${attPiece.hp} PV\`;
      }

      // Defender data
      const defInitialHp = defPiece.hp;
      const defResultHp = Math.max(0, defPiece.hp - damage);
      document.getElementById('clash-def-glyph').textContent = defPiece.glyph || (defPiece.type === 'altar' ? '🏛️' : (defPiece.type === 'commander' ? '👑' : '🛡️'));
      document.getElementById('clash-def-name').textContent = defPiece.name || 'Difensore';
      document.getElementById('clash-def-stats').textContent = \`❤️ \${defInitialHp} ➔ \${defResultHp <= 0 ? '💀 CADUTO' : defResultHp + ' PV'}\`;`;

const newClashStats = `      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      // Attacker data
      const attInitialHp = attPiece.hp;
      const attResultHp = Math.max(0, attPiece.hp - (counterDmg || 0));
      document.getElementById('clash-att-glyph').textContent = attPiece.glyph || (attPiece.type === 'commander' ? '👑' : '⚔️');
      document.getElementById('clash-att-name').textContent = getCardDisplayName(attPiece) || (isEn ? 'Attacker' : 'Attaccante');
      if (counterDmg > 0) {
        document.getElementById('clash-att-stats').textContent = \`⚔️ \${attPiece.att} \${isEn ? 'ATK' : 'ATT'}  •  ❤️ \${attInitialHp} ➔ \${attResultHp <= 0 ? (isEn ? '💀 FALLEN' : '💀 CADUTO') : attResultHp + (isEn ? ' HP' : ' PV')}\`;
      } else {
        document.getElementById('clash-att-stats').textContent = \`⚔️ \${attPiece.att} \${isEn ? 'ATK' : 'ATT'}  •  ❤️ \${attPiece.hp} \${isEn ? 'HP' : 'PV'}\`;
      }

      // Defender data
      const defInitialHp = defPiece.hp;
      const defResultHp = Math.max(0, defPiece.hp - damage);
      document.getElementById('clash-def-glyph').textContent = defPiece.glyph || (defPiece.type === 'altar' ? '🏛️' : (defPiece.type === 'commander' ? '👑' : '🛡️'));
      document.getElementById('clash-def-name').textContent = getCardDisplayName(defPiece) || (isEn ? 'Defender' : 'Difensore');
      document.getElementById('clash-def-stats').textContent = \`❤️ \${defInitialHp} ➔ \${defResultHp <= 0 ? (isEn ? '💀 FALLEN' : '💀 CADUTO') : defResultHp + (isEn ? ' HP' : ' PV')}\`;`;

html = replaceNormalize(html, oldClashStats, newClashStats);
console.log('8. showCombatClashOverlay updated.');

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log('All patches saved to index.html and crownfall.html! Parity maintained.');
