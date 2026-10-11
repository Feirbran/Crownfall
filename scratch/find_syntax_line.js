const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const sStart = html.indexOf('<script>');
const sEnd = html.lastIndexOf('</script>');
const script = html.slice(sStart + 8, sEnd);

try {
  new Function(script);
} catch (e) {
  console.log('Error message:', e.message);
  // Find line
  const lines = script.split('\n');
  for (let i = 1; i <= lines.length; i++) {
    const chunk = lines.slice(0, i).join('\n');
    try {
      new Function(chunk);
    } catch (err) {
      if (!err.message.includes('Unexpected end of input')) {
        console.log('Failing around line', i);
        console.log(lines.slice(Math.max(0, i - 5), Math.min(lines.length, i + 5)).join('\n'));
        break;
      }
    }
  }
}
