const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

// Search for battle screen / board elements
const lines = content.split('\n');
console.log('Total lines:', lines.length);

console.log('\n--- MATCHES FOR "battle" in IDs/classes ---');
lines.forEach((line, idx) => {
    if (line.includes('id="') && (line.toLowerCase().includes('battle') || line.toLowerCase().includes('board') || line.toLowerCase().includes('arena'))) {
        console.log(`L${idx+1}: ${line.trim().slice(0, 120)}`);
    }
});

console.log('\n--- AUDIO / MUSIC OCCURRENCES ---');
lines.forEach((line, idx) => {
    if (line.includes('CrownfallMusic') || line.includes('AudioContext') || line.includes('bgm') || line.includes('playMusic')) {
        console.log(`L${idx+1}: ${line.trim().slice(0, 120)}`);
    }
});
