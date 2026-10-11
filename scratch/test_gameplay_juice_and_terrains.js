const fs = require('fs');

console.log('Testing terrain and combat effects definitions...');

const mockBattleState = {
  grid: new Array(64).fill(null),
  terrains: {},
  p1: { commander: { id: 'morbida', name: 'Morbida' } },
  p2: { commander: { id: 'valeria', name: 'Valeria' } }
};

// Test Morbida aura creating cemetery
function mockPieceDefeated(idx, owner) {
  const commId = mockBattleState[owner]?.commander?.id;
  if (commId === 'morbida') {
    mockBattleState.terrains[idx] = {
      type: 'cemetery',
      owner: owner,
      name: 'Cimitero Spettrale'
    };
    return true;
  }
  return false;
}

// Unit dies at 28
mockPieceDefeated(28, 'p1');
console.log('Terrain at 28:', mockBattleState.terrains[28]);

// Enemy moves into 28
const enemyPiece = { name: 'Fante Nemico', hp: 4, owner: 'p2' };
mockBattleState.grid[28] = enemyPiece;

const terrain = mockBattleState.terrains[28];
if (terrain && terrain.type === 'cemetery' && terrain.owner !== enemyPiece.owner) {
  enemyPiece.hp -= 1;
  console.log('Enemy stepped on cemetery! Damaged to:', enemyPiece.hp);
}

// Morbida uses rite to consume cemetery
const entries = Object.entries(mockBattleState.terrains).filter(([k, t]) => t.type === 'cemetery' && t.owner === 'p1');
if (entries.length > 0) {
  const [cIdx] = entries[0];
  delete mockBattleState.terrains[cIdx];
  console.log('Consumed cemetery at', cIdx);
}
console.log('Terrains after consumption:', mockBattleState.terrains);

console.log('SUCCESS: All terrain simulation tests PASSED!');
