const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

function showContext(str, radius = 500) {
  let idx = content.indexOf(str);
  if (idx !== -1) {
    console.log(`=== Found "${str}" at ${idx} ===`);
    console.log(content.substring(Math.max(0, idx - 100), Math.min(content.length, idx + radius)));
  } else {
    console.log(`=== NOT found "${str}" ===`);
  }
}

showContext('let userState = {');
showContext('defaultBaseDeck =');
showContext('function initCollection');
showContext('function openPack');
