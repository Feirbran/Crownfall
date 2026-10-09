const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// Function 4: replace applyLanguage
const draftContent = fs.readFileSync('scratch/test_apply_draft.js', 'utf8');
const draftMatch = draftContent.match(/const newApplyLanguage = `([\s\S]*?)`;/);
const newApplyCode = draftMatch[1];

const applyStart = 'function applyLanguage() {';
const nextFn = html.indexOf('function openFeedbackModal()');
const sIdx = html.indexOf(applyStart);
const eIdx = html.lastIndexOf('/*', nextFn);

console.log('sIdx:', sIdx, 'eIdx:', eIdx, 'nextFn:', nextFn);

if (sIdx === -1 || eIdx === -1) {
  throw new Error('applyLanguage delimiters not found: sIdx=' + sIdx + ' eIdx=' + eIdx);
}

const isCRLF = html.includes('\r\n');
const lineEnding = isCRLF ? '\r\n' : '\n';
html = html.slice(0, sIdx) + newApplyCode.replace(/\n/g, lineEnding) + lineEnding + lineEnding + '    ' + html.slice(eIdx);
console.log('4. applyLanguage replaced.');

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log('Written to index.html and crownfall.html! Parity maintained.');
