const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');
const isCrlf = html.includes('\r\n');
const lineBreak = isCrlf ? '\r\n' : '\n';

function toSystemLineBreak(str) {
  return str.replace(/\r?\n/g, lineBreak);
}

// 1. Add CSS rules for Supreme Commander Card Aesthetics
const targetCssAnchor = toSystemLineBreak(`    /* Sculpted Top Header & Title Bar */`);
const commanderCss = toSystemLineBreak(`    /* =========================================================================
       EXCLUSIVE SUPREME COMMANDER CARD AESTHETICS (LEGENDARY CROWN & GILDED FRAME)
       ========================================================================= */
    .cf-relic-card.is-commander, .mtg-card.is-commander {
      border-width: 3px !important;
      border-color: #ffd32a !important;
      box-shadow: 0 16px 42px rgba(0,0,0,0.96), 0 0 26px rgba(255, 211, 42, 0.55), inset 0 0 0 1px rgba(255, 234, 167, 0.5) !important;
      animation: commander-legendary-pulse 3.5s infinite ease-in-out !important;
      position: relative;
    }

    .cf-relic-card.is-commander.active-leader, .mtg-card.is-commander.active-leader {
      outline: 2px solid #ffffff !important;
      box-shadow: 0 18px 48px rgba(0,0,0,0.98), 0 0 35px rgba(255, 211, 42, 0.85), inset 0 0 0 2px #ffeaa7 !important;
    }

    @keyframes commander-legendary-pulse {
      0%, 100% {
        box-shadow: 0 16px 42px rgba(0,0,0,0.96), 0 0 22px rgba(255, 211, 42, 0.5);
      }
      50% {
        box-shadow: 0 18px 48px rgba(0,0,0,0.98), 0 0 32px rgba(255, 211, 42, 0.85), 0 0 12px rgba(255, 255, 255, 0.35);
      }
    }

    .cf-commander-crest-banner {
      background: linear-gradient(90deg, #1e1604 0%, #785207 20%, #d4af37 50%, #785207 80%, #1e1604 100%);
      color: #fff9e6;
      font-family: 'Cinzel', serif;
      font-size: 0.52rem;
      font-weight: 900;
      letter-spacing: 2px;
      text-align: center;
      text-transform: uppercase;
      padding: 3px 0;
      border-bottom: 1px solid #ffd32a;
      text-shadow: 0 1px 2px #000, 0 0 8px rgba(255, 211, 42, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      flex-shrink: 0;
    }
    .cf-commander-crest-banner .crown-glow {
      filter: drop-shadow(0 0 4px #ffd32a);
    }

    .cf-relic-card.is-commander .cf-relic-header, .mtg-card.is-commander .cf-relic-header {
      background: linear-gradient(180deg, #3d2c0b 0%, #1a1305 100%) !important;
      border-top: 2px solid #ffeaa7 !important;
      border-bottom: 1px solid rgba(255, 211, 42, 0.5) !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.4), 0 2px 6px rgba(0,0,0,0.7) !important;
    }

    .cf-relic-card.is-commander .cf-relic-title, .mtg-card.is-commander .cf-relic-title {
      color: #ffeaa7 !important;
      font-family: 'Cinzel', serif !important;
      font-weight: 900 !important;
      letter-spacing: 0.8px !important;
      text-shadow: 0 0 8px rgba(255, 211, 42, 0.6) !important;
    }

    .cf-relic-card.is-commander .cf-relic-art, .mtg-card.is-commander .mtg-card-art {
      box-shadow: inset 0 0 16px rgba(255, 211, 42, 0.45), 0 0 8px rgba(0,0,0,0.9) !important;
      border-top: 1px solid rgba(255, 211, 42, 0.4) !important;
      border-bottom: 1px solid rgba(255, 211, 42, 0.4) !important;
    }

    .cf-relic-card.is-commander .cf-relic-type-banner, .mtg-card.is-commander .mtg-type-banner {
      background: linear-gradient(90deg, #2b1f06 0%, #120e03 100%) !important;
      border-top: 1px solid rgba(255, 211, 42, 0.6) !important;
      border-bottom: 1px solid rgba(255, 211, 42, 0.6) !important;
    }

    .cf-commander-type-pill {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      background: linear-gradient(135deg, rgba(255, 168, 1, 0.35), rgba(255, 211, 42, 0.55));
      color: #fff9e6;
      padding: 2px 7px;
      border-radius: 4px;
      border: 1px solid #ffd32a;
      font-weight: 900;
      letter-spacing: 1px;
      font-size: 0.58rem;
      text-shadow: 0 0 6px rgba(255, 211, 42, 0.8);
      box-shadow: 0 0 8px rgba(255, 211, 42, 0.4);
    }

    .cf-relic-plinth.is-commander, .mtg-pt-box.is-commander, .hcp-pt.is-commander {
      background: linear-gradient(135deg, #302003 0%, #0d0a02 100%) !important;
      border: 2px solid #ffd32a !important;
      color: #ffeaa7 !important;
      box-shadow: 0 0 14px rgba(255, 211, 42, 0.6), inset 0 1px 0 rgba(255,255,255,0.4) !important;
      font-weight: 900 !important;
      font-size: 0.72rem !important;
      min-width: 58px !important;
      text-align: center !important;
      text-shadow: 0 0 6px rgba(255, 211, 42, 0.8) !important;
    }

    /* Floating Card Preview for Commander */
    #hover-card-preview.is-commander {
      border: 3px solid #ffd32a !important;
      box-shadow: 0 20px 50px rgba(0,0,0,0.98), 0 0 35px rgba(255, 211, 42, 0.6) !important;
    }
    #hover-card-preview.is-commander .hcp-header {
      background: linear-gradient(180deg, #3d2c0b 0%, #1a1305 100%) !important;
      border-top: 2px solid #ffeaa7 !important;
    }
    #hover-card-preview.is-commander .hcp-title {
      color: #ffeaa7 !important;
      text-shadow: 0 0 8px rgba(255, 211, 42, 0.6) !important;
    }
    #hover-card-preview.is-commander .hcp-type {
      background: linear-gradient(90deg, #2b1f06 0%, #120e03 100%) !important;
      border-top: 1px solid rgba(255, 211, 42, 0.6) !important;
      border-bottom: 1px solid rgba(255, 211, 42, 0.6) !important;
    }
`);

