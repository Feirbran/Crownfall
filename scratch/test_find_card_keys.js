const fs = require('fs');
let code = fs.readFileSync('cards_alpha.js', 'utf8');
code += '\n' + fs.readFileSync('cards_beta.js', 'utf8');
eval(code);

console.log('Commanders:');
const comms = ['valeria', 'malakor', 'vespera', 'aurelius', 'vulkan'];
comms.forEach(c => console.log(c, 'exists?'));

console.log('Cards matching keywords:');
const all = { ...CARDS_ALPHA, ...CARDS_BETA };
const sampleKeys = Object.keys(all).filter(k => /fante|guardia|bastion|cenere|fiamma|abisso|marea|inquisitore|silenzio|magma|golem/i.test(k));
console.log('Found:', sampleKeys.slice(0, 30));
