const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const pHome = html.indexOf('id="pane-home"');
const endHome = html.indexOf('</section>', pHome);
console.log(html.slice(pHome, endHome + 10));
