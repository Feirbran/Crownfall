const fs = require('fs');
const path = require('path');

const indexFile = path.join(__dirname, '..', 'index.html');
const crownfallFile = path.join(__dirname, '..', 'crownfall.html');

let content = fs.readFileSync(indexFile, 'utf8');
content = content.replace(/\r\n/g, '\n');

// =========================================================================
// 1. UPDATE CARD STYLES (COLLECTION & DECKBUILDER)
// =========================================================================

// Grid template columns for catalog cards:
content = content.replace(
  '.arena-cards-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 16px; align-content: start; }',
  '.arena-cards-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 22px; align-content: start; }'
);

// Card dimensions & base rules:
const oldCardBase = `    /* Sleek Gothic Relic Tablet */
    .cf-relic-card, .mtg-card {
      width: 174px;
      height: 254px;
      background: #0a0c12;
      border-radius: 16px 16px 6px 6px;
      border: 2px solid #283042;
      display: flex;
      flex-direction: column;
      position: relative;
      cursor: pointer;
      transition: transform 0.22s cubic-bezier(0.18, 0.89, 0.32, 1.25), border-color 0.2s ease, box-shadow 0.2s ease;
      overflow: hidden;
      box-shadow: 0 8px 24px rgba(0,0,0,0.88), inset 0 1px 0 rgba(255,255,255,0.15), inset 0 0 0 1px rgba(0,0,0,0.6);
      user-select: none;
    }`;

const newCardBase = `    /* Sleek Gothic Relic Tablet — Imposing Grand Scale */
    .cf-relic-card, .mtg-card {
      width: 222px;
      height: 326px;
      background: #0a0c12;
      border-radius: 18px 18px 8px 8px;
      border: 2.5px solid #283042;
      display: flex;
      flex-direction: column;
      position: relative;
      cursor: pointer;
      transition: transform 0.22s cubic-bezier(0.18, 0.89, 0.32, 1.25), border-color 0.2s ease, box-shadow 0.2s ease;
      overflow: hidden;
      box-shadow: 0 10px 28px rgba(0,0,0,0.92), inset 0 1px 0 rgba(255,255,255,0.18), inset 0 0 0 1px rgba(0,0,0,0.65);
      user-select: none;
    }`;

if (!content.includes(oldCardBase)) {
  console.error("Could not find oldCardBase!");
  process.exit(1);
}
content = content.replace(oldCardBase, newCardBase);

// Card Header & Title:
const oldHeader = `    /* Sculpted Top Header & Title Bar */
    .cf-relic-header, .mtg-card-header {
      background: linear-gradient(180deg, rgba(28,34,48,0.95) 0%, rgba(13,16,24,0.98) 100%);
      border-bottom: 1px solid rgba(255,255,255,0.12);
      padding: 4px 7px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 27px;
      flex-shrink: 0;
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.2);
    }
    .cf-relic-title, .mtg-card-title {
      font-family: 'Cinzel', serif;
      font-size: 0.73rem;
      font-weight: 800;
      color: #fff;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 102px;
      text-shadow: 1px 1px 3px #000, 0 0 6px rgba(0,0,0,0.9);
      letter-spacing: 0.3px;
    }`;

const newHeader = `    /* Sculpted Top Header & Title Bar */
    .cf-relic-header, .mtg-card-header {
      background: linear-gradient(180deg, rgba(28,34,48,0.95) 0%, rgba(13,16,24,0.98) 100%);
      border-bottom: 1px solid rgba(255,255,255,0.14);
      padding: 5px 9px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 32px;
      flex-shrink: 0;
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.25);
    }
    .cf-relic-title, .mtg-card-title {
      font-family: 'Cinzel', serif;
      font-size: 0.86rem;
      font-weight: 800;
      color: #fff;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 138px;
      text-shadow: 1px 1px 3px #000, 0 0 8px rgba(0,0,0,0.9);
      letter-spacing: 0.4px;
    }`;

if (!content.includes(oldHeader)) {
  console.error("Could not find oldHeader!");
  process.exit(1);
}
content = content.replace(oldHeader, newHeader);

// Keystone / Cost pips:
const oldPips = `    .cf-relic-keystone-wrap, .mtg-cost-pips-wrap { display: flex; align-items: center; gap: 3px; flex-shrink: 0; }
    .cf-relic-rune-pip, .mtg-cost-pip {
      min-width: 19px;
      height: 19px;
      padding: 0 4px;
      border-radius: 5px;
      transform: rotate(45deg);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      flex-shrink: 0;
      box-shadow: inset 0 1px 2px rgba(255,255,255,0.7), 0 2px 5px rgba(0,0,0,0.85);
      border: 1.2px solid rgba(255,255,255,0.8);
      margin: 0 2px;
    }
    .cf-relic-rune-pip > span, .mtg-cost-pip > span, .cf-relic-rune-val {
      transform: rotate(-45deg);
      color: #fff;
      font-size: 0.68rem;
      font-weight: 900;
      line-height: 1;
      text-shadow: 0 1px 2px rgba(0,0,0,0.9);
      display: inline-block;
    }`;

