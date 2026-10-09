import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# 1. Update renderGroupedCards
rgc_old = """    function renderGroupedCards(cardIds, containerEl, isGraveyard) {
      containerEl.innerHTML = '';
      if (!cardIds || cardIds.length === 0) {
        containerEl.innerHTML = `
          <div class="bpm-empty-msg">
            ${isGraveyard ? '🪦 Nessuna carta ancora nel Cimitero. La polvere del conflitto deve ancora posarsi.' : '📚 Il Grimorio è completamente vuoto! Non ci sono più carte da pescare.'}
          </div>
        `;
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
        containerEl.innerHTML = `
          <div class="bpm-empty-msg">Nessuna carta corrisponde ai filtri selezionati.</div>
        `;
        return;
      }

      items.sort((a, b) => (a.card.cost - b.card.cost) || a.card.name.localeCompare(b.card.name));

      items.forEach(item => {
        const c = item.card;
        const r = c.rarity || 'common';
        const typeLabel = c.type === 'unit' ? 'Miniatura' : (c.type === 'altar' ? 'Altare' : (c.type === 'reaction' ? 'Reazione' : 'Magia'));
        const ptStr = c.type === 'unit' ? `${c.att !== undefined ? c.att : 1}/${c.hp !== undefined ? c.hp : 1}` : (c.type === 'altar' ? `${c.hp || 5} PV` : '');

        const chip = document.createElement('div');
        chip.className = `bpm-card-chip rarity-${r}`;
        chip.style.borderLeft = `4px solid var(--rarity-${r})`;

        chip.onmouseenter = (e) => showHoverCard(c, e);
        chip.onmousemove = (e) => updateHoverCardPos(e);
        chip.onmouseleave = () => hideHoverCard();

        const costDisplay = (c.bloodCost && c.bloodCost > 0)
          ? `${c.cost ? c.cost + ' ' : ''}<span style="color:#ff7675;">${c.bloodCost}🩸</span>`
          : `<span style="color:var(--mana-cyan); font-weight:bold;">${c.cost !== undefined ? c.cost : 0} 💧</span>`;

        chip.innerHTML = `
          <div class="bpm-chip-header">
            <span class="bpm-chip-cost">${costDisplay}</span>
            <span class="bpm-chip-count-badge ${isGraveyard ? 'grave' : ''}">
              ${item.count}x ${isGraveyard ? 'cadute' : 'rimaste'}
            </span>
          </div>
          <div class="bpm-chip-title" title="${c.name}">
            <span>${c.glyph || '⚔️'}</span> ${c.name}
          </div>
          <div class="bpm-chip-footer">
            <span>${typeLabel}</span>
            <div style="display:flex; gap:6px; align-items:center;">
              <span style="font-family:'Cinzel',serif; font-weight:800; color:var(--gold-primary); font-size:0.7rem;">${c.set || 'α'}</span>
              ${ptStr ? `<span style="font-weight:900; color:#fff;">${ptStr}</span>` : ''}
            </div>
          </div>
        `;

        containerEl.appendChild(chip);
      });
    }"""

