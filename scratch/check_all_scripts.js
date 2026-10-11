const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const regex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
let match;
let count = 0;
while ((match = regex.exec(html)) !== null) {
  count++;
  try {
    new Function(match[1]);
    console.log(`Script ${count}: PASS (length: ${match[1].length})`);
  } catch (e) {
    console.log(`Script ${count}: FAIL - ${e.message}`);
    // find where in this script
    const lines = match[1].split('\n');
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].includes('Cinzel')) {
        console.log(`Line ${i + 1}: ${lines[i]}`);
      }
    }
  }
}
