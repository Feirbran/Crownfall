const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');

// 1. Add getCardDisplayFlavor right after getCardDisplayDesc
const getDescAnchor = 'function getCardDisplayDesc(cardOrName) {';
if (!content.includes('function getCardDisplayFlavor(')) {
  const flavorFn = `function getCardDisplayFlavor(cardOrName) {
      if (!cardOrName) return '';
      const rawName = typeof cardOrName === 'string' ? cardOrName : (cardOrName.name || cardOrName.id || '');
      const rawFlavor = typeof cardOrName === 'object' ? (cardOrName.flavor || cardOrName.flavour || '') : '';
      if (typeof currentLanguage !== 'undefined' && currentLanguage === 'en') {
        if (typeof COMMANDERS_I18N !== 'undefined' && COMMANDERS_I18N.en && COMMANDERS_I18N.en[rawName] && COMMANDERS_I18N.en[rawName].flavor) {
          return COMMANDERS_I18N.en[rawName].flavor;
        }
        if (typeof CARDS_I18N !== 'undefined' && CARDS_I18N[rawName] && CARDS_I18N[rawName].flavor) {
          return CARDS_I18N[rawName].flavor;
        }
      }
      return rawFlavor;
    }

    `;
  content = content.replace(getDescAnchor, flavorFn + getDescAnchor);
  console.log('Added getCardDisplayFlavor function');
}

// 2. Add flavor to COMMANDERS_POOL
const commFlavorsIT = {
  "Valeria": "«La terra non appartiene a chi la calpesta, ma a chi possiede abbastanza ferro da impedirle di sprofondare.»",
  "Garek": "«Non vi ordino di avanzare. Vi ordino di diventare il muro contro cui la morte si spezzerà le dita.»",
  "Malakor": "«Non versare lacrime sul martire. Bevi il suo fumo prima che il vento lo disperda nella cenere.»",
  "Morbida": "«La morte non è una fine, è concime alchemico. Più crollate, più profondo sarà il morso delle mie radici.»",
  "Vespera": "«Ho gettato i miei occhi nella Faglia affinché il vuoto mi rivelasse l'invisibile curvatura del destino.»",
  "Kaelen": "«Ciò che per voi è un istante, per la marea è una spirale già conclusa. Siete già annegati, solo non ve ne siete accorti.»",
  "Aurelius": "«La carne urla per implorare pietà. Il piombo e il silenzio rimettono ogni peccato senza ascoltarla.»",
  "Justiciar Kael": "«Non c'è spazio per la devozione personale: c'è solo il peso del Sigillo e la sentenza che non ammette appello.»",
  "Vulkan": "«La carne si consuma, la pietra si sbriciola, ma ciò che viene fuso nel crogiolo rinascerà eterno come acciaio.»",
  "Ignis": "«Che ogni nostro altare crolli pure. Il fuoco di Veridia non chiede monumenti, chiede combustibile.»"
};

for (const [cName, flv] of Object.entries(commFlavorsIT)) {
  const commTarget = `"${cName}": {`;
  if (content.includes(commTarget) && !content.includes(`"${cName}": { flavor:`)) {
    content = content.replace(commTarget, `"${cName}": { flavor: "${flv.replace(/"/g, '\\"')}", `);
    console.log(`Added flavor to commander: ${cName}`);
  }
}

// 3. Add flavor to COMMANDERS_I18N
const commFlavorsEN = {
  "Valeria": "«The earth does not belong to those who tread upon it, but to those who hold enough iron to keep it from sinking.»",
  "Garek": "«I do not command you to advance. I command you to become the wall upon which death will break its fingers.»",
  "Malakor": "«Shed no tears for the martyr. Drink his smoke before the wind scatters it into ash.»",
  "Morbida": "«Death is not an end, it is alchemical soil. The more you fall, the deeper the bite of my roots.»",
  "Vespera": "«I cast my eyes into the Rift so the void would reveal to me the unseen curvature of fate.»",
  "Kaelen": "«What is an instant to you is already a completed spiral to the tide. You have already drowned; you just haven't realized it yet.»",
  "Aurelius": "«Flesh screams to beg for mercy. Lead and silence remit every sin without listening.»",
  "Justiciar Kael": "«There is no room for personal devotion: there is only the weight of the Seal and a sentence that allows no appeal.»",
  "Vulkan": "«Flesh withers, stone crumbles, but what is cast in the crucible will be reborn as eternal steel.»",
  "Ignis": "«Let every one of our altars fall. The fire of Veridia demands no monuments; it demands fuel.»"
};

for (const [cName, flv] of Object.entries(commFlavorsEN)) {
  const commTarget = `"${cName}": {\n          faction:`;
  const commTarget2 = `"${cName}": {\r\n          faction:`;
  const repStr = `"${cName}": {\n          flavor: "${flv.replace(/"/g, '\\"')}",\n          faction:`;
  if (content.includes(commTarget)) {
    content = content.replace(commTarget, repStr);
    console.log(`Added EN flavor to commander: ${cName}`);
  } else if (content.includes(commTarget2)) {
    content = content.replace(commTarget2, repStr);
    console.log(`Added EN flavor (CRLF) to commander: ${cName}`);
  }
}

// 4. Update comm in COMMANDERS creation loop
const commLoopTarget = 'desc: formatCardDesc(raw.desc),\n        set: setNum';
const commLoopTargetCRLF = 'desc: formatCardDesc(raw.desc),\r\n        set: setNum';
if (content.includes(commLoopTarget)) {
  content = content.replace(commLoopTarget, `desc: formatCardDesc(raw.desc),\n        flavor: raw.flavor || '',\n        set: setNum`);
  console.log('Added flavor to comm creation');
} else if (content.includes(commLoopTargetCRLF)) {
  content = content.replace(commLoopTargetCRLF, `desc: formatCardDesc(raw.desc),\r\n        flavor: raw.flavor || '',\r\n        set: setNum`);
  console.log('Added flavor to comm creation (CRLF)');
}

