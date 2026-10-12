const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const qcssIdx = html.indexOf('.quests-modal-window');
console.log(html.slice(qcssIdx, qcssIdx + 1200));
