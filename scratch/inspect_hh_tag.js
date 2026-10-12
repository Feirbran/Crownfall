const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');
const idx = content.indexOf('hh-tag');
console.log('HTML around hh-tag:');
const htmlIdx = content.indexOf('<div class="hh-tag">');
if (htmlIdx !== -1) {
  console.log(content.substring(htmlIdx - 300, htmlIdx + 400));
}