const newPips = `    .cf-relic-keystone-wrap, .mtg-cost-pips-wrap { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }
    .cf-relic-rune-pip, .mtg-cost-pip {
      min-width: 23px;
      height: 23px;
      padding: 0 4px;
      border-radius: 6px;
      transform: rotate(45deg);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      flex-shrink: 0;
      box-shadow: inset 0 1px 2px rgba(255,255,255,0.8), 0 3px 6px rgba(0,0,0,0.9);
      border: 1.5px solid rgba(255,255,255,0.85);
      margin: 0 2px;
    }
    .cf-relic-rune-pip > span, .mtg-cost-pip > span, .cf-relic-rune-val {
      transform: rotate(-45deg);
      color: #fff;
      font-size: 0.78rem;
      font-weight: 900;
      line-height: 1;
      text-shadow: 0 1px 2px rgba(0,0,0,0.9);
      display: inline-block;
    }`;

if (!content.includes(oldPips)) {
  console.error("Could not find oldPips!");
  process.exit(1);
}
content = content.replace(oldPips, newPips);

// Art window & placeholder watermark:
const oldArt = `    /* Heroic Art Window (Expansive & Immersive ~120px) */
    .cf-relic-art, .mtg-card-art {
      height: 118px;
      background: #040508;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      border-bottom: 1.5px solid rgba(0,0,0,0.8);
      flex-shrink: 0;
      box-shadow: inset 0 0 14px rgba(0,0,0,0.95);
    }`;

const newArt = `    /* Heroic Art Window (Expansive & Immersive ~148px) */
    .cf-relic-art, .mtg-card-art {
      height: 146px;
      background: #040508;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      border-bottom: 1.5px solid rgba(0,0,0,0.85);
      flex-shrink: 0;
      box-shadow: inset 0 0 16px rgba(0,0,0,0.95);
    }`;

if (!content.includes(oldArt)) {
  console.error("Could not find oldArt!");
  process.exit(1);
}
content = content.replace(oldArt, newArt);

// Placeholder watermark styling:
const oldWatermark = `    .cf-art-placeholder-watermark {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(-16deg);
      font-family: 'Cinzel', serif, sans-serif;
      font-size: 0.72rem;
      font-weight: 900;
      letter-spacing: 2.4px;
      color: rgba(255, 255, 255, 0.22);
      text-shadow: 0 0 6px rgba(0, 0, 0, 0.9), 0 1px 2px rgba(0, 0, 0, 0.95);
      pointer-events: none;
      z-index: 2;
      white-space: nowrap;
      text-transform: uppercase;
      border-top: 1px dashed rgba(255, 255, 255, 0.22);
      border-bottom: 1px dashed rgba(255, 255, 255, 0.22);
      padding: 1px 12px;
      user-select: none;
    }
    .cf-art-placeholder-badge {
      position: absolute;
      bottom: 4px;
      right: 5px;
      background: rgba(14, 18, 28, 0.86);
      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
      color: #ffbe76;
      border: 1px solid rgba(255, 190, 118, 0.45);
      font-family: 'Cinzel', serif, sans-serif;
      font-size: 0.48rem;
      font-weight: 800;
      letter-spacing: 0.6px;
      padding: 1px 5px;
      border-radius: 3px;
      text-transform: uppercase;
      pointer-events: none;
      z-index: 3;
      display: flex;
      align-items: center;
      gap: 3.5px;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.7);
      user-select: none;
    }`;

const newWatermark = `    .cf-art-placeholder-watermark {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(-16deg);
      font-family: 'Cinzel', serif, sans-serif;
      font-size: 0.82rem;
      font-weight: 900;
      letter-spacing: 3px;
      color: rgba(255, 255, 255, 0.24);
      text-shadow: 0 0 8px rgba(0, 0, 0, 0.95), 0 1px 2px rgba(0, 0, 0, 0.95);
      pointer-events: none;
      z-index: 2;
      white-space: nowrap;
      text-transform: uppercase;
      border-top: 1px dashed rgba(255, 255, 255, 0.24);
      border-bottom: 1px dashed rgba(255, 255, 255, 0.24);
      padding: 2px 14px;
      user-select: none;
    }
    .cf-art-placeholder-badge {
      position: absolute;
      bottom: 5px;
      right: 6px;
      background: rgba(14, 18, 28, 0.88);
      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
      color: #ffbe76;
      border: 1px solid rgba(255, 190, 118, 0.5);
      font-family: 'Cinzel', serif, sans-serif;
      font-size: 0.54rem;
      font-weight: 800;
      letter-spacing: 0.8px;
      padding: 2px 6px;
      border-radius: 4px;
      text-transform: uppercase;
      pointer-events: none;
      z-index: 3;
      display: flex;
      align-items: center;
      gap: 4px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.75);
      user-select: none;
    }`;

if (!content.includes(oldWatermark)) {
  console.error("Could not find oldWatermark!");
  process.exit(1);
}
content = content.replace(oldWatermark, newWatermark);

// Type banner:
const oldTypeBanner = `    /* Slender Type Ribbon with Rarity Facet */
    .cf-relic-type-banner, .mtg-type-banner {
      background: linear-gradient(180deg, #1c212f 0%, #0e111a 100%);
      border-bottom: 1px solid rgba(255,255,255,0.08);
      padding: 2px 7px;
      font-size: 0.58rem;
      font-weight: 800;
      color: #95a5a6;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      flex-shrink: 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }`;

