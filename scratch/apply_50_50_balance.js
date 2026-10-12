const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');
const isCrlf = content.includes('\r\n');
const eol = isCrlf ? '\r\n' : '\n';

function normalizeEol(str) {
  return str.replace(/\r\n/g, '\n').replace(/\n/g, eol);
}

// 1. Update COMMANDERS_POOL
const oldPool = normalizeEol(`    const COMMANDERS_POOL = {
      "Valeria": { faction: "Ferro", glyph: "🛡️", shortName: "VALERIA", hp: 36, att: 3, move: "ortho", rite: "Schianto Sismico", bloodCost: 7, desc: "Aura: Alleati e Altari adiacenti subiscono -1 danno; non scavalcabile da balzi a L. Rito (7🩸, 1⚡, max 1/turno): 2 danni ad area e respinta di 1 casella (+1 danno urto)." },
      "Garek": { faction: "Ferro", glyph: "♞", shortName: "GAREK", hp: 41, att: 3, move: "knight", rite: "Ruggito del Bastione", bloodCost: 6, desc: "Aura: Le truppe nemiche adiacenti non possono muoversi. Rito (6🩸, 1⚡, max 1/turno): Ripara 4 PV a un Altare alleato e gli conferisce 2 ATT di contrattacco." },
      "Malakor": { faction: "Ceneri", glyph: "💀", shortName: "MALAKOR", hp: 39, att: 3, move: "omni", rite: "Vincolo di Carne", bloodCost: 5, desc: "Aura: Ottiene 2 Sangue a perdita; evoca truppe adiacenti anche ai propri Altari. Rito (5🩸, 1⚡, max 1/turno): Riflette il 50% dei danni subiti sul bersaglio per 1 round." },
      "Morbida": { faction: "Ceneri", glyph: "🪱", shortName: "MORBIDA", hp: 39, att: 3, move: "diag", rite: "Masticazione", bloodCost: 5, desc: "Aura: I caduti alleati creano Cimiteri (1 danno ai nemici che transitano). Rito (5🩸, 1⚡, max 1/turno): Consuma un Cimitero per infliggere 3 danni diretti a vista." },
      "Vespera": { faction: "Marea", glyph: "🌌", shortName: "VESPERA", hp: 34, att: 3, move: "diag", rite: "Ritorno di Marea", bloodCost: 7, desc: "Aura: Trascina di 1 casella un nemico entro 3 passi a inizio turno. Rito (7🩸, 1⚡, max 1/turno): Spinge un pezzo fino a 3 caselle in linea retta (+2 danni se urta ostacoli)." },
      "Kaelen": { faction: "Marea", glyph: "🌀", shortName: "KAELEN", hp: 35, att: 3, move: "ortho2", rite: "Faglia Gravitazionale", bloodCost: 6, desc: "Aura: Respinge di 1 chi entra adiacente. Rito (6🩸, 1⚡, max 1/turno): Scambia di posizione due unità qualsiasi entro 4 passi." },
      "Aurelius": { faction: "Silenzio", glyph: "⚖️", shortName: "AURELIUS", hp: 40, att: 3, move: "ortho", rite: "Decima di Ferro", bloodCost: 6, desc: "Aura: Chi muore entro 2 caselle da lui non genera Sangue per nessuno. Rito (6🩸, 1⚡, max 1/turno): Se il nemico attacca paga 1 Mana o subisce 2 danni." },
      "Justiciar Kael": { faction: "Silenzio", glyph: "📜", shortName: "J. KAEL", hp: 39, att: 3, move: "ortho", rite: "Sigillo della Legge", bloodCost: 6, desc: "Aura: L'avversario subisce 1 danno diretto se accumula 3+ Sangue in un turno. Rito (6🩸, 1⚡, max 1/turno): Blocca abilità [1⚡] e Riti nemici per 1 turno." },
      "Vulkan": { faction: "Forgia", glyph: "🌋", shortName: "VULKAN", hp: 39, att: 3, move: "ortho", rite: "Altare Semovente", bloodCost: 6, desc: "Aura: Può sacrificare un Altare adiacente per curarsi 4 PV o dare +2/+2 a un automa. Rito (6🩸, 1⚡, max 1/turno): Anima un Altare in truppa 3/5 che attacca subito." },
      "Ignis": { faction: "Forgia", glyph: "🔥", shortName: "IGNIS", hp: 33, att: 3, move: "ortho", rite: "Eruzione di Scorie", bloodCost: 8, desc: "Aura: Guadagna permanentemente +1 ATT ogni volta che cade un Altare alleato. Rito (8🩸, 1⚡, max 1/turno): Sacrifica un Altare per infliggere 3 danni ad area ortogonale." }
    };`);

