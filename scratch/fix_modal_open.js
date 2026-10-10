const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
const crownfallPath = path.join(__dirname, '..', 'crownfall.html');

let html = fs.readFileSync(indexPath, 'utf8');

const oldOpen = `    function openQuestsModal() {
      ensureUserStateQuests();
      const modal = document.getElementById('quests-modal');
      if (!modal) return;
      modal.style.display = 'flex';
      renderQuestsModal();
      if (typeof SoundEngine !== 'undefined' && SoundEngine.paper) {
        SoundEngine.paper();
      }
    }

    function closeQuestsModal() {
      const modal = document.getElementById('quests-modal');
      if (modal) modal.style.display = 'none';
    }`;

const newOpen = `    function openQuestsModal() {
      ensureUserStateQuests();
      const modal = document.getElementById('modal-quests') || document.getElementById('quests-modal');
      if (!modal) return;
      modal.classList.add('active');
      modal.style.display = 'flex';
      modal.style.opacity = '1';
      renderQuestsModal();
      if (typeof SoundEngine !== 'undefined' && SoundEngine.paper) {
        SoundEngine.paper();
      }
    }

    function closeQuestsModal() {
      const modal = document.getElementById('modal-quests') || document.getElementById('quests-modal');
      if (modal) {
        modal.classList.remove('active');
        modal.style.display = 'none';
        modal.style.opacity = '0';
      }
    }`;

if (!html.includes(oldOpen)) {
  // Let's check with normalized newlines
  const normOld = oldOpen.replace(/\r\n/g, '\n');
  const isCrlf = html.includes('\r\n');
  let normHtml = html.replace(/\r\n/g, '\n');
  if (!normHtml.includes(normOld)) throw new Error("oldOpen not found");
  normHtml = normHtml.replace(normOld, newOpen.replace(/\r\n/g, '\n'));
  html = isCrlf ? normHtml.replace(/\n/g, '\r\n') : normHtml;
} else {
  html = html.replace(oldOpen, newOpen);
}

fs.writeFileSync(indexPath, html, 'utf8');
fs.writeFileSync(crownfallPath, html, 'utf8');
console.log("Successfully updated openQuestsModal and closeQuestsModal for modal-quests with .active class!");