const newTypeBanner = `    /* Slender Type Ribbon with Rarity Facet */
    .cf-relic-type-banner, .mtg-type-banner {
      background: linear-gradient(180deg, #1c212f 0%, #0e111a 100%);
      border-bottom: 1px solid rgba(255,255,255,0.08);
      padding: 3px 8px;
      font-size: 0.66rem;
      font-weight: 800;
      color: #95a5a6;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      flex-shrink: 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 26px;
    }`;

if (!content.includes(oldTypeBanner)) {
  console.error("Could not find oldTypeBanner!");
  process.exit(1);
}
content = content.replace(oldTypeBanner, newTypeBanner);

// Faction Tag Badge in Type Banner:
const oldFactionBadge = `    /* Faction Tag Badge in Type Banner */
    .cf-card-faction-badge {
      font-size: 0.52rem;
      font-weight: 900;
      padding: 1px 4px;
      border-radius: 3px;
      letter-spacing: 0.4px;
      text-transform: uppercase;
      display: inline-flex;
      align-items: center;
      gap: 2px;
      flex-shrink: 0;
    }`;

const newFactionBadge = `    /* Faction Tag Badge in Type Banner */
    .cf-card-faction-badge {
      font-size: 0.60rem;
      font-weight: 900;
      padding: 2px 6px;
      border-radius: 3px;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      display: inline-flex;
      align-items: center;
      gap: 3px;
      flex-shrink: 0;
    }`;

if (!content.includes(oldFactionBadge)) {
  console.error("Could not find oldFactionBadge!");
  process.exit(1);
}
content = content.replace(oldFactionBadge, newFactionBadge);

// Rules Tablet (MUCH MORE READABLE & SPACIOUS!):
const oldRules = `    /* Obsidian Rules Tablet & Watermark */
    .cf-relic-rules, .mtg-text-box {
      flex: 1;
      padding: 4px 7px 18px 7px;
      background: radial-gradient(circle at 50% 30%, rgba(16, 20, 28, 0.98), rgba(6, 8, 12, 0.99));
      font-size: 0.62rem;
      color: #d1d8e0;
      line-height: 1.25;
      overflow-y: auto;
      position: relative;
      box-shadow: inset 0 0 10px rgba(0,0,0,0.92);
    }`;

const newRules = `    /* Obsidian Rules Tablet & Watermark — High Legibility */
    .cf-relic-rules, .mtg-text-box {
      flex: 1;
      padding: 7px 9px 24px 9px;
      background: radial-gradient(circle at 50% 30%, rgba(16, 20, 28, 0.98), rgba(6, 8, 12, 0.99));
      font-size: 0.74rem;
      color: #d1d8e0;
      line-height: 1.38;
      overflow-y: auto;
      position: relative;
      box-shadow: inset 0 0 12px rgba(0,0,0,0.94);
    }`;

if (!content.includes(oldRules)) {
  console.error("Could not find oldRules!");
  process.exit(1);
}
content = content.replace(oldRules, newRules);

// Watermark svg scale:
content = content.replace(
  'width: 58px;\n      height: 58px;',
  'width: 74px;\n      height: 74px;'
);

// Sculpted Combat Plinth:
const oldPlinth = `    /* Sculpted Combat Plinth [ ⚔️ ATK | 🛡️ HP ] */
    .cf-relic-plinth, .mtg-pt-box {
      position: absolute;
      bottom: 4px;
      right: 5px;
      background: linear-gradient(180deg, #222938 0%, #0e1118 100%);
      border: 1.5px solid var(--gold-primary);
      border-radius: 4px;
      padding: 1px 6px;
      font-family: 'Cinzel', serif;
      font-size: 0.72rem;
      font-weight: 900;
      color: #fff;
      letter-spacing: 0.5px;
      box-shadow: 0 3px 8px rgba(0,0,0,0.9), inset 0 1px 1px rgba(255,255,255,0.35);
      z-index: 5;
      line-height: 1.2;
    }
    .cf-relic-set-seal, .mtg-set-badge {
      position: absolute;
      bottom: 4px;
      left: 5px;
      font-family: 'Cinzel', serif;
      font-size: 0.65rem;
      font-weight: 900;
      color: #838da1;
      z-index: 5;
    }`;

const newPlinth = `    /* Sculpted Combat Plinth [ ⚔️ ATK | 🛡️ HP ] */
    .cf-relic-plinth, .mtg-pt-box {
      position: absolute;
      bottom: 5px;
      right: 7px;
      background: linear-gradient(180deg, #222938 0%, #0e1118 100%);
      border: 2px solid var(--gold-primary);
      border-radius: 5px;
      padding: 2px 8px;
      font-family: 'Cinzel', serif;
      font-size: 0.84rem;
      font-weight: 900;
      color: #fff;
      letter-spacing: 0.6px;
      box-shadow: 0 4px 10px rgba(0,0,0,0.92), inset 0 1px 1px rgba(255,255,255,0.4);
      z-index: 5;
      line-height: 1.25;
      min-width: 52px;
      text-align: center;
    }
    .cf-relic-set-seal, .mtg-set-badge {
      position: absolute;
      bottom: 5px;
      left: 7px;
      font-family: 'Cinzel', serif;
      font-size: 0.72rem;
      font-weight: 900;
      color: #838da1;
      z-index: 5;
    }`;

