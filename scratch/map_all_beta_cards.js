const fs = require('fs');
const vm = require('vm');

console.log("=== MAPPATURA ARTWORKS SET BETA DIVERSIFICATI PER TUTTE LE 290 CARTE ===");

const betaSrc = fs.readFileSync('cards_beta.js', 'utf8');
const ctx = vm.createContext({});
vm.runInContext(betaSrc.replace('const CARDS_BETA =', 'var CARDS_BETA ='), ctx);
const betaCards = ctx.CARDS_BETA;

const availableImages = fs.readdirSync('assets/cards').filter(f => f.endsWith('.jpg') || f.endsWith('.png'));
const imgSet = new Set(availableImages.map(f => f.replace(/\.\w+$/, '')));

// Slug helper
const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

// Categorie tematiche di immagini disponibili
const THEMATIC_PALETTES = {
  Ferro: {
    commanders: ['garek.jpg'],
    colossi: ['golia_di_ossidiana.jpg', 'mastodonte_d_acciaio.jpg', 'titano_della_porta.jpg', 'gate_titan.jpg'],
    altari: ['altare_della_fortezza.jpg', 'baluardo_di_granito_vivente.jpg', 'fossa_dei_picchieri.jpg', 'torretta_di_ferro_fuso.jpg', 'contrafforte_di_trincea.jpg'],
    cavalieri: ['cavaliere_corazzato.jpg', 'cavalry_knight.jpg', 'campione_del_bastione.jpg'],
    tiratori: ['balestriere_della_guardia.jpg', 'balista_corazzata.jpg', 'ballista_siege.jpg', 'crossbow_sniper.jpg'],
    fanti: ['fante_corazzato.jpg', 'fante_con_scudo_a_torre.jpg', 'fante_corazzato_veterano.jpg', 'guardia_giurata_di_ferro.jpg', 'picchiere_di_presidio.jpg', 'picchiere_della_guardia.jpg', 'guardia_alla_porta.jpg', 'recluta_con_brocchiero.jpg', 'sentinella_del_bastione.jpg', 'iron_footman.jpg'],
    magie: ['carica_d_acciaio.jpg', 'manto_d_ossidiana.jpg', 'formazione_a_testuggine.jpg', 'comando_di_trincea.jpg', 'sfondamento_di_linea.jpg', 'frantumare_la_corazza.jpg', 'muro_d_acciaio.jpg', 'ritorsione_dello_scudo.jpg']
  },
  Ceneri: {
    commanders: ['morbida.jpg'],
    colossi: ['verme_behemoth.jpg', 'abominio_putrescente.jpg', 'colosso_di_cadaveri.jpg', 'necro_abominio.jpg', 'drago_delle_fosse.jpg'],
    altari: ['altare_del_sepolcro.jpg', 'sepolcro_delle_ceneri_calde.jpg', 'pira_dell_anima.jpg', 'cripta_dei_condannati.jpg', 'focolare_delle_braci_spente.jpg'],
    spettri: ['banshee_delle_ceneri.jpg', 'banshee_regina.jpg', 'ombra_delle_fosse.jpg', 'spirito_vagante.jpg', 'spettro_vorace.jpg', 'urlatore_delle_catacombe.jpg'],
    truppe: ['ghoul_dissotterrato.jpg', 'ghoul_crypt.jpg', 'carogna_rianimata.jpg', 'verme_sepolcrale.jpg', 'cane_delle_fosse.jpg', 'cavaliere_del_sudario.jpg', 'masticatore_di_ossa.jpg', 'guerriero_eterno.jpg', 'flagellatore_di_braci.jpg', 'kamikaze_di_braci.jpg', 'guscio_esplosivo.jpg'],
    magie: ['offerta_funebre.jpg', 'offerta_d_ossa.jpg', 'marea_sepolcrale.jpg', 'esplosione_spettrale.jpg', 'salasso_di_massa.jpg', 'patto_della_pira.jpg', 'catene_di_braci.jpg', 'rianimazione_veloce.jpg', 'festino_macabro.jpg', 'scudo_di_brace.jpg', 'cinder_strike.jpg']
  },
  Marea: {
    commanders: ['kaelen.jpg'],
    colossi: ['abyssal_kraken.jpg'],
    altari: ['singolarita_stabile.jpg', 'altare_del_vuoto_astrale.jpg'],
    maghi: ['vortex_weaver.jpg', 'mistico_di_vespera.jpg', 'abyssal_siren.jpg'],
    truppe: ['abyssal_siren.jpg', 'vortex_weaver.jpg'],
    magie: ['singolarita_stabile.jpg', 'vortex_weaver.jpg']
  },
  Silenzio: {
    commanders: ['justiciar_kael.jpg'],
    colossi: ['golden_paladin.jpg'],
    altari: ['altare_della_decima.jpg', 'tithe_monolith.jpg'],
    inquisitori: ['inquisitore_della_decima.jpg', 'silent_inquisitor.jpg'],
    truppe: ['silent_inquisitor.jpg', 'golden_paladin.jpg'],
    magie: ['inquisitore_della_decima.jpg', 'tithe_monolith.jpg']
  },
  Forgia: {
    commanders: ['ignis.jpg'],
    colossi: ['golia_della_fornace.jpg', 'magma_golem.jpg'],
    altari: ['altare_della_fornace_eterna.jpg'],
    automi: ['furnace_automaton.jpg', 'mechanical_hammerer.jpg'],
    truppe: ['furnace_automaton.jpg', 'mechanical_hammerer.jpg', 'magma_golem.jpg'],
    magie: ['golia_della_fornace.jpg', 'furnace_automaton.jpg']
  },
  Neutral: {
    commanders: [],
    colossi: ['gate_titan.jpg'],
    altari: ['ancient_altar.jpg', 'altare.jpg', 'altare_dell_assedio.jpg', 'altare_del_patto_di_sangue.jpg', 'blood_altar.jpg'],
    truppe: ['shadow_assassin.jpg', 'cavalry_knight.jpg', 'iron_footman.jpg', 'crossbow_sniper.jpg'],
    magie: ['shadow_assassin.jpg', 'ancient_altar.jpg']
  }
};

