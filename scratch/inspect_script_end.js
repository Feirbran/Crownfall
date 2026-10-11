const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const idx = html.lastIndexOf('INIZIALIZZAZIONE');
console.log(idx);
if (idx !== -1) {
  console.log(JSON.stringify(html.slice(idx - 40, idx + 100)));
} else {
  const sEnd = html.lastIndexOf('</script>');
  console.log(JSON.stringify(html.slice(sEnd - 400, sEnd)));
}
