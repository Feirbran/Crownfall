const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
const crownfallPath = path.join(__dirname, '..', 'crownfall.html');

let html = fs.readFileSync(indexPath, 'utf8');

const oldRenderModal = `      listEl.innerHTML = quests.map(q => {
        const title = isEn ? (q.titleEn || q.title) : q.title;
        const desc = isEn ? (q.descEn || q.desc) : q.desc;
        const prog = Math.min(q.target, q.progress || 0);
        const pct = Math.min(100, Math.round((prog / q.target) * 100));
        const isReady = prog >= q.target && !q.claimed;
        const isClaimed = q.claimed;
        const rarity = q.rarity || 'comune';
        const rarityLabel = isEn ? rarity.replace('_', ' ').toUpperCase() : rarity.replace('_', ' ').toUpperCase();

        return \`
          <div class="quest-card \${isReady ? 'ready-to-claim' : ''} \${isClaimed ? 'claimed' : ''}">
            <div class="quest-card-header">
              <div class="quest-title-block">
                <span class="quest-icon">\${q.icon || '⚔️'}</span>
                <div>
                  <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                    <span class="quest-title">\${title}</span>
                    <span class="quest-rarity-badge \${rarity}">\${rarityLabel}</span>
                  </div>
                  <div class="quest-desc">\${desc}</div>
                </div>
              </div>
              <div style="display:flex; align-items:center; gap:8px;">
                <div class="quest-reward-pill">
                  \${q.rewardGold ? \\\`+\\\${q.rewardGold} 🪙\\\` : ''}
                  \${q.rewardPack ? ' + 📦 Box' : ''}
                </div>
                \${(currentQuestsTab === 'daily' && !isClaimed && !isReady) ? \\\`
                  <button class="btn-quest-reroll" onclick="rerollSingleDailyQuest('\\\${q.id}')" title="\\\${isEn ? 'Swap quest' : 'Cambia impresa'}">🔄</button>
                \\\` : ''}
              </div>
            </div>
            <div class="quest-progress-row">
              <div class="quest-progress-bar-bg">
                <div class="quest-progress-bar-fill \${pct >= 100 ? 'complete' : ''}" style="width: \${pct}%;"></div>
              </div>
              <span class="quest-progress-text">\${prog}/\${q.target}</span>
              \${isReady ? \\\`
                <button class="btn-claim-quest" onclick="claimQuestReward('\\\${q.id}')">
                  \\\${isEn ? '✨ Claim' : '✨ Riscatta'}
                </button>
              \\\` : (isClaimed ? \\\`
                <span style="color:#2ecc71; font-weight:800; font-size:0.75rem;">\\\${isEn ? '✓ Claimed' : '✓ Riscosso'}</span>
              \\\` : '')}
            </div>
          </div>
        \`;
      }).join('');`;

// Let's find this block cleanly in index.html
const isCrlf = html.includes('\r\n');
let normHtml = html.replace(/\r\n/g, '\n');

const startMarker = `      listEl.innerHTML = quests.map(q => {`;
const endMarker = `      }).join('');\n    }`;

const sIdx = normHtml.indexOf(startMarker);
const eIdx = normHtml.indexOf(endMarker, sIdx);

if (sIdx === -1 || eIdx === -1) {
  throw new Error(`renderQuestsModal card mapping markers not found! sIdx: ${sIdx}, eIdx: ${eIdx}`);
}

const newCardTemplate = `      listEl.innerHTML = quests.map(q => {
        const title = isEn ? (q.titleEn || q.title) : q.title;
        const desc = isEn ? (q.descEn || q.desc) : q.desc;
        const prog = Math.min(q.target, q.progress || 0);
        const pct = Math.min(100, Math.round((prog / q.target) * 100));
        const isReady = prog >= q.target && !q.claimed;
        const isClaimed = q.claimed;
        const rarity = q.rarity || 'comune';
        const rarityLabel = isEn ? rarity.replace('_', ' ').toUpperCase() : rarity.replace('_', ' ').toUpperCase();

        return \`
          <div class="quest-card \${isReady ? 'ready-to-claim' : ''} \${isClaimed ? 'claimed' : ''}">
            <div class="qc-icon-wrap">\${q.icon || '⚔️'}</div>
            <div class="qc-content">
              <div class="qc-title-row">
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                  <span class="qc-title">\${title}</span>
                  <span class="quest-rarity-badge \${rarity}">\${rarityLabel}</span>
                </div>
                <div style="display:flex; align-items:center; gap:8px;">
                  <span class="qc-reward-badge">\${q.rewardGold ? \`+\${q.rewardGold} 🪙\` : ''}\${q.rewardPack ? ' + 📦 Box' : ''}</span>
                  \${(currentQuestsTab === 'daily' && !isClaimed && !isReady) ? \`
                    <button class="btn-quest-reroll" onclick="rerollSingleDailyQuest('\${q.id}')" title="\${isEn ? 'Swap quest' : 'Cambia impresa'}">🔄</button>
                  \` : ''}
                </div>
              </div>
              <div class="qc-desc">\${desc}</div>
              <div style="display:flex; align-items:center; gap:12px;">
                <div class="hqw-progress-bar-bg" style="flex:1;">
                  <div class="hqw-progress-bar-fill \${pct >= 100 ? 'complete' : ''}" style="width: \${pct}%;"></div>
                </div>
                <span style="font-size:0.75rem; font-weight:800; color:var(--text-muted); min-width:36px; text-align:right;">\${prog}/\${q.target}</span>
              </div>
            </div>
            \${isReady ? \`
              <button class="qc-btn-claim" onclick="claimQuestReward('\${q.id}')">
                \${isEn ? '✨ Claim' : '✨ Riscatta'}
              </button>
            \` : (isClaimed ? \`
              <span class="qc-status-pill claimed">\${isEn ? '✓ Claimed' : '✓ Riscosso'}</span>
            \` : \`
              <span class="qc-status-pill">\${prog}/\${q.target}</span>
            \`)}
          </div>
        \`;
      }).join('');`;

normHtml = normHtml.substring(0, sIdx) + newCardTemplate + normHtml.substring(eIdx + `      }).join('');`.length);

const finalOutput = isCrlf ? normHtml.replace(/\n/g, '\r\n') : normHtml;

fs.writeFileSync(indexPath, finalOutput, 'utf8');
fs.writeFileSync(crownfallPath, finalOutput, 'utf8');
console.log("Successfully updated quest cards HTML to use full .qc-... design system!");