if (!content.includes(oldPlinth)) {
  console.error("Could not find oldPlinth!");
  process.exit(1);
}
content = content.replace(oldPlinth, newPlinth);

// Commander crest banner:
content = content.replace(
  'font-size: 0.52rem;\n      font-weight: 900;\n      letter-spacing: 2px;\n      text-align: center;\n      text-transform: uppercase;\n      padding: 3px 0;',
  'font-size: 0.58rem;\n      font-weight: 900;\n      letter-spacing: 2.2px;\n      text-align: center;\n      text-transform: uppercase;\n      padding: 4px 0;'
);

content = content.replace(
  'font-size: 0.58rem;\n      text-shadow: 0 0 6px rgba(255, 211, 42, 0.8);',
  'font-size: 0.64rem;\n      padding: 2px 8px;\n      text-shadow: 0 0 6px rgba(255, 211, 42, 0.8);'
);

content = content.replace(
  'font-size: 0.72rem !important;\n      min-width: 58px !important;',
  'font-size: 0.86rem !important;\n      min-width: 68px !important;\n      padding: 2px 8px !important;'
);

// =========================================================================
// 2. HOVER CARD PREVIEW STYLES & BOUNDS
// =========================================================================
const oldHoverCss = `    /* =============================================================================
       HOVER CARD PREVIEW — GRAND CATHEDRAL RELIC INSPECTOR
       ============================================================================= */
    #hover-card-preview {
      position: fixed;
      width: 270px;
      height: 395px;
      background: #080a10;
      border: 2.5px solid var(--gold-primary);
      border-radius: 20px 20px 8px 8px;
      box-shadow: 0 24px 54px rgba(0,0,0,0.97), 0 0 28px rgba(212, 175, 55, 0.45);
      display: none;
      flex-direction: column;
      overflow: hidden;
      z-index: 9990;
      pointer-events: none;
      user-select: none;
    }`;

const newHoverCss = `    /* =============================================================================
       HOVER CARD PREVIEW — GRAND CATHEDRAL RELIC INSPECTOR (ENLARGED & CRYSTAL CLEAR)
       ============================================================================= */
    #hover-card-preview {
      position: fixed;
      width: 320px;
      height: 465px;
      background: #080a10;
      border: 2.5px solid var(--gold-primary);
      border-radius: 20px 20px 8px 8px;
      box-shadow: 0 26px 60px rgba(0,0,0,0.98), 0 0 32px rgba(212, 175, 55, 0.5);
      display: none;
      flex-direction: column;
      overflow: hidden;
      z-index: 9990;
      pointer-events: none;
      user-select: none;
    }`;

if (!content.includes(oldHoverCss)) {
  console.error("Could not find oldHoverCss!");
  process.exit(1);
}
content = content.replace(oldHoverCss, newHoverCss);

// Hover card inner details:
content = content.replace(
  'font-size: 0.88rem;\n      font-weight: 800;\n      color: #fff;',
  'font-size: 1.02rem;\n      font-weight: 800;\n      color: #fff;'
);

content = content.replace(
  'height: 150px;\n      background: #040508;\n      position: relative;',
  'height: 185px;\n      background: #040508;\n      position: relative;'
);

content = content.replace(
  'padding: 3px 8px;\n      font-size: 0.62rem;\n      font-weight: 800;\n      color: #8b93b0;',
  'padding: 4px 10px;\n      font-size: 0.72rem;\n      font-weight: 800;\n      color: #8b93b0;\n      height: 28px;'
);

content = content.replace(
  'padding: 5px 8px 18px 8px;\n      background: radial-gradient(circle at 50% 30%, rgba(14, 18, 26, 0.98), rgba(6, 8, 12, 0.99));\n      font-size: 0.68rem;\n      color: #d1d8e0;\n      line-height: 1.3;',
  'padding: 8px 12px 28px 12px;\n      background: radial-gradient(circle at 50% 30%, rgba(14, 18, 26, 0.98), rgba(6, 8, 12, 0.99));\n      font-size: 0.84rem;\n      color: #d1d8e0;\n      line-height: 1.42;'
);

content = content.replace(
  'font-size: 0.78rem;\n      font-weight: 900;\n      color: #fff;\n      letter-spacing: 0.6px;',
  'font-size: 0.92rem;\n      font-weight: 900;\n      color: #fff;\n      letter-spacing: 0.7px;\n      padding: 2px 10px;'
);

// In JS showHoverCard:
content = content.replace(
  "artEl.innerHTML = renderCardArtHtml(card, { height: '160px' });",
  "artEl.innerHTML = renderCardArtHtml(card, { height: '185px' });"
);

// In JS updateHoverCardPos:
content = content.replace(
  "if (x + 240 > window.innerWidth) x = e.clientX - 255;\n      if (y + 350 > window.innerHeight) y = window.innerHeight - 360;",
  "if (x + 330 > window.innerWidth) x = e.clientX - 340;\n      if (y + 475 > window.innerHeight) y = window.innerHeight - 485;"
);

// =========================================================================
// 3. BATTLEFIELD BACKGROUND, CHESSBOARD, HETEROGENEOUS SPACES, AND HAND
// =========================================================================

// Background of #pane-battle:
const oldPaneBattle = `    /* CAMPO 8X8 */
    #pane-battle { height: 100%; background: #050608; }`;

