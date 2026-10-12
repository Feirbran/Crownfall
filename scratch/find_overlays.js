const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

// Find all elements with fixed position or modals
const regex = /<div[^>]+id="([^"]+)"[^>]*class="([^"]*)"/g;
let m;
const fixedEls = [];
while ((m = regex.exec(html)) !== null) {
  const id = m[1];
  const cls = m[2];
  if (cls.includes('modal') || cls.includes('overlay') || cls.includes('backdrop') || cls.includes('banner') || cls.includes('cover')) {
    fixedEls.push({ id, cls });
  }
}
console.log("Overlay/Modal candidates:", fixedEls);
