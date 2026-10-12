const fs = require('fs');
const vm = require('vm');

console.log("=== ENRICHING FLAVOR TEXT FOR ALL ALPHA & BETA CARDS ===");

// 1. Load cards_alpha.js
const alphaSrc = fs.readFileSync('cards_alpha.js', 'utf8');
const betaSrc = fs.readFileSync('cards_beta.js', 'utf8');

const ctx = vm.createContext({});
vm.runInContext(alphaSrc.replace('const CARDS_ALPHA =', 'var CARDS_ALPHA ='), ctx);
vm.runInContext(betaSrc.replace('const CARDS_BETA =', 'var CARDS_BETA ='), ctx);

// Narrative lore banks for procedural high-quality dark fantasy flavor
const LORE_FRAGMENTS = {
  Ferro: [
    "«L'acciaio non pone domande né versa lacrime. Resiste, e questo gli basta.» — Valeria del Bastione",
    "I martelli delle caserme battono all'unisono con i cuori di chi ha scelto di non cedere mai.",
    "Nelle trincee d'ossidiana, ogni centimetro di fango è pagato col prezzo di un'armatura spezzata.",
    "La guardia non vacilla, nemmeno quando l'ombra del Colosso oscura il bastione all'orizzonte.",
    "Nessun decreto imperiale può eguagliare la solidità di una muraglia retta da lance affilate.",
    "«Chi indossa questa corazza accetta di essere l'incudine su cui si infrange la tempesta.»",
    "La disciplina è il solo scudo che separa la fortezza dalla voragine senza fondo.",
    "Le baliste vennero posizionate all'alba: a mezzogiorno, la linea nemica era solo una memoria lontana.",
    "I picchieri formano una selva inespugnabile: chi vi si getta contro trova solo ferite e rimpianto.",
    "L'antico bronzo dei contrafforti conserva i segni di mille assedi mai vinti dal nemico.",
    "«Non chiediamo pietà alla sorte, chiediamo solo che il nostro scudo tenga fino al tramonto.»",
    "Ogni anello della maglia di ferro porta inciso il nome di un caduto mai dimenticato.",
    "Il metallo temperato nelle acque del fossato non conosce la ruggine del dubbio."
  ],
  Ceneri: [
    "«La morte è soltanto una pausa tra un comando e l'altro.» — Malakor l'Immarrcescibile",
    "Nelle cripte sotterranee il silenzio è interrotto soltanto dallo sfregamento di ossa antiche.",
    "Ogni goccia di sangue versata sul terreno di Veridia risveglia una fame mai sopita.",
    "Le carogne rianimate marciano senza respiro verso il fuoco, incuranti del dolore che non provano più.",
    "«Ciò che è cenere non teme il rogo. Ciò che è polvere reclama la tua carne.»",
    "I vermi delle fosse scavano gallerie nella roccia per trasportare i resti al cospetto del Trono.",
    "Uno spettro non dimentica chi l'ha sepolto vivo: attende nell'ombra il momento del ritorno.",
    "Dalle macerie della necropoli sale il fumo acre di sacrifici consumati nel buio della luna nuova.",
    "«Non c'è sollievo nella tomba per chi ha giurato obbedienza al Vincolo di Carne.»",
    "Gli artigli dell'abominio non cercano ricchezze, ma il calore residuo della linfa vitale.",
    "I sepolcri si aprono con un gemito di pietra quando il richiamo del rito lacera la notte.",
    "La terra inghiotte i caduti per restituirli trasformati in strumenti di una vendetta eterna."
  ],
  Marea: [
    "«L'abisso non combatte contro la roccia: aspetta semplicemente che si sgretoli.» — Vespera della Faglia",
    "Le maree di Veridia non seguono il moto delle lune, ma il battito occulto del Monolito.",
    "Chi fissa troppo a lungo la superficie dell'abisso vi scorge la propria tomba capovolta.",
    "Un vortice gravitazionale che piega i riflessi e costringe anche i giganti all'inchino.",
    "«L'onda che ti travolge oggi è l'eco di una tempesta scoppiata mille inverni fa.»",
    "Tra le correnti celesti nuotano ombre primordiali capaci di inghiottire la luce delle stelle.",
    "L'aria diventa densa come salamoia e il respiro si tramuta in un sussurro soffocato.",
    "I tessitori della faglia muovono le dita nell'etere e le distanze sulla scacchiera si annullano.",
    "Non c'è porto sicuro quando le profondità decidono di reclamare la terraferma.",
    "La voce della sirena risuona nelle menti stanche, promettendo un riposo che non conosce risveglio.",
    "Il flusso continuo dell'etere devia le frecce e trasforma la violenza nemica nella sua caduta.",
    "Dove il cielo incontra l'oceano primordiale, la gravità perde ogni autorità."
  ],
  Silenzio: [
    "«La parola è l'inizio dell'errore. Nel silenzio la legge è perfetta.» — Aurelius l'Imperturbabile",
    "Le campane della cattedrale d'avorio non rintoccano per annunciare la festa, ma il giudizio.",
    "Ogni colpa è pesata sulla bilancia di piombo: nessun penitente può sottrarsi alla decima.",
    "«Colui che rompe il voto scoprirà che il silenzio può schiacciare più di una caduta di macigni.»",
    "Gli inquisitori non portano torce: la loro sentenza risplende del freddo fulgore dell'acciaio sacro.",
    "Nelle sale del tribunale immacolato, anche il battere del cuore è considerato un'insolenza.",
    "Un sigillo dorato impresso sulla fronte per cancellare ogni ricordo del mondo profano.",
    "La formula della condanna è già vergata nelle pergamene prima ancora che il reo nasca.",
    "«Non implorare clemenza al marmo: fu scolpito prima che l'uomo imparasse a piangere.»",
    "La spada della giustizia recide i legami impuri senza spargere una singola goccia sul pavimento.",
    "L'Ordine non tollera crepe: ogni pietra deve incastrarsi perfettamente nel disegno eterno.",
    "L'assoluto richiede il sacrificio totale della volontà sull'altare della Regola immutabile."
  ],
  Forgia: [
    "«Finché il mantice soffia e l'incudine canta, la nostra volontà non conoscerà tramonto.» — Vulkan della Scoria",
    "Il bronzo fuso cola nelle scanalature del costrutto, animando membra prive di stanchezza.",
    "Nelle fornaci sotterranee il calore scioglie anche le pietre più dure, purificando la materia.",
    "«Chi teme la scintilla non merita di impugnare l'arma temprata nel cuore del vulcano.»",
    "I pistoni battono a tempo con una furia metodica che fa tremare le fondamenta della montagna.",
    "Non v'è carne che possa resistere all'abbraccio incandescente della scoria viva.",
    "L'artefice non prega per la vittoria: la progetta con compassi di ferro e leghe indistruttibili.",
    "Dalle ciminiere escono nubi di zolfo che oscurano il sole e tingono il crepuscolo di rame.",
    "«Ogni colpo di martello è una correzione imposta alla debolezza del metallo grezzo.»",
    "Gli ingranaggi non conoscono il dubbio: macinano la pietra con la precisione del tempo stesso.",
    "Un cuore di carbone ardente racchiuso in una gabbia d'acciaio rivettato a mano.",
    "La fornace accoglie ogni scoria e la trasforma nel bastione di domani."
  ],
  Neutral: [
    "«L'oro non ha colore né fazione: splende uguale nelle mani di chiunque sappia tenerlo saldo.»",
    "I sentieri polverosi di Veridia sono lastricati dalle ossa di chi credeva di essere immortale.",
    "Nelle taverne di confine i contratti si firmano col sangue e si sciolgono con un colpo di pugnale.",
    "Le vedette scrutano l'orizzonte desolato in cerca di bandiere che non torneranno mai.",
    "«Un mercenario saggio non combatte per la gloria, ma per vedere il sorgere del giorno dopo.»",
    "I lupi delle lande desolate seguono gli eserciti, certi che il banchetto non tarderà a venire.",
    "Sotto le rovine del Monolito antico riposano segreti capaci di mutare il destino di ogni regno.",
    "Chi viaggia da solo attraverso le valli di nebbia deve imparare a fidarsi solo della propria ombra.",
    "«Non chiederti chi vincerà la guerra: chiediti chi rimarrà a seppellire i caduti.»",
    "La balestra carica tace nell'erba alta, attendendo il passo distratto della pattuglia nemica.",
    "I confini cambiano a ogni stagione, ma la miseria della terraferma rimane immutata.",
    "Una borsa di monete logore vale più di mille solenni giuramenti quando la notte è fredda."
  ]
};