const newPaneBattle = `    /* =============================================================================
       BATTLEFIELD ENVIRONMENT — CALM, TRANQUIL, MYSTICAL DUSK TAPESTRY
       ============================================================================= */
    #pane-battle {
      height: 100%;
      background: #06070a;
      background-image:
        radial-gradient(ellipse at 15% 25%, rgba(20, 52, 94, 0.28) 0%, transparent 55%),
        radial-gradient(ellipse at 85% 25%, rgba(72, 22, 28, 0.26) 0%, transparent 55%),
        radial-gradient(circle at 50% 50%, rgba(24, 30, 44, 0.45) 0%, rgba(6, 7, 10, 0.96) 78%),
        radial-gradient(circle at 50% 100%, rgba(14, 18, 30, 0.6) 0%, transparent 60%);
      position: relative;
      overflow: hidden;
    }
    #pane-battle::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 50% 50%, transparent 45%, rgba(3, 4, 6, 0.65) 100%);
      pointer-events: none;
      z-index: 1;
    }`;

if (!content.includes(oldPaneBattle)) {
  console.error("Could not find oldPaneBattle!");
  process.exit(1);
}
content = content.replace(oldPaneBattle, newPaneBattle);

// Battle HUD & Asymmetric Stations:
const oldBattleHud = `    .battle-hud { padding: 10px 16px; background: #0d0f16; border-bottom: 2px solid var(--border-frame); display: flex; justify-content: space-between; align-items: center; font-size: 0.85rem; flex-shrink: 0; }
    .player-hud-box { display: flex; align-items: center; gap: 14px; }
    .hud-stat { display: flex; align-items: center; gap: 5px; font-weight: 700; }
    .hud-stat.mana { color: var(--mana-cyan); }
    .hud-stat.blood { color: #ff7675; }
    .hud-stat.actions { color: var(--gold-primary); }`;

const newBattleHud = `    /* ASYMMETRIC COMMAND CITADEL (TOP HUD) */
    .battle-hud {
      padding: 8px 18px;
      background: linear-gradient(180deg, rgba(14, 17, 26, 0.98) 0%, rgba(9, 11, 18, 0.96) 100%);
      border-bottom: 2px solid #23293a;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.85rem;
      flex-shrink: 0;
      box-shadow: 0 4px 20px rgba(0,0,0,0.7), inset 0 -1px 0 rgba(212, 175, 55, 0.15);
      position: relative;
      z-index: 10;
    }
    .player-hud-box {
      display: flex;
      align-items: center;
      gap: 12px;
      background: rgba(18, 22, 34, 0.65);
      padding: 4px 12px;
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.08);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
    }
    .player-hud-box.hero-dock {
      border-left: 3px solid #54a0ff;
      background: linear-gradient(90deg, rgba(24, 48, 86, 0.45) 0%, rgba(13, 17, 27, 0.6) 100%);
    }
    .player-hud-box.adversary-dock {
      border-right: 3px solid #ff6b6b;
      background: linear-gradient(270deg, rgba(74, 24, 28, 0.45) 0%, rgba(13, 17, 27, 0.6) 100%);
    }
    .hud-stat {
      display: flex;
      align-items: center;
      gap: 5px;
      font-weight: 800;
      font-size: 0.82rem;
      letter-spacing: 0.3px;
    }
    .hud-stat.mana {
      color: var(--mana-cyan);
      text-shadow: 0 0 8px rgba(0, 229, 255, 0.4);
    }
    .hud-stat.blood {
      color: #ff7675;
      text-shadow: 0 0 8px rgba(255, 118, 117, 0.4);
    }
    .hud-stat.actions {
      color: var(--gold-primary);
      text-shadow: 0 0 8px rgba(229, 185, 88, 0.4);
    }`;

if (!content.includes(oldBattleHud)) {
  console.error("Could not find oldBattleHud!");
  process.exit(1);
}
content = content.replace(oldBattleHud, newBattleHud);

// Chessboard Fantasy Tabletop:
const oldBoardCss = `    .chessboard-container { width: min(85vw, 530px); height: min(85vw, 530px); display: grid; grid-template-columns: repeat(8, 1fr); grid-template-rows: repeat(8, 1fr); border: 2px solid #3c425c; position: relative; box-shadow: 0 0 40px rgba(0,0,0,0.9); }
    .square { position: relative; display: flex; align-items: center; justify-content: center; }
    .square.light { background-color: #242938; }
    .square.dark { background-color: #141722; }
    .square.highlight-move { background-color: rgba(46, 204, 113, 0.5) !important; cursor: pointer; }
    .square.highlight-attack { background-color: rgba(201, 0, 18, 0.55) !important; cursor: pointer; }
    .square.highlight-deploy { background-color: rgba(0, 229, 255, 0.45) !important; cursor: pointer; }
    .square.highlight-spell-target { background-color: rgba(255, 165, 0, 0.6) !important; border: 2px dashed #ffa500; cursor: pointer; }
    .square.highlight-placement { background-color: rgba(212, 175, 55, 0.5) !important; border: 2px dashed #d4af37; cursor: pointer; }`;