if (!html.includes(targetCssAnchor)) {
  console.error("Could not find targetCssAnchor in index.html");
  process.exit(1);
}
html = html.replace(targetCssAnchor, commanderCss + lineBreak + targetCssAnchor);

// 2. Replace type_commander in i18n
const oldTypeCommander = toSystemLineBreak(`type_commander: "CHAMPION",`);
const newTypeCommander = toSystemLineBreak(`type_commander: "COMMANDER",`);
if (!html.includes(oldTypeCommander)) {
  console.error("Could not find oldTypeCommander");
  process.exit(1);
}
html = html.replace(oldTypeCommander, newTypeCommander);

// 3. Update showHoverCard for commander prestige
const oldShowHoverCardType = toSystemLineBreak(`      const isComm = !!card.riteDesc;
      const typeStr = isComm ? (isEn ? 'CHAMPION' : 'CAMPIONE') : (typeLabels[card.type] || (card.type || '').toUpperCase());
      const fIconsHcp = { ferro: '🛡️', ceneri: '💀', forgia: '🌋', marea: '🌊', silenzio: '⚖️', neutral: '⚔️' };
      const fNamesHcp = isEn ? { ferro: 'Iron', ceneri: 'Ashes', forgia: 'Forge', marea: 'Tide', silenzio: 'Silence', neutral: 'Neutral' } : { ferro: 'Ferro', ceneri: 'Ceneri', forgia: 'Forgia', marea: 'Marea', silenzio: 'Silenzio', neutral: 'Neutrale' };
      const fIconHcp = fIconsHcp[faction] || '⚔️';
      const fLabelHcp = fNamesHcp[faction] || faction;
      document.getElementById('hcp-type-text').innerHTML = \`<span class="cf-card-faction-badge faction-\${faction}">\${fIconHcp} \${fLabelHcp}</span> <span style="margin-left:4px;">\${typeStr}</span>\`;`);

