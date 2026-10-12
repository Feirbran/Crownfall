const fs = require('fs');

console.log("Applying modal and Home cards clickability fix...");

let html = fs.readFileSync('index.html', 'utf8');
const isCRLF = html.includes('\r\n');
function norm(s) { return s.replace(/\r\n/g, '\n'); }

let content = norm(html);

// 1. UPDATE CSS FOR .battle-modal-backdrop
const oldModalBackdropCSS = `.battle-modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(4, 5, 8, 0.84);
      backdrop-filter: blur(8px);
      z-index: 90000;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
      opacity: 0;
      transition: opacity 0.2s ease-out;
    }
    .battle-modal-backdrop.active {
      display: flex;
      opacity: 1;
    }`;

const newModalBackdropCSS = `.battle-modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(4, 5, 8, 0.84);
      backdrop-filter: blur(8px);
      z-index: 90000;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease-out;
    }
    .battle-modal-backdrop.active,
    .battle-modal-backdrop[style*="display: flex"],
    .battle-modal-backdrop[style*="display:flex"] {
      display: flex !important;
      opacity: 1 !important;
      pointer-events: auto !important;
    }`;

content = content.replace(oldModalBackdropCSS, newModalBackdropCSS);

// 2. ENSURE .home-engagement-strip and .eng-card have explicit z-index and pointer-events
const oldEngStripCSS = `.home-engagement-strip {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 16px;
      margin-top: 18px;
      margin-bottom: 22px;
    }

    .eng-card {
      background: linear-gradient(135deg, rgba(19, 23, 34, 0.95) 0%, rgba(10, 13, 20, 0.98) 100%);
      border: 1.5px solid var(--border-frame);
      border-radius: 12px;
      padding: 16px 18px;
      position: relative;
      overflow: hidden;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.65);
      transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      cursor: pointer;
    }`;

const newEngStripCSS = `.home-engagement-strip {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 16px;
      margin-top: 18px;
      margin-bottom: 22px;
      position: relative;
      z-index: 10;
      pointer-events: auto;
    }

    .eng-card {
      background: linear-gradient(135deg, rgba(19, 23, 34, 0.95) 0%, rgba(10, 13, 20, 0.98) 100%);
      border: 1.5px solid var(--border-frame);
      border-radius: 12px;
      padding: 16px 18px;
      position: relative;
      overflow: hidden;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.65);
      transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      cursor: pointer;
      user-select: none;
      z-index: 10;
      pointer-events: auto;
    }`;

content = content.replace(oldEngStripCSS, newEngStripCSS);

// 3. UPDATE checkAndShowStarterKit & closeStarterKitModal
const oldStarterKitJS = `    // 1. STARTER KIT
    function checkAndShowStarterKit() {
      if (!userState) return;
      if (!userState.starterPackClaimed) {
        setTimeout(() => {
          const m = document.getElementById('modal-starter-kit');
          if (m) m.style.display = 'flex';
        }, 600);
      }
    }

    function closeStarterKitModal() {
      const m = document.getElementById('modal-starter-kit');
      if (m) m.style.display = 'none';
    }`;

const newStarterKitJS = `    // 1. STARTER KIT
    function checkAndShowStarterKit() {
      if (!userState) return;
      if (!userState.starterPackClaimed) {
        setTimeout(() => {
          const m = document.getElementById('modal-starter-kit');
          if (m) {
            m.classList.add('active');
            m.style.display = 'flex';
            m.style.opacity = '1';
            m.style.pointerEvents = 'auto';
          }
        }, 600);
      }
    }

    function openStarterKitModal() {
      const m = document.getElementById('modal-starter-kit');
      if (m) {
        m.classList.add('active');
        m.style.display = 'flex';
        m.style.opacity = '1';
        m.style.pointerEvents = 'auto';
      }
    }

    function closeStarterKitModal() {
      const m = document.getElementById('modal-starter-kit');
      if (m) {
        m.classList.remove('active');
        m.style.display = 'none';
        m.style.opacity = '';
        m.style.pointerEvents = '';
      }
    }`;

content = content.replace(oldStarterKitJS, newStarterKitJS);

// 4. UPDATE openDailyLoginModal & closeDailyLoginModal
const oldDailyLoginEnd = `      const m = document.getElementById('modal-daily-login');
      if (m) m.style.display = 'flex';
      updateEngagementWidgets();
    }

    function closeDailyLoginModal() {
      const m = document.getElementById('modal-daily-login');
      if (m) m.style.display = 'none';
    }`;

