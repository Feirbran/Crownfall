const fs = require('fs');
const path = require('path');

const rawCards = JSON.parse(fs.readFileSync(path.join(__dirname, 'raw_cards.json'), 'utf8'));
const { translateDescription } = require('./test_desc_translation_module.js');

// We also need translateCardName from build_clean_cards_i18n.js
// Let's import or define it cleanly
const NOUNS = {
  'baluardo': 'Bulwark',
  'altare': 'Altar',
  'torretta': 'Turret',
  'torre': 'Tower',
  'fossa': 'Pit',
  'contrafforte': 'Buttress',
  'fante': 'Footman',
  'recluta': 'Recruit',
  'sentinella': 'Sentinel',
  'picchiere': 'Pikeman',
  'guardia': 'Guard',
  'balestriere': 'Crossbowman',
  'alabardiere': 'Halberdier',
  'muro': 'Wall',
  'genio': 'Engineer',
  'ariete': 'Battering Ram',
  'balista': 'Ballista',
  'manto': 'Mantle',
  'formazione': 'Formation',
  'carica': 'Charge',
  'rinforzo': 'Reinforcement',
  'frantumare': 'Shatter',
  'ritorsione': 'Retaliation',
  'comando': 'Command',
  'bastione': 'Bastion',
  'palizzata': 'Palisade',
  'fortezza': 'Fortress',
  'barricata': 'Barricade',
  'monolito': 'Monolith',
  'faro': 'Beacon',
  'cattedrale': 'Cathedral',
  'cella': 'Cell',
  'prigione': 'Prison',
  'nido': 'Nest',
  'calderone': 'Cauldron',
  'cimitero': 'Graveyard',
  'tomba': 'Tomb',
  'cripta': 'Crypt',
  'tumulo': 'Barrow',
  'fucina': 'Forge',
  'fornace': 'Furnace',
  'fonderia': 'Foundry',
  'incudine': 'Anvil',
  'maglio': 'Maul',
  'martello': 'Hammer',
  'martellatore': 'Hammerer',
  'spada': 'Sword',
  'spadaccino': 'Swordsman',
  'spadone': 'Greatsword',
  'scudo': 'Shield',
  'daga': 'Dagger',
  'lancia': 'Spear',
  'lanciere': 'Spearman',
  'catapulta': 'Catapult',
  'cannone': 'Cannon',
  'cavalleria': 'Cavalry',
  'cavaliere': 'Knight',
  'scudiero': 'Squire',
  'arciere': 'Archer',
  'tiratore': 'Marksman',
  'duellante': 'Duelist',
  'geniere': 'Sapper',
  'medico': 'Medic',
  'alchimista': 'Alchemist',
  'ladro': 'Thief',
  'cacciatore': 'Hunter',
  'fanatico': 'Fanatic',
  'ogre': 'Ogre',
  'behemoth': 'Behemoth',
  'golia': 'Goliath',
  'titano': 'Titan',
  'colosso': 'Colossus',
  'mastodonte': 'Mastodon',
  'golem': 'Golem',
  'costrutto': 'Construct',
  'automa': 'Automaton',
  'ragno': 'Spider',
  'centauro': 'Centaur',
  'saldatore': 'Welder',
  'sciame': 'Swarm',
  'guscio': 'Husk',
  'nutrice': 'Nurse',
  'inquisitore': 'Inquisitor',
  'mangiatore': 'Eater',
  'sacerdotessa': 'Priestess',
  'sacerdote': 'Priest',
  'biacco': 'Viper',
  'guerriero': 'Warrior',
  'infestazione': 'Infestation',
  'scoppio': 'Burst',
  'occhio': 'Eye',
  'barriera': 'Barrier',
  'condotto': 'Conduit',
  'scivolatore': 'Glider',
  'nave': 'Vessel',
  'vorticista': 'Vortexist',
  'tessitore': 'Weaver',
  'corsaro': 'Corsair',
  'deviatore': 'Diverter',
  'nocchiere': 'Helmsman',
  'leviatano': 'Leviathan',
  'sfasamento': 'Phase Shift',
  'prisma': 'Prism',
  'tassa': 'Tithe',
  'chierico': 'Cleric',
  'novizio': 'Novice',
  'arbitro': 'Arbiter',
  'custode': 'Warden',
  'sovraccarico': 'Overload',
  'ignizione': 'Ignition',
  'esploratore': 'Scout',
  'veterano': 'Veteran',
  'bravaccio': 'Ruffian',
  'lottatore': 'Brawler',
  'spezzatore': 'Breaker',
  'sigillo': 'Seal',
  'riflesso': 'Reflection',
  'raffreddamento': 'Cooling',
  'riparazione': 'Repairs',
  'fusione': 'Meltdown',
  'esecutore': 'Executioner',
  'giustiziere': 'Justiciar',
  'giudice': 'Judge',
  'prete': 'Priest',
  'monaco': 'Monk',
  'flagellatore': 'Flagellant',
  'cultista': 'Cultist',
  'adepto': 'Adept',
  'apprendista': 'Apprentice',
  'mago': 'Mage',
  'stregone': 'Warlock',
  'negromante': 'Necromancer',
  'idolo': 'Idol',
  'reliquia': 'Relic',
  'statua': 'Statue',
  'pilastro': 'Pillar',
  'colonna': 'Column',
  'obelisco': 'Obelisk',
  'plinto': 'Plinth',
  'faglia': 'Rift',
  'voragine': 'Chasm',
  'frattura': 'Fracture',
  'crepaccio': 'Crevasse',
  'baratro': 'Abyss',
  'cratere': 'Crater',
  'trincea': 'Trench',
  'rovina': 'Ruin',
  'rovine': 'Ruins',
  'maree': 'Tides',
  'marea': 'Tide',
  'onde': 'Waves',
  'onda': 'Wave',
  'flussi': 'Flows',
  'flusso': 'Flow',
  'vortice': 'Vortex',
  'vortici': 'Vortices',
  'correnti': 'Currents',
  'corrente': 'Current',
  'abisso': 'Abyss',
  'ceneri': 'Ashes',
  'cenere': 'Ash',
  'brace': 'Ember',
  'braci': 'Embers',
  'braciere': 'Brazier',
  'scorie': 'Slag',
  'magma': 'Magma',
  'lava': 'Lava',
  'fuoco': 'Fire',
  'fiamme': 'Flames',
  'fiamma': 'Flame',
  'fumo': 'Smoke',
  'vapore': 'Steam',
  'caldaia': 'Boiler',
  'sangue': 'Blood',
  'carne': 'Flesh',
  'piaga': 'Plague',
  'vermi': 'Vermin',
  'verme': 'Worm',
  'tarme': 'Moths',
  'tarma': 'Moth',
  'cadaveri': 'Corpses',
  'cadavere': 'Corpse',
  'ossa': 'Bones',
  'osso': 'Bone',
  'carogne': 'Carrion',
  'ferro': 'Iron',
  'acciaio': 'Steel',
  'ghisa': 'Cast Iron',
  'bronzo': 'Bronze',
  'rame': 'Copper',
  'ottone': 'Brass',
  'piombo': 'Lead',
  'granito': 'Granite',
  'ossidiana': 'Obsidian',
  'marmo': 'Marble',
  'ardesia': 'Slate',
  'pietra': 'Stone',
  'roccia': 'Rock',
  'detriti': 'Debris',
  'rottami': 'Scraps',
  'rottame': 'Scrap',
  'polvere': 'Dust',
  'fango': 'Mud',
  'palude': 'Swamp',
  'paludi': 'Swamps',
  'pietrisco': 'Rubble',
  'legge': 'Law',
  'dogma': 'Dogma',
  'voto': 'Vow',
  'giustizia': 'Justice',
  'giudizio': 'Judgment',
  'sentenza': 'Sentence',
  'silenzio': 'Silence',
  'castigo': 'Punishment',
  'verità': 'Truth',
  'pece': 'Pitch',
  'catrame': 'Tar',
  'veleno': 'Poison',
  'tossina': 'Toxin',
  'ombra': 'Shadow',
  'ombre': 'Shadows',
  'buio': 'Darkness',
  'notte': 'Night',
  'comete': 'Comets',
  'cometa': 'Comet',
  'falco': 'Falcon',
  'dragone': 'Dragon',
  'drago': 'Dragon',
  'mostri': 'Monsters',
  'mostro': 'Monster',
  'testa': 'Head',
  'teste': 'Heads',
  'taverna': 'Tavern',
  'guerra': 'War',
  'battaglia': 'Battle',
  'assedio': 'Siege',
  'salasso': 'Bloodletting',
  'sacrifici': 'Sacrifices',
  'sacrificio': 'Sacrifice',
  'breccia': 'Breach',
  'singolarità': 'Singularity',
  'distorsione': 'Distortion',
  'rifrazione': 'Refraction',
  'schermaglia': 'Skirmish',
  'ventura': 'Fortune',
  'sepolcro': 'Sepulcher',
  'anima': 'Soul',
  'anime': 'Souls',
  'pira': 'Pyre',
  'focolare': 'Hearth',
  'spirito': 'Spirit',
  'ghoul': 'Ghoul',
  'masticatore': 'Chewer',
  'rogo': 'Pyre',
  'catacombe': 'Catacombs',
  'sudario': 'Shroud',
  'abominio': 'Abomination',
  'banshee': 'Banshee',
  'regina': 'Queen',
  're': 'King',
  'principe': 'Prince',
  'principessa': 'Princess',
  'signore': 'Lord',
  'dama': 'Lady',
  'servo': 'Servant',
  'minatore': 'Miner',
  'scaglie': 'Scales',
  'scaglia': 'Scale',
  'metalli': 'Metals',
  'metallo': 'Metal',
  'danzatore': 'Dancer',
  'medusa': 'Medusa',
  'vuoto': 'Void',
  'cuore': 'Heart',
  'griglia': 'Grid',
  'tagliola': 'Trap',
  'trappola': 'Trap',
  'nebbia': 'Fog',
  'spinta': 'Push',
  'editto': 'Edict',
  'quarantena': 'Quarantine',
  'sonda': 'Probe',
  'eclissi': 'Eclipse',
  'pressione': 'Pressure',
  'brocchiero': 'Buckler',
  'presidio': 'Garrison',
  'porta': 'Gate'
};