const newShowHoverCardType = toSystemLineBreak(`      const isComm = !!card.riteDesc;
      if (isComm) {
        el.classList.add('is-commander');
      } else {
        el.classList.remove('is-commander');
      }
      const typeStr = isComm ? (isEn ? 'COMMANDER' : 'COMANDANTE') : (typeLabels[card.type] || (card.type || '').toUpperCase());
      const fIconsHcp = { ferro: '🛡️', ceneri: '💀', forgia: '🌋', marea: '🌊', silenzio: '⚖️', neutral: '⚔️' };
      const fNamesHcp = isEn ? { ferro: 'Iron', ceneri: 'Ashes', forgia: 'Forge', marea: 'Tide', silenzio: 'Silence', neutral: 'Neutral' } : { ferro: 'Ferro', ceneri: 'Ceneri', forgia: 'Forgia', marea: 'Marea', silenzio: 'Silenzio', neutral: 'Neutrale' };
      const fIconHcp = fIconsHcp[faction] || '⚔️';
      const fLabelHcp = fNamesHcp[faction] || faction;
      if (isComm) {
        document.getElementById('hcp-type-text').innerHTML = \`<span class="cf-card-faction-badge faction-\${faction}">\${fIconHcp} \${fLabelHcp}</span> <span class="cf-commander-type-pill" style="margin-left:4px;">👑 \${typeStr}</span>\`;
      } else {
        document.getElementById('hcp-type-text').innerHTML = \`<span class="cf-card-faction-badge faction-\${faction}">\${fIconHcp} \${fLabelHcp}</span> <span style="margin-left:4px;">\${typeStr}</span>\`;
      }`);

if (!html.includes(oldShowHoverCardType)) {
  console.error("Could not find oldShowHoverCardType");
  process.exit(1);
}
html = html.replace(oldShowHoverCardType, newShowHoverCardType);

// 4. Update pt in showHoverCard
const oldHcpPt = toSystemLineBreak(`      const pt = document.getElementById('hcp-pt');
      if (pt) {
        if (card.type === 'unit' || isComm) {
          pt.style.display = 'block';
          pt.textContent = \`\${card.att !== undefined ? card.att : 0}/\${card.hp !== undefined ? card.hp : 1}\`;
        } else if (card.type === 'altar') {
          pt.style.display = 'block';
          pt.textContent = \`\${card.att ? card.att + '/' : ''}\${card.hp || 5} PV\`;
        } else {
          pt.style.display = 'none';
        }
      }`);

const newHcpPt = toSystemLineBreak(`      const pt = document.getElementById('hcp-pt');
      if (pt) {
        if (isComm) {
          pt.className = 'hcp-pt is-commander';
          pt.style.display = 'block';
          pt.innerHTML = \`<span style="font-size:0.6rem; color:#ffd32a; margin-right:2px;">⚔️</span>\${card.att !== undefined ? card.att : 0} / <span style="font-size:0.6rem; color:#ff7675; margin-right:1px;">🩸</span>\${card.hp !== undefined ? card.hp : 1}\`;
        } else if (card.type === 'unit') {
          pt.className = 'hcp-pt';
          pt.style.display = 'block';
          pt.textContent = \`\${card.att !== undefined ? card.att : 0}/\${card.hp !== undefined ? card.hp : 1}\`;
        } else if (card.type === 'altar') {
          pt.className = 'hcp-pt';
          pt.style.display = 'block';
          pt.textContent = \`\${card.att ? card.att + '/' : ''}\${card.hp || 5} PV\`;
        } else {
          pt.style.display = 'none';
        }
      }`);

if (!html.includes(oldHcpPt)) {
  console.error("Could not find oldHcpPt");
  process.exit(1);
}
html = html.replace(oldHcpPt, newHcpPt);

// 5. Update hideHoverCard
const oldHideHover = toSystemLineBreak(`    function hideHoverCard() {
      const el = document.getElementById('hover-card-preview');
      if (el) el.classList.remove('active');
    }`);

const newHideHover = toSystemLineBreak(`    function hideHoverCard() {
      const el = document.getElementById('hover-card-preview');
      if (el) {
        el.classList.remove('active');
        el.classList.remove('is-commander');
      }
    }`);

if (!html.includes(oldHideHover)) {
  console.error("Could not find oldHideHover");
  process.exit(1);
}
html = html.replace(oldHideHover, newHideHover);

// 6. Update renderDeckBuilder commander card rendering
const oldCommSelectCard = toSystemLineBreak(`          const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
          const commDisplayName = getCardDisplayName(comm);
          const commFaction = (comm.faction || 'neutral').toLowerCase();
          cardEl.className = \`cf-relic-card mtg-card faction-\${commFaction} rarity-\${r} \${isUnlocked ? '' : 'locked'}\`;
          cardEl.innerHTML = \`
            <div class="cf-relic-header mtg-card-header"><span class="cf-relic-title mtg-card-title" title="\${commDisplayName}">\${commDisplayName}</span><span class="cf-relic-rune-pip mtg-cost-pip gold"><span>👑</span></span></div>
            \${renderCardArtHtml(comm)}
            <div class="cf-relic-type-banner mtg-type-banner">
              <span>\${isEn ? 'CHAMPION' : 'CAMPIONE'}</span>
              <span class="rarity-badge \${r}">\${isEn ? (RARITY_NAMES_EN[r] || 'LEGENDARY') : RARITY_NAMES[r]}</span>
            </div>
            <div class="cf-relic-rules mtg-text-box">
              \${getCardWatermarkSvg(comm.faction)}
              <div>\${formatCommanderDesc(comm)}</div>
            </div>
            <div class="cf-relic-set-seal mtg-set-badge">\${comm.set || 'α'}</div>
            <div class="cf-relic-aura-seal mtg-holo-stamp" title="Crownfall Relic Seal"></div>
            <div class="cf-relic-plinth mtg-pt-box">\${comm.att}/\${comm.hp}</div>
          \`;`);