const newPool = normalizeEol(`    const COMMANDERS_POOL = {
      "Valeria": { faction: "Ferro", glyph: "🛡️", shortName: "VALERIA", hp: 37, att: 3, move: "ortho", rite: "Schianto Sismico", bloodCost: 6, desc: "Aura: Alleati e Altari adiacenti subiscono -1 danno; non scavalcabile da balzi a L. Rito (6🩸, 1⚡, max 1/turno): 2 danni ad area e respinta di 1 casella (+1 danno urto)." },
      "Garek": { faction: "Ferro", glyph: "♞", shortName: "GAREK", hp: 44, att: 3, move: "knight", rite: "Ruggito del Bastione", bloodCost: 6, desc: "Aura: Le truppe nemiche adiacenti non possono muoversi. Rito (6🩸, 1⚡, max 1/turno): Fortifica sé stesso (+3 PV) e infonde un Altare (+4 PV, +2 ATT contrattacco)." },
      "Malakor": { faction: "Ceneri", glyph: "💀", shortName: "MALAKOR", hp: 42, att: 3, move: "omni", rite: "Vincolo di Carne", bloodCost: 5, desc: "Aura: Ottiene 2 Sangue a perdita; evoca truppe adiacenti anche ai propri Altari. Rito (5🩸, 1⚡, max 1/turno): Riflette il 50% dei danni subiti sul bersaglio per 1 round." },
      "Morbida": { faction: "Ceneri", glyph: "🪱", shortName: "MORBIDA", hp: 41, att: 3, move: "diag", rite: "Masticazione", bloodCost: 5, desc: "Aura: I caduti alleati creano Cimiteri (1 danno ai nemici che transitano). Rito (5🩸, 1⚡, max 1/turno): Consuma un Cimitero per infliggere 4 danni diretti e assorbire 2 PV." },
      "Vespera": { faction: "Marea", glyph: "🌌", shortName: "VESPERA", hp: 37, att: 3, move: "diag", rite: "Ritorno di Marea", bloodCost: 6, desc: "Aura: Trascina di 1 casella un nemico entro 3 passi a inizio turno. Rito (6🩸, 1⚡, max 1/turno): Travolge il Comandante nemico (-2 PV) e lo respinge di 2 caselle." },
      "Kaelen": { faction: "Marea", glyph: "🌀", shortName: "KAELEN", hp: 38, att: 3, move: "ortho2", rite: "Faglia Gravitazionale", bloodCost: 6, desc: "Aura: Respinge di 1 chi entra adiacente. Rito (6🩸, 1⚡, max 1/turno): Scambia di posizione due unità qualsiasi entro 4 passi." },
      "Aurelius": { faction: "Silenzio", glyph: "⚖️", shortName: "AURELIUS", hp: 42, att: 3, move: "ortho", rite: "Decima di Ferro", bloodCost: 5, desc: "Aura: Chi muore entro 2 caselle da lui non genera Sangue per nessuno. Rito (5🩸, 1⚡, max 1/turno): Prosciuga 2 Mana dalla riserva nemica nel prossimo turno." },
      "Justiciar Kael": { faction: "Silenzio", glyph: "📜", shortName: "J. KAEL", hp: 42, att: 3, move: "ortho", rite: "Sigillo della Legge", bloodCost: 5, desc: "Aura: L'avversario subisce 1 danno diretto se accumula 3+ Sangue in un turno. Rito (5🩸, 1⚡, max 1/turno): Azzera il Sangue nemico e purifica l'area circostante (-2 PV entro 2 caselle)." },
      "Vulkan": { faction: "Forgia", glyph: "🌋", shortName: "VULKAN", hp: 41, att: 3, move: "ortho", rite: "Altare Semovente", bloodCost: 5, desc: "Aura: Può sacrificare un Altare adiacente per curarsi 4 PV o dare +2/+2 a un automa. Rito (5🩸, 1⚡, max 1/turno): Anima un Altare in truppa 3/5 che attacca subito." },
      "Ignis": { faction: "Forgia", glyph: "🔥", shortName: "IGNIS", hp: 33, att: 3, move: "ortho", rite: "Eruzione di Scorie", bloodCost: 7, desc: "Aura: Guadagna permanentemente +1 ATT ogni volta che cade un Altare alleato. Rito (7🩸, 1⚡, max 1/turno): Forgia Vivente erompe dagli Altari infliggendo 2 danni ad area ortogonale." }
    };`);

if (!content.includes(oldPool)) {
  console.error("Old COMMANDERS_POOL not found!");
  process.exit(1);
}
content = content.replace(oldPool, newPool);

// 2. Update Garek rite
const oldGarekRite = normalizeEol(`      } else if (comm.id === 'garek') {
        const adjs = getAdjs(cIdx);
        const altar = adjs.find(i => battleState.grid[i] && battleState.grid[i].owner === player && battleState.grid[i].type === 'altar');
        if (altar !== undefined) {
          battleState.grid[altar].hp += 3;
          battleState.grid[altar].att += 2;
          addLog("Garek infonde l'Altare: +2 ATT e +3 PV!", player);
        } else {
          if (player === getMyRole()) showToast("Nessun Altare adiacente a Garek!");
        }`);

