const fs = require('fs');

console.log('Reading index.html...');
const originalRaw = fs.readFileSync('index.html', 'utf8');
const isCRLF = originalRaw.includes('\r\n');
const lineEnding = isCRLF ? '\r\n' : '\n';
let lines = originalRaw.split(/\r?\n/);

console.log('Total lines in index.html:', lines.length, '| Line ending:', isCRLF ? 'CRLF' : 'LF');

// 1. REPLACE MTG CARD CSS
const mtgCssStart = lines.findIndex(l => l.includes("/* CARD DESIGN CON RARITA' */"));
const mtgCssEnd = lines.findIndex(l => l.includes('.arena-deck-tray {'));
if (mtgCssStart === -1 || mtgCssEnd === -1) {
  console.error('ERROR finding MTG CSS block:', mtgCssStart, mtgCssEnd);
  process.exit(1);
}

const newMtgCssLines = [
`    /* =============================================================================`,
`       CROWNFALL — MAGIC: THE GATHERING INSPIRED GRAPHICAL CARD LAYER`,
`       ============================================================================= */`,
`    .mtg-card {`,
`      width: 172px;`,
`      height: 250px;`,
`      background: #0d0f15;`,
`      border-radius: 9px;`,
`      border: 2px solid #2f3548;`,
`      display: flex;`,
`      flex-direction: column;`,
`      position: relative;`,
`      cursor: pointer;`,
`      transition: transform 0.2s cubic-bezier(0.18, 0.89, 0.32, 1.28), border-color 0.2s ease, box-shadow 0.2s ease;`,
`      overflow: hidden;`,
`      box-shadow: 0 8px 24px rgba(0,0,0,0.85), inset 0 0 0 1px rgba(255,255,255,0.08);`,
`      user-select: none;`,
`    }`,
`    .mtg-card:hover {`,
`      transform: translateY(-6px) scale(1.025);`,
`      z-index: 25;`,
`      box-shadow: 0 14px 34px rgba(0,0,0,0.95), 0 0 18px rgba(212, 175, 55, 0.35);`,
`    }`,
``,
`    /* Rarity Outer Halo */`,
`    .mtg-card.rarity-common { border-color: #4b5266; }`,
`    .mtg-card.rarity-uncommon { border-color: #00d2d3; box-shadow: 0 8px 24px rgba(0,0,0,0.85), 0 0 12px rgba(0, 210, 211, 0.25); }`,
`    .mtg-card.rarity-rare { border-color: #ffd32a; box-shadow: 0 8px 24px rgba(0,0,0,0.85), 0 0 14px rgba(255, 211, 42, 0.35); }`,
`    .mtg-card.rarity-mythic { border-color: #ff5e57; box-shadow: 0 8px 24px rgba(0,0,0,0.85), 0 0 16px rgba(255, 94, 87, 0.45); }`,
`    .mtg-card.rarity-legendary { border-color: #ffa801; box-shadow: 0 8px 24px rgba(0,0,0,0.85), 0 0 18px rgba(255, 168, 1, 0.5); }`,
``,
`    /* Faction Card Framing Themes (MTG Color Identity) */`,
`    .mtg-card.faction-ferro { background: linear-gradient(165deg, #171d28 0%, #0a0d14 100%); border-color: #3f516d; }`,
`    .mtg-card.faction-ferro:hover { border-color: #6c88b0; box-shadow: 0 14px 32px rgba(0,0,0,0.95), 0 0 20px rgba(108, 136, 176, 0.45); }`,
`    .mtg-card.faction-ferro .mtg-card-header { background: linear-gradient(180deg, #2c3a4f 0%, #151e2a 100%); border-bottom: 1.5px solid #415570; }`,
``,
`    .mtg-card.faction-ceneri { background: linear-gradient(165deg, #220e0e 0%, #0d0505 100%); border-color: #5c2020; }`,
`    .mtg-card.faction-ceneri:hover { border-color: #c0392b; box-shadow: 0 14px 32px rgba(0,0,0,0.95), 0 0 20px rgba(192, 57, 43, 0.5); }`,
`    .mtg-card.faction-ceneri .mtg-card-header { background: linear-gradient(180deg, #481b1b 0%, #1e0909 100%); border-bottom: 1.5px solid #6c2a2a; }`,
``,
`    .mtg-card.faction-marea { background: linear-gradient(165deg, #091a24 0%, #030a0f 100%); border-color: #1a4d64; }`,
`    .mtg-card.faction-marea:hover { border-color: #00cec9; box-shadow: 0 14px 32px rgba(0,0,0,0.95), 0 0 20px rgba(0, 206, 201, 0.5); }`,
`    .mtg-card.faction-marea .mtg-card-header { background: linear-gradient(180deg, #133c52 0%, #081924 100%); border-bottom: 1.5px solid #225a77; }`,
``,
`    .mtg-card.faction-silenzio { background: linear-gradient(165deg, #1c1a14 0%, #0a0a07 100%); border-color: #4a4530; }`,
`    .mtg-card.faction-silenzio:hover { border-color: #e5b958; box-shadow: 0 14px 32px rgba(0,0,0,0.95), 0 0 20px rgba(229, 185, 88, 0.5); }`,
`    .mtg-card.faction-silenzio .mtg-card-header { background: linear-gradient(180deg, #383424 0%, #1a180e 100%); border-bottom: 1.5px solid #5a5338; }`,
``,
`    .mtg-card.faction-forgia { background: linear-gradient(165deg, #24140a 0%, #0f0703 100%); border-color: #5c3214; }`,
`    .mtg-card.faction-forgia:hover { border-color: #e67e22; box-shadow: 0 14px 32px rgba(0,0,0,0.95), 0 0 20px rgba(230, 126, 34, 0.5); }`,
`    .mtg-card.faction-forgia .mtg-card-header { background: linear-gradient(180deg, #46250e 0%, #1e0e03 100%); border-bottom: 1.5px solid #6b3916; }`,
``,
`    .mtg-card.faction-neutral { background: linear-gradient(165deg, #16171c 0%, #08090c 100%); border-color: #383a46; }`,
`    .mtg-card.faction-neutral:hover { border-color: #a4b0be; box-shadow: 0 14px 32px rgba(0,0,0,0.95), 0 0 18px rgba(164, 176, 190, 0.4); }`,
`    .mtg-card.faction-neutral .mtg-card-header { background: linear-gradient(180deg, #2a2c36 0%, #121318 100%); border-bottom: 1.5px solid #424454; }`,
``,
`    .mtg-card.locked { filter: grayscale(100%) opacity(0.35); cursor: not-allowed; }`,
`    .mtg-card.locked::before {`,
`      content: '🔒 BLOCCATO (Set β)'; position: absolute; inset: 0; background: rgba(0,0,0,0.85); color: #fff; font-size: 0.72rem; font-weight: 900; display: flex; align-items: center; justify-content: center; z-index: 20; text-align: center; padding: 10px;`,
`    }`,
``,
`    /* MTG Sculpted Title Header */`,
`    .mtg-card-header {`,
`      background: linear-gradient(180deg, #2b3042 0%, #171924 100%);`,
`      border-bottom: 1.5px solid #3d435d;`,
`      padding: 4px 7px;`,
`      display: flex;`,
`      align-items: center;`,
`      justify-content: space-between;`,
`      height: 27px;`,
`      flex-shrink: 0;`,
`      box-shadow: inset 0 1px 0 rgba(255,255,255,0.2), inset 0 -1px 0 rgba(0,0,0,0.6);`,
`    }`,
`    .mtg-card-title {`,
`      font-family: 'Cinzel', serif;`,
`      font-size: 0.72rem;`,
`      font-weight: 800;`,
`      color: #f5f6fa;`,
`      white-space: nowrap;`,
`      overflow: hidden;`,
`      text-overflow: ellipsis;`,
`      max-width: 98px;`,
`      text-shadow: 1px 1px 2px #000, 0 0 6px rgba(0,0,0,0.9);`,
`      letter-spacing: 0.3px;`,
`    }`,
``,
`    /* MTG 3D Mana & Resource Pips */`,
`    .mtg-cost-pips-wrap { display: flex; align-items: center; gap: 3px; flex-shrink: 0; }`,
`    .mtg-cost-pip {`,
`      min-width: 20px;`,
`      height: 20px;`,
`      padding: 0 4px;`,
`      border-radius: 50%;`,
`      background: radial-gradient(circle at 35% 35%, #74b9ff 0%, #0984e3 65%, #06528e 100%);`,
`      border: 1.5px solid #a4b0be;`,
`      color: #fff;`,
`      font-size: 0.68rem;`,
`      font-weight: 900;`,
`      display: inline-flex;`,
`      align-items: center;`,
`      justify-content: center;`,
`      line-height: 1;`,
`      box-sizing: border-box;`,
`      flex-shrink: 0;`,
`      box-shadow: inset 0 1px 2px rgba(255,255,255,0.7), 0 2px 4px rgba(0,0,0,0.6);`,
`      text-shadow: 0 1px 2px rgba(0,0,0,0.9);`,
`    }`,
`    .mtg-cost-pip.mana {`,
`      background: radial-gradient(circle at 35% 35%, #74b9ff 0%, #0984e3 65%, #06528e 100%);`,
`      border-color: #a4b0be;`,
`    }`,
`    .mtg-cost-pip.blood {`,
`      background: radial-gradient(circle at 35% 35%, #ff7675 0%, #d63031 65%, #631212 100%);`,
`      border-color: #ff7675;`,
`      font-size: 0.62rem;`,
`      border-radius: 10px;`,
`      padding: 0 5px;`,
`    }`,
`    .mtg-cost-pip.gold {`,
`      background: radial-gradient(circle at 35% 35%, #ffeaa7 0%, #fdcb6e 60%, #b7791f 100%);`,
`      border-color: #ffd32a;`,
`      color: #000;`,
`      text-shadow: none;`,
`    }`,
``,
`    /* MTG Framed Art Window */`,
`    .mtg-card-art {`,
`      height: 94px;`,
`      background: #05060a;`,
`      position: relative;`,
`      display: flex;`,
`      align-items: center;`,
`      justify-content: center;`,
`      overflow: hidden;`,
`      border-bottom: 1.5px solid #232738;`,
`      flex-shrink: 0;`,
`      box-shadow: inset 0 0 14px rgba(0,0,0,0.95);`,
`    }`,
`    .mtg-card-art-img {`,
`      width: 100%;`,
`      height: 100%;`,
`      object-fit: cover;`,
`      object-position: center 25%;`,
`      display: block;`,
`      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);`,
`    }`,
`    .mtg-card:hover .mtg-card-art-img {`,
`      transform: scale(1.06);`,
`    }`,
`    .mtg-art-inner-bevel {`,
`      position: absolute;`,
`      inset: 0;`,
`      box-shadow: inset 0 0 10px rgba(0,0,0,0.85), inset 0 0 0 1px rgba(255,255,255,0.08);`,
`      pointer-events: none;`,
`      z-index: 2;`,
`    }`,
`    .mtg-card-art.procedural {`,
`      background: radial-gradient(circle at 50% 35%, #182030 0%, #06070a 85%);`,
`    }`,
`    .mtg-card-art.procedural.faction-ferro { background: radial-gradient(circle at 50% 35%, #24354c 0%, #080d14 85%); }`,
`    .mtg-card-art.procedural.faction-ceneri { background: radial-gradient(circle at 50% 35%, #4a1515 0%, #120505 85%); }`,
`    .mtg-card-art.procedural.faction-marea { background: radial-gradient(circle at 50% 35%, #0f374e 0%, #040e17 85%); }`,
`    .mtg-card-art.procedural.faction-silenzio { background: radial-gradient(circle at 50% 35%, #383422 0%, #0f0d08 85%); }`,
`    .mtg-card-art.procedural.faction-forgia { background: radial-gradient(circle at 50% 35%, #4e2710 0%, #140803 85%); }`,
`    .mtg-card-art.procedural.faction-neutral { background: radial-gradient(circle at 50% 35%, #222329 0%, #090a0d 85%); }`,
``,
`    .mtg-art-medallion {`,
`      width: 50px;`,
`      height: 50px;`,
`      border-radius: 50%;`,
`      background: radial-gradient(circle at 35% 35%, #2c3549 0%, #10141f 80%);`,
`      border: 2px solid rgba(212, 175, 55, 0.65);`,
`      box-shadow: 0 4px 12px rgba(0,0,0,0.85), inset 0 1px 3px rgba(255,255,255,0.35);`,
`      display: flex;`,
`      align-items: center;`,
`      justify-content: center;`,
`      position: relative;`,
`      z-index: 1;`,
`      transition: transform 0.3s ease;`,
`    }`,
`    .mtg-card:hover .mtg-art-medallion {`,
`      transform: scale(1.08);`,
`    }`,
`    .mtg-medallion-glyph {`,
`      font-size: 2rem;`,
`      line-height: 1;`,
`      filter: drop-shadow(0 2px 4px rgba(0,0,0,0.9));`,
`    }`,
``,
`    /* MTG Type Ribbon */`,
`    .mtg-type-banner {`,
`      background: linear-gradient(180deg, #242938 0%, #151722 100%);`,
`      border-bottom: 1px solid #2e344a;`,
`      padding: 2.5px 7px;`,
`      font-size: 0.6rem;`,
`      font-weight: 800;`,
`      color: #a4b0be;`,
`      text-transform: uppercase;`,
`      letter-spacing: 0.6px;`,
`      flex-shrink: 0;`,
`      display: flex;`,
`      justify-content: space-between;`,
`      align-items: center;`,
`      box-shadow: inset 0 1px 0 rgba(255,255,255,0.1);`,
`    }`,
``,
`    /* MTG Rules Text Box with Faction Watermark */`,
`    .mtg-text-box {`,
`      flex: 1;`,
`      padding: 5px 7px 18px 7px;`,
`      background: radial-gradient(circle at 50% 50%, rgba(18, 22, 32, 0.98), rgba(9, 11, 16, 0.99));`,
`      font-size: 0.62rem;`,
`      color: #c8cedf;`,
`      line-height: 1.25;`,
`      overflow-y: auto;`,
`      position: relative;`,
`      box-shadow: inset 0 0 10px rgba(0,0,0,0.9);`,
`    }`,
`    .mtg-text-box em, .hcp-desc em, .reminder-text { font-style: italic; color: #9bb1cf; font-weight: normal; }`,
`    .mtg-text-box .mtg-watermark-svg,`,
`    .hcp-desc .mtg-watermark-svg {`,
`      position: absolute;`,
`      top: 50%;`,
`      left: 50%;`,
`      transform: translate(-50%, -50%);`,
`      width: 62px;`,
`      height: 62px;`,
`      opacity: 0.08;`,
`      pointer-events: none;`,
`      z-index: 0;`,
`      color: #ffffff;`,
`    }`,
`    .mtg-text-box > *:not(.mtg-watermark-svg),`,
`    .hcp-desc > *:not(.mtg-watermark-svg) {`,
`      position: relative;`,
`      z-index: 1;`,
`    }`,
``,
`    /* MTG Expansion Set Badge */`,
`    .mtg-set-badge {`,
`      position: absolute;`,
`      bottom: 4px;`,
`      left: 5px;`,
`      font-family: 'Cinzel', serif;`,
`      font-size: 0.72rem;`,
`      font-weight: 900;`,
`      color: var(--gold-primary);`,
`      background: rgba(10, 13, 20, 0.92);`,
`      border: 1px solid rgba(212, 175, 55, 0.5);`,
`      border-radius: 4px;`,
`      padding: 1px 5px;`,
`      line-height: 1;`,
`      text-transform: none;`,
`      box-shadow: 0 2px 5px rgba(0,0,0,0.7);`,
`      z-index: 5;`,
`      pointer-events: none;`,
`    }`,
``,
`    /* MTG Holographic Oval Foil Stamp */`,
`    .mtg-holo-stamp {`,
`      position: absolute;`,
`      bottom: 4px;`,
`      left: 50%;`,
`      transform: translateX(-50%);`,
`      width: 14px;`,
`      height: 8px;`,
`      border-radius: 50%;`,
`      background: linear-gradient(135deg, #a4b0be 0%, #ffffff 25%, #74b9ff 50%, #feca57 75%, #ff9ff3 100%);`,
`      box-shadow: 0 0 5px rgba(255,255,255,0.7), inset 0 0 2px rgba(0,0,0,0.7);`,
`      border: 1px solid rgba(0,0,0,0.8);`,
`      z-index: 6;`,
`      pointer-events: none;`,
`      opacity: 0.85;`,
`    }`,
``,
`    /* MTG Power / Toughness Plinth */`,
`    .mtg-pt-box {`,
`      position: absolute;`,
`      bottom: 4px;`,
`      right: 5px;`,
`      background: linear-gradient(180deg, #1f2535 0%, #0d1017 100%);`,
`      border: 1.5px solid var(--gold-primary);`,
`      border-radius: 4px;`,
`      padding: 1px 7px;`,
`      font-family: 'Cinzel', serif;`,
`      font-size: 0.72rem;`,
`      font-weight: 900;`,
`      color: #fff;`,
`      letter-spacing: 0.5px;`,
`      box-shadow: 0 3px 8px rgba(0,0,0,0.85), inset 0 1px 1px rgba(255,255,255,0.3);`,
`      z-index: 5;`,
`      line-height: 1.2;`,
`    }`,
``
];