const ADJECTIVES = {
  'vivente': 'Living',
  'fuso': 'Molten',
  'fusa': 'Molten',
  'fusi': 'Molten',
  'fuse': 'Molten',
  'corazzato': 'Armored',
  'corazzata': 'Armored',
  'corazzati': 'Armored',
  'corazzate': 'Armored',
  'pesante': 'Heavy',
  'pesanti': 'Heavy',
  'leggero': 'Light',
  'leggera': 'Light',
  'leggeri': 'Light',
  'leggere': 'Light',
  'veterano': 'Veteran',
  'antico': 'Ancient',
  'antica': 'Ancient',
  'antichi': 'Ancient',
  'antiche': 'Ancient',
  'meccanico': 'Mechanical',
  'meccanica': 'Mechanical',
  'semovente': 'Self-Propelled',
  'semoventi': 'Self-Propelled',
  'rinforzato': 'Reinforced',
  'rinforzata': 'Reinforced',
  'rinforzati': 'Reinforced',
  'incandescente': 'Incandescent',
  'incandescenti': 'Incandescent',
  'putrescente': 'Putrescent',
  'putrescenti': 'Putrescent',
  'nero': 'Black',
  'nera': 'Black',
  'nere': 'Black',
  'neri': 'Black',
  'rosso': 'Red',
  'rossa': 'Red',
  'rossi': 'Red',
  'rosse': 'Red',
  'bianco': 'White',
  'bianca': 'White',
  'bianchi': 'White',
  'cieco': 'Blind',
  'cieca': 'Blind',
  'ciechi': 'Blind',
  'cieche': 'Blind',
  'sbarrato': 'Barred',
  'sbarrata': 'Barred',
  'scavato': 'Dug-out',
  'scavata': 'Dug-out',
  'scorticato': 'Flayed',
  'scorticata': 'Flayed',
  'cauto': 'Cautious',
  'rapido': 'Swift',
  'rapida': 'Swift',
  'rapidi': 'Swift',
  'lento': 'Slow',
  'ferale': 'Feral',
  'primordiale': 'Primal',
  'eterno': 'Eternal',
  'eterna': 'Eternal',
  'eterni': 'Eternal',
  'supremo': 'Supreme',
  'suprema': 'Supreme',
  'silente': 'Silent',
  'segreto': 'Secret',
  'segreta': 'Secret',
  'profondo': 'Deep',
  'profonda': 'Deep',
  'profondi': 'Deep',
  'maledetto': 'Cursed',
  'maledetta': 'Cursed',
  'sacro': 'Sacred',
  'sacra': 'Sacred',
  'oscuro': 'Dark',
  'oscura': 'Dark',
  'impassibile': 'Impassive',
  'impenetrabile': 'Impenetrable',
  'infrangibile': 'Unbreakable',
  'inarrestabile': 'Unstoppable',
  'mortale': 'Deadly',
  'letale': 'Lethal',
  'venefico': 'Venomous',
  'spettrale': 'Spectral',
  'ardente': 'Burning',
  'fiammeggiante': 'Flaming',
  'congelato': 'Frozen',
  'glaciale': 'Glacial',
  'vorace': 'Voracious',
  'immondo': 'Foul',
  'abietto': 'Vile',
  'solenne': 'Solemn',
  'severo': 'Severe',
  'rigido': 'Rigid',
  'flessibile': 'Flexible',
  'tondo': 'Round',
  'tonda': 'Round',
  'corto': 'Short',
  'corta': 'Short',
  'lungo': 'Long',
  'lunga': 'Long',
  'chiodato': 'Spiked',
  'chiodata': 'Spiked',
  'esperto': 'Expert',
  'esperta': 'Expert',
  'scelto': 'Chosen',
  'scelta': 'Chosen',
  'esplosivo': 'Explosive',
  'esplosiva': 'Explosive',
  'vagante': 'Wandering',
  'dissotterrato': 'Unearthed',
  'termico': 'Thermal',
  'termica': 'Thermal',
  'tellurico': 'Telluric',
  'astrale': 'Astral',
  'repulsivo': 'Repulsive',
  'repulsiva': 'Repulsive',
  'invisibile': 'Invisible',
  'totale': 'Total',
  'lineare': 'Linear',
  'lineari': 'Linear',
  'spazio-temporale': 'Spacetime',
  'centrale': 'Central',
  'centrali': 'Central'
};

