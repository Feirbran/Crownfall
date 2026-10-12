const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');

const targetOld = `function checkAndShowStarterKit() {
      if (!userState) return;
      // Se l'utente non ha riscattato il kit o ha il vecchio array con tutti e 10 sbloccati senza partite
      if (!userState.starterPackClaimed || (userState.unlockedCommanders && userState.unlockedCommanders.length === 10 && (!userState.matchesPlayed || userState.matchesPlayed === 0))) {
        userState.starterPackClaimed = false;
        setTimeout(() => {
          openStarterKitModal();
        }, 600);
      }
    }`;

const targetNew = `function checkAndShowStarterKit() {
      if (!userState) return;
      if (userState.starterPackClaimed || localStorage.getItem('crownfall_starter_claimed') === 'true') {
        userState.starterPackClaimed = true;
        return;
      }
      setTimeout(() => {
        openStarterKitModal();
      }, 600);
    }`;

if (content.includes(targetOld)) {
  content = content.replace(targetOld, targetNew);
  console.log('Updated checkAndShowStarterKit (LF)');
} else if (content.includes(targetOld.replace(/\n/g, '\r\n'))) {
  content = content.replace(targetOld.replace(/\n/g, '\r\n'), targetNew.replace(/\n/g, '\r\n'));
  console.log('Updated checkAndShowStarterKit (CRLF)');
}

fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');
console.log('Synced index and crownfall');
