const fs = require('fs');

console.log("Preparing Anti-Stall, Smart Shuffle & Tactical Cycling Suite for Crownfall...");

let html = fs.readFileSync('index.html', 'utf8');
const isCRLF = html.includes('\r\n');
function norm(s) { return s.replace(/\r\n/g, '\n'); }

let content = norm(html);

// -------------------------------------------------------------------------
// 1. CSS STYLES FOR CYCLING & MULLIGAN
// -------------------------------------------------------------------------
const cyclingCSS = `
    /* TACTICAL CYCLING & MULLIGAN ANTI-STALL SUITE */
    .pile-slot.cycle-slot {
      border-color: #2ecc71;
    }
    .pile-slot.cycle-slot:hover {
      border-color: #27ae60;
      box-shadow: 0 6px 18px rgba(46, 204, 113, 0.4);
    }
    .pile-card-back.cycle {
      background: linear-gradient(135deg, #183324 0%, #0d1e15 100%);
      border: 1px solid #2ecc71;
      color: #2ecc71;
    }
    .mulligan-bar-banner {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      padding: 6px 16px;
      background: linear-gradient(135deg, rgba(20, 25, 38, 0.96) 0%, rgba(10, 13, 20, 0.98) 100%);
      border: 1.5px solid var(--border-gold);
      border-radius: 20px;
      margin-bottom: 8px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.85), 0 0 14px rgba(212, 175, 55, 0.3);
      animation: pulseGoldBorder 2.5s infinite;
      font-size: 0.82rem;
      font-weight: 700;
      color: #edf0f8;
    }
    .hand-cycle-action-bar {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 6px 16px;
      background: linear-gradient(135deg, rgba(16, 20, 32, 0.95) 0%, rgba(10, 13, 22, 0.98) 100%);
      border: 1px solid var(--border-gold);
      border-radius: 8px;
      margin-bottom: 8px;
      font-size: 0.82rem;
      box-shadow: 0 4px 16px rgba(0,0,0,0.7);
      animation: fadeIn 0.2s ease;
    }
    .btn-cycle-action {
      padding: 4px 12px;
      font-size: 0.78rem;
      font-weight: 800;
      border-radius: 6px;
      cursor: pointer;
    }
`;

content = content.replace('</style>', cyclingCSS + '\n  </style>');

// -------------------------------------------------------------------------
// 2. ENHANCE defaultBaseDeck WITH 6 ALTARI (15% RATIO)
// -------------------------------------------------------------------------
const oldBaseDeckStr = `const defaultBaseDeck = [
      'Altare', 'Altare', 'Altare', 'Altare',
      'Recluta di Leva', 'Recluta di Leva', 'Recluta di Leva', 'Recluta di Leva',
      'Scudiero Rovinato', 'Scudiero Rovinato', 'Scudiero Rovinato', 'Scudiero Rovinato',
      'Segugio Randagio', 'Segugio Randagio', 'Segugio Randagio', 'Segugio Randagio',
      'Sentinella delle Mura', 'Sentinella delle Mura', 'Sentinella delle Mura', 'Sentinella delle Mura',
      'Mercenario Veterano', 'Mercenario Veterano', 'Mercenario Veterano', 'Mercenario Veterano',
      'Giavellottiere Cieco', 'Giavellottiere Cieco', 'Giavellottiere Cieco', 'Giavellottiere Cieco',
      'Custode della Fede', 'Custode della Fede', 'Custode della Fede', 'Custode della Fede',
      'Veterano di Ferro', 'Veterano di Ferro', 'Veterano di Ferro', 'Veterano di Ferro',
      'Campione del Reame', 'Campione del Reame', 'Campione del Reame', 'Campione del Reame'
    ];`;

