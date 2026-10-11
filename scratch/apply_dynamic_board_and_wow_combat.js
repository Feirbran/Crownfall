const fs = require('fs');

let raw = fs.readFileSync('index.html', 'utf8');
let content = raw.replace(/\r\n/g, '\n');

// 1. AGGIUNTA CSS PER EFFETTI COMBATTIMENTO E TERRENI
const cssTarget = `    @keyframes boardShakeHeavy {
      0%, 100% { transform: translate(0, 0); }
      20% { transform: translate(-6px, 4px) rotate(-0.5deg); }
      40% { transform: translate(6px, -4px) rotate(0.5deg); }
      60% { transform: translate(-3px, 3px); }
      80% { transform: translate(3px, -1px); }
    }`;

if (!content.includes(cssTarget)) {
  console.error("ERRORE: cssTarget non trovato!");
  process.exit(1);
}

const newCombatAndTerrainCss = `    @keyframes boardShakeHeavy {
      0%, 100% { transform: translate(0, 0); }
      20% { transform: translate(-6px, 4px) rotate(-0.5deg); }
      40% { transform: translate(6px, -4px) rotate(0.5deg); }
      60% { transform: translate(-3px, 3px); }
      80% { transform: translate(3px, -1px); }
    }

    /* TIPI SPECIALI FLOATING COMBAT TEXT */
    .floating-combat-text.cemetery {
      color: #2ecc71;
      font-size: 1.35rem;
      text-shadow: 0 0 16px rgba(46, 204, 113, 0.95), 0 0 25px #a8ff78;
    }
    .floating-combat-text.death {
      color: #9b59b6;
      font-size: 1.25rem;
      text-shadow: 0 0 15px rgba(155, 89, 182, 0.95);
    }

    /* SLASH BLADE VISUAL FX */
    .combat-slash-fx {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 998;
      overflow: hidden;
    }
    .combat-slash-fx::before {
      content: '';
      position: absolute;
      top: 50%;
      left: -20%;
      width: 140%;
      height: 4px;
      background: linear-gradient(90deg, transparent 0%, #fff 40%, #ffd32a 60%, transparent 100%);
      box-shadow: 0 0 14px #ff4757, 0 0 22px #ffd32a;
      transform: translateY(-50%) rotate(-45deg) scaleX(0);
      animation: slashSliceAnim 0.38s cubic-bezier(0.1, 0.9, 0.2, 1) forwards;
    }
    .combat-slash-fx.flank-slash::before {
      height: 6px;
      background: linear-gradient(90deg, transparent 0%, #fff 30%, #ff4757 70%, transparent 100%);
      box-shadow: 0 0 20px #ff4757, 0 0 35px #ff3838;
      animation: slashSliceAnim 0.42s cubic-bezier(0.1, 0.9, 0.2, 1) forwards;
    }
    @keyframes slashSliceAnim {
      0% {
        transform: translateY(-50%) rotate(-45deg) scaleX(0);
        opacity: 0;
      }
      30% {
        transform: translateY(-50%) rotate(-45deg) scaleX(1.1);
        opacity: 1;
      }
      80% {
        transform: translateY(-50%) rotate(-45deg) scaleX(1.3);
        opacity: 0.9;
      }
      100% {
        transform: translateY(-50%) rotate(-45deg) scaleX(1.5);
        opacity: 0;
      }
    }

    /* FLANKING PINCER GLOW */
    .flank-pincer-pulse {
      animation: flankPulseAnim 0.75s ease-out forwards;
    }
    @keyframes flankPulseAnim {
      0% {
        box-shadow: 0 0 0 rgba(255, 71, 87, 0);
        filter: brightness(1);
      }
      40% {
        box-shadow: 0 0 25px #ff4757, inset 0 0 15px #ff4757;
        filter: brightness(1.4);
      }
      100% {
        box-shadow: 0 0 0 rgba(255, 71, 87, 0);
        filter: brightness(1);
      }
    }

    /* SUPREME RITE BURST */
    .rite-aura-burst {
      animation: riteAuraBurstAnim 1.2s cubic-bezier(0.1, 0.8, 0.3, 1) forwards;
    }
    @keyframes riteAuraBurstAnim {
      0% {
        box-shadow: 0 0 0 rgba(212, 175, 55, 0);
        transform: scale(1);
      }
      30% {
        box-shadow: 0 0 35px #ffd32a, 0 0 60px rgba(212, 175, 55, 0.9), inset 0 0 25px #ffd32a;
        transform: scale(1.15);
      }
      70% {
        box-shadow: 0 0 20px rgba(212, 175, 55, 0.7);
        transform: scale(1.05);
      }
      100% {
        box-shadow: 0 0 0 rgba(212, 175, 55, 0);
        transform: scale(1);
      }
    }

    /* === TERRENI DINAMICI SULLA PLANCIA (DYNAMIC TERRAINS) === */
    .terrain-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      border-radius: 4px;
    }

    /* 🪦 CIMITERO & TUMULO DI MORBIDA */
    .terrain-overlay.terrain-cemetery {
      background: radial-gradient(circle at 50% 50%, rgba(46, 204, 113, 0.22) 0%, rgba(20, 30, 25, 0.6) 75%, transparent 100%);
      box-shadow: inset 0 0 16px rgba(46, 204, 113, 0.5);
      border: 1px dashed rgba(46, 204, 113, 0.6);
    }
    .terrain-overlay.terrain-cemetery .terrain-icon {
      font-size: 1.55rem;
      filter: drop-shadow(0 0 8px #2ecc71) drop-shadow(0 0 16px #27ae60);
      opacity: 0.9;
      animation: cemeteryMistPulse 2.8s ease-in-out infinite alternate;
    }
    .terrain-overlay.terrain-cemetery::after {
      content: '';
      position: absolute;
      bottom: -10%;
      left: -10%;
      width: 120%;
      height: 50%;
      background: radial-gradient(ellipse at bottom, rgba(46, 204, 113, 0.35) 0%, transparent 70%);
      animation: spectralMistFlow 3.5s ease-in-out infinite alternate;
      pointer-events: none;
    }
    @keyframes cemeteryMistPulse {
      0% { transform: scale(0.92) translateY(1px); filter: drop-shadow(0 0 6px #2ecc71); }
      100% { transform: scale(1.08) translateY(-2px); filter: drop-shadow(0 0 16px #a8ff78); }
    }
    @keyframes spectralMistFlow {
      0% { opacity: 0.3; transform: translateX(-5%); }
      100% { opacity: 0.8; transform: translateX(5%); }
    }

    /* 🕳️ VORAGINE & SPACCATURA TERRESTRE */
    .terrain-overlay.terrain-chasm {
      background: radial-gradient(circle at 50% 50%, #030408 30%, rgba(10, 10, 15, 0.95) 70%, transparent 100%);
      box-shadow: inset 0 0 25px #000, 0 0 10px rgba(0, 0, 0, 0.9);
      border: 1px solid rgba(80, 50, 40, 0.6);
    }
    .terrain-overlay.terrain-chasm .terrain-icon {
      font-size: 1.6rem;
      filter: drop-shadow(0 0 12px #000) drop-shadow(0 0 6px rgba(180, 60, 30, 0.4));
      animation: chasmVoidDepth 3s ease-in-out infinite alternate;
    }
    @keyframes chasmVoidDepth {
      0% { transform: scale(0.95); opacity: 0.75; }
      100% { transform: scale(1.05); opacity: 1; }
    }

    /* 🌀 VORTICE TELLURICO / GRAVITAZIONALE (KAELEN & VESPERA) */
    .terrain-overlay.terrain-vortex {
      background: radial-gradient(circle at 50% 50%, rgba(0, 206, 201, 0.22) 0%, rgba(9, 132, 227, 0.15) 60%, transparent 100%);
      box-shadow: inset 0 0 20px rgba(0, 206, 201, 0.45);
    }
    .terrain-overlay.terrain-vortex .terrain-icon {
      font-size: 1.65rem;
      filter: drop-shadow(0 0 12px #00cec9) drop-shadow(0 0 20px #0984e3);
      animation: vortexSpin 2.6s linear infinite;
    }
    @keyframes vortexSpin {
      0% { transform: rotate(0deg) scale(0.95); }
      50% { transform: rotate(180deg) scale(1.08); }
      100% { transform: rotate(360deg) scale(0.95); }
    }

    /* 🔥 POZZA DI MAGMA & BRACI ARDENTI */
    .terrain-overlay.terrain-magma {
      background: radial-gradient(circle at 50% 50%, rgba(235, 77, 75, 0.35) 0%, rgba(240, 147, 43, 0.2) 65%, transparent 100%);
      box-shadow: inset 0 0 18px rgba(235, 77, 75, 0.6);
      border: 1px dashed rgba(240, 147, 43, 0.6);
    }
    .terrain-overlay.terrain-magma .terrain-icon {
      font-size: 1.55rem;
      filter: drop-shadow(0 0 10px #eb4d4b) drop-shadow(0 0 18px #f0932b);
      animation: magmaPulse 1.8s ease-in-out infinite alternate;
    }
    @keyframes magmaPulse {
      0% { transform: scale(0.94); filter: drop-shadow(0 0 8px #eb4d4b); }
      100% { transform: scale(1.1); filter: drop-shadow(0 0 20px #ffbe76); }
    }

    /* ⚜️ SUOLO CONSACRATO & LEYLINE RADIOSI */
    .terrain-overlay.terrain-consecrated {
      background: radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.22) 0%, rgba(241, 196, 15, 0.12) 65%, transparent 100%);
      box-shadow: inset 0 0 18px rgba(212, 175, 55, 0.5);
    }
    .terrain-overlay.terrain-consecrated .terrain-icon {
      font-size: 1.45rem;
      filter: drop-shadow(0 0 10px var(--gold-primary)) drop-shadow(0 0 16px rgba(255, 215, 0, 0.8));
      animation: sacredGlow 2.5s ease-in-out infinite alternate;
    }`;

