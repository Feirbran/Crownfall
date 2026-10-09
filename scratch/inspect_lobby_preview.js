const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const pos = html.indexOf('function updateLobbyP2Preview(');
if (pos !== -1) {
  console.log(html.slice(pos, pos + 1500));
} else {
  console.log('updateLobbyP2Preview not found');
}

const pos2 = html.indexOf('function onLobbyDeckChanged(');
if (pos2 !== -1) {
  console.log(html.slice(pos2, pos2 + 1500));
}
