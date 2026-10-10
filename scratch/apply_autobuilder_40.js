const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');
const isCrlf = html.includes('\r\n');
const lineBreak = isCrlf ? '\r\n' : '\n';

function toSystemLineBreak(str) {
  return str.replace(/\r?\n/g, lineBreak);
}

// 1. Replace defaultBaseDeck with 40-card standard list
const oldDefaultBaseDeck = toSystemLineBreak(`    const defaultBaseDeck = [
      'Altare', 'Altare', 'Altare', 'Altare',
      'Recluta di Leva', 'Recluta di Leva', 'Recluta di Leva', 'Recluta di Leva',
      'Scudiero Rovinato', 'Scudiero Rovinato', 'Scudiero Rovinato', 'Scudiero Rovinato',
      'Segugio Randagio', 'Segugio Randagio', 'Segugio Randagio', 'Segugio Randagio',
      'Mercenario Veterano', 'Mercenario Veterano', 'Mercenario Veterano', 'Mercenario Veterano',
      'Giavellottiere Cieco', 'Giavellottiere Cieco', 'Giavellottiere Cieco',
      'Esploratore delle Cripte', 'Esploratore delle Cripte', 'Esploratore delle Cripte',
      'Frantumare la Pietra', 'Frantumare la Pietra',
      'Marcia Forzata', 'Marcia Forzata'
    ];`);

const newDefaultBaseDeck = toSystemLineBreak(`    const defaultBaseDeck = [
      'Altare', 'Altare', 'Altare', 'Altare',
      'Recluta di Leva', 'Recluta di Leva', 'Recluta di Leva', 'Recluta di Leva',
      'Scudiero Rovinato', 'Scudiero Rovinato', 'Scudiero Rovinato', 'Scudiero Rovinato',
      'Segugio Randagio', 'Segugio Randagio', 'Segugio Randagio', 'Segugio Randagio',
      'Sentinella delle Mura', 'Sentinella delle Mura', 'Sentinella delle Mura', 'Sentinella delle Mura',
      'Mercenario Veterano', 'Mercenario Veterano', 'Mercenario Veterano', 'Mercenario Veterano',
      'Giavellottiere Cieco', 'Giavellottiere Cieco', 'Giavellottiere Cieco', 'Giavellottiere Cieco',
      'Esploratore delle Cripte', 'Esploratore delle Cripte', 'Esploratore delle Cripte', 'Esploratore delle Cripte',
      'Frantumare la Pietra', 'Frantumare la Pietra', 'Frantumare la Pietra', 'Frantumare la Pietra',
      'Marcia Forzata', 'Marcia Forzata', 'Marcia Forzata', 'Marcia Forzata'
    ];`);

if (!html.includes(oldDefaultBaseDeck)) {
  console.error("Could not find oldDefaultBaseDeck in index.html");
  process.exit(1);
}
html = html.replace(oldDefaultBaseDeck, newDefaultBaseDeck);

// 2. Update ensureDeckStandardCards to fill up to 40 cards
const oldEnsureDeck = toSystemLineBreak(`    function ensureDeckStandardCards(deck) {
      if (!deck || !Array.isArray(deck.cards)) return [...defaultBaseDeck];
      // Formato Standard: minimo 30 carte, massimo 40 carte
      if (deck.cards.length >= 30 && deck.cards.length <= 40) return [...deck.cards];
      if (deck.cards.length > 40) return deck.cards.slice(0, 40);
      const cards = [...deck.cards];
      for (const c of defaultBaseDeck) {
        if (cards.length >= 30) break;
        const count = cards.filter(x => x === c).length;
        if (count < 4) cards.push(c);
      }
      return cards;
    }
    const ensureDeck30Cards = ensureDeckStandardCards;`);

