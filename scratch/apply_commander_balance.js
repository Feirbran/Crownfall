const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');
const isCrlf = content.includes('\r\n');
const eol = isCrlf ? '\r\n' : '\n';

function normalizeEol(str) {
  return str.replace(/\r\n/g, '\n').replace(/\n/g, eol);
}

// 1. Commander Balance Tuning in COMMANDERS_POOL
const oldValeria = normalizeEol(`      "Valeria": { faction: "Ferro", glyph: "🛡️", shortName: "VALERIA", hp: 42, att: 3, move: "ortho", rite: "Schianto Sismico", bloodCost: 7, desc: "Aura: Alleati e Altari adiacenti subiscono -1 danno; non scavalcabile da balzi a L. Rito (7🩸, 1⚡, max 1/turno): 2 danni ad area e respinta di 1 casella (+1 danno urto)." },`);
const newValeria = normalizeEol(`      "Valeria": { faction: "Ferro", glyph: "🛡️", shortName: "VALERIA", hp: 39, att: 3, move: "ortho", rite: "Schianto Sismico", bloodCost: 7, desc: "Aura: Alleati e Altari adiacenti subiscono -1 danno; non scavalcabile da balzi a L. Rito (7🩸, 1⚡, max 1/turno): 2 danni ad area e respinta di 1 casella (+1 danno urto)." },`);

if (!content.includes(oldValeria)) {
  console.error("Could not find oldValeria!");
  process.exit(1);
}
content = content.replace(oldValeria, newValeria);
console.log("1. Valeria HP tuned 42 -> 39.");

const oldMalakor = normalizeEol(`      "Malakor": { faction: "Ceneri", glyph: "💀", shortName: "MALAKOR", hp: 35, att: 2, move: "omni", rite: "Vincolo di Carne", bloodCost: 8, desc: "Aura: Ottiene 2 Sangue a perdita; evoca truppe adiacenti anche ai propri Altari. Rito (8🩸, 1⚡, max 1/turno): Riflette il 50% dei danni subiti sul bersaglio per 1 round." },`);
const newMalakor = normalizeEol(`      "Malakor": { faction: "Ceneri", glyph: "💀", shortName: "MALAKOR", hp: 38, att: 3, move: "omni", rite: "Vincolo di Carne", bloodCost: 6, desc: "Aura: Ottiene 2 Sangue a perdita; evoca truppe adiacenti anche ai propri Altari. Rito (6🩸, 1⚡, max 1/turno): Riflette il 50% dei danni subiti sul bersaglio per 1 round." },`);

if (!content.includes(oldMalakor)) {
  console.error("Could not find oldMalakor!");
  process.exit(1);
}
content = content.replace(oldMalakor, newMalakor);
console.log("2. Malakor buffed (HP 35->38, ATT 2->3, RiteCost 8->6).");

const oldMorbida = normalizeEol(`      "Morbida": { faction: "Ceneri", glyph: "🪱", shortName: "MORBIDA", hp: 32, att: 3, move: "diag", rite: "Masticazione", bloodCost: 8, desc: "Aura: I caduti alleati creano Cimiteri (1 danno ai nemici che transitano). Rito (8🩸, 1⚡, max 1/turno): Consuma un Cimitero per infliggere 3 danni diretti a vista." },`);
const newMorbida = normalizeEol(`      "Morbida": { faction: "Ceneri", glyph: "🪱", shortName: "MORBIDA", hp: 34, att: 3, move: "diag", rite: "Masticazione", bloodCost: 7, desc: "Aura: I caduti alleati creano Cimiteri (1 danno ai nemici che transitano). Rito (7🩸, 1⚡, max 1/turno): Consuma un Cimitero per infliggere 3 danni diretti a vista." },`);

if (!content.includes(oldMorbida)) {
  console.error("Could not find oldMorbida!");
  process.exit(1);
}
content = content.replace(oldMorbida, newMorbida);
console.log("3. Morbida buffed (HP 32->34, RiteCost 8->7).");

// 2. State synchronization for Commander HP in executeAttackAction
const oldDefDamage = normalizeEol(`      def.hp -= damage;
      
      // Feedback Visivo & Effetto WOW Combattimento`);

const newDefDamage = normalizeEol(`      def.hp -= damage;
      if (def.type === 'commander') {
        battleState[def.owner].hp = Math.max(0, def.hp);
      }
      
      // Feedback Visivo & Effetto WOW Combattimento`);

if (!content.includes(oldDefDamage)) {
  console.error("Could not find oldDefDamage!");
  process.exit(1);
}
content = content.replace(oldDefDamage, newDefDamage);
console.log("4. Defender Commander HP synced in executeAttackAction.");

const oldAttCounter = normalizeEol(`          att.hp -= expectedCounterDmg;
          const attRemHp = Math.max(0, att.hp);`);

const newAttCounter = normalizeEol(`          att.hp -= expectedCounterDmg;
          if (att.type === 'commander') {
            battleState[att.owner].hp = Math.max(0, att.hp);
          }
          const attRemHp = Math.max(0, att.hp);`);

if (!content.includes(oldAttCounter)) {
  console.error("Could not find oldAttCounter!");
  process.exit(1);
}
content = content.replace(oldAttCounter, newAttCounter);
console.log("5. Attacker Commander HP synced in counterattack.");

const oldDefeatedComm = normalizeEol(`      battleState.grid[idx] = null;
      const pOwner = piece.owner;
      const name = piece.name || piece.cardId || '';`);

const newDefeatedComm = normalizeEol(`      battleState.grid[idx] = null;
      const pOwner = piece.owner;
      if (piece.type === 'commander') {
        battleState[pOwner].hp = 0;
      }
      const name = piece.name || piece.cardId || '';`);

if (!content.includes(oldDefeatedComm)) {
  console.error("Could not find oldDefeatedComm!");
  process.exit(1);
}
content = content.replace(oldDefeatedComm, newDefeatedComm);
console.log("6. Defeated Commander HP synced in handlePieceDefeated.");

fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');
console.log("Successfully synchronized index.html and crownfall.html!");
