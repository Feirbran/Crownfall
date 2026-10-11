const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// Normalize line endings for replacement operations
const isCRLF = html.includes('\r\n');
function norm(str) { return str.replace(/\r\n/g, '\n'); }

let content = norm(html);

// 1. COMMANDERS_POOL update
const oldPool = `    const COMMANDERS_POOL = {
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
    };`;

const newPool = `    const COMMANDERS_POOL = {
      "Valeria": { faction: "Ferro", glyph: "🛡️", shortName: "VALERIA", hp: 37, att: 3, move: "ortho", rite: "Schianto Sismico", bloodCost: 6, desc: "Aura: Alleati e Altari adiacenti subiscono -1 danno; non scavalcabile da balzi a L. Rito (6🩸, 1⚡, max 1/turno): 2 danni ad area e respinta di 1 casella (+1 danno urto)." },
      "Garek": { faction: "Ferro", glyph: "♞", shortName: "GAREK", hp: 42, att: 3, move: "knight", rite: "Ruggito del Bastione", bloodCost: 6, desc: "Aura: Le truppe nemiche adiacenti non possono muoversi. Rito (6🩸, 1⚡, max 1/turno): Fortifica sé stesso (+3 PV) e infonde un Altare (+2 PV, +1 ATT contrattacco)." },
      "Malakor": { faction: "Ceneri", glyph: "💀", shortName: "MALAKOR", hp: 42, att: 3, move: "omni", rite: "Vincolo di Carne", bloodCost: 5, desc: "Aura: Ottiene 2 Sangue a perdita; evoca truppe adiacenti anche ai propri Altari. Rito (5🩸, 1⚡, max 1/turno): Riflette il 50% dei danni subiti sul bersaglio per 1 round." },
      "Morbida": { faction: "Ceneri", glyph: "🪱", shortName: "MORBIDA", hp: 40, att: 3, move: "diag", rite: "Masticazione", bloodCost: 5, desc: "Aura: I caduti alleati creano Cimiteri (1 danno ai nemici che transitano). Rito (5🩸, 1⚡, max 1/turno): Consuma un Cimitero per infliggere 3 danni diretti e assorbire 2 PV." },
      "Vespera": { faction: "Marea", glyph: "🌌", shortName: "VESPERA", hp: 37, att: 3, move: "diag", rite: "Ritorno di Marea", bloodCost: 6, desc: "Aura: Trascina di 1 casella un nemico entro 3 passi a inizio turno. Rito (6🩸, 1⚡, max 1/turno): Travolge il Comandante nemico (-2 PV) e lo respinge di 1 casella." },
      "Kaelen": { faction: "Marea", glyph: "🌀", shortName: "KAELEN", hp: 39, att: 3, move: "ortho2", rite: "Faglia Gravitazionale", bloodCost: 6, desc: "Aura: Respinge di 1 chi entra adiacente. Rito (6🩸, 1⚡, max 1/turno): Scambia di posizione due unità qualsiasi entro 4 passi." },
      "Aurelius": { faction: "Silenzio", glyph: "⚖️", shortName: "AURELIUS", hp: 41, att: 3, move: "ortho", rite: "Decima di Ferro", bloodCost: 5, desc: "Aura: Chi muore entro 2 caselle da lui non genera Sangue per nessuno. Rito (5🩸, 1⚡, max 1/turno): Prosciuga 2 Mana e infligge 2 danni al Comandante nemico." },
      "Justiciar Kael": { faction: "Silenzio", glyph: "📜", shortName: "J. KAEL", hp: 40, att: 3, move: "ortho", rite: "Sigillo della Legge", bloodCost: 5, desc: "Aura: L'avversario subisce 1 danno diretto se accumula 3+ Sangue in un turno. Rito (5🩸, 1⚡, max 1/turno): Azzera il Sangue nemico, infligge 1 danno al Comandante nemico e purifica l'area circostante." },
      "Vulkan": { faction: "Forgia", glyph: "🌋", shortName: "VULKAN", hp: 41, att: 3, move: "ortho", rite: "Altare Semovente", bloodCost: 5, desc: "Aura: Può sacrificare un Altare adiacente per curarsi 4 PV o dare +2/+2 a un automa. Rito (5🩸, 1⚡, max 1/turno): Anima un Altare in Golem 3/6 con Slancio." },
      "Ignis": { faction: "Forgia", glyph: "🔥", shortName: "IGNIS", hp: 34, att: 3, move: "ortho", rite: "Eruzione di Scorie", bloodCost: 7, desc: "Aura: Guadagna permanentemente +1 ATT ogni volta che cade un Altare alleato. Rito (7🩸, 1⚡, max 1/turno): Forgia Vivente erompe dagli Altari infliggendo 2 danni ad area ortogonale." }
    };`;

