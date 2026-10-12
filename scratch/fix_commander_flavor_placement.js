const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');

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

// 1. In COMMANDERS_I18N.en:
for (const [cName, flv] of Object.entries(commFlavorsEN)) {
  // Replace the wrong IT flavor placed earlier in COMMANDERS_I18N
  const itFlv = commFlavorsIT[cName].replace(/"/g, '\\"');
  const enFlv = flv.replace(/"/g, '\\"');
  const wrongTarget = `"${cName}": { flavor: "${itFlv}",`;
  if (content.includes(wrongTarget)) {
    content = content.replace(wrongTarget, `"${cName}": { flavor: "${enFlv}",`);
    console.log(`Replaced with English flavor in COMMANDERS_I18N: ${cName}`);
  }
}

// 2. In COMMANDERS_POOL:
const poolStart = content.indexOf('const COMMANDERS_POOL = {');
if (poolStart !== -1) {
  const poolEnd = content.indexOf('};', poolStart);
  let poolSub = content.substring(poolStart, poolEnd);
  for (const [cName, flv] of Object.entries(commFlavorsIT)) {
    const target = `"${cName}": { faction:`;
    if (poolSub.includes(target)) {
      poolSub = poolSub.replace(target, `"${cName}": { flavor: "${flv.replace(/"/g, '\\"')}", faction:`);
      console.log(`Added IT flavor to COMMANDERS_POOL: ${cName}`);
    }
  }
  content = content.substring(0, poolStart) + poolSub + content.substring(poolEnd);
}

fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');
console.log('Synchronized index.html and crownfall.html');