const newBaseDeckStr = `const defaultBaseDeck = [
      'Altare', 'Altare', 'Altare', 'Altare', 'Altare', 'Altare',
      'Recluta di Leva', 'Recluta di Leva', 'Recluta di Leva',
      'Scudiero Rovinato', 'Scudiero Rovinato', 'Scudiero Rovinato',
      'Segugio Randagio', 'Segugio Randagio', 'Segugio Randagio', 'Segugio Randagio',
      'Sentinella delle Mura', 'Sentinella delle Mura', 'Sentinella delle Mura', 'Sentinella delle Mura',
      'Mercenario Veterano', 'Mercenario Veterano', 'Mercenario Veterano', 'Mercenario Veterano',
      'Giavellottiere Cieco', 'Giavellottiere Cieco', 'Giavellottiere Cieco',
      'Custode della Fede', 'Custode della Fede', 'Custode della Fede', 'Custode della Fede',
      'Veterano di Ferro', 'Veterano di Ferro', 'Veterano di Ferro',
      'Campione del Reame', 'Campione del Reame', 'Campione del Reame', 'Campione del Reame'
    ];`;

content = content.replace(oldBaseDeckStr, newBaseDeckStr);

// -------------------------------------------------------------------------
// 3. ENHANCE shuffleDeck WITH ANTI-CLUSTERING RIFFLE PASS
// -------------------------------------------------------------------------
const oldShuffleDeck = `    function shuffleDeck(deck) {
      if (!deck || !Array.isArray(deck)) return [];
      const arr = [...deck];
      for (let i = arr.length - 1; i > 0; i--) {
        let rand;
        if (typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues) {
          const uintArr = new Uint32Array(1);
          window.crypto.getRandomValues(uintArr);
          rand = uintArr[0] / (0xFFFFFFFF + 1);
        } else {
          rand = Math.random();
        }
        const j = Math.floor(rand * (i + 1));
        const temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
      }
      return arr;
    }`;

const newShuffleDeck = `    function shuffleDeck(deck) {
      if (!deck || !Array.isArray(deck)) return [];
      const arr = [...deck];
      // 1. Fisher-Yates crittografico uniforme
      for (let i = arr.length - 1; i > 0; i--) {
        let rand;
        if (typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues) {
          const uintArr = new Uint32Array(1);
          window.crypto.getRandomValues(uintArr);
          rand = uintArr[0] / 4294967296;
        } else {
          rand = Math.random();
        }
        const j = Math.floor(rand * (i + 1));
        const temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
      }

      // 2. Passaggio Anti-Clustering (Riffle Dispersion):
      // Se 3 o più copie della stessa carta si trovano consecutive, distanziale
      for (let i = 0; i < arr.length - 2; i++) {
        if (arr[i] === arr[i + 1] && arr[i] === arr[i + 2]) {
          const swapIdx = arr.findIndex((c, idx) => idx > i + 2 && c !== arr[i]);
          if (swapIdx !== -1) {
            const temp = arr[i + 1];
            arr[i + 1] = arr[swapIdx];
            arr[swapIdx] = temp;
          }
        }
      }

      // 3. Distribuzione Altari Naturale:
      // Se il mazzo ha altari ma i primi 8 slot non ne contengono nessuno,
      // porta delicatamente un altare nella prima parte del mazzo (slot 2..6)
      const hasAltars = arr.some(c => (typeof CARDS_DB !== 'undefined' && CARDS_DB[c] && CARDS_DB[c].type === 'altar') || c === 'Altare');
      if (hasAltars && arr.length >= 8) {
        const altarsInFirst8 = arr.slice(0, 8).some(c => (typeof CARDS_DB !== 'undefined' && CARDS_DB[c] && CARDS_DB[c].type === 'altar') || c === 'Altare');
        if (!altarsInFirst8) {
          const deepAltarIdx = arr.findIndex((c, idx) => idx >= 8 && ((typeof CARDS_DB !== 'undefined' && CARDS_DB[c] && CARDS_DB[c].type === 'altar') || c === 'Altare'));
          if (deepAltarIdx !== -1) {
            const targetPos = 2 + Math.floor(Math.random() * 5); // slot 2..6
            const temp = arr[targetPos];
            arr[targetPos] = arr[deepAltarIdx];
            arr[deepAltarIdx] = temp;
          }
        }
      }

      return arr;
    }`;