const newCommSelectCard = toSystemLineBreak(`          const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
          const commDisplayName = getCardDisplayName(comm);
          const commFaction = (comm.faction || 'neutral').toLowerCase();
          const isLeader = (comm.id === deck.commanderId);
          cardEl.className = \`cf-relic-card mtg-card is-commander faction-\${commFaction} rarity-\${r} \${isUnlocked ? '' : 'locked'} \${isLeader ? 'active-leader' : ''}\`;
          cardEl.innerHTML = \`
            <div class="cf-commander-crest-banner"><span class="crown-glow">👑</span> \${isEn ? 'SUPREME COMMANDER' : 'COMANDANTE SUPREMO'} <span class="crown-glow">👑</span></div>
            <div class="cf-relic-header mtg-card-header">
              <span class="cf-relic-title mtg-card-title" title="\${commDisplayName}">\${commDisplayName}</span>
              <span class="cf-relic-rune-pip mtg-cost-pip gold"><span>👑</span></span>
            </div>
            \${renderCardArtHtml(comm)}
            <div class="cf-relic-type-banner mtg-type-banner is-commander">
              <span class="cf-commander-type-pill"><span class="crown-icon">👑</span> \${isEn ? 'COMMANDER' : 'COMANDANTE'}</span>
              <span class="rarity-badge \${r}">\${isEn ? (RARITY_NAMES_EN[r] || 'LEGENDARY') : RARITY_NAMES[r]}</span>
            </div>
            <div class="cf-relic-rules mtg-text-box">
              \${getCardWatermarkSvg(comm.faction)}
              <div>\${formatCommanderDesc(comm)}</div>
            </div>
            <div class="cf-relic-set-seal mtg-set-badge">\${comm.set || 'α'}</div>
            <div class="cf-relic-aura-seal mtg-holo-stamp" title="Crownfall Relic Seal"></div>
            <div class="cf-relic-plinth mtg-pt-box is-commander"><span style="font-size:0.58rem; color:#ffd32a; margin-right:2px;">⚔️</span>\${comm.att} / <span style="font-size:0.58rem; color:#ff7675; margin-right:1px;">🩸</span>\${comm.hp}</div>
          \`;`);

if (!html.includes(oldCommSelectCard)) {
  console.error("Could not find oldCommSelectCard");
  process.exit(1);
}
html = html.replace(oldCommSelectCard, newCommSelectCard);

// 7. Update buyExpansion1Pack commander reveal
const oldWonCommReveal = toSystemLineBreak(`        cEl.className = \`cf-relic-card mtg-card faction-\${commFaction} rarity-\${r}\`;
        cEl.innerHTML = \`
          <div style="background: rgba(229,185,88,0.25); color: var(--gold-primary); font-size: 0.6rem; font-weight: 900; padding: 2px; text-align: center; border-bottom: 1px solid var(--border-gold);">
            \${isEn ? '👑 COMMANDER UNLOCKED' : '👑 COMANDANTE SBLOCCATO'}
          </div>
          <div class="cf-relic-header mtg-card-header">
            <span class="cf-relic-title mtg-card-title" title="\${wonCommDisplayName}">\${wonCommDisplayName}</span>
            <span class="cf-relic-rune-pip mtg-cost-pip gold"><span>👑</span></span>
          </div>
          \${renderCardArtHtml(wonComm)}
          <div class="cf-relic-type-banner mtg-type-banner">
            <span>\${isEn ? 'CHAMPION' : 'CAMPIONE'}</span>
            <span class="rarity-badge \${r}">\${isEn ? (RARITY_NAMES_EN[r] || 'LEGENDARY') : RARITY_NAMES[r]}</span>
          </div>
          <div class="cf-relic-rules mtg-text-box">
            \${getCardWatermarkSvg(wonComm.faction)}
            <div>\${formatCommanderDesc(wonComm)}</div>
          </div>
          <div class="cf-relic-set-seal mtg-set-badge">\${wonComm.set || 'β'}</div>
          <div class="cf-relic-aura-seal mtg-holo-stamp" title="Crownfall Relic Seal"></div>
          <div class="cf-relic-plinth mtg-pt-box">\${wonComm.att}/\${wonComm.hp}</div>
        \`;`);

