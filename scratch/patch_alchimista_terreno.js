const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');
const isCrlf = content.includes('\r\n');
const eol = isCrlf ? '\r\n' : '\n';

function normalizeEol(str) {
  return str.replace(/\r\n/g, '\n').replace(/\n/g, eol);
}

// 1. CSS ENHANCEMENTS FOR MAGMA TERRAIN & FLOATING CORNER BADGE
const oldCss = normalizeEol(`    /* 🔥 POZZA DI MAGMA & BRACI ARDENTI */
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
    }`);

const newCss = normalizeEol(`    /* 🔥 POZZA DI MAGMA & BRACI ARDENTI */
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
    .square:has(.piece) .terrain-overlay.terrain-magma .terrain-icon,
    .square.has-piece .terrain-overlay.terrain-magma .terrain-icon {
      position: absolute;
      top: 3px;
      right: 4px;
      font-size: 0.95rem;
      z-index: 25;
      filter: drop-shadow(0 0 6px #ff4757) drop-shadow(0 0 10px #ffa502);
      animation: magmaPulse 1.2s ease-in-out infinite alternate;
    }
    .terrain-overlay.terrain-magma::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 45%;
      background: radial-gradient(ellipse at bottom, rgba(255, 71, 87, 0.32) 0%, transparent 75%);
      pointer-events: none;
      animation: magmaFlameFlicker 1.4s ease-in-out infinite alternate;
    }
    @keyframes magmaFlameFlicker {
      0% { opacity: 0.4; transform: scaleY(0.9); }
      100% { opacity: 0.9; transform: scaleY(1.2); }
    }
    .piece.on-magma {
      box-shadow: 0 0 16px rgba(255, 71, 87, 0.9), inset 0 0 8px rgba(255, 107, 129, 0.7) !important;
      border-color: #ff6b81 !important;
    }
    @keyframes magmaPulse {
      0% { transform: scale(0.94); filter: drop-shadow(0 0 8px #eb4d4b); }
      100% { transform: scale(1.1); filter: drop-shadow(0 0 20px #ffbe76); }
    }`);

if (!content.includes(oldCss)) {
  console.error("Could not find oldCss!");
  process.exit(1);
}
content = content.replace(oldCss, newCss);
console.log("1. CSS patched successfully");

// 2. GLIDEPIECE / MOVEMENT TRANSIT ON HAZARD TERRAIN
const oldGlideTerrain = normalizeEol(`        // Interazione Terreni Tattici Dinamici (es. Cimiteri di Morbida)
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
        }`);

const newGlideTerrain = normalizeEol(`        // Interazione Terreni Tattici Dinamici (es. Cimiteri di Morbida, Fuoco Liquido / Terreni Dannosi)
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
          } else if ((terr.type === 'magma' || terr.type === 'hazard') && terr.owner !== player) {
            piece.hp -= 1;
            addLog(\`🔥 [Terreno Dannoso] \${piece.name} attraversa \${terr.name || 'il Fuoco Liquido'} su cella \${toIdx} e subisce 1 danno! (PV residui: \${piece.hp})\`, terr.owner);
            showFloatingCombatText(toIdx, '🔥 -1 PV', 'crit');
            triggerScreenShake('light');
            playSfx('damage');
            if (piece.hp <= 0) {
              handlePieceDefeated(toIdx, terr.owner);
            }
          }
        }`);

if (!content.includes(oldGlideTerrain)) {
  console.error("Could not find oldGlideTerrain!");
  process.exit(1);
}
content = content.replace(oldGlideTerrain, newGlideTerrain);
console.log("2. GlidePiece terrain transit patched successfully");

// 3. EXECUTEATTACKACTION - CREATING HAZARD TERRAIN ON ATTACK TARGET
const oldAttackTarget = normalizeEol(`      if (att.cardId === 'colossus' || att.name === 'Colosso di Basalto') {
        pushPiece(to, 1, att.owner);
      }`);

const newAttackTarget = normalizeEol(`      // 6. Abilità Speciale all'Attacco: Terreno Dannoso & Fuoco Liquido (Alchimista da Trincea, Colatore di Magma, Inquisitore delle Ceneri)
      const hasLiquidFire = att.name === 'Alchimista da Trincea' || 
                            att.name === 'Colatore di Magma' || 
                            att.name === 'Colatore di Ghisa' || 
                            att.name === 'Inquisitore delle Ceneri' ||
                            attDesc.includes('fuoco liquido') || 
                            attDesc.includes('creando terreno dannoso') ||
                            attDesc.includes('metallo fuso') ||
                            attDesc.includes('braci ardenti');

      if (hasLiquidFire) {
        battleState.terrains = battleState.terrains || {};
        const terrainName = (att.name === 'Colatore di Magma' || att.name === 'Colatore di Ghisa' || attDesc.includes('metallo fuso')) ? 'Metallo Fuso' : 
                            (att.name === 'Inquisitore delle Ceneri' || attDesc.includes('braci ardenti') ? 'Braci Ardenti' : 'Fuoco Liquido');
        battleState.terrains[to] = {
          type: 'magma',
          owner: player,
          name: terrainName,
          duration: 3,
          desc: \`Terreno dannoso di \${terrainName}: infligge 1 danno alle unità nemiche che vi transitano o vi stazionano a inizio turno.\`
        };
        addLog(\`🔥 [\${att.name} (\${player.toUpperCase()})] -> [\${terrainName}] -> Casella \${to} inondata di fiamme! Creato Terreno Dannoso.\`, player);
        showFloatingCombatText(to, \`🔥 \${terrainName.toUpperCase()}\`, 'crit');
        playSfx('cast');
      }

      if (att.cardId === 'colossus' || att.name === 'Colosso di Basalto') {
        pushPiece(to, 1, att.owner);
      }`);