lines.splice(mtgCssStart, mtgCssEnd - mtgCssStart, ...newMtgCssLines);
console.log('PASS: Replaced MTG card CSS block. New total lines:', lines.length);

// 2. REPLACE HOVER PREVIEW CSS
const hcpCssStart = lines.findIndex(l => l.includes('/* HOVER PREVIEW */'));
const hcpCssEnd = lines.findIndex(l => l.includes('/* === CARD SUMMON OVERLAY === */'));
if (hcpCssStart === -1 || hcpCssEnd === -1) {
  console.error('ERROR finding Hover Preview CSS block:', hcpCssStart, hcpCssEnd);
  process.exit(1);
}

const newHcpCssLines = [
`    /* =============================================================================`,
`       HOVER CARD PREVIEW — HIGH FIDELITY MTG INSPECTOR`,
`       ============================================================================= */`,
`    #hover-card-preview {`,
`      position: fixed;`,
`      width: 254px;`,
`      height: 370px;`,
`      background: #0d0f15;`,
`      border: 2.5px solid var(--gold-primary);`,
`      border-radius: 12px;`,
`      box-shadow: 0 20px 48px rgba(0,0,0,0.96), 0 0 24px rgba(212, 175, 55, 0.4);`,
`      display: none;`,
`      flex-direction: column;`,
`      overflow: hidden;`,
`      z-index: 9990;`,
`      pointer-events: none;`,
`      user-select: none;`,
`    }`,
`    #hover-card-preview.active { display: flex; }`,
``,
`    /* Faction Framing for Hover Inspector */`,
`    #hover-card-preview.faction-ferro { border-color: #6c88b0; box-shadow: 0 20px 48px rgba(0,0,0,0.96), 0 0 24px rgba(108, 136, 176, 0.45); }`,
`    #hover-card-preview.faction-ceneri { border-color: #c0392b; box-shadow: 0 20px 48px rgba(0,0,0,0.96), 0 0 24px rgba(192, 57, 43, 0.5); }`,
`    #hover-card-preview.faction-marea { border-color: #00cec9; box-shadow: 0 20px 48px rgba(0,0,0,0.96), 0 0 24px rgba(0, 206, 201, 0.5); }`,
`    #hover-card-preview.faction-silenzio { border-color: #e5b958; box-shadow: 0 20px 48px rgba(0,0,0,0.96), 0 0 24px rgba(229, 185, 88, 0.5); }`,
`    #hover-card-preview.faction-forgia { border-color: #e67e22; box-shadow: 0 20px 48px rgba(0,0,0,0.96), 0 0 24px rgba(230, 126, 34, 0.5); }`,
`    #hover-card-preview.faction-neutral { border-color: #a4b0be; box-shadow: 0 20px 48px rgba(0,0,0,0.96), 0 0 20px rgba(164, 176, 190, 0.4); }`,
``,
`    .hcp-header {`,
`      background: linear-gradient(180deg, #2b3042 0%, #171924 100%);`,
`      padding: 6px 10px;`,
`      border-bottom: 2px solid #3d435c;`,
`      display: flex;`,
`      justify-content: space-between;`,
`      align-items: center;`,
`      box-shadow: inset 0 1px 0 rgba(255,255,255,0.25);`,
`    }`,
`    .hcp-title {`,
`      font-family: 'Cinzel', serif;`,
`      font-size: 0.88rem;`,
`      font-weight: 900;`,
`      color: #fff;`,
`      text-shadow: 1px 1px 2px #000, 0 0 8px rgba(0,0,0,0.9);`,
`      letter-spacing: 0.5px;`,
`    }`,
`    .hcp-cost {`,
`      min-width: 22px;`,
`      height: 22px;`,
`      padding: 0 5px;`,
`      border-radius: 11px;`,
`      background: #0984e3;`,
`      border: 1px solid #74b9ff;`,
`      color: #fff;`,
`      font-size: 0.75rem;`,
`      font-weight: 900;`,
`      display: inline-flex;`,
`      align-items: center;`,
`      justify-content: center;`,
`      box-sizing: border-box;`,
`      box-shadow: 0 2px 5px rgba(0,0,0,0.6);`,
`    }`,
`    .hcp-art {`,
`      height: 140px;`,
`      background: #05060a;`,
`      display: flex;`,
`      align-items: center;`,
`      justify-content: center;`,
`      border-bottom: 2px solid #2d3248;`,
`      position: relative;`,
`      overflow: hidden;`,
`      flex-shrink: 0;`,
`      box-shadow: inset 0 0 16px rgba(0,0,0,0.95);`,
`    }`,
`    .hcp-art img.mtg-card-art-img {`,
`      width: 100%;`,
`      height: 100%;`,
`      object-fit: cover;`,
`      object-position: center 25%;`,
`      display: block;`,
`    }`,
`    .hcp-type {`,
`      background: linear-gradient(180deg, #1d212f 0%, #12141e 100%);`,
`      padding: 4px 10px;`,
`      font-size: 0.65rem;`,
`      font-weight: 800;`,
`      color: var(--gold-primary);`,
`      text-transform: uppercase;`,
`      letter-spacing: 0.8px;`,
`      border-bottom: 1.5px solid #2d3248;`,
`      display: flex;`,
`      justify-content: space-between;`,
`      align-items: center;`,
`    }`,
`    .hcp-desc {`,
`      flex: 1;`,
`      padding: 8px 10px;`,
`      font-size: 0.74rem;`,
`      color: #cfd4e8;`,
`      line-height: 1.35;`,
`      background: radial-gradient(circle at 50% 50%, rgba(18, 22, 32, 0.98), rgba(9, 11, 16, 0.99));`,
`      overflow-y: auto;`,
`      white-space: pre-line;`,
`      position: relative;`,
`      box-shadow: inset 0 0 12px rgba(0,0,0,0.9);`,
`    }`,
`    .hcp-desc-inner { position: relative; z-index: 1; }`,
`    .hcp-footer {`,
`      display: flex;`,
`      justify-content: space-between;`,
`      align-items: center;`,
`      padding: 5px 10px;`,
`      margin-top: auto;`,
`      background: #090b10;`,
`      border-top: 1px solid #232738;`,
`      position: relative;`,
`    }`,
`    .hcp-set-badge {`,
`      font-family: 'Cinzel', serif;`,
`      font-size: 0.85rem;`,
`      font-weight: 900;`,
`      color: var(--gold-primary);`,
`      background: #161924;`,
`      border: 1px solid rgba(212, 175, 55, 0.5);`,
`      border-radius: 4px;`,
`      padding: 2px 8px;`,
`      line-height: 1;`,
`      text-transform: none;`,
`      box-shadow: 0 2px 6px rgba(0,0,0,0.7);`,
`    }`,
`    .hcp-pt {`,
`      background: linear-gradient(180deg, #1f2535 0%, #0d1017 100%);`,
`      border: 1.5px solid var(--gold-primary);`,
`      border-radius: 5px;`,
`      padding: 2px 9px;`,
`      font-family: 'Cinzel', serif;`,
`      font-size: 0.85rem;`,
`      font-weight: 900;`,
`      color: #fff;`,
`      letter-spacing: 0.8px;`,
`      box-shadow: 0 4px 10px rgba(0,0,0,0.9), inset 0 1px 2px rgba(255,255,255,0.4);`,
`    }`,
`    .lobby-comm-art-frame {`,
`      width: 48px;`,
`      height: 48px;`,
`      border-radius: 8px;`,
`      border: 1.5px solid var(--gold-primary);`,
`      overflow: hidden;`,
`      box-shadow: 0 4px 10px rgba(0,0,0,0.8), inset 0 0 6px rgba(0,0,0,0.8);`,
`      flex-shrink: 0;`,
`    }`,
`    .lobby-comm-art-img {`,
`      width: 100%;`,
`      height: 100%;`,
`      object-fit: cover;`,
`      object-position: center 25%;`,
`      display: block;`,
`    }`,
`    .hand-card-art-thumb {`,
`      width: 100%;`,
`      height: 38px;`,
`      border-radius: 4px;`,
`      border: 1px solid rgba(255,255,255,0.1);`,
`      overflow: hidden;`,
`      position: relative;`,
`      display: flex;`,
`      align-items: center;`,
`      justify-content: center;`,
`      background: #080a10;`,
`      box-shadow: inset 0 0 6px rgba(0,0,0,0.8);`,
`      margin: 2px 0;`,
`    }`,
`    .hand-card-art-thumb img {`,
`      width: 100%;`,
`      height: 100%;`,
`      object-fit: cover;`,
`      object-position: center 25%;`,
`      display: block;`,
`    }`,
`    .hand-card-art-thumb .thumb-glyph {`,
`      font-size: 1.35rem;`,
`      line-height: 1;`,
`    }`,
``
];