const newWonCommReveal = toSystemLineBreak(`        cEl.className = \`cf-relic-card mtg-card is-commander faction-\${commFaction} rarity-\${r}\`;
        cEl.innerHTML = \`
          <div class="cf-commander-crest-banner"><span class="crown-glow">👑</span> \${isEn ? 'SUPREME COMMANDER' : 'COMANDANTE SUPREMO'} <span class="crown-glow">👑</span></div>
          <div style="background: rgba(229,185,88,0.25); color: var(--gold-primary); font-size: 0.6rem; font-weight: 900; padding: 2px; text-align: center; border-bottom: 1px solid var(--border-gold);">
            \${isEn ? '👑 COMMANDER UNLOCKED' : '👑 COMANDANTE SBLOCCATO'}
          </div>
          <div class="cf-relic-header mtg-card-header">
            <span class="cf-relic-title mtg-card-title" title="\${wonCommDisplayName}">\${wonCommDisplayName}</span>
            <span class="cf-relic-rune-pip mtg-cost-pip gold"><span>👑</span></span>
          </div>
          \${renderCardArtHtml(wonComm)}
          <div class="cf-relic-type-banner mtg-type-banner is-commander">
            <span class="cf-commander-type-pill"><span class="crown-icon">👑</span> \${isEn ? 'COMMANDER' : 'COMANDANTE'}</span>
            <span class="rarity-badge \${r}">\${isEn ? (RARITY_NAMES_EN[r] || 'LEGENDARY') : RARITY_NAMES[r]}</span>
          </div>
          <div class="cf-relic-rules mtg-text-box">
            \${getCardWatermarkSvg(wonComm.faction)}
            <div>\${formatCommanderDesc(wonComm)}</div>
          </div>
          <div class="cf-relic-set-seal mtg-set-badge">\${wonComm.set || 'β'}</div>
          <div class="cf-relic-aura-seal mtg-holo-stamp" title="Crownfall Relic Seal"></div>
          <div class="cf-relic-plinth mtg-pt-box is-commander"><span style="font-size:0.58rem; color:#ffd32a; margin-right:2px;">⚔️</span>\${wonComm.att} / <span style="font-size:0.58rem; color:#ff7675; margin-right:1px;">🩸</span>\${wonComm.hp}</div>
        \`;`);

if (!html.includes(oldWonCommReveal)) {
  console.error("Could not find oldWonCommReveal");
  process.exit(1);
}
html = html.replace(oldWonCommReveal, newWonCommReveal);

// 8. Replace remaining occurrences of Champion in battlefield inspect tooltips
const oldLobbyLeader = toSystemLineBreak(`? '👑 Leader (' + (commData.archetype || 'Champion') + ')\\nStep: ' + getLobbyMoveLabel(commData.move)`);
const newLobbyLeader = toSystemLineBreak(`? '👑 Leader (' + (commData.archetype || 'Commander') + ')\\nStep: ' + getLobbyMoveLabel(commData.move)`);
if (html.includes(oldLobbyLeader)) {
  html = html.replace(oldLobbyLeader, newLobbyLeader);
}

const oldPieceType = toSystemLineBreak(`type: p.type === 'commander' ? (isEn ? 'CHAMPION' : 'COMANDANTE') : (p.type === 'altar' ? (isEn ? 'ALTAR' : 'ALTARE') : (p.type === 'wall' ? (isEn ? 'WALL' : 'MURO') : p.type.toUpperCase())),`);
const newPieceType = toSystemLineBreak(`type: p.type === 'commander' ? (isEn ? 'COMMANDER' : 'COMANDANTE') : (p.type === 'altar' ? (isEn ? 'ALTAR' : 'ALTARE') : (p.type === 'wall' ? (isEn ? 'WALL' : 'MURO') : p.type.toUpperCase())),`);
if (html.includes(oldPieceType)) {
  html = html.replace(oldPieceType, newPieceType);
}

// Write in lockstep to index.html and crownfall.html
fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log("Successfully applied Supreme Commander aesthetics to index.html and crownfall.html!");