content = content.replace(oldShuffleDeck, newShuffleDeck);

// -------------------------------------------------------------------------
// 4. INJECT OPENING HAND SMOOTHING, TACTICAL CYCLING & MULLIGAN LOGIC
// -------------------------------------------------------------------------
const targetInjectLogic = '    function finalizeMatchRecord(isWinner, endReason = \'\') {';

const newTacticalSuiteLogic = `
    // =========================================================================
    // ANTI-STALL & TACTICAL CYCLING SUITE (MAGIC CYCLING & SMOOTHING ENGINE)
    // =========================================================================

    // 1. Pescata Iniziale Intelligente con Smoothing Anti-Stallo
    function drawOpeningHandWithSmoothing(pl) {
      if (!battleState || !battleState[pl] || !Array.isArray(battleState[pl].deck)) return;
      const deck = battleState[pl].deck;
      const hand = battleState[pl].hand;

      // Se il mazzo ha almeno un altare, garantiscine 1 nella mano iniziale
      const altarIdx = deck.findIndex(id => (CARDS_DB[id] && CARDS_DB[id].type === 'altar') || id === 'Altare');
      if (altarIdx !== -1) {
        const [altarCard] = deck.splice(altarIdx, 1);
        hand.push(altarCard);
      }

      // Se il mazzo ha almeno una carta a costo 0 o 1 (non altare), garantiscine 1
      const cheapIdx = deck.findIndex(id => CARDS_DB[id] && (CARDS_DB[id].cost === 0 || CARDS_DB[id].cost === 1) && CARDS_DB[id].type !== 'altar');
      if (cheapIdx !== -1) {
        const [cheapCard] = deck.splice(cheapIdx, 1);
        hand.push(cheapCard);
      }

      // Riempi fino a 4 carte normalmente pescando dalla cima
      while (hand.length < 4 && deck.length > 0) {
        drawCard(pl);
      }
    }

    // 2. Mulligan Tattico Iniziale (Round 1)
    function executeTacticalMulligan(pl, isLocal = true) {
      if (!battleState || !battleState[pl] || battleState.isGameOver) return;
      if (!battleState.mulliganAvailable || !battleState.mulliganAvailable[pl]) {
        if (isLocal) showToast("Mulligan già utilizzato per questa partita!");
        return;
      }
      if (battleState.round > 1) {
        if (isLocal) showToast("Il Mulligan è utilizzabile solo al Round 1!");
        return;
      }

      const pData = battleState[pl];
      // Rimescola le 4 carte della mano nel mazzo
      pData.deck.push(...pData.hand);
      pData.hand = [];
      pData.deck = shuffleDeck(pData.deck);

      // Pescata iniziale con smoothing
      drawOpeningHandWithSmoothing(pl);
      battleState.mulliganAvailable[pl] = false;

      addLog(\`[MULLIGAN] \${pl.toUpperCase()} ha rimescolato la propria mano iniziale!\`, pl);

      if (isLocal) {
        playSfx('turn');
        showToast("🔄 Mulligan effettuato! 4 nuove carte pescate.");
        if (isP2P) {
          sendNetMsg({ type: 'ACTION_MULLIGAN', player: pl });
        }
      }

      renderHand();
      updateHUD();
      updatePhaseUI();
    }

    // 3. Meccanica Universale del Riciclo Tattico (Cycling / Offerta all'Eco)
    function cycleCard(pl, cardIdx, mode = 'action', isLocal = true) {
      if (!battleState || !battleState[pl] || battleState.isGameOver) return;
      if (battleState.turn !== pl || battleState.turnPhase !== 2) {
        if (isLocal) showToast("⏳ Puoi riciclare solo durante la tua fase d'azione (Fase 2)!");
        return;
      }

      const pData = battleState[pl];
      if (cardIdx < 0 || cardIdx >= pData.hand.length) return;
      const cardId = pData.hand[cardIdx];
      const card = CARDS_DB[cardId];
      if (!card) return;

      // Verifica costi
      if (mode === 'action') {
        if (pData.actions < 1) {
          if (isLocal) showToast("⚡ Azioni insufficienti! Serve 1 Azione per riciclare.");
          return;
        }
        pData.actions -= 1;
      } else if (mode === 'mana') {
        const manaCost = card.cyclingMana || 1;
        if (pData.mana < manaCost) {
          if (isLocal) showToast(\`💧 Mana insufficiente! Servono \${manaCost} Mana per il Ciclo Arcano.\`);
          return;
        }
        pData.mana -= manaCost;
      }

      // Rimuovi dalla mano e aggiungi al cimitero
      pData.hand.splice(cardIdx, 1);
      if (!Array.isArray(pData.graveyard)) pData.graveyard = [];
      pData.graveyard.push(cardId);

      // Smart Altar-Seek: Se non ha altari in gioco E non ne ha in mano, cerca prioritariamente un altare nel mazzo!
      const altarsInPlay = battleState.grid.filter(p => p && p.owner === pl && p.type === 'altar').length;
      const altarsInHand = pData.hand.filter(c => (CARDS_DB[c] && CARDS_DB[c].type === 'altar') || c === 'Altare').length;
      let drewAltar = false;

      if (altarsInPlay === 0 && altarsInHand === 0 && pData.deck && pData.deck.length > 0) {
        const altarDeckIdx = pData.deck.findIndex(c => (CARDS_DB[c] && CARDS_DB[c].type === 'altar') || c === 'Altare');
        if (altarDeckIdx !== -1) {
          const [foundAltar] = pData.deck.splice(altarDeckIdx, 1);
          pData.hand.push(foundAltar);
          drewAltar = true;
        }
      }

      // Altrimenti pesca normalmente
      if (!drewAltar) {
        drawCard(pl);
      }

      battleState.selectedHandIndex = -1;
      hideHoverCard();

      const costDesc = (mode === 'action') ? '1⚡ Azione' : '1💧 Mana';
      addLog(\`[RICICLO TATTICO] \${pl.toUpperCase()} scarta \${card.name} (\${costDesc}) e pesca 1 nuova carta!\`, pl);

      if (isLocal) {
        playSfx('card_play');
        showToast(\`♻️ Riciclo Tattico: \${card.name} scartata, pescata 1 nuova carta!\`);
        if (isP2P) {
          sendNetMsg({ type: 'ACTION_CYCLE', player: pl, cardIndex: cardIdx, mode: mode });
        }
      }

      renderPieces();
      renderHand();
      updateHUD();
      updatePhaseUI();
    }

    function handleCycleSlotClick() {
      const role = getMyRole();
      if (!battleState || battleState.turn !== role || battleState.turnPhase !== 2) {
        return showToast("⏳ Puoi riciclare solo durante il tuo turno (Fase Azioni)!");
      }
      if (battleState[role].actions < 1) {
        return showToast("⚡ Azioni insufficienti! Serve 1 Azione per riciclare.");
      }
      if (battleState.selectedHandIndex === -1 || battleState.selectedHandIndex >= battleState[role].hand.length) {
        return showToast("👆 Seleziona prima una carta dalla tua mano da riciclare!");
      }
      cycleCard(role, battleState.selectedHandIndex, 'action');
    }
`;