function translateCardName(italianName) {
  let name = italianName.trim();

  // Multi-word phrase replacements
  name = name.replace(/\bdi Garek\b/g, 'of Garek');
  name = name.replace(/\bdi Valeria\b/g, 'of Valeria');
  name = name.replace(/\bdi Malakor\b/g, 'of Malakor');
  name = name.replace(/\bdi Morbida\b/g, 'of Morbida');
  name = name.replace(/\bdi Vespera\b/g, 'of Vespera');
  name = name.replace(/\bdi Kaelen\b/g, 'of Kaelen');
  name = name.replace(/\bdi Aurelius\b/g, 'of Aurelius');
  name = name.replace(/\bdi Kael\b/g, 'of Kael');
  name = name.replace(/\bdi Vulkan\b/g, 'of Vulkan');
  name = name.replace(/\bdi Ignis\b/g, 'of Ignis');

  name = name.replace(/Alabardiere da Trincea/gi, 'Trench Halberdier');
  name = name.replace(/Balista Corazzata/gi, 'Armored Ballista');
  name = name.replace(/Balista da Assedio a Doppia Corsa/gi, 'Dual-Track Siege Ballista');
  name = name.replace(/Ariete Spaccagranito/gi, 'Granite-Breaker Ram');
  name = name.replace(/Manto d'Ossidiana/gi, 'Obsidian Mantle');
  name = name.replace(/Formazione a Testuggine/gi, 'Testudo Formation');
  name = name.replace(/Carica d'Acciaio/gi, 'Steel Charge');
  name = name.replace(/Rinforzo dei Plinti/gi, 'Plinth Reinforcement');
  name = name.replace(/Frantumare la Corazza/gi, 'Armor Shatter');
  name = name.replace(/Ritorsione dello Scudo/gi, 'Shield Retaliation');
  name = name.replace(/Muro d'Acciaio/gi, 'Steel Wall');
  name = name.replace(/Sfondamento di Linea/gi, 'Line Breach');
  name = name.replace(/Scudo d'Ossidiana/gi, 'Obsidian Shield');
  name = name.replace(/Interdizione di Bastione/gi, 'Bastion Interdiction');
  name = name.replace(/Fante con Scudo a Torre/gi, 'Tower Shield Footman');
  name = name.replace(/Recluta con Brocchiero/gi, 'Buckler Recruit');
  name = name.replace(/Recluta con Picca Corta/gi, 'Short Pike Recruit');
  name = name.replace(/Scudiero della Barricata/gi, 'Barricade Squire');
  name = name.replace(/Scudiero delle Cripte/gi, 'Crypt Squire');
  name = name.replace(/Ladro della Voragine/gi, 'Chasm Thief');
  name = name.replace(/Custode della Voragine/gi, 'Chasm Warden');
  name = name.replace(/Cacciatore di Teste/gi, 'Headhunter');
  name = name.replace(/Cacciatore di Mostri/gi, 'Monster Hunter');
  name = name.replace(/Cacciatore delle Fosse/gi, 'Pit Hunter');
  name = name.replace(/Esploratore delle Rovine/gi, 'Ruins Scout');
  name = name.replace(/Fanatico delle Rovine/gi, 'Ruins Fanatic');
  name = name.replace(/Colosso delle Rovine/gi, 'Colossus of the Ruins');
  name = name.replace(/Veterano delle Paludi/gi, 'Swamp Veteran');
  name = name.replace(/Veterano delle Tombe/gi, 'Tomb Veteran');
  name = name.replace(/Bravaccio da Taverna/gi, 'Tavern Ruffian');
  name = name.replace(/Guerriero con Scudo Tondo/gi, 'Round Shield Warrior');
  name = name.replace(/Guerriero con Mazza Chiodata/gi, 'Spiked Mace Warrior');
  name = name.replace(/Guerriero con Spadone/gi, 'Greatsword Warrior');
  name = name.replace(/Spadaccino con Scudo/gi, 'Shielded Swordsman');
  name = name.replace(/Balestriere Cieco da Fossa/gi, 'Blind Pit Crossbowman');
  name = name.replace(/Lottatore da Trincea/gi, 'Trench Brawler');
  name = name.replace(/Lanciere da Trincea/gi, 'Trench Spearman');
  name = name.replace(/Alchimista da Trincea/gi, 'Trench Alchemist');
  name = name.replace(/Mastodonte delle Trincee/gi, 'Trench Mastodon');
  name = name.replace(/Geniere da Demolizione/gi, 'Demolition Sapper');
  name = name.replace(/Medico da Campo Esperto/gi, 'Expert Field Medic');
  name = name.replace(/Cavaliere del Falco/gi, 'Falcon Knight');
  name = name.replace(/Cavaliere del Dragone/gi, 'Dragon Knight');
  name = name.replace(/Cavaliere del Dogma/gi, 'Dogma Knight');
  name = name.replace(/Cavaliere del Giudizio/gi, 'Judgment Knight');
  name = name.replace(/Duellante con Daga/gi, 'Dagger Duelist');
  name = name.replace(/Tiratore Scelto da Breccia/gi, 'Breach Marksman');
  name = name.replace(/Behemoth di Roccia/gi, 'Rock Behemoth');
  name = name.replace(/Catapulta da Faglia/gi, 'Rift Catapult');
  name = name.replace(/Ogre delle Caverne/gi, 'Cave Ogre');
  name = name.replace(/Centauro di Ghisa/gi, 'Cast Iron Centaur');
  name = name.replace(/Golia di Ghisa/gi, 'Cast Iron Goliath');
  name = name.replace(/Costrutto Corazzato di Ghisa/gi, 'Cast Iron Armored Construct');
  name = name.replace(/Fornace Vivente di Ignis/gi, 'Ignis\'s Living Furnace');
  name = name.replace(/Titano delle Fornaci/gi, 'Titan of the Furnaces');
  name = name.replace(/Titano delle Onde Nere/gi, 'Titan of the Black Waves');
  name = name.replace(/Sovraccarico di Vapore/gi, 'Steam Overload');
  name = name.replace(/Scoppio di Caldaia/gi, 'Boiler Burst');
  name = name.replace(/Scoppio di Braciere/gi, 'Brazier Burst');
  name = name.replace(/Infestazione di Vermi/gi, 'Vermin Infestation');
  name = name.replace(/Altare dei Vermi/gi, 'Altar of Vermin');
  name = name.replace(/Altare dei Sacrifici/gi, 'Altar of Sacrifices');
  name = name.replace(/Altare del Salasso/gi, 'Altar of Bloodletting');
  name = name.replace(/Monolito della Frattura/gi, 'Fracture Monolith');
  name = name.replace(/Sentinella della Frattura/gi, 'Fracture Sentinel');
  name = name.replace(/Muro di Cadaveri/gi, 'Corpse Wall');
  name = name.replace(/Muro di Detriti Pesanti/gi, 'Heavy Debris Wall');
  name = name.replace(/Muro di Scorie Incandescenti/gi, 'Incandescent Slag Wall');
  name = name.replace(/Calderone di Pece/gi, 'Pitch Cauldron');
  name = name.replace(/Calderone di Scorie Fuso/gi, 'Molten Slag Cauldron');
  name = name.replace(/Nido della Nutrice/gi, 'Nursery Nest');
  name = name.replace(/Sciame di Tarme/gi, 'Moth Swarm');
  name = name.replace(/Inquisitore delle Ceneri/gi, 'Ashen Inquisitor');
  name = name.replace(/Colosso di Ceneri/gi, 'Ashen Colossus');
  name = name.replace(/Mangiatore di Carogne/gi, 'Carrion Eater');
  name = name.replace(/Sacerdotessa della Piaga/gi, 'Plague Priestess');
  name = name.replace(/Biacco delle Fosse/gi, 'Pit Viper');
  name = name.replace(/Faro delle Maree/gi, 'Tidal Beacon');
  name = name.replace(/Faro di Guerra/gi, 'War Beacon');
  name = name.replace(/Barriera di Rifrazione/gi, 'Refraction Barrier');
  name = name.replace(/Occhio del Vortice/gi, 'Eye of the Vortex');
  name = name.replace(/Nocchiere del Vortice/gi, 'Vortex Helmsman');
  name = name.replace(/Sentinella del Vortice/gi, 'Vortex Sentinel');
  name = name.replace(/Leviatano del Vortice/gi, 'Vortex Leviathan');
  name = name.replace(/Scivolatore dei Vortici/gi, 'Vortex Glider');
  name = name.replace(/Nave da Schermaglia/gi, 'Skirmish Vessel');
  name = name.replace(/Tessitore di Singolarità/gi, 'Singularity Weaver');
  name = name.replace(/Golia di Singolarità/gi, 'Singularity Goliath');
  name = name.replace(/Cavalleria di Comete/gi, 'Comet Cavalry');
  name = name.replace(/Corsaro dei Flussi/gi, 'Flow Corsair');
  name = name.replace(/Deviatore di Flussi/gi, 'Flow Diverter');
  name = name.replace(/Prisma di Distorsione/gi, 'Distortion Prism');
  name = name.replace(/Cella di Giudizio/gi, 'Judgment Cell');
  name = name.replace(/Tassa di Pietra/gi, 'Stone Tithe');
  name = name.replace(/Chierico di Giustizia/gi, 'Cleric of Justice');
  name = name.replace(/Novizio del Voto/gi, 'Novice of the Vow');
  name = name.replace(/Arbitro di Legge/gi, 'Arbiter of Law');
  name = name.replace(/Custode della Sentenza/gi, 'Sentence Keeper');
  name = name.replace(/Manto di Marmo/gi, 'Marble Mantle');
  name = name.replace(/Ragno da Fucina/gi, 'Forge Spider');
  name = name.replace(/Guardiano della Fucina/gi, 'Forge Guardian');
  name = name.replace(/Saldatore da Battaglia/gi, 'Battle Welder');
  name = name.replace(/Il Cuore della Griglia/gi, 'Heart of the Grid');
  name = name.replace(/Tagliola da Campo/gi, 'Field Trap');
  name = name.replace(/Nebbia di Guerra/gi, 'Fog of War');
  name = name.replace(/Spinta nel Vuoto/gi, 'Void Push');
  name = name.replace(/Editto di Quarantena/gi, 'Quarantine Edict');
  name = name.replace(/Frattura Spazio-Temporale/gi, 'Spacetime Fracture');
  name = name.replace(/Sonda di Singolarità/gi, 'Singularity Probe');
  name = name.replace(/Sentinella dell'Eclissi/gi, 'Eclipse Sentinel');
  name = name.replace(/Pressione di Marea/gi, 'Tidal Pressure');
  name = name.replace(/Altare del Vuoto Astrale/gi, 'Astral Void Altar');
  name = name.replace(/Colonna dell'Inquisizione/gi, 'Inquisition Column');

  const tokens = name.split(/\s+/);
  const translatedTokens = tokens.map((t) => {
    const clean = t.toLowerCase().replace(/[^a-zàèéìòù'-]/g, '');
    if (NOUNS[clean]) return NOUNS[clean];
    if (ADJECTIVES[clean]) return ADJECTIVES[clean];
    if (clean === 'di' || clean === 'del' || clean === 'della' || clean === 'dei' || clean === 'degli' || clean === 'delle') return 'of the';
    if (clean === 'da' || clean === 'dal') return 'from the';
    if (clean === 'con') return 'with';
    if (clean === 'e') return 'and';
    if (clean === 'il' || clean === 'la' || clean === 'le' || clean === 'i' || clean === 'gli') return '';
    return t;
  });

  let res = translatedTokens.filter(t => t.length > 0).join(' ');
  res = res.replace(/of the of the/gi, 'of the');
  res = res.replace(/of the of /gi, 'of ');
  return res;
}

// Generate the master dictionary
const dict = {};
rawCards.forEach(c => {
  const enName = translateCardName(c.italianName);
  const enDesc = translateDescription(c.desc);
  dict[c.italianName] = {
    name: enName,
    desc: enDesc
  };
});

// Build the content of cards_i18n.js
const header = `// =============================================================================
// CROWNFALL — Master Cards Localization (Set Alpha & Set Beta: 560 Cards)
// Compatible with Engine v4.7+ (Presentation Layer)
// =============================================================================

const CARDS_I18N = ${JSON.stringify(dict, null, 2)};

if (typeof window !== 'undefined') {
  window.CARDS_I18N = CARDS_I18N;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CARDS_I18N };
}
`;

fs.writeFileSync(path.join(__dirname, '../cards_i18n.js'), header, 'utf8');
console.log('Saved cards_i18n.js successfully! Total cards:', Object.keys(dict).length);