lines.splice(hcpCssStart, hcpCssEnd - hcpCssStart, ...newHcpCssLines);
console.log('PASS: Replaced Hover Preview CSS block. New total lines:', lines.length);

// 3. REMOVE DUPLICATE HAND-CARD CSS
const handDupIdx = lines.findIndex(l => l.includes('.hand-card { min-width: 90px;'));
if (handDupIdx !== -1) {
  lines[handDupIdx] = `    /* .hand-card styled with MTG layer */`;
  if (lines[handDupIdx + 1] && lines[handDupIdx + 1].includes('.hand-card.selected { border-color: var(--mana-cyan); }')) {
    lines.splice(handDupIdx + 1, 1);
  }
  console.log('PASS: Removed duplicate .hand-card CSS.');
}

// 4. UPDATE HTML FOR #hover-card-preview
const hcpHtmlIdx = lines.findIndex(l => l.includes('<div id="hover-card-preview">'));
const hcpEndHtmlIdx = lines.findIndex((l, i) => i > hcpHtmlIdx && l.includes('<!-- SOVRAIMPRESSIONE EVOCAZIONE CARTA -->'));
if (hcpHtmlIdx !== -1 && hcpEndHtmlIdx !== -1) {
  const newHcpHtmlLines = [
`  <!-- FLOATING CARD PREVIEW -->`,
`  <div id="hover-card-preview">`,
`    <div class="hcp-header">`,
`      <span class="hcp-title" id="hcp-title">Nome Carta</span>`,
`      <div id="hcp-cost-wrap" class="mtg-cost-pips-wrap">`,
`        <span class="hcp-cost" id="hcp-cost">0</span>`,
`      </div>`,
`    </div>`,
`    <div class="hcp-art" id="hcp-art"></div>`,
`    <div class="hcp-type" id="hcp-type">`,
`      <span id="hcp-type-text">TRUPPA</span>`,
`      <span class="rarity-badge common" id="hcp-rarity-badge">COMUNE</span>`,
`    </div>`,
`    <div class="hcp-desc" id="hcp-desc">Descrizione regole.</div>`,
`    <div class="hcp-footer">`,
`      <div class="hcp-set-badge" id="hcp-set-badge">α</div>`,
`      <div class="mtg-holo-stamp" id="hcp-holo-stamp" style="display:none;" title="Crownfall Foil Seal"></div>`,
`      <div class="hcp-pt" id="hcp-pt" style="margin: 0; align-self: center;">0/0</div>`,
`    </div>`,
`  </div>`,
``
  ];
  lines.splice(hcpHtmlIdx, hcpEndHtmlIdx - hcpHtmlIdx, ...newHcpHtmlLines);
  console.log('PASS: Replaced #hover-card-preview HTML.');
}

