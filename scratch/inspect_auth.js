const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const pAuth = html.indexOf('id="pane-auth"');
const endAuth = html.indexOf('</section>', pAuth);
console.log(html.slice(pAuth, endAuth + 10));
