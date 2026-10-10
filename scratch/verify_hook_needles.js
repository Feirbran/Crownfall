const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
const s = fs.readFileSync(indexPath, 'utf8').replace(/\r\n/g, '\n');

console.log('1. finishDeckBuilding:', s.includes('function finishDeckBuilding() {'));
console.log('2. autoCompleteDeck:', s.includes('function autoCompleteDeck(forceRebuild = false) {'));
console.log('3. executeMoveAction move hook:', s.includes("trackPlayerAction('move', { from: fromIdx, to: toIdx });"));
console.log('4. executeAttackAction attack hook:', s.includes("trackPlayerAction('attack', { from, to });"));
console.log('5. handlePieceDefeated:', s.includes('function handlePieceDefeated(idx, killerOwner) {'));
console.log('6. finalizeMatchRecord quest lines:', s.includes("trackQuestProgress('play_matches', 1);"));
console.log('7. executeDeployAction:', s.includes("if (player === getMyRole()) trackQuestProgress('deploy_altars', 1);"));
console.log('8. executeSpellAction:', s.includes("trackQuestProgress('cast_spells', 1);"));