const newGarekRite = normalizeEol(`      } else if (comm.id === 'garek') {
        const altars = [];
        for (let i = 0; i < 64; i++) {
          const p = battleState.grid[i];
          if (p && p.owner === player && p.type === 'altar') altars.push(i);
        }
        if (altars.length > 0) {
          const altar = altars[0];
          battleState.grid[altar].hp += 4;
          battleState.grid[altar].att = (battleState.grid[altar].att || 0) + 2;
          addLog("Garek infonde l'Altare alleato: +2 ATT e +4 PV!", player);
        }
        const myComm = battleState.grid[cIdx];
        if (myComm) {
          myComm.hp += 3;
          addLog("Garek fortifica il proprio bastione (+3 PV)!", player);
        }`);

if (!content.includes(oldGarekRite)) {
  console.error("Old Garek rite not found!");
  process.exit(1);
}
content = content.replace(oldGarekRite, newGarekRite);

// 3. Update Vespera rite
const oldVesperaRite = normalizeEol(`      } else if (comm.id === 'vespera') {
        const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
        if (oppCommIdx !== -1) pushPiece(oppCommIdx, 3, player);`);

const newVesperaRite = normalizeEol(`      } else if (comm.id === 'vespera') {
        const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
        if (oppCommIdx !== -1) {
          battleState.grid[oppCommIdx].hp -= 2;
          pushPiece(oppCommIdx, 2, player);
          addLog("Ritorno di Marea travolge il Comandante nemico (-2 PV)!", player);
          if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
        }`);

if (!content.includes(oldVesperaRite)) {
  console.error("Old Vespera rite not found!");
  process.exit(1);
}
content = content.replace(oldVesperaRite, newVesperaRite);

// 4. Update Justiciar Kael rite
const oldKaelRite = normalizeEol(`      } else if (comm.id === 'justiciar_kael') {
        battleState[opp].blood = 0;
        addLog(\`Justiciar Kael azzera la riserva Sangue di \${opp.toUpperCase()}!\`, player);`);

const newKaelRite = normalizeEol(`      } else if (comm.id === 'justiciar_kael') {
        battleState[opp].blood = 0;
        for (let i = 0; i < 64; i++) {
          const p = battleState.grid[i];
          if (p && p.owner === opp) {
            const dist = Math.max(Math.abs(Math.floor(i/8) - cr), Math.abs((i%8) - cc));
            if (dist <= 2) {
              p.hp -= 2;
              if (p.hp <= 0) handlePieceDefeated(i, player);
            }
          }
        }
        addLog("Sigillo della Legge: Kael azzera il Sangue nemico e purifica l'area (-2 PV)!", player);`);

if (!content.includes(oldKaelRite)) {
  console.error("Old Kael rite not found!");
  process.exit(1);
}
content = content.replace(oldKaelRite, newKaelRite);

// 5. Update Morbida rite
const oldMorbidaRite = normalizeEol(`          const [cemIdxStr] = cemeteryEntries[0];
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
          }`);

const newMorbidaRite = normalizeEol(`          const [cemIdxStr] = cemeteryEntries[0];
          const cemIdx = Number(cemIdxStr);
          delete battleState.terrains[cemIdx];
          showFloatingCombatText(cemIdx, '💀 CONSUMATO', 'crit');
          triggerScreenShake('heavy');
          playSfx('clash');
          const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
          if (oppCommIdx !== -1) {
            battleState.grid[oppCommIdx].hp -= 4;
            const myComm = battleState.grid[cIdx];
            if (myComm) myComm.hp += 2;
            showFloatingCombatText(oppCommIdx, '-4 PV', 'crit');
            addLog(\`🪦 [Masticazione dei Tumuli] Morbida consuma il Cimitero, infligge 4 danni e assorbe 2 PV!\`, player);
            if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
          }`);

if (!content.includes(oldMorbidaRite)) {
  console.error("Old Morbida rite not found!");
  process.exit(1);
}
content = content.replace(oldMorbidaRite, newMorbidaRite);

// 6. Update Ignis rite
const oldIgnisRite = normalizeEol(`            getAdjs(i).forEach(adj => {
              const target = battleState.grid[adj];
              if (target && target.owner === opp) {
                target.hp -= 3;
                addLog(\`Forgia Vivente colpisce \${target.name} (-3 PV)\`, 'sys');
                if (target.hp <= 0) handlePieceDefeated(adj, player);
              }
            });`);

const newIgnisRite = normalizeEol(`            getAdjs(i).forEach(adj => {
              const target = battleState.grid[adj];
              if (target && target.owner === opp) {
                target.hp -= 2;
                addLog(\`Forgia Vivente colpisce \${target.name} (-2 PV)\`, 'sys');
                if (target.hp <= 0) handlePieceDefeated(adj, player);
              }
            });`);

if (!content.includes(oldIgnisRite)) {
  console.error("Old Ignis rite not found!");
  process.exit(1);
}
content = content.replace(oldIgnisRite, newIgnisRite);

fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');
console.log("SUCCESS: 50/50 balance patches applied to index.html and cloned to crownfall.html!");