const newEnsureDeck = toSystemLineBreak(`    function ensureDeckStandardCards(deck) {
      if (!deck || !Array.isArray(deck.cards)) return [...defaultBaseDeck];
      // Formato Standard: minimo 30 carte, massimo 40 carte (riempimento fino a 40)
      if (deck.cards.length >= 40) return deck.cards.slice(0, 40);
      const cards = [...deck.cards];
      for (const c of defaultBaseDeck) {
        if (cards.length >= 40) break;
        const count = cards.filter(x => x === c).length;
        if (count < 4) cards.push(c);
      }
      return cards;
    }
    const ensureDeck30Cards = ensureDeckStandardCards;
    const ensureDeck40Cards = ensureDeckStandardCards;`);

if (!html.includes(oldEnsureDeck)) {
  console.error("Could not find oldEnsureDeck in index.html");
  process.exit(1);
}
html = html.replace(oldEnsureDeck, newEnsureDeck);

// 3. Update state.decks['Mazzo Base'] auto-migration from < 30 to < 40
const oldMigration = toSystemLineBreak(`if (!state.decks['Mazzo Base'] || !Array.isArray(state.decks['Mazzo Base'].cards) || state.decks['Mazzo Base'].cards.length < 30) {
        state.decks['Mazzo Base'] = { commanderId: 'valeria', cards: [...defaultBaseDeck] };
      }`);

const newMigration = toSystemLineBreak(`if (!state.decks['Mazzo Base'] || !Array.isArray(state.decks['Mazzo Base'].cards) || state.decks['Mazzo Base'].cards.length < 40) {
        state.decks['Mazzo Base'] = { commanderId: 'valeria', cards: [...defaultBaseDeck] };
      }`);

if (!html.includes(oldMigration)) {
  console.error("Could not find oldMigration in index.html");
  process.exit(1);
}
html = html.replace(oldMigration, newMigration);

// 4. Update tray footer actions with clearCurrentDeck button
const oldTrayFooter = toSystemLineBreak(`          <div class="tray-footer-actions">
            <button class="btn btn-gold" style="padding: 6px; font-weight: 800;" onclick="autoCompleteDeck()" title="Riempi strategicamente il grimorio fino a 40 carte con carte conformi e sinergiche">✨ Autocompleta (40 Carte)</button>
            <button class="btn-arena-done" onclick="finishDeckBuilding()">SALVA MAZZO</button>
          </div>`);

const newTrayFooter = toSystemLineBreak(`          <div class="tray-footer-actions">
            <button class="btn btn-gold" style="padding: 6px; font-weight: 800;" onclick="autoCompleteDeck()" title="Costruisci o completa strategicamente il grimorio fino a 40 carte conformi e sinergiche">✨ Autocompleta (40 Carte)</button>
            <button class="btn btn-tray-minus" style="padding: 6px 10px; font-weight: 700; border-radius: 4px; border: 1px solid var(--border-frame);" onclick="clearCurrentDeck()" title="Svuota tutte le carte dal grimorio">🗑️ Svuota</button>
            <button class="btn-arena-done" onclick="finishDeckBuilding()">SALVA MAZZO</button>
          </div>`);

if (!html.includes(oldTrayFooter)) {
  console.error("Could not find oldTrayFooter in index.html");
  process.exit(1);
}
html = html.replace(oldTrayFooter, newTrayFooter);

// 5. Update localization around btnAutoComplete
const oldLocalization = toSystemLineBreak(`      const btnAutoComplete = document.querySelector('.tray-footer-actions button.btn-gold');
      if (btnAutoComplete) btnAutoComplete.textContent = isEn ? '✨ Auto-Complete (40 Cards)' : '✨ Autocompleta (40 Carte)';
      const btnSaveDeck = document.querySelector('.tray-footer-actions button.btn-arena-done');`);