const newDailyLoginEnd = `      const m = document.getElementById('modal-daily-login');
      if (m) {
        m.classList.add('active');
        m.style.display = 'flex';
        m.style.opacity = '1';
        m.style.pointerEvents = 'auto';
        if (typeof playSfx === 'function') playSfx('turn');
      }
      updateEngagementWidgets();
    }

    function closeDailyLoginModal() {
      const m = document.getElementById('modal-daily-login');
      if (m) {
        m.classList.remove('active');
        m.style.display = 'none';
        m.style.opacity = '';
        m.style.pointerEvents = '';
      }
    }`;

content = content.replace(oldDailyLoginEnd, newDailyLoginEnd);

// 5. UPDATE openRankedLeaderboardModal & closeRankedLeaderboardModal
const oldRankedEnd = `      const m = document.getElementById('modal-ranked-leaderboard');
      if (m) m.style.display = 'flex';
    }

    function closeRankedLeaderboardModal() {
      const m = document.getElementById('modal-ranked-leaderboard');
      if (m) m.style.display = 'none';
    }`;

const newRankedEnd = `      const m = document.getElementById('modal-ranked-leaderboard');
      if (m) {
        m.classList.add('active');
        m.style.display = 'flex';
        m.style.opacity = '1';
        m.style.pointerEvents = 'auto';
        if (typeof playSfx === 'function') playSfx('turn');
      }
    }

    function closeRankedLeaderboardModal() {
      const m = document.getElementById('modal-ranked-leaderboard');
      if (m) {
        m.classList.remove('active');
        m.style.display = 'none';
        m.style.opacity = '';
        m.style.pointerEvents = '';
      }
    }`;

content = content.replace(oldRankedEnd, newRankedEnd);

// 6. UPDATE openTacticalPuzzleModal & closeTacticalPuzzleModal
const oldPuzzleEnd = `      const m = document.getElementById('modal-tactical-puzzle');
      if (m) m.style.display = 'flex';
    }

    function closeTacticalPuzzleModal() {
      const m = document.getElementById('modal-tactical-puzzle');
      if (m) m.style.display = 'none';
    }`;

const newPuzzleEnd = `      const m = document.getElementById('modal-tactical-puzzle');
      if (m) {
        m.classList.add('active');
        m.style.display = 'flex';
        m.style.opacity = '1';
        m.style.pointerEvents = 'auto';
        if (typeof playSfx === 'function') playSfx('turn');
      }
    }

    function closeTacticalPuzzleModal() {
      const m = document.getElementById('modal-tactical-puzzle');
      if (m) {
        m.classList.remove('active');
        m.style.display = 'none';
        m.style.opacity = '';
        m.style.pointerEvents = '';
      }
    }`;

content = content.replace(oldPuzzleEnd, newPuzzleEnd);

// 7. UPDATE openDeckCodeModal & closeDeckCodeModal
const oldDeckCodeEnd = `      const m = document.getElementById('modal-deck-code');
      if (m) m.style.display = 'flex';
    }

    function closeDeckCodeModal() {
      const m = document.getElementById('modal-deck-code');
      if (m) m.style.display = 'none';
    }`;

const newDeckCodeEnd = `      const m = document.getElementById('modal-deck-code');
      if (m) {
        m.classList.add('active');
        m.style.display = 'flex';
        m.style.opacity = '1';
        m.style.pointerEvents = 'auto';
      }
    }

    function closeDeckCodeModal() {
      const m = document.getElementById('modal-deck-code');
      if (m) {
        m.classList.remove('active');
        m.style.display = 'none';
        m.style.opacity = '';
        m.style.pointerEvents = '';
      }
    }`;

content = content.replace(oldDeckCodeEnd, newDeckCodeEnd);

// 8. ADD onclick to top-right badges in the 3 cards so clicking them also opens the modal!
content = content.replace(
  'id="daily-login-badge-status">RISCATTA ORA</span>',
  'id="daily-login-badge-status" onclick="event.stopPropagation(); openDailyLoginModal()" style="cursor: pointer;">RISCATTA ORA</span>'
);
content = content.replace(
  'id="home-ranked-tier-badge">🥈 ARGENTO</span>',
  'id="home-ranked-tier-badge" onclick="event.stopPropagation(); openRankedLeaderboardModal()" style="cursor: pointer;">🥈 ARGENTO</span>'
);
content = content.replace(
  'id="puzzle-badge-status">+100 🪙 DISPONIBILE</span>',
  'id="puzzle-badge-status" onclick="event.stopPropagation(); openTacticalPuzzleModal()" style="cursor: pointer;">+100 🪙 DISPONIBILE</span>'
);

if (isCRLF) {
  content = content.replace(/\n/g, '\r\n');
}

fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');

console.log("✓ Applied modal visibility and Home cards clickability fix successfully!");