content = content.replace(cssTarget, newCombatAndTerrainCss);

// 2. AGGIUNTA HELPER showAttackSlashFx SUBITO DOPO triggerScreenShake
const shakeTarget = `    function triggerScreenShake(type = 'light') {
      const board = document.getElementById('chessboard');
      if (!board) return;
      board.classList.remove('shake-light', 'shake-heavy');
      void board.offsetWidth;
      board.classList.add(type === 'heavy' ? 'shake-heavy' : 'shake-light');
      setTimeout(() => {
        board.classList.remove('shake-light', 'shake-heavy');
      }, 350);
    }`;

if (!content.includes(shakeTarget)) {
  console.error("ERRORE: shakeTarget non trovato!");
  process.exit(1);
}

const newSlashHelper = `    function triggerScreenShake(type = 'light') {
      const board = document.getElementById('chessboard');
      if (!board) return;
      board.classList.remove('shake-light', 'shake-heavy');
      void board.offsetWidth;
      board.classList.add(type === 'heavy' ? 'shake-heavy' : 'shake-light');
      setTimeout(() => {
        board.classList.remove('shake-light', 'shake-heavy');
      }, 350);
    }

    function showAttackSlashFx(targetIdx, isFlank = false) {
      const sq = document.querySelector('.square[data-index="' + targetIdx + '"]');
      if (!sq) return;
      const slash = document.createElement('div');
      slash.className = 'combat-slash-fx ' + (isFlank ? 'flank-slash' : '');
      sq.appendChild(slash);
      setTimeout(() => {
        if (slash.parentNode) slash.remove();
      }, 420);
    }`;