const newLocalization = toSystemLineBreak(`      const btnAutoComplete = document.querySelector('.tray-footer-actions button.btn-gold');
      if (btnAutoComplete) btnAutoComplete.textContent = isEn ? '✨ Auto-Build (40 Cards)' : '✨ Autocompleta (40 Carte)';
      const btnClearDeck = document.querySelector('.tray-footer-actions button.btn-tray-minus');
      if (btnClearDeck) btnClearDeck.textContent = isEn ? '🗑️ Clear' : '🗑️ Svuota';
      const btnSaveDeck = document.querySelector('.tray-footer-actions button.btn-arena-done');`);

if (!html.includes(oldLocalization)) {
  console.error("Could not find oldLocalization in index.html");
  process.exit(1);
}
html = html.replace(oldLocalization, newLocalization);

// 6. Add clearCurrentDeck function before removeCard
const oldRemoveCard = toSystemLineBreak(`    function removeCard(id) {`);
const newRemoveCard = toSystemLineBreak(`    function clearCurrentDeck() {
      const deck = userState.decks[userState.activeDeckName];
      if (!deck || !Array.isArray(deck.cards) || deck.cards.length === 0) return;
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      if (confirm(isEn ? "Are you sure you want to clear all cards from this deck?" : "Sei sicuro di voler svuotare tutte le carte da questo grimorio?")) {
        deck.cards = [];
        renderDeckBuilder();
        saveCloudState();
        showToast(isEn ? "Deck cleared!" : "Grimorio svuotato!");
      }
    }

    function removeCard(id) {`);

if (!html.includes(oldRemoveCard)) {
  console.error("Could not find oldRemoveCard in index.html");
  process.exit(1);
}
html = html.replace(oldRemoveCard, newRemoveCard);

// 7. Update renderTray badge text
const oldTrayBadge = toSystemLineBreak(`      if (hasIllegal) {
        count.textContent = isEn ? \`\${deck.cards.length}/40 (Illegal Faction!)\` : \`\${deck.cards.length}/40 (Fazione Errata!)\`;
        count.className = 'tray-card-counter invalid';
      } else {
        count.textContent = \`\${deck.cards.length}/40 (min 30)\`;
        count.className = \`tray-card-counter \${isValid ? 'valid' : 'invalid'}\`;
      }`);

const newTrayBadge = toSystemLineBreak(`      if (hasIllegal) {
        count.textContent = isEn ? \`\${deck.cards.length}/40 (Illegal Faction!)\` : \`\${deck.cards.length}/40 (Fazione Errata!)\`;
        count.className = 'tray-card-counter invalid';
      } else if (deck.cards.length === 40) {
        count.textContent = isEn ? '40/40 (Complete)' : '40/40 (Completo)';
        count.className = 'tray-card-counter valid';
      } else {
        count.textContent = \`\${deck.cards.length}/40\`;
        count.className = \`tray-card-counter \${isValid ? 'valid' : 'invalid'}\`;
      }`);

if (!html.includes(oldTrayBadge)) {
  console.error("Could not find oldTrayBadge in index.html");
  process.exit(1);
}
html = html.replace(oldTrayBadge, newTrayBadge);

