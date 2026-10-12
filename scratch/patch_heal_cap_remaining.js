const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');
const isCrlf = content.includes('\r\n');
const eol = isCrlf ? '\r\n' : '\n';

function normalizeEol(str) {
  return str.replace(/\r\n/g, '\n').replace(/\n/g, eol);
}

// 1. Giuramento Ancestrale
content = content.replace(
  normalizeEol('if (commIdx !== -1) battleState.grid[commIdx].hp = Math.min(20, battleState.grid[commIdx].hp + 4);'),
  normalizeEol('if (commIdx !== -1) battleState.grid[commIdx].hp = Math.min(pMaxHp, battleState.grid[commIdx].hp + 4);')
);

// 2. Scudo d'Ossidiana
content = content.replace(
  normalizeEol('battleState.grid[commIdx].hp = Math.min(20, battleState.grid[commIdx].hp + 3);'),
  normalizeEol('battleState.grid[commIdx].hp = Math.min(pMaxHp3, battleState.grid[commIdx].hp + 3);')
);

// 3. Festino Macabro
content = content.replace(
  normalizeEol('if (commIdx !== -1) battleState.grid[commIdx].hp = Math.min(20, battleState.grid[commIdx].hp + healAmt);'),
  normalizeEol('if (commIdx !== -1) battleState.grid[commIdx].hp = Math.min(pMaxHpAmt, battleState.grid[commIdx].hp + healAmt);')
);

// 4. Confisca Totale
content = content.replace(
  normalizeEol(`          const healAmt = drained * 2;
          battleState[player].hp = Math.min(20, battleState[player].hp + healAmt);
          const commIdx = battleState.grid.findIndex(p => p && p.owner === player && p.type === 'commander');
          if (commIdx !== -1) battleState.grid[commIdx].hp = Math.min(20, battleState.grid[commIdx].hp + healAmt);`),
  normalizeEol(`          const healAmt = drained * 2;
          const pMaxHpConf = (battleState[player]?.commander?.hp) || 20;
          battleState[player].hp = Math.min(pMaxHpConf, battleState[player].hp + healAmt);
          const commIdx = battleState.grid.findIndex(p => p && p.owner === player && p.type === 'commander');
          if (commIdx !== -1) battleState.grid[commIdx].hp = Math.min(pMaxHpConf, battleState.grid[commIdx].hp + healAmt);`)
);

// 5. Chierico Errante
content = content.replace(
  normalizeEol(`        const pOwnerMax = (battleState[pOwner]?.commander?.hp) || 20;
        battleState[pOwner].hp = Math.min(pOwnerMax, battleState[pOwner].hp + 3);
        const commIdx = battleState.grid.findIndex(p => p && p.owner === pOwner && p.type === 'commander');
        if (commIdx !== -1) battleState.grid[commIdx].hp = Math.min(20, battleState.grid[commIdx].hp + 3);`),
  normalizeEol(`        const pOwnerMax = (battleState[pOwner]?.commander?.hp) || 20;
        battleState[pOwner].hp = Math.min(pOwnerMax, battleState[pOwner].hp + 3);
        const commIdx = battleState.grid.findIndex(p => p && p.owner === pOwner && p.type === 'commander');
        if (commIdx !== -1) battleState.grid[commIdx].hp = Math.min(pOwnerMax, battleState.grid[commIdx].hp + 3);`)
);

fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');
console.log('Applied heal cap fixes to index.html and crownfall.html.');
