const fs = require('fs');
const path = require('path');

let code = fs.readFileSync(path.join(__dirname, 'test_desc_translation_module.js'), 'utf8');
code = code.replace(
  "[/Trappola invisibile:s*il primo nemico che vi entra subisce 2 danni e si ferma.?/gi",
  "[/Trappola invisibile:\\s*il primo nemico che vi entra subisce 2 danni e si ferma\\.?/gi"
);
fs.writeFileSync(path.join(__dirname, 'test_desc_translation_module.js'), code, 'utf8');
console.log('Fixed backslash in regex');
