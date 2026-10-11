const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const regex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
let match, count = 0;
while ((match = regex.exec(html)) !== null) {
  count++;
  if (count === 7) {
    const lines = match[1].split('\n');
    console.log(lines.slice(12920, 12970).map((l, i) => `${12921 + i}: ${l}`).join('\n'));
    break;
  }
}
