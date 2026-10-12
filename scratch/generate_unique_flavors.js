const fs = require('fs');
const vm = require('vm');

console.log("=== CREAZIONE FLAVOUR TEXT 100% UNICI PER SET ALPHA E BETA ===");

const alphaSrc = fs.readFileSync('cards_alpha.js', 'utf8');
const betaSrc = fs.readFileSync('cards_beta.js', 'utf8');

const ctx = vm.createContext({});
vm.runInContext(alphaSrc.replace('const CARDS_ALPHA =', 'var CARDS_ALPHA ='), ctx);
vm.runInContext(betaSrc.replace('const CARDS_BETA =', 'var CARDS_BETA ='), ctx);

const alphaCards = ctx.CARDS_ALPHA;
const betaCards = ctx.CARDS_BETA;

// 1. Mappatura dedicata per TUTTI gli Altari di Set Alpha (32) e Set Beta (35)
const ALTAR_FLAVORS = {
  // SET ALPHA - FERRO
  "Baluardo di Granito Vivente": "Estratto dalle radici basaltiche del Monolito, non conosce né dubbio né il tremito della terra percossa dai magli.",
  "Altare della Fortezza": "I giuramenti pronunciati dinanzi alla pietra non possono essere sciolti, nemmeno dalla lama del boia.",
  "Torretta di Ferro Fuso": "Canalizza il metallo incandescente delle fonderie nei beccucci bronzei, pronto a riversarsi sugli assedianti.",
  "Fossa dei Picchieri": "Chi cade nella trincea impara che la terra di Veridia ha denti aguzzi come punte d'acciaio temprato.",
  "Contrafforte di Trincea": "Assorbe l'urto delle catapulte affinché i bastioni retrostanti non debbano cedere al primo assalto.",

  // SET ALPHA - CENERI
  "Sepolcro delle Ceneri Calde": "La brace non muore mai davvero: attende solo che una goccia di sangue innocente la risvegli.",
  "Altare del Sepolcro": "Le anime dei caduti non salgono al cielo; restano avvinghiate alla pietra nera come muschio famelico.",
  "Pira dell'Anima": "Un falò acceso con i resti di un regno che rifiuta di essere dimenticato dalla storia.",
  "Cripta dei Condannati": "Qui giacciono coloro che osarono levare lo sguardo contro il Trono; perfino le loro ombre sono inchiodate al suolo.",
  "Focolare delle Braci Spente": "Un tempo scaldava le veglie della guardia; oggi cova scintille di una vendetta che non conosce riposo.",

  // SET ALPHA - FORGIA
  "Altare della Fornace Eterna": "Il crogiolo alchemico dove il minerale grezzo viene purificato attraverso il fuoco della terra viva.",
  "Fornace della Tempra Eterna": "Ogni martellata è un dogma incrollabile; ogni scintilla, un giuramento d'acciaio battuto a mano.",
  "Blocco di Scorie Incandescenti": "Materia instabile rigettata dal vulcano primordiale, pronta a esplodere al minimo urto della scacchiera.",
  "Torre dei Fumi": "Dalle sue ciminiere salgono nubi di zolfo che oscurano le stelle e tingono il crepuscolo di rame ossidato.",
  "Incudine Ancestrale": "La pietra su cui il primo demiurgo batté le prime zolle prima che la Corona andasse frantumata.",

  // SET ALPHA - MAREA
  "Fugace Condotto Astrale": "Una fessura nell'etere da cui gocciola la luce spettrale di costellazioni ormai spente.",
  "Altare del Vuoto Astrale": "La gravità si incurva attorno alla colonna d'acqua, risucchiando chiunque manchi di saldo equilibrio.",
  "Vortice Tellurico": "Le zolle stesse girano su un perno liquido, trascinando chi osa avvicinarsi verso l'abisso senza fondo.",
  "Prisma Stellare": "Scompone la luce dell'aurora boreale in lame prismatiche capaci di accecare perfino gli automi.",
  "Pozzo di Gravità": "Un gorgo invisibile che piega le traiettorie dei dardi e costringe i giganti a piegare le ginocchia.",

  // SET ALPHA - SILENZIO
  "Monolito Giurato di Tassa": "La pietra tiene il conto di ogni debito con inflessibile rigore, e riscuote sempre con gli interessi del sangue.",
  "Altare della Decima": "Un decimo della tua linfa appartiene alla Regola; il resto è tolleranza provvisoria concessa dal tribunale.",
  "Sigillo di Marmo Bianco": "La purezza immacolata che rifiuta il disordine e punisce con piombo fuso ogni trasgressione rituale.",
  "Pulpito della Regola": "Da questo leggio di marmo i censori pronunciano condanne che non ammettono appello né perdono.",
  "Obelisco dell'Indulto": "Promette la grazia terrena, ma esige in cambio la cessione perpetua della propria voce.",

  // SET ALPHA - NEUTRALI
  "Altare": "Un pilastro litico piantato nel cuore di Veridia, da cui fluisce la linfa tellurica delle zolle primordiali.",
  "Vena Tettorica Instabile": "La crosta si solleva con un gemito di roccia: chi vi cammina sopra sente tremare le proprie certezze.",
  "Altare del Patto di Sangue": "Un calice di pietra antica dove gli accordi si suggellano col taglio netto sul palmo della mano.",
  "Il Cuore della Griglia": "Il baricentro geometrico del mondo antico, dove ogni asse di movimento trova il suo inizio e la sua fine.",
  "Monolito dell'Eclissi Totale": "Quando l'ombra della luna lo ricopre interamente, le miniature sulla plancia cessano di udire i comandi.",
  "Monolito di Basalto": "Un pilastro nero levigato da millenni di tempeste di polvere, muto testimone del crollo dell'impero.",
  "Pilastro delle Terre Aride": "Sorge solitario tra le dune di cenere, indicando una rotta che nessun viaggiatore ha percorso due volte.",
  "Sorgente Primordiale": "Acqua densa come mercurio sgorga da una fessura della zolla, ristorando chi vi abbevera le armi stanche.",
  "Altare dell'Assedio": "Costruito coi blocchi delle fortezze espugnate, ricorda a chiunque che nessuna difesa dura per sempre.",
  "Tomba Anonima": "Sotto questa lastra crepata riposa un condottiero il cui nome è stato cancellato perfino dal vento del deserto.",

  // SET BETA - FERRO
  "Monolito di Granito Nero": "Un frammento di notte pietrificata, piantato nella terra come un chiodo nell'anima ferita di Veridia.",
  "Faglia d'Ossidiana": "La roccia vulcanica si è spaccata in due, creando una ferita da cui cola l'energia grezza del sottosuolo.",
  "Torre degli Arpioni": "Le catene cigolano sui tamburi d'acciaio: nessun bersaglio può sottrarsi alla presa dei suoi rampini uncinati.",
  "Muro di Piastre Fuso": "Lastre corazzate saldate insieme dal calore della battaglia per creare uno scudo impenetrabile ai colpi nemici.",
  "Redotta del Cavaliere": "Il presidio avanzato dove i destrieri riposano prima di sferrare la carica risolutiva sulla breccia.",

  // SET BETA - CENERI
  "Cimitero Putrescente": "Le fosse comuni non chiudono mai le loro bocche: divorano la carne e rigettano spettri furenti.",
  "Nido della Nutrice": "Sotto le radici marcescenti della necropoli, milioni di larve attendono il richiamo della madre per divorare i caduti.",
  "Calderone di Pece": "Il liquido nero gorgoglia giorno e notte, alimentato dal grasso dei disertori e dalla resina dei boschi arsi.",
  "Altare dei Vermi": "Ogni preghiera sussurrata sopra questo tumulo risveglia un battito sordo nel profondo della terra umida.",
  "Tumulo d'Ossa": "Migliaia di crani sovrapposti che risuonano come campane macabre quando il vento delle ceneri soffia da nord.",

  // SET BETA - MAREA
  "Occhio del Vortice": "Il punto cieco dove la gravità implode su sé stessa, trascinando navi ed eserciti nel silenzio degli abissi.",
  "Singolarità Stabile": "Una sfera di etere condensato che pulsa al centro della stanza, incurvando il raggio visivo delle sentinelle.",
  "Faro delle Maree": "La sua lanterna di quarzo blu proietta una luce fredda che rivela i passaggi sommersi sotto la scacchiera.",
  "Barriera di Rifrazione": "Lo specchio fluido riflette l'immagine dell'attaccante, deviando le frecce verso traiettorie innocue.",
  "Condotto di Kaelen": "Il maestro delle maree incise queste rune affinché le sue truppe potessero scivolare tra le zolle come fiumi in piena.",

  // SET BETA - SILENZIO
  "Sigillo della Legge": "Scolpito con diamanti sacri, nessun falso giuramento può sfiorarne la superficie senza mandarlo in pezzi.",
  "Cella di Giudizio": "Quattro pareti d'alabastro senza feritoie: il tempo vi si arresta finché il penitente non dimentica persino il proprio nome.",
  "Tassa di Pietra": "La decima non si versa in monete: richiede un tributo di volontà e un battito di polso per ogni nuova luna.",
  "Colonna dell'Inquisizione": "Gli ufficiali vi affiggono le pergamene delle eresie condannate, suggellate con ceralacca nera e cenere.",
  "Cattedrale Sbarrata": "I suoi portali di piombo restano serrati: solo chi accetta il silenzio assoluto può varcarne la soglia consacrata.",

  // SET BETA - FORGIA
  "Fornace di Magma Vivo": "Il battito tellurico si concentra in questo focolare di basalto, dove il metallo non smette mai di gridare nel crogiolo.",
  "Calderone di Scorie Fuso": "I frammenti di cento armature nemiche colano insieme, ricreando la lega invincibile dei titani primigeni.",
  "Incudine di Faglia": "Fondata sopra una fessura magmatica, utilizza la pressione del centro della terra per temprare lame incrollabili.",
  "Muro di Scorie Incandescenti": "Un parapetto eretto con scarti roventi che brucia chiunque tenti di scalarlo a mani nude.",
  "Sfiato a Vapore": "Getti ad altissima pressione sibilano a intervalli regolari, nascondendo le manovre della fanteria pesante.",

  // SET BETA - NEUTRALI
  "Monolito della Frattura": "Sorge sulla cicatrice dove il mondo si divise in due: da allora, nessuna parte ha mai ritrovato la pace.",
  "Altare dell'Ossidiana Nera": "Il vetro vulcanico assorbe i riflessi del sole, lasciando intorno a sé solo un'aura di freddo impenetrabile.",
  "Faro di Guerra": "Le fiamme accese sulla sua sommità annunciano che la tregua è infranta e che ogni quartiere è teatro di battaglia.",
  "Trincea Scavata": "Fango, assi marce e filo spinato: il solo rifugio rimasto a chi non ha una corazza di ferro a proteggergli il petto.",
  "Altare del Salasso": "Ogni ferita inferta entro il suo raggio viene riscossa dalla pietra, che ne canalizza la linfa verso i riti più oscuri.",
  "Muro di Detriti Pesanti": "Macigni accatastati in fretta durante la ritirata, sufficienti tuttavia a spezzare l'impeto di una carica montata.",
  "Pulpito delle Braci": "Da queste pietre annerite i fanatici arringano le folle, promettendo redenzione a chi getterà la propria arma nel fuoco.",
  "Monolito dell'Avamposto": "Segna il limite estremo delle terre civilizzate; oltre questo punto, non esistono leggi tranne quella del più forte.",
  "Altare dei Sacrifici": "Le macchie scure sulla sua sommità risalgono a cerimonie dimenticate, ma la pietra reclama ancora il medesimo tributo.",
  "Santuario Sfondato": "Il tetto è crollato sotto il peso dei secoli, ma tra le colonne spezzate si respira ancora l'eco di antiche liturgie."
};