content = content.replace(shakeTarget, newSlashHelper);

// 3. AGGIORNAMENTO renderPieces() PER MOSTRARE I TERRENI SOTTO I PEZZI
const renderPiecesStart = `function renderPieces() {
      for (let i = 0; i < 64; i++) {
        const sq = document.querySelector('.square[data-index="' + i + '"]');
        if (!sq) continue;
        sq.innerHTML = '';
        const p = battleState.grid[i];`;

if (!content.includes(renderPiecesStart)) {
  console.error("ERRORE: renderPiecesStart non trovato!");
  process.exit(1);
}

const newRenderPiecesStart = `function renderPieces() {
      battleState.terrains = battleState.terrains || {};
      for (let i = 0; i < 64; i++) {
        const sq = document.querySelector('.square[data-index="' + i + '"]');
        if (!sq) continue;
        sq.innerHTML = '';

        // 1. Rendering Terreno Tattico Dinamico (Cimiteri di Morbida, Voragini, Vortici, Magma, Leyline)
        const t = battleState.terrains[i];
        if (t) {
          const tEl = document.createElement('div');
          tEl.className = 'terrain-overlay terrain-' + t.type;
          tEl.dataset.terrain = t.type;
          let tIcon = '🪦';
          if (t.type === 'chasm') tIcon = '🕳️';
          else if (t.type === 'vortex') tIcon = '🌀';
          else if (t.type === 'magma') tIcon = '🔥';
          else if (t.type === 'consecrated') tIcon = '⚜️';
          tEl.innerHTML = '<span class="terrain-icon">' + tIcon + '</span>';
          sq.appendChild(tEl);
        }

        const p = battleState.grid[i];
        if (p && p.type === 'altar' && !t) {
          const cEl = document.createElement('div');
          cEl.className = 'terrain-overlay terrain-consecrated';
          cEl.innerHTML = '<span class="terrain-icon">⚜️</span>';
          sq.appendChild(cEl);
        }`;