// 8. Update autoCompleteDeck implementation
const oldAutoCompleteDeck = toSystemLineBreak(`    function autoCompleteDeck() {
      const deck = userState.decks[userState.activeDeckName];
      if (!deck) return;
      const comm = COMMANDERS[deck.commanderId] || COMMANDERS['valeria'];
      const commFaction = comm ? comm.faction : 'Neutral';
      const targetCount = 40;

      if (deck.cards.length >= targetCount) {
        return showToast("Il grimorio ha già raggiunto le 40 carte massime consentite!");
      }

      const getAvailableCopies = (cardId) => {
        const c = CARDS_DB[cardId];
        if (!c) return 0;
        const isAlpha = (c.set === 0 || c.set === 'α');
        if (isAlpha) return 4;
        return Math.min(4, (userState.collection && userState.collection[cardId]) || 0);
      };

      // Punteggio tattico per carta in base a comandante, fazione, rarità, statistiche ed archetipi
      const scoreCard = (card) => {
        let score = 10;
        if (card.faction === commFaction) score += 15;
        else if (card.faction === 'Neutral') score += 5;
        else return -999;

        if (card.rarity === 'mythic') score += 10;
        else if (card.rarity === 'rare') score += 7;
        else if (card.rarity === 'uncommon') score += 4;

        if (card.type === 'unit') {
          const att = card.att || 0;
          const hp = card.hp || 0;
          const cost = card.cost || 1;
          score += (att * 1.8 + hp * 1.2) - (cost * 1.8);
          if (card.slancio) score += 4;
          if (card.move === 'knight') score += 3;
          if (card.range && card.range > 1) score += 4;
        }

        const desc = (card.desc || '').toLowerCase();
        const name = (card.name || '').toLowerCase();

        if (commFaction === 'Ferro') {
          if (desc.includes('armatura') || desc.includes('presidio') || desc.includes('muro') || desc.includes('difesa') || desc.includes('copertura') || desc.includes('scudo')) score += 8;
          if (card.type === 'altar' && (name.includes('ferro') || name.includes('fortezza') || name.includes('pietra'))) score += 12;
        } else if (commFaction === 'Ceneri') {
          if (desc.includes('sangue') || desc.includes('cimitero') || desc.includes('morte') || desc.includes('sacrifica') || desc.includes('spirito')) score += 8;
          if (card.bloodCost && card.bloodCost > 0) score += 5;
          if (card.type === 'altar' && (name.includes('sangue') || name.includes('cenere') || name.includes('ossario'))) score += 12;
        } else if (commFaction === 'Marea') {
          if (desc.includes('spinta') || desc.includes('spinge') || desc.includes('urto') || desc.includes('trascin') || desc.includes('attira') || desc.includes('marea') || desc.includes('balzo')) score += 8;
          if (card.type === 'altar' && (name.includes('marea') || name.includes('abissi') || name.includes('vortice'))) score += 12;
        } else if (commFaction === 'Silenzio') {
          if (desc.includes('tassa') || desc.includes('silenzio') || desc.includes('confisca') || desc.includes('scudo') || desc.includes('legge') || desc.includes('blocca')) score += 8;
          if (card.type === 'altar' && (name.includes('silenzio') || name.includes('legge') || name.includes('giudizio'))) score += 12;
        } else if (commFaction === 'Forgia') {
          if (desc.includes('automa') || desc.includes('forgia') || desc.includes('scoria') || desc.includes('metallo') || desc.includes('fuoco') || desc.includes('incendio')) score += 8;
          if (card.type === 'altar' && (name.includes('forgia') || name.includes('magma') || name.includes('fiamma'))) score += 12;
        }

        return score;
      };

      const eligibleCards = Object.values(CARDS_DB).filter(c => {
        if (!c || !c.id) return false;
        if (c.faction !== commFaction && c.faction !== 'Neutral') return false;
        return getAvailableCopies(c.id) > 0;
      });

      eligibleCards.sort((a, b) => scoreCard(b) - scoreCard(a));

      const getCounts = (cards) => {
        let altars = 0, units1 = 0, units2 = 0, units3Plus = 0, spells = 0;
        cards.forEach(id => {
          const c = CARDS_DB[id];
          if (!c) return;
          if (c.type === 'altar') altars++;
          else if (c.type === 'unit') {
            if (c.cost <= 1) units1++;
            else if (c.cost === 2) units2++;
            else units3Plus++;
          } else if (c.type === 'spell' || c.type === 'reaction') {
            spells++;
          }
        });
        return { altars, units1, units2, units3Plus, spells };
      };

      const tryAdd = (predicate, quota, maxCopiesPerCard = 2) => {
        for (const card of eligibleCards) {
          if (deck.cards.length >= targetCount) break;
          if (!predicate(card)) continue;
          const inDeck = deck.cards.filter(id => id === card.id).length;
          const available = getAvailableCopies(card.id);
          const cap = Math.min(maxCopiesPerCard, available);
          const canAdd = Math.min(quota, cap - inDeck);
          for (let k = 0; k < canAdd; k++) {
            deck.cards.push(card.id);
            quota--;
          }
          if (quota <= 0) break;
        }
      };

      // 1. Quota 4 Altari per rampa territoriale
      let counts = getCounts(deck.cards);
      if (counts.altars < 4) {
        tryAdd(c => c.type === 'altar', 4 - counts.altars);
      }

      // 2. Presidio Early Game: Unità Costo 1 (~10)
      counts = getCounts(deck.cards);
      if (counts.units1 < 10) {
        tryAdd(c => c.type === 'unit' && (c.cost <= 1), 10 - counts.units1);
      }

      // 3. Spina Dorsale Mid-Range: Unità Costo 2 (~13)
      counts = getCounts(deck.cards);
      if (counts.units2 < 13) {
        tryAdd(c => c.type === 'unit' && c.cost === 2, 13 - counts.units2);
      }

      // 4. Finitori Pesanti & Colossi: Unità Costo 3+ (~7)
      counts = getCounts(deck.cards);
      if (counts.units3Plus < 7) {
        tryAdd(c => c.type === 'unit' && c.cost >= 3, 7 - counts.units3Plus);
      }

      // 5. Sortilegi & Reazioni di Rimozione/Controllo (~6)
      counts = getCounts(deck.cards);
      if (counts.spells < 6) {
        tryAdd(c => (c.type === 'spell' || c.type === 'reaction'), 6 - counts.spells);
      }

      // 6. Riempi le posizioni rimanenti fino a rigorosamente 40 carte
      for (let maxCap of [2, 4]) {
        while (deck.cards.length < targetCount) {
          let added = false;
          for (const card of eligibleCards) {
            if (deck.cards.length >= targetCount) break;
            const inDeck = deck.cards.filter(id => id === card.id).length;
            const available = getAvailableCopies(card.id);
            const cap = Math.min(maxCap, available);
            if (inDeck < cap) {
              deck.cards.push(card.id);
              added = true;
              break;
            }
          }
          if (!added) break;
        }
      }

      renderDeckBuilder();
      saveCloudState();
      showToast(\`✨ Grimorio completato professionalmente a 40 carte con sinergie \${commFaction}!\`);
    }`);

