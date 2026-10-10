const fs = require('fs');
const path = require('path');

function patchFile(filepath) {
  let content = fs.readFileSync(filepath, 'utf8');
  const isCrlf = content.includes('\r\n');
  let normalized = content.replace(/\r\n/g, '\n');

  // 1. UPDATE CSS FOR REROLL BUTTON & PILL
  const oldCssSnippet = [
    '    .btn-quest-reroll {',
    '      background: rgba(255, 255, 255, 0.05);',
    '      border: 1px solid rgba(255, 255, 255, 0.14);',
    '      color: #a4b0be;',
    '      border-radius: 6px;',
    '      padding: 2px 7px;',
    '      font-size: 0.68rem;',
    '      cursor: pointer;',
    '      transition: all 0.2s ease;',
    '      font-weight: 700;',
    '    }',
    '    .btn-quest-reroll:hover {',
    '      background: rgba(212, 175, 55, 0.15);',
    '      border-color: var(--gold-primary);',
    '      color: var(--gold-primary);',
    '    }'
  ].join('\n');

  const newCssSnippet = [
    '    .btn-quest-reroll {',
    '      background: rgba(255, 255, 255, 0.05);',
    '      border: 1px solid rgba(255, 255, 255, 0.14);',
    '      color: #a4b0be;',
    '      border-radius: 6px;',
    '      padding: 3px 8px;',
    '      font-size: 0.68rem;',
    '      cursor: pointer;',
    '      transition: all 0.2s ease;',
    '      font-weight: 700;',
    '      display: inline-flex;',
    '      align-items: center;',
    '      gap: 4px;',
    '    }',
    '    .btn-quest-reroll:hover:not(:disabled) {',
    '      background: rgba(212, 175, 55, 0.18);',
    '      border-color: var(--gold-primary);',
    '      color: var(--gold-primary);',
    '      transform: translateY(-1px);',
    '    }',
    '    .btn-quest-reroll:disabled {',
    '      opacity: 0.40;',
    '      cursor: not-allowed;',
    '      border-color: rgba(255, 255, 255, 0.08);',
    '      color: rgba(255, 255, 255, 0.35);',
    '      background: rgba(0, 0, 0, 0.25);',
    '    }',
    '    .quest-reroll-pill {',
    '      display: inline-flex;',
    '      align-items: center;',
    '      gap: 5px;',
    '      background: rgba(46, 204, 113, 0.12);',
    '      border: 1px solid rgba(46, 204, 113, 0.45);',
    '      color: #2ecc71;',
    '      font-size: 0.72rem;',
    '      font-weight: 800;',
    '      padding: 4px 10px;',
    '      border-radius: 12px;',
    '      letter-spacing: 0.3px;',
    '    }',
    '    .quest-reroll-pill.exhausted {',
    '      background: rgba(255, 255, 255, 0.04);',
    '      border-color: rgba(255, 255, 255, 0.14);',
    '      color: var(--text-muted);',
    '    }'
  ].join('\n');

  if (!normalized.includes(oldCssSnippet)) {
    throw new Error('oldCssSnippet not found in ' + filepath);
  }
  normalized = normalized.replace(oldCssSnippet, newCssSnippet);

  // 2. UPDATE MODAL HEADER
  const oldModalHeader = [
    '        <div style="display:flex; gap:8px;">',
    '          <button class="btn" style="padding:4px 10px; font-size:0.75rem; border-color:var(--border-gold); color:var(--gold-primary);" onclick="resetDailyQuests(true)" title="Rigenera missioni per testing">🔄 Nuove Giornaliere</button>',
    '          <button class="btn-close-modal" onclick="closeQuestsModal()">Chiudi ✖</button>',
    '        </div>'
  ].join('\n');

  const newModalHeader = [
    '        <div style="display:flex; align-items:center; gap:8px;">',
    '          <span id="quest-reroll-status-pill" class="quest-reroll-pill" title="1 cambio missione disponibile per oggi">🔄 Cambio: 1/1</span>',
    '          <button class="btn-close-modal" onclick="closeQuestsModal()">Chiudi ✖</button>',
    '        </div>'
  ].join('\n');

  if (!normalized.includes(oldModalHeader)) {
    throw new Error('oldModalHeader not found in ' + filepath);
  }
  normalized = normalized.replace(oldModalHeader, newModalHeader);

  // 3. UPDATE ensureUserStateQuests & resetDailyQuests & rerollSingleDailyQuest
  const oldCodeMarkerStart = '    function ensureUserStateQuests() {';
  const oldCodeMarkerEnd = '    function trackQuestProgress(actionType, amount = 1) {';

  const sIdx = normalized.indexOf(oldCodeMarkerStart);
  const eIdx = normalized.indexOf(oldCodeMarkerEnd);
  if (sIdx === -1 || eIdx === -1) {
    throw new Error('JS logic markers not found in ' + filepath);
  }

  const newJsBlock = [
    '    function ensureUserStateQuests() {',
    '      if (!userState) return;',
    "      const today = new Date().toISOString().split('T')[0];",
    '      if (!userState.quests || !Array.isArray(userState.quests.daily) || userState.quests.daily.length === 0) {',
    '        userState.quests = {',
    '          lastDailyDate: today,',
    '          daily: pickDailyQuests(CROWNFALL_QUEST_POOL, today),',
    '          milestones: JSON.parse(JSON.stringify(DEFAULT_MILESTONES)),',
    '          rerollsRemaining: 1',
    '        };',
    '      } else {',
    '        // Rotazione automatica a mezzanotte',
    '        if (userState.quests.lastDailyDate !== today) {',
    '          resetDailyQuests(false);',
    '        }',
    "        if (typeof userState.quests.rerollsRemaining !== 'number') {",
    '          userState.quests.rerollsRemaining = 1;',
    '        }',
    '        // Assicura che le pietre miliari siano aggiornate',
    '        if (!Array.isArray(userState.quests.milestones) || userState.quests.milestones.length < DEFAULT_MILESTONES.length) {',
    '          const existingIds = new Set((userState.quests.milestones || []).map(m => m.id));',
    '          const merged = [...(userState.quests.milestones || [])];',
    '          DEFAULT_MILESTONES.forEach(defM => {',
    '            if (!existingIds.has(defM.id)) {',
    '              merged.push(JSON.parse(JSON.stringify(defM)));',
    '            }',
    '          });',
    '          userState.quests.milestones = merged;',
    '        }',
    '      }',
    '      updateQuestsNavBadge();',
    '    }',
    '',
    '    function resetDailyQuests(force = false) {',
    '      if (!userState) return;',
    "      const today = new Date().toISOString().split('T')[0];",
    "      const seed = force ? (today + '_' + Date.now()) : today;",
    '      if (!userState.quests) userState.quests = {};',
    '      userState.quests.lastDailyDate = today;',
    '      userState.quests.daily = pickDailyQuests(CROWNFALL_QUEST_POOL, seed);',
    '      userState.quests.rerollsRemaining = 1; // Ricarica esattamente 1 cambio giornaliero a scelta',
    "      if (typeof saveCloudState === 'function') saveCloudState();",
    '      updateQuestsNavBadge();',
    '      renderQuestsModal();',
    '      renderHomeQuestsSummary();',
    '      if (force) {',
    "        const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');",
    '        showToast(isEn ? "🔄 Daily Quests refreshed! 1 swap available." : "🔄 Nuove 4 Imprese estratte! 1 cambio giornaliero disponibile.");',
    '      }',
    '    }',
    '',
    '    // REROLL DI UNA SINGOLA IMPRESA GIORNALIERA A SCELTA (1 solo cambio al giorno)',
    '    function rerollSingleDailyQuest(questId) {',
    '      if (!userState || !userState.quests || !Array.isArray(userState.quests.daily)) return;',
    "      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');",
    '',
    "      if (typeof userState.quests.rerollsRemaining !== 'number') {",
    '        userState.quests.rerollsRemaining = 1;',
    '      }',
    '',
    '      if (userState.quests.rerollsRemaining <= 0) {',
    '        return showToast(isEn ? "⚠️ Daily swap limit reached (1/1 used for today). Returns tomorrow!" : "⚠️ Hai già utilizzato il tuo cambio giornaliero per oggi (1/1). Ritorna domani a mezzanotte!");',
    '      }',
    '',
    '      const idx = userState.quests.daily.findIndex(q => q.id === questId);',
    '      if (idx === -1) return;',
    '',
    '      const targetQ = userState.quests.daily[idx];',
    '      if (targetQ.claimed || (targetQ.progress || 0) >= targetQ.target) {',
    '        return showToast(isEn ? "Cannot swap a completed or claimed quest." : "Non puoi cambiare un\'impresa già completata o riscossa.");',
    '      }',
    '',
    '      const currentIds = new Set(userState.quests.daily.map(q => q.id));',
    '      const candidates = CROWNFALL_QUEST_POOL.filter(q => !currentIds.has(q.id));',
    '      if (candidates.length === 0) return;',
    '',
    '      const newQ = candidates[Math.floor(Math.random() * candidates.length)];',
    '      userState.quests.daily[idx] = {',
    '        id: newQ.id,',
    '        category: newQ.category,',
    '        title: newQ.title,',
    '        titleEn: newQ.titleEn,',
    '        desc: newQ.desc,',
    '        descEn: newQ.descEn,',
    '        type: newQ.type,',
    '        target: newQ.target,',
    '        progress: 0,',
    '        rewardGold: newQ.rewardGold,',
    '        icon: newQ.icon,',
    "        rarity: newQ.rarity || 'comune',",
    '        claimed: false',
    '      };',
    '',
    '      // Consuma l\'unico cambio giornaliero a disposizione',
    '      userState.quests.rerollsRemaining = 0;',
    '',
    "      if (typeof saveCloudState === 'function') saveCloudState();",
    '      updateQuestsNavBadge();',
    '      renderQuestsModal();',
    '      renderHomeQuestsSummary();',
    '',
    '      showToast(isEn ? "🔄 Quest swapped! Daily swap consumed (0/1 remaining today)." : "🔄 Impresa sostituita! Cambio giornaliero utilizzato (0/1 rimanenti per oggi).");',
    '    }',
    ''
  ].join('\n');

  normalized = normalized.substring(0, sIdx) + newJsBlock + '\n' + normalized.substring(eIdx);

  // 4. UPDATE renderQuestsModal (header tabs, pill update, per-card button)
  const oldModalRenderStart = "      const tabDaily = document.getElementById('tab-quests-daily');";
  const oldModalRenderEnd = '      listEl.innerHTML = quests.map(q => {';

  const mStart = normalized.indexOf(oldModalRenderStart);
  const mEnd = normalized.indexOf(oldModalRenderEnd);
  if (mStart === -1 || mEnd === -1) {
    throw new Error('Modal render markers not found in ' + filepath);
  }

  const newPillLogic = [
    "      const tabDaily = document.getElementById('tab-quests-daily');",
    "      const tabMs = document.getElementById('tab-quests-milestones');",
    '      if (tabDaily) tabDaily.textContent = isEn ? `📅 DAILY QUESTS (${dailyCount})` : `📅 IMPRESE GIORNALIERE (${dailyCount})`;',
    '      if (tabMs) tabMs.textContent = isEn ? `🏆 MILESTONES OF VERIDIA (${msCount})` : `🏆 PIETRE MILIARI DI VERIDIA (${msCount})`;',
    '',
    "      const rerollRemaining = (typeof userState.quests.rerollsRemaining === 'number') ? userState.quests.rerollsRemaining : 1;",
    '      const hasReroll = (rerollRemaining > 0);',
    "      const rerollPill = document.getElementById('quest-reroll-status-pill');",
    '      if (rerollPill) {',
    "        if (currentQuestsTab === 'daily') {",
    "          rerollPill.style.display = 'inline-flex';",
    "          rerollPill.className = 'quest-reroll-pill ' + (hasReroll ? '' : 'exhausted');",
    "          rerollPill.textContent = hasReroll ? (isEn ? '🔄 1 Swap Available' : '🔄 1 Cambio Disponibile') : (isEn ? '🔒 Swap Used (0/1)' : '🔒 Cambio Usato (0/1)');",
    "          rerollPill.title = hasReroll ? (isEn ? 'You can swap 1 daily quest today' : 'Puoi sostituire 1 sola impresa a tua scelta oggi') : (isEn ? 'Daily swap already used for today. Resets at midnight!' : 'Cambio giornaliero già utilizzato per oggi. Ritorna a mezzanotte!');",
    '        } else {',
    "          rerollPill.style.display = 'none';",
    '        }',
    '      }',
    '',
    '      if (quests.length === 0) {',
    '        listEl.innerHTML = `<div style="text-align:center; padding:30px; color:var(--text-muted);">${isEn ? \'No quests available.\' : \'Nessuna impresa disponibile.\'}</div>`;',
    '        return;',
    '      }',
    ''
  ].join('\n');

  normalized = normalized.substring(0, mStart) + newPillLogic + '\n' + normalized.substring(mEnd);

  // 5. UPDATE BUTTON ON CARD
  const oldBtnHtml = [
    '                  <span class="qc-reward-badge">${q.rewardGold ? `+${q.rewardGold} 🪙` : \'\'}${q.rewardPack ? \' + 📦 Box\' : \'\'}</span>',
    "                  ${(currentQuestsTab === 'daily' && !isClaimed && !isReady) ? `",
    '                    <button class="btn-quest-reroll" onclick="rerollSingleDailyQuest(\'${q.id}\')" title="${isEn ? \'Swap quest\' : \'Cambia impresa\'}">🔄</button>',
    "                  ` : ''}"
  ].join('\n');

  const newBtnHtml = [
    '                  <span class="qc-reward-badge">${q.rewardGold ? `+${q.rewardGold} 🪙` : \'\'}${q.rewardPack ? \' + 📦 Box\' : \'\'}</span>',
    "                  ${(currentQuestsTab === 'daily' && !isClaimed && !isReady) ? (",
    '                    hasReroll ? `',
    '                      <button class="btn-quest-reroll" onclick="rerollSingleDailyQuest(\'${q.id}\')" title="${isEn ? \'Swap this quest (1 daily swap available)\' : \'Sostituisci questa impresa (1 cambio a scelta per oggi)\'}">🔄 ${isEn ? \'Swap\' : \'Cambia\'}</button>',
    '                    ` : `',
    '                      <button class="btn-quest-reroll" disabled title="${isEn ? \'Daily swap already used today (0/1)\' : \'Cambio giornaliero già utilizzato per oggi (0/1)\'}">🔒 ${isEn ? \'Used\' : \'Usato\'}</button>',
    '                    `',
    "                  ) : ''}"
  ].join('\n');

  if (!normalized.includes(oldBtnHtml)) {
    throw new Error('oldBtnHtml not found in ' + filepath);
  }
  normalized = normalized.replace(oldBtnHtml, newBtnHtml);

  const finalContent = isCrlf ? normalized.replace(/\n/g, '\r\n') : normalized;
  fs.writeFileSync(filepath, finalContent, 'utf8');
  console.log('Successfully patched: ' + filepath);
}

patchFile(path.join(__dirname, '..', 'index.html'));
patchFile(path.join(__dirname, '..', 'crownfall.html'));
