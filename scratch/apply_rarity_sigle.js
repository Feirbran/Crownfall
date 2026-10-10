const fs = require('fs');
const path = require('path');

function patchFile(filepath) {
  let content = fs.readFileSync(filepath, 'utf8');
  const isCrlf = content.includes('\r\n');
  let normalized = content.replace(/\r\n/g, '\n');

  // 1. Static HTML badges
  normalized = normalized.replace('<span class="avc-rarity">COMUNE</span>', '<span class="avc-rarity">C</span>');
  normalized = normalized.replace('<span class="rarity-badge common" id="hcp-rarity-badge">COMUNE</span>', '<span class="rarity-badge common" id="hcp-rarity-badge">C</span>');
  normalized = normalized.replace('<span class="rarity-badge common" id="sc-rarity-badge">COMUNE</span>', '<span class="rarity-badge common" id="sc-rarity-badge">C</span>');

  // 2. CSS for quest-rarity-badge (add min-width & center text for compact sigle)
  const oldBadgeCss = `    .quest-rarity-badge {
      font-size: 0.62rem;
      font-weight: 800;
      text-transform: uppercase;
      padding: 1px 6px;
      border-radius: 4px;
      letter-spacing: 0.5px;
      display: inline-block;
    }`;

  const newBadgeCss = `    .quest-rarity-badge {
      font-size: 0.62rem;
      font-weight: 900;
      text-transform: uppercase;
      padding: 1px 6px;
      min-width: 22px;
      text-align: center;
      border-radius: 4px;
      letter-spacing: 0.5px;
      display: inline-block;
    }`;

  if (normalized.includes(oldBadgeCss)) {
    normalized = normalized.replace(oldBadgeCss, newBadgeCss);
  }

  // 3. Quests modal rendering
  const oldQuestRarity = `        const rarity = q.rarity || 'comune';
        const rarityLabel = isEn ? rarity.replace('_', ' ').toUpperCase() : rarity.replace('_', ' ').toUpperCase();`;

  const newQuestRarity = `        const rarity = q.rarity || 'comune';
        const QUEST_RARITY_SIGLE = { comune: 'C', non_comune: 'NC', rara: 'R', leggendaria: 'L' };
        const rarityLabel = QUEST_RARITY_SIGLE[rarity] || 'C';`;

  if (!normalized.includes(oldQuestRarity)) {
    throw new Error('oldQuestRarity not found in ' + filepath);
  }
  normalized = normalized.replace(oldQuestRarity, newQuestRarity);

  // 4. RARITY_NAMES_EN
  const oldRarityEn = `    const RARITY_NAMES_EN = {
      common: 'Common', uncommon: 'Uncommon', rare: 'Rare', mythic: 'Mythic', legendary: 'Legendary',
      C: 'Common', U: 'Uncommon', R: 'Rare', M: 'Mythic', L: 'Legendary'
    };`;

  const newRarityEn = `    const RARITY_NAMES_EN = {
      common: 'C', uncommon: 'NC', rare: 'R', mythic: 'M', legendary: 'L',
      C: 'C', U: 'NC', R: 'R', M: 'M', L: 'L'
    };`;

  if (!normalized.includes(oldRarityEn)) {
    throw new Error('oldRarityEn not found in ' + filepath);
  }
  normalized = normalized.replace(oldRarityEn, newRarityEn);

  // 5. RARITY_NAMES
  const oldRarityIt = `    const RARITY_NAMES = {
      common: 'Comune', uncommon: 'Non Comune', rare: 'Rara', mythic: 'Mitica', legendary: 'Leggendaria',
      C: 'Comune', U: 'Non Comune', R: 'Rara', M: 'Mitica', L: 'Leggendaria'
    };`;

  const newRarityIt = `    const RARITY_NAMES = {
      common: 'C', uncommon: 'NC', rare: 'R', mythic: 'M', legendary: 'L',
      C: 'C', U: 'NC', R: 'R', M: 'M', L: 'L'
    };`;

  if (!normalized.includes(oldRarityIt)) {
    throw new Error('oldRarityIt not found in ' + filepath);
  }
  normalized = normalized.replace(oldRarityIt, newRarityIt);

  // 6. Card detail preview fallback
  normalized = normalized.replace(
    "const rarityStr = isEn ? (RARITY_NAMES_EN[r] || 'COMMON') : (RARITY_NAMES[r] || 'COMUNE');",
    "const rarityStr = isEn ? (RARITY_NAMES_EN[r] || 'C') : (RARITY_NAMES[r] || 'C');"
  );
  normalized = normalized.replace(
    "const rarityName = isEn ? (RARITY_NAMES_EN[rarity] || 'LEGENDARY') : (RARITY_NAMES[rarity] || 'LEGGENDA');",
    "const rarityName = isEn ? (RARITY_NAMES_EN[rarity] || 'L') : (RARITY_NAMES[rarity] || 'L');"
  );

  const finalContent = isCrlf ? normalized.replace(/\n/g, '\r\n') : normalized;
  fs.writeFileSync(filepath, finalContent, 'utf8');
  console.log('Successfully patched: ' + filepath);
}

patchFile(path.join(__dirname, '..', 'index.html'));
patchFile(path.join(__dirname, '..', 'crownfall.html'));