const newBoardCss = `    /* FANTASY TACTICAL CHESSBOARD TABLETOP */
    .chessboard-container {
      width: min(85vw, 540px);
      height: min(85vw, 540px);
      display: grid;
      grid-template-columns: repeat(8, 1fr);
      grid-template-rows: repeat(8, 1fr);
      gap: 2px;
      padding: 4px;
      border: 8px solid #1a202d;
      border-radius: 12px;
      position: relative;
      box-shadow: 
        0 28px 75px rgba(0,0,0,0.98),
        0 0 35px rgba(212, 175, 55, 0.16),
        inset 0 0 25px rgba(0,0,0,0.95);
      background: #0d1017;
      outline: 2px solid rgba(212, 175, 55, 0.4);
      outline-offset: -3px;
    }
    .square {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 3px;
      transition: background-color 0.2s ease, box-shadow 0.2s ease;
      cursor: pointer;
    }
    /* Square coordinates stamped by CSS ::after */
    .square::after {
      content: attr(data-coord);
      position: absolute;
      bottom: 2px;
      right: 3px;
      font-family: 'Cinzel', serif;
      font-size: 0.52rem;
      font-weight: 800;
      color: rgba(212, 175, 55, 0.22);
      pointer-events: none;
      user-select: none;
      letter-spacing: 0.5px;
      z-index: 1;
      transition: color 0.2s ease;
    }
    .square:hover::after {
      color: rgba(212, 175, 55, 0.65);
    }
    /* Weathered Moonstone / Granite slab */
    .square.light {
      background: linear-gradient(135deg, #272e40 0%, #1c2230 100%);
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.08), inset 0 0 8px rgba(0,0,0,0.45);
    }
    /* Obsidian / Basalt slab */
    .square.dark {
      background: linear-gradient(135deg, #131722 0%, #0a0d14 100%);
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.02), inset 0 0 10px rgba(0,0,0,0.8);
    }
    .square:hover {
      box-shadow: inset 0 0 14px rgba(229, 185, 88, 0.35);
    }

    /* Radiant Tactical Leyline Highlights */
    .square.highlight-move {
      background: radial-gradient(circle at center, rgba(46, 204, 113, 0.58) 0%, rgba(39, 174, 96, 0.28) 100%) !important;
      box-shadow: inset 0 0 14px #2ecc71, 0 0 10px rgba(46, 204, 113, 0.7) !important;
      border: 1.5px solid #2ecc71 !important;
      cursor: pointer;
    }
    .square.highlight-attack {
      background: radial-gradient(circle at center, rgba(235, 77, 75, 0.68) 0%, rgba(192, 57, 43, 0.35) 100%) !important;
      box-shadow: inset 0 0 16px #ff4757, 0 0 14px rgba(255, 71, 87, 0.85) !important;
      border: 1.5px solid #ff4757 !important;
      cursor: pointer;
    }
    .square.highlight-deploy {
      background: radial-gradient(circle at center, rgba(0, 229, 255, 0.6) 0%, rgba(9, 132, 227, 0.3) 100%) !important;
      box-shadow: inset 0 0 14px #00e5ff, 0 0 12px rgba(0, 229, 255, 0.75) !important;
      border: 1.5px solid #00e5ff !important;
      cursor: pointer;
    }
    .square.highlight-spell-target {
      background: radial-gradient(circle at center, rgba(255, 159, 67, 0.68) 0%, rgba(230, 126, 34, 0.35) 100%) !important;
      box-shadow: inset 0 0 16px #ff9f43, 0 0 12px rgba(255, 159, 67, 0.8) !important;
      border: 2px dashed #ff9f43 !important;
      cursor: pointer;
    }
    .square.highlight-placement {
      background: radial-gradient(circle at center, rgba(241, 196, 15, 0.6) 0%, rgba(212, 175, 55, 0.3) 100%) !important;
      box-shadow: inset 0 0 14px #ffd32a, 0 0 10px rgba(255, 211, 42, 0.7) !important;
      border: 2px dashed #ffd32a !important;
      cursor: pointer;
    }`;

if (!content.includes(oldBoardCss)) {
  console.error("Could not find oldBoardCss!");
  process.exit(1);
}
content = content.replace(oldBoardCss, newBoardCss);

// Battle Hand Bar & Hand Cards (ENLARGED & TACTILE):
const oldHandBar = `    /* === MANO CARTE PIÙ VISIBILE & IMPONENTE === */
    .battle-hand-bar {
      height: 124px;
      background: #06070a;
      border-top: 2px solid var(--border-frame);
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 6px 16px;
      overflow-x: auto;
      flex-shrink: 0;
    }
    .hand-card {
      min-width: 102px;
      width: 102px;
      height: 108px;
      background: var(--bg-card);
      border: 1.5px solid var(--border-frame);
      border-radius: 8px;
      padding: 6px 7px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      cursor: pointer;
      flex-shrink: 0;
      transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
      box-shadow: 0 4px 10px rgba(0,0,0,0.7);
    }
    .hand-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 6px 20px rgba(0,0,0,0.85);
      border-color: var(--border-gold);
    }
    .hand-card.selected {
      border-color: var(--mana-cyan) !important;
      transform: translateY(-8px);
      box-shadow: 0 0 16px var(--mana-cyan) !important;
    }`;

