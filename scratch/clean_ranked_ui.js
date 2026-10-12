const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const sIdx = html.indexOf("document.getElementById('ranked-idle-box').style.display = 'none';");
if (sIdx === -1) {
  console.error("sIdx not found");
  process.exit(1);
}

const eIdx = html.indexOf("updateRankedQueueDisplay();", sIdx);
if (eIdx === -1) {
  console.error("eIdx not found");
  process.exit(1);
}

const originalPart = html.substring(sIdx, eIdx);
const newPart = `document.getElementById('ranked-idle-box').style.display = 'none';\r\n      document.getElementById('ranked-timeout-box').style.display = 'none';\r\n      const qBox = document.getElementById('ranked-queue-box');\r\n      if (qBox) {\r\n        qBox.innerHTML = \`\\r\n          <div class="radar-pulse-ring">\\r\n            <span style="font-size: 1.8rem;">⚔️</span>\\r\n          </div>\\r\n          <div>\\r\n            <div style="font-family: 'Cinzel', serif; font-size: 1.25rem; font-weight: 900; color: #fff; letter-spacing: 1px;">RICERCA CONDOTTIERO IN CORSO...</div>\\r\n            <div id="ranked-queue-elo-range" style="font-size: 0.8rem; color: var(--gold-primary); font-weight: 700; margin-top: 4px;">Filtro ELO: 850 — 1150 ELO</div>\\r\n          </div>\\r\n          <div style="display: flex; align-items: baseline; gap: 8px;">\\r\n            <span style="font-size: 0.78rem; color: #a4b0be; text-transform: uppercase;">Tempo trascorso:</span>\\r\n            <span id="ranked-queue-timer" style="font-family: 'Cinzel', serif; font-size: 1.6rem; font-weight: 900; color: #fff;">00:00</span>\\r\n          </div>\\r\n          <button class="btn btn-crimson" onclick="cancelRankedMatchmaking()" style="font-weight: 800; padding: 10px 24px; font-size: 0.84rem; margin-top: 6px;">\\r\n            🛑 ANNULLA RICERCA\\r\n          </button>\\r\n        \`;\\r\n        qBox.style.display = 'flex';\\r\n      }\r\n\r\n      `;

html = html.replace(originalPart, newPart);

const launchIdx = html.indexOf("function executeRankedMatchLaunch(pairData, isHost) {");
if (launchIdx !== -1) {
  const intIdx = html.indexOf("rankedQueueTimerInterval = null;", launchIdx);
  if (intIdx !== -1) {
    const insertPt = intIdx + "rankedQueueTimerInterval = null;\r\n      }".length;
    // let's check what's right there
    const slice = html.substring(launchIdx, launchIdx + 200);
    console.log("Found launchIdx:", slice);
    const targetLaunch = "rankedQueueTimerInterval = null;\r\n      }";
    if (html.includes(targetLaunch)) {
      html = html.replace(targetLaunch, "rankedQueueTimerInterval = null;\r\n      }\r\n      const tBox = document.getElementById('ranked-timeout-box');\r\n      if (tBox) tBox.style.display = 'none';");
    }
  }
}

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log("SUCCESSFULLY UPDATED!");
