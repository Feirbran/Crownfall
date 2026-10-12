const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// Replace all `\r` that were accidentally written inside qBox.innerHTML
html = html.replace(/`\\r\r?\n/g, '`\r\n');
html = html.replace(/\\r\r?\n/g, '\r\n');
html = html.replace(/`;\\r\r?\n/g, '`;\r\n');

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log("Cleaned up invalid escapes!");