// 5. Update CARDS_DB card object
const cardsDbTarget = 'desc: formatCardDesc(raw.desc),\n        set: setNum';
const cardsDbTargetCRLF = 'desc: formatCardDesc(raw.desc),\r\n        set: setNum';
// Note that comm loop was before CARDS_DB. Let's make sure CARDS_DB has flavor:
const cardsDbCardTarget = 'desc: formatCardDesc(raw.desc),\n        set: setNum\n      };\n      CARDS_DB[key] = card;';
const cardsDbCardTargetCRLF = 'desc: formatCardDesc(raw.desc),\r\n        set: setNum\r\n      };\r\n      CARDS_DB[key] = card;';
if (content.includes(cardsDbCardTarget)) {
  content = content.replace(cardsDbCardTarget, `desc: formatCardDesc(raw.desc),\n        flavor: raw.flavor || raw.flavour || '',\n        set: setNum\n      };\n      CARDS_DB[key] = card;`);
  console.log('Added flavor to CARDS_DB card object');
} else if (content.includes(cardsDbCardTargetCRLF)) {
  content = content.replace(cardsDbCardTargetCRLF, `desc: formatCardDesc(raw.desc),\r\n        flavor: raw.flavor || raw.flavour || '',\r\n        set: setNum\r\n      };\r\n      CARDS_DB[key] = card;`);
  console.log('Added flavor to CARDS_DB card object (CRLF)');
}

// 6. Update showHoverCard
const hcpTarget = `const displayDesc = getCardDisplayDesc(card);
      const watermark = getCardWatermarkSvg(card.faction);
      const formattedDesc = isComm ? formatCommanderDesc(card) : formatCardDesc(displayDesc);
      document.getElementById('hcp-desc').innerHTML = \`\${watermark}<div class="hcp-desc-inner">\${formattedDesc}</div>\`;`;

const hcpTargetCRLF = hcpTarget.replace(/\n/g, '\r\n');

const hcpReplacement = `const displayDesc = getCardDisplayDesc(card);
      const displayFlavor = getCardDisplayFlavor(card);
      const watermark = getCardWatermarkSvg(card.faction);
      const formattedDesc = isComm ? formatCommanderDesc(card) : formatCardDesc(displayDesc);
      const flavorHtml = displayFlavor ? \`<div class="lore-flavor-text" style="margin-top:6px; padding-top:4px; border-top:1px dashed rgba(229,185,88,0.22); border-left:2px solid var(--blood-crimson); padding-left:8px; font-family:'Crimson Pro', Georgia, serif; font-style:italic; font-size:0.86rem; color:#a4b0be; line-height:1.4;">\${displayFlavor}</div>\` : '';
      document.getElementById('hcp-desc').innerHTML = \`\${watermark}<div class="hcp-desc-inner">\${formattedDesc}\${flavorHtml}</div>\`;`;

if (content.includes(hcpTarget)) {
  content = content.replace(hcpTarget, hcpReplacement);
  console.log('Updated showHoverCard in index.html');
} else if (content.includes(hcpTargetCRLF)) {
  content = content.replace(hcpTargetCRLF, hcpReplacement.replace(/\n/g, '\r\n'));
  console.log('Updated showHoverCard in index.html (CRLF)');
} else {
  console.warn('Could not find hcpTarget in index.html');
}

// 7. Update deckbuilder cardEl
const deckCardTarget = `const displayName = getCardDisplayName(card);
          const displayDesc = getCardDisplayDesc(card);`;
const deckCardTargetCRLF = deckCardTarget.replace(/\n/g, '\r\n');

const deckCardRep = `const displayName = getCardDisplayName(card);
          const displayDesc = getCardDisplayDesc(card);
          const displayFlavor = getCardDisplayFlavor(card);`;

if (content.includes(deckCardTarget)) {
  content = content.replace(deckCardTarget, deckCardRep);
  console.log('Added displayFlavor to deckbuilder card render');
} else if (content.includes(deckCardTargetCRLF)) {
  content = content.replace(deckCardTargetCRLF, deckCardRep.replace(/\n/g, '\r\n'));
  console.log('Added displayFlavor to deckbuilder card render (CRLF)');
}

const deckCardHtmlTarget = `<div>\${formatCardDesc(displayDesc)}</div>
            </div>`;
const deckCardHtmlTargetCRLF = deckCardHtmlTarget.replace(/\n/g, '\r\n');

const deckCardHtmlRep = `<div>\${formatCardDesc(displayDesc)}</div>
              \${displayFlavor ? \`<div class="lore-flavor-text" style="font-size:0.72rem; margin-top:3px; padding-left:6px; border-left:1.5px solid var(--blood-crimson); font-style:italic; color:#95a5a6; line-height:1.35;">\${displayFlavor}</div>\` : ''}
            </div>`;

if (content.includes(deckCardHtmlTarget)) {
  content = content.replace(deckCardHtmlTarget, deckCardHtmlRep);
  console.log('Added flavor text block to deckbuilder card HTML');
} else if (content.includes(deckCardHtmlTargetCRLF)) {
  content = content.replace(deckCardHtmlTargetCRLF, deckCardHtmlRep.replace(/\n/g, '\r\n'));
  console.log('Added flavor text block to deckbuilder card HTML (CRLF)');
}

fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');
console.log('Synced index.html to crownfall.html');
