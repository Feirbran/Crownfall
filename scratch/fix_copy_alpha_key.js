const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const broken = `html += '<button class="btn" style="padding:2px 7px; font-size:0.65rem;" onclick="copyAlphaKeyToClipboard(\\'\\' + k.key + \\'\\')">📋 Copia</button>';`;
// In the file, it's actually:
// onclick="copyAlphaKeyToClipboard('' + k.key + '')"
const target = `onclick="copyAlphaKeyToClipboard('' + k.key + '')"`;
const replacement = `onclick="copyAlphaKeyToClipboard(\\'` + `' + k.key + '\\'` + `')"`;

console.log('has target?', html.includes(target));

if (!html.includes(target)) {
  // Let's find exactly what line 12953 contains
  const regex = /html \+= '<button class="btn" style="padding:2px 7px; font-size:0\.65rem;" onclick="copyAlphaKeyToClipboard[^;]*;/;
  const match = html.match(regex);
  console.log('Regex match:', match ? match[0] : 'None');
  if (match) {
    html = html.replace(match[0], `html += '<button class="btn" style="padding:2px 7px; font-size:0.65rem;" onclick="copyAlphaKeyToClipboard(\\'' + k.key + '\\')">📋 Copia</button>';`);
  }
} else {
  html = html.replace(target, `onclick="copyAlphaKeyToClipboard(\\'" + k.key + "\\')"`);
}

html = html.replace(/\r?\n/g, '\r\n');

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');

console.log("SUCCESS: Patched copyAlphaKeyToClipboard in index.html and crownfall.html!");
