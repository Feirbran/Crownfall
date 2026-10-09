const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');
const cleanApply = fs.readFileSync('scratch/apply_language_clean.js', 'utf8').trim();

const applyStart = 'function applyLanguage() {';
const nextFn = html.indexOf('function openFeedbackModal()');
const sIdx = html.indexOf(applyStart);
const eIdx = html.lastIndexOf('/*', nextFn);

console.log('sIdx:', sIdx, 'eIdx:', eIdx, 'nextFn:', nextFn);

if (sIdx === -1 || eIdx === -1) {
  throw new Error('Delimiters not found!');
}

const isCRLF = html.includes('\r\n');
const lineEnding = isCRLF ? '\r\n' : '\n';
const cleanCodeWithLineEndings = cleanApply.replace(/\r?\n/g, lineEnding);

html = html.slice(0, sIdx) + cleanCodeWithLineEndings + lineEnding + lineEnding + '    ' + html.slice(eIdx);

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log('Successfully injected apply_language_clean.js into index.html and crownfall.html!');
