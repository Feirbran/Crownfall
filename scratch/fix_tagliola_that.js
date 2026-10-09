const fs = require('fs');
const path = require('path');

let code = fs.readFileSync(path.join(__dirname, 'test_desc_translation_module.js'), 'utf8');

code = code.replace(
  "[/che vi entra/gi, 'that enters it'],",
  `[/that vi entra/gi, 'that enters it'],
    [/che vi entra/gi, 'that enters it'],
    [/and si ferma/gi, 'and stops'],`
);

fs.writeFileSync(path.join(__dirname, 'test_desc_translation_module.js'), code, 'utf8');
console.log('Added that vi entra replacement.');