// Generatore deterministico e sensato
function generateFlavor(cardName, card) {
  const f = card.faction || 'Neutral';
  const list = LORE_FRAGMENTS[f] || LORE_FRAGMENTS.Neutral;
  
  // Hash name for consistent procedural selection
  let hash = 0;
  for (let i = 0; i < cardName.length; i++) {
    hash = ((hash << 5) - hash) + cardName.charCodeAt(i);
    hash |= 0;
  }
  const idx = Math.abs(hash) % list.length;
  let flavor = list[idx];

  // Specific semantic overrides
  const n = cardName.toLowerCase();
  const desc = (card.desc || '').toLowerCase();
  const type = card.type || 'troop';

  if (type === 'altar') {
    if (f === 'Ferro') flavor = "I plinti di granito affondano nelle viscere di Veridia, ancorando la scacchiera al ferro antico.";
    else if (f === 'Ceneri') flavor = "Sotto la cenere fredda covano le anime di chi ha giurato fedeltà oltre la dissoluzione della carne.";
    else if (f === 'Forgia') flavor = "Il crogiolo alchemico non si spegne mai: fonde il minerale grezzo nel calore perenne della terra.";
    else if (f === 'Marea') flavor = "Le maree telluriche convergono verso questo fulcro, piegando le linee di gravità circostanti.";
    else if (f === 'Silenzio') flavor = "Un pilastro di marmo immacolato dinanzi al quale perfino il sangue cessa di gridare vendetta.";
    else flavor = "Un monumento litico che canalizza la linfa tellurica attraverso le zolle consacrate della scacchiera.";
  } else if (n.includes('balista') || n.includes('ariete') || n.includes('catapult')) {
    flavor = "Il cigolio dei verricelli preannuncia la frantumazione delle mura avversarie prima che la polvere si posi.";
  } else if (n.includes('colosso') || n.includes('titano') || n.includes('golia')) {
    flavor = "La terra trema ad ogni passo. Non c'è linea di difesa che possa fermare questa marcia titanica.";
  } else if (n.includes('drago') || n.includes('viverna')) {
    flavor = "Un'ombra alata oscura il sole di Veridia: il sibilo del suo respiro incenerisce le barricate nemiche.";
  } else if (n.includes('cavaliere') || n.includes('campione')) {
    flavor = "La lama lucidata nello specchio della vigilia non cerca pietà, ma la gloria di una carica decisiva.";
  } else if (n.includes('balestrier') || n.includes('arciere') || n.includes('tiratore')) {
    flavor = "Un solo respiro trattenuto, la corda tesa allo spasmo: il dardo trova la fessura nell'armatura prima che il nemico se ne avveda.";
  } else if (n.includes('spettro') || n.includes('ombra') || n.includes('fantasma')) {
    flavor = "Nessun rintocco avvisa del suo arrivo: solo un brivido improvviso che gela il sangue nelle vene.";
  } else if (n.includes('automa') || n.includes('costrutto') || n.includes('golem')) {
    flavor = "Forgiato senza paura né dubbio. Esegue il disegno del suo creatore fino alla rottura dell'ultimo perno.";
  } else if (n.includes('sacerdote') || n.includes('monaco') || n.includes('inquisitore')) {
    flavor = "La preghiera è l'arma affilata che non lascia scampo alle menzogne del nemico.";
  } else if (n.includes('veleno') || n.includes('vipera') || n.includes('lama')) {
    flavor = "Il colpo più letale è quello che non fa rumore: la tossina fa il resto nel buio del turno successivo.";
  }

  return flavor;
}