// 2. Vespera rite
const oldVespera = `      } else if (comm.id === 'vespera') {
        const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
        if (oppCommIdx !== -1) {
          battleState.grid[oppCommIdx].hp -= 2;
          pushPiece(oppCommIdx, 2, player);
          addLog("Ritorno di Marea travolge il Comandante nemico (-2 PV)!", player);
          if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
        }`;

const newVespera = `      } else if (comm.id === 'vespera') {
        const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
        if (oppCommIdx !== -1) {
          const targetComm = battleState.grid[oppCommIdx];
          targetComm.hp -= 2;
          pushPiece(oppCommIdx, 1, player);
          addLog("Ritorno di Marea travolge il Comandante nemico (-2 PV)!", player);
          if (targetComm.hp <= 0) {
            const curIdx = battleState.grid.findIndex(p => p === targetComm);
            if (curIdx !== -1) handlePieceDefeated(curIdx, player);
          }
        }`;

// 3. Valeria rite
const oldValeria = `            if (dist <= 2) {
              p.hp -= 2;
              pushPiece(i, 1, player);
              if (p.hp <= 0) handlePieceDefeated(i, player);
            }`;

const newValeria = `            if (dist <= 2) {
              p.hp -= 2;
              pushPiece(i, 1, player);
              if (p.hp <= 0) {
                const curIdx = battleState.grid.findIndex(piece => piece === p);
                if (curIdx !== -1) handlePieceDefeated(curIdx, player);
              }
            }`;

// 4. Garek rite
const oldGarek = `      } else if (comm.id === 'garek') {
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
        }`;

const newGarek = `      } else if (comm.id === 'garek') {
        const altars = [];
        for (let i = 0; i < 64; i++) {
          const p = battleState.grid[i];
          if (p && p.owner === player && p.type === 'altar') altars.push(i);
        }
        if (altars.length > 0) {
          const altar = altars[0];
          battleState.grid[altar].hp += 2;
          battleState.grid[altar].att = (battleState.grid[altar].att || 0) + 1;
          addLog("Garek infonde l'Altare alleato: +1 ATT e +2 PV!", player);
        }
        const myComm = battleState.grid[cIdx];
        if (myComm) {
          myComm.hp += 3;
          addLog("Garek fortifica il proprio bastione (+3 PV)!", player);
        }`;

// 5. Aurelius rite
const oldAurelius = `      } else if (comm.id === 'aurelius') {
        if (player === 'p1') battleState.nextTurnManaDrainP2 = 2;
        else battleState.nextTurnManaDrainP1 = 2;
        addLog("Aurelius prosciuga 2 Mana dalla riserva nemica nel prossimo turno!", player);`;

const newAurelius = `      } else if (comm.id === 'aurelius') {
        if (player === 'p1') battleState.nextTurnManaDrainP2 = 2;
        else battleState.nextTurnManaDrainP1 = 2;
        const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
        if (oppCommIdx !== -1) {
          battleState.grid[oppCommIdx].hp -= 2;
          if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
        }
        addLog("Decima di Ferro: Aurelius prosciuga 2 Mana e infligge 2 danni al Comandante nemico!", player);`;

