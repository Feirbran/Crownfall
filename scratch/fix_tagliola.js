const fs = require('fs');
const path = require('path');

let code = fs.readFileSync(path.join(__dirname, 'test_desc_translation_module.js'), 'utf8');

code = code.replace(
  "[/Trappola invisibile:\\s*/gi, 'Invisible trap: '],",
  `[/il primo nemico che vi entra subisce 2 danni e si ferma\\.?/gi, 'the first enemy that enters it takes 2 damage and stops.'],
    [/che vi entra/gi, 'that enters it'],
    [/si ferma/gi, 'stops'],
    [/Trappola invisibile:\\s*/gi, 'Invisible trap: '],`
);

fs.writeFileSync(path.join(__dirname, 'test_desc_translation_module.js'), code, 'utf8');
console.log('Fixed Tagliola replacement.');