content = content.replace(targetInjectLogic, newTacticalSuiteLogic + '\n    ' + targetInjectLogic);

// -------------------------------------------------------------------------
// 5. HOOK OPENING HAND WITH SMOOTHING IN startBattle
// -------------------------------------------------------------------------
const oldOpeningDrawLoop = `      // Pescata iniziale di 4 carte per entrambi i giocatori
      for (let i = 0; i < 4; i++) {
        drawCard('p1');
        drawCard('p2');
      }`;

const newOpeningDrawLoop = `      // Pescata iniziale con Smoothing Anti-Stallo (almeno 1 Altare e 1 carta giocabile a costo 0-1)
      battleState.mulliganAvailable = { p1: true, p2: true };
      drawOpeningHandWithSmoothing('p1');
      drawOpeningHandWithSmoothing('p2');`;

content = content.replace(oldOpeningDrawLoop, newOpeningDrawLoop);

// -------------------------------------------------------------------------
// 6. UPDATE renderHand() WITH CYCLE SLOT AND MULLIGAN BAR
// -------------------------------------------------------------------------
const oldRenderHandGraveSlot = `        <div class="pile-slot grave-slot" onclick="openGraveyardModal('\${role}')" title="Visualizza Carte nel tuo Cimitero (\${myGraveCount} giocate e caduti)">
          <div class="pile-card-back grave">
            <span class="pile-glyph">🪦</span>
            <span class="pile-counter" id="hand-grave-count">\${myGraveCount}</span>
          </div>
          <span class="pile-label">\${(typeof currentLanguage !== 'undefined' && currentLanguage === 'en') ? 'GRAVEYARD' : 'CIMITERO'}</span>
        </div>`;

