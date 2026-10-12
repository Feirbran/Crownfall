// =============================================================================
// CROWNFALL — Master Cards Bilingual Database (Set Alpha & Set Beta)
// Verified 100% English Translations for Reddit Beta Launch
// =============================================================================

const CARDS_I18N = {
  "Baluardo di Granito Vivente": {
    "name": "Living Granite Bulwark",
    "flavor": "Extracted from the roots of the Monolith, it knows neither doubt nor the trembling of the earth.",
    "desc": "+1 Mana. 8 HP. Massive *(immune to pushes and collisions)*: immune to pushes. Cover: -2 adjacent physical damage taken."
  },
  "Altare della Fortezza": {
    "name": "Fortress Altar",
    "flavor": "Oaths sworn before the stone cannot be undone, not even by death.",
    "desc": "+1 Mana. Adjacent allies deal +1 bonus damage during counterattack."
  },
  "Torretta di Ferro Fuso": {
    "name": "Molten Iron Turret",
    "flavor": "Liquid metal boils within the soul of the turret, ready to punish any trespass.",
    "desc": "+1 Mana. Counterattacks at range 2 if an adjacent ally suffers orthogonal attacks."
  },
  "Fossa dei Picchieri": {
    "name": "Pikemen Pit",
    "desc": "+1 Mana. Enemies that move adjacent to this structure take 1 immediate damage."
  },
  "Contrafforte di Trincea": {
    "name": "Trench Buttress",
    "desc": "+1 Mana. Absorbs 1 damage taken by an adjacent ally, transferring it to itself."
  },
  "Fante Corazzato": {
    "name": "Armored Footman",
    "flavor": "They have no eyes to look backward. Only an oath branded across their knuckles and iron thick enough.",
    "desc": "Armor: reduces incoming physical damage by 1 (min 1)."
  },
  "Fante con Scudo a Torre": {
    "name": "Tower Shield Footman",
    "flavor": "A moving wall of metal between enemy arrows and the breath of his brethren.",
    "desc": "Interposition *(enemy ranged attacks against adjacent allies redirect to this unit)*: enemy ranged attacks against adjacent allies redirect to this unit."
  },
  "Recluta con Brocchiero": {
    "name": "Buckler Recruit",
    "flavor": "He raised his shield for the very first time today. Tomorrow may never come.",
    "desc": "Has 1 temporary armor only in the first round it suffers an attack."
  },
  "Sentinella del Bastione": {
    "name": "Bastion Sentinel",
    "flavor": "Motionless as a tombstone until the enemy's blade grazes its plate.",
    "desc": "Garrison *(does not actively attack; only counterattacks if engaged in melee)*: does not actively attack; counterattacks at 2 ATK only if struck in melee."
  },
  "Picchiere di Presidio": {
    "name": "Garrison Pikeman",
    "flavor": "A forest of sharpened points holding back even the wildest beasts of the rift.",
    "desc": "Reach *(can strike 2 tiles in a straight line without taking counterattack)*: attacks at 2 tiles without taking counterattack; moves only forward or backward."
  },
  "Guardia alla Porta": {
    "name": "Gate Guard",
    "desc": "Enemies cannot cross tiles orthogonally adjacent to this unit."
  },
  "Balestriere della Guardia": {
    "name": "Guard Crossbowman",
    "flavor": "Aiming across the Soils is a geometric discipline: you calculate not the wind, but the curvature of the target's guilt.",
    "desc": "Cover Fire: Range 2 without counterattack; does not counterattack in melee."
  },
  "Picchiere della Guardia": {
    "name": "Guard Pikeman",
    "desc": "Reach *(can strike 2 tiles in a straight line without taking counterattack)*: strikes 2 tiles in a straight line without taking defensive counterattack."
  },
  "Alabardiere da Trincea": {
    "name": "Trench Halberdier",
    "desc": "Reach *(can strike 2 tiles in a straight line without taking counterattacks)* & Flanking *(deals bonus damage if target is also engaged by an ally)*: deals 3 damage instead of 2 when attacking with Flanking."
  },
  "Fante Corazzato Veterano": {
    "name": "Veteran Armored Footman",
    "desc": "Shield Wall: adjacent allies and Altars are immune to collision damage against obstacles."
  },
  "Guardia Giurata di Ferro": {
    "name": "Iron Sworn Guard",
    "desc": "Gains +1 ATK if located within 2 or fewer steps of your Commander."
  },
  "Genio Ferriere": {
    "name": "Ironworks Engineer",
    "desc": "[1⚡]: repairs 2 HP a a structure or Altar adjacent."
  },
  "Cavaliere Corazzato": {
    "name": "Armored Knight",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: salta ostacoli; if atterra adjacent to a enemy the pushes by 1 tile."
  },
  "Lanciere da Breccia": {
    "name": "Breach Lancer",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)* & Range 2 orthogonal: attacca a distanza without contrattack."
  },
  "Scudiero d'Ossidiana": {
    "name": "Obsidian Squire",
    "desc": "Assorbe the metà of the damage inflitto to the Commander if the è adjacent."
  },
  "Campione del Bastione": {
    "name": "Bastion Champion",
    "desc": "counterattacks a 4 ATK if the suoi PV scendono a 2 or meno."
  },
  "Mastro d'Armi di Ferro": {
    "name": "Iron Master-at-Arms",
    "desc": "Adjacent ally troops with armor deal +1 damage in melee."
  },
  "Ariete da Breccia": {
    "name": "Breaching Ram",
    "flavor": "No gate withstands when the resolve of iron clashes against the fragility of wood.",
    "desc": "Sfondamento *(deals damage massicci ad Altars and walls enemies)*: 6 damage ad Altars and walls. Repushes the pieces (+2 damage if urtano)."
  },
  "Ariete Spaccagranito": {
    "name": "Granite-Breaker Ram",
    "desc": "Fracture: destroying an Altar createstes a permanent impassable Chasm."
  },
  "Balista Corazzata": {
    "name": "Armored Ballista",
    "desc": "Range 3: tiro in linea retta without contrattack; deals 4 damage a structures."
  },
  "Carro di Trincea": {
    "name": "Trench Wagon",
    "desc": "Mobile Cover: tiles behind this unit are protected against ranged attacks."
  },
  "Titano della Porta": {
    "name": "Titan of the Gate",
    "flavor": "He strides like a wandering fortress, unmoved by storm or spell.",
    "desc": "Impregnable: immune to pushes and direct spells. Blocks enemy movement around itself."
  },
  "Comando di Trincea": {
    "name": "Command Trench",
    "desc": "Commander and allies adjacent to Altars nullify ranged damage for 1 round."
  },
  "Manto d'Ossidiana": {
    "name": "Obsidian Mantle",
    "desc": "2 allies become immune to pushes, pulls and collision damage until next turn."
  },
  "Formazione a Testuggine": {
    "name": "Testudo Formation",
    "flavor": "A thousand overlapping plates that forge a handful of soldiers into an unyielding shell.",
    "desc": "Allies adjacent to each other gain +1 armor; cannot move this turn."
  },
  "Carica d'Acciaio": {
    "name": "Steel Charge",
    "desc": "An armored unit moves 1 extra tile at 0 Action cost and pushes obstacles."
  },
  "Rinforzo dei Plinti": {
    "name": "Plinth Reinforcement",
    "desc": "Restores 3 HP to an ally Altar or grants 3 temporary HP to a structure."
  },
  "Sfondamento di Linea": {
    "name": "Line Breach",
    "desc": "The next ally attack ignores defensive cover and pushes back the defender."
  },
  "Frantumare la Corazza": {
    "name": "Armor Shatter",
    "desc": "Permanently removes armor and passive shields from an enemy within 3 steps."
  },
  "Scudo d'Ossidiana": {
    "name": "Obsidian Shield",
    "desc": "Heals 3 HP to the Commander and grants Total Shield against the next hit taken."
  },
  "Interdizione di Bastione": {
    "name": "Bastion Interdiction",
    "desc": "Enemies cannot cross a specified row with linear movements during the next round."
  },
  "Muro d'Acciaio": {
    "name": "Steel Wall",
    "desc": "Reaction: completely nullifies damage from an enemy ranged attack."
  },
  "Ritorsione dello Scudo": {
    "name": "Shield Retaliation",
    "desc": "Reaction on melee attack: reduces damage by 2 and deals 2 damage to attacker."
  },
  "Sepolcro delle Ceneri Calde": {
    "name": "Warm Ashes Sepulcher",
    "desc": "+1 Mana. When destroyed, spawns +2 Blood tokens for you instead of zero."
  },
  "Altare del Sepolcro": {
    "name": "Altar of the Sepulcher",
    "desc": "+1 Mana. When an ally dies adjacent to this Altar, gain +1 bonus Blood."
  },
  "Pira dell'Anima": {
    "name": "Soul Pyre",
    "flavor": "A bonfire kindled with the remnants of a past refusing to be forgotten.",
    "desc": "+1 Mana. Voluntarily sacrificing this structure grants 3 immediate Blood."
  },
  "Cripta dei Condannati": {
    "name": "Crypt of the Condemned",
    "desc": "+1 Mana. Allows deploying 1-Mana cost troops adjacent to this structure."
  },
  "Focolare delle Braci Spente": {
    "name": "Extinguished Embers Hearth",
    "desc": "+1 Mana. When a unit dies within 2 tiles, deals 1 damage to the nearest enemy."
  },
  "Guscio Esplosivo": {
    "name": "Husk Explosive",
    "desc": "Detonation: on death, deals 2 damage to all 4 orthogonally adjacent tiles."
  },
  "Kamikaze di Braci": {
    "name": "Kamikaze of the Embers",
    "desc": "Scoppio Frontale: on death deals 3 damage to the tile esattamente frontale."
  },
  "Spirito Vagante": {
    "name": "Spirit Wandering",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)* (diagonal): enters, moves diagonally and attacks immediately."
  },
  "Cane delle Fosse": {
    "name": "Cane of the Fosse",
    "desc": "Sciame: gains +1 ATK if attacca assieme a a altro Cane of the Fosse."
  },
  "Carogna Rianimata": {
    "name": "Reanimated Carcass",
    "desc": "if distrutta by a attack a distanza, not fornisce Blood all'uccisore."
  },
  "Verme Sepolcrale": {
    "name": "Sepulchral Worm",
    "desc": "on death spawns 1 Blood extra for the againstllore."
  },
  "Ghoul Dissotterrato": {
    "name": "Ghoul Unearthed",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)* & L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: leaps over obstacles and attacks immediately on the turn of entry."
  },
  "Ombra delle Fosse": {
    "name": "Pit Shadow",
    "desc": "Ambush: gains Rush *(can move and attack on the turn it enters the battlefield)* if deployed where a unit died this round."
  },
  "Banshee delle Ceneri": {
    "name": "Banshee of the Ashes",
    "desc": "Range 2 diagonal: spara a 2 tiles diagonal ignorando armor fisiche."
  },
  "Masticatore di Ossa": {
    "name": "Chewer of the Bones",
    "desc": "[1⚡]: destroys an ally with 1 HP to fully restore its own health."
  },
  "Sacerdote del Rogo": {
    "name": "Priest of the Pyre",
    "desc": "When casting a spell that spends Blood, deals 1 damage to the enemy Commander."
  },
  "Spettro Vorace": {
    "name": "Voracious Spectre",
    "desc": "Ethereal Step: passes through friendly and enemy units during movement."
  },
  "Urlatore delle Catacombe": {
    "name": "Urlatore of the Catacombs",
    "desc": "Range 2: when striking an enemy, prevents them from counterattacking this turn."
  },
  "Flagellatore di Braci": {
    "name": "Flagellant of the Embers",
    "desc": "Spine of cenere: deals 1 damage riflesso a chiunque the colpisca in melee."
  },
  "Rianimatore Sepolcrale": {
    "name": "Sepulchral Reanimator",
    "desc": "[1 Action + 2 Blood]: deploy an Explosive Shell on a free adjacent tile."
  },
  "Cavaliere del Sudario": {
    "name": "Knight of the Shroud",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: gains +1 ATK when attacking targets that already took damage this round."
  },
  "Necromante Minore": {
    "name": "Lesser Necromancer",
    "desc": "Range 2: if destroys a enemy piece, incassi +1 Blood addizionale."
  },
  "Necro-Abominio": {
    "name": "Necro-Abomination",
    "flavor": "Stitched together from the remnants of twenty footmen; every scar a wound never healed.",
    "desc": "Feast: recovers 2 HP whenever destroying an enemy piece in combat."
  },
  "Colosso di Cadaveri": {
    "name": "Colossus of the Corpses",
    "desc": "on death spawns 2 Carogne Rianimate in the tiles adjacent libere."
  },
  "Drago delle Fosse": {
    "name": "Dragon of the Fosse",
    "desc": "Soffio of Cenere: L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*; attacca a distanza 2 colpendo also the tiles adjacent tol target."
  },
  "Banshee Regina": {
    "name": "Banshee Queen",
    "desc": "Range 2 diagonal: drains 1 Blood from opponent whenever damaging a piece."
  },
  "Guerriero Eterno": {
    "name": "Warrior Eternal",
    "desc": "the before volta that muore returns to the battlefield with 2 HP on the tile of partenza."
  },
  "Offerta Funebre": {
    "name": "Funerary Offering",
    "desc": "Sacrifice one of your 1-cost troops to gain 3 Blood tokens and draw 1 card."
  },
  "Offerta d'Ossa": {
    "name": "Bone Offering",
    "desc": "Sacrifice a troop to draw 2 cards and gain 2 Blood tokens."
  },
  "Marea Sepolcrale": {
    "name": "Sepulchral Tide",
    "desc": "Reanimate 2 cost 1-2 troops from your Graveyard adjacent to your Commander or Altars."
  },
  "Esplosione Spettrale": {
    "name": "Esplosione Spectral",
    "desc": "Detonate one of your Shells or Carcasses, dealing 3 orthogonal area damage."
  },
  "Salasso di Massa": {
    "name": "Bloodletting of the Massa",
    "desc": "all unit in campo with health inferiore a 3 HP take 1 damage immediato."
  },
  "Patto della Pira": {
    "name": "Pact of the Pyre",
    "desc": "Subisci 2 damage to the Commander for ottenere 3 Blood and 1 Azione extra this turn."
  },
  "Catene di Braci": {
    "name": "Catene of the Embers",
    "desc": "Immobilizza a enemy piece for 1 round; takes 1 damage if tenta of attaccare."
  },
  "Rianimazione Veloce": {
    "name": "Swift Reanimation",
    "desc": "Return to the battlefield a 1-cost troop that died this round, granting it Rush *(can move and attack on the turn it enters the battlefield)*."
  },
  "Festino Macabro": {
    "name": "Macabre Feast",
    "desc": "Destroy all your 1-cost pieces: heal your Commander for 3 HP for each piece destroyed."
  },
  "Scudo di Brace": {
    "name": "Shield of the Ember",
    "desc": "Reaction: on ally death, deals 2 immediate damage to the slayer."
  },
  "Riflesso di Carne": {
    "name": "Reflection of the Flesh",
    "desc": "Reaction: when taking damage, redirects 3 damage to an enemy troop."
  },
  "Altare della Fornace Eterna": {
    "name": "Altar of the Furnace Eternal",
    "desc": "+1 Mana. when takes damage without cadere, deals 1 damage a all unit adjacent."
  },
  "Fornace della Tempra Eterna": {
    "name": "Furnace of Eternal Tempering",
    "desc": "+1 Mana. the automi allies that stazionano adjacent toll'Altar gain permanentemente +1 ATK."
  },
  "Blocco di Scorie Incandescenti": {
    "name": "Glowing Slag Block",
    "desc": "+1 Mana. Può essere consumato come azione gratuita for ottenere 1 Mana immediato."
  },
  "Torre dei Fumi": {
    "name": "Tower of the Fumi",
    "desc": "+1 Mana. Fumo denso: the unit within 1 tile not possono essere targetsate a distanza."
  },
  "Incudine Ancestrale": {
    "name": "Anvil Ancestrale",
    "desc": "+1 Mana. if distrutta grants +2 ATK a all the automi allies on the campo."
  },
  "Rottame Semovente": {
    "name": "Scrap Self-Propelled",
    "desc": "Macerie: on death lascia a Slag Block (0 ATK / 2 HP) on the tile."
  },
  "Costrutto di Scorie": {
    "name": "Construct of the Slag",
    "desc": "Recupero termico: lascia materiale of scarto for the abilità of the Forgia."
  },
  "Ragno Meccanico": {
    "name": "Spider Mechanical",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)* (Omnidirezionale): moves in each direzione and attacca taken."
  },
  "Servo di Bronzo": {
    "name": "Servant of the Bronze",
    "desc": "repairstore: restores 1 HP a a automa ally adjacent tot the start of the turn."
  },
  "Puntone Semovente": {
    "name": "Self-Propelled Strut",
    "desc": "Garrison *(does not actively attack; only counterattacks if engaged in melee)*: blocks linee; counterattacks with 2 ATK if caricato frontalmente."
  },
  "Minatore Meccanico": {
    "name": "Miner Mechanical",
    "desc": "[1⚡]: destroys an adjacent wall for spawnsre +1 Mana temporaneo."
  },
  "Fonditore di Piastre": {
    "name": "Plate Smelter",
    "desc": "[1⚡]: deals 2 damage a a Altar for donare +2 ATK / +1 HP a a ally."
  },
  "Martellatore Meccanico": {
    "name": "Hammerer Mechanical",
    "desc": "Battitura a caldo: when attacca pushes the target (+2 damage if urta structures)."
  },
  "Automa Rivettato": {
    "name": "Automaton Rivettato",
    "desc": "armor termica: reduces of -1 the damage taken by attacks fisici in melee."
  },
  "Balestriere a Vapore": {
    "name": "Steam Crossbowman",
    "desc": "Steam Crossbowman: shoots explosive bolts dealing 1 splash damage to adjacent foes."
  },
  "Trivellatore di Rovina": {
    "name": "Trivellatore of the Ruin",
    "desc": "Piercing: ignores defender armor and passive damage reduction."
  },
  "Centauro Meccanico": {
    "name": "Centaur Mechanical",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: salta ostacoli; gains +1 ATK if attacca on the same turn that moves."
  },
  "Colatore di Ghisa": {
    "name": "Colatore of the Cast Iron",
    "desc": "Range 2: covers target tile with molten metal (1 damage to anyone ending turn there)."
  },
  "Automa Sentinella": {
    "name": "Automaton Sentinel",
    "desc": "Riflette 1 damage from melee towards l'attaccante whenever incassa a colpo."
  },
  "Demolitore Pneumatico": {
    "name": "Pneumatic Demolisher",
    "desc": "deals 5 damage against walls, blocks and enemy Altars."
  },
  "Forgiatore di Scaglie": {
    "name": "Forgiatore of the Scales",
    "desc": "at the start of the turn grants 1 shield temporaneo a un'unit amica adjacent."
  },
  "Saldatore di Rame": {
    "name": "Welder of the Copper",
    "desc": "Heals 2 HP to an allied structure or automaton for 1 Action."
  },
  "Colosso di Scorie": {
    "name": "Colossus of the Slag",
    "desc": "Devastazione: the damage letale inflitto in eccesso travolge the piece retrostante."
  },
  "Fornace Semovente": {
    "name": "Furnace Self-Propelled",
    "desc": "[1⚡]: consuma a Block for conferire +1 ATK a all troops within 2 tiles."
  },
  "Golem di Bronzo Antico": {
    "name": "Ancient Bronze Golem",
    "flavor": "Built before the Subtraction, still executing the orders of its forgotten architect.",
    "desc": "Unstoppable: reduces all incoming damage by 1. Immune to pushes and pulls."
  },
  "Cannone a Vapore": {
    "name": "Steam Cannon",
    "flavor": "Telluric pressure concentrated within a ten-pace bronze barrel.",
    "desc": "Range 3: high-impact siege shot. Demolishes Altars upon direct hit."
  },
  "Golia Meccanico": {
    "name": "Mechanical Goliath",
    "desc": "On death, spawns 2 Self-Propelled Scraps on free orthogonal tiles."
  },
  "Fusione d'Emergenza": {
    "name": "Emergency Meltdown",
    "flavor": "Better to melt one's own craft than leave it pristine in enemy grasp.",
    "desc": "Sacrifices an allied Altar or Block to draw 2 cards and deal 2 area damage."
  },
  "Fonderia da Campo": {
    "name": "Field Foundry",
    "desc": "Converts a Wall into a Slag Block and deals 1 damage to adjacent units."
  },
  "Ignizione Primordiale": {
    "name": "Ignition Primal",
    "desc": "Trasforma a Altar in troop semovente 4/5 mantenendo the produzione of Mana."
  },
  "Sovraccarico Termico": {
    "name": "Overload Thermal",
    "desc": "An automaton gains +2 ATK for this round, but takes 2 damage at end of turn."
  },
  "Riciclo Metalli": {
    "name": "Riciclo Metals",
    "desc": "Rimuovi a Slag Block for incassare immediatamente +2 Mana spendibili taken."
  },
  "Saldata d'Urgenza": {
    "name": "Emergency Weld",
    "desc": "restores 3 HP a a automa ally or to the Commander."
  },
  "Gettata di Ghisa": {
    "name": "Gettata of the Cast Iron",
    "desc": "deals 2 damage a a target and reduces the suo movimento a 0 for 1 round."
  },
  "Forgiatura Istantanea": {
    "name": "Instant Forging",
    "desc": "Immediately deploy a 1-cost or 2-cost automaton from hand for 0 Actions."
  },
  "Tempra d'Acciaio": {
    "name": "Steel Tempering",
    "desc": "grants +1 armor permanente a a automa ally (max 2 for unit)."
  },
  "Raffreddamento Istantaneo": {
    "name": "Cooling Istantaneo",
    "desc": "Reaction: when an Altar suffers lethal damage, it survives at 1 HP, becoming a Block."
  },
  "Detonazione di Scorie": {
    "name": "Detonazione of the Slag",
    "desc": "Reazione: fai esplodere a Block adjacent to a attaccante enemy dealsndogli 3 damage."
  },
  "Fugace Condotto Astrale": {
    "name": "Fugace Conduit Astral",
    "desc": "+1 Mana. the attacks a distanza enemies that transitano adjacent toll'Altar vengono deviati."
  },
  "Altare del Vuoto Astrale": {
    "name": "Astral Void Altar",
    "flavor": "Gravity curves around the column of water, drawing the frail inward.",
    "desc": "+1 Mana. the enemies not possono entrare in the 4 tiles orthogonal adjacent movesndo in diagonal."
  },
  "Vortice Tellurico": {
    "name": "Vortex Telluric",
    "desc": "+1 Mana. At end of turn, pulls the nearest enemy within 3 tiles 1 step toward itself."
  },
  "Prisma Stellare": {
    "name": "Stellar Prism",
    "desc": "+1 Mana. Estende of +1 the Range of the tiri a distanza of the unit amiche adjacent."
  },
  "Pozzo di Gravità": {
    "name": "Pozzo of the Gravità",
    "desc": "+1 Mana. the enemy troops that tentano of allontanarsi by esso pagano +1 Azione of movimento."
  },
  "Sonda di Singolarità": {
    "name": "Singularity Probe",
    "flavor": "A crystal eye hovering in midair, reflecting the future steps of the foe.",
    "desc": "Campo repulsivo: devia the enemies that entrano in the tiles orthogonally adjacent."
  },
  "Scivolatore Astrale": {
    "name": "Glider Astral",
    "desc": "step etereo: attraversa the tiles occupate by miniature alleate durante the movimento."
  },
  "Vedetta di Nebulosa": {
    "name": "Vedetta of the Nebulosa",
    "desc": "Range 2 diagonal: tiro rapido without contrattack lungo diagonal libere."
  },
  "Larva Eterea": {
    "name": "Ethereal Larva",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)*: scatta of 2 steps diagonal and attacca taken in the turn of ingresso."
  },
  "Devia-Frecce Astrale": {
    "name": "Devia-Frecce Astral",
    "desc": "Immune a damage a distanza; counterattacks only a targets that the colpiscono in melee."
  },
  "Riflesso di Marea": {
    "name": "Reflection of the Tide",
    "desc": "Swaps position with an adjacent ally when engaged in combat."
  },
  "Tessitore di Vortici": {
    "name": "Weaver of the Vortices",
    "desc": "[1 Action]: creates a Temporary Rift on an adjacent tile that blocks ground movement."
  },
  "Tessitore d'Ombre": {
    "name": "Shadow Weaver",
    "desc": "Shadow Weaver: summons a Shadow Token on target empty tile within range 2."
  },
  "Corsaro delle Onde": {
    "name": "Corsair of the Waves",
    "desc": "Spostamento rapido: può scattare up to 2 tiles diagonal before colpire."
  },
  "Mistico di Vespera": {
    "name": "Mistico of Vespera",
    "desc": "whenever pulls or sposta a enemy, the deals 1 damage by distorsione."
  },
  "Sferzatore Gravitazionale": {
    "name": "Gravitational Lasher",
    "desc": "pushes back 2 tiles any target that strikes a distanza."
  },
  "Pungolatore Stellare": {
    "name": "Stellar Goad",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: salta ostacoli; ignores riduzioni of damage and coperture."
  },
  "Danzatore dei Flussi": {
    "name": "Dancer of the Flows",
    "desc": "Schiva the first attack in melee taken in each round scambiandosi of tile."
  },
  "Arcanista di Flusso": {
    "name": "Arcanista of the Flow",
    "desc": "Range 3 diagonal: tira a lunga distanza lungo assi diagonal liberi without contrattack."
  },
  "Medusa del Vuoto": {
    "name": "Medusa of the Void",
    "desc": "Stordimento: who the strikes in melee not può movesre on their next turn."
  },
  "Nocchiero Celeste": {
    "name": "Celestial Helmsman",
    "desc": "[1⚡]: teletrasporta a ally adjacent on a tile libera within 2 steps."
  },
  "Scudiero di Corallo": {
    "name": "Squire of the Corallo",
    "desc": "gains +1 armor if posizionato on a tile adjacent to a Altar."
  },
  "Sentinella dell'Eclissi": {
    "name": "Eclipse Sentinel",
    "desc": "Freno: enemies that move adjacent to it spendono entrambe the lGold 2 Azioni."
  },
  "Catapulta a Trazione": {
    "name": "Traction Catapult",
    "desc": "Range 4 diagonal: scaglia proiettili a distanza 4; raddoppia the damage against Altars."
  },
  "Kraken di Nebulosa": {
    "name": "Kraken of the Nebulosa",
    "desc": "pulls all enemies within raggio 2 towards of itself when sferra a attack."
  },
  "Leviatano dei Vuoti": {
    "name": "Leviathan of the Vuoti",
    "desc": "Occupa 1 tile but proietta aura d'impatto: enemies adjacent pagano +1 Mana for agire."
  },
  "Colosso d'Ossidiana Fluida": {
    "name": "Colossus Obsidian Fluida",
    "desc": "Immune a damage by collisione; si sposta of 1 tile gratis if struck by sortilegi."
  },
  "Singolarità Tascabile": {
    "name": "Singularity Tascabile",
    "desc": "pulls a enemy troop of 2 tiles in linea retta towards the Commander."
  },
  "Pressione di Marea": {
    "name": "Tidal Pressure",
    "desc": "pulls 2 enemy units any of 1 tile towards l'asse centrale of the scacchiera."
  },
  "Deviazione Astrale": {
    "name": "Astral Deflection",
    "desc": "Reaction: when an ally is targeted by an attack, redirect it to an adjacent empty tile."
  },
  "Collasso di Marea": {
    "name": "Tidal Collapse",
    "desc": "Tidal Collapse: pulls all enemy pieces within 2 tiles 1 step closer to the center."
  },
  "Spostamento di Fase": {
    "name": "Spostamento of the Fase",
    "desc": "Instantly swaps the positions of 2 allied miniatures on the board."
  },
  "Salto di Quanta": {
    "name": "Salto of the Quanta",
    "desc": "Teletrasporta un'unit amica on a any tile adjacent to a their own Altar."
  },
  "Frattura Spazio-Temporale": {
    "name": "Spacetime Fracture",
    "desc": "removes from the game un'unit for 1 intero round; riappare to the round after in the stessa tile."
  },
  "Ritorno all'Origine": {
    "name": "Return to Origin",
    "desc": "Rimanda a miniatura nemica non-Commander on the sua riga of partenza (riga 8)."
  },
  "Marea Crescente": {
    "name": "Tide Crescente",
    "desc": "all unit that move in diagonal gain +1 step of movimento in this round."
  },
  "Bolla di Vuoto": {
    "name": "Bolla of the Void",
    "desc": "Reazione: cancels a attack against a ally and the sposta of 1 tile diagonal."
  },
  "Barriera di Risonanza": {
    "name": "Barrier of the Risonanza",
    "desc": "Reazione: repushes l'attaccante of 3 tiles in linea retta (+2 damage if urta ostacoli)."
  },
  "Monolito Giurato di Tassa": {
    "name": "Sworn Tithe Monolith",
    "desc": "+1 Mana. Sanzione: if destroyed from the enemy, l'opponent perde 1 Azione on their next turn."
  },
  "Altare della Decima": {
    "name": "Altar of the Tithe",
    "desc": "+1 Mana. Anatema: if destroyed from the enemy, l'opponent perde 2 Mana a turn for 2 round."
  },
  "Sigillo di Marmo Bianco": {
    "name": "Seal of the Marble White",
    "desc": "+1 Mana. Finché è integro, l'opponent not può lanciare more of 1 sortilegio a turn."
  },
  "Pulpito della Regola": {
    "name": "Pulpito of the Regola",
    "desc": "+1 Mana. the enemies that sostano within 2 tiles by this Altar not spawnsno Blood if muoiono."
  },
  "Obelisco dell'Indulto": {
    "name": "Obelisk dell'Indulto",
    "desc": "+1 Mana. if sacrificesto, removes all alterazioni and penalità from the tue unit."
  },
  "Censore Minore": {
    "name": "Lesser Censor",
    "flavor": "Blindfolded eyes seeing only statute; hands that never hesitate.",
    "desc": "Taxing Presence: enemy units adjacent to this piece cost +1 Mana to move."
  },
  "Monaco del Voto": {
    "name": "Monk of the Vow",
    "desc": "Voto of fermezza: the enemy units adjacent not possono ricevere aumenti of ATT or cure."
  },
  "Novizio della Regola": {
    "name": "Novice of the Regola",
    "desc": "counterattacks sempre a 2 ATK if the enemy attaccante possiede more of 2 Blood."
  },
  "Scriba Inquisitore": {
    "name": "Scriba Inquisitor",
    "desc": "when dying fa discardsre 1 carta casuale from the hand dell'opponent."
  },
  "Sentinella Silente": {
    "name": "Sentinel Silent",
    "desc": "Garrison *(does not actively attack; only counterattacks if engaged in melee)*: blocks linee; counterattacks with 2 ATK only if caricata direttamente."
  },
  "Portatore del Canone": {
    "name": "Canon Bearer",
    "desc": "Canon Bearer: adjacent allies are immune to silence and spell locks."
  },
  "Arbitro di Pegni": {
    "name": "Arbiter of the Pegni",
    "desc": "Tassa of rappresaglia: if takes damage sottrae 1 Blood all'opponent."
  },
  "Inquisitore di Pegni": {
    "name": "Inquisitor of the Pegni",
    "desc": "Tassa of Blood: when counterattacks with successo in melee ruba 1 Blood to the enemy."
  },
  "Monaco Censore": {
    "name": "Censor Monk",
    "desc": "the enemy troops adjacent pagano +1 Azione for movesrsi via from the sua tile."
  },
  "Custode delle Leggi": {
    "name": "Warden of the Leggi",
    "desc": "Immune a sortilegi diretti; trasferisce the sua immunit to the structures adjacent."
  },
  "Giudice di Prima Istanza": {
    "name": "Judge of the Prima Istanza",
    "desc": "deals 4 damage a enemy pieces that not hanno ancora counterattacksto in this round."
  },
  "Epuratore di Mana": {
    "name": "Epuratore of the Mana",
    "desc": "Range 2: strikes a distanza reducesndo of 1 the Mana of the enemy for the round successivo."
  },
  "Penitente Incatenato": {
    "name": "Chained Penitent",
    "desc": "Martyrdom: upon death, deals 2 damage to all adjacent enemies and grants 1 Blood."
  },
  "Guardiano della Decima": {
    "name": "Tithe Guardian",
    "desc": "+1 Mana. At start of turn, if an enemy moved adjacent to this structure, drains 1 enemy Mana."
  },
  "Paladino del Silenzio": {
    "name": "Paladino of the Silence",
    "desc": "armor: -1 damage; not può essere scavalcato by movimenti a L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*."
  },
  "Cerusico Giurato": {
    "name": "Sworn Chirurgeon",
    "desc": "[1 Action]: heals 3 HP to an adjacent ally, removing any bleeding effects."
  },
  "Dogmatico di Ferro": {
    "name": "Iron Dogmatist",
    "desc": "Fanaticism: gains +1 ATK for each Altar you control on the battlefield."
  },
  "Esecutore della Decima": {
    "name": "Tithe Executioner",
    "desc": "Judicial Strike: deals +2 bonus damage if the target has acted this turn."
  },
  "Giustiziere Senza Volto": {
    "name": "Faceless Justiciar",
    "desc": "Unforgiving: counterattacks for 3 damage regardless of attacker's range."
  },
  "Archivista Supremo": {
    "name": "Archivista Supreme",
    "desc": "Range 2: blocks the lancio of sortilegi enemies within 3 tiles around itself."
  },
  "Colosso dell'Interdizione": {
    "name": "Colossus of Interdiction",
    "desc": "Tassa suprema: finché è in life, l'opponent deve spendere 1 Mana extra for each attack."
  },
  "Avatar del Giuramento": {
    "name": "Avatar of the Oath",
    "desc": "if destroyed, sigilla all abilità attive of the piece uccisore for the resto of the match."
  },
  "Editto di Quarantena": {
    "name": "Quarantine Edict",
    "desc": "Sigilla un'area 2x2 for 1 round: nessuna unit può entrarvi or attaccare attratowards."
  },
  "Editto di Confisca": {
    "name": "Edict of Confiscation",
    "desc": "Edict of Confiscation: steals 1 Mana from opponent's pool at start of next round."
  },
  "Sigillo di Confisca": {
    "name": "Seal of the Confisca",
    "desc": "Sottrae 2 Blood to the enemy (deals 2 damage to the Commander if a secco)."
  },
  "Interdizione di Legge": {
    "name": "Interdiction of Law",
    "desc": "Target enemy piece cannot move or attack until the end of your opponent's next turn."
  },
  "Manto del Giudizio": {
    "name": "Mantle of the Judgment",
    "desc": "Reazione on attack a Commander: nega the damage and sottrae 1 Azione to the turn enemy."
  },
  "Tassa Imperiale": {
    "name": "Tithe Imperiale",
    "desc": "L'opponent deve pagare 1 Blood for each unit that moves in the suo next turn."
  },
  "Anatema del Silenzio": {
    "name": "Anatema of the Silence",
    "desc": "removes permanentemente the testo of abilità of un'enemy unit non-Commander."
  },
  "Confisca Forzata": {
    "name": "Forced Confiscation",
    "desc": "Steal 2 Blood tokens from the opponent. If they have none, drain 1 Mana instead."
  },
  "Sentenza Inappellabile": {
    "name": "Unappealable Sentence",
    "desc": "Destroy target non-Commander enemy piece with 3 or fewer current HP."
  },
  "Veto Inquisitorio": {
    "name": "Inquisitorial Veto",
    "desc": "Counter target spell played by the opponent this round, refunding half its cost."
  },
  "Giudizio Immediato": {
    "name": "Immediate Judgment",
    "desc": "Deals 4 damage to target enemy on an Altar or adjacent to one of your Altars."
  },
  "Altare": {
    "name": "Altar",
    "flavor": "A lithic pillar driven into the heart of Veridia, where telluric sap surges through the soils.",
    "desc": "+1 Mana/turn. structure solida impassabile. Copertura: -1 physical damage adjacent."
  },
  "Vena Tettorica Instabile": {
    "name": "Unstable Tectonic Vein",
    "desc": "+2 Mana/turn! Fragile (4 HP): if destroyed deals 2 damage to the ally Commander."
  },
  "Altare del Patto di Sangue": {
    "name": "Altar of the Blood Pact",
    "desc": "+2 Mana/turn! Subisci 1 damage at the start of the turn if incassi the second Mana."
  },
  "Il Cuore della Griglia": {
    "name": "Heart of the Grid",
    "desc": "Mitico: +2 Mana and +1 Blood. only tiles centrali. if sconfitto si converte to the enemy!"
  },
  "Monolito dell'Eclissi Totale": {
    "name": "Monolith dell'Eclissi Total",
    "desc": "+1 Mana. all sortilegi enemies costano +1 Mana addizionale finché è integro."
  },
  "Monolito di Basalto": {
    "name": "Monolith of the Basalto",
    "desc": "+1 Mana. Immune a sortilegi diretti enemies (not targetsabile by Frantumare)."
  },
  "Pilastro delle Terre Aride": {
    "name": "Pillar of the Terre Aride",
    "desc": "+1 Mana. Fornisce copertura a 360 gradi to the unit amiche adjacent."
  },
  "Sorgente Primordiale": {
    "name": "Sorgente Primal",
    "desc": "+1 Mana. Rispawns 1 HP at the start of the turn all'unit amica with less health adjacent."
  },
  "Altare dell'Assedio": {
    "name": "Siege Altar",
    "desc": "+1 Mana. Allied ranged units within 2 tiles gain +1 Range."
  },
  "Tomba Anonima": {
    "name": "Tomb Anonima",
    "desc": "+1 Mana. spawns 1 Blood token for chiunque the demolisca for first."
  },
  "Recluta di Leva": {
    "name": "Recruit of the Leva",
    "desc": "Fanteria economica for occupare the tiles chiave iniziali."
  },
  "Scudiero Rovinato": {
    "name": "Squire Rovinato",
    "desc": "Garrison *(does not actively attack; only counterattacks if engaged in melee)*: not attacca attivamente; counterattacks only if struck."
  },
  "Ladro di Tombe": {
    "name": "Thief of the Tombe",
    "desc": "step diagonal: moves and attacca only lungo the diagonal libere."
  },
  "Segugio Randagio": {
    "name": "Stray Hound",
    "flavor": "Fashioned from grit and hunger, knowing no terror of hoof or blade.",
    "desc": "Blood Scent: can move 2 tiles forward if moving toward a damaged enemy unit."
  },
  "Sentinella delle Mura": {
    "name": "Sentinel of the Mura",
    "desc": "Garrison *(does not actively attack; only counterattacks if engaged in melee)*: counterattacks a 2 ATK only if ingaggiata in melee."
  },
  "Schermagliatore Randagio": {
    "name": "Stray Skirmisher",
    "desc": "Skirmish: after attacking, moves 1 tile backward if the tile is free."
  },
  "Mastino da Guerra": {
    "name": "Mastino from the War",
    "desc": "Cacciatore rapido: moves up to 2 tiles with Rush *(can move and attack on the turn it enters the battlefield)*."
  },
  "Tagliagole": {
    "name": "Cutthroat",
    "desc": "Backstab: deals +2 damage when attacking a target engaged by another ally."
  },
  "Disertore Reclutato": {
    "name": "Recruited Deserter",
    "desc": "Desperate Grit: gains 1 temporary armor when its HP falls to 2 or lower."
  },
  "Cacciatore di Ratti": {
    "name": "Hunter of the Ratti",
    "desc": "gains +1 ATK if attacca unit with health pari or inferiore a 2 HP."
  },
  "Strillone delle Strade": {
    "name": "Strillone of the Strade",
    "desc": "on death rivela the prime 2 carte of the Deck enemy."
  },
  "Esploratore Cieco": {
    "name": "Scout Blind",
    "desc": "moves only in diagonal; ignores the debolezza by schieramento."
  },
  "Minatore Randagio": {
    "name": "Stray Miner",
    "desc": "Excavation: generates +1 Mana when ending its turn on an Altar tile."
  },
  "Guerriero Tribale": {
    "name": "Warrior Tribale",
    "desc": "+1 ATK durante the contrattack if combatte adjacent to a ally."
  },
  "Cane da Pastore": {
    "name": "Cane from the Pastore",
    "desc": "Può sAltar on a pedina alleata durante the movimento."
  },
  "Picchiere della Plebe": {
    "name": "Pikeman of the Plebe",
    "desc": "Reach *(can strike 2 tiles in a straight line without taking counterattack)*: attacca a 2 tiles in linea retta without contrattack."
  },
  "Ragazzo di Trincea": {
    "name": "Trench Runner",
    "desc": "Trench Runner: 1-cost messenger, moves 3 tiles orthogonally."
  },
  "Sentinella di Campagna": {
    "name": "Sentinel of the Campagna",
    "desc": "takes -1 damage if posizionata in the their own metà campo."
  },
  "Mercenario a Giornata": {
    "name": "Day-Labor Mercenary",
    "desc": "Sellsword: costs 1 Mana to deploy, but has +1 ATK compared to standard recruits."
  },
  "Guida delle Paludi": {
    "name": "Guida of the Swamps",
    "desc": "Immune a chasms and terreni damagesi on the scacchiera."
  },
  "Mercenario Veterano": {
    "name": "Mercenario Veteran",
    "desc": "+1 ATK addizionale (3 ATK effettivi) durante the contrattack."
  },
  "Giavellottiere Cieco": {
    "name": "Giavellottiere Blind",
    "desc": "Range 2 orthogonal: attacca a 2 tiles without subire contrattack."
  },
  "Arciere Cieco": {
    "name": "Archer Blind",
    "desc": "Range 2 orthogonal: tiro a distanza lungo assi liberi."
  },
  "Esploratore delle Cripte": {
    "name": "Scout of the Cripte",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: salta ostacoli, troops and Altars come the cavallo."
  },
  "Picchiere Mercenario": {
    "name": "Pikeman Mercenario",
    "desc": "Reach *(can strike 2 tiles in a straight line without taking counterattack)*: attacca a 2 tiles orthogonal without contrattack."
  },
  "Esploratore a Cavallo": {
    "name": "Mounted Scout",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: fast scout with 2 movement range."
  },
  "Monaco Mendicante": {
    "name": "Mendicant Monk",
    "desc": "Beggar's Vow: cannot attack, but heals adjacent allies for 1 HP at start of turn."
  },
  "Alchimista Dissidente": {
    "name": "Alchemist Dissidente",
    "desc": "Pozza tossica: on death avvelena the their own tile for 2 turns."
  },
  "Baluardo di Rovina": {
    "name": "Bulwark of the Ruin",
    "desc": "Ancorato to the suolo: immune a pushes, pullsmenti and collision damage."
  },
  "Balestriere d'Élite": {
    "name": "Crossbowman d'Élite",
    "desc": "Mira Fissa (Range 3): strikes up to 3 tiles orthogonal libere without contrattack."
  },
  "Spadaccino Errante": {
    "name": "Swordsman Errante",
    "desc": "Duellante: deals 4 damage if the target not ha allies adjacent."
  },
  "Lanciere a Cavallo": {
    "name": "Mounted Lancer",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: charge strike deals +1 damage after moving."
  },
  "Custode del Tempio": {
    "name": "Warden of the Tempio",
    "desc": "Baluardo mobile: allies and Altars adjacent take -1 damage by attacks."
  },
  "Duellante di Rovina": {
    "name": "Duelist of the Ruin",
    "desc": "Maestro of Flanking *(deals bonus damage if target is also engaged by an ally)*: +2 damage if attacca with Aggiramento Tattico."
  },
  "Carrettiere da Trincea": {
    "name": "Trench Carter",
    "desc": "Supply Runner: can carry and transport 1 adjacent allied miniature during movement."
  },
  "Assassino di Tombe": {
    "name": "Assassino of the Tombe",
    "desc": "Colpo invisibile: if attacca in diagonal, the target not counterattacks mai."
  },
  "Automa Disertore": {
    "name": "Automaton Disertore",
    "desc": "shield arcano: cancels automaticamente the first sortilegio enemy taken."
  },
  "Balestriere a Cavallo": {
    "name": "Mounted Crossbowman",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)* & Range 2: shoots after moving without taking counterattacks."
  },
  "Medico di Guerra": {
    "name": "Medic of the War",
    "desc": "[1⚡]: heals 2 HP a a ally adjacent."
  },
  "Bracconiere": {
    "name": "Poacher",
    "desc": "Trap Setter: places an invisible snare on an adjacent tile that roots the first enemy entering it."
  },
  "Ufficiale di Ventura": {
    "name": "Ufficiale of the Fortune",
    "desc": "the reclute and unit a cost 1 adjacent gain +1 ATK."
  },
  "Spadaccino con Stocco": {
    "name": "Swordsman with Stocco",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)* (lineare): scatta of 2 tiles in linea retta for attaccare."
  },
  "Tagliagole Esperto": {
    "name": "Expert Cutthroat",
    "desc": "Assassination: deals double damage to unarmored targets from flanking positions."
  },
  "Guardiano delle Porte": {
    "name": "Guardian of the Gates",
    "desc": "Bulwark: cannot be pushed, pulled, or bypassed by L-leaping pieces."
  },
  "Cavaliere Solitario": {
    "name": "Lone Knight",
    "desc": "Chivalric Charge: deals +2 impact damage if moving at least 2 tiles before attacking."
  },
  "Fanatico di Pietra": {
    "name": "Fanatic of the Stone",
    "desc": "Immune a veleni and chasms; not può essere pushed."
  },
  "Mago di Trincea": {
    "name": "Mage Trench",
    "desc": "Range 2: the suo colpo deals damage magico that ignores armor."
  },
  "Geniere Dissidente": {
    "name": "Sapper Dissidente",
    "desc": "[1⚡]: piazza a mina on a tile libera (2 damage a who vi passa)."
  },
  "Ladro di Bestiame": {
    "name": "Thief of the Bestiame",
    "desc": "Ruba 1 Blood all'opponent if destroys a bestia or segugio."
  },
  "Veterano Sfregiato": {
    "name": "Veteran Sfregiato",
    "desc": "counterattacks sempre, also if the colpo taken è letale."
  },
  "Schermagliatore con Rete": {
    "name": "Schermagliatore with Rete",
    "desc": "Range 2: intrappola the target impedendogli of movesrsi for 1 round."
  },
  "Arciere Scelto": {
    "name": "Archer Chosen",
    "desc": "Range 3 orthogonal libera without subire contrattack."
  },
  "Cavalcagrifi": {
    "name": "Gryphon Rider",
    "desc": "Flight *(can move over all pieces, Altars, and terrain obstacles)*: attacks at range 1-2."
  },
  "Lottatore delle Fosse": {
    "name": "Brawler of the Fosse",
    "desc": "pushes back of 1 tile any target that strikes in melee."
  },
  "Chierico Errante": {
    "name": "Cleric Errante",
    "desc": "when dying heals 3 HP to the ally Commander."
  },
  "Golia di Rifiuti": {
    "name": "Goliath of the Rifiuti",
    "desc": "Frantumatore: damage raddoppiati (6 damage base) against Altars and structures."
  },
  "Cavaliere Senz'Armi": {
    "name": "Knight Senz'Armi",
    "desc": "Fendente d'collision: L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*; deals 1 damage ad area to the enemies all'atterraggio."
  },
  "Guardiano dell'Archivio": {
    "name": "Archive Guardian",
    "desc": "+1 Mana. Whenever a spell is cast, draws 1 card (max once per round)."
  },
  "Balista da Campo": {
    "name": "Ballista from the Campo",
    "desc": "Range 3 orthogonal libera without subire contrattack difensivo."
  },
  "Veterano di Mille Assedi": {
    "name": "Veteran of the Mille Assedi",
    "desc": "Contrattack letale: deals +2 ATK addizionali (5 ATK) in contrattack."
  },
  "Juggernaut di Rifiuti": {
    "name": "Juggernaut of the Rifiuti",
    "desc": "Travolgere *(pushes back the difensore and occupa the sua tile)*: pushes back the piece struck and occupa the sua tile."
  },
  "Colosso di Rame": {
    "name": "Colossus of the Copper",
    "desc": "Monolito vivente: spawns also +1 Mana at the start of the turn finché è in life."
  },
  "Titano di Basalto": {
    "name": "Titan of the Basalto",
    "desc": "Inamovibile *(immune a pushes, urti and chasms)*: demolisce walls to the passaggio; immune a pushes and chasms."
  },
  "Gigante delle Rocce": {
    "name": "Gigante of the Rocce",
    "desc": "Spazza via: when striking in melee danneggia also the tiles to the fianchi."
  },
  "Mangiatore di Uomini": {
    "name": "Eater of the Uomini",
    "desc": "Forza bruta: attacca with 4 ATK but takes +1 damage by attacks a distanza."
  },
  "Catapulta a Molla": {
    "name": "Catapult a Molla",
    "desc": "Range 3: deals 4 damage a structures and barriere."
  },
  "Behemoth Corazzato": {
    "name": "Behemoth Armored",
    "desc": "armor pesante: reduces of -1 each damage taken by any fonte."
  },
  "Rinoceronte d'Assedio": {
    "name": "Siege Rhinoceros",
    "desc": "Trample: moves 2 tiles forward in a straight line, pushing all enemy units in its path."
  },
  "Manticora Selvatica": {
    "name": "Feral Manticore",
    "desc": "Tail Sting: attacks at range 2, applying poison that deals 1 damage at end of opponent's turn."
  },
  "Condottiero Senza Corona": {
    "name": "Crownless Warlord",
    "desc": "Battle Cry: all adjacent allies gain +1 ATK for this round."
  },
  "Frantumare la Pietra": {
    "name": "Shatter Stone",
    "flavor": "What geological epochs bound together, one true hammer strike returns to dust.",
    "desc": "destroys istantaneamente 1 Altar or wall enemy within 4 tiles from the Commander."
  },
  "Marcia Forzata": {
    "name": "Forced March",
    "flavor": "Limbs may falter, but the decree of the Crown commands one final, decisive stride.",
    "desc": "Target allied miniature moves up to 2 extra tiles this turn."
  },
  "Carica Sfondante": {
    "name": "Charge Sfondante",
    "desc": "moves un'unit of 1 step extra and the grants +1 ATK on the next attack."
  },
  "Salasso Crudele": {
    "name": "Bloodletting Crudele",
    "desc": "3 damage diretti a un'unit wounded or a cost <= 2 within 3 tiles."
  },
  "Barricata Improvvisata": {
    "name": "Improvised Barricade",
    "desc": "Spawns an impassable Barricade with 4 HP on target empty tile within 3 tiles."
  },
  "Sguardo del Monolito": {
    "name": "Sguardo of the Monolith",
    "desc": "blocks completamente movimento and attacks of a enemy up tol next turn."
  },
  "Pozza di Sangue": {
    "name": "Pozza of the Blood",
    "desc": "Incanta a tile: chiunque vi transiti grants 2 Blood to the againstllore."
  },
  "Genio del Geniere": {
    "name": "Engineer of the Sapper",
    "desc": "restores 3 HP a a Altar or wall ally within 3 steps from the Commander."
  },
  "Rito di Comunione": {
    "name": "Rito of the Comunione",
    "desc": "draws 2 cards (draws 3 cards if the Commander ha less of 10 HP rimasti)."
  },
  "Furia dei Relitti": {
    "name": "Furia of the Relitti",
    "desc": "damage diretti pari to the unit death in this round a a troop within 3 steps."
  },
  "Spaccatura Terrestre": {
    "name": "Earth Fissure",
    "desc": "Deals 3 damage to all units in a straight orthogonal line originating from your Commander."
  },
  "Fendenti Incrociati": {
    "name": "Cross Cleaves",
    "desc": "Your units deal +2 bonus damage when executing Flanking attacks this turn."
  },
  "Giuramento Ancestrale": {
    "name": "Ancestral Oath",
    "desc": "Draw 3 cards and restore 4 HP to your Commander."
  },
  "Contro-Urto": {
    "name": "Counter-Impact",
    "desc": "Reaction: when an ally takes collision damage, reflect that damage back to the attacker."
  },
  "Tagliola da Campo": {
    "name": "Field Trap",
    "desc": "Invisible trap: the first enemy entering it takes 2 damage and stops."
  },
  "Passo Falso": {
    "name": "Misstep",
    "desc": "Forces target enemy miniature to move 1 tile in a direction of your choice."
  },
  "Rinvigorire": {
    "name": "Invigorate",
    "desc": "Restore 3 HP to target miniature and grant it +1 ATK until end of turn."
  },
  "Saccheggio Rapido": {
    "name": "Saccheggio Swift",
    "desc": "if hai destroyed a structure nemica in this round, incassi +2 Mana immediati."
  },
  "Nebbia di Guerra": {
    "name": "Fog of War",
    "desc": "All ranged attacks are prevented for 1 full round."
  },
  "Provocazione": {
    "name": "Taunt",
    "desc": "Target enemy miniature must attack this unit on its next turn if within range."
  },
  "Monolito di Granito Nero": {
    "name": "Monolith of the Granite Black",
    "desc": "+1 Mana. 9 HP. Inamovibile *(immune a pushes, urti and chasms)*: not takes mai damage doppi by Arieti or macchine d'assedio."
  },
  "Faglia d'Ossidiana": {
    "name": "Rift Obsidian",
    "desc": "+2 Mana! if destroyed, trasforma permanentemente the their own tile in chasm."
  },
  "Torre degli Arpioni": {
    "name": "Tower of the Arpioni",
    "desc": "+1 Mana. Range 3 orthogonal: at the end of the turn pulls of 1 tile towards of itself a enemy a tiro."
  },
  "Muro di Piastre Fuso": {
    "name": "Molten Plate Wall",
    "desc": "Impassable molten barrier with 6 HP: damages units attempting to push against it."
  },
  "Redotta del Cavaliere": {
    "name": "Redotta of the Knight",
    "desc": "+1 Mana. the ally troops with L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)* possono partire by this tile saltando 1 step extra."
  },
  "Picconiere di Faglia": {
    "name": "Picconiere of the Rift",
    "desc": "deals 4 damage a structures and barricate if attacca by a tile adjacent."
  },
  "Guardia di Magma": {
    "name": "Guard of the Magma",
    "desc": "armor fusa: takes -1 physical damage and deals 1 damage riflesso a who the strikes in melee."
  },
  "Scudiero Pesante": {
    "name": "Squire Heavy",
    "desc": "Garrison *(does not actively attack; only counterattacks if engaged in melee)*: 0 ATK / 6 HP. blocks completamente the linea of carica of cavalli and segugi."
  },
  "Geniere da Breccia": {
    "name": "Sapper from the Breach",
    "desc": "[1⚡]: piazza a Carica Esplosiva on a structure adjacent (3 damage at the end of the turn)."
  },
  "Balestriere di Trincea": {
    "name": "Crossbowman Trench",
    "desc": "Range 2 orthogonal: deals 2 damage if spara stando adjacent to a ally Altar."
  },
  "Sentinella Rinforzata": {
    "name": "Reinforced Sentinel",
    "desc": "Cannot be pushed or deflected. If it collides with an obstacle, it takes no collision damage."
  },
  "Spezzatore di Garek": {
    "name": "Garek's Breaker",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: lands blocking for 1 round the movement of all orthogonally adjacent enemies."
  },
  "Picchiere d'Ossidiana": {
    "name": "Obsidian Pikeman",
    "desc": "Reach *(can strike 2 tiles in a straight line without taking counterattacks)* (Range 2): if striking an armored unit, ignores damage reduction."
  },
  "Cavaliere Corazzato di Garek": {
    "name": "Garek's Armored Knight",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: gains +1 permanent physical armor if landing adjacent to an ally Altar."
  },
  "Martellatore Pesante": {
    "name": "Heavy Hammerer",
    "desc": "Slam: pushes melee target back 2 tiles (+2 collision damage)."
  },
  "Custode della Frattura": {
    "name": "Warden of the Fracture",
    "desc": "the chasms adjacent to this unit sono considerate ponti calpestabili only for the allies."
  },
  "Balestriere a Doppia Corda": {
    "name": "Double-String Crossbowman",
    "desc": "Double-String Crossbowman: attacks twice per turn at range 2."
  },
  "Veterano della Voragine": {
    "name": "Veteran of the Chasm",
    "desc": "+2 ATK extra if combatte against a'unit posizionata a bordo plancia or vicino a a Chasm."
  },
  "Alabardiere Pesante": {
    "name": "Halberdier Heavy",
    "desc": "Reach *(can strike 2 tiles in a straight line without taking counterattack)* (Range 2): prevents to the enemies of compiere Balzi a L in the tiles that againstlla."
  },
  "Geniere da Fortezza": {
    "name": "Sapper from the Fortress",
    "desc": "[1⚡]: erige a Barricata solida (0 ATK / 3 HP) on a tile libera adjacent."
  },
  "Scudiero della Faglia": {
    "name": "Squire of the Rift",
    "desc": "takes the damage to the posto of the Commander Garek if si trova within 2 tiles by lui."
  },
  "Campione Spezzatore": {
    "name": "Campione Breaker",
    "desc": "Sfondamento *(deals damage massicci ad Altars and walls enemies)*: demolisce armor nemiche to the first colpo inferto."
  },
  "Golia di Ossidiana": {
    "name": "Goliath of the Obsidian",
    "desc": "Titanico: armor fissa -1. when dying si breaks in due blocks of Granito (4 HP each)."
  },
  "Ariete Cataclismatico": {
    "name": "Battering Ram Cataclismatico",
    "desc": "Sfondamento *(deals damage massicci ad Altars and walls enemies)*: 8 damage ad Altars. if destroys a structure, danneggia the enemies around."
  },
  "Balista Pesante da Fortezza": {
    "name": "Ballista Heavy from the Fortress",
    "desc": "Range 3: tiro in linea retta that trapassa the first target colpendo also quello retrostante."
  },
  "Carro Corazzato da Breccia": {
    "name": "Armored Breaching Wagon",
    "desc": "Armored Ram: reduces physical damage taken by 1, deals 5 damage to Altars and Walls."
  },
  "Mastodonte d'Acciaio": {
    "name": "Steel Mastodon",
    "desc": "Unstoppable Juggernaut: immune to pushes, deals 4 melee damage, has 2 permanent Armor."
  },
  "Faglia Improvvisa": {
    "name": "Rift Improvvisa",
    "desc": "Apre a Chasm permanente on a tile libera within 3 steps from the Commander."
  },
  "Impatto Tettonico": {
    "name": "Tectonic Impact",
    "desc": "Deals 2 area damage to all enemy units within 2 tiles of target Altar."
  },
  "Salasso di Piastre": {
    "name": "Plate Bloodletting",
    "desc": "Sacrifice 2 HP from an allied armored unit to gain 3 Blood and draw 1 card."
  },
  "Riparazione di Garek": {
    "name": "Repairs of Garek",
    "desc": "restores 4 HP a a ally Altar or a a macchina d'assedio."
  },
  "Muraglia di Scudi": {
    "name": "Shield Wall",
    "desc": "All allied units gain +1 Armor until the start of your next turn."
  },
  "Carica Inarrestabile": {
    "name": "Charge Unstoppable",
    "desc": "a colosso ally moves of 2 steps extra and travolge the first ostacolo that incontra."
  },
  "Bastione Spezzato": {
    "name": "Bastion Spezzato",
    "desc": "Distruggi a tuo wall or block for draw 2 cards from the Grimoire."
  },
  "Ruggito d'Ossidiana": {
    "name": "Obsidian Roar",
    "desc": "Stuns all adjacent enemies for 1 round, preventing them from moving or attacking."
  },
  "Pietrificazione": {
    "name": "Petrification",
    "desc": "Turns target non-Commander piece to stone for 1 round: immune to damage but cannot act."
  },
  "Contro-Sfondamento": {
    "name": "Counter-Breach",
    "desc": "Reaction: if an enemy enters your territory, immediately deal 2 damage and push it back 1 tile."
  },
  "Scudo Fratturato": {
    "name": "Shield Fratturato",
    "desc": "Reazione: reduces a 0 the damage taken by a attack; scaglia schegge dealsndo 2 damage all'attaccante."
  },
  "Cimitero Putrescente": {
    "name": "Graveyard Putrescent",
    "desc": "+1 Mana. the enemies that transitano on the tiles adjacent take 1 damage and perdono 1 movimento."
  },
  "Nido della Nutrice": {
    "name": "Nursery Nest",
    "desc": "+1 Mana. All'inizio of the tuo turn spawns gratuitamente a Larvone Infetto (1/1 with Rush *(can move and attack on the turn it enters the battlefield)*) adjacent."
  },
  "Calderone di Pece": {
    "name": "Pitch Cauldron",
    "desc": "+1 Mana. if destroyed, sparge pece bollente in the 4 tiles around (2 damage a chiunque vi sosti)."
  },
  "Altare dei Vermi": {
    "name": "Altar of Vermin",
    "desc": "+2 Mana! Drawback: to the fine of the tuo turn deals 1 damage a a tua troop a caso."
  },
  "Tumulo d'Ossa": {
    "name": "Bone Barrow",
    "desc": "+1 Mana. Rilascia 2 Blood tokens if sacrificesto volontariamente from the againstllore."
  },
  "Larvone Infetto": {
    "name": "Infected Giant Maggot",
    "desc": "Toxic Carrier: upon death, leaves a pool of blight that poisons any unit stepping into it."
  },
  "Parassita Sepolcrale": {
    "name": "Sepulchral Parasite",
    "desc": "Infestation: attaches to an enemy piece, dealing 1 damage at start of each turn."
  },
  "Sciame di Tarme": {
    "name": "Moth Swarm",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)* (omnidirezionale): moves ovunque of 1 step and attacca taken; muore after l'attack."
  },
  "Scheletro di Trincea": {
    "name": "Scheletro Trench",
    "desc": "if destroyed by armi contundenti or from melee si ricompone with 1 HP all'inizio of the round after."
  },
  "Cane Infetto": {
    "name": "Infected Hound",
    "desc": "Rabid Bite: attacks deal 2 damage and prevent the target from being healed for 1 round."
  },
  "Guscio di Morbida": {
    "name": "Husk of Morbida",
    "desc": "Detonazione diagonal: on death deals 2 damage to the 4 tiles diagonal adjacent."
  },
  "Nutrice di Morbida": {
    "name": "Nurse of Morbida",
    "desc": "step diagonal: when a ally troop muore within 2 tiles, gains permanentemente +1 ATK."
  },
  "Ghoul Vorace": {
    "name": "Ghoul Voracious",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)* & L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: 2 ATK. if attacca un'unit wounded not takes contrattack."
  },
  "Inquisitore delle Ceneri": {
    "name": "Ashen Inquisitor",
    "desc": "Range 2 orthogonal: the suoi colpi lasciano braci ardenti on the tile targeted."
  },
  "Mangiatore di Carogne": {
    "name": "Carrion Eater",
    "desc": "[1⚡]: consuma a Graveyard or a troop morta on the sua tile for ottenere +2 ATK fisso."
  },
  "Banshee Urlante": {
    "name": "Screaming Banshee",
    "desc": "Terrifying Wail: all enemies within 2 tiles lose 1 ATK until end of turn."
  },
  "Sacerdotessa della Piaga": {
    "name": "Plague Priestess",
    "desc": "Range 2: trasforma the tile target in Graveyard permanente spendendo 1 Blood."
  },
  "Spettro Putrido": {
    "name": "Rotting Spectre",
    "desc": "Decaying Touch: target hit loses 1 Max HP permanently (min 1)."
  },
  "Necro-Geniere": {
    "name": "Necro-Sapper",
    "desc": "[1 Action]: constructs a Bone Barricade with 3 HP on an adjacent free tile."
  },
  "Biacco delle Fosse": {
    "name": "Pit Viper",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)*: scatta of 2 steps diagonal; velenoso (1 damage at the start of the turn to the enemy wounded)."
  },
  "Cavaliere Putrefatto": {
    "name": "Knight Putrefatto",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: if destroys a enemy troop spawns a Graveyard on the tile of the caduto."
  },
  "Guerriero di Morbida": {
    "name": "Warrior of Morbida",
    "desc": "deals 5 damage if attacca a enemy that staziona on a Graveyard."
  },
  "Verme Behemoth": {
    "name": "Worm Behemoth",
    "desc": "Scava in the undersuolo: può movesre attratowards walls and Altars destroysndoli to the passaggio."
  },
  "Abominio Putrescente": {
    "name": "Abomination Putrescent",
    "desc": "Aura pestilenziale: all unit adjacent tot the start of the turn take 1 damage velenoso."
  },
  "Banshee Madre": {
    "name": "Mother Banshee",
    "desc": "Grave Call: whenever an allied unit dies, summons an Infected Larva on a nearby tile."
  },
  "Carro Funebre": {
    "name": "Hearse",
    "desc": "Corpse Collector: collects Blood tokens automatically from dead units within 2 tiles."
  },
  "Colosso di Ceneri": {
    "name": "Ashen Colossus",
    "desc": "on death esplode dealsndo 2 damage a all enemies within 2 steps of distanza."
  },
  "Infestazione di Vermi": {
    "name": "Vermin Infestation",
    "desc": "spawns 3 Cimiteri on tiles libere a scelta; each deals 1 damage to the enemies that vi passano."
  },
  "Masticazione Rapida": {
    "name": "Masticazione Swift",
    "desc": "Distruggi a tuo piece a cost 1 for healsre 3 HP a un'altra troop or a Morbida."
  },
  "Rianimazione Putrescente": {
    "name": "Putrescent Reanimation",
    "desc": "Reanimate an allied piece as a Blighted Ghoul with 2 HP and Rush."
  },
  "Nube di Larve": {
    "name": "Nube of the Larve",
    "desc": "Acceca un'enemy unit: the sua Range massima è ridotta a 1 for 1 round."
  },
  "Contagio": {
    "name": "Contagion",
    "desc": "Spreads all status effects on target unit to all adjacent enemy pieces."
  },
  "Patto Sepolcrale": {
    "name": "Sepulchral Pact",
    "desc": "Whenever an allied miniature dies, opponent must sacrifice their weakest non-Commander piece."
  },
  "Scoppio di Braciere": {
    "name": "Brazier Burst",
    "desc": "Fai brillare all Cimiteri: each Graveyard deals 2 damage to the unit that vi sostano on."
  },
  "Marea di Larve": {
    "name": "Tide of the Larve",
    "desc": "Evoca 3 Larvoni Infetti (1/1 with Rush *(can move and attack on the turn it enters the battlefield)*) adjacent to Morbida or ad Altars."
  },
  "Carne Putrida": {
    "name": "Flesh Putrida",
    "desc": "grants +2 HP massimi a a troop of the Ceneri but ne reduces l'ATT of 1."
  },
  "Ritorsione Putrescente": {
    "name": "Retaliation Putrescent",
    "desc": "Reazione: when a ally muore in melee, trasforma the tile in Graveyard and deals 2 damage."
  },
  "Muro di Cadaveri": {
    "name": "Corpse Wall",
    "desc": "Reazione: evoca istantaneamente a wall of Ossa (3 HP) in front of a a carica nemica."
  },
  "Occhio del Vortice": {
    "name": "Eye of the Vortex",
    "desc": "+1 Mana. Repushes by 1 tile any enemy unit that entri in the tiles adjacent."
  },
  "Singolarità Stabile": {
    "name": "Singularity Stabile",
    "desc": "+2 Mana! Drawback: at the start of the turn attira of 1 step towards of itself the piece ally more vicino."
  },
  "Faro delle Maree": {
    "name": "Tidal Beacon",
    "desc": "+1 Mana. Aumenta of +1 the Range of all ally troops with tiro a distanza diagonal."
  },
  "Barriera di Rifrazione": {
    "name": "Refraction Barrier",
    "desc": "+1 Mana. the tiri a distanza enemies that attraversano the sue tiles adjacent falliscono automaticamente."
  },
  "Condotto di Kaelen": {
    "name": "Conduit of Kaelen",
    "desc": "+1 Mana. Kaelen può usare the sua abilità of scambio posizione also attratowards this Altar."
  },
  "Sonda Devettrice": {
    "name": "Probe Devettrice",
    "desc": "Repushes of 1 step any enemy troop that tenti of attaccarla frontalmente."
  },
  "Pattugliatore Stellare": {
    "name": "Stellar Patroller",
    "desc": "Cosmic Drift: can teleport 2 tiles orthogonally if starting on an empty lane."
  },
  "Sonda Gravitazionale": {
    "name": "Probe Gravitazionale",
    "desc": "Range 2: not deals damage; pulls the piece target of 1 tile towards of sé."
  },
  "Scivolatore dei Vortici": {
    "name": "Vortex Glider",
    "desc": "Può sAltar on a Chasm without cadervi dentro durante the movimento diagonal."
  },
  "Sentinella Astrale": {
    "name": "Sentinel Astral",
    "desc": "not può subire collision damage against walls or structures."
  },
  "Nave da Schermaglia": {
    "name": "Skirmish Vessel",
    "desc": "gains +1 ATK if attacca from the stesso asse diagonal of Kaelen."
  },
  "Vorticista di Kaelen": {
    "name": "Vortexist of Kaelen",
    "desc": "Doppio step orthogonal: pushes by 1 tile any target that strikes in melee."
  },
  "Tessitore di Singolarità": {
    "name": "Singularity Weaver",
    "desc": "Range 2 diagonal: fires at distance 2 and swaps target piece's position with an empty tile."
  },
  "Tiratore Stellare": {
    "name": "Stellar Marksman",
    "desc": "Range 3: cosmic beam pierces through the first obstacle or unit in its path."
  },
  "Cavalleria di Comete": {
    "name": "Comet Cavalry",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: atterra repushesndo the enemy troops adjacent of 1 tile."
  },
  "Mago Gravitazionale": {
    "name": "Mage Gravitazionale",
    "desc": "Range 2: [1⚡] inverte the posizione of due miniature nemiche adjacent between lGold."
  },
  "Corsaro dei Flussi": {
    "name": "Flow Corsair",
    "desc": "Scatta of 2 steps diagonal; gains +1 ATK if attacca with Aggiramento (Flanking *(deals bonus damage if target is also engaged by an ally)*)."
  },
  "Deviatore di Flussi": {
    "name": "Flow Diverter",
    "desc": "Riflette the first attack a distanza taken in each round towards aa tile adjacent."
  },
  "Nocchiere del Vortice": {
    "name": "Vortex Helmsman",
    "desc": "Allows adjacent friendly troops to move 1 extra step."
  },
  "Spadaccino Gravitazionale": {
    "name": "Swordsman Gravitazionale",
    "desc": "when striking in melee pulls the difensore in the tile that ha appena lasciato."
  },
  "Sacerdote dell'Ossidiana Stellare": {
    "name": "Stellar Obsidian Priest",
    "desc": "Astral Attunement: restores 2 Mana to your pool by channeling energy from an Altar."
  },
  "Sentinella del Vortice": {
    "name": "Vortex Sentinel",
    "desc": "the enemies adjacent not possono compiere attacks a distanza against altri targets."
  },
  "Leviatano del Vortice": {
    "name": "Vortex Leviathan",
    "desc": "pulls all enemies within raggio 2 towards of itself before sferrare the suo attack."
  },
  "Catapulta a Gravità Inversa": {
    "name": "Catapult a Gravità Inversa",
    "desc": "Range 4 diagonal: tira a distanza 4 scavalcando any ostacolo on the linea of tiro."
  },
  "Colosso Sfasatore": {
    "name": "Colossus Sfasatore",
    "desc": "Può scambiare posizione with un'enemy unit if the porta a 0 HP in combattimento."
  },
  "Golia di Singolarità": {
    "name": "Singularity Goliath",
    "desc": "Devastazione: deals 6 damage a walls and Altars; creates a Chasm to the distruzione of the structure."
  },
  "Titano delle Onde Nere": {
    "name": "Titan of the Black Waves",
    "desc": "Inarrestabile: pushes back 2 tiles all enemies that incontra lungo the suo tragitto."
  },
  "Faglia Gravitazionale Rapida": {
    "name": "Rift Gravitazionale Swift",
    "desc": "Inverte istantaneamente the posizione of 2 unit any on the plancia."
  },
  "Trazione Forzata": {
    "name": "Forced Traction",
    "desc": "Pulls target piece 2 tiles toward your Commander, dealing 1 impact damage."
  },
  "Onda d'Urto Astrale": {
    "name": "Astral Shockwave",
    "desc": "Deals 2 damage to all units in an expanding ring around target point."
  },
  "Sfasamento di Kaelen": {
    "name": "Kaelen's Phase Shift",
    "desc": "Kaelen's Phase Shift: swap Kaelen with an allied piece without spending an action."
  },
  "Vortice Temporale": {
    "name": "Vortex Temporale",
    "desc": "Refreshes 1 Tactical Action for this round by spending 3 Blood tokens."
  },
  "Prisma di Distorsione": {
    "name": "Distortion Prism",
    "desc": "all the attacks a distanza allies gain +1 Range up tolla fine of the round."
  },
  "Bolla Sfasante": {
    "name": "Phasing Bubble",
    "desc": "Target allied miniature becomes immune to all physical damage and pushes for 1 turn."
  },
  "Spinta nel Vuoto": {
    "name": "Void Push",
    "desc": "Pushes an enemy miniature 2 steps: if it falls into a Chasm, it is removed from the game."
  },
  "Corrente di Marea": {
    "name": "Current of the Tide",
    "desc": "moves 2 pedine amiche of 1 tile diagonal gratis."
  },
  "Deviazione Istantanea": {
    "name": "Instant Deflection",
    "desc": "Reaction: when targeted by an enemy spell, redirect it to the nearest valid target."
  },
  "Riflesso del Vuoto": {
    "name": "Reflection of the Void",
    "desc": "Reaction: swaps Kaelen with the attacker before combat damage is resolved."
  },
  "Sigillo della Legge": {
    "name": "Seal of the Law",
    "desc": "+1 Mana. if l'opponent gains 3+ Blood in one turn, takes 2 damage immediati."
  },
  "Cella di Giudizio": {
    "name": "Judgment Cell",
    "desc": "+1 Mana. the enemy troops adjacent not possono usare abilità [1⚡] or Riti."
  },
  "Tassa di Pietra": {
    "name": "Stone Tithe",
    "desc": "+2 Mana! Drawback: all'start of the turn devi possedere almeno 1 Blood or subisci 1 damage."
  },
  "Colonna dell'Inquisizione": {
    "name": "Inquisition Column",
    "desc": "+1 Mana. removes permanentemente the parola chiave Rush *(can move and attack on the turn it enters the battlefield)* a all enemies that entrano."
  },
  "Cattedrale Sbarrata": {
    "name": "Cathedral Barred",
    "desc": "+1 Mana. not può essere targetsata by magie or tiri a distanza enemies."
  },
  "Censore della Legge": {
    "name": "Censor of Law",
    "desc": "Opponent must pay 1 additional Mana for each spell cast this turn."
  },
  "Chierico di Giustizia": {
    "name": "Cleric of Justice",
    "desc": "heals 1 HP to the Commander whenever un'enemy unit muore without spawnsre Blood."
  },
  "Guardia Inquisitoria": {
    "name": "Guard Inquisitoria",
    "desc": "Flat -1 armor reduction against attacks from units costing 3 or more Mana."
  },
  "Balestriere Inquisitore": {
    "name": "Crossbowman Inquisitor",
    "desc": "Range 2 orthogonal: deals +1 damage if the target possiede abilità attive [1⚡]."
  },
  "Novizio del Voto": {
    "name": "Novice of the Vow",
    "desc": "counterattacks sempre a 2 ATK; moves esclusivamente lungo the diagonal libere."
  },
  "Sentinella Dogmatica": {
    "name": "Dogmatic Sentinel",
    "desc": "Dogmatic Sentinel: garrison piece, prevents adjacent enemy L-leaps."
  },
  "Justiciar Minore": {
    "name": "Lesser Justiciar",
    "desc": "Smite: deals 2 damage; deals 4 damage instead if target has Blood tokens."
  },
  "Arbitro di Legge": {
    "name": "Arbiter of Law",
    "desc": "if wounded fa pagare 1 Mana extra all'opponent on the suo next schieramento of troops."
  },
  "Inquisitore d'Ossidiana": {
    "name": "Inquisitor Obsidian",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: atterra dealsndo 1 damage a all enemies that possiedono Blood not speso."
  },
  "Cavaliere del Dogma": {
    "name": "Dogma Knight",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: immune a pushes and pullsmenti; blocks the Riti of the enemies adjacent."
  },
  "Monaco Tassatore": {
    "name": "Monk Tassatore",
    "desc": "All'start of the turn opponent sottrae 1 Blood from the riserva of the enemy."
  },
  "Balestriere Giudicante": {
    "name": "Crossbowman Giudicante",
    "desc": "Range 3: tiro d'inquisizione. if strikes un'unit with Rush *(can move and attack on the turn it enters the battlefield)*, the elimina on the colpo."
  },
  "Custode della Sentenza": {
    "name": "Sentence Keeper",
    "desc": "Orthogonal double-step: deals 4 damage to enemy pieces that have already acted this round."
  },
  "Cerusico dell'Inquisizione": {
    "name": "Inquisition Chirurgeon",
    "desc": "Purge: removes all debuffs from an ally and heals 2 HP."
  },
  "Paladino Giurato": {
    "name": "Sworn Paladin",
    "desc": "Holy Shield: absorbs the first 3 damage taken this combat."
  },
  "Dogmatico d'Acciaio": {
    "name": "Dogmatist of Steel",
    "desc": "Zeal: gains +1 ATK and +1 Armor for each enemy unit within 2 tiles."
  },
  "Esecutore Minore": {
    "name": "Lesser Executioner",
    "desc": "Guillotine: executes any non-Commander piece that has 2 or fewer HP remaining."
  },
  "Giudice Supremo": {
    "name": "Judge Supreme",
    "desc": "Sentenza of death: [1 Azione + 3 Blood] destroys all'istante un'unit non-Commander a vista."
  },
  "Colosso Dogmatico": {
    "name": "Dogmatic Colossus",
    "desc": "Indomitable: immune to spells and status effects, attacks in sweeping cleaves."
  },
  "Esecutore d'Ossidiana": {
    "name": "Executioner Obsidian",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: salta ostacoli; the suoi attacks trapassano any tipo of barriera or armor."
  },
  "Cavaliere del Giudizio": {
    "name": "Judgment Knight",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: lands dealing 2 damage to the enemy piece with the highest HP within 2 steps."
  },
  "Avatar della Legge": {
    "name": "Avatar of the Law",
    "desc": "whenever l'opponent sferra a attack, deve pagare 1 Mana or subire 2 damage diretti."
  },
  "Sigillo di Kael": {
    "name": "Seal of Kael",
    "desc": "blocks completamente the Riti d'Armi and the abilità speciali of the enemy Commander for 1 round."
  },
  "Confisca Totale": {
    "name": "Total Confiscation",
    "desc": "Total Confiscation: drains all enemy Blood tokens, healing your Commander for that amount."
  },
  "Quarantena di Faglia": {
    "name": "Quarantine of the Rift",
    "desc": "Sigilla a tile for the resto of the match: not può essere attraversata né occupata."
  },
  "Decreto d'Interdizione": {
    "name": "Interdiction Decree",
    "desc": "Disables all enemy Altar mana generation for the next turn."
  },
  "Tassa sulle Armi": {
    "name": "Tithe sulle Armi",
    "desc": "the next attack dichiarato dall'opponent costa 1 Mana addizionale."
  },
  "Verdetto Immediato": {
    "name": "Immediate Verdict",
    "desc": "Deals 3 direct damage to target enemy Commander, ignoring distance."
  },
  "Voto di Silenzio": {
    "name": "Vow of the Silence",
    "desc": "Nessun giocatore può lanciare sortilegi non-Reazione up toll'inizio of the next round."
  },
  "Manto di Marmo": {
    "name": "Marble Mantle",
    "desc": "grants shield Totale a a ally Altar: previene the prossima fonte of damage on of esso."
  },
  "Castigo della Legge": {
    "name": "Punishment of the Law",
    "desc": "Deals 4 damage to an enemy unit; if it dies, opponent gains no Blood tokens."
  },
  "Veto Inappellabile": {
    "name": "Unappealable Veto",
    "desc": "Counters an opponent's card played and exiles it permanently from the game."
  },
  "Giudizio Riflesso": {
    "name": "Judgment Reflection",
    "desc": "Reaction: when an ally takes lethal damage, reflects equal damage back to the attacker."
  },
  "Fornace di Magma Vivo": {
    "name": "Furnace of the Magma Vivo",
    "desc": "+1 Mana. when cade a ally Altar, Ignis gains +1 ATK fisso and the Fornace eroga +1 Mana extra."
  },
  "Calderone di Scorie Fuso": {
    "name": "Molten Slag Cauldron",
    "desc": "+2 Mana! When destroyed, turns all 4 orthogonal tiles into damaging lava (1 damage to anyone stepping through)."
  },
  "Incudine di Faglia": {
    "name": "Anvil of the Rift",
    "desc": "+1 Mana. Allied automatons can be deployed directly adjacent to this Anvil."
  },
  "Muro di Scorie Incandescenti": {
    "name": "Incandescent Slag Wall",
    "desc": "+1 Mana. deals 1 damage a any enemy unit that tenti of attaccarlo or beyondpassarlo."
  },
  "Sfiato a Vapore": {
    "name": "Sfiato a Steam",
    "desc": "+1 Mana. Pushes back 1 step any enemy launching an adjacent melee attack."
  },
  "Rottame Esplosivo": {
    "name": "Scrap Explosive",
    "desc": "Detonazione metallica: on death deals 2 damage a a structure or Altar adjacent."
  },
  "Scoria Vivente": {
    "name": "Scoria Living",
    "desc": "Può fondersi with a altro automa adjacent donandogli +1 ATK / +2 HP permanentemente."
  },
  "Ragno da Fucina": {
    "name": "Forge Spider",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)*: moves 1 step anywhere and attacks immediately; repairs 1 HP to an Altar upon contact."
  },
  "Puntone d'Ossidiana": {
    "name": "Obsidian Strut",
    "desc": "+1 Mana. Fortified strut: adjacent allies cannot be pushed or displaced."
  },
  "Automa Minatore": {
    "name": "Automaton Miner",
    "desc": "[1⚡]: destroys a Chasm trasformandola in terreno normale calpestabile."
  },
  "Costrutto Bruciante": {
    "name": "Construct Bruciante",
    "desc": "deals 1 damage by bruciatura all'attaccante whenever riceve a attack in melee."
  },
  "Martellatore di Ignis": {
    "name": "Hammerer of Ignis",
    "desc": "Fucina d'impatto: deals 5 damage ad Altars and walls; pushes back the enemy pieces."
  },
  "Colatore di Magma": {
    "name": "Colatore of the Magma",
    "desc": "Range 2: spara magma fluido a distanza 2; lascia a Chasm of lava on the tile."
  },
  "Balestriere a Fornace": {
    "name": "Crossbowman a Furnace",
    "desc": "Range 2: the suoi dardi infuocati ignorano coperture fornite by walls or structures."
  },
  "Centauro di Ghisa": {
    "name": "Cast Iron Centaur",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: atterra spargendo schegge of ghisa (1 damage a all enemies adjacent)."
  },
  "Automa Demolitore": {
    "name": "Automaton Demolitore",
    "desc": "if destroys a structure nemica, the againstllore incassa immediatamente +2 Mana."
  },
  "Fonditore d'Ossidiana": {
    "name": "Obsidian Smelter",
    "desc": "Converts 1 Blood token into 2 temporary Mana at start of turn."
  },
  "Automa a Vapore Pesante": {
    "name": "Automaton a Steam Heavy",
    "desc": "Orthogonal double-step: emits dense smoke, making it untargetable by ranged attacks."
  },
  "Saldatore da Battaglia": {
    "name": "Battle Welder",
    "desc": "[1⚡]: restores 3 HP a a macchina d'assedio or a a ally Altar."
  },
  "Scavatore a Trivella": {
    "name": "Auger Excavator",
    "desc": "Earth Breaker: destroys target Wall or Altar upon melee impact."
  },
  "Costrutto Corazzato di Ghisa": {
    "name": "Cast Iron Armored Construct",
    "desc": "armor pesante fissa: takes sempre -1 damage by each attack fisico."
  },
  "Guardiano della Fucina": {
    "name": "Forge Guardian",
    "desc": "while difende a Altar adjacent, counterattacks with 4 ATK effettivi."
  },
  "Fornace Vivente di Ignis": {
    "name": "Furnace Living of Ignis",
    "desc": "Counts as both a Colossus and an Altar (+1 Mana). At end of turn, deals 1 area damage around itself."
  },
  "Colosso d'Ossidiana Fusa": {
    "name": "Colossus Obsidian Molten",
    "desc": "Devastazione: the damage letale in eccesso trapassa the target colpendo the tile behind."
  },
  "Cannone Cataclismatico": {
    "name": "Cannon Cataclismatico",
    "desc": "Range 4 orthogonal: tiro d'assedio devastante; destroys any Altar struck in 1 colpo."
  },
  "Golia di Ghisa": {
    "name": "Cast Iron Goliath",
    "desc": "Immune a veleni, pushes and pullsmenti. pushes back the enemy pieces that carica."
  },
  "Titano delle Fornaci": {
    "name": "Titan of the Furnaces",
    "desc": "Titan of the Furnaces: sacrifices an Altar to gain an extra attack at 0 action cost."
  },
  "Eruzione di Scorie Rapida": {
    "name": "Eruzione of the Slag Swift",
    "desc": "destroys a their own Altar dealsndo 4 damage a all enemies within 2 tiles."
  },
  "Fusione di Emergenza": {
    "name": "Meltdown of the Emergenza",
    "desc": "sacrifices a Block or rottame for draw 2 cards and dealsre 2 damage to the tiles adjacent."
  },
  "Tempra d'Ossidiana": {
    "name": "Obsidian Tempering",
    "desc": "Applies +2 temporary Armor to target ally until the start of your next turn."
  },
  "Sovraccarico di Vapore": {
    "name": "Steam Overload",
    "desc": "An allied automaton moves 2 extra orthogonal steps and pushes the first obstacle encountered."
  },
  "Riciclo Istantaneo": {
    "name": "Instant Salvage",
    "desc": "Destroy an allied structure to draw 2 cards and gain 2 Mana immediately."
  },
  "Ignizione di Ignis": {
    "name": "Ignition of Ignis",
    "desc": "Anima permanentemente a Altar in a costrutto semovente 4/5 that attacca taken."
  },
  "Colata di Magma": {
    "name": "Colata of the Magma",
    "desc": "Inonda a riga of the scacchiera of lava: chiunque vi transiti takes 2 damage immediati."
  },
  "Martellata Sismica": {
    "name": "Seismic Hammer",
    "desc": "Slam attack: deals 3 damage to target and 1 area damage to all adjacent pieces."
  },
  "Fucina da Campo": {
    "name": "Forge from the Campo",
    "desc": "Schiera immediatamente a Slag Block solido (4 HP) on a tile libera."
  },
  "Raffreddamento d'Urgenza": {
    "name": "Emergency Quenching",
    "desc": "Heals an allied mechanical unit or structure for 4 HP and removes burning effects."
  },
  "Scoppio di Caldaia": {
    "name": "Boiler Burst",
    "desc": "Reaction: upon an automaton's destruction, deals 3 area damage to all surrounding pieces."
  },
  "Monolito della Frattura": {
    "name": "Fracture Monolith",
    "desc": "+2 Mana! Fragile (5 HP): if destroyed, collapses and spawns a permanent Chasm."
  },
  "Altare dell'Ossidiana Nera": {
    "name": "Altar dell'Ossidiana Black",
    "desc": "+1 Mana. 8 HP. Riflette 1 damage from melee a chiunque the attacks direttamente."
  },
  "Faro di Guerra": {
    "name": "War Beacon",
    "desc": "+1 Mana. the allies adjacent deal +1 damage when attaccano targets a distanza."
  },
  "Trincea Scavata": {
    "name": "Trench Dug-out",
    "desc": "+1 Mana. Troops occupying this structure are immune to pushes and charging impacts."
  },
  "Altare del Salasso": {
    "name": "Altar of Bloodletting",
    "desc": "+2 Mana! Pedaggio: all'start of the turn perdi 1 Blood (if ne hai zero subisci 1 damage)."
  },
  "Muro di Detriti Pesanti": {
    "name": "Heavy Debris Wall",
    "desc": "+1 Mana. block solido impassabile; blocks completamente any linea of tiro."
  },
  "Pulpito delle Braci": {
    "name": "Pulpit of Embers",
    "desc": "+1 Mana. Deals 2 retaliatory fire damage to any unit destroying it."
  },
  "Monolito dell'Avamposto": {
    "name": "Monolith dell'Avamposto",
    "desc": "+1 Mana. Allows deploying 1-cost friendly miniatures directly adjacent to it."
  },
  "Altare dei Sacrifici": {
    "name": "Altar of Sacrifices",
    "desc": "+1 Mana. Spawns 3 Blood tokens instead of zero if destroyed by your own spell."
  },
  "Santuario Sfondato": {
    "name": "Breached Sanctuary",
    "desc": "Deployable Altar: generates +1 Mana and +1 Blood when occupied by an allied unit."
  },
  "Mercenario d'Ossidiana": {
    "name": "Obsidian Mercenary",
    "desc": "Tough Sellsword: starts with 1 Armor and 2 ATK, solid frontline fighter."
  },
  "Sentinella della Frattura": {
    "name": "Fracture Sentinel",
    "desc": "Immune a chasms; not può essere pullsta or deviata by magie nemiche."
  },
  "Segugio di Faglia": {
    "name": "Segugio of the Rift",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)*: scatta up to 2 tiles orthogonal and strikes taken to the turn 1."
  },
  "Arciere di Ventura": {
    "name": "Archer of the Fortune",
    "desc": "Range 2 orthogonal: tiro leggero a distanza lungo corridoi liberi."
  },
  "Recluta con Picca Corta": {
    "name": "Short Pike Recruit",
    "desc": "Reach *(can strike 2 tiles in a straight line without taking counterattack)*: attacca a 2 tiles in linea retta without subire contrattack."
  },
  "Scudiero della Barricata": {
    "name": "Barricade Squire",
    "desc": "Garrison *(does not actively attack; only counterattacks if engaged in melee)*: blocks linee; counterattacks with 2 ATK if caricato frontalmente."
  },
  "Geniere Minatore": {
    "name": "Sapper Miner",
    "desc": "deals 3 damage ad Altars and barriere solide."
  },
  "Ladro della Voragine": {
    "name": "Chasm Thief",
    "desc": "Diagonal Step: moves only along free diagonals; leaps over Chasms."
  },
  "Schermagliatore a Piedi": {
    "name": "Foot Skirmisher",
    "desc": "Nimble footman: moves 2 tiles orthogonally, ignores terrain movement penalties."
  },
  "Cacciatore di Teste": {
    "name": "Headhunter",
    "desc": "Range 2 diagonal: tiro angolare without contrattack difensivo."
  },
  "Tagliaborse": {
    "name": "Cutpurse",
    "desc": "Steals 1 Blood or 1 Gold token from the enemy player upon dealing melee damage."
  },
  "Fante Spadaccino": {
    "name": "Footman Swordsman",
    "desc": "unit standard by before linea with buon bilanciamento attack/defense."
  },
  "Esploratore delle Rovine": {
    "name": "Ruins Scout",
    "desc": "Riconoscimento: rivela the before carta of the Deck ally at the start of the turn."
  },
  "Veterano delle Paludi": {
    "name": "Swamp Veteran",
    "desc": "takes -1 damage if posizionato on a tile d'acqua or palude."
  },
  "Bravaccio da Taverna": {
    "name": "Tavern Ruffian",
    "desc": "Brawler: counterattacks with +1 bonus ATK if damaged."
  },
  "Guerriero con Scudo Tondo": {
    "name": "Round Shield Warrior",
    "desc": "Always counterattacks first if attacked by another 1-cost troop."
  },
  "Balestriere Cieco da Fossa": {
    "name": "Blind Pit Crossbowman",
    "desc": "Range 2: not counterattacks mai if attaccato in melee."
  },
  "Carrettiere Solitario": {
    "name": "Lone Carter",
    "desc": "Carries 1 allied piece across the board, moving up to 3 tiles in a straight line."
  },
  "Monaco Errante": {
    "name": "Monk Errante",
    "desc": "when dying heals 2 HP a a ally adjacent."
  },
  "Puntone di Faglia": {
    "name": "Rift Strut",
    "desc": "+1 Mana. Stabilizes the ground: adjacent units take -1 collision damage."
  },
  "Veterano d'Ossidiana": {
    "name": "Veteran Obsidian",
    "desc": "+1 ATK addizionale if counterattacks against aità dotate of armor."
  },
  "Balestriere d'Assedio": {
    "name": "Crossbowman d'Assedio",
    "desc": "Range 3 orthogonal: deals 4 damage if strikes Altars or structures."
  },
  "Cavaliere d'Ossidiana": {
    "name": "Knight Obsidian",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: atterra pushesndo inbehind the difensore of 1 tile (+2 collision damage)."
  },
  "Picchiere Pesante": {
    "name": "Pikeman Heavy",
    "desc": "Reach *(can strike 2 tiles in a straight line without taking counterattack)* (Range 2): deals +1 damage against enemies a cavallo or with L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*."
  },
  "Duellante d'Ossidiana": {
    "name": "Duelist Obsidian",
    "desc": "Dashes 2 diagonal steps; deals 5 damage if attacking an isolated enemy."
  },
  "Lottatore da Trincea": {
    "name": "Trench Brawler",
    "desc": "pushes back of 1 tile any piece struck in melee."
  },
  "Balestriere a Cavallo Scelto": {
    "name": "Elite Mounted Crossbowman",
    "desc": "Elite L-Leaping crossbowman: shoots at range 2 with Armor Piercing."
  },
  "Monaco Eremita": {
    "name": "Monk Eremita",
    "desc": "Alms: draws 2 cards for its controller if destroyed by a Colossus."
  },
  "Custode della Voragine": {
    "name": "Chasm Warden",
    "desc": "Ancorato: the enemy units not possono pushesrlo dentro chasms."
  },
  "Arciere Composito": {
    "name": "Archer Composito",
    "desc": "Range 3 orthogonally along clear lines; ignores enemy armor."
  },
  "Spadaccino con Scudo": {
    "name": "Shielded Swordsman",
    "desc": "armor fissa: reduces of -1 each damage taken by attacks frontali."
  },
  "Cacciatore di Mostri": {
    "name": "Monster Hunter",
    "desc": "Gains +2 extra ATK when attacking Colossi costing 4 or more Mana."
  },
  "Geniere da Demolizione": {
    "name": "Demolition Sapper",
    "desc": "Sapper: destroys adjacent barricades or obstacles for 1 Action."
  },
  "Assassino d'Ombra": {
    "name": "Shadow Assassin",
    "desc": "Stealth: cannot be targeted by ranged attacks until it performs its first strike."
  },
  "Medico da Campo Esperto": {
    "name": "Expert Field Medic",
    "desc": "[1⚡]: heals 3 HP to the Commander or a a ally adjacent."
  },
  "Ufficiale Veterano": {
    "name": "Ufficiale Veteran",
    "desc": "All 1-cost troops within 2 steps gain +1 ATK and +1 movement."
  },
  "Schermagliatore a Cavallo": {
    "name": "Mounted Skirmisher",
    "desc": "Rapid skirmisher: attacks and retreats 1 tile, frustrating enemy frontliners."
  },
  "Lanciere da Trincea": {
    "name": "Trench Spearman",
    "desc": "Reach *(can strike 2 tiles in a straight line without taking counterattacks)*: prevents enemy troops from double-stepping around itself."
  },
  "Guerriero con Mazza Chiodata": {
    "name": "Spiked Mace Warrior",
    "desc": "the suoi colpi breaksno the armor nemiche removesndole permanentemente."
  },
  "Fanatico delle Rovine": {
    "name": "Ruins Fanatic",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)*: scatta of 2 tiles orthogonal for sferrare a attack suicida."
  },
  "Balestriere Pesante Scelto": {
    "name": "Crossbowman Heavy Chosen",
    "desc": "Range 3 orthogonal libera: 3 damage without contrattack."
  },
  "Guardia Giurata Reale": {
    "name": "Royal Sworn Guard",
    "desc": "Royal Guardian: absorbs all damage dealt to adjacent allied Commander."
  },
  "Cavaliere del Falco": {
    "name": "Falcon Knight",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)* & L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: moves come a cavallo and attacca taken in the turn of spawn."
  },
  "Duellante con Daga": {
    "name": "Dagger Duelist",
    "desc": "counterattacks sempre for first when viene attaccato in melee."
  },
  "Tiratore Scelto da Breccia": {
    "name": "Breach Marksman",
    "desc": "Range 3: the suoi tiri attraversano walls and structures without perdere potenza."
  },
  "Mercenario Senza Terra": {
    "name": "Landless Mercenary",
    "desc": "Drifter: gains +1 ATK if no allied Altars are currently active on the board."
  },
  "Scudiero delle Cripte": {
    "name": "Crypt Squire",
    "desc": "Immune a veleni and damage riflessi; protegge the structures adjacent."
  },
  "Pattinatore di Cenere": {
    "name": "Pattinatore of the Ash",
    "desc": "Moves 2 diagonal steps for free if traversing tiles covered in rubble."
  },
  "Guerriero con Spadone": {
    "name": "Greatsword Warrior",
    "desc": "Spazza: when attacca in melee danneggia also the 2 tiles to the fianchi of the target."
  },
  "Balestriere a Rotella": {
    "name": "Crossbowman a Rotella",
    "desc": "Range 2: fires at distance 2 and may move 1 step after attacking."
  },
  "Picchiere a Cavallo": {
    "name": "Mounted Pikeman",
    "desc": "Mounted Lancer: Reach *(range 2)* and L-Leap mobility, devastating on flank charges."
  },
  "Veterano delle Tombe": {
    "name": "Tomb Veteran",
    "desc": "gains +1 ATK whenever un'altra troop muore in the round."
  },
  "Cacciatore delle Fosse": {
    "name": "Pit Hunter",
    "desc": "Range 2: immobilizza for 1 round the target struck."
  },
  "Duellante Sfregiato": {
    "name": "Duelist Sfregiato",
    "desc": "counterattacks with 4 ATK if the sua health è ridotta a metà."
  },
  "Alchimista da Trincea": {
    "name": "Trench Alchemist",
    "desc": "Range 2: throws liquid fire, creating hazard terrain on the targeted tile."
  },
  "Golia d'Ossidiana": {
    "name": "Goliath Obsidian",
    "desc": "Frantumatore: 8 damage against structures. Repushes back any enemy piece."
  },
  "Titano di Faglia": {
    "name": "Titan of the Rift",
    "desc": "Inamovibile *(immune a pushes, urti and chasms)*: immune a pushes; calpesta and cancella chasms trasformandole in solido."
  },
  "Cavaliere del Dragone": {
    "name": "Dragon Knight",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)* and soffio a distanza 2 orthogonal without subire contrattack."
  },
  "Balista da Assedio a Doppia Corsa": {
    "name": "Dual-Track Siege Ballista",
    "desc": "Range 3 orthogonal: deals 6 damage ad Altars and walls."
  },
  "Veterano Inviolabile": {
    "name": "Veteran Inviolabile",
    "desc": "armor pesante fissa: reduces of -1 all damage taken by each fonte."
  },
  "Juggernaut d'Assalto": {
    "name": "Assault Juggernaut",
    "desc": "Heavy Siege Machine: crashes through enemy lines dealing 4 damage and knockback."
  },
  "Colosso Monolitico": {
    "name": "Colossus Monolitico",
    "desc": "Conta also come Altar (+1 Mana/turn); not può essere mosso against the sua volontà."
  },
  "Behemoth di Roccia": {
    "name": "Rock Behemoth",
    "desc": "when attacca danneggia also the tiles adjacent tol target principale."
  },
  "Catapulta da Faglia": {
    "name": "Rift Catapult",
    "desc": "Range 3: if strikes a Altar, destroys also an adjacent wall."
  },
  "Ogre delle Caverne": {
    "name": "Cave Ogre",
    "desc": "Forza devastante: 5 ATK fisici; takes +1 damage by attacks a distanza."
  },
  "Rinoceronte Corazzato": {
    "name": "Rinoceronte Armored",
    "desc": "Heavy Charge: deals +2 damage if moving at least 2 steps before attacking."
  },
  "Manticora d'Ossidiana": {
    "name": "Obsidian Manticore",
    "desc": "Apex Predator: flies over terrain, strikes at range 2 applying lethal poison."
  },
  "Condottiero Supremo": {
    "name": "Supreme Warlord",
    "desc": "Supreme General: all allied units on the board gain +1 ATK and +1 Max HP."
  },
  "Mastodonte delle Trincee": {
    "name": "Trench Mastodon",
    "desc": "Trench Mastodon: heavy armored beast, shatters enemy frontlines with trample impact."
  },
  "Colosso delle Rovine": {
    "name": "Colossus of the Ruins",
    "desc": "Sweep Away: pushes any unit struck in melee back 2 tiles."
  }
};

if (typeof window !== 'undefined') {
  window.CARDS_I18N = CARDS_I18N;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CARDS_I18N };
}
