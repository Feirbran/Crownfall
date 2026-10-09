const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

function replaceNormalize(source, searchPattern, replacement) {
  if (source.includes(searchPattern)) {
    return source.replace(searchPattern, replacement);
  }
  const isCRLF = source.includes('\r\n');
  const normalizedSource = source.replace(/\r\n/g, '\n');
  const normalizedSearch = searchPattern.replace(/\r\n/g, '\n');
  if (normalizedSource.includes(normalizedSearch)) {
    let replaced = normalizedSource.replace(normalizedSearch, replacement.replace(/\r\n/g, '\n'));
    if (isCRLF) {
      replaced = replaced.replace(/\n/g, '\r\n');
    }
    return replaced;
  }
  throw new Error('Search pattern not found: ' + searchPattern.slice(0, 80));
}

// 1. getLobbyMoveLabel
const oldLobbyMoveLabel = `function getLobbyMoveLabel(move) {
      if (!move) return '1 Casella';
      const m = String(move).toLowerCase();
      if (m === 'orth' || m === 'ortho') return 'Ortogonale (1)';
      if (m === 'orth2' || m === 'ortho2') return 'Orto (2)';
      if (m === 'diag') return 'Diagonale (1)';
      if (m === 'diag2') return 'Diag (2)';
      if (m === 'knight') return 'Balzo a L';
      if (m === 'omni') return 'Omni (8 dir)';
      if (m === 'none') return 'Statico';
      return move;
    }`;

const newLobbyMoveLabel = `function getLobbyMoveLabel(move) {
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      if (!move) return isEn ? '1 Tile' : '1 Casella';
      const m = String(move).toLowerCase();
      if (m === 'orth' || m === 'ortho') return isEn ? 'Orthogonal (1)' : 'Ortogonale (1)';
      if (m === 'orth2' || m === 'ortho2') return isEn ? 'Ortho (2)' : 'Orto (2)';
      if (m === 'diag') return isEn ? 'Diagonal (1)' : 'Diagonale (1)';
      if (m === 'diag2') return isEn ? 'Diag (2)' : 'Diag (2)';
      if (m === 'knight') return isEn ? 'L-Leap' : 'Balzo a L';
      if (m === 'omni') return isEn ? 'Omni (8 dir)' : 'Omni (8 dir)';
      if (m === 'none') return isEn ? 'Static' : 'Statico';
      return move;
    }`;

html = replaceNormalize(html, oldLobbyMoveLabel, newLobbyMoveLabel);
console.log('1. getLobbyMoveLabel updated.');

// 2. renderLobbyCommanderCard
const oldLobbyCommCard = `function renderLobbyCommanderCard(c, roleLabel, isEnemy) {
      if (!c) return '';
      const rarity = c.rarity || 'legendary';
      const rarityName = RARITY_NAMES[rarity] || 'LEGGENDA';
      const moveText = getLobbyMoveLabel(c.move || c.rawMove);
      const factionName = c.faction || 'Neutrale';
      const borderColor = isEnemy ? 'rgba(235, 77, 75, 0.4)' : 'rgba(229, 185, 88, 0.4)';
      const nameColor = isEnemy ? '#ff7675' : 'var(--gold-primary)';
      const roleColor = isEnemy ? '#ff7675' : '#9ec5fe';

      return '<div class="lobby-comm-card-inner" style="border-color: ' + borderColor + ';">' +
        '<div class="lobby-comm-header">' +
          '<span class="lobby-comm-role" style="color: ' + roleColor + ';">' +
            (isEnemy ? '👹 ' : '👑 ') + roleLabel +
          '</span>' +
          '<span class="rarity-badge ' + rarity + '">' + rarityName + '</span>' +
        '</div>' +
        '<div class="lobby-comm-identity">' +
          '<span class="lobby-comm-glyph">' + (c.glyph || '🛡️') + '</span>' +
          '<div class="lobby-comm-names">' +
            '<div class="lobby-comm-name" style="color: ' + nameColor + ';">' + c.name + '</div>' +
            '<div class="lobby-comm-tags">' +
              '<span class="lobby-comm-tag faction-' + factionName.toLowerCase() + '">' + factionName + '</span>' +
              '<span class="lobby-comm-tag set-tag">Set ' + (c.set || 'α') + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="lobby-comm-stats-grid">' +
          '<div class="lobby-stat-badge stat-pv"><span class="stat-icon">❤️</span><span class="stat-lbl">PV</span><span class="stat-val">' + c.hp + '</span></div>' +
          '<div class="lobby-stat-badge stat-att"><span class="stat-icon">⚔️</span><span class="stat-lbl">ATT</span><span class="stat-val">' + c.att + '</span></div>' +
          '<div class="lobby-stat-badge stat-move"><span class="stat-icon">👟</span><span class="stat-lbl">Passo</span><span class="stat-val">' + moveText + '</span></div>' +
        '</div>' +
        '<div class="lobby-comm-rite-box">' +
          '<div class="lobby-rite-header">' +
            '<span class="lobby-rite-icon">🩸</span>' +
            '<span class="lobby-rite-title">' + (c.rite ? 'Rito: ' + c.rite : 'Potere del Condottiero') + '</span>' +
            '<span class="lobby-rite-cost-badge">' + (c.riteCost || c.bloodCost || 3) + ' 🩸</span>' +
          '</div>' +
          '<div class="lobby-rite-desc">' + (c.riteDesc || c.desc || '') + '</div>' +
        '</div>' +
      '</div>';
    }`;