// 6. Justiciar Kael rite
const oldKael = `      } else if (comm.id === 'justiciar_kael') {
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
        addLog("Sigillo della Legge: Kael azzera il Sangue nemico e purifica l'area (-2 PV)!", player);`;

const newKael = `      } else if (comm.id === 'justiciar_kael') {
        battleState[opp].blood = 0;
        const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
        if (oppCommIdx !== -1) {
          battleState.grid[oppCommIdx].hp -= 1;
          if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
        }
        for (let i = 0; i < 64; i++) {
          const p = battleState.grid[i];
          if (p && p.owner === opp && p.type !== 'commander') {
            const dist = Math.max(Math.abs(Math.floor(i/8) - cr), Math.abs((i%8) - cc));
            if (dist <= 2) {
              p.hp -= 2;
              if (p.hp <= 0) handlePieceDefeated(i, player);
            }
          }
        }
        addLog("Sigillo della Legge: Kael azzera il Sangue nemico e purifica l'area!", player);`;

// 7. Morbida rite
const oldMorbida = `          if (oppCommIdx !== -1) {
            battleState.grid[oppCommIdx].hp -= 4;
            const myComm = battleState.grid[cIdx];
            if (myComm) myComm.hp += 2;
            showFloatingCombatText(oppCommIdx, '-4 PV', 'crit');
            addLog(\`🪦 [Masticazione dei Tumuli] Morbida consuma il Cimitero, infligge 4 danni e assorbe 2 PV!\`, player);
            if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
          }`;

const newMorbida = `          if (oppCommIdx !== -1) {
            battleState.grid[oppCommIdx].hp -= 3;
            const myComm = battleState.grid[cIdx];
            if (myComm) myComm.hp += 2;
            showFloatingCombatText(oppCommIdx, '-3 PV', 'crit');
            addLog(\`🪦 [Masticazione dei Tumuli] Morbida consuma il Cimitero, infligge 3 danni e assorbe 2 PV!\`, player);
            if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
          }`;

// 8. Vulkan rite
const oldVulkan = `battleState.grid[altarIdx] = { owner: player, type: 'unit', name: 'Golem di Forgia', hp: 5, att: 3, move: 'orth', range: 1, glyph: '🗿', desc: 'Forgiato dall\\'Altare.', rarity: 'rare', exhausted: false };`;
const newVulkan = `battleState.grid[altarIdx] = { owner: player, type: 'unit', name: 'Golem di Forgia', hp: 6, att: 3, move: 'orth', range: 1, glyph: '🗿', desc: 'Forgiato dall\\'Altare.', rarity: 'rare', slancio: true, exhausted: false };`;

function replaceBlock(label, oldStr, newStr) {
  const o = norm(oldStr);
  const n = norm(newStr);
  if (!content.includes(o)) {
    console.error(`ERROR: Could not find block for ${label}`);
    process.exit(1);
  }
  content = content.replace(o, n);
  console.log(`Successfully replaced ${label}`);
}

replaceBlock('COMMANDERS_POOL', oldPool, newPool);
replaceBlock('Vespera Rite', oldVespera, newVespera);
replaceBlock('Valeria Rite', oldValeria, newValeria);
replaceBlock('Garek Rite', oldGarek, newGarek);
replaceBlock('Aurelius Rite', oldAurelius, newAurelius);
replaceBlock('Justiciar Kael Rite', oldKael, newKael);
replaceBlock('Morbida Rite', oldMorbida, newMorbida);
replaceBlock('Vulkan Rite', oldVulkan, newVulkan);

// Restore original line ending style if it was CRLF
if (isCRLF) {
  content = content.replace(/\n/g, '\r\n');
}

fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');

console.log('Updated index.html and crownfall.html with 100% byte-for-byte parity!');
