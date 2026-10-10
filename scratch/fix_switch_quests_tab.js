const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
const crownfallPath = path.join(__dirname, '..', 'crownfall.html');

let html = fs.readFileSync(indexPath, 'utf8');

const oldCode = `    function setQuestsTab(tab) {
      currentQuestsTab = tab;
      const btnDaily = document.getElementById('tab-quests-daily');
      const btnMs = document.getElementById('tab-quests-milestones');
      if (btnDaily && btnMs) {
        btnDaily.classList.toggle('active', tab === 'daily');
        btnMs.classList.toggle('active', tab === 'milestones');
      }
      renderQuestsModal();
    }`;

const newCode = `    function setQuestsTab(tab) {
      currentQuestsTab = tab;
      const btnDaily = document.getElementById('tab-quests-daily');
      const btnMs = document.getElementById('tab-quests-milestones');
      if (btnDaily && btnMs) {
        btnDaily.classList.toggle('active', tab === 'daily');
        btnMs.classList.toggle('active', tab === 'milestones');
      }
      renderQuestsModal();
    }

    function switchQuestsTab(tab) {
      return setQuestsTab(tab);
    }`;

if (!html.includes(oldCode)) {
  const normOld = oldCode.replace(/\r\n/g, '\n');
  const isCrlf = html.includes('\r\n');
  let normHtml = html.replace(/\r\n/g, '\n');
  if (!normHtml.includes(normOld)) throw new Error("oldCode not found");
  normHtml = normHtml.replace(normOld, newCode.replace(/\r\n/g, '\n'));
  html = isCrlf ? normHtml.replace(/\n/g, '\r\n') : normHtml;
} else {
  html = html.replace(oldCode, newCode);
}

fs.writeFileSync(indexPath, html, 'utf8');
fs.writeFileSync(crownfallPath, html, 'utf8');
console.log("Successfully added switchQuestsTab alias to index.html and crownfall.html!");