content = content.replace(renderPiecesStart, newRenderPiecesStart);

// 4. INTEGRAZIONE ATTACCO: SLASH FX, FLOATING COMBAT TEXT, SCREEN SHAKE E FLANKING GLOW
const atkDmgTarget = `      const defRemHp = Math.max(0, def.hp - damage);
      addLog(\`[\${att.name} (\${player.toUpperCase()})] -> [Attacco] -> [\${def.name} (\${def.owner.toUpperCase()})] = [\${damage} Danni Inflitti (PV residui: \${defRemHp})]\`, player);
      def.hp -= damage;
      if (damage > 0) {
        playSfx('damage');
        if (player === getMyRole()) trackQuestProgress('deal_damage', damage);
      }`;

if (!content.includes(atkDmgTarget)) {
  console.error("ERRORE: atkDmgTarget non trovato!");
  process.exit(1);
}

const newAtkDmg = `      const defRemHp = Math.max(0, def.hp - damage);
      addLog(\`[\${att.name} (\${player.toUpperCase()})] -> [Attacco] -> [\${def.name} (\${def.owner.toUpperCase()})] = [\${damage} Danni Inflitti (PV residui: \${defRemHp})]\`, player);
      def.hp -= damage;
      
      // Feedback Visivo & Effetto WOW Combattimento
      showAttackSlashFx(to, flankingBonus > 0);
      if (damage > 0) {
        playSfx('damage');
        showFloatingCombatText(to, \`-\${damage} PV\`, (flankingBonus > 0 || damage >= 4) ? 'crit' : 'normal');
        triggerScreenShake((damage >= 4 || isStructure || def.type === 'commander') ? 'heavy' : 'light');
        if (player === getMyRole()) trackQuestProgress('deal_damage', damage);
      } else {
        if (absorbed > 0) {
          showFloatingCombatText(to, \`🛡️ -\${absorbed}\`, 'shield');
        } else {
          showFloatingCombatText(to, '🛡️ 0', 'shield');
        }
      }

      // Effetto visivo Tenaglia / Flanking
      if (flankingBonus > 0) {
        showFloatingCombatText(to, '⚔️ TENAGLIA! +2', 'crit');
        const attEl = document.getElementById('piece-token-' + from);
        if (attEl) {
          attEl.classList.remove('flank-pincer-pulse');
          void attEl.offsetWidth;
          attEl.classList.add('flank-pincer-pulse');
          setTimeout(() => attEl.classList.remove('flank-pincer-pulse'), 750);
        }
      }`;

content = content.replace(atkDmgTarget, newAtkDmg);

// 5. CONTRATTACCO: FLOATING TEXT
const counterTarget = `        if (expectedCounterDmg > 0) {
          att.hp -= expectedCounterDmg;
          const attRemHp = Math.max(0, att.hp);
          addLog(\`[\${def.name} (\${def.owner.toUpperCase()})] -> [Contrattacco] -> [\${att.name} (\${att.owner.toUpperCase()})] = [\${expectedCounterDmg} Danni Contrattacco (PV residui: \${attRemHp})]\`, 'sys');
          showCollisionPopup(from, '⚔️ CONTRATTACCO!', \`\${def.name} infligge \${expectedCounterDmg} danni\`);
          if (att.hp <= 0) {
            handlePieceDefeated(from, def.owner);
          }
        }`;

if (!content.includes(counterTarget)) {
  console.error("ERRORE: counterTarget non trovato!");
  process.exit(1);
}

const newCounter = `        if (expectedCounterDmg > 0) {
          att.hp -= expectedCounterDmg;
          const attRemHp = Math.max(0, att.hp);
          addLog(\`[\${def.name} (\${def.owner.toUpperCase()})] -> [Contrattacco] -> [\${att.name} (\${att.owner.toUpperCase()})] = [\${expectedCounterDmg} Danni Contrattacco (PV residui: \${attRemHp})]\`, 'sys');
          showFloatingCombatText(from, \`⚔️ -\${expectedCounterDmg} PV\`, 'counter');
          triggerScreenShake(expectedCounterDmg >= 3 ? 'heavy' : 'light');
          showCollisionPopup(from, '⚔️ CONTRATTACCO!', \`\${def.name} infligge \${expectedCounterDmg} danni\`);
          if (att.hp <= 0) {
            handlePieceDefeated(from, def.owner);
          }
        }`;