// Rejoin string for the JS replacements
let content = lines.join(lineEnding);

// 5. INSERT CARD_ART_MAP AND HELPER FUNCTIONS IN JS
const oldHelperPattern = `    // Helper per renderizzare pips di costo (Mana blu + Sangue rosso)
    function getCardCostPipsHtml(card) {
      let html = '';
      if (card.cost > 0 || (!card.bloodCost && card.cost === 0)) {
        html += \`<span class="mtg-cost-pip mana">\${card.cost !== undefined ? card.cost : 0}</span>\`;
      }
      if (card.bloodCost && card.bloodCost > 0) {
        html += \`<span class="mtg-cost-pip blood">\${card.bloodCost}🩸</span>\`;
      }
      return \`<div class="mtg-cost-pips-wrap">\${html}</div>\`;
    }`;

// Normalize line endings for replacement
function safeReplace(target, search, replacement) {
  const normTarget = target.replace(/\r\n/g, '\n');
  const normSearch = search.replace(/\r\n/g, '\n');
  if (!normTarget.includes(normSearch)) {
    return null;
  }
  const replaced = normTarget.replace(normSearch, replacement.replace(/\r\n/g, '\n'));
  return isCRLF ? replaced.replace(/\n/g, '\r\n') : replaced;
}

const newHelpersString = `    // =============================================================================
    // CROWNFALL CARD ARTWORK & MAGIC: THE GATHERING GRAPHICAL ENGINE
    // =============================================================================
    const CARD_ART_MAP = {
      // 5 Founding Set Alpha Commanders
      'valeria': 'assets/cards/valeria.jpg',
      'Valeria': 'assets/cards/valeria.jpg',
      'malakor': 'assets/cards/malakor.jpg',
      'Malakor': 'assets/cards/malakor.jpg',
      'vespera': 'assets/cards/vespera.jpg',
      'Vespera': 'assets/cards/vespera.jpg',
      'aurelius': 'assets/cards/aurelius.jpg',
      'Aurelius': 'assets/cards/aurelius.jpg',
      'vulkan': 'assets/cards/vulkan.jpg',
      'Vulkan': 'assets/cards/vulkan.jpg',

      // Bastione di Ferro (Iron Bastion) Vanguard & Sentinels
      'Fante Corazzato': 'assets/cards/iron_footman.jpg',
      'Armored Footman': 'assets/cards/iron_footman.jpg',
      'Fante Corazzato Veterano': 'assets/cards/iron_footman.jpg',
      'Veteran Armored Footman': 'assets/cards/iron_footman.jpg',
      'Fante con Scudo a Torre': 'assets/cards/iron_footman.jpg',
      'Tower Shield Footman': 'assets/cards/iron_footman.jpg',
      'Recluta con Brocchiero': 'assets/cards/iron_footman.jpg',
      'Buckler Recruit': 'assets/cards/iron_footman.jpg',
      'Sentinella del Bastione': 'assets/cards/iron_footman.jpg',
      'Bastion Sentinel': 'assets/cards/iron_footman.jpg',
      'Picchiere di Presidio': 'assets/cards/iron_footman.jpg',
      'Garrison Pikeman': 'assets/cards/iron_footman.jpg',
      'Guardia alla Porta': 'assets/cards/iron_footman.jpg',
      'Gate Guard': 'assets/cards/iron_footman.jpg',

      // Ceneri del Giudizio (Ashes of Judgment) Fire & Brimstone
      'Catene di Braci': 'assets/cards/cinder_strike.jpg',
      'Chains of Embers': 'assets/cards/cinder_strike.jpg',
      'Patto della Pira': 'assets/cards/cinder_strike.jpg',
      'Pyre Pact': 'assets/cards/cinder_strike.jpg',
      'Esplosione Spettrale': 'assets/cards/cinder_strike.jpg',
      'Spectral Blast': 'assets/cards/cinder_strike.jpg',
      'Marea Sepolcrale': 'assets/cards/cinder_strike.jpg',
      'Sepulchral Tide': 'assets/cards/cinder_strike.jpg',
      'Salasso di Massa': 'assets/cards/cinder_strike.jpg',
      'Mass Siphon': 'assets/cards/cinder_strike.jpg',
      'Festino Macabro': 'assets/cards/cinder_strike.jpg',
      'Macabre Feast': 'assets/cards/cinder_strike.jpg',
      'Offerta Funebre': 'assets/cards/cinder_strike.jpg',
      'Funeral Offering': 'assets/cards/cinder_strike.jpg',
      'Offerta d\\'Ossa': 'assets/cards/cinder_strike.jpg',
      'Bone Offering': 'assets/cards/cinder_strike.jpg',

      // Marea Abissale (Abyssal Tide) Void & Ocean Leviathans
      'Kraken di Nebulosa': 'assets/cards/abyssal_kraken.jpg',
      'Nebula Kraken': 'assets/cards/abyssal_kraken.jpg',
      'Leviatano dei Vuoti': 'assets/cards/abyssal_kraken.jpg',
      'Void Leviathan': 'assets/cards/abyssal_kraken.jpg',
      'Colosso d\\'Ossidiana Fluida': 'assets/cards/abyssal_kraken.jpg',
      'Fluid Obsidian Colossus': 'assets/cards/abyssal_kraken.jpg',
      'Sferzatore Gravitazionale': 'assets/cards/abyssal_kraken.jpg',
      'Gravitational Lasher': 'assets/cards/abyssal_kraken.jpg',
      'Medusa del Vuoto': 'assets/cards/abyssal_kraken.jpg',
      'Void Jellyfish': 'assets/cards/abyssal_kraken.jpg',
      'Tessitore di Vortici': 'assets/cards/abyssal_kraken.jpg',
      'Vortex Weaver': 'assets/cards/abyssal_kraken.jpg',

      // Silenzio Eterno (Order of Silence) Inquisitors & Arbiters
      'Inquisitore di Pegni': 'assets/cards/silent_inquisitor.jpg',
      'Tithe Inquisitor': 'assets/cards/silent_inquisitor.jpg',
      'Scriba Inquisitore': 'assets/cards/silent_inquisitor.jpg',
      'Inquisitor Scribe': 'assets/cards/silent_inquisitor.jpg',
      'Sentinella Silente': 'assets/cards/silent_inquisitor.jpg',
      'Silent Sentinel': 'assets/cards/silent_inquisitor.jpg',
      'Giustiziere Senza Volto': 'assets/cards/silent_inquisitor.jpg',
      'Faceless Justiciar': 'assets/cards/silent_inquisitor.jpg',
      'Paladino del Silenzio': 'assets/cards/silent_inquisitor.jpg',
      'Paladin of Silence': 'assets/cards/silent_inquisitor.jpg',
      'Balestriere Inquisitore': 'assets/cards/silent_inquisitor.jpg',
      'Inquisitor Crossbowman': 'assets/cards/silent_inquisitor.jpg',
      'Inquisitore delle Ceneri': 'assets/cards/silent_inquisitor.jpg',
      'Ash Inquisitor': 'assets/cards/silent_inquisitor.jpg',
      'Inquisitore d\\'Ossidiana': 'assets/cards/silent_inquisitor.jpg',
      'Obsidian Inquisitor': 'assets/cards/silent_inquisitor.jpg',

      // Forgia del Magma (Magma Forge) Golems & Furnace Titans
      'Colosso di Scorie': 'assets/cards/magma_golem.jpg',
      'Slag Colossus': 'assets/cards/magma_golem.jpg',
      'Golem di Bronzo Antico': 'assets/cards/magma_golem.jpg',
      'Ancient Bronze Golem': 'assets/cards/magma_golem.jpg',
      'Fornace Semovente': 'assets/cards/magma_golem.jpg',
      'Self-Propelled Furnace': 'assets/cards/magma_golem.jpg',
      'Golia Meccanico': 'assets/cards/magma_golem.jpg',
      'Mechanical Goliath': 'assets/cards/magma_golem.jpg',
      'Costrutto di Scorie': 'assets/cards/magma_golem.jpg',
      'Slag Construct': 'assets/cards/magma_golem.jpg',
      'Demolitore Pneumatico': 'assets/cards/magma_golem.jpg',
      'Pneumatic Demolisher': 'assets/cards/magma_golem.jpg',
      'Automa Sentinella': 'assets/cards/magma_golem.jpg',
      'Sentinel Automaton': 'assets/cards/magma_golem.jpg',

      // Altari & Strutture (Monuments & Sanctuaries)
      'Baluardo di Granito Vivente': 'assets/cards/ancient_altar.jpg',
      'Living Granite Bulwark': 'assets/cards/ancient_altar.jpg',
      'Altare della Fortezza': 'assets/cards/ancient_altar.jpg',
      'Fortress Altar': 'assets/cards/ancient_altar.jpg',
      'Altare del Rito Oscuro': 'assets/cards/ancient_altar.jpg',
      'Dark Rite Altar': 'assets/cards/ancient_altar.jpg',
      'Santuario d\\'Ossidiana': 'assets/cards/ancient_altar.jpg',
      'Obsidian Sanctuary': 'assets/cards/ancient_altar.jpg',
      'Altare del Silenzio': 'assets/cards/ancient_altar.jpg',
      'Altar of Silence': 'assets/cards/ancient_altar.jpg',
      'Forgia Ancestrale': 'assets/cards/ancient_altar.jpg',
      'Ancestral Forge': 'assets/cards/ancient_altar.jpg',

      // Carte Neutrali (Rogue Rogues, Assassins & Scouts)
      'Assassino delle Ombre': 'assets/cards/shadow_assassin.jpg',
      'Shadow Assassin': 'assets/cards/shadow_assassin.jpg',
      'Mercenario Senza Nome': 'assets/cards/shadow_assassin.jpg',
      'Nameless Mercenary': 'assets/cards/shadow_assassin.jpg',
      'Spia Raminga': 'assets/cards/shadow_assassin.jpg',
      'Wandering Spy': 'assets/cards/shadow_assassin.jpg',
      'Ladro di Reliquie': 'assets/cards/shadow_assassin.jpg',
      'Relic Thief': 'assets/cards/shadow_assassin.jpg',
      'Predatore Notturno': 'assets/cards/shadow_assassin.jpg',
      'Night Prowler': 'assets/cards/shadow_assassin.jpg'
    };

    function getCardArtUrl(card) {
      if (!card) return null;
      if (card.art) return card.art;
      if (card.id && CARD_ART_MAP[card.id]) return CARD_ART_MAP[card.id];
      if (card.name && CARD_ART_MAP[card.name]) return CARD_ART_MAP[card.name];
      if (card.key && CARD_ART_MAP[card.key]) return CARD_ART_MAP[card.key];
      if (card.id && typeof card.id === 'string' && CARD_ART_MAP[card.id.toLowerCase()]) return CARD_ART_MAP[card.id.toLowerCase()];
      return null;
    }

    function getCardWatermarkSvg(faction) {
      const f = String(faction || '').toLowerCase();
      if (f === 'ferro' || f === 'iron') {
        return \`<svg viewBox="0 0 100 100" class="mtg-watermark-svg"><path d="M50 8 L82 18 V52 C82 72 50 92 50 92 C50 92 18 72 18 52 V18 Z M50 22 V78 M30 38 H70" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/></svg>\`;
      } else if (f === 'ceneri' || f === 'ashes') {
        return \`<svg viewBox="0 0 100 100" class="mtg-watermark-svg"><path d="M50 12 C32 12 22 26 22 44 C22 58 30 68 36 72 V84 H64 V72 C70 68 78 58 78 44 C78 26 68 12 50 12 Z M36 46 A 6 6 0 1 0 36 45.9 M64 46 A 6 6 0 1 0 64 45.9 M44 68 H56" fill="none" stroke="currentColor" stroke-width="4"/></svg>\`;
      } else if (f === 'marea' || f === 'tide') {
        return \`<svg viewBox="0 0 100 100" class="mtg-watermark-svg"><path d="M50 15 A 35 35 0 1 0 85 50 A 25 25 0 1 0 60 75 A 15 15 0 1 0 45 60 A 5 5 0 1 0 50 55" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>\`;
      } else if (f === 'silenzio' || f === 'silence') {
        return \`<svg viewBox="0 0 100 100" class="mtg-watermark-svg"><path d="M50 10 V88 M20 28 H80 M20 28 L10 55 H30 Z M80 28 L70 55 H90 Z M42 88 H58" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/></svg>\`;
      } else if (f === 'forgia' || f === 'forge') {
        return \`<svg viewBox="0 0 100 100" class="mtg-watermark-svg"><path d="M15 32 H85 L76 52 H66 V72 L76 86 H24 L34 72 V52 H24 Z M50 14 L62 26 L50 38" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/></svg>\`;
      } else {
        return \`<svg viewBox="0 0 100 100" class="mtg-watermark-svg"><path d="M18 72 L26 30 L42 50 L50 22 L58 50 L74 30 L82 72 Z M18 78 H82" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/></svg>\`;
      }
    }

    function renderCardArtHtml(card, options = {}) {
      const artUrl = getCardArtUrl(card);
      const faction = (card && card.faction) ? String(card.faction).toLowerCase() : 'neutral';
      const glyph = (card && card.glyph) ? card.glyph : '⚔️';
      const extraOverlay = options.extraOverlay || '';
      const heightStyle = options.height ? \`style="height:\${options.height};"\` : '';

      if (artUrl) {
        return \`
          <div class="mtg-card-art has-img" \${heightStyle}>
            <img class="mtg-card-art-img" src="\${artUrl}" alt="\${(card && card.name) || ''}" loading="lazy" />
            <div class="mtg-art-inner-bevel"></div>
            \${extraOverlay}
          </div>
        \`;
      }

      return \`
        <div class="mtg-card-art procedural faction-\${faction}" \${heightStyle}>
          <div class="mtg-art-medallion">
            <span class="mtg-medallion-glyph">\${glyph}</span>
          </div>
          <div class="mtg-art-inner-bevel"></div>
          \${extraOverlay}
        </div>
      \`;
    }

    // Helper per renderizzare pips di costo (Mana blu + Sangue rosso)
    function getCardCostPipsHtml(card) {
      let html = '';
      if (card.cost > 0 || (!card.bloodCost && card.cost === 0)) {
        html += \`<span class="mtg-cost-pip mana">\${card.cost !== undefined ? card.cost : 0}</span>\`;
      }
      if (card.bloodCost && card.bloodCost > 0) {
        html += \`<span class="mtg-cost-pip blood">\${card.bloodCost}🩸</span>\`;
      }
      return \`<div class="mtg-cost-pips-wrap">\${html}</div>\`;
    }\`;

let res = safeReplace(content, oldHelperPattern, newHelpersString);
if (!res) {
  console.error('ERROR replacing JS helpers!');
  process.exit(1);
}
content = res;
console.log('PASS: Replaced JS helpers.');

// 6. REPLACE showHoverCard
const oldHoverCardSearch = `    function showHoverCard(card, e) {
      const clashOverlay = document.getElementById('combat-clash-overlay');
      if (clashOverlay && (clashOverlay.classList.contains('active') || (clashOverlay.style.display && clashOverlay.style.display !== 'none'))) return;
      const summonOverlay = document.getElementById('card-summon-overlay');
      if (summonOverlay && (summonOverlay.classList.contains('active') || (summonOverlay.style.display && summonOverlay.style.display !== 'none'))) return;

      const el = document.getElementById('hover-card-preview');
      if(!el) return;
      const displayName = getCardDisplayName(card);
      document.getElementById('hcp-title').textContent = displayName;
      
      const costWrap = document.getElementById('hcp-cost-wrap');
      if (costWrap) {
        costWrap.innerHTML = '';
        if (card.riteDesc && !card.cost && !card.bloodCost) {
          costWrap.innerHTML = '<span class="mtg-cost-pip gold" style="min-width:22px; height:22px;">👑</span>';
        } else {
          if (card.cost > 0 || (!card.bloodCost && card.cost === 0)) {
            costWrap.innerHTML += \`<span class="mtg-cost-pip mana" style="min-width:22px; height:22px; font-size:0.75rem;">\${card.cost !== undefined ? card.cost : 0}</span>\`;
          }
          if (card.bloodCost && card.bloodCost > 0) {
            costWrap.innerHTML += \`<span class="mtg-cost-pip blood" style="min-width:25px; height:22px; font-size:0.7rem;">\${card.bloodCost}🩸</span>\`;
          }
        }
      }

      document.getElementById('hcp-art').textContent = card.glyph || '⚔️';
      
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      const typeLabels = isEn ? {
        'unit': 'MINIATURE',
        'altar': 'ALTAR',
        'spell': 'SPELL',
        'reaction': 'REACTION'
      } : {
        'unit': 'MINIATURA',
        'altar': 'ALTARE',
        'spell': 'MAGIA',
        'reaction': 'REAZIONE'
      };
      const isComm = !!card.riteDesc;
      const typeStr = isComm ? (isEn ? 'CHAMPION' : 'CAMPIONE') : (typeLabels[card.type] || (card.type || '').toUpperCase());
      document.getElementById('hcp-type-text').textContent = typeStr;
      
      const rb = document.getElementById('hcp-rarity-badge');
      const r = card.rarity || 'common';
      rb.className = \`rarity-badge \${r}\`;
      const rarityStr = isEn ? (RARITY_NAMES_EN[r] || 'COMMON') : (RARITY_NAMES[r] || 'COMUNE');
      rb.textContent = rarityStr.toUpperCase();
      
      const displayDesc = getCardDisplayDesc(card);
      if (isComm) {
        document.getElementById('hcp-desc').innerHTML = formatCommanderDesc(card);
      } else {
        document.getElementById('hcp-desc').innerHTML = formatCardDesc(displayDesc);
      }

      const setBadge = document.getElementById('hcp-set-badge');
      if (setBadge) {
        setBadge.textContent = card.set || 'α';
      }
      
      const pt = document.getElementById('hcp-pt');
      if (pt) {
        if (card.type === 'unit' || isComm) {
          pt.style.display = 'block';
          pt.textContent = \`\${card.att !== undefined ? card.att : 0}/\${card.hp !== undefined ? card.hp : 1}\`;
        } else if (card.type === 'altar') {
          pt.style.display = 'block';
          pt.textContent = \`\${card.att ? card.att + '/' : ''}\${card.hp || 5} PV\`;
        } else {
          // Sortilegi e Reazioni non possiedono PV o ATT
          pt.style.display = 'none';
        }
      }
      
      updateHoverCardPos(e);
      el.classList.add('active');
    }`;

const newHoverCardString = `    function showHoverCard(card, e) {
      const clashOverlay = document.getElementById('combat-clash-overlay');
      if (clashOverlay && (clashOverlay.classList.contains('active') || (clashOverlay.style.display && clashOverlay.style.display !== 'none'))) return;
      const summonOverlay = document.getElementById('card-summon-overlay');
      if (summonOverlay && (summonOverlay.classList.contains('active') || (summonOverlay.style.display && summonOverlay.style.display !== 'none'))) return;

      const el = document.getElementById('hover-card-preview');
      if(!el) return;
      const displayName = getCardDisplayName(card);
      document.getElementById('hcp-title').textContent = displayName;

      const faction = (card && card.faction) ? String(card.faction).toLowerCase() : 'neutral';
      el.className = \`mtg-frame faction-\${faction} rarity-\${card.rarity || 'common'}\`;
      
      const costWrap = document.getElementById('hcp-cost-wrap');
      if (costWrap) {
        costWrap.innerHTML = '';
        if (card.riteDesc && !card.cost && !card.bloodCost) {
          costWrap.innerHTML = '<span class="mtg-cost-pip gold" style="min-width:22px; height:22px;">👑</span>';
        } else {
          if (card.cost > 0 || (!card.bloodCost && card.cost === 0)) {
            costWrap.innerHTML += \`<span class="mtg-cost-pip mana" style="min-width:22px; height:22px; font-size:0.75rem;">\${card.cost !== undefined ? card.cost : 0}</span>\`;
          }
          if (card.bloodCost && card.bloodCost > 0) {
            costWrap.innerHTML += \`<span class="mtg-cost-pip blood" style="min-width:25px; height:22px; font-size:0.7rem;">\${card.bloodCost}🩸</span>\`;
          }
        }
      }

      const artEl = document.getElementById('hcp-art');
      if (artEl) {
        artEl.innerHTML = renderCardArtHtml(card, { height: '140px' });
      }
      
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      const typeLabels = isEn ? {
        'unit': 'MINIATURE',
        'altar': 'ALTAR',
        'spell': 'SPELL',
        'reaction': 'REACTION'
      } : {
        'unit': 'MINIATURA',
        'altar': 'ALTARE',
        'spell': 'MAGIA',
        'reaction': 'REAZIONE'
      };
      const isComm = !!card.riteDesc;
      const typeStr = isComm ? (isEn ? 'CHAMPION' : 'CAMPIONE') : (typeLabels[card.type] || (card.type || '').toUpperCase());
      document.getElementById('hcp-type-text').textContent = typeStr;
      
      const rb = document.getElementById('hcp-rarity-badge');
      const r = card.rarity || 'common';
      rb.className = \`rarity-badge \${r}\`;
      const rarityStr = isEn ? (RARITY_NAMES_EN[r] || 'COMMON') : (RARITY_NAMES[r] || 'COMUNE');
      rb.textContent = rarityStr.toUpperCase();
      
      const displayDesc = getCardDisplayDesc(card);
      const watermark = getCardWatermarkSvg(card.faction);
      const formattedDesc = isComm ? formatCommanderDesc(card) : formatCardDesc(displayDesc);
      document.getElementById('hcp-desc').innerHTML = \`\${watermark}<div class="hcp-desc-inner">\${formattedDesc}</div>\`;

      const setBadge = document.getElementById('hcp-set-badge');
      if (setBadge) {
        setBadge.textContent = card.set || 'α';
      }

      const holoStamp = document.getElementById('hcp-holo-stamp');
      if (holoStamp) {
        const showHolo = isComm || ['rare', 'mythic', 'legendary'].includes(r);
        holoStamp.style.display = showHolo ? 'block' : 'none';
      }
      
      const pt = document.getElementById('hcp-pt');
      if (pt) {
        if (card.type === 'unit' || isComm) {
          pt.style.display = 'block';
          pt.textContent = \`\${card.att !== undefined ? card.att : 0}/\${card.hp !== undefined ? card.hp : 1}\`;
        } else if (card.type === 'altar') {
          pt.style.display = 'block';
          pt.textContent = \`\${card.att ? card.att + '/' : ''}\${card.hp || 5} PV\`;
        } else {
          // Sortilegi e Reazioni non possiedono PV o ATT
          pt.style.display = 'none';
        }
      }
      
      updateHoverCardPos(e);
      el.classList.add('active');
    }`;

res = safeReplace(content, oldHoverCardSearch, newHoverCardString);
if (!res) {
  console.error('ERROR replacing showHoverCard!');
  process.exit(1);
}
content = res;
console.log('PASS: Replaced showHoverCard.');

// 7. REPLACE DECKBUILDER COMMANDER RENDERING
const oldDbCommSearch = `          const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
          const commDisplayName = getCardDisplayName(comm);
          cardEl.innerHTML = \`
            <div class="mtg-card-header"><span class="mtg-card-title" title="\${commDisplayName}">\${commDisplayName}</span><span class="mtg-cost-pip gold">👑</span></div>
            <div class="mtg-card-art"><div class="mtg-card-art-glyph">\${comm.glyph}</div></div>
            <div class="mtg-type-banner">
              <span>\${isEn ? 'CHAMPION' : 'CAMPIONE'}</span>
              <span class="rarity-badge \${r}">\${isEn ? (RARITY_NAMES_EN[r] || 'LEGENDARY') : RARITY_NAMES[r]}</span>
            </div>
            <div class="mtg-text-box">\${formatCommanderDesc(comm)}</div>
            <div class="mtg-set-badge">\${comm.set || 'α'}</div>
            <div class="mtg-pt-box">\${comm.att}/\${comm.hp}</div>
          \`;`;

const newDbCommString = `          const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
          const commDisplayName = getCardDisplayName(comm);
          const commFaction = (comm.faction || 'neutral').toLowerCase();
          cardEl.className = \`mtg-card faction-\${commFaction} rarity-\${r} \${isUnlocked ? '' : 'locked'}\`;
          cardEl.innerHTML = \`
            <div class="mtg-card-header"><span class="mtg-card-title" title="\${commDisplayName}">\${commDisplayName}</span><span class="mtg-cost-pip gold">👑</span></div>
            \${renderCardArtHtml(comm)}
            <div class="mtg-type-banner">
              <span>\${isEn ? 'CHAMPION' : 'CAMPIONE'}</span>
              <span class="rarity-badge \${r}">\${isEn ? (RARITY_NAMES_EN[r] || 'LEGENDARY') : RARITY_NAMES[r]}</span>
            </div>
            <div class="mtg-text-box">
              \${getCardWatermarkSvg(comm.faction)}
              <div>\${formatCommanderDesc(comm)}</div>
            </div>
            <div class="mtg-set-badge">\${comm.set || 'α'}</div>
            <div class="mtg-holo-stamp" title="Crownfall Seal"></div>
            <div class="mtg-pt-box">\${comm.att}/\${comm.hp}</div>
          \`;`;

res = safeReplace(content, oldDbCommSearch, newDbCommString);
if (!res) {
  console.error('ERROR replacing deckbuilder commander rendering!');
  process.exit(1);
}
content = res;
console.log('PASS: Replaced deckbuilder commander rendering.');

// 8. REPLACE DECKBUILDER CARD RENDERING
const oldDbCardSearch = `          cardEl.innerHTML = \`
            <div class="mtg-card-header"><span class="mtg-card-title" title="\${displayName}">\${displayName}</span>\${getCardCostPipsHtml(card)}</div>
            <div class="mtg-card-art">\${card.glyph} \${isMaxedOut ? '<div style="position:absolute;top:2px;right:4px;font-size:0.6rem;background:#000;color:#ff7675;padding:1px 4px;border-radius:3px;z-index:4;">4/4 MAX</div>' : ''}</div>
            <div class="mtg-type-banner"><span>\${typeLabel}</span><span class="rarity-badge \${r}">\${isEn ? (RARITY_NAMES_EN[r] || RARITY_NAMES[r]) : RARITY_NAMES[r]}</span></div>
            <div class="mtg-text-box">\${formatCardDesc(displayDesc)}</div>
            <div class="mtg-set-badge">\${card.set || 'α'}</div>
            \${ptBoxHtml}
          \`;`;

const newDbCardString = `          const cardFaction = (card.faction || 'neutral').toLowerCase();
          cardEl.className = \`mtg-card faction-\${cardFaction} rarity-\${r} \${isUnlocked ? '' : 'locked'}\`;
          const maxOverlay = isMaxedOut ? '<div style="position:absolute;top:3px;right:4px;font-size:0.6rem;background:rgba(0,0,0,0.85);color:#ff7675;padding:1px 5px;border-radius:3px;z-index:4;border:1px solid #ff7675;font-weight:900;">4/4 MAX</div>' : '';
          const showHolo = ['rare', 'mythic', 'legendary'].includes(r);
          cardEl.innerHTML = \`
            <div class="mtg-card-header"><span class="mtg-card-title" title="\${displayName}">\${displayName}</span>\${getCardCostPipsHtml(card)}</div>
            \${renderCardArtHtml(card, { extraOverlay: maxOverlay })}
            <div class="mtg-type-banner"><span>\${typeLabel}</span><span class="rarity-badge \${r}">\${isEn ? (RARITY_NAMES_EN[r] || RARITY_NAMES[r]) : RARITY_NAMES[r]}</span></div>
            <div class="mtg-text-box">
              \${getCardWatermarkSvg(card.faction)}
              <div>\${formatCardDesc(displayDesc)}</div>
            </div>
            <div class="mtg-set-badge">\${card.set || 'α'}</div>
            \${showHolo ? '<div class="mtg-holo-stamp" title="Crownfall Seal"></div>' : ''}
            \${ptBoxHtml}
          \`;`;

res = safeReplace(content, oldDbCardSearch, newDbCardString);
if (!res) {
  console.error('ERROR replacing deckbuilder card rendering!');
  process.exit(1);
}
content = res;
console.log('PASS: Replaced deckbuilder card rendering.');

// 9. REPLACE OPENPACK WON COMMANDER
const oldPackCommSearch = `          cEl.innerHTML = \`
          <div style="background: rgba(229,185,88,0.25); color: var(--gold-primary); font-size: 0.6rem; font-weight: 900; padding: 2px; text-align: center; border-bottom: 1px solid var(--border-gold);">
            \${isEn ? '👑 COMMANDER UNLOCKED' : '👑 COMANDANTE SBLOCCATO'}
          </div>
          <div class="mtg-card-header">
            <span class="mtg-card-title" title="\${wonCommDisplayName}">\${wonCommDisplayName}</span>
            <span class="mtg-cost-pip gold">👑</span>
          </div>
          <div class="mtg-card-art"><div class="mtg-card-art-glyph">\${wonComm.glyph}</div></div>
          <div class="mtg-type-banner">
            <span>\${isEn ? 'CHAMPION' : 'CAMPIONE'}</span>
            <span class="rarity-badge \${r}">\${isEn ? (RARITY_NAMES_EN[r] || 'LEGENDARY') : RARITY_NAMES[r]}</span>
          </div>
          <div class="mtg-text-box">\${formatCommanderDesc(wonComm)}</div>
          <div class="mtg-set-badge">\${wonComm.set || 'β'}</div>
          <div class="mtg-pt-box">\${wonComm.att}/\${wonComm.hp}</div>
        \`;`;

const newPackCommString = `          const commFaction = (wonComm.faction || 'neutral').toLowerCase();
          cEl.className = \`mtg-card faction-\${commFaction} rarity-\${r}\`;
          cEl.innerHTML = \`
          <div style="background: rgba(229,185,88,0.25); color: var(--gold-primary); font-size: 0.6rem; font-weight: 900; padding: 2px; text-align: center; border-bottom: 1px solid var(--border-gold);">
            \${isEn ? '👑 COMMANDER UNLOCKED' : '👑 COMANDANTE SBLOCCATO'}
          </div>
          <div class="mtg-card-header">
            <span class="mtg-card-title" title="\${wonCommDisplayName}">\${wonCommDisplayName}</span>
            <span class="mtg-cost-pip gold">👑</span>
          </div>
          \${renderCardArtHtml(wonComm)}
          <div class="mtg-type-banner">
            <span>\${isEn ? 'CHAMPION' : 'CAMPIONE'}</span>
            <span class="rarity-badge \${r}">\${isEn ? (RARITY_NAMES_EN[r] || 'LEGENDARY') : RARITY_NAMES[r]}</span>
          </div>
          <div class="mtg-text-box">
            \${getCardWatermarkSvg(wonComm.faction)}
            <div>\${formatCommanderDesc(wonComm)}</div>
          </div>
          <div class="mtg-set-badge">\${wonComm.set || 'β'}</div>
          <div class="mtg-holo-stamp" title="Crownfall Seal"></div>
          <div class="mtg-pt-box">\${wonComm.att}/\${wonComm.hp}</div>
        \`;`;

res = safeReplace(content, oldPackCommSearch, newPackCommString);
if (!res) {
  console.error('ERROR replacing openPack commander rendering!');
  process.exit(1);
}
content = res;
console.log('PASS: Replaced openPack commander rendering.');

// 10. REPLACE OPENPACK CARDS
const oldPackCardSearch = `        cardEl.innerHTML = \`
          <div style="background: rgba(0,0,0,0.6); color: var(--gold-primary); font-size: 0.6rem; font-weight: 800; padding: 2px; text-align: center; border-bottom: 1px solid var(--border-frame);">
            \${item.slotName}
          </div>
          <div class="mtg-card-header">
            <span class="mtg-card-title" title="\${displayName}">\${displayName}</span>
            \${getCardCostPipsHtml(card)}
          </div>
          <div class="mtg-card-art"><div class="mtg-card-art-glyph">\${card.glyph}</div></div>
          <div class="mtg-type-banner">
            <span>\${typeLabel}</span>
            <span class="rarity-badge \${r}">\${isEn ? (RARITY_NAMES_EN[r] || RARITY_NAMES[r]) : RARITY_NAMES[r]}</span>
          </div>
          <div class="mtg-text-box">\${formatCardDesc(displayDesc)}</div>
          <div class="mtg-set-badge">\${card.set || 'α'}</div>
          \${ptBox}
        \`;`;

const newPackCardString = `        const cardFaction = (card.faction || 'neutral').toLowerCase();
        cardEl.className = \`mtg-card faction-\${cardFaction} rarity-\${r}\`;
        const showHolo = ['rare', 'mythic', 'legendary'].includes(r);
        cardEl.innerHTML = \`
          <div style="background: rgba(0,0,0,0.6); color: var(--gold-primary); font-size: 0.6rem; font-weight: 800; padding: 2px; text-align: center; border-bottom: 1px solid var(--border-frame);">
            \${item.slotName}
          </div>
          <div class="mtg-card-header">
            <span class="mtg-card-title" title="\${displayName}">\${displayName}</span>
            \${getCardCostPipsHtml(card)}
          </div>
          \${renderCardArtHtml(card)}
          <div class="mtg-type-banner">
            <span>\${typeLabel}</span>
            <span class="rarity-badge \${r}">\${isEn ? (RARITY_NAMES_EN[r] || RARITY_NAMES[r]) : RARITY_NAMES[r]}</span>
          </div>
          <div class="mtg-text-box">
            \${getCardWatermarkSvg(card.faction)}
            <div>\${formatCardDesc(displayDesc)}</div>
          </div>
          <div class="mtg-set-badge">\${card.set || 'α'}</div>
          \${showHolo ? '<div class="mtg-holo-stamp" title="Crownfall Seal"></div>' : ''}
          \${ptBox}
        \`;`;

res = safeReplace(content, oldPackCardSearch, newPackCardString);
if (!res) {
  console.error('ERROR replacing openPack card rendering!');
  process.exit(1);
}
content = res;
console.log('PASS: Replaced openPack card rendering.');

// 11. REPLACE HAND CARD RENDERING
const oldHandRenderSearch = `        const glyphHtml = \`<span style="font-size:1.55rem; align-self:center; line-height:1; margin: 2px 0;">\${c.glyph || '⚔️'}</span>\`;
        const ptBadgeHtml = c.type === 'unit'
          ? \`<span style="font-size:0.7rem; color:#fff; font-weight:900; background:rgba(0,0,0,0.6); padding:1px 4px; border-radius:3px; border:1px solid rgba(255,255,255,0.25);">⚔️\${c.att} ❤️\${c.hp}</span>\`
          : (c.type === 'altar' ? \`<span style="font-size:0.65rem; color:var(--mana-cyan); font-weight:900; background:rgba(0,0,0,0.6); padding:1px 4px; border-radius:3px; border:1px solid rgba(0,229,255,0.3);">🏛️ \${c.hp} PV</span>\` : '');

        cardEl.innerHTML = \`
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div style="font-size:0.78rem; font-weight:900;">\${costHtml}</div>
            <span class="rarity-badge \${r}" style="font-size:0.52rem; padding:1px 4px; font-weight:800;">\${(RARITY_NAMES[r] || 'COM').slice(0,3)}</span>
          </div>
          \${glyphHtml}
          <div style="font-size:0.72rem; font-weight:800; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; text-align:center;" title="\${getCardDisplayName(c)}">\${getCardDisplayName(c)}</div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:auto;">
            <span style="font-family:'Cinzel',serif; font-size:0.72rem; font-weight:900; color:var(--gold-primary); text-transform:none;">\${c.set || 'α'}</span>
            \${ptBadgeHtml}
          </div>
        \`;`;

const newHandRenderString = `        const artUrl = getCardArtUrl(c);
        const artThumbHtml = artUrl
          ? \`<div class="hand-card-art-thumb"><img src="\${artUrl}" alt="" loading="lazy" /></div>\`
          : \`<div class="hand-card-art-thumb procedural faction-\${(c.faction || 'neutral').toLowerCase()}"><span class="thumb-glyph">\${c.glyph || '⚔️'}</span></div>\`;
        const ptBadgeHtml = c.type === 'unit'
          ? \`<span style="font-size:0.7rem; color:#fff; font-weight:900; background:rgba(0,0,0,0.7); padding:1px 4px; border-radius:3px; border:1px solid rgba(255,255,255,0.25);">\${c.att}/\${c.hp}</span>\`
          : (c.type === 'altar' ? \`<span style="font-size:0.65rem; color:var(--mana-cyan); font-weight:900; background:rgba(0,0,0,0.7); padding:1px 4px; border-radius:3px; border:1px solid rgba(0,229,255,0.3);">\${c.hp} PV</span>\` : '');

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

res = safeReplace(content, oldHandRenderSearch, newHandRenderString);
if (!res) {
  console.error('ERROR replacing hand card rendering!');
  process.exit(1);
}
content = res;
console.log('PASS: Replaced hand card rendering.');

// 12. REPLACE LOBBY COMMANDER CARD PORTRAIT
const oldLobbyGlyphSearch = `'<div class="lobby-comm-identity">' +
          '<span class="lobby-comm-glyph">' + (c.glyph || '🛡️') + '</span>' +`;

const newLobbyGlyphString = `'<div class="lobby-comm-identity">' +
          (getCardArtUrl(c) ? '<div class="lobby-comm-art-frame"><img src="' + getCardArtUrl(c) + '" alt="' + (c.name || '') + '" class="lobby-comm-art-img" /></div>' : '<span class="lobby-comm-glyph">' + (c.glyph || '🛡️') + '</span>') +`;

res = safeReplace(content, oldLobbyGlyphSearch, newLobbyGlyphString);
if (!res) {
  console.error('ERROR replacing lobby commander card portrait!');
  process.exit(1);
}
content = res;
console.log('PASS: Replaced lobby commander card portrait.');

// 13. REPLACE BANNER ART THUMBNAIL
const oldBannerGlyphSearch = `      const glyphEl = document.getElementById('cpb-glyph');
      const titleEl = document.getElementById('cpb-title');
      const typeEl = document.getElementById('cpb-type');
      if (glyphEl) glyphEl.textContent = card.glyph || '⚔️';`;

const newBannerGlyphString = `      const glyphEl = document.getElementById('cpb-glyph');
      const titleEl = document.getElementById('cpb-title');
      const typeEl = document.getElementById('cpb-type');
      const artUrl = getCardArtUrl(card);
      if (glyphEl) {
        if (artUrl) {
          glyphEl.innerHTML = \`<img src="\${artUrl}" alt="" style="width:36px; height:36px; border-radius:6px; object-fit:cover; border:1px solid var(--gold-primary); display:block;" />\`;
        } else {
          glyphEl.textContent = card.glyph || '⚔️';
        }
      }`;

res = safeReplace(content, oldBannerGlyphSearch, newBannerGlyphString);
if (!res) {
  console.error('ERROR replacing banner art thumbnail!');
  process.exit(1);
}
content = res;
console.log('PASS: Replaced banner art thumbnail.');

// WRITE TO BOTH FILES
fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');

console.log('SUCCESS: index.html and crownfall.html updated with 100% parity! Length:', content.length);
