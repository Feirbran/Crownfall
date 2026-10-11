const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const idx = html.indexOf('admin-view-feedbacks');
console.log(JSON.stringify(html.slice(idx - 60, idx + 200)));
