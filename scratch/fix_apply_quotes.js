const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// Find applyLanguage function
const p = html.indexOf('function applyLanguage() {');
const pEnd = html.indexOf('function openFeedbackModal()');
const e = html.lastIndexOf('}', pEnd);
const applyCode = html.slice(p, e + 1);

console.log('Testing current applyLanguage syntax...');
try {
  new Function(applyCode);
  console.log('applyLanguage syntax is VALID!');
} catch (err) {
  console.error('applyLanguage syntax ERROR:', err.message);
}

// Let's inspect line by line where the syntax error is
const lines = applyCode.split('\n');
let partial = '';
for (let i = 0; i < lines.length; i++) {
  partial += lines[i] + '\n';
  try {
    new Function(partial + '\n}');
  } catch (err) {
    if (!err.message.includes('Unexpected end of input') && !err.message.includes('Unexpected token')) {
      console.log(`Error suspected at line ${i+1}: ${lines[i].trim()}`);
      console.log(`Error was: ${err.message}`);
      break;
    }
  }
}