const newLobbyCommCard = `function renderLobbyCommanderCard(c, roleLabel, isEnemy) {
      if (!c) return '';
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      const rarity = c.rarity || 'legendary';
      const rarityName = isEn ? (RARITY_NAMES_EN[rarity] || 'LEGENDARY') : (RARITY_NAMES[rarity] || 'LEGGENDA');
      const moveText = getLobbyMoveLabel(c.move || c.rawMove);
      const factionKey = c.faction || 'Neutral';
      const factionNamesEn = {
        Ferro: 'Iron',
        Ceneri: 'Ashes',
        Marea: 'Tide',
        Silenzio: 'Silence',
        Forgia: 'Forge',
        Neutral: 'Neutral'
      };
      const factionName = isEn ? (factionNamesEn[factionKey] || factionKey) : (factionKey === 'Neutral' ? 'Neutrale' : factionKey);
      const borderColor = isEnemy ? 'rgba(235, 77, 75, 0.4)' : 'rgba(229, 185, 88, 0.4)';
      const nameColor = isEnemy ? '#ff7675' : 'var(--gold-primary)';
      const roleColor = isEnemy ? '#ff7675' : '#9ec5fe';
      const displayRole = roleLabel ? roleLabel : (isEnemy ? (isEn ? 'Enemy AI Commander' : 'Condottiero IA Nemico') : (isEn ? 'Your Commander' : 'Tuo Condottiero'));

      let riteTitle = isEn ? 'Supreme Rite' : "Rito d'Armi";
      let riteDesc = c.riteDesc || c.desc || '';
      if (isEn && typeof COMMANDERS_I18N !== 'undefined' && COMMANDERS_I18N.en && COMMANDERS_I18N.en[c.name]) {
        const enData = COMMANDERS_I18N.en[c.name];
        if (enData.rite) riteTitle = enData.rite;
        if (enData.desc) riteDesc = enData.desc;
      } else if (c.rite) {
        riteTitle = (isEn ? 'Rite: ' : 'Rito: ') + c.rite;
      }

      return '<div class="lobby-comm-card-inner" style="border-color: ' + borderColor + ';">' +
        '<div class="lobby-comm-header">' +
          '<span class="lobby-comm-role" style="color: ' + roleColor + ';">' +
            (isEnemy ? '👹 ' : '👑 ') + displayRole +
          '</span>' +
          '<span class="rarity-badge ' + rarity + '">' + rarityName + '</span>' +
        '</div>' +
        '<div class="lobby-comm-identity">' +
          '<span class="lobby-comm-glyph">' + (c.glyph || '🛡️') + '</span>' +
          '<div class="lobby-comm-names">' +
            '<div class="lobby-comm-name" style="color: ' + nameColor + ';">' + getCardDisplayName(c) + '</div>' +
            '<div class="lobby-comm-tags">' +
              '<span class="lobby-comm-tag faction-' + String(c.faction || '').toLowerCase() + '">' + factionName + '</span>' +
              '<span class="lobby-comm-tag set-tag">Set ' + (c.set || 'α') + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="lobby-comm-stats-grid">' +
          '<div class="lobby-stat-badge stat-pv"><span class="stat-icon">❤️</span><span class="stat-lbl">' + (isEn ? 'HP' : 'PV') + '</span><span class="stat-val">' + c.hp + '</span></div>' +
          '<div class="lobby-stat-badge stat-att"><span class="stat-icon">⚔️</span><span class="stat-lbl">' + (isEn ? 'ATK' : 'ATT') + '</span><span class="stat-val">' + c.att + '</span></div>' +
          '<div class="lobby-stat-badge stat-move"><span class="stat-icon">👟</span><span class="stat-lbl">' + (isEn ? 'Move' : 'Passo') + '</span><span class="stat-val">' + moveText + '</span></div>' +
        '</div>' +
        '<div class="lobby-comm-rite-box">' +
          '<div class="lobby-rite-header">' +
            '<span class="lobby-rite-icon">🩸</span>' +
            '<span class="lobby-rite-title">' + riteTitle + '</span>' +
            '<span class="lobby-rite-cost-badge">' + (c.riteCost || c.bloodCost || 3) + ' 🩸</span>' +
          '</div>' +
          '<div class="lobby-rite-desc">' + riteDesc + '</div>' +
        '</div>' +
      '</div>';
    }`;