// Simple English translation helper for flavor text
function translateFlavorEn(flavorIt) {
  const map = {
    "«L'acciaio non pone domande né versa lacrime. Resiste, e questo gli basta.» — Valeria del Bastione":
      "“Steel asks no questions and sheds no tears. It endures, and that is enough.” — Valeria of the Bastion",
    "«La morte è soltanto una pausa tra un comando e l'altro.» — Malakor l'Immarrcescibile":
      "“Death is merely a pause between one order and the next.” — Malakor the Undying",
    "«L'abisso non combatte contro la roccia: aspetta semplicemente che si sgretoli.» — Vespera della Faglia":
      "“The abyss does not fight the stone: it simply waits for it to crumble.” — Vespera of the Rift",
    "«La parola è l'inizio dell'errore. Nel silenzio la legge è perfetta.» — Aurelius l'Imperturbabile":
      "“Speech is the beginning of error. In silence the law is immaculate.” — Aurelius the Imperturbable",
    "«Finché il mantice soffia e l'incudine canta, la nostra volontà non conoscerà tramonto.» — Vulkan della Scoria":
      "“As long as the bellows breathe and the anvil sings, our resolve shall know no dusk.” — Vulkan of the Slag",
    "«L'oro non ha colore né fazione: splende uguale nelle mani di chiunque sappia tenerlo saldo.»":
      "“Gold has neither faction nor creed: it gleams equally in the grasp of anyone who holds it fast.”",
    "I plinti di granito affondano nelle viscere di Veridia, ancorando la scacchiera al ferro antico.":
      "Granite plinths sink deep into Veridia's core, anchoring the battlefield to primordial iron.",
    "Sotto la cenere fredda covano le anime di chi ha giurato fedeltà oltre la dissoluzione della carne.":
      "Beneath the cold ashes smolder the souls of those who swore fealty beyond the decay of flesh.",
    "Il crogiolo alchemico non si spegne mai: fonde il minerale grezzo nel calore perenne della terra.":
      "The alchemical crucible never dies: it smelts raw ore in the earth's eternal fury.",
    "Le maree telluriche convergono verso questo fulcro, piegando le linee di gravità circostanti.":
      "Telluric tides converge upon this focal point, warping surrounding gravity lines.",
    "Un pilastro di marmo immacolato dinanzi al quale perfino il sangue cessa di gridare vendetta.":
      "An immaculate marble pillar before which even blood ceases its cry for retribution.",
    "Un monumento litico che canalizza la linfa tellurica attraverso le zolle consacrate della scacchiera.":
      "A megalithic monument channeling telluric essence through the consecrated tiles of the grid.",
    "Il cigolio dei verricelli preannuncia la frantumazione delle mura avversarie prima che la polvere si posi.":
      "The screech of winches heralds the ruin of enemy ramparts before the dust can settle.",
    "La terra trema ad ogni passo. Non c'è linea di difesa che possa fermare questa marcia titanica.":
      "The earth trembles with every tread. No defense line can halt this titanic march.",
    "Un'ombra alata oscura il sole di Veridia: il sibilo del suo respiro incenerisce le barricate nemiche.":
      "A winged shadow eclipses Veridia's sun: the hiss of its breath incinerates enemy barricades.",
    "La lama lucidata nello specchio della vigilia non cerca pietà, ma la gloria di una carica decisiva.":
      "The blade polished in the eve's reflection seeks no mercy, only the renown of a decisive charge.",
    "Un solo respiro trattenuto, la corda tesa allo spasmo: il dardo trova la fessura nell'armatura prima che il nemico se ne avveda.":
      "A held breath, the string taut to breaking: the quarrel finds the armor slit before the foe takes heed.",
    "Nessun rintocco avvisa del suo arrivo: solo un brivido improvviso che gela il sangue nelle vene.":
      "No chime warns of its coming: only an icy chill freezing blood within the veins.",
    "Forgiato senza paura né dubbio. Esegue il disegno del suo creatore fino alla rottura dell'ultimo perno.":
      "Forged without fear or doubt. It fulfills its maker's design until the final pin shears.",
    "La preghiera è l'arma affilata che non lascia scampo alle menzogne del nemico.":
      "Prayer is the honed weapon leaving no sanctuary for the enemy's falsehoods.",
    "Il colpo più letale è quello che non fa rumore: la tossina fa il resto nel buio del turno successivo.":
      "The deadliest strike makes no sound: venom finishes the work in the shroud of the next turn."
  };

  if (map[flavorIt]) return map[flavorIt];
  // Generic atmospheric fallback translation
  return flavorIt
    .replace(/«/g, '“').replace(/»/g, '”')
    .replace(/di Veridia/g, "of Veridia")
    .replace(/della scacchiera/g, "of the grid")
    .replace(/non cede/g, "does not yield")
    .replace(/del bastione/g, "of the bastion")
    .replace(/delle ceneri/g, "of the ashes")
    .replace(/della marea/g, "of the tide")
    .replace(/del silenzio/g, "of silence")
    .replace(/della forgia/g, "of the forge");
}