const newRenderHandCycleSlots = `        <div class="pile-slot grave-slot" onclick="openGraveyardModal('\${role}')" title="Visualizza Carte nel tuo Cimitero (\${myGraveCount} giocate e caduti)">
          <div class="pile-card-back grave">
            <span class="pile-glyph">🪦</span>
            <span class="pile-counter" id="hand-grave-count">\${myGraveCount}</span>
          </div>
          <span class="pile-label">\${(typeof currentLanguage !== 'undefined' && currentLanguage === 'en') ? 'GRAVEYARD' : 'CIMITERO'}</span>
        </div>
        <div class="pile-slot cycle-slot \${(battleState.turn === role && battleState.turnPhase === 2 && battleState[role].actions > 0) ? 'active' : 'disabled'}" onclick="handleCycleSlotClick()" title="Riciclo Tattico (1 Azione ⚡): Seleziona una carta in mano e clicca qui per scartarla e pescarne una nuova">
          <div class="pile-card-back cycle">
            <span class="pile-glyph">♻️</span>
            <span class="pile-counter">\${battleState[role].actions > 0 ? '1⚡' : '0⚡'}</span>
          </div>
          <span class="pile-label">RICICLA</span>
        </div>`;

content = content.replace(oldRenderHandGraveSlot, newRenderHandCycleSlots);

// -------------------------------------------------------------------------
// 7. INJECT MULLIGAN AND CYCLE ACTION BANNERS BEFORE handList IN renderHand
// -------------------------------------------------------------------------
const targetHandScroll = `      const handList = document.createElement('div');
      handList.className = 'hand-cards-scroll';
      handList.id = 'hand-cards-scroll';`;

const newHandControlsBanner = `      // Controlli Speciali: Mulligan Round 1 & Azione Riciclo Carta Selezionata
      const controlsWrap = document.createElement('div');
      controlsWrap.style.display = 'flex';
      controlsWrap.style.flexDirection = 'column';
      controlsWrap.style.flex = '1';
      controlsWrap.style.minWidth = '0';

      // 1. Banner Mulligan (Round 1)
      if (battleState.round === 1 && battleState.mulliganAvailable && battleState.mulliganAvailable[role] && battleState.turn === role && battleState.turnPhase === 2 && !battleState.isGameOver) {
        const mulBanner = document.createElement('div');
        mulBanner.className = 'mulligan-bar-banner';
        mulBanner.innerHTML = \`
          <span>🎲 Mano iniziale sfavorevole?</span>
          <button class="btn btn-gold" style="padding: 3px 10px; font-size: 0.76rem; font-weight: 800;" onclick="executeTacticalMulligan('\${role}')">🔄 Rimescola Mano (Mulligan 1x)</button>
        \`;
        controlsWrap.appendChild(mulBanner);
      }

      // 2. Banner Azione Riciclo Carta Selezionata
      if (battleState.selectedHandIndex !== -1 && battleState.selectedHandIndex < battleState[role].hand.length && battleState.turn === role && battleState.turnPhase === 2 && !battleState.isGameOver) {
        const selCardId = battleState[role].hand[battleState.selectedHandIndex];
        const selCard = CARDS_DB[selCardId];
        if (selCard) {
          const cycleBar = document.createElement('div');
          cycleBar.className = 'hand-cycle-action-bar';
          const canPayAct = battleState[role].actions >= 1;
          const canPayMana = (selCard.cost >= 2 || selCard.cycling) && battleState[role].mana >= 1;
          cycleBar.innerHTML = \`
            <span>Carta: <strong>\${selCard.name}</strong> (\${selCard.cost}💧)</span>
            \${canPayAct ? \`<button class="btn btn-gold btn-cycle-action" onclick="cycleCard('\${role}', \${battleState.selectedHandIndex}, 'action')">♻️ Ricicla (-1⚡ Azione)</button>\` : ''}
            \${canPayMana ? \`<button class="btn btn-cycle-action" style="border-color:var(--mana-cyan); color:var(--mana-cyan);" onclick="cycleCard('\${role}', \${battleState.selectedHandIndex}, 'mana')">💧 Ciclo Arcano (-1💧 Mana)</button>\` : ''}
          \`;
          controlsWrap.appendChild(cycleBar);
        }
      }

      const handList = document.createElement('div');
      handList.className = 'hand-cards-scroll';
      handList.id = 'hand-cards-scroll';`;