content = content.replace(counterTarget, newCounter);

// 6. CADUTA PEZZI & MORBIDA CIMITERI IN handlePieceDefeated
const defeatTarget = `      battleState.grid[idx] = null;
      const pOwner = piece.owner;
      const name = piece.name || piece.cardId || '';
      const desc = piece.desc ? piece.desc.toLowerCase() : '';`;

if (!content.includes(defeatTarget)) {
  console.error("ERRORE: defeatTarget non trovato!");
  process.exit(1);
}

const newDefeat = `      battleState.grid[idx] = null;
      const pOwner = piece.owner;
      const name = piece.name || piece.cardId || '';
      const desc = piece.desc ? piece.desc.toLowerCase() : '';

      // WOW FX Caduta
      showFloatingCombatText(idx, '💀 CADUTO', 'death');
      if (piece.type === 'altar' || piece.type === 'commander') {
        triggerScreenShake('heavy');
      }

      // MORBIDA AURA: I caduti alleati generano Cimiteri Spettrali sulla scacchiera!
      const pOwnerComm = battleState[pOwner]?.commander?.id;
      if (pOwnerComm === 'morbida' && piece.type === 'unit') {
        battleState.terrains = battleState.terrains || {};
        battleState.terrains[idx] = {
          type: 'cemetery',
          owner: pOwner,
          name: 'Cimitero Spettrale',
          desc: 'Cimitero di Morbida: i nemici che transitano subiscono 1 danno. Può essere consumato dal Rito.'
        };
        addLog(\`🪦 [Tumulo di Morbida] I resti di \${name} formano un Cimitero spettrale su cella \${idx}!\`, pOwner);
        showFloatingCombatText(idx, '🪦 CIMITERO', 'cemetery');
        playSfx('cast');
      }`;

content = content.replace(defeatTarget, newDefeat);

// 7. CONTROLLO CALPESTAMENTO TERRENI IN executeMoveAction
const moveTarget = `      playSfx('stone_move');
      glidePiece(fromIdx, toIdx, () => {
        battleState.grid[toIdx] = piece;
        battleState.grid[fromIdx] = null;
        piece.exhausted = true;
        battleState[player].actions--;
        renderPieces();`;

if (!content.includes(moveTarget)) {
  console.error("ERRORE: moveTarget non trovato!");
  process.exit(1);
}

const newMove = `      playSfx('stone_move');
      glidePiece(fromIdx, toIdx, () => {
        battleState.grid[toIdx] = piece;
        battleState.grid[fromIdx] = null;
        piece.exhausted = true;
        battleState[player].actions--;

        // Interazione Terreni Tattici Dinamici (es. Cimiteri di Morbida)
        if (battleState.terrains && battleState.terrains[toIdx]) {
          const terr = battleState.terrains[toIdx];
          if (terr.type === 'cemetery' && terr.owner !== player) {
            piece.hp -= 1;
            addLog(\`🪦 [Trappola del Tumulo] \${piece.name} calpesta il Cimitero su cella \${toIdx} e subisce 1 danno! (PV residui: \${piece.hp})\`, terr.owner);
            showFloatingCombatText(toIdx, '-1 PV', 'normal');
            triggerScreenShake('light');
            playSfx('damage');
            if (piece.hp <= 0) {
              handlePieceDefeated(toIdx, terr.owner);
            }
          }
        }

        renderPieces();`;

content = content.replace(moveTarget, newMove);

// 8. MORBIDA RITO & RITO SUPREMO AURA BURST IN executeRiteAction
const riteTarget = `      } else if (comm.id === 'morbida') {
        const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
        if (oppCommIdx !== -1) {
          battleState.grid[oppCommIdx].hp -= 3;
          addLog("Morbida infligge 3 danni diretti al Comandante nemico!", player);
          if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
        }
      }`;

if (!content.includes(riteTarget)) {
  console.error("ERRORE: riteTarget non trovato!");
  process.exit(1);
}