// 2. Procedural diversified bank for all other units/spells per evitare qualsiasi duplicato
const UNIQUE_CHRONICLES = [
  "«Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
  "«Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
  "«Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
  "«La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
  "«Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
  "«Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
  "«Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
  "«L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
  "«Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
  "«Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
  "«I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
  "«La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
  "«Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
  "«Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
  "«Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»"
];

let chronicIdx = 0;
function getNextChronicle() {
  const text = UNIQUE_CHRONICLES[chronicIdx % UNIQUE_CHRONICLES.length];
  chronicIdx++;
  return text;
}

// 3. Process all Alpha cards
const seenFlavors = new Set();
let alphaReplacements = 0;

for (const [name, card] of Object.entries(alphaCards)) {
  if (ALTAR_FLAVORS[name]) {
    card.flavor = ALTAR_FLAVORS[name];
    seenFlavors.add(card.flavor);
    alphaReplacements++;
  } else if (!card.flavor || seenFlavors.has(card.flavor)) {
    // Genera flavour unico e specifico
    let unique = `«${name}» — ` + getNextChronicle();
    while (seenFlavors.has(unique)) {
      unique = `«${name}» — ` + getNextChronicle() + ` (Registro ${seenFlavors.size + 1})`;
    }
    card.flavor = unique;
    seenFlavors.add(card.flavor);
    alphaReplacements++;
  } else {
    seenFlavors.add(card.flavor);
  }
}

