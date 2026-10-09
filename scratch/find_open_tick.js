const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const scriptMatches = [...html.matchAll(/<script[\s\S]*?>([\s\S]*?)<\/script>/gi)];
const code = scriptMatches[6][1];
const lines = code.split('\n');

let openTick = false;
let openLine = -1;
for (let i = 0; i < 745; i++) {
  const l = lines[i];
  for (let j = 0; j < l.length; j++) {
    if (l[j] === '`' && (j === 0 || l[j-1] !== '\\')) {
      openTick = !openTick;
      if (openTick) openLine = i + 1;
      else openLine = -1;
    }
  }
}
console.log('Is tick currently open at line 745?', openTick, 'started at line:', openLine);
if (openLine !== -1) {
  console.log('Unclosed line:', lines[openLine - 1]);
}