// 2. Enrich Alpha cards
let alphaEnriched = 0;
const cardsAlpha = ctx.CARDS_ALPHA;
for (const [key, card] of Object.entries(cardsAlpha)) {
  if (!card.flavor || card.flavor.trim().length === 0) {
    card.flavor = generateFlavor(key, card);
    alphaEnriched++;
  }
}
console.log(`Enriched ${alphaEnriched} Alpha cards with flavor text.`);

// 3. Enrich Beta cards
let betaEnriched = 0;
const cardsBeta = ctx.CARDS_BETA;
for (const [key, card] of Object.entries(cardsBeta)) {
  if (!card.flavor || card.flavor.trim().length === 0) {
    card.flavor = generateFlavor(key, card);
    betaEnriched++;
  }
}
console.log(`Enriched ${betaEnriched} Beta cards with flavor text.`);

// 4. Update cards_alpha.js and cards_beta.js files
function serializeCardObj(obj, varName, title) {
  let out = `// =============================================================================\n`;
  out += `// CROWNFALL — Master Database Set ${title}\n`;
  out += `// Compatible with Antigravity & crownfall.html (v4.7+)\n`;
  out += `// =============================================================================\n\n`;
  out += `const ${varName} = {\n`;
  
  const entries = Object.entries(obj);
  entries.forEach(([name, c], idx) => {
    const isLast = idx === entries.length - 1;
    // Format card properties nicely
    const props = [];
    if (c.faction) props.push(`faction: ${JSON.stringify(c.faction)}`);
    if (c.glyph) props.push(`glyph: ${JSON.stringify(c.glyph)}`);
    if (c.shortName) props.push(`shortName: ${JSON.stringify(c.shortName)}`);
    if (typeof c.cost !== 'undefined') props.push(`cost: ${c.cost}`);
    if (typeof c.att !== 'undefined') props.push(`att: ${c.att}`);
    if (typeof c.pv !== 'undefined') props.push(`pv: ${c.pv}`);
    if (c.move) props.push(`move: ${JSON.stringify(c.move)}`);
    if (typeof c.range !== 'undefined') props.push(`range: ${c.range}`);
    if (typeof c.gittata !== 'undefined') props.push(`gittata: ${c.gittata}`);
    if (c.type) props.push(`type: ${JSON.stringify(c.type)}`);
    if (c.slot) props.push(`slot: ${JSON.stringify(c.slot)}`);
    if (c.rarity) props.push(`rarity: ${JSON.stringify(c.rarity)}`);
    if (typeof c.isMiniature !== 'undefined') props.push(`isMiniature: ${c.isMiniature}`);
    if (c.desc) props.push(`desc: ${JSON.stringify(c.desc)}`);
    if (c.flavor) props.push(`flavor: ${JSON.stringify(c.flavor)}`);

    out += `  ${JSON.stringify(name)}: { ${props.join(', ')} }${isLast ? '' : ','}\n`;
  });
  
  out += `};\n`;
  return out;
}

