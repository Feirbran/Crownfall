const fs = require('fs');

const files = fs.readdirSync('assets/cards');
console.log('Total files in assets/cards:', files.length);

const comms = ['valeria', 'garek', 'malakor', 'morbida', 'vespera', 'kaelen', 'aurelius', 'justiciar', 'vulkan', 'ignis'];
comms.forEach(c => {
  const matches = files.filter(f => f.toLowerCase().includes(c));
  console.log('Matches for ' + c + ':', matches);
});