rgc_new = """    function renderGroupedCards(cardIds, containerEl, isGraveyard) {
      containerEl.innerHTML = '';
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      if (!cardIds || cardIds.length === 0) {
        const emptyGrave = isEn ? '🪦 No cards in the Graveyard yet. The dust of conflict has yet to settle.' : '🪦 Nessuna carta ancora nel Cimitero. La polvere del conflitto deve ancora posarsi.';
        const emptyDeck = isEn ? '📚 The Grimoire is completely empty! No more cards left to draw.' : '📚 Il Grimorio è completamente vuoto! Non ci sono più carte da pescare.';
        containerEl.innerHTML = `
          <div class="bpm-empty-msg">
            ${isGraveyard ? emptyGrave : emptyDeck}
          </div>
        `;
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
          const dispName = (getCardDisplayName(item.card) || '').toLowerCase();
          const origName = (item.card.name || '').toLowerCase();
          return dispName.includes(currentPileSearchQuery) || origName.includes(currentPileSearchQuery);
        });
      }

      if (items.length === 0) {
        containerEl.innerHTML = `
          <div class="bpm-empty-msg">${isEn ? 'No cards match the selected filters.' : 'Nessuna carta corrisponde ai filtri selezionati.'}</div>
        `;
        return;
      }

      items.sort((a, b) => (a.card.cost - b.card.cost) || (getCardDisplayName(a.card) || '').localeCompare(getCardDisplayName(b.card) || ''));

      items.forEach(item => {
        const c = item.card;
        const r = c.rarity || 'common';
        const cardName = getCardDisplayName(c);
        const typeLabels = isEn ? {
          'unit': 'Miniature',
          'altar': 'Altar',
          'reaction': 'Reaction',
          'spell': 'Spell'
        } : {
          'unit': 'Miniatura',
          'altar': 'Altare',
          'reaction': 'Reazione',
          'spell': 'Magia'
        };
        const typeLabel = typeLabels[c.type] || c.type || 'Card';
        const ptStr = c.type === 'unit' ? `${c.att !== undefined ? c.att : 1}/${c.hp !== undefined ? c.hp : 1}` : (c.type === 'altar' ? `${c.hp || 5} ${isEn ? 'HP' : 'PV'}` : '');

        const chip = document.createElement('div');
        chip.className = `bpm-card-chip rarity-${r}`;
        chip.style.borderLeft = `4px solid var(--rarity-${r})`;

        chip.onmouseenter = (e) => showHoverCard(c, e);
        chip.onmousemove = (e) => updateHoverCardPos(e);
        chip.onmouseleave = () => hideHoverCard();

        const costDisplay = (c.bloodCost && c.bloodCost > 0)
          ? `${c.cost ? c.cost + ' ' : ''}<span style="color:#ff7675;">${c.bloodCost}🩸</span>`
          : `<span style="color:var(--mana-cyan); font-weight:bold;">${c.cost !== undefined ? c.cost : 0} 💧</span>`;

        const countBadgeText = isEn
          ? `${item.count}x ${isGraveyard ? 'fallen' : 'remaining'}`
          : `${item.count}x ${isGraveyard ? 'cadute' : 'rimaste'}`;

        chip.innerHTML = `
          <div class="bpm-chip-header">
            <span class="bpm-chip-cost">${costDisplay}</span>
            <span class="bpm-chip-count-badge ${isGraveyard ? 'grave' : ''}">
              ${countBadgeText}
            </span>
          </div>
          <div class="bpm-chip-title" title="${cardName}">
            <span>${c.glyph || '⚔️'}</span> ${cardName}
          </div>
          <div class="bpm-chip-footer">
            <span>${typeLabel}</span>
            <div style="display:flex; gap:6px; align-items:center;">
              <span style="font-family:'Cinzel',serif; font-weight:800; color:var(--gold-primary); font-size:0.7rem;">${c.set || 'α'}</span>
              ${ptStr ? `<span style="font-weight:900; color:#fff;">${ptStr}</span>` : ''}
            </div>
          </div>
        `;

        containerEl.appendChild(chip);
      });
    }"""

# Normalize CRLF
rgc_old_norm = rgc_old.replace('\r\n', '\n')
html_norm = html.replace('\r\n', '\n')

if rgc_old_norm not in html_norm:
    print('Error: rgc_old_norm not found in html!')
    sys.exit(1)

html_norm = html_norm.replace(rgc_old_norm, rgc_new.replace('\r\n', '\n'))
print('Replaced renderGroupedCards successfully!')

# 2. Add translateLog and update addLog
addlog_old = """    function addLog(msg, type = 'sys') {
      const timeStr = new Date().toLocaleTimeString().slice(3);
      const text = msg.startsWith('[') ? `[${timeStr}] ${msg}` : `[${timeStr}] ${msg}`;
      battleLogs.push(text);
      const container = document.getElementById('log-entries');
      if (container) {
        const l = document.createElement('div');
        l.className = `log-item-${type}`;
        l.textContent = text;
        container.appendChild(l);
        container.scrollTop = container.scrollHeight;
      }
    }"""