const newHandBar = `    /* === TACTICAL COMMAND HAND BAR (SPACIOUS & GRAND) === */
    .battle-hand-bar {
      height: 168px;
      background: radial-gradient(ellipse at 50% 0%, #121624 0%, #06080d 100%);
      border-top: 2.5px solid #283042;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 6px 16px;
      overflow-x: auto;
      flex-shrink: 0;
      box-shadow: 0 -8px 25px rgba(0,0,0,0.88), inset 0 1px 0 rgba(212, 175, 55, 0.12);
      position: relative;
      z-index: 15;
    }
    .hand-card {
      min-width: 134px;
      width: 134px;
      height: 154px;
      background: linear-gradient(180deg, #161a26 0%, #0c0e15 100%);
      border: 2px solid var(--border-frame);
      border-radius: 12px 12px 6px 6px;
      padding: 6px 8px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      cursor: pointer;
      flex-shrink: 0;
      transition: transform 0.2s cubic-bezier(0.18, 0.89, 0.32, 1.25), box-shadow 0.2s ease, border-color 0.2s ease;
      box-shadow: 0 8px 20px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.12);
    }
    .hand-card:hover {
      transform: translateY(-16px) scale(1.08) !important;
      box-shadow: 0 18px 36px rgba(0,0,0,0.96), 0 0 22px rgba(212, 175, 55, 0.5) !important;
      border-color: var(--border-gold) !important;
      z-index: 40 !important;
    }
    .hand-card.selected {
      border-color: var(--mana-cyan) !important;
      transform: translateY(-18px) scale(1.08) !important;
      box-shadow: 0 0 24px var(--mana-cyan), 0 18px 36px rgba(0,0,0,0.98) !important;
      z-index: 45 !important;
    }`;

if (!content.includes(oldHandBar)) {
  console.error("Could not find oldHandBar!");
  process.exit(1);
}
content = content.replace(oldHandBar, newHandBar);

// Clean duplicate .battle-hand-bar line at 3960:
content = content.replace(
  '.battle-hand-bar { height: 110px; background: #06070a; border-top: 2px solid var(--border-frame); display: flex; align-items: center; gap: 10px; padding: 6px 16px; overflow-x: auto; flex-shrink: 0; }',
  '/* .battle-hand-bar elevated to 168px */'
);

// Hand card art thumbnail:
content = content.replace(
  'width: 100%;\n      height: 40px;\n      border-radius: 6px 6px 3px 3px;',
  'width: 100%;\n      height: 72px;\n      border-radius: 8px 8px 4px 4px;'
);

// Piles (Grimorio & Cimitero):
const oldPilesSlot = `    .pile-slot {
      width: 66px;
      height: 94px;
      background: #0f121b;
      border: 1px solid var(--border-gold);
      border-radius: 6px;
      padding: 4px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
      transition: all 0.2s;
      user-select: none;
      box-shadow: 0 4px 14px rgba(0,0,0,0.6);
      flex-shrink: 0;
    }`;

const newPilesSlot = `    .pile-slot {
      width: 82px;
      height: 150px;
      background: #0f121b;
      border: 1.5px solid var(--border-gold);
      border-radius: 8px;
      padding: 6px 4px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
      transition: all 0.2s;
      user-select: none;
      box-shadow: 0 6px 18px rgba(0,0,0,0.7);
      flex-shrink: 0;
    }`;

if (!content.includes(oldPilesSlot)) {
  console.error("Could not find oldPilesSlot!");
  process.exit(1);
}
content = content.replace(oldPilesSlot, newPilesSlot);

content = content.replace(
  'height: 58px;\n      background: radial-gradient(circle at center, #1f2538 0%, #0c0e15 90%);',
  'height: 104px;\n      background: radial-gradient(circle at center, #1f2538 0%, #0c0e15 90%);'
);

content = content.replace(
  '.pile-glyph { font-size: 1.2rem; line-height: 1; }',
  '.pile-glyph { font-size: 1.7rem; line-height: 1; margin-bottom: 2px; }'
);

content = content.replace(
  'font-size: 0.85rem;\n      font-weight: 900;\n      color: var(--gold-primary);',
  'font-size: 1.05rem;\n      font-weight: 900;\n      color: var(--gold-primary);'
);

content = content.replace(
  'height: 80px;\n      background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.15), transparent);',
  'height: 120px;\n      background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.15), transparent);'
);

// In renderHand(): scale up the HTML inside cards:
const oldRenderHandCard = `        cardEl.className = \`hand-card faction-\${(c.faction || 'neutral').toLowerCase()} \${battleState.selectedHandIndex === i ? 'selected' : ''}\`;
        cardEl.innerHTML = \`
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div style="font-size:0.78rem; font-weight:900;">\${costHtml}</div>
            <span class="rarity-badge \${r}" style="font-size:0.52rem; padding:1px 4px; font-weight:800;">\${(RARITY_NAMES[r] || 'COM').slice(0,3)}</span>
          </div>
          \${artThumbHtml}
          <div style="font-size:0.72rem; font-weight:800; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; text-align:center;" title="\${getCardDisplayName(c)}">\${getCardDisplayName(c)}</div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:auto;">
            <span style="font-family:'Cinzel',serif; font-size:0.72rem; font-weight:900; color:var(--gold-primary); text-transform:none;">\${c.set || 'α'}</span>
            \${ptBadgeHtml}
          </div>
        \`;`;

