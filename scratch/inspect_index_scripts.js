const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');
const scriptMatches = content.match(/<script[\s\S]*?<\/script>/gi) || [];
console.log('Script count in index.html:', scriptMatches.length);
scriptMatches.forEach((s, i) => {
  const src = s.match(/src=["'](.*?)["']/);
  console.log('Script', i, src ? 'SRC: ' + src[1] : 'INLINE, length: ' + s.length);
});