// Dispatcher con selezione variata per ciascuna carta del Set Beta
const betaMappings = {};
const factionCounters = {};

Object.entries(betaCards).forEach(([name, card]) => {
  const s = slug(name);
  // Se esiste già il file esatto per nome slug
  if (imgSet.has(s)) {
    betaMappings[name] = `assets/cards/${s}.jpg`;
    return;
  }

  const f = card.faction || 'Neutral';
  const type = card.type || 'troop';
  const n = name.toLowerCase();
  const desc = (card.desc || '').toLowerCase();
  const pal = THEMATIC_PALETTES[f] || THEMATIC_PALETTES.Neutral;

  factionCounters[f] = (factionCounters[f] || 0) + 1;
  const count = factionCounters[f];

  let chosen = null;

  if (type === 'altar' || n.includes('altar') || n.includes('monolit') || n.includes('torre') || n.includes('muro') || n.includes('faro') || n.includes('trincea') || n.includes('cimitero') || n.includes('nido') || n.includes('calderone') || n.includes('tumulo') || n.includes('cella') || n.includes('faglia') || n.includes('pulpito') || n.includes('santuario')) {
    const list = pal.altari && pal.altari.length ? pal.altari : THEMATIC_PALETTES.Neutral.altari;
    chosen = list[count % list.length];
  } else if (n.includes('golia') || n.includes('colosso') || n.includes('titano') || n.includes('behemoth') || n.includes('abominio') || n.includes('drago') || n.includes('mastodonte') || n.includes('kraken')) {
    const list = pal.colossi && pal.colossi.length ? pal.colossi : THEMATIC_PALETTES.Ferro.colossi;
    chosen = list[count % list.length];
  } else if (n.includes('caval') || n.includes('destriero') || n.includes('knight') || (card.move === 'knight')) {
    const list = pal.cavalieri && pal.cavalieri.length ? pal.cavalieri : THEMATIC_PALETTES.Ferro.cavalieri;
    chosen = list[count % list.length];
  } else if (n.includes('balestr') || n.includes('arcier') || n.includes('balista') || n.includes('tiro') || (card.gittata >= 2)) {
    const list = pal.tiratori && pal.tiratori.length ? pal.tiratori : THEMATIC_PALETTES.Ferro.tiratori;
    chosen = list[count % list.length];
  } else if (f === 'Ceneri' && (n.includes('banshee') || n.includes('spettro') || n.includes('ombra') || n.includes('spirito'))) {
    const list = THEMATIC_PALETTES.Ceneri.spettri;
    chosen = list[count % list.length];
  } else if (f === 'Marea' && (n.includes('vortice') || n.includes('mago') || n.includes('sirena') || n.includes('stregone') || n.includes('astrale'))) {
    const list = THEMATIC_PALETTES.Marea.maghi;
    chosen = list[count % list.length];
  } else if (f === 'Silenzio' && (n.includes('inquisitor') || n.includes('giudice') || n.includes('decima') || n.includes('censore') || n.includes('arbitro'))) {
    const list = THEMATIC_PALETTES.Silenzio.inquisitori;
    chosen = list[count % list.length];
  } else if (f === 'Forgia' && (n.includes('automa') || n.includes('costrutto') || n.includes('golem') || n.includes('martello') || n.includes('bronzo'))) {
    const list = THEMATIC_PALETTES.Forgia.automi;
    chosen = list[count % list.length];
  } else if (type === 'spell' || type === 'reaction') {
    const list = pal.magie && pal.magie.length ? pal.magie : (pal.truppe || THEMATIC_PALETTES.Neutral.magie);
    chosen = list[count % list.length];
  } else {
    const list = pal.truppe || pal.fanti || THEMATIC_PALETTES.Neutral.truppe;
    chosen = list[count % list.length];
  }

  betaMappings[name] = `assets/cards/${chosen}`;
});

console.log(`Mappate ${Object.keys(betaMappings).length} carte di Set Beta.`);

// Genera snippet JS per inserimento in CARD_ART_MAP
let mapSnippet = "\n      // SET BETA COMPREHENSIVE DIVERSIFIED ART MAPPING (290 Carte)\n";
Object.entries(betaMappings).forEach(([name, url]) => {
  mapSnippet += `      ${JSON.stringify(name)}: '${url}',\n`;
  mapSnippet += `      ${JSON.stringify(slug(name))}: '${url}',\n`;
});

// Applica a index.html e crownfall.html
let indexHtml = fs.readFileSync('index.html', 'utf8');
const anchor = "// Set Beta Iconic Mythics & Bosses";

if (!indexHtml.includes(anchor)) {
  console.error("Anchor not found in index.html!");
  process.exit(1);
}

indexHtml = indexHtml.replace(anchor, anchor + mapSnippet);
fs.writeFileSync('index.html', indexHtml, 'utf8');
fs.writeFileSync('crownfall.html', indexHtml, 'utf8');

console.log("CARD_ART_MAP arricchito con successo in index.html e crownfall.html!");
