const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const lines = content.split('\n');

console.log('--- SHOWPANE CALLS ---');
lines.forEach((line, idx) => {
    if (line.includes("showPane('battle'") || line.includes('showPane("battle"') || line.includes("showPane('battle-lobby'") || line.includes("showPane('home'")) {
        console.log(`L${idx+1}: ${line.trim().slice(0, 100)}`);
    }
});

console.log('\n--- BATTLE START FUNCTIONS ---');
lines.forEach((line, idx) => {
    if (/function\s+(startBattle|initGame|setupGame|resetBoard|startMatch|surrenderMatch)/.test(line)) {
        console.log(`L${idx+1}: ${line.trim().slice(0, 100)}`);
    }
});