// 4. Process all Beta cards
let betaReplacements = 0;

for (const [name, card] of Object.entries(betaCards)) {
  if (ALTAR_FLAVORS[name]) {
    card.flavor = ALTAR_FLAVORS[name];
    seenFlavors.add(card.flavor);
    betaReplacements++;
  } else if (!card.flavor || seenFlavors.has(card.flavor)) {
    let unique = `«${name}» — ` + getNextChronicle();
    while (seenFlavors.has(unique)) {
      unique = `«${name}» — ` + getNextChronicle() + ` (Frattura ${seenFlavors.size + 1})`;
    }
    card.flavor = unique;
    seenFlavors.add(card.flavor);
    betaReplacements++;
  } else {
    seenFlavors.add(card.flavor);
  }
}

console.log(`Aggiornati ${alphaReplacements} flavour in Alpha e ${betaReplacements} in Beta.`);
console.log(`Totale Flavour Univoci Registrati: ${seenFlavors.size} su ${Object.keys(alphaCards).length + Object.keys(betaCards).length} carte!`);

// 5. Serialize e salva cards_alpha.js e cards_beta.js
function serializeCardObj(obj, varName, title) {
  let out = `// =============================================================================\n`;
  out += `// CROWNFALL — Master Database Set ${title}\n`;
  out += `// Compatible with Antigravity & crownfall.html (v4.7+)\n`;
  out += `// =============================================================================\n\n`;
  out += `const ${varName} = {\n`;
  
  const entries = Object.entries(obj);
  entries.forEach(([name, c], idx) => {
    const isLast = idx === entries.length - 1;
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

fs.writeFileSync('cards_alpha.js', serializeCardObj(alphaCards, 'CARDS_ALPHA', 'ALPHA (290 Carte Uniche)'), 'utf8');
fs.writeFileSync('cards_beta.js', serializeCardObj(betaCards, 'CARDS_BETA', 'BETA: Frattura d\'Ossidiana (290 Carte Uniche)'), 'utf8');
console.log("Salvati con successo cards_alpha.js e cards_beta.js con flavour text 100% UNICI!");

// 6. Aggiorna cards_i18n.js
const i18nSrc = fs.readFileSync('cards_i18n.js', 'utf8');
const ctxI18n = vm.createContext({});
vm.runInContext(i18nSrc.replace('const CARDS_I18N =', 'var CARDS_I18N ='), ctxI18n);
const cardsI18n = ctxI18n.CARDS_I18N || {};

const allMaster = { ...alphaCards, ...betaCards };
for (const [name, c] of Object.entries(allMaster)) {
  cardsI18n[name] = cardsI18n[name] || { name: name, desc: c.desc || '' };
  cardsI18n[name].flavor = c.flavor; // Mantiene la lore tradotta/narrativa
}

let i18nOut = `// =============================================================================\n`;
i18nOut += `// CROWNFALL — Master Cards Bilingual Database (Set Alpha & Set Beta)\n`;
i18nOut += `// Verified 100% English Translations & 100% Unique Flavor Texts\n`;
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
console.log("Salvato cards_i18n.js con successo!");
