const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const dupTBox = `      rankedQueueTimerInterval = null;\r\n      }\r\n      const tBox = document.getElementById('ranked-timeout-box');\r\n      if (tBox) tBox.style.display = 'none';\r\n      if (rankedSearchTicket) {`;

if (html.includes(dupTBox)) {
  html = html.replace(dupTBox, `      rankedQueueTimerInterval = null;\r\n      }\r\n      if (rankedSearchTicket) {`);
} else {
  console.log("dupTBox pattern with CRLF not directly found, checking LF");
  html = html.replace(/rankedQueueTimerInterval = null;\s*\}\s*const tBox = document\.getElementById\('ranked-timeout-box'\);\s*if \(tBox\) tBox\.style\.display = 'none';\s*if \(rankedSearchTicket\) \{/, `rankedQueueTimerInterval = null;\r\n      }\r\n      if (rankedSearchTicket) {`);
}

const launchTarget = `function executeRankedMatchLaunch(pairData, isHost) {\r\n      isRankedSearching = false;\r\n      if (rankedQueueTimerInterval) {\r\n        clearInterval(rankedQueueTimerInterval);\r\n        rankedQueueTimerInterval = null;\r\n      }`;

const launchRepl = `function executeRankedMatchLaunch(pairData, isHost) {\r\n      isRankedSearching = false;\r\n      if (rankedQueueTimerInterval) {\r\n        clearInterval(rankedQueueTimerInterval);\r\n        rankedQueueTimerInterval = null;\r\n      }\r\n      const timeoutBox = document.getElementById('ranked-timeout-box');\r\n      if (timeoutBox) timeoutBox.style.display = 'none';`;

if (html.includes(launchTarget)) {
  html = html.replace(launchTarget, launchRepl);
}

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log("Cleaned duplicate tBox and updated executeRankedMatchLaunch!");