if (!content.includes(oldAttackTarget)) {
  console.error("Could not find oldAttackTarget!");
  process.exit(1);
}
content = content.replace(oldAttackTarget, newAttackTarget);
console.log("3. ExecuteAttackAction terrain creation patched successfully");

// 4. RENDERPIECES - HAS-PIECE CLASS AND ON-MAGMA PIECE STYLING + TOOLTIP
const oldRenderTerrain = normalizeEol(`        // 1. Rendering Terreno Tattico Dinamico (Cimiteri di Morbida, Voragini, Vortici, Magma, Leyline)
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
        }
        if (p) {
          const isBoosted = hasResonantBonus(i, p);
          const el = document.createElement('div');
          el.className = 'piece ' + p.owner + ' ' + p.type + ' ' + (p.exhausted ? 'exhausted' : '') + ' ' + (isBoosted ? 'resonant-boosted' : '');`);

const newRenderTerrain = normalizeEol(`        // 1. Rendering Terreno Tattico Dinamico (Cimiteri di Morbida, Voragini, Vortici, Magma, Leyline)
        const t = battleState.terrains[i];
        if (t) {
          const tEl = document.createElement('div');
          tEl.className = 'terrain-overlay terrain-' + t.type;
          tEl.dataset.terrain = t.type;
          tEl.title = \`\${t.name || 'Terreno Tattico'}: \${t.desc || ''}\`;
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
        }
        if (p) {
          sq.classList.add('has-piece');
          const isBoosted = hasResonantBonus(i, p);
          const isOnMagma = t && (t.type === 'magma' || t.type === 'hazard');
          const el = document.createElement('div');
          el.className = 'piece ' + p.owner + ' ' + p.type + ' ' + (p.exhausted ? 'exhausted' : '') + ' ' + (isBoosted ? 'resonant-boosted' : '') + ' ' + (isOnMagma ? 'on-magma' : '');`);

if (!content.includes(oldRenderTerrain)) {
  console.error("Could not find oldRenderTerrain!");
  process.exit(1);
}
content = content.replace(oldRenderTerrain, newRenderTerrain);
console.log("4. RenderPieces terrain overlay patched successfully");

// Also remove has-piece class if no piece
const oldNoPiece = normalizeEol(`        } else {
          sq.onmouseenter = null;
          sq.onmouseleave = null;
        }`);

const newNoPiece = normalizeEol(`        } else {
          sq.classList.remove('has-piece');
          sq.onmouseenter = null;
          sq.onmouseleave = null;
        }`);

if (content.includes(oldNoPiece)) {
  content = content.replace(oldNoPiece, newNoPiece);
}

// 5. STARTTURNFOR - DAMAGE FOR UNITS SITTING ON ENEMY MAGMA / DURATION TICK
const oldStartTurn = normalizeEol(`      // Rimozione scadenze temporanee 1 round
      battleState[nextTurn].muragliaScudiActive = false;
      battleState[nextTurn].fendentiIncrociati = false;
      battleState[nextTurn].prismaDistorsione = false;
      battleState[nextTurn].mareaCrescente = false;
      battleState[nextTurn].trinceaActive = false;
      battleState[nextTurn].testuggineActive = false;
      battleState[nextTurn].ritesBlocked = false;
      battleState.votoSilenzioActive = false;
      battleState.nebbiaGuerraActive = false;`);

const newStartTurn = normalizeEol(`      // Rimozione scadenze temporanee 1 round
      battleState[nextTurn].muragliaScudiActive = false;
      battleState[nextTurn].fendentiIncrociati = false;
      battleState[nextTurn].prismaDistorsione = false;
      battleState[nextTurn].mareaCrescente = false;
      battleState[nextTurn].trinceaActive = false;
      battleState[nextTurn].testuggineActive = false;
      battleState[nextTurn].ritesBlocked = false;
      battleState.votoSilenzioActive = false;
      battleState.nebbiaGuerraActive = false;

      // Danni da stazionamento su Terreni Dannosi (Fuoco Liquido / Magma)
      if (battleState.terrains) {
        for (let i = 0; i < 64; i++) {
          const terr = battleState.terrains[i];
          const p = battleState.grid[i];
          if (terr && (terr.type === 'magma' || terr.type === 'hazard')) {
            if (p && p.owner === nextTurn && terr.owner !== nextTurn) {
              p.hp -= 1;
              addLog(\`🔥 [\${terr.name || 'Fuoco Liquido'}] \${p.name} brucia nel Terreno Dannoso sulla casella \${i} e subisce 1 danno! (PV residui: \${p.hp})\`, terr.owner);
              showFloatingCombatText(i, '🔥 -1 PV', 'crit');
              triggerScreenShake('light');
              playSfx('damage');
              if (p.hp <= 0) {
                handlePieceDefeated(i, terr.owner);
              }
            }
          }
        }
      }

      // Gestione durata terreni a tempo (Fuoco Liquido / Magma dura 3 turni)
      if (battleState.terrains) {
        for (let i = 0; i < 64; i++) {
          const terr = battleState.terrains[i];
          if (terr && terr.duration !== undefined && terr.owner === nextTurn) {
            terr.duration -= 1;
            if (terr.duration <= 0) {
              addLog(\`🔥 Le fiamme di \${terr.name || 'Fuoco Liquido'} sulla casella \${i} si sono estinte.\`, 'sys');
              delete battleState.terrains[i];
            }
          }
        }
      }`);

if (!content.includes(oldStartTurn)) {
  console.error("Could not find oldStartTurn!");
  process.exit(1);
}
content = content.replace(oldStartTurn, newStartTurn);
console.log("5. StartTurnFor hazard damage patched successfully");

fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');
console.log("Successfully wrote index.html and crownfall.html!");