const newAutoCompleteDeck = toSystemLineBreak(`    function autoCompleteDeck(forceRebuild = false) {
      const deck = userState.decks[userState.activeDeckName];
      if (!deck) return;
      const comm = COMMANDERS[deck.commanderId] || COMMANDERS['valeria'];
      const commFaction = comm ? comm.faction : 'Neutral';
      const targetCount = 40;
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');

      if (deck.cards.length >= targetCount && !forceRebuild) {
        const hasIllegal = deck.cards.some(id => {
          const c = CARDS_DB[id];
          return c && c.faction !== commFaction && c.faction !== 'Neutral';
        });
        if (!hasIllegal) {
          const confirmRebuild = confirm(isEn 
            ? \`The deck already has \${deck.cards.length} cards! Do you want to rebuild it from scratch with 40 optimal synergistic cards for \${comm.name} (\${commFaction})?\`
            : \`Il grimorio ha già \${deck.cards.length} carte! Vuoi ricostruirlo da zero con 40 carte sinergiche per \${comm.name} (\${commFaction})?\`);
          if (!confirmRebuild) return;
          deck.cards = [];
        } else {
          deck.cards = deck.cards.filter(id => {
            const c = CARDS_DB[id];
            return c && (c.faction === commFaction || c.faction === 'Neutral');
          });
        }
      } else if (forceRebuild) {
        deck.cards = [];
      } else {
        deck.cards = deck.cards.filter(id => {
          const c = CARDS_DB[id];
          return c && (c.faction === commFaction || c.faction === 'Neutral');
        });
      }

      const getAvailableCopies = (cardId) => {
        const c = CARDS_DB[cardId];
        if (!c) return 0;
        const isAlpha = (c.set === 0 || c.set === 'α');
        if (isAlpha) return 4;
        return Math.min(4, (userState.collection && userState.collection[cardId]) || 0);
      };

      // Punteggio tattico per carta in base a comandante, fazione, rarità, statistiche ed archetipi
      const scoreCard = (card) => {
        let score = 10;
        if (card.faction === commFaction) score += 18;
        else if (card.faction === 'Neutral') score += 5;
        else return -999;

        if (card.rarity === 'mythic') score += 10;
        else if (card.rarity === 'rare') score += 7;
        else if (card.rarity === 'uncommon') score += 4;

        if (card.type === 'unit') {
          const att = card.att || 0;
          const hp = card.hp || 0;
          const cost = card.cost || 1;
          score += (att * 1.8 + hp * 1.2) - (cost * 1.8);
          if (card.slancio) score += 4;
          if (card.move === 'knight') score += 3;
          if (card.range && card.range > 1) score += 4;
        }

        const desc = (card.desc || '').toLowerCase();
        const name = (card.name || '').toLowerCase();

        if (commFaction === 'Ferro') {
          if (desc.includes('armatura') || desc.includes('presidio') || desc.includes('muro') || desc.includes('difesa') || desc.includes('copertura') || desc.includes('scudo')) score += 8;
          if (card.type === 'altar' && (name.includes('ferro') || name.includes('fortezza') || name.includes('pietra') || name.includes('granito'))) score += 12;
        } else if (commFaction === 'Ceneri') {
          if (desc.includes('sangue') || desc.includes('cimitero') || desc.includes('morte') || desc.includes('sacrifica') || desc.includes('spirito')) score += 8;
          if (card.bloodCost && card.bloodCost > 0) score += 5;
          if (card.type === 'altar' && (name.includes('sangue') || name.includes('cenere') || name.includes('ossario') || name.includes('sepolcro'))) score += 12;
        } else if (commFaction === 'Marea') {
          if (desc.includes('spinta') || desc.includes('spinge') || desc.includes('urto') || desc.includes('trascin') || desc.includes('attira') || desc.includes('marea') || desc.includes('balzo')) score += 8;
          if (card.type === 'altar' && (name.includes('marea') || name.includes('abissi') || name.includes('vortice') || name.includes('condotto'))) score += 12;
        } else if (commFaction === 'Silenzio') {
          if (desc.includes('tassa') || desc.includes('silenzio') || desc.includes('confisca') || desc.includes('scudo') || desc.includes('legge') || desc.includes('blocca')) score += 8;
          if (card.type === 'altar' && (name.includes('silenzio') || name.includes('legge') || name.includes('giudizio') || name.includes('decima'))) score += 12;
        } else if (commFaction === 'Forgia') {
          if (desc.includes('automa') || desc.includes('forgia') || desc.includes('scoria') || desc.includes('metallo') || desc.includes('fuoco') || desc.includes('incendio')) score += 8;
          if (card.type === 'altar' && (name.includes('forgia') || name.includes('magma') || name.includes('fiamma') || name.includes('fornace'))) score += 12;
        }

        return score;
      };

      const eligibleCards = Object.values(CARDS_DB).filter(c => {
        if (!c || !c.id) return false;
        if (c.faction !== commFaction && c.faction !== 'Neutral') return false;
        return getAvailableCopies(c.id) > 0;
      });

      // Ordina per preferenza fazione comandante e sinergie
      eligibleCards.sort((a, b) => {
        const aFav = (a.faction === commFaction ? 100 : 0);
        const bFav = (b.faction === commFaction ? 100 : 0);
        return (scoreCard(b) + bFav) - (scoreCard(a) + aFav);
      });

      const getCounts = (cards) => {
        let altars = 0, units1 = 0, units2 = 0, units3Plus = 0, spells = 0;
        cards.forEach(id => {
          const c = CARDS_DB[id];
          if (!c) return;
          if (c.type === 'altar') altars++;
          else if (c.type === 'unit') {
            if (c.cost <= 1) units1++;
            else if (c.cost === 2) units2++;
            else units3Plus++;
          } else if (c.type === 'spell' || c.type === 'reaction') {
            spells++;
          }
        });
        return { altars, units1, units2, units3Plus, spells };
      };

      const tryAdd = (predicate, quota, maxCopiesPerCard = 2) => {
        for (const card of eligibleCards) {
          if (deck.cards.length >= targetCount) break;
          if (!predicate(card)) continue;
          const inDeck = deck.cards.filter(id => id === card.id).length;
          const available = getAvailableCopies(card.id);
          const cap = Math.min(maxCopiesPerCard, available);
          const canAdd = Math.min(quota, cap - inDeck);
          for (let k = 0; k < canAdd; k++) {
            deck.cards.push(card.id);
            quota--;
          }
          if (quota <= 0) break;
        }
      };

      // 1. Quota 4 Altari per rampa territoriale
      let counts = getCounts(deck.cards);
      if (counts.altars < 4) {
        tryAdd(c => c.type === 'altar', 4 - counts.altars);
      }

      // 2. Presidio Early Game: Unità Costo 1 (~10)
      counts = getCounts(deck.cards);
      if (counts.units1 < 10) {
        tryAdd(c => c.type === 'unit' && (c.cost <= 1), 10 - counts.units1);
      }

      // 3. Spina Dorsale Mid-Range: Unità Costo 2 (~13)
      counts = getCounts(deck.cards);
      if (counts.units2 < 13) {
        tryAdd(c => c.type === 'unit' && c.cost === 2, 13 - counts.units2);
      }

      // 4. Finitori Pesanti & Colossi: Unità Costo 3+ (~7)
      counts = getCounts(deck.cards);
      if (counts.units3Plus < 7) {
        tryAdd(c => c.type === 'unit' && c.cost >= 3, 7 - counts.units3Plus);
      }

      // 5. Sortilegi & Reazioni di Rimozione/Controllo (~6)
      counts = getCounts(deck.cards);
      if (counts.spells < 6) {
        tryAdd(c => (c.type === 'spell' || c.type === 'reaction'), 6 - counts.spells);
      }

      // 6. Riempi le posizioni rimanenti fino a rigorosamente 40 carte
      for (let maxCap of [2, 3, 4]) {
        while (deck.cards.length < targetCount) {
          let added = false;
          for (const card of eligibleCards) {
            if (deck.cards.length >= targetCount) break;
            const inDeck = deck.cards.filter(id => id === card.id).length;
            const available = getAvailableCopies(card.id);
            const cap = Math.min(maxCap, available);
            if (inDeck < cap) {
              deck.cards.push(card.id);
              added = true;
              break;
            }
          }
          if (!added) break;
        }
      }

      // 7. Fallback finale assoluto: se il grimorio non ha ancora 40 carte, usa defaultBaseDeck fino a 40
      if (deck.cards.length < targetCount) {
        for (const c of defaultBaseDeck) {
          if (deck.cards.length >= targetCount) break;
          const count = deck.cards.filter(x => x === c).length;
          if (count < 4) deck.cards.push(c);
        }
      }

      renderDeckBuilder();
      saveCloudState();
      showToast(isEn ? \`✨ Deck successfully auto-built to 40 cards with \${commFaction} synergies!\` : \`✨ Grimorio completato professionalmente a 40 carte con sinergie \${commFaction}!\`);
    }`);

if (!html.includes(oldAutoCompleteDeck)) {
  console.error("Could not find oldAutoCompleteDeck in index.html");
  process.exit(1);
}
html = html.replace(oldAutoCompleteDeck, newAutoCompleteDeck);

// Write both index.html and crownfall.html in lockstep
fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log("Successfully updated index.html and crownfall.html with 100% parity!");