addlog_new = """    function translateLog(msg) {
      if (!msg || typeof msg !== 'string') return msg;
      if (typeof currentLanguage === 'undefined' || currentLanguage !== 'en') return msg;
      let s = msg;
      const logMap = [
        [/--- INIZIO BATTAGLIA \(Turno P1\) ---/i, "--- BATTLE COMMENCED (Turn: P1) ---"],
        [/Nuova battaglia avviata:\s*Single Player vs IA/i, "New battle initiated: Single Player vs AI"],
        [/Nuova battaglia avviata:\s*Multiplayer P2P\s*\[([^\]]+)\]/i, "New battle initiated: Multiplayer P2P [$1]"],
        [/piazza Comandante su cella/i, "places Commander on tile"],
        [/avanza di 1 casella con/i, "advances 1 tile with"],
        [/BATTAGLIA CONCLUSA:\s*(.+) si è arreso!/i, "BATTLE CONCLUDED: $1 surrendered!"],
        [/RESA:\s*(.+) ha abbandonato la battaglia!/i, "SURRENDER: $1 abandoned the battle!"],
        [/\[Movimento\] -> \[Cella (\d+) ➔ (\d+)\] = \[Successo \(Azioni rimaste: (\d+)\)\]/i, "[Movement] -> [Tile $1 ➔ $2] = [Success (Actions remaining: $3)]"],
        [/Esaurimento Mazzo \(Deck-Out\)/i, "Deck-Out (Fatigue)"],
        [/Danno Affaticamento/i, "Fatigue Damage"],
        [/Danno Vitale/i, "Life Damage"],
        [/PV residui:/i, "Remaining HP:"],
        [/Pescata/i, "Draw"],
        [/Mano Piena \(6\/6\)\] = \[Pescata Ignorata \(Limite Mano Raggiunto\)\]/i, "Hand Full (6/6)] = [Draw Skipped (Max Hand Size)]"],
        [/1 Carta Pescata/i, "1 Card Drawn"],
        [/Sortilegio:\s*([^\]]+)\] -> \[Cella (\d+)\] = \[Lanciato\]/i, "Spell: $1] -> [Tile $2] = [Cast]"],
        [/fallito:/i, "failed:"],
        [/inefficace:/i, "ineffective:"],
        [/polverizza istantaneamente/i, "instantly pulverizes"],
        [/pesca (\d+) carte!/i, "draws $1 cards!"],
        [/pesca 3 carte e rigenera 4 PV al Comandante!/i, "draws 3 cards and restores 4 HP to Commander!"],
        [/Patto della Pira:\s*-2 PV Comandante,\s*\+3 Sangue e \+1 Azione Tattica!/i, "Pact of the Pyre: -2 Commander HP, +3 Blood and +1 Tactical Action!"],
        [/Vortice Temporale:\s*\+1 Azione Tattica per (.+)!/i, "Temporal Vortex: +1 Tactical Action for $1!"],
        [/Scudo d'Ossidiana:\s*Comandante curato di 3 PV e protetto da Scudo Totale!/i, "Obsidian Shield: Commander healed 3 HP and protected by Total Shield!"],
        [/Muraglia di Scudi:\s*tutte le unità alleate ottengono \+1 armatura per 1 round!/i, "Shield Wall: all allied units gain +1 armor for 1 round!"],
        [/Tempra d'Acciaio:\s*\+1 armatura permanente a (.+) \(Armatura:\s*(\d+)\)!/i, "Steel Tempering: +1 permanent armor to $1 (Armor: $2)!"],
        [/Tempra d'Ossidiana:\s*\+2 armatura temporanea a (.+)!/i, "Obsidian Tempering: +2 temporary armor to $1!"],
        [/Bolla Sfasante:\s*(.+) è immune ai danni fisici per 1 turno!/i, "Phasing Bubble: $1 is immune to physical damage for 1 turn!"],
        [/Fendenti Incrociati attivo:\s*\+2 danni extra da Flanking in questo turno!/i, "Cross Cleaves active: +2 bonus Flanking damage this turn!"],
        [/Offerta Funebre sacrifica (.+):\s*\+3 Sangue e 1 carta pescata!/i, "Funerary Offering sacrifices $1: +3 Blood and 1 card drawn!"],
        [/Offerta d'Ossa sacrifica (.+):\s*\+2 Sangue e 2 carte pescate!/i, "Bone Offering sacrifices $1: +2 Blood and 2 cards drawn!"],
        [/Bastione Spezzato demolisce (.+):\s*\+2 carte pescate!/i, "Broken Bastion demolishes $1: +2 cards drawn!"],
        [/Festino Macabro sacrifica (\d+) pedine minori \(\+\s*(\d+) PV al Comandante\)!/i, "Macabre Feast sacrifices $1 lesser pieces (+ $2 HP to Commander)!"],
        [/Editto di Confisca:\s*(.+) subirà -1 Mana al prossimo turno!/i, "Edict of Confiscation: $1 will suffer -1 Mana next turn!"],
        [/Sigillo di Confisca ruba (\d+) Sangue e infligge (\d+) danni al Comandante avversario!/i, "Seal of Confiscation steals $1 Blood and deals $2 damage to enemy Commander!"],
        [/Sigillo di Confisca ruba 2 Sangue all'avversario!/i, "Seal of Confiscation steals 2 Blood from opponent!"],
        [/Confisca Totale:\s*prosciugati (\d+) Sangue nemico \(\+\s*(\d+) PV al Comandante\)!/i, "Total Confiscation: drained $1 enemy Blood (+ $2 HP to Commander)!"],
        [/ottiene \+(\d+) PV da Genio del Geniere/i, "gains +$1 HP from Engineer's Genius"],
        [/Rinforzo dei Plinti ripristina (\d+) PV a (.+)!/i, "Plinth Reinforcement restores $1 HP to $2!"],
        [/Riparazione di Garek ripristina (\d+) PV a (.+)!/i, "Garek's Repair restores $1 HP to $2!"],
        [/Saldata d'Urgenza ripristina (\d+) PV a (.+)!/i, "Emergency Weld restores $1 HP to $2!"],
        [/Marcia Forzata rinvigorisce (.+) \(\+2 PV\)/i, "Forced March invigorates $1 (+2 HP)"],
        [/subisce (\d+) danni da Salasso Crudele/i, "takes $1 damage from Cruel Bloodletting"],
        [/Castigo della Legge punisce (.+) \(-4 PV, nessun Sangue concesso\)!/i, "Retribution of the Law punishes $1 (-4 HP, no Blood granted)!"],
        [/ha usato il Rito d'Armi Supremo/i, "unleashed Supreme Weapon Rite"],
        [/ha scatenato/i, "unleashed"],
        [/infligge (\d+) danni ad area/i, "deals $1 area damage"],
        [/subisce (\d+) danni da contrattacco/i, "takes $1 counterattack damage"],
        [/subisce (\d+) danni/i, "takes $1 damage"],
        [/infligge (\d+) danni/i, "deals $1 damage"],
        [/è stato distrutto/i, "was destroyed"],
        [/è stata distrutta/i, "was destroyed"]
      ];
      for (const [re, repl] of logMap) {
        if (re.test(s)) s = s.replace(re, repl);
      }
      return s;
    }

    function addLog(msg, type = 'sys') {
      msg = translateLog(msg);
      const timeStr = new Date().toLocaleTimeString().slice(3);
      const text = msg.startsWith('[') ? `[${timeStr}] ${msg}` : `[${timeStr}] ${msg}`;
      battleLogs.push(text);
      const container = document.getElementById('log-entries');
      if (container) {
        const l = document.createElement('div');
        l.className = `log-item-${type}`;
        l.textContent = text;
        container.appendChild(l);
        container.scrollTop = container.scrollHeight;
      }
    }"""

