const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const sEnd = html.lastIndexOf('</script>');
console.log(JSON.stringify(html.slice(sEnd - 120, sEnd)));