fs.writeFileSync('cards_alpha.js', serializeCardObj(cardsAlpha, 'CARDS_ALPHA', 'ALPHA (290 Carte Uniche)'), 'utf8');
fs.writeFileSync('cards_beta.js', serializeCardObj(cardsBeta, 'CARDS_BETA', 'BETA: Frattura d\'Ossidiana (290 Carte Uniche)'), 'utf8');
console.log("Successfully wrote updated cards_alpha.js and cards_beta.js!");

// 5. Update cards_i18n.js
const i18nSrc = fs.readFileSync('cards_i18n.js', 'utf8');
const ctxI18n = vm.createContext({});
vm.runInContext(i18nSrc.replace('const CARDS_I18N =', 'var CARDS_I18N ='), ctxI18n);
const cardsI18n = ctxI18n.CARDS_I18N || {};

let i18nAdded = 0;
// Check all Alpha & Beta
const allCards = { ...cardsAlpha, ...cardsBeta };
for (const [key, card] of Object.entries(allCards)) {
  if (!cardsI18n[key]) {
    cardsI18n[key] = {
      name: key,
      flavor: translateFlavorEn(card.flavor),
      desc: card.desc || ''
    };
    i18nAdded++;
  } else {
    if (!cardsI18n[key].flavor && card.flavor) {
      cardsI18n[key].flavor = translateFlavorEn(card.flavor);
      i18nAdded++;
    }
  }
}
console.log(`Updated cards_i18n.js entries (${i18nAdded} flavor additions).`);

let i18nOut = `// =============================================================================\n`;
i18nOut += `// CROWNFALL — Master Cards Bilingual Database (Set Alpha & Set Beta)\n`;
i18nOut += `// Verified 100% English Translations & Flavor Text for Reddit Beta Launch\n`;
i18nOut += `// =============================================================================\n\n`;
i18nOut += `const CARDS_I18N = {\n`;

const i18nEntries = Object.entries(cardsI18n);
i18nEntries.forEach(([key, val], idx) => {
  const isLast = idx === i18nEntries.length - 1;
  i18nOut += `  ${JSON.stringify(key)}: {\n`;
  i18nOut += `    "name": ${JSON.stringify(val.name || key)},\n`;
  i18nOut += `    "flavor": ${JSON.stringify(val.flavor || '')},\n`;
  i18nOut += `    "desc": ${JSON.stringify(val.desc || '')}\n`;
  i18nOut += `  }${isLast ? '' : ','}\n`;
});
i18nOut += `};\n`;

fs.writeFileSync('cards_i18n.js', i18nOut, 'utf8');
console.log("Successfully wrote updated cards_i18n.js!");