addlog_old_norm = addlog_old.replace('\r\n', '\n')
if addlog_old_norm not in html_norm:
    print('Error: addlog_old_norm not found in html!')
    sys.exit(1)

html_norm = html_norm.replace(addlog_old_norm, addlog_new.replace('\r\n', '\n'))
print('Replaced addLog with translateLog successfully!')

# 3. Update copyBattleLog
copy_old = 'function copyBattleLog() {\n      navigator.clipboard.writeText(battleLogs.join("\\n")).then(() => showToast("Log copiato!"));\n    }'
copy_new = 'function copyBattleLog() {\n      const isEn = (typeof currentLanguage !== "undefined" && currentLanguage === "en");\n      navigator.clipboard.writeText(battleLogs.join("\\n")).then(() => showToast(isEn ? "Log copied to clipboard!" : "Log copiato!"));\n    }'

if copy_old in html_norm:
    html_norm = html_norm.replace(copy_old, copy_new)
    print('Updated copyBattleLog toast successfully!')

# 4. Update formatCardDesc for English keyword reminders
fcd_old = "    function formatCardDesc(desc) {\n      if (!desc) return '';\n      let res = desc;"
fcd_new = """    function formatCardDesc(desc) {
      if (!desc) return '';
      let res = desc;
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');

      // Converts action and blood notations into emoji ⚡ and 🩸
      res = res.replace(/\\[1\\s*Azione\\]/gi, '[1⚡]');
      res = res.replace(/\\[1\\s*Action\\]/gi, '[1⚡]');
      res = res.replace(/\\bconsuma\\s+(\\d+)\\s*A\\b/gi, 'consuma $1⚡');
      res = res.replace(/\\bconsuma\\s+(\\d+)\\s*S\\b/gi, 'consuma $1🩸');
      res = res.replace(/\\b(\\d+)S,\\s*(\\d+)Az\\b/gi, '$1🩸, $2⚡');

      // Converts markdown *(...)* to <em class="reminder-text">*(...)*</em>
      res = res.replace(/\\*\\(([^)]+)\\)\\*/g, '<em class="reminder-text">*($1)*</em>');

      if (isEn) {
        if (!res.includes('can move and attack')) {
          res = res.replace(/\\bRush\\s*:(?!\\s*<em)/gi, 'Rush <em class="reminder-text">*(can move and attack on the turn it enters the battlefield)*</em>:');
        }
        if (!res.includes('moves and leaps over')) {
          res = res.replace(/\\bL-Leap\\s*:(?!\\s*<em)/gi, 'L-Leap <em class="reminder-text">*(moves and leaps over pieces and obstacles in an L-pattern)*</em>:');
        }
        if (!res.includes('without taking counterattack')) {
          res = res.replace(/\\bReach\\s*:(?!\\s*<em)/gi, 'Reach <em class="reminder-text">*(can strike 2 tiles in a straight line without taking counterattacks)*</em>:');
        }
        if (!res.includes('engaged by an ally')) {
          res = res.replace(/\\bFlanking\\s*:(?!\\s*<em)/gi, 'Flanking <em class="reminder-text">*(deals bonus damage if target is also engaged by an ally)*</em>:');
        }
        if (!res.includes('counterattacks only')) {
          res = res.replace(/\\bGarrison\\s*:(?!\\s*<em)/gi, 'Garrison <em class="reminder-text">*(cannot make active attacks; counterattacks only in melee)*</em>:');
        }
        if (!res.includes('massive damage to enemy Altars')) {
          res = res.replace(/\\bBreach\\s*:(?!\\s*<em)/gi, 'Breach <em class="reminder-text">*(deals massive damage to enemy Altars and Walls)*</em>:');
        }
        if (!res.includes('immune to pushes')) {
          res = res.replace(/\\bMassive\\s*:(?!\\s*<em)/gi, 'Massive <em class="reminder-text">*(immune to pushes and collisions)*</em>:');
        }
        return res;
      }"""

if fcd_old in html_norm:
    html_norm = html_norm.replace(fcd_old, fcd_new)
    print('Updated formatCardDesc for English keyword reminders!')

# Write back to both index.html and crownfall.html
with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html_norm)

with open('crownfall.html', 'w', encoding='utf-8') as f:
    f.write(html_norm)

print('Updated both index.html and crownfall.html successfully!')