const newRenderHandCard = `        cardEl.className = \`hand-card faction-\${(c.faction || 'neutral').toLowerCase()} \${battleState.selectedHandIndex === i ? 'selected' : ''}\`;
        cardEl.innerHTML = \`
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div style="font-size:0.88rem; font-weight:900;">\${costHtml}</div>
            <span class="rarity-badge \${r}" style="font-size:0.58rem; padding:2px 5px; font-weight:800;">\${(RARITY_NAMES[r] || 'COM').slice(0,3)}</span>
          </div>
          \${artThumbHtml}
          <div style="font-size:0.80rem; font-weight:800; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; text-align:center; margin: 3px 0;" title="\${getCardDisplayName(c)}">\${getCardDisplayName(c)}</div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:auto;">
            <span style="font-family:'Cinzel',serif; font-size:0.78rem; font-weight:900; color:var(--gold-primary); text-transform:none;">\${c.set || 'α'}</span>
            \${ptBadgeHtml}
          </div>
        \`;`;

if (!content.includes(oldRenderHandCard)) {
  console.error("Could not find oldRenderHandCard!");
  process.exit(1);
}
content = content.replace(oldRenderHandCard, newRenderHandCard);

// In createBoard(): stamp data-coord
const oldCreateBoard = `    function createBoard() {
      const b = document.getElementById('chessboard');
      b.innerHTML = '';
      for (let r = 7; r >= 0; r--) {
        for (let c = 0; c < 8; c++) {
          const idx = r * 8 + c;
          const sq = document.createElement('div');
          sq.className = \`square \${(r + c) % 2 === 0 ? 'dark' : 'light'}\`;
          sq.dataset.index = idx;
          sq.onclick = () => onSquareClick(idx);
          b.appendChild(sq);
        }
      }
    }`;

const newCreateBoard = `    function createBoard() {
      const b = document.getElementById('chessboard');
      b.innerHTML = '';
      for (let r = 7; r >= 0; r--) {
        for (let c = 0; c < 8; c++) {
          const idx = r * 8 + c;
          const sq = document.createElement('div');
          sq.className = \`square \${(r + c) % 2 === 0 ? 'dark' : 'light'}\`;
          sq.dataset.index = idx;
          const colLetter = String.fromCharCode(97 + c);
          const rowNum = r + 1;
          sq.setAttribute('data-coord', \`\${colLetter}\${rowNum}\`);
          sq.onclick = () => onSquareClick(idx);
          b.appendChild(sq);
        }
      }
    }`;

if (!content.includes(oldCreateBoard)) {
  console.error("Could not find oldCreateBoard!");
  process.exit(1);
}
content = content.replace(oldCreateBoard, newCreateBoard);

// Battle Log Drawer CSS (Gothic Illuminated Chronicle Tome):
const oldLogDrawer = `    /* LOG DI BATTAGLIA */
    #battle-log-drawer {
      position: absolute; bottom: 120px; right: 14px; width: 290px; height: 190px; background: rgba(10, 12, 18, 0.94); border: 1px solid var(--border-gold); border-radius: 8px; display: flex; flex-direction: column; z-index: 200; box-shadow: 0 8px 30px rgba(0,0,0,0.85);
    }`;

const newLogDrawer = `    /* LOG DI BATTAGLIA — GOTHIC ILLUMINATED CHRONICLE TOME */
    #battle-log-drawer {
      position: absolute;
      bottom: 24px;
      right: 20px;
      width: 310px;
      height: 230px;
      background: linear-gradient(180deg, rgba(14, 17, 26, 0.96) 0%, rgba(8, 10, 16, 0.98) 100%);
      border: 1.5px solid var(--border-gold);
      border-radius: 10px;
      display: flex;
      flex-direction: column;
      z-index: 200;
      box-shadow: 0 12px 35px rgba(0,0,0,0.92), 0 0 20px rgba(212, 175, 55, 0.15), inset 0 1px 0 rgba(255,255,255,0.1);
      overflow: hidden;
    }`;

if (!content.includes(oldLogDrawer)) {
  console.error("Could not find oldLogDrawer!");
  process.exit(1);
}
content = content.replace(oldLogDrawer, newLogDrawer);

// Active field tray (Left flank dock styling):
const oldActiveFieldCss = `    .active-field-tray-wrap {
      background: #0b0d14;
      border-top: 1px solid var(--border-frame);
      padding: 4px 14px;
      display: flex;
      flex-direction: column;
      gap: 3px;
      flex-shrink: 0;
      max-height: 64px;
    }`;

const newActiveFieldCss = `    .active-field-tray-wrap {
      background: linear-gradient(180deg, rgba(12, 15, 24, 0.95) 0%, rgba(7, 9, 14, 0.95) 100%);
      border-top: 1px solid #23293a;
      border-bottom: 1px solid #141722;
      padding: 4px 14px;
      display: flex;
      flex-direction: column;
      gap: 3px;
      flex-shrink: 0;
      max-height: 64px;
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.04);
    }`;

if (content.includes(oldActiveFieldCss)) {
  content = content.replace(oldActiveFieldCss, newActiveFieldCss);
}

// Convert back to CRLF
content = content.replace(/\n/g, '\r\n');

// Write to index.html and crownfall.html
fs.writeFileSync(indexFile, content, 'utf8');
fs.writeFileSync(crownfallFile, content, 'utf8');

console.log("Successfully applied enlarged cards and fantasy battle enhancements!");