const newRite = `      } else if (comm.id === 'morbida') {
        battleState.terrains = battleState.terrains || {};
        const cemeteryEntries = Object.entries(battleState.terrains).filter(([k, t]) => t && t.type === 'cemetery' && t.owner === player);
        if (cemeteryEntries.length > 0) {
          const [cemIdxStr] = cemeteryEntries[0];
          const cemIdx = Number(cemIdxStr);
          delete battleState.terrains[cemIdx];
          showFloatingCombatText(cemIdx, '💀 CONSUMATO', 'crit');
          triggerScreenShake('heavy');
          playSfx('clash');
          const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
          if (oppCommIdx !== -1) {
            battleState.grid[oppCommIdx].hp -= 3;
            showFloatingCombatText(oppCommIdx, '-3 PV', 'crit');
            addLog(\`🪦 [Masticazione dei Tumuli] Morbida consuma il Cimitero su cella \${cemIdx} e infligge 3 danni diretti a \${battleState.grid[oppCommIdx].name}!\`, player);
            if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
          }
        } else {
          const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
          if (oppCommIdx !== -1) {
            battleState.grid[oppCommIdx].hp -= 3;
            showFloatingCombatText(oppCommIdx, '-3 PV', 'crit');
            triggerScreenShake('heavy');
            addLog("Morbida infligge 3 danni diretti al Comandante nemico!", player);
            if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
          }
        }
      }`;

content = content.replace(riteTarget, newRite);

// 9. SPACCATURA TERRESTRE: GENERA VORAGINE SU TERRENO
const chasmTarget = `        } else if (name === 'Spaccatura Terrestre' || name === 'Faglia Improvvisa') {
          if (!battleState.grid[targetIdx]) {
            battleState.grid[targetIdx] = {
              owner: 'neutral',
              type: 'wall',
              cardId: 'voragine',
              name: 'Voragine',
              hp: 999,
              att: 0,
              move: 'none',
              range: 0,
              glyph: '🕳️',
              desc: "Voragine permanente e impassabile.",
              rarity: 'common',
              exhausted: true,
              isVoragine: true
            };
            addLog(\`Spaccatura Terrestre apre una Voragine permanente su cella \${targetIdx}!\`, player);
          }
        }`;

if (!content.includes(chasmTarget)) {
  console.error("ERRORE: chasmTarget non trovato!");
  process.exit(1);
}

const newChasm = `        } else if (name === 'Spaccatura Terrestre' || name === 'Faglia Improvvisa') {
          if (!battleState.grid[targetIdx]) {
            battleState.terrains = battleState.terrains || {};
            battleState.terrains[targetIdx] = {
              type: 'chasm',
              owner: 'neutral',
              name: 'Voragine'
            };
            battleState.grid[targetIdx] = {
              owner: 'neutral',
              type: 'wall',
              cardId: 'voragine',
              name: 'Voragine',
              hp: 999,
              att: 0,
              move: 'none',
              range: 0,
              glyph: '🕳️',
              desc: "Voragine permanente e impassabile.",
              rarity: 'common',
              exhausted: true,
              isVoragine: true
            };
            showFloatingCombatText(targetIdx, '🕳️ VORAGINE', 'crit');
            triggerScreenShake('heavy');
            addLog(\`Spaccatura Terrestre apre una Voragine permanente su cella \${targetIdx}!\`, player);
          }
        }`;

content = content.replace(chasmTarget, newChasm);

// 10. AURA BURST SUL COMANDANTE ALL'ATTIVAZIONE DEL RITO
const riteCommTarget = `      battleState[player].blood -= comm.riteCost;
      addLog(\`\${player.toUpperCase()} scatena il Rito d'Armi di \${comm.name}!\`, player);`;

if (!content.includes(riteCommTarget)) {
  console.error("ERRORE: riteCommTarget non trovato!");
  process.exit(1);
}

const newRiteComm = `      battleState[player].blood -= comm.riteCost;
      addLog(\`\${player.toUpperCase()} scatena il Rito d'Armi di \${comm.name}!\`, player);
      
      // WOW FX Aura Burst sul Comandante
      showFloatingCombatText(cIdx, '⚡ RITO SUPREMO!', 'crit');
      const commEl = document.getElementById('piece-token-' + cIdx);
      if (commEl) {
        commEl.classList.remove('rite-aura-burst');
        void commEl.offsetWidth;
        commEl.classList.add('rite-aura-burst');
        setTimeout(() => commEl.classList.remove('rite-aura-burst'), 1200);
      }`;

content = content.replace(riteCommTarget, newRiteComm);

// Fine riga CRLF
content = content.replace(/\n/g, '\r\n');

fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');

console.log("SUCCESS: Dynamic board terrains and WOW combat effects applied to index.html and crownfall.html!");
