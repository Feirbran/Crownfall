const fs = require('fs');
const path = require('path');

function updateFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // 1. Add CSS for placeholder watermark & badge
  const cssTarget = "    .cf-relic-art-bevel, .mtg-art-inner-bevel {\n      position: absolute;\n      inset: 0;\n      box-shadow: inset 0 0 12px rgba(0,0,0,0.9), inset 0 0 0 1px rgba(255,255,255,0.08);\n      pointer-events: none;\n      z-index: 2;\n    }";
  
  const cssReplacement = `    .cf-relic-art-bevel, .mtg-art-inner-bevel {
      position: absolute;
      inset: 0;
      box-shadow: inset 0 0 12px rgba(0,0,0,0.9), inset 0 0 0 1px rgba(255,255,255,0.08);
      pointer-events: none;
      z-index: 2;
    }
    /* Alpha Art Placeholder Watermark & Badge */
    .cf-art-placeholder-watermark {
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
    }
    .cf-art-placeholder-badge .ph-dot {
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: #ff7675;
      display: inline-block;
      box-shadow: 0 0 4px #ff7675;
    }
    .hand-thumb-ph-tag {
      position: absolute;
      bottom: 1px;
      right: 2px;
      font-size: 0.42rem;
      background: rgba(0,0,0,0.85);
      color: #ffbe76;
      padding: 0 3px;
      border-radius: 2px;
      line-height: 1.1;
      font-weight: 800;
      pointer-events: none;
      border: 0.5px solid rgba(255, 190, 118, 0.4);
    }`;

  if (!content.includes(cssTarget)) {
    throw new Error(`CSS Target not found in ${filePath}`);
  }
  content = content.replace(cssTarget, cssReplacement);

  // 2. Add elements to renderCardArtHtml
  const htmlTarget = `      if (artUrl) {
        return \`
          <div class="cf-relic-art mtg-card-art has-img" \${heightStyle}>
            <img class="cf-relic-art-img mtg-card-art-img" src="\${artUrl}" alt="\${(card && card.name) || ''}" loading="lazy" />
            <div class="cf-relic-art-bevel mtg-art-inner-bevel"></div>
            \${extraOverlay}
          </div>
        \`;
      }

      return \`
        <div class="cf-relic-art mtg-card-art procedural faction-\${faction}" \${heightStyle}>
          <div class="cf-relic-medallion mtg-art-medallion">
            <span class="cf-relic-glyph mtg-medallion-glyph">\${glyph}</span>
          </div>
          <div class="cf-relic-art-bevel mtg-art-inner-bevel"></div>
          \${extraOverlay}
        </div>
      \`;`;

  const htmlReplacement = `      if (artUrl) {
        return \`
          <div class="cf-relic-art mtg-card-art has-img" \${heightStyle}>
            <img class="cf-relic-art-img mtg-card-art-img" src="\${artUrl}" alt="\${(card && card.name) || ''}" loading="lazy" />
            <div class="cf-relic-art-bevel mtg-art-inner-bevel"></div>
            <div class="cf-art-placeholder-watermark">PLACEHOLDER</div>
            <div class="cf-art-placeholder-badge"><span class="ph-dot"></span>ALPHA PLACEHOLDER</div>
            \${extraOverlay}
          </div>
        \`;
      }

      return \`
        <div class="cf-relic-art mtg-card-art procedural faction-\${faction}" \${heightStyle}>
          <div class="cf-relic-medallion mtg-art-medallion">
            <span class="cf-relic-glyph mtg-medallion-glyph">\${glyph}</span>
          </div>
          <div class="cf-relic-art-bevel mtg-art-inner-bevel"></div>
          <div class="cf-art-placeholder-badge"><span class="ph-dot"></span>ALPHA PLACEHOLDER</div>
          \${extraOverlay}
        </div>
      \`;`;

  if (!content.includes(htmlTarget)) {
    throw new Error(`HTML Target not found in ${filePath}`);
  }
  content = content.replace(htmlTarget, htmlReplacement);

  // 3. Add thumb tag to hand card
  const handTarget = `const artThumbHtml = artUrl
          ? \`<div class="hand-card-art-thumb"><img src="\${artUrl}" alt="" loading="lazy" /></div>\`
          : \`<div class="hand-card-art-thumb procedural faction-\${(c.faction || 'neutral').toLowerCase()}"><span class="thumb-glyph">\${c.glyph || '⚔️'}</span></div>\`;`;

  const handReplacement = `const artThumbHtml = artUrl
          ? \`<div class="hand-card-art-thumb" style="position:relative;"><img src="\${artUrl}" alt="" loading="lazy" /><span class="hand-thumb-ph-tag">PH</span></div>\`
          : \`<div class="hand-card-art-thumb procedural faction-\${(c.faction || 'neutral').toLowerCase()}"><span class="thumb-glyph">\${c.glyph || '⚔️'}</span></div>\`;`;

  if (!content.includes(handTarget)) {
    throw new Error(`Hand Target not found in ${filePath}`);
  }
  content = content.replace(handTarget, handReplacement);

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Successfully updated ${filePath}`);
}

updateFile(path.join(__dirname, '..', 'index.html'));
updateFile(path.join(__dirname, '..', 'crownfall.html'));
console.log('All files updated successfully!');