html = replaceNormalize(html, oldLobbyCommCard, newLobbyCommCard);
console.log('2. renderLobbyCommanderCard updated.');

// 3. showVictoryModal
const oldVictoryModal = `function showVictoryModal(isVictory, goldReward = 100) {
      const overlay = document.getElementById('battle-end-overlay');
      if (!overlay) return;
      const iconEl = document.getElementById('bem-icon');
      const titleEl = document.getElementById('bem-title');
      const descEl = document.getElementById('bem-desc');
      const rewardEl = document.getElementById('bem-reward');

      if (isVictory) {
        if (iconEl) iconEl.textContent = '👑';
        if (titleEl) {
          titleEl.textContent = 'VITTORIA TRIONFALE';
          titleEl.className = 'bem-title';
        }
        if (descEl) descEl.textContent = 'Il Comandante nemico è caduto! Hai conquistato il Frammento della Corona.';
        if (rewardEl) {
          rewardEl.style.display = 'block';
          rewardEl.textContent = \`+\${goldReward} 🪙 Monete d'Oro Guadagnate!\`;
        }
      } else {
        if (iconEl) iconEl.textContent = '💀';
        if (titleEl) {
          titleEl.textContent = 'SCONFITTA';
          titleEl.className = 'bem-title defeat';
        }
        if (descEl) descEl.textContent = 'Il tuo Comandante è caduto. Riorganizza il tuo grimorio e torna a combattere!';
        if (rewardEl) rewardEl.style.display = 'none';
      }
      overlay.classList.add('active');
    }`;

const newVictoryModal = `function showVictoryModal(isVictory, goldReward = 100) {
      const overlay = document.getElementById('battle-end-overlay');
      if (!overlay) return;
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      const iconEl = document.getElementById('bem-icon');
      const titleEl = document.getElementById('bem-title');
      const descEl = document.getElementById('bem-desc');
      const rewardEl = document.getElementById('bem-reward');

      if (isVictory) {
        if (iconEl) iconEl.textContent = '👑';
        if (titleEl) {
          titleEl.textContent = isEn ? 'TRIUMPHANT VICTORY' : 'VITTORIA TRIONFALE';
          titleEl.className = 'bem-title';
        }
        if (descEl) descEl.textContent = isEn ? 'The enemy Commander has fallen! You claimed the Crown Shard.' : 'Il Comandante nemico è caduto! Hai conquistato il Frammento della Corona.';
        if (rewardEl) {
          rewardEl.style.display = 'block';
          rewardEl.textContent = isEn ? \`+\${goldReward} 🪙 Gold Coins Earned!\` : \`+\${goldReward} 🪙 Monete d'Oro Guadagnate!\`;
        }
      } else {
        if (iconEl) iconEl.textContent = '💀';
        if (titleEl) {
          titleEl.textContent = isEn ? 'DEFEAT' : 'SCONFITTA';
          titleEl.className = 'bem-title defeat';
        }
        if (descEl) descEl.textContent = isEn ? 'Your Commander has fallen. Reorganize your Spellbook and return to the fray!' : 'Il tuo Comandante è caduto. Riorganizza il tuo grimorio e torna a combattere!';
        if (rewardEl) rewardEl.style.display = 'none';
      }

      const bemBtns = overlay.querySelectorAll('.bem-actions button');
      if (bemBtns.length >= 3) {
        bemBtns[0].textContent = isEn ? '⚔️ PLAY AGAIN (QUICK BATTLE)' : '⚔️ GIOCA ANCORA (BATTAGLIA RAPIDA)';
        bemBtns[1].textContent = isEn ? '📦 Open Packs in Market' : '📦 Apri Box nel Mercato';
        bemBtns[2].textContent = isEn ? '🏛️ Back to Main Menu' : '🏛️ Torna al Menu Principale';
      }

      overlay.classList.add('active');
    }`;

html = replaceNormalize(html, oldVictoryModal, newVictoryModal);
console.log('3. showVictoryModal updated.');

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log('Successfully saved to index.html and crownfall.html! Parity maintained.');