content = content.replace(targetHandScroll, newHandControlsBanner);

// Append handList into controlsWrap instead of bar directly
const targetAppendHandList = '      bar.appendChild(handList);';
const newAppendHandList = `      controlsWrap.appendChild(handList);
      bar.appendChild(controlsWrap);`;

content = content.replace(targetAppendHandList, newAppendHandList);

// -------------------------------------------------------------------------
// 8. HOOK NET MSG FOR P2P CYCLING & MULLIGAN
// -------------------------------------------------------------------------
const targetNetMsgAction = 'data.type === \'ACTION_KAELEN_SWAP\') {';

const newNetMsgAction = `data.type === 'ACTION_CYCLE') {
        cycleCard(data.player, data.cardIndex, data.mode, false);
      } else if (data.type === 'ACTION_MULLIGAN') {
        executeTacticalMulligan(data.player, false);
      } else if (data.type === 'ACTION_KAELEN_SWAP') {`;

content = content.replace(targetNetMsgAction, newNetMsgAction);

// -------------------------------------------------------------------------
// 9. AI TACTICAL CYCLING IN aiDeployPhase
// -------------------------------------------------------------------------
const targetAiDeployCheck = '      // 1. Schiera Altare se possibile e vantaggioso (< 4 altari)';

const newAiDeployCycleCheck = `      // 0. Controllo Anti-Stallo IA: Se l'IA ha 0 altari sul terreno e nessuna carta giocabile, ricicla una carta pesante per trovare un altare!
      const currentAltarsCount = battleState.grid.filter(p => p && p.owner === 'p2' && p.type === 'altar').length;
      if (currentAltarsCount === 0 && battleState.p2.actions > 0) {
        const hasAffordableCard = battleState.p2.hand.some(cId => CARDS_DB[cId] && CARDS_DB[cId].cost <= battleState.p2.mana);
        if (!hasAffordableCard && battleState.p2.hand.length > 0) {
          let worstIdx = 0;
          let maxCost = -1;
          battleState.p2.hand.forEach((cId, idx) => {
            const cost = CARDS_DB[cId] ? CARDS_DB[cId].cost : 0;
            if (cost > maxCost) { maxCost = cost; worstIdx = idx; }
          });
          cycleCard('p2', worstIdx, 'action', false);
        }
      }

      // 1. Schiera Altare se possibile e vantaggioso (< 4 altari)`;

content = content.replace(targetAiDeployCheck, newAiDeployCycleCheck);

// -------------------------------------------------------------------------
// RESTORE CRLF IF NEEDED AND WRITE OUT
// -------------------------------------------------------------------------
if (isCRLF) {
  content = content.replace(/\n/g, '\r\n');
}

fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');

console.log("✓ Successfully applied Anti-Stall, Smart Shuffle & Tactical Cycling Suite to index.html and crownfall.html!");
