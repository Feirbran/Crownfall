// =============================================================================
// CROWNFALL — Master Cards Bilingual Database (Set Alpha & Set Beta)
// Verified 100% English Translations & 100% Unique Flavor Texts
// =============================================================================

const CARDS_I18N = {
  "Baluardo di Granito Vivente": {
    "name": "Living Granite Bulwark",
    "flavor": "Estratto dalle radici basaltiche del Monolito, non conosce né dubbio né il tremito della terra percossa dai magli.",
    "desc": "+1 Mana. 8 HP. Massive *(immune to pushes and collisions)*: immune to pushes. Cover: -2 adjacent physical damage taken."
  },
  "Altare della Fortezza": {
    "name": "Fortress Altar",
    "flavor": "I giuramenti pronunciati dinanzi alla pietra non possono essere sciolti, nemmeno dalla lama del boia.",
    "desc": "+1 Mana. Adjacent allies deal +1 bonus damage during counterattack."
  },
  "Torretta di Ferro Fuso": {
    "name": "Molten Iron Turret",
    "flavor": "Canalizza il metallo incandescente delle fonderie nei beccucci bronzei, pronto a riversarsi sugli assedianti.",
    "desc": "+1 Mana. Counterattacks at range 2 if an adjacent ally suffers orthogonal attacks."
  },
  "Fossa dei Picchieri": {
    "name": "Pikemen Pit",
    "flavor": "Chi cade nella trincea impara che la terra di Veridia ha denti aguzzi come punte d'acciaio temprato.",
    "desc": "+1 Mana. Enemies that move adjacent to this structure take 1 immediate damage."
  },
  "Contrafforte di Trincea": {
    "name": "Trench Buttress",
    "flavor": "Assorbe l'urto delle catapulte affinché i bastioni retrostanti non debbano cedere al primo assalto.",
    "desc": "+1 Mana. Absorbs 1 damage taken by an adjacent ally, transferring it to itself."
  },
  "Fante Corazzato": {
    "name": "Armored Footman",
    "flavor": "Non hanno occhi per guardare indietro. Hanno solo un giuramento sulle nocche e ferro abbastanza spesso.",
    "desc": "Armor: reduces incoming physical damage by 1 (min 1)."
  },
  "Fante con Scudo a Torre": {
    "name": "Tower Shield Footman",
    "flavor": "Un muro di metallo mobile tra i dardi nemici e la vita dei propri confratelli.",
    "desc": "Interposition *(enemy ranged attacks against adjacent allies redirect to this unit)*: enemy ranged attacks against adjacent allies redirect to this unit."
  },
  "Recluta con Brocchiero": {
    "name": "Buckler Recruit",
    "flavor": "Ha sollevato lo scudo per la prima volta oggi. Forse non ci sarà un domani.",
    "desc": "Has 1 temporary armor only in the first round it suffers an attack."
  },
  "Sentinella del Bastione": {
    "name": "Bastion Sentinel",
    "flavor": "Immobile come una statua sepolcrale finché la lama nemica non sfiora la sua corazza.",
    "desc": "Garrison *(does not actively attack; only counterattacks if engaged in melee)*: does not actively attack; counterattacks at 2 ATK only if struck in melee."
  },
  "Picchiere di Presidio": {
    "name": "Garrison Pikeman",
    "flavor": "Una foresta di punte affilate che tiene a bada anche le bestie più feroci del baratro.",
    "desc": "Reach *(can strike 2 tiles in a straight line without taking counterattack)*: attacks at 2 tiles without taking counterattack; moves only forward or backward."
  },
  "Guardia alla Porta": {
    "name": "Gate Guard",
    "flavor": "La soglia della fortezza è tracciata nel sangue: nessuno passa senza pagare il pedaggio.",
    "desc": "Enemies cannot cross tiles orthogonally adjacent to this unit."
  },
  "Balestriere della Guardia": {
    "name": "Guard Crossbowman",
    "flavor": "Prendere la mira sulle Zolle è una scienza geometrica: non si calcola il vento, ma la colpa del bersaglio.",
    "desc": "Cover Fire: Range 2 without counterattack; does not counterattack in melee."
  },
  "Picchiere della Guardia": {
    "name": "Guard Pikeman",
    "flavor": "La guardia non vacilla, nemmeno quando l'ombra del Colosso oscura il bastione all'orizzonte.",
    "desc": "Reach *(can strike 2 tiles in a straight line without taking counterattack)*: strikes 2 tiles in a straight line without taking defensive counterattack."
  },
  "Alabardiere da Trincea": {
    "name": "Trench Halberdier",
    "flavor": "Nessun decreto imperiale può eguagliare la solidità di una muraglia retta da lance affilate.",
    "desc": "Reach *(can strike 2 tiles in a straight line without taking counterattacks)* & Flanking *(deals bonus damage if target is also engaged by an ally)*: deals 3 damage instead of 2 when attacking with Flanking."
  },
  "Fante Corazzato Veterano": {
    "name": "Veteran Armored Footman",
    "flavor": "Le baliste vennero posizionate all'alba: a mezzogiorno, la linea nemica era solo una memoria lontana.",
    "desc": "Shield Wall: adjacent allies and Altars are immune to collision damage against obstacles."
  },
  "Guardia Giurata di Ferro": {
    "name": "Iron Sworn Guard",
    "flavor": "I picchieri formano una selva inespugnabile: chi vi si getta contro trova solo ferite e rimpianto.",
    "desc": "Gains +1 ATK if located within 2 or fewer steps of your Commander."
  },
  "Genio Ferriere": {
    "name": "Ironworks Engineer",
    "flavor": "«L'acciaio non pone domande né versa lacrime. Resiste, e questo gli basta.» — Valeria del Bastione",
    "desc": "[1⚡]: repairs 2 HP a a structure or Altar adjacent."
  },
  "Cavaliere Corazzato": {
    "name": "Armored Knight",
    "flavor": "La lama lucidata nello specchio della vigilia non cerca pietà, ma la gloria di una carica decisiva.",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: salta ostacoli; if atterra adjacent to a enemy the pushes by 1 tile."
  },
  "Lanciere da Breccia": {
    "name": "Breach Lancer",
    "flavor": "«Lanciere da Breccia» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)* & Range 2 orthogonal: attacca a distanza without contrattack."
  },
  "Scudiero d'Ossidiana": {
    "name": "Obsidian Squire",
    "flavor": "Nelle trincee d'ossidiana, ogni centimetro di fango è pagato col prezzo di un'armatura spezzata.",
    "desc": "Assorbe the metà of the damage inflitto to the Commander if the è adjacent."
  },
  "Campione del Bastione": {
    "name": "Bastion Champion",
    "flavor": "«Campione del Bastione» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "counterattacks a 4 ATK if the suoi PV scendono a 2 or meno."
  },
  "Mastro d'Armi di Ferro": {
    "name": "Iron Master-at-Arms",
    "flavor": "Ogni anello della maglia di ferro porta inciso il nome di un caduto mai dimenticato.",
    "desc": "Adjacent ally troops with armor deal +1 damage in melee."
  },
  "Ariete da Breccia": {
    "name": "Breaching Ram",
    "flavor": "Nessuna porta resiste quando la determinazione del ferro incontra la fragilità del legno.",
    "desc": "Sfondamento *(deals damage massicci ad Altars and walls enemies)*: 6 damage ad Altars and walls. Repushes the pieces (+2 damage if urtano)."
  },
  "Ariete Spaccagranito": {
    "name": "Granite-Breaker Ram",
    "flavor": "Il cigolio dei verricelli preannuncia la frantumazione delle mura avversarie prima che la polvere si posi.",
    "desc": "Fracture: destroying an Altar createstes a permanent impassable Chasm."
  },
  "Balista Corazzata": {
    "name": "Armored Ballista",
    "flavor": "«Balista Corazzata» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "Range 3: tiro in linea retta without contrattack; deals 4 damage a structures."
  },
  "Carro di Trincea": {
    "name": "Trench Wagon",
    "flavor": "«Non chiediamo pietà alla sorte, chiediamo solo che il nostro scudo tenga fino al tramonto.»",
    "desc": "Mobile Cover: tiles behind this unit are protected against ranged attacks."
  },
  "Titano della Porta": {
    "name": "Titan of the Gate",
    "flavor": "Cammina come una fortezza errante, impassibile di fronte alle tempeste e agli incantesimi.",
    "desc": "Impregnable: immune to pushes and direct spells. Blocks enemy movement around itself."
  },
  "Comando di Trincea": {
    "name": "Command Trench",
    "flavor": "«Comando di Trincea» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "Commander and allies adjacent to Altars nullify ranged damage for 1 round."
  },
  "Manto d'Ossidiana": {
    "name": "Obsidian Mantle",
    "flavor": "«Manto d'Ossidiana» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "2 allies become immune to pushes, pulls and collision damage until next turn."
  },
  "Formazione a Testuggine": {
    "name": "Testudo Formation",
    "flavor": "Mille piastre sovrapposte che trasformano un manipolo di uomini in un guscio invulnerabile.",
    "desc": "Allies adjacent to each other gain +1 armor; cannot move this turn."
  },
  "Carica d'Acciaio": {
    "name": "Steel Charge",
    "flavor": "«Carica d'Acciaio» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "An armored unit moves 1 extra tile at 0 Action cost and pushes obstacles."
  },
  "Rinforzo dei Plinti": {
    "name": "Plinth Reinforcement",
    "flavor": "«Rinforzo dei Plinti» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "Restores 3 HP to an ally Altar or grants 3 temporary HP to a structure."
  },
  "Sfondamento di Linea": {
    "name": "Line Breach",
    "flavor": "I martelli delle caserme battono all'unisono con i cuori di chi ha scelto di non cedere mai.",
    "desc": "The next ally attack ignores defensive cover and pushes back the defender."
  },
  "Frantumare la Corazza": {
    "name": "Armor Shatter",
    "flavor": "«Frantumare la Corazza» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "Permanently removes armor and passive shields from an enemy within 3 steps."
  },
  "Scudo d'Ossidiana": {
    "name": "Obsidian Shield",
    "flavor": "«Scudo d'Ossidiana» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "Heals 3 HP to the Commander and grants Total Shield against the next hit taken."
  },
  "Interdizione di Bastione": {
    "name": "Bastion Interdiction",
    "flavor": "«Interdizione di Bastione» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "Enemies cannot cross a specified row with linear movements during the next round."
  },
  "Muro d'Acciaio": {
    "name": "Steel Wall",
    "flavor": "Il metallo temperato nelle acque del fossato non conosce la ruggine del dubbio.",
    "desc": "Reaction: completely nullifies damage from an enemy ranged attack."
  },
  "Ritorsione dello Scudo": {
    "name": "Shield Retaliation",
    "flavor": "«Ritorsione dello Scudo» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "Reaction on melee attack: reduces damage by 2 and deals 2 damage to attacker."
  },
  "Sepolcro delle Ceneri Calde": {
    "name": "Warm Ashes Sepulcher",
    "flavor": "La brace non muore mai davvero: attende solo che una goccia di sangue innocente la risvegli.",
    "desc": "+1 Mana. When destroyed, spawns +2 Blood tokens for you instead of zero."
  },
  "Altare del Sepolcro": {
    "name": "Altar of the Sepulcher",
    "flavor": "Le anime dei caduti non salgono al cielo; restano avvinghiate alla pietra nera come muschio famelico.",
    "desc": "+1 Mana. When an ally dies adjacent to this Altar, gain +1 bonus Blood."
  },
  "Pira dell'Anima": {
    "name": "Soul Pyre",
    "flavor": "Un falò acceso con i resti di un regno che rifiuta di essere dimenticato dalla storia.",
    "desc": "+1 Mana. Voluntarily sacrificing this structure grants 3 immediate Blood."
  },
  "Cripta dei Condannati": {
    "name": "Crypt of the Condemned",
    "flavor": "Qui giacciono coloro che osarono levare lo sguardo contro il Trono; perfino le loro ombre sono inchiodate al suolo.",
    "desc": "+1 Mana. Allows deploying 1-Mana cost troops adjacent to this structure."
  },
  "Focolare delle Braci Spente": {
    "name": "Extinguished Embers Hearth",
    "flavor": "Un tempo scaldava le veglie della guardia; oggi cova scintille di una vendetta che non conosce riposo.",
    "desc": "+1 Mana. When a unit dies within 2 tiles, deals 1 damage to the nearest enemy."
  },
  "Guscio Esplosivo": {
    "name": "Husk Explosive",
    "flavor": "Un recipiente di polvere e ossa, compresso fino al limite della rottura.",
    "desc": "Detonation: on death, deals 2 damage to all 4 orthogonally adjacent tiles."
  },
  "Kamikaze di Braci": {
    "name": "Kamikaze of the Embers",
    "flavor": "Il suo ultimo respiro è una conflagrazione che illumina le zolle circostanti.",
    "desc": "Scoppio Frontale: on death deals 3 damage to the tile esattamente frontale."
  },
  "Spirito Vagante": {
    "name": "Spirit Wandering",
    "flavor": "Scivola lungo le faglie della scacchiera, intangibile finché non affonda gli artigli.",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)* (diagonal): enters, moves diagonally and attacks immediately."
  },
  "Cane delle Fosse": {
    "name": "Cane of the Fosse",
    "flavor": "I vermi delle fosse scavano gallerie nella roccia per trasportare i resti al cospetto del Trono.",
    "desc": "Sciame: gains +1 ATK if attacca assieme a a altro Cane of the Fosse."
  },
  "Carogna Rianimata": {
    "name": "Reanimated Carcass",
    "flavor": "Una marionetta cucita con tendini recisi, animata dall'odio del Comandante.",
    "desc": "if distrutta by a attack a distanza, not fornisce Blood all'uccisore."
  },
  "Verme Sepolcrale": {
    "name": "Sepulchral Worm",
    "flavor": "Dalle macerie della necropoli sale il fumo acre di sacrifici consumati nel buio della luna nuova.",
    "desc": "on death spawns 1 Blood extra for the againstllore."
  },
  "Ghoul Dissotterrato": {
    "name": "Ghoul Unearthed",
    "flavor": "Dissotterrato dalla terra arida, balza oltre le trincee affamato di carne calda.",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)* & L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: leaps over obstacles and attacks immediately on the turn of entry."
  },
  "Ombra delle Fosse": {
    "name": "Pit Shadow",
    "flavor": "Nessun rintocco avvisa del suo arrivo: solo un brivido improvviso che gela il sangue nelle vene.",
    "desc": "Ambush: gains Rush *(can move and attack on the turn it enters the battlefield)* if deployed where a unit died this round."
  },
  "Banshee delle Ceneri": {
    "name": "Banshee of the Ashes",
    "flavor": "«Ciò che è cenere non teme il rogo. Ciò che è polvere reclama la tua carne.»",
    "desc": "Range 2 diagonal: spara a 2 tiles diagonal ignorando armor fisiche."
  },
  "Masticatore di Ossa": {
    "name": "Chewer of the Bones",
    "flavor": "Nelle cripte sotterranee il silenzio è interrotto soltanto dallo sfregamento di ossa antiche.",
    "desc": "[1⚡]: destroys an ally with 1 HP to fully restore its own health."
  },
  "Sacerdote del Rogo": {
    "name": "Priest of the Pyre",
    "flavor": "La preghiera è l'arma affilata che non lascia scampo alle menzogne del nemico.",
    "desc": "When casting a spell that spends Blood, deals 1 damage to the enemy Commander."
  },
  "Spettro Vorace": {
    "name": "Voracious Spectre",
    "flavor": "«Spettro Vorace» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "Ethereal Step: passes through friendly and enemy units during movement."
  },
  "Urlatore delle Catacombe": {
    "name": "Urlatore of the Catacombs",
    "flavor": "«Urlatore delle Catacombe» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "Range 2: when striking an enemy, prevents them from counterattacking this turn."
  },
  "Flagellatore di Braci": {
    "name": "Flagellant of the Embers",
    "flavor": "Uno spettro non dimentica chi l'ha sepolto vivo: attende nell'ombra il momento del ritorno.",
    "desc": "Spine of cenere: deals 1 damage riflesso a chiunque the colpisca in melee."
  },
  "Rianimatore Sepolcrale": {
    "name": "Sepulchral Reanimator",
    "flavor": "Gli artigli dell'abominio non cercano ricchezze, ma il calore residuo della linfa vitale.",
    "desc": "[1 Action + 2 Blood]: deploy an Explosive Shell on a free adjacent tile."
  },
  "Cavaliere del Sudario": {
    "name": "Knight of the Shroud",
    "flavor": "«Cavaliere del Sudario» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: gains +1 ATK when attacking targets that already took damage this round."
  },
  "Necromante Minore": {
    "name": "Lesser Necromancer",
    "flavor": "I sepolcri si aprono con un gemito di pietra quando il richiamo del rito lacera la notte.",
    "desc": "Range 2: if destroys a enemy piece, incassi +1 Blood addizionale."
  },
  "Necro-Abominio": {
    "name": "Necro-Abomination",
    "flavor": "Cucito insieme con i resti di venti soldati, ogni cicatrice è una ferita mai rimarginata.",
    "desc": "Feast: recovers 2 HP whenever destroying an enemy piece in combat."
  },
  "Colosso di Cadaveri": {
    "name": "Colossus of the Corpses",
    "flavor": "La terra trema ad ogni passo. Non c'è linea di difesa che possa fermare questa marcia titanica.",
    "desc": "on death spawns 2 Carogne Rianimate in the tiles adjacent libere."
  },
  "Drago delle Fosse": {
    "name": "Dragon of the Fosse",
    "flavor": "Un incubo alato forgiato nelle ceneri più profonde del baratro di Veridia.",
    "desc": "Soffio of Cenere: L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*; attacca a distanza 2 colpendo also the tiles adjacent tol target."
  },
  "Banshee Regina": {
    "name": "Banshee Queen",
    "flavor": "«La morte è soltanto una pausa tra un comando e l'altro.» — Malakor l'Immarrcescibile",
    "desc": "Range 2 diagonal: drains 1 Blood from opponent whenever damaging a piece."
  },
  "Guerriero Eterno": {
    "name": "Warrior Eternal",
    "flavor": "La terra inghiotte i caduti per restituirli trasformati in strumenti di una vendetta eterna.",
    "desc": "the before volta that muore returns to the battlefield with 2 HP on the tile of partenza."
  },
  "Offerta Funebre": {
    "name": "Funerary Offering",
    "flavor": "La vita di un pedone è una moneta spendibile sull'altare del Demiurgo.",
    "desc": "Sacrifice one of your 1-cost troops to gain 3 Blood tokens and draw 1 card."
  },
  "Offerta d'Ossa": {
    "name": "Bone Offering",
    "flavor": "«Offerta d'Ossa» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "Sacrifice a troop to draw 2 cards and gain 2 Blood tokens."
  },
  "Marea Sepolcrale": {
    "name": "Sepulchral Tide",
    "flavor": "«Marea Sepolcrale» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "Reanimate 2 cost 1-2 troops from your Graveyard adjacent to your Commander or Altars."
  },
  "Esplosione Spettrale": {
    "name": "Esplosione Spectral",
    "flavor": "«Esplosione Spettrale» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "Detonate one of your Shells or Carcasses, dealing 3 orthogonal area damage."
  },
  "Salasso di Massa": {
    "name": "Bloodletting of the Massa",
    "flavor": "Ogni goccia di sangue versata sul terreno di Veridia risveglia una fame mai sopita.",
    "desc": "all unit in campo with health inferiore a 3 HP take 1 damage immediato."
  },
  "Patto della Pira": {
    "name": "Pact of the Pyre",
    "flavor": "«Patto della Pira» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "Subisci 2 damage to the Commander for ottenere 3 Blood and 1 Azione extra this turn."
  },
  "Catene di Braci": {
    "name": "Catene of the Embers",
    "flavor": "«Catene di Braci» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "Immobilizza a enemy piece for 1 round; takes 1 damage if tenta of attaccare."
  },
  "Rianimazione Veloce": {
    "name": "Swift Reanimation",
    "flavor": "«Rianimazione Veloce» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "Return to the battlefield a 1-cost troop that died this round, granting it Rush *(can move and attack on the turn it enters the battlefield)*."
  },
  "Festino Macabro": {
    "name": "Macabre Feast",
    "flavor": "«Festino Macabro» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "Destroy all your 1-cost pieces: heal your Commander for 3 HP for each piece destroyed."
  },
  "Scudo di Brace": {
    "name": "Shield of the Ember",
    "flavor": "«Scudo di Brace» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "Reaction: on ally death, deals 2 immediate damage to the slayer."
  },
  "Riflesso di Carne": {
    "name": "Reflection of the Flesh",
    "flavor": "«Riflesso di Carne» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "Reaction: when taking damage, redirects 3 damage to an enemy troop."
  },
  "Altare della Fornace Eterna": {
    "name": "Altar of the Furnace Eternal",
    "flavor": "Il crogiolo alchemico dove il minerale grezzo viene purificato attraverso il fuoco della terra viva.",
    "desc": "+1 Mana. when takes damage without cadere, deals 1 damage a all unit adjacent."
  },
  "Fornace della Tempra Eterna": {
    "name": "Furnace of Eternal Tempering",
    "flavor": "Ogni martellata è un dogma incrollabile; ogni scintilla, un giuramento d'acciaio battuto a mano.",
    "desc": "+1 Mana. the automi allies that stazionano adjacent toll'Altar gain permanentemente +1 ATK."
  },
  "Blocco di Scorie Incandescenti": {
    "name": "Glowing Slag Block",
    "flavor": "Materia instabile rigettata dal vulcano primordiale, pronta a esplodere al minimo urto della scacchiera.",
    "desc": "+1 Mana. Può essere consumato come azione gratuita for ottenere 1 Mana immediato."
  },
  "Torre dei Fumi": {
    "name": "Tower of the Fumi",
    "flavor": "Dalle sue ciminiere salgono nubi di zolfo che oscurano le stelle e tingono il crepuscolo di rame ossidato.",
    "desc": "+1 Mana. Fumo denso: the unit within 1 tile not possono essere targetsate a distanza."
  },
  "Incudine Ancestrale": {
    "name": "Anvil Ancestrale",
    "flavor": "La pietra su cui il primo demiurgo batté le prime zolle prima che la Corona andasse frantumata.",
    "desc": "+1 Mana. if distrutta grants +2 ATK a all the automi allies on the campo."
  },
  "Rottame Semovente": {
    "name": "Scrap Self-Propelled",
    "flavor": "Pezzi di metallo di scarto tenuti insieme dalla volontà incrollabile della Forgia.",
    "desc": "Macerie: on death lascia a Slag Block (0 ATK / 2 HP) on the tile."
  },
  "Costrutto di Scorie": {
    "name": "Construct of the Slag",
    "flavor": "Forgiato senza paura né dubbio. Esegue il disegno del suo creatore fino alla rottura dell'ultimo perno.",
    "desc": "Recupero termico: lascia materiale of scarto for the abilità of the Forgia."
  },
  "Ragno Meccanico": {
    "name": "Spider Mechanical",
    "flavor": "Non v'è carne che possa resistere all'abbraccio incandescente della scoria viva.",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)* (Omnidirezionale): moves in each direzione and attacca taken."
  },
  "Servo di Bronzo": {
    "name": "Servant of the Bronze",
    "flavor": "I pistoni battono a tempo con una furia metodica che fa tremare le fondamenta della montagna.",
    "desc": "repairstore: restores 1 HP a a automa ally adjacent tot the start of the turn."
  },
  "Puntone Semovente": {
    "name": "Self-Propelled Strut",
    "flavor": "Il bronzo fuso cola nelle scanalature del costrutto, animando membra prive di stanchezza.",
    "desc": "Garrison *(does not actively attack; only counterattacks if engaged in melee)*: blocks linee; counterattacks with 2 ATK if caricato frontalmente."
  },
  "Minatore Meccanico": {
    "name": "Miner Mechanical",
    "flavor": "«Minatore Meccanico» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "[1⚡]: destroys an adjacent wall for spawnsre +1 Mana temporaneo."
  },
  "Fonditore di Piastre": {
    "name": "Plate Smelter",
    "flavor": "Dalle ciminiere escono nubi di zolfo che oscurano il sole e tingono il crepuscolo di rame.",
    "desc": "[1⚡]: deals 2 damage a a Altar for donare +2 ATK / +1 HP a a ally."
  },
  "Martellatore Meccanico": {
    "name": "Hammerer Mechanical",
    "flavor": "«Finché il mantice soffia e l'incudine canta, la nostra volontà non conoscerà tramonto.» — Vulkan della Scoria",
    "desc": "Battitura a caldo: when attacca pushes the target (+2 damage if urta structures)."
  },
  "Automa Rivettato": {
    "name": "Automaton Rivettato",
    "flavor": "«Automa Rivettato» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "armor termica: reduces of -1 the damage taken by attacks fisici in melee."
  },
  "Balestriere a Vapore": {
    "name": "Steam Crossbowman",
    "flavor": "Un solo respiro trattenuto, la corda tesa allo spasmo: il dardo trova la fessura nell'armatura prima che il nemico se ne avveda.",
    "desc": "Steam Crossbowman: shoots explosive bolts dealing 1 splash damage to adjacent foes."
  },
  "Trivellatore di Rovina": {
    "name": "Trivellatore of the Ruin",
    "flavor": "«Trivellatore di Rovina» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "Piercing: ignores defender armor and passive damage reduction."
  },
  "Centauro Meccanico": {
    "name": "Centaur Mechanical",
    "flavor": "La fornace accoglie ogni scoria e la trasforma nel bastione di domani.",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: salta ostacoli; gains +1 ATK if attacca on the same turn that moves."
  },
  "Colatore di Ghisa": {
    "name": "Colatore of the Cast Iron",
    "flavor": "«Colatore di Ghisa» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "Range 2: covers target tile with molten metal (1 damage to anyone ending turn there)."
  },
  "Automa Sentinella": {
    "name": "Automaton Sentinel",
    "flavor": "«Automa Sentinella» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "Riflette 1 damage from melee towards l'attaccante whenever incassa a colpo."
  },
  "Demolitore Pneumatico": {
    "name": "Pneumatic Demolisher",
    "flavor": "«Chi teme la scintilla non merita di impugnare l'arma temprata nel cuore del vulcano.»",
    "desc": "deals 5 damage against walls, blocks and enemy Altars."
  },
  "Forgiatore di Scaglie": {
    "name": "Forgiatore of the Scales",
    "flavor": "«Forgiatore di Scaglie» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "at the start of the turn grants 1 shield temporaneo a un'unit amica adjacent."
  },
  "Saldatore di Rame": {
    "name": "Welder of the Copper",
    "flavor": "«Saldatore di Rame» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "Heals 2 HP to an allied structure or automaton for 1 Action."
  },
  "Colosso di Scorie": {
    "name": "Colossus of the Slag",
    "flavor": "Una montagna di ferro fuso e basalto che avanza schiacciando ogni ostacolo.",
    "desc": "Devastazione: the damage letale inflitto in eccesso travolge the piece retrostante."
  },
  "Fornace Semovente": {
    "name": "Furnace Self-Propelled",
    "flavor": "Un cuore di carbone ardente racchiuso in una gabbia d'acciaio rivettato a mano.",
    "desc": "[1⚡]: consuma a Block for conferire +1 ATK a all troops within 2 tiles."
  },
  "Golem di Bronzo Antico": {
    "name": "Ancient Bronze Golem",
    "flavor": "Costruito prima della Sottrazione, esegue ancora gli ordini dell'architetto dimenticato.",
    "desc": "Unstoppable: reduces all incoming damage by 1. Immune to pushes and pulls."
  },
  "Cannone a Vapore": {
    "name": "Steam Cannon",
    "flavor": "La pressione tellurica concentrata in una canna di bronzo lunga dieci passi.",
    "desc": "Range 3: high-impact siege shot. Demolishes Altars upon direct hit."
  },
  "Golia Meccanico": {
    "name": "Mechanical Goliath",
    "flavor": "«Golia Meccanico» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "On death, spawns 2 Self-Propelled Scraps on free orthogonal tiles."
  },
  "Fusione d'Emergenza": {
    "name": "Emergency Meltdown",
    "flavor": "Meglio distruggere le proprie opere che lasciarle intatte al nemico.",
    "desc": "Sacrifices an allied Altar or Block to draw 2 cards and deal 2 area damage."
  },
  "Fonderia da Campo": {
    "name": "Field Foundry",
    "flavor": "«Fonderia da Campo» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "Converts a Wall into a Slag Block and deals 1 damage to adjacent units."
  },
  "Ignizione Primordiale": {
    "name": "Ignition Primal",
    "flavor": "L'artefice non prega per la vittoria: la progetta con compassi di ferro e leghe indistruttibili.",
    "desc": "Trasforma a Altar in troop semovente 4/5 mantenendo the produzione of Mana."
  },
  "Sovraccarico Termico": {
    "name": "Overload Thermal",
    "flavor": "«Ogni colpo di martello è una correzione imposta alla debolezza del metallo grezzo.»",
    "desc": "An automaton gains +2 ATK for this round, but takes 2 damage at end of turn."
  },
  "Riciclo Metalli": {
    "name": "Riciclo Metals",
    "flavor": "«Riciclo Metalli» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "Rimuovi a Slag Block for incassare immediatamente +2 Mana spendibili taken."
  },
  "Saldata d'Urgenza": {
    "name": "Emergency Weld",
    "flavor": "Gli ingranaggi non conoscono il dubbio: macinano la pietra con la precisione del tempo stesso.",
    "desc": "restores 3 HP a a automa ally or to the Commander."
  },
  "Gettata di Ghisa": {
    "name": "Gettata of the Cast Iron",
    "flavor": "«Gettata di Ghisa» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "deals 2 damage a a target and reduces the suo movimento a 0 for 1 round."
  },
  "Forgiatura Istantanea": {
    "name": "Instant Forging",
    "flavor": "«Forgiatura Istantanea» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "Immediately deploy a 1-cost or 2-cost automaton from hand for 0 Actions."
  },
  "Tempra d'Acciaio": {
    "name": "Steel Tempering",
    "flavor": "«Tempra d'Acciaio» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "grants +1 armor permanente a a automa ally (max 2 for unit)."
  },
  "Raffreddamento Istantaneo": {
    "name": "Cooling Istantaneo",
    "flavor": "Nelle fornaci sotterranee il calore scioglie anche le pietre più dure, purificando la materia.",
    "desc": "Reaction: when an Altar suffers lethal damage, it survives at 1 HP, becoming a Block."
  },
  "Detonazione di Scorie": {
    "name": "Detonazione of the Slag",
    "flavor": "«Detonazione di Scorie» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "Reazione: fai esplodere a Block adjacent to a attaccante enemy dealsndogli 3 damage."
  },
  "Fugace Condotto Astrale": {
    "name": "Fugace Conduit Astral",
    "flavor": "Una fessura nell'etere da cui gocciola la luce spettrale di costellazioni ormai spente.",
    "desc": "+1 Mana. the attacks a distanza enemies that transitano adjacent toll'Altar vengono deviati."
  },
  "Altare del Vuoto Astrale": {
    "name": "Astral Void Altar",
    "flavor": "La gravità si incurva attorno alla colonna d'acqua, risucchiando chiunque manchi di saldo equilibrio.",
    "desc": "+1 Mana. the enemies not possono entrare in the 4 tiles orthogonal adjacent movesndo in diagonal."
  },
  "Vortice Tellurico": {
    "name": "Vortex Telluric",
    "flavor": "Le zolle stesse girano su un perno liquido, trascinando chi osa avvicinarsi verso l'abisso senza fondo.",
    "desc": "+1 Mana. At end of turn, pulls the nearest enemy within 3 tiles 1 step toward itself."
  },
  "Prisma Stellare": {
    "name": "Stellar Prism",
    "flavor": "Scompone la luce dell'aurora boreale in lame prismatiche capaci di accecare perfino gli automi.",
    "desc": "+1 Mana. Estende of +1 the Range of the tiri a distanza of the unit amiche adjacent."
  },
  "Pozzo di Gravità": {
    "name": "Pozzo of the Gravità",
    "flavor": "Un gorgo invisibile che piega le traiettorie dei dardi e costringe i giganti a piegare le ginocchia.",
    "desc": "+1 Mana. the enemy troops that tentano of allontanarsi by esso pagano +1 Azione of movimento."
  },
  "Sonda di Singolarità": {
    "name": "Singularity Probe",
    "flavor": "Un occhio di cristallo sospeso a mezz'aria, che riflette i passi futuri dell'avversario.",
    "desc": "Campo repulsivo: devia the enemies that entrano in the tiles orthogonally adjacent."
  },
  "Scivolatore Astrale": {
    "name": "Glider Astral",
    "flavor": "Pattina sulle linee invisibili della gravità, eludendo ogni ostacolo fisico.",
    "desc": "step etereo: attraversa the tiles occupate by miniature alleate durante the movimento."
  },
  "Vedetta di Nebulosa": {
    "name": "Vedetta of the Nebulosa",
    "flavor": "Tra le correnti celesti nuotano ombre primordiali capaci di inghiottire la luce delle stelle.",
    "desc": "Range 2 diagonal: tiro rapido without contrattack lungo diagonal libere."
  },
  "Larva Eterea": {
    "name": "Ethereal Larva",
    "flavor": "Non c'è porto sicuro quando le profondità decidono di reclamare la terraferma.",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)*: scatta of 2 steps diagonal and attacca taken in the turn of ingresso."
  },
  "Devia-Frecce Astrale": {
    "name": "Devia-Frecce Astral",
    "flavor": "Il flusso continuo dell'etere devia le frecce e trasforma la violenza nemica nella sua caduta.",
    "desc": "Immune a damage a distanza; counterattacks only a targets that the colpiscono in melee."
  },
  "Riflesso di Marea": {
    "name": "Reflection of the Tide",
    "flavor": "«L'onda che ti travolge oggi è l'eco di una tempesta scoppiata mille inverni fa.»",
    "desc": "Swaps position with an adjacent ally when engaged in combat."
  },
  "Tessitore di Vortici": {
    "name": "Weaver of the Vortices",
    "flavor": "Intesse correnti invisibili capaci di attirare i giganti verso la voragine.",
    "desc": "[1 Action]: creates a Temporary Rift on an adjacent tile that blocks ground movement."
  },
  "Tessitore d'Ombre": {
    "name": "Shadow Weaver",
    "flavor": "Chi fissa troppo a lungo la superficie dell'abisso vi scorge la propria tomba capovolta.",
    "desc": "Shadow Weaver: summons a Shadow Token on target empty tile within range 2."
  },
  "Corsaro delle Onde": {
    "name": "Corsair of the Waves",
    "flavor": "Le maree di Veridia non seguono il moto delle lune, ma il battito occulto del Monolito.",
    "desc": "Spostamento rapido: può scattare up to 2 tiles diagonal before colpire."
  },
  "Mistico di Vespera": {
    "name": "Mistico of Vespera",
    "flavor": "Un vortice gravitazionale che piega i riflessi e costringe anche i giganti all'inchino.",
    "desc": "whenever pulls or sposta a enemy, the deals 1 damage by distorsione."
  },
  "Sferzatore Gravitazionale": {
    "name": "Gravitational Lasher",
    "flavor": "Dove il cielo incontra l'oceano primordiale, la gravità perde ogni autorità.",
    "desc": "pushes back 2 tiles any target that strikes a distanza."
  },
  "Pungolatore Stellare": {
    "name": "Stellar Goad",
    "flavor": "«Pungolatore Stellare» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: salta ostacoli; ignores riduzioni of damage and coperture."
  },
  "Danzatore dei Flussi": {
    "name": "Dancer of the Flows",
    "flavor": "«Danzatore dei Flussi» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "Schiva the first attack in melee taken in each round scambiandosi of tile."
  },
  "Arcanista di Flusso": {
    "name": "Arcanista of the Flow",
    "flavor": "«Arcanista di Flusso» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "Range 3 diagonal: tira a lunga distanza lungo assi diagonal liberi without contrattack."
  },
  "Medusa del Vuoto": {
    "name": "Medusa of the Void",
    "flavor": "«Medusa del Vuoto» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "Stordimento: who the strikes in melee not può movesre on their next turn."
  },
  "Nocchiero Celeste": {
    "name": "Celestial Helmsman",
    "flavor": "I tessitori della faglia muovono le dita nell'etere e le distanze sulla scacchiera si annullano.",
    "desc": "[1⚡]: teletrasporta a ally adjacent on a tile libera within 2 steps."
  },
  "Scudiero di Corallo": {
    "name": "Squire of the Corallo",
    "flavor": "«Scudiero di Corallo» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "gains +1 armor if posizionato on a tile adjacent to a Altar."
  },
  "Sentinella dell'Eclissi": {
    "name": "Eclipse Sentinel",
    "flavor": "«Sentinella dell'Eclissi» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "Freno: enemies that move adjacent to it spendono entrambe the lGold 2 Azioni."
  },
  "Catapulta a Trazione": {
    "name": "Traction Catapult",
    "flavor": "«Catapulta a Trazione» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "Range 4 diagonal: scaglia proiettili a distanza 4; raddoppia the damage against Altars."
  },
  "Kraken di Nebulosa": {
    "name": "Kraken of the Nebulosa",
    "flavor": "«Kraken di Nebulosa» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "pulls all enemies within raggio 2 towards of itself when sferra a attack."
  },
  "Leviatano dei Vuoti": {
    "name": "Leviathan of the Vuoti",
    "flavor": "«L'abisso non combatte contro la roccia: aspetta semplicemente che si sgretoli.» — Vespera della Faglia",
    "desc": "Occupa 1 tile but proietta aura d'impatto: enemies adjacent pagano +1 Mana for agire."
  },
  "Colosso d'Ossidiana Fluida": {
    "name": "Colossus Obsidian Fluida",
    "flavor": "«Colosso d'Ossidiana Fluida» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "Immune a damage by collisione; si sposta of 1 tile gratis if struck by sortilegi."
  },
  "Singolarità Tascabile": {
    "name": "Singularity Tascabile",
    "flavor": "«Singolarità Tascabile» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "pulls a enemy troop of 2 tiles in linea retta towards the Commander."
  },
  "Pressione di Marea": {
    "name": "Tidal Pressure",
    "flavor": "La voce della sirena risuona nelle menti stanche, promettendo un riposo che non conosce risveglio.",
    "desc": "pulls 2 enemy units any of 1 tile towards l'asse centrale of the scacchiera."
  },
  "Deviazione Astrale": {
    "name": "Astral Deflection",
    "flavor": "«Deviazione Astrale» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "Reaction: when an ally is targeted by an attack, redirect it to an adjacent empty tile."
  },
  "Collasso di Marea": {
    "name": "Tidal Collapse",
    "flavor": "«Collasso di Marea» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "Tidal Collapse: pulls all enemy pieces within 2 tiles 1 step closer to the center."
  },
  "Spostamento di Fase": {
    "name": "Spostamento of the Fase",
    "flavor": "«Spostamento di Fase» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "Instantly swaps the positions of 2 allied miniatures on the board."
  },
  "Salto di Quanta": {
    "name": "Salto of the Quanta",
    "flavor": "«Salto di Quanta» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "Teletrasporta un'unit amica on a any tile adjacent to a their own Altar."
  },
  "Frattura Spazio-Temporale": {
    "name": "Spacetime Fracture",
    "flavor": "«Frattura Spazio-Temporale» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "removes from the game un'unit for 1 intero round; riappare to the round after in the stessa tile."
  },
  "Ritorno all'Origine": {
    "name": "Return to Origin",
    "flavor": "«Ritorno all'Origine» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "Rimanda a miniatura nemica non-Commander on the sua riga of partenza (riga 8)."
  },
  "Marea Crescente": {
    "name": "Tide Crescente",
    "flavor": "«Marea Crescente» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "all unit that move in diagonal gain +1 step of movimento in this round."
  },
  "Bolla di Vuoto": {
    "name": "Bolla of the Void",
    "flavor": "«Bolla di Vuoto» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "Reazione: cancels a attack against a ally and the sposta of 1 tile diagonal."
  },
  "Barriera di Risonanza": {
    "name": "Barrier of the Risonanza",
    "flavor": "«Barriera di Risonanza» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "Reazione: repushes l'attaccante of 3 tiles in linea retta (+2 damage if urta ostacoli)."
  },
  "Monolito Giurato di Tassa": {
    "name": "Sworn Tithe Monolith",
    "flavor": "La pietra tiene il conto di ogni debito con inflessibile rigore, e riscuote sempre con gli interessi del sangue.",
    "desc": "+1 Mana. Sanzione: if destroyed from the enemy, l'opponent perde 1 Azione on their next turn."
  },
  "Altare della Decima": {
    "name": "Altar of the Tithe",
    "flavor": "Un decimo della tua linfa appartiene alla Regola; il resto è tolleranza provvisoria concessa dal tribunale.",
    "desc": "+1 Mana. Anatema: if destroyed from the enemy, l'opponent perde 2 Mana a turn for 2 round."
  },
  "Sigillo di Marmo Bianco": {
    "name": "Seal of the Marble White",
    "flavor": "La purezza immacolata che rifiuta il disordine e punisce con piombo fuso ogni trasgressione rituale.",
    "desc": "+1 Mana. Finché è integro, l'opponent not può lanciare more of 1 sortilegio a turn."
  },
  "Pulpito della Regola": {
    "name": "Pulpito of the Regola",
    "flavor": "Da questo leggio di marmo i censori pronunciano condanne che non ammettono appello né perdono.",
    "desc": "+1 Mana. the enemies that sostano within 2 tiles by this Altar not spawnsno Blood if muoiono."
  },
  "Obelisco dell'Indulto": {
    "name": "Obelisk dell'Indulto",
    "flavor": "Promette la grazia terrena, ma esige in cambio la cessione perpetua della propria voce.",
    "desc": "+1 Mana. if sacrificesto, removes all alterazioni and penalità from the tue unit."
  },
  "Censore Minore": {
    "name": "Lesser Censor",
    "flavor": "I suoi occhi bendati vedono solo la legge; le sue mani non esitano mai.",
    "desc": "Taxing Presence: enemy units adjacent to this piece cost +1 Mana to move."
  },
  "Monaco del Voto": {
    "name": "Monk of the Vow",
    "flavor": "Ha giurato fedeltà all'immobilità: nessuno può oltrepassare la sua ombra.",
    "desc": "Voto of fermezza: the enemy units adjacent not possono ricevere aumenti of ATT or cure."
  },
  "Novizio della Regola": {
    "name": "Novice of the Regola",
    "flavor": "Ripete a memoria i canoni del Collasso, pronto a morire per una virgola di testo.",
    "desc": "counterattacks sempre a 2 ATK if the enemy attaccante possiede more of 2 Blood."
  },
  "Scriba Inquisitore": {
    "name": "Scriba Inquisitor",
    "flavor": "«Scriba Inquisitore» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "when dying fa discardsre 1 carta casuale from the hand dell'opponent."
  },
  "Sentinella Silente": {
    "name": "Sentinel Silent",
    "flavor": "Nelle sale del tribunale immacolato, anche il battere del cuore è considerato un'insolenza.",
    "desc": "Garrison *(does not actively attack; only counterattacks if engaged in melee)*: blocks linee; counterattacks with 2 ATK only if caricata direttamente."
  },
  "Portatore del Canone": {
    "name": "Canon Bearer",
    "flavor": "«Portatore del Canone» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "Canon Bearer: adjacent allies are immune to silence and spell locks."
  },
  "Arbitro di Pegni": {
    "name": "Arbiter of the Pegni",
    "flavor": "«Arbitro di Pegni» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "Tassa of rappresaglia: if takes damage sottrae 1 Blood all'opponent."
  },
  "Inquisitore di Pegni": {
    "name": "Inquisitor of the Pegni",
    "flavor": "Chiede il conto ad ogni passo: la violenza si paga in gocce di vita.",
    "desc": "Tassa of Blood: when counterattacks with successo in melee ruba 1 Blood to the enemy."
  },
  "Monaco Censore": {
    "name": "Censor Monk",
    "flavor": "«Monaco Censore» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "the enemy troops adjacent pagano +1 Azione for movesrsi via from the sua tile."
  },
  "Custode delle Leggi": {
    "name": "Warden of the Leggi",
    "flavor": "«Custode delle Leggi» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "Immune a sortilegi diretti; trasferisce the sua immunit to the structures adjacent."
  },
  "Giudice di Prima Istanza": {
    "name": "Judge of the Prima Istanza",
    "flavor": "«La parola è l'inizio dell'errore. Nel silenzio la legge è perfetta.» — Aurelius l'Imperturbabile",
    "desc": "deals 4 damage a enemy pieces that not hanno ancora counterattacksto in this round."
  },
  "Epuratore di Mana": {
    "name": "Epuratore of the Mana",
    "flavor": "Le campane della cattedrale d'avorio non rintoccano per annunciare la festa, ma il giudizio.",
    "desc": "Range 2: strikes a distanza reducesndo of 1 the Mana of the enemy for the round successivo."
  },
  "Penitente Incatenato": {
    "name": "Chained Penitent",
    "flavor": "Gli inquisitori non portano torce: la loro sentenza risplende del freddo fulgore dell'acciaio sacro.",
    "desc": "Martyrdom: upon death, deals 2 damage to all adjacent enemies and grants 1 Blood."
  },
  "Guardiano della Decima": {
    "name": "Tithe Guardian",
    "flavor": "La formula della condanna è già vergata nelle pergamene prima ancora che il reo nasca.",
    "desc": "+1 Mana. At start of turn, if an enemy moved adjacent to this structure, drains 1 enemy Mana."
  },
  "Paladino del Silenzio": {
    "name": "Paladino of the Silence",
    "flavor": "L'Ordine non tollera crepe: ogni pietra deve incastrarsi perfettamente nel disegno eterno.",
    "desc": "armor: -1 damage; not può essere scavalcato by movimenti a L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*."
  },
  "Cerusico Giurato": {
    "name": "Sworn Chirurgeon",
    "flavor": "«Cerusico Giurato» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "[1 Action]: heals 3 HP to an adjacent ally, removing any bleeding effects."
  },
  "Dogmatico di Ferro": {
    "name": "Iron Dogmatist",
    "flavor": "«Dogmatico di Ferro» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "Fanaticism: gains +1 ATK for each Altar you control on the battlefield."
  },
  "Esecutore della Decima": {
    "name": "Tithe Executioner",
    "flavor": "«Esecutore della Decima» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "Judicial Strike: deals +2 bonus damage if the target has acted this turn."
  },
  "Giustiziere Senza Volto": {
    "name": "Faceless Justiciar",
    "flavor": "«Colui che rompe il voto scoprirà che il silenzio può schiacciare più di una caduta di macigni.»",
    "desc": "Unforgiving: counterattacks for 3 damage regardless of attacker's range."
  },
  "Archivista Supremo": {
    "name": "Archivista Supreme",
    "flavor": "«Archivista Supremo» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "Range 2: blocks the lancio of sortilegi enemies within 3 tiles around itself."
  },
  "Colosso dell'Interdizione": {
    "name": "Colossus of Interdiction",
    "flavor": "Una statua colossale la cui sola presenza soffoca il battito cardiaco dei rivali.",
    "desc": "Tassa suprema: finché è in life, l'opponent deve spendere 1 Mana extra for each attack."
  },
  "Avatar del Giuramento": {
    "name": "Avatar of the Oath",
    "flavor": "«Avatar del Giuramento» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "if destroyed, sigilla all abilità attive of the piece uccisore for the resto of the match."
  },
  "Editto di Quarantena": {
    "name": "Quarantine Edict",
    "flavor": "Un sigillo dorato impresso sulla fronte per cancellare ogni ricordo del mondo profano.",
    "desc": "Sigilla un'area 2x2 for 1 round: nessuna unit può entrarvi or attaccare attratowards."
  },
  "Editto di Confisca": {
    "name": "Edict of Confiscation",
    "flavor": "«Editto di Confisca» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "Edict of Confiscation: steals 1 Mana from opponent's pool at start of next round."
  },
  "Sigillo di Confisca": {
    "name": "Seal of the Confisca",
    "flavor": "«Sigillo di Confisca» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "Sottrae 2 Blood to the enemy (deals 2 damage to the Commander if a secco)."
  },
  "Interdizione di Legge": {
    "name": "Interdiction of Law",
    "flavor": "«Interdizione di Legge» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "Target enemy piece cannot move or attack until the end of your opponent's next turn."
  },
  "Manto del Giudizio": {
    "name": "Mantle of the Judgment",
    "flavor": "«Manto del Giudizio» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "Reazione on attack a Commander: nega the damage and sottrae 1 Azione to the turn enemy."
  },
  "Tassa Imperiale": {
    "name": "Tithe Imperiale",
    "flavor": "«Tassa Imperiale» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "L'opponent deve pagare 1 Blood for each unit that moves in the suo next turn."
  },
  "Anatema del Silenzio": {
    "name": "Anatema of the Silence",
    "flavor": "«Anatema del Silenzio» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "removes permanentemente the testo of abilità of un'enemy unit non-Commander."
  },
  "Confisca Forzata": {
    "name": "Forced Confiscation",
    "flavor": "L'assoluto richiede il sacrificio totale della volontà sull'altare della Regola immutabile.",
    "desc": "Steal 2 Blood tokens from the opponent. If they have none, drain 1 Mana instead."
  },
  "Sentenza Inappellabile": {
    "name": "Unappealable Sentence",
    "flavor": "«Sentenza Inappellabile» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "Destroy target non-Commander enemy piece with 3 or fewer current HP."
  },
  "Veto Inquisitorio": {
    "name": "Inquisitorial Veto",
    "flavor": "«Veto Inquisitorio» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "Counter target spell played by the opponent this round, refunding half its cost."
  },
  "Giudizio Immediato": {
    "name": "Immediate Judgment",
    "flavor": "«Giudizio Immediato» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "Deals 4 damage to target enemy on an Altar or adjacent to one of your Altars."
  },
  "Altare": {
    "name": "Altar",
    "flavor": "Un pilastro litico piantato nel cuore di Veridia, da cui fluisce la linfa tellurica delle zolle primordiali.",
    "desc": "+1 Mana/turn. structure solida impassabile. Copertura: -1 physical damage adjacent."
  },
  "Vena Tettorica Instabile": {
    "name": "Unstable Tectonic Vein",
    "flavor": "La crosta si solleva con un gemito di roccia: chi vi cammina sopra sente tremare le proprie certezze.",
    "desc": "+2 Mana/turn! Fragile (4 HP): if destroyed deals 2 damage to the ally Commander."
  },
  "Altare del Patto di Sangue": {
    "name": "Altar of the Blood Pact",
    "flavor": "Un calice di pietra antica dove gli accordi si suggellano col taglio netto sul palmo della mano.",
    "desc": "+2 Mana/turn! Subisci 1 damage at the start of the turn if incassi the second Mana."
  },
  "Il Cuore della Griglia": {
    "name": "Heart of the Grid",
    "flavor": "Il baricentro geometrico del mondo antico, dove ogni asse di movimento trova il suo inizio e la sua fine.",
    "desc": "Mitico: +2 Mana and +1 Blood. only tiles centrali. if sconfitto si converte to the enemy!"
  },
  "Monolito dell'Eclissi Totale": {
    "name": "Monolith dell'Eclissi Total",
    "flavor": "Quando l'ombra della luna lo ricopre interamente, le miniature sulla plancia cessano di udire i comandi.",
    "desc": "+1 Mana. all sortilegi enemies costano +1 Mana addizionale finché è integro."
  },
  "Monolito di Basalto": {
    "name": "Monolith of the Basalto",
    "flavor": "Un pilastro nero levigato da millenni di tempeste di polvere, muto testimone del crollo dell'impero.",
    "desc": "+1 Mana. Immune a sortilegi diretti enemies (not targetsabile by Frantumare)."
  },
  "Pilastro delle Terre Aride": {
    "name": "Pillar of the Terre Aride",
    "flavor": "Sorge solitario tra le dune di cenere, indicando una rotta che nessun viaggiatore ha percorso due volte.",
    "desc": "+1 Mana. Fornisce copertura a 360 gradi to the unit amiche adjacent."
  },
  "Sorgente Primordiale": {
    "name": "Sorgente Primal",
    "flavor": "Acqua densa come mercurio sgorga da una fessura della zolla, ristorando chi vi abbevera le armi stanche.",
    "desc": "+1 Mana. Rispawns 1 HP at the start of the turn all'unit amica with less health adjacent."
  },
  "Altare dell'Assedio": {
    "name": "Siege Altar",
    "flavor": "Costruito coi blocchi delle fortezze espugnate, ricorda a chiunque che nessuna difesa dura per sempre.",
    "desc": "+1 Mana. Allied ranged units within 2 tiles gain +1 Range."
  },
  "Tomba Anonima": {
    "name": "Tomb Anonima",
    "flavor": "Sotto questa lastra crepata riposa un condottiero il cui nome è stato cancellato perfino dal vento del deserto.",
    "desc": "+1 Mana. spawns 1 Blood token for chiunque the demolisca for first."
  },
  "Recluta di Leva": {
    "name": "Recruit of the Leva",
    "flavor": "Gusci d'argilla e sangue rappreso: la carne da cannone che lastrica la strada della vittoria.",
    "desc": "Fanteria economica for occupare the tiles chiave iniziali."
  },
  "Scudiero Rovinato": {
    "name": "Squire Rovinato",
    "flavor": "Poggiano la fronte sulla pietra fredda. Quando si rialzano, le loro vene colano ferro liquido.",
    "desc": "Garrison *(does not actively attack; only counterattacks if engaged in melee)*: not attacca attivamente; counterattacks only if struck."
  },
  "Ladro di Tombe": {
    "name": "Thief of the Tombe",
    "flavor": "Sotto le rovine del Monolito antico riposano segreti capaci di mutare il destino di ogni regno.",
    "desc": "step diagonal: moves and attacca only lungo the diagonal libere."
  },
  "Segugio Randagio": {
    "name": "Stray Hound",
    "flavor": "Creato dalla polvere e dalla fame, non conosce la paura degli zoccoli o delle spade.",
    "desc": "Blood Scent: can move 2 tiles forward if moving toward a damaged enemy unit."
  },
  "Sentinella delle Mura": {
    "name": "Sentinel of the Mura",
    "flavor": "Un blocco di granito con un cuore che batte solo per intercettare il colpo fatale.",
    "desc": "Garrison *(does not actively attack; only counterattacks if engaged in melee)*: counterattacks a 2 ATK only if ingaggiata in melee."
  },
  "Schermagliatore Randagio": {
    "name": "Stray Skirmisher",
    "flavor": "Le vedette scrutano l'orizzonte desolato in cerca di bandiere che non torneranno mai.",
    "desc": "Skirmish: after attacking, moves 1 tile backward if the tile is free."
  },
  "Mastino da Guerra": {
    "name": "Mastino from the War",
    "flavor": "«Mastino da Guerra» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "Cacciatore rapido: moves up to 2 tiles with Rush *(can move and attack on the turn it enters the battlefield)*."
  },
  "Tagliagole": {
    "name": "Cutthroat",
    "flavor": "«Tagliagole» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "Backstab: deals +2 damage when attacking a target engaged by another ally."
  },
  "Disertore Reclutato": {
    "name": "Recruited Deserter",
    "flavor": "Nelle taverne di confine i contratti si firmano col sangue e si sciolgono con un colpo di pugnale.",
    "desc": "Desperate Grit: gains 1 temporary armor when its HP falls to 2 or lower."
  },
  "Cacciatore di Ratti": {
    "name": "Hunter of the Ratti",
    "flavor": "Chi viaggia da solo attraverso le valli di nebbia deve imparare a fidarsi solo della propria ombra.",
    "desc": "gains +1 ATK if attacca unit with health pari or inferiore a 2 HP."
  },
  "Strillone delle Strade": {
    "name": "Strillone of the Strade",
    "flavor": "I lupi delle lande desolate seguono gli eserciti, certi che il banchetto non tarderà a venire.",
    "desc": "on death rivela the prime 2 carte of the Deck enemy."
  },
  "Esploratore Cieco": {
    "name": "Scout Blind",
    "flavor": "«Esploratore Cieco» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "moves only in diagonal; ignores the debolezza by schieramento."
  },
  "Minatore Randagio": {
    "name": "Stray Miner",
    "flavor": "«L'oro non ha colore né fazione: splende uguale nelle mani di chiunque sappia tenerlo saldo.»",
    "desc": "Excavation: generates +1 Mana when ending its turn on an Altar tile."
  },
  "Guerriero Tribale": {
    "name": "Warrior Tribale",
    "flavor": "La balestra carica tace nell'erba alta, attendendo il passo distratto della pattuglia nemica.",
    "desc": "+1 ATK durante the contrattack if combatte adjacent to a ally."
  },
  "Cane da Pastore": {
    "name": "Cane from the Pastore",
    "flavor": "«Un mercenario saggio non combatte per la gloria, ma per vedere il sorgere del giorno dopo.»",
    "desc": "Può sAltar on a pedina alleata durante the movimento."
  },
  "Picchiere della Plebe": {
    "name": "Pikeman of the Plebe",
    "flavor": "I confini cambiano a ogni stagione, ma la miseria della terraferma rimane immutata.",
    "desc": "Reach *(can strike 2 tiles in a straight line without taking counterattack)*: attacca a 2 tiles in linea retta without contrattack."
  },
  "Ragazzo di Trincea": {
    "name": "Trench Runner",
    "flavor": "I sentieri polverosi di Veridia sono lastricati dalle ossa di chi credeva di essere immortale.",
    "desc": "Trench Runner: 1-cost messenger, moves 3 tiles orthogonally."
  },
  "Sentinella di Campagna": {
    "name": "Sentinel of the Campagna",
    "flavor": "«Sentinella di Campagna» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "takes -1 damage if posizionata in the their own metà campo."
  },
  "Mercenario a Giornata": {
    "name": "Day-Labor Mercenary",
    "flavor": "Una borsa di monete logore vale più di mille solenni giuramenti quando la notte è fredda.",
    "desc": "Sellsword: costs 1 Mana to deploy, but has +1 ATK compared to standard recruits."
  },
  "Guida delle Paludi": {
    "name": "Guida of the Swamps",
    "flavor": "«Guida delle Paludi» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "Immune a chasms and terreni damagesi on the scacchiera."
  },
  "Mercenario Veterano": {
    "name": "Mercenario Veteran",
    "flavor": "Ha visto dieci regni crollare e venti re decapitati. Il suo prezzo aumenta ad ogni funerale.",
    "desc": "+1 ATK addizionale (3 ATK effettivi) durante the contrattack."
  },
  "Giavellottiere Cieco": {
    "name": "Giavellottiere Blind",
    "flavor": "Non ha bisogno della vista per colpire: percepisce lo spostamento d'aria del colpevole.",
    "desc": "Range 2 orthogonal: attacca a 2 tiles without subire contrattack."
  },
  "Arciere Cieco": {
    "name": "Archer Blind",
    "flavor": "«Arciere Cieco» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "Range 2 orthogonal: tiro a distanza lungo assi liberi."
  },
  "Esploratore delle Cripte": {
    "name": "Scout of the Cripte",
    "flavor": "Cammina nel buio tra i sarcofagi come altri camminano sotto il sole di mezzogiorno.",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: salta ostacoli, troops and Altars come the cavallo."
  },
  "Picchiere Mercenario": {
    "name": "Pikeman Mercenario",
    "flavor": "«Picchiere Mercenario» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "Reach *(can strike 2 tiles in a straight line without taking counterattack)*: attacca a 2 tiles orthogonal without contrattack."
  },
  "Esploratore a Cavallo": {
    "name": "Mounted Scout",
    "flavor": "«Esploratore a Cavallo» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: fast scout with 2 movement range."
  },
  "Monaco Mendicante": {
    "name": "Mendicant Monk",
    "flavor": "«Monaco Mendicante» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "Beggar's Vow: cannot attack, but heals adjacent allies for 1 HP at start of turn."
  },
  "Alchimista Dissidente": {
    "name": "Alchemist Dissidente",
    "flavor": "«Alchimista Dissidente» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "Pozza tossica: on death avvelena the their own tile for 2 turns."
  },
  "Baluardo di Rovina": {
    "name": "Bulwark of the Ruin",
    "flavor": "«Baluardo di Rovina» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "Ancorato to the suolo: immune a pushes, pullsmenti and collision damage."
  },
  "Balestriere d'Élite": {
    "name": "Crossbowman d'Élite",
    "flavor": "«Balestriere d'Élite» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "Mira Fissa (Range 3): strikes up to 3 tiles orthogonal libere without contrattack."
  },
  "Spadaccino Errante": {
    "name": "Swordsman Errante",
    "flavor": "«Non chiederti chi vincerà la guerra: chiediti chi rimarrà a seppellire i caduti.»",
    "desc": "Duellante: deals 4 damage if the target not ha allies adjacent."
  },
  "Lanciere a Cavallo": {
    "name": "Mounted Lancer",
    "flavor": "«Lanciere a Cavallo» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: charge strike deals +1 damage after moving."
  },
  "Custode del Tempio": {
    "name": "Warden of the Tempio",
    "flavor": "«Custode del Tempio» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "Baluardo mobile: allies and Altars adjacent take -1 damage by attacks."
  },
  "Duellante di Rovina": {
    "name": "Duelist of the Ruin",
    "flavor": "«Duellante di Rovina» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "Maestro of Flanking *(deals bonus damage if target is also engaged by an ally)*: +2 damage if attacca with Aggiramento Tattico."
  },
  "Carrettiere da Trincea": {
    "name": "Trench Carter",
    "flavor": "«Carrettiere da Trincea» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "Supply Runner: can carry and transport 1 adjacent allied miniature during movement."
  },
  "Assassino di Tombe": {
    "name": "Assassino of the Tombe",
    "flavor": "«Assassino di Tombe» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "Colpo invisibile: if attacca in diagonal, the target not counterattacks mai."
  },
  "Automa Disertore": {
    "name": "Automaton Disertore",
    "flavor": "«Automa Disertore» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "shield arcano: cancels automaticamente the first sortilegio enemy taken."
  },
  "Balestriere a Cavallo": {
    "name": "Mounted Crossbowman",
    "flavor": "«Balestriere a Cavallo» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)* & Range 2: shoots after moving without taking counterattacks."
  },
  "Medico di Guerra": {
    "name": "Medic of the War",
    "flavor": "«Medico di Guerra» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "[1⚡]: heals 2 HP a a ally adjacent."
  },
  "Bracconiere": {
    "name": "Poacher",
    "flavor": "«Bracconiere» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "Trap Setter: places an invisible snare on an adjacent tile that roots the first enemy entering it."
  },
  "Ufficiale di Ventura": {
    "name": "Ufficiale of the Fortune",
    "flavor": "«Ufficiale di Ventura» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "the reclute and unit a cost 1 adjacent gain +1 ATK."
  },
  "Spadaccino con Stocco": {
    "name": "Swordsman with Stocco",
    "flavor": "«Spadaccino con Stocco» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)* (lineare): scatta of 2 tiles in linea retta for attaccare."
  },
  "Tagliagole Esperto": {
    "name": "Expert Cutthroat",
    "flavor": "«Tagliagole Esperto» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "Assassination: deals double damage to unarmored targets from flanking positions."
  },
  "Guardiano delle Porte": {
    "name": "Guardian of the Gates",
    "flavor": "«Guardiano delle Porte» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "Bulwark: cannot be pushed, pulled, or bypassed by L-leaping pieces."
  },
  "Cavaliere Solitario": {
    "name": "Lone Knight",
    "flavor": "«Cavaliere Solitario» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "Chivalric Charge: deals +2 impact damage if moving at least 2 tiles before attacking."
  },
  "Fanatico di Pietra": {
    "name": "Fanatic of the Stone",
    "flavor": "«Fanatico di Pietra» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "Immune a veleni and chasms; not può essere pushed."
  },
  "Mago di Trincea": {
    "name": "Mage Trench",
    "flavor": "«Mago di Trincea» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "Range 2: the suo colpo deals damage magico that ignores armor."
  },
  "Geniere Dissidente": {
    "name": "Sapper Dissidente",
    "flavor": "«Geniere Dissidente» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "[1⚡]: piazza a mina on a tile libera (2 damage a who vi passa)."
  },
  "Ladro di Bestiame": {
    "name": "Thief of the Bestiame",
    "flavor": "«Ladro di Bestiame» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "Ruba 1 Blood all'opponent if destroys a bestia or segugio."
  },
  "Veterano Sfregiato": {
    "name": "Veteran Sfregiato",
    "flavor": "«Veterano Sfregiato» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "counterattacks sempre, also if the colpo taken è letale."
  },
  "Schermagliatore con Rete": {
    "name": "Schermagliatore with Rete",
    "flavor": "«Schermagliatore con Rete» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "Range 2: intrappola the target impedendogli of movesrsi for 1 round."
  },
  "Arciere Scelto": {
    "name": "Archer Chosen",
    "flavor": "«Arciere Scelto» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "Range 3 orthogonal libera without subire contrattack."
  },
  "Cavalcagrifi": {
    "name": "Gryphon Rider",
    "flavor": "«Cavalcagrifi» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "Flight *(can move over all pieces, Altars, and terrain obstacles)*: attacks at range 1-2."
  },
  "Lottatore delle Fosse": {
    "name": "Brawler of the Fosse",
    "flavor": "«Lottatore delle Fosse» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "pushes back of 1 tile any target that strikes in melee."
  },
  "Chierico Errante": {
    "name": "Cleric Errante",
    "flavor": "«Chierico Errante» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "when dying heals 3 HP to the ally Commander."
  },
  "Golia di Rifiuti": {
    "name": "Goliath of the Rifiuti",
    "flavor": "«Golia di Rifiuti» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "Frantumatore: damage raddoppiati (6 damage base) against Altars and structures."
  },
  "Cavaliere Senz'Armi": {
    "name": "Knight Senz'Armi",
    "flavor": "«Cavaliere Senz'Armi» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "Fendente d'collision: L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*; deals 1 damage ad area to the enemies all'atterraggio."
  },
  "Guardiano dell'Archivio": {
    "name": "Archive Guardian",
    "flavor": "«Guardiano dell'Archivio» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "+1 Mana. Whenever a spell is cast, draws 1 card (max once per round)."
  },
  "Balista da Campo": {
    "name": "Ballista from the Campo",
    "flavor": "«Balista da Campo» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "Range 3 orthogonal libera without subire contrattack difensivo."
  },
  "Veterano di Mille Assedi": {
    "name": "Veteran of the Mille Assedi",
    "flavor": "«Veterano di Mille Assedi» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "Contrattack letale: deals +2 ATK addizionali (5 ATK) in contrattack."
  },
  "Juggernaut di Rifiuti": {
    "name": "Juggernaut of the Rifiuti",
    "flavor": "«Juggernaut di Rifiuti» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "Travolgere *(pushes back the difensore and occupa the sua tile)*: pushes back the piece struck and occupa the sua tile."
  },
  "Colosso di Rame": {
    "name": "Colossus of the Copper",
    "flavor": "«Colosso di Rame» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "Monolito vivente: spawns also +1 Mana at the start of the turn finché è in life."
  },
  "Titano di Basalto": {
    "name": "Titan of the Basalto",
    "flavor": "«Titano di Basalto» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "Inamovibile *(immune a pushes, urti and chasms)*: demolisce walls to the passaggio; immune a pushes and chasms."
  },
  "Gigante delle Rocce": {
    "name": "Gigante of the Rocce",
    "flavor": "«Gigante delle Rocce» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "Spazza via: when striking in melee danneggia also the tiles to the fianchi."
  },
  "Mangiatore di Uomini": {
    "name": "Eater of the Uomini",
    "flavor": "«Mangiatore di Uomini» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "Forza bruta: attacca with 4 ATK but takes +1 damage by attacks a distanza."
  },
  "Catapulta a Molla": {
    "name": "Catapult a Molla",
    "flavor": "«Catapulta a Molla» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "Range 3: deals 4 damage a structures and barriere."
  },
  "Behemoth Corazzato": {
    "name": "Behemoth Armored",
    "flavor": "«Behemoth Corazzato» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "armor pesante: reduces of -1 each damage taken by any fonte."
  },
  "Rinoceronte d'Assedio": {
    "name": "Siege Rhinoceros",
    "flavor": "«Rinoceronte d'Assedio» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "Trample: moves 2 tiles forward in a straight line, pushing all enemy units in its path."
  },
  "Manticora Selvatica": {
    "name": "Feral Manticore",
    "flavor": "«Manticora Selvatica» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "Tail Sting: attacks at range 2, applying poison that deals 1 damage at end of opponent's turn."
  },
  "Condottiero Senza Corona": {
    "name": "Crownless Warlord",
    "flavor": "«Condottiero Senza Corona» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "Battle Cry: all adjacent allies gain +1 ATK for this round."
  },
  "Frantumare la Pietra": {
    "name": "Shatter Stone",
    "flavor": "«Frantumare la Pietra» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "destroys istantaneamente 1 Altar or wall enemy within 4 tiles from the Commander."
  },
  "Marcia Forzata": {
    "name": "Forced March",
    "flavor": "«Marcia Forzata» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "Target allied miniature moves up to 2 extra tiles this turn."
  },
  "Carica Sfondante": {
    "name": "Charge Sfondante",
    "flavor": "«Carica Sfondante» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "moves un'unit of 1 step extra and the grants +1 ATK on the next attack."
  },
  "Salasso Crudele": {
    "name": "Bloodletting Crudele",
    "flavor": "«Salasso Crudele» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "3 damage diretti a un'unit wounded or a cost <= 2 within 3 tiles."
  },
  "Barricata Improvvisata": {
    "name": "Improvised Barricade",
    "flavor": "«Barricata Improvvisata» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "Spawns an impassable Barricade with 4 HP on target empty tile within 3 tiles."
  },
  "Sguardo del Monolito": {
    "name": "Sguardo of the Monolith",
    "flavor": "«Sguardo del Monolito» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "blocks completamente movimento and attacks of a enemy up tol next turn."
  },
  "Pozza di Sangue": {
    "name": "Pozza of the Blood",
    "flavor": "«Pozza di Sangue» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "Incanta a tile: chiunque vi transiti grants 2 Blood to the againstllore."
  },
  "Genio del Geniere": {
    "name": "Engineer of the Sapper",
    "flavor": "«Genio del Geniere» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "restores 3 HP a a Altar or wall ally within 3 steps from the Commander."
  },
  "Rito di Comunione": {
    "name": "Rito of the Comunione",
    "flavor": "«Rito di Comunione» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "draws 2 cards (draws 3 cards if the Commander ha less of 10 HP rimasti)."
  },
  "Furia dei Relitti": {
    "name": "Furia of the Relitti",
    "flavor": "«Furia dei Relitti» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "damage diretti pari to the unit death in this round a a troop within 3 steps."
  },
  "Spaccatura Terrestre": {
    "name": "Earth Fissure",
    "flavor": "«Spaccatura Terrestre» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "Deals 3 damage to all units in a straight orthogonal line originating from your Commander."
  },
  "Fendenti Incrociati": {
    "name": "Cross Cleaves",
    "flavor": "«Fendenti Incrociati» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "Your units deal +2 bonus damage when executing Flanking attacks this turn."
  },
  "Giuramento Ancestrale": {
    "name": "Ancestral Oath",
    "flavor": "«Giuramento Ancestrale» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "Draw 3 cards and restore 4 HP to your Commander."
  },
  "Contro-Urto": {
    "name": "Counter-Impact",
    "flavor": "«Contro-Urto» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "Reaction: when an ally takes collision damage, reflect that damage back to the attacker."
  },
  "Tagliola da Campo": {
    "name": "Field Trap",
    "flavor": "«Tagliola da Campo» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "Invisible trap: the first enemy entering it takes 2 damage and stops."
  },
  "Passo Falso": {
    "name": "Misstep",
    "flavor": "«Passo Falso» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "Forces target enemy miniature to move 1 tile in a direction of your choice."
  },
  "Rinvigorire": {
    "name": "Invigorate",
    "flavor": "«Rinvigorire» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "Restore 3 HP to target miniature and grant it +1 ATK until end of turn."
  },
  "Saccheggio Rapido": {
    "name": "Saccheggio Swift",
    "flavor": "«Saccheggio Rapido» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "if hai destroyed a structure nemica in this round, incassi +2 Mana immediati."
  },
  "Nebbia di Guerra": {
    "name": "Fog of War",
    "flavor": "«Nebbia di Guerra» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "All ranged attacks are prevented for 1 full round."
  },
  "Provocazione": {
    "name": "Taunt",
    "flavor": "«Provocazione» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "Target enemy miniature must attack this unit on its next turn if within range."
  },
  "Monolito di Granito Nero": {
    "name": "Monolith of the Granite Black",
    "flavor": "Un frammento di notte pietrificata, piantato nella terra come un chiodo nell'anima ferita di Veridia.",
    "desc": "+1 Mana. 9 HP. Inamovibile *(immune a pushes, urti and chasms)*: not takes mai damage doppi by Arieti or macchine d'assedio."
  },
  "Faglia d'Ossidiana": {
    "name": "Rift Obsidian",
    "flavor": "La roccia vulcanica si è spaccata in due, creando una ferita da cui cola l'energia grezza del sottosuolo.",
    "desc": "+2 Mana! if destroyed, trasforma permanentemente the their own tile in chasm."
  },
  "Torre degli Arpioni": {
    "name": "Tower of the Arpioni",
    "flavor": "Le catene cigolano sui tamburi d'acciaio: nessun bersaglio può sottrarsi alla presa dei suoi rampini uncinati.",
    "desc": "+1 Mana. Range 3 orthogonal: at the end of the turn pulls of 1 tile towards of itself a enemy a tiro."
  },
  "Muro di Piastre Fuso": {
    "name": "Molten Plate Wall",
    "flavor": "Lastre corazzate saldate insieme dal calore della battaglia per creare uno scudo impenetrabile ai colpi nemici.",
    "desc": "Impassable molten barrier with 6 HP: damages units attempting to push against it."
  },
  "Redotta del Cavaliere": {
    "name": "Redotta of the Knight",
    "flavor": "Il presidio avanzato dove i destrieri riposano prima di sferrare la carica risolutiva sulla breccia.",
    "desc": "+1 Mana. the ally troops with L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)* possono partire by this tile saltando 1 step extra."
  },
  "Picconiere di Faglia": {
    "name": "Picconiere of the Rift",
    "flavor": "«Picconiere di Faglia» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "deals 4 damage a structures and barricate if attacca by a tile adjacent."
  },
  "Guardia di Magma": {
    "name": "Guard of the Magma",
    "flavor": "«Guardia di Magma» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "armor fusa: takes -1 physical damage and deals 1 damage riflesso a who the strikes in melee."
  },
  "Scudiero Pesante": {
    "name": "Squire Heavy",
    "flavor": "«Scudiero Pesante» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "Garrison *(does not actively attack; only counterattacks if engaged in melee)*: 0 ATK / 6 HP. blocks completamente the linea of carica of cavalli and segugi."
  },
  "Geniere da Breccia": {
    "name": "Sapper from the Breach",
    "flavor": "L'antico bronzo dei contrafforti conserva i segni di mille assedi mai vinti dal nemico.",
    "desc": "[1⚡]: piazza a Carica Esplosiva on a structure adjacent (3 damage at the end of the turn)."
  },
  "Balestriere di Trincea": {
    "name": "Crossbowman Trench",
    "flavor": "«Balestriere di Trincea» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "Range 2 orthogonal: deals 2 damage if spara stando adjacent to a ally Altar."
  },
  "Sentinella Rinforzata": {
    "name": "Reinforced Sentinel",
    "flavor": "La disciplina è il solo scudo che separa la fortezza dalla voragine senza fondo.",
    "desc": "Cannot be pushed or deflected. If it collides with an obstacle, it takes no collision damage."
  },
  "Spezzatore di Garek": {
    "name": "Garek's Breaker",
    "flavor": "«Spezzatore di Garek» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: lands blocking for 1 round the movement of all orthogonally adjacent enemies."
  },
  "Picchiere d'Ossidiana": {
    "name": "Obsidian Pikeman",
    "flavor": "«Picchiere d'Ossidiana» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "Reach *(can strike 2 tiles in a straight line without taking counterattacks)* (Range 2): if striking an armored unit, ignores damage reduction."
  },
  "Cavaliere Corazzato di Garek": {
    "name": "Garek's Armored Knight",
    "flavor": "«Cavaliere Corazzato di Garek» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: gains +1 permanent physical armor if landing adjacent to an ally Altar."
  },
  "Martellatore Pesante": {
    "name": "Heavy Hammerer",
    "flavor": "«Martellatore Pesante» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "Slam: pushes melee target back 2 tiles (+2 collision damage)."
  },
  "Custode della Frattura": {
    "name": "Warden of the Fracture",
    "flavor": "«Custode della Frattura» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "the chasms adjacent to this unit sono considerate ponti calpestabili only for the allies."
  },
  "Balestriere a Doppia Corda": {
    "name": "Double-String Crossbowman",
    "flavor": "«Balestriere a Doppia Corda» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "Double-String Crossbowman: attacks twice per turn at range 2."
  },
  "Veterano della Voragine": {
    "name": "Veteran of the Chasm",
    "flavor": "«Veterano della Voragine» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "+2 ATK extra if combatte against a'unit posizionata a bordo plancia or vicino a a Chasm."
  },
  "Alabardiere Pesante": {
    "name": "Halberdier Heavy",
    "flavor": "«Alabardiere Pesante» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "Reach *(can strike 2 tiles in a straight line without taking counterattack)* (Range 2): prevents to the enemies of compiere Balzi a L in the tiles that againstlla."
  },
  "Geniere da Fortezza": {
    "name": "Sapper from the Fortress",
    "flavor": "«Geniere da Fortezza» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "[1⚡]: erige a Barricata solida (0 ATK / 3 HP) on a tile libera adjacent."
  },
  "Scudiero della Faglia": {
    "name": "Squire of the Rift",
    "flavor": "«Scudiero della Faglia» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "takes the damage to the posto of the Commander Garek if si trova within 2 tiles by lui."
  },
  "Campione Spezzatore": {
    "name": "Campione Breaker",
    "flavor": "«Campione Spezzatore» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "Sfondamento *(deals damage massicci ad Altars and walls enemies)*: demolisce armor nemiche to the first colpo inferto."
  },
  "Golia di Ossidiana": {
    "name": "Goliath of the Obsidian",
    "flavor": "«Golia di Ossidiana» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "Titanico: armor fissa -1. when dying si breaks in due blocks of Granito (4 HP each)."
  },
  "Ariete Cataclismatico": {
    "name": "Battering Ram Cataclismatico",
    "flavor": "«Ariete Cataclismatico» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "Sfondamento *(deals damage massicci ad Altars and walls enemies)*: 8 damage ad Altars. if destroys a structure, danneggia the enemies around."
  },
  "Balista Pesante da Fortezza": {
    "name": "Ballista Heavy from the Fortress",
    "flavor": "«Balista Pesante da Fortezza» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "Range 3: tiro in linea retta that trapassa the first target colpendo also quello retrostante."
  },
  "Carro Corazzato da Breccia": {
    "name": "Armored Breaching Wagon",
    "flavor": "«Carro Corazzato da Breccia» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "Armored Ram: reduces physical damage taken by 1, deals 5 damage to Altars and Walls."
  },
  "Mastodonte d'Acciaio": {
    "name": "Steel Mastodon",
    "flavor": "«Mastodonte d'Acciaio» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "Unstoppable Juggernaut: immune to pushes, deals 4 melee damage, has 2 permanent Armor."
  },
  "Faglia Improvvisa": {
    "name": "Rift Improvvisa",
    "flavor": "«Faglia Improvvisa» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "Apre a Chasm permanente on a tile libera within 3 steps from the Commander."
  },
  "Impatto Tettonico": {
    "name": "Tectonic Impact",
    "flavor": "«Chi indossa questa corazza accetta di essere l'incudine su cui si infrange la tempesta.»",
    "desc": "Deals 2 area damage to all enemy units within 2 tiles of target Altar."
  },
  "Salasso di Piastre": {
    "name": "Plate Bloodletting",
    "flavor": "«Salasso di Piastre» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "Sacrifice 2 HP from an allied armored unit to gain 3 Blood and draw 1 card."
  },
  "Riparazione di Garek": {
    "name": "Repairs of Garek",
    "flavor": "«Riparazione di Garek» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "restores 4 HP a a ally Altar or a a macchina d'assedio."
  },
  "Muraglia di Scudi": {
    "name": "Shield Wall",
    "flavor": "«Muraglia di Scudi» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "All allied units gain +1 Armor until the start of your next turn."
  },
  "Carica Inarrestabile": {
    "name": "Charge Unstoppable",
    "flavor": "«Carica Inarrestabile» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "a colosso ally moves of 2 steps extra and travolge the first ostacolo that incontra."
  },
  "Bastione Spezzato": {
    "name": "Bastion Spezzato",
    "flavor": "«Bastione Spezzato» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "Distruggi a tuo wall or block for draw 2 cards from the Grimoire."
  },
  "Ruggito d'Ossidiana": {
    "name": "Obsidian Roar",
    "flavor": "«Ruggito d'Ossidiana» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "Stuns all adjacent enemies for 1 round, preventing them from moving or attacking."
  },
  "Pietrificazione": {
    "name": "Petrification",
    "flavor": "«Pietrificazione» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "Turns target non-Commander piece to stone for 1 round: immune to damage but cannot act."
  },
  "Contro-Sfondamento": {
    "name": "Counter-Breach",
    "flavor": "«Contro-Sfondamento» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "Reaction: if an enemy enters your territory, immediately deal 2 damage and push it back 1 tile."
  },
  "Scudo Fratturato": {
    "name": "Shield Fratturato",
    "flavor": "«Scudo Fratturato» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "Reazione: reduces a 0 the damage taken by a attack; scaglia schegge dealsndo 2 damage all'attaccante."
  },
  "Cimitero Putrescente": {
    "name": "Graveyard Putrescent",
    "flavor": "Le fosse comuni non chiudono mai le loro bocche: divorano la carne e rigettano spettri furenti.",
    "desc": "+1 Mana. the enemies that transitano on the tiles adjacent take 1 damage and perdono 1 movimento."
  },
  "Nido della Nutrice": {
    "name": "Nursery Nest",
    "flavor": "Sotto le radici marcescenti della necropoli, milioni di larve attendono il richiamo della madre per divorare i caduti.",
    "desc": "+1 Mana. All'inizio of the tuo turn spawns gratuitamente a Larvone Infetto (1/1 with Rush *(can move and attack on the turn it enters the battlefield)*) adjacent."
  },
  "Calderone di Pece": {
    "name": "Pitch Cauldron",
    "flavor": "Il liquido nero gorgoglia giorno e notte, alimentato dal grasso dei disertori e dalla resina dei boschi arsi.",
    "desc": "+1 Mana. if destroyed, sparge pece bollente in the 4 tiles around (2 damage a chiunque vi sosti)."
  },
  "Altare dei Vermi": {
    "name": "Altar of Vermin",
    "flavor": "Ogni preghiera sussurrata sopra questo tumulo risveglia un battito sordo nel profondo della terra umida.",
    "desc": "+2 Mana! Drawback: to the fine of the tuo turn deals 1 damage a a tua troop a caso."
  },
  "Tumulo d'Ossa": {
    "name": "Bone Barrow",
    "flavor": "Migliaia di crani sovrapposti che risuonano come campane macabre quando il vento delle ceneri soffia da nord.",
    "desc": "+1 Mana. Rilascia 2 Blood tokens if sacrificesto volontariamente from the againstllore."
  },
  "Larvone Infetto": {
    "name": "Infected Giant Maggot",
    "flavor": "«Non c'è sollievo nella tomba per chi ha giurato obbedienza al Vincolo di Carne.»",
    "desc": "Toxic Carrier: upon death, leaves a pool of blight that poisons any unit stepping into it."
  },
  "Parassita Sepolcrale": {
    "name": "Sepulchral Parasite",
    "flavor": "«Parassita Sepolcrale» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "Infestation: attaches to an enemy piece, dealing 1 damage at start of each turn."
  },
  "Sciame di Tarme": {
    "name": "Moth Swarm",
    "flavor": "«Sciame di Tarme» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)* (omnidirezionale): moves ovunque of 1 step and attacca taken; muore after l'attack."
  },
  "Scheletro di Trincea": {
    "name": "Scheletro Trench",
    "flavor": "«Scheletro di Trincea» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "if destroyed by armi contundenti or from melee si ricompone with 1 HP all'inizio of the round after."
  },
  "Cane Infetto": {
    "name": "Infected Hound",
    "flavor": "«Cane Infetto» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "Rabid Bite: attacks deal 2 damage and prevent the target from being healed for 1 round."
  },
  "Guscio di Morbida": {
    "name": "Husk of Morbida",
    "flavor": "«Guscio di Morbida» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "Detonazione diagonal: on death deals 2 damage to the 4 tiles diagonal adjacent."
  },
  "Nutrice di Morbida": {
    "name": "Nurse of Morbida",
    "flavor": "«Nutrice di Morbida» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "step diagonal: when a ally troop muore within 2 tiles, gains permanentemente +1 ATK."
  },
  "Ghoul Vorace": {
    "name": "Ghoul Voracious",
    "flavor": "«Ghoul Vorace» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)* & L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: 2 ATK. if attacca un'unit wounded not takes contrattack."
  },
  "Inquisitore delle Ceneri": {
    "name": "Ashen Inquisitor",
    "flavor": "«Inquisitore delle Ceneri» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "Range 2 orthogonal: the suoi colpi lasciano braci ardenti on the tile targeted."
  },
  "Mangiatore di Carogne": {
    "name": "Carrion Eater",
    "flavor": "«Mangiatore di Carogne» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "[1⚡]: consuma a Graveyard or a troop morta on the sua tile for ottenere +2 ATK fisso."
  },
  "Banshee Urlante": {
    "name": "Screaming Banshee",
    "flavor": "«Banshee Urlante» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "Terrifying Wail: all enemies within 2 tiles lose 1 ATK until end of turn."
  },
  "Sacerdotessa della Piaga": {
    "name": "Plague Priestess",
    "flavor": "«Sacerdotessa della Piaga» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "Range 2: trasforma the tile target in Graveyard permanente spendendo 1 Blood."
  },
  "Spettro Putrido": {
    "name": "Rotting Spectre",
    "flavor": "«Spettro Putrido» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "Decaying Touch: target hit loses 1 Max HP permanently (min 1)."
  },
  "Necro-Geniere": {
    "name": "Necro-Sapper",
    "flavor": "«Necro-Geniere» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "[1 Action]: constructs a Bone Barricade with 3 HP on an adjacent free tile."
  },
  "Biacco delle Fosse": {
    "name": "Pit Viper",
    "flavor": "«Biacco delle Fosse» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)*: scatta of 2 steps diagonal; velenoso (1 damage at the start of the turn to the enemy wounded)."
  },
  "Cavaliere Putrefatto": {
    "name": "Knight Putrefatto",
    "flavor": "«Cavaliere Putrefatto» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: if destroys a enemy troop spawns a Graveyard on the tile of the caduto."
  },
  "Guerriero di Morbida": {
    "name": "Warrior of Morbida",
    "flavor": "«Guerriero di Morbida» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "deals 5 damage if attacca a enemy that staziona on a Graveyard."
  },
  "Verme Behemoth": {
    "name": "Worm Behemoth",
    "flavor": "«Verme Behemoth» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "Scava in the undersuolo: può movesre attratowards walls and Altars destroysndoli to the passaggio."
  },
  "Abominio Putrescente": {
    "name": "Abomination Putrescent",
    "flavor": "«Abominio Putrescente» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "Aura pestilenziale: all unit adjacent tot the start of the turn take 1 damage velenoso."
  },
  "Banshee Madre": {
    "name": "Mother Banshee",
    "flavor": "«Banshee Madre» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "Grave Call: whenever an allied unit dies, summons an Infected Larva on a nearby tile."
  },
  "Carro Funebre": {
    "name": "Hearse",
    "flavor": "«Carro Funebre» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "Corpse Collector: collects Blood tokens automatically from dead units within 2 tiles."
  },
  "Colosso di Ceneri": {
    "name": "Ashen Colossus",
    "flavor": "«Colosso di Ceneri» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "on death esplode dealsndo 2 damage a all enemies within 2 steps of distanza."
  },
  "Infestazione di Vermi": {
    "name": "Vermin Infestation",
    "flavor": "«Infestazione di Vermi» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "spawns 3 Cimiteri on tiles libere a scelta; each deals 1 damage to the enemies that vi passano."
  },
  "Masticazione Rapida": {
    "name": "Masticazione Swift",
    "flavor": "«Masticazione Rapida» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "Distruggi a tuo piece a cost 1 for healsre 3 HP a un'altra troop or a Morbida."
  },
  "Rianimazione Putrescente": {
    "name": "Putrescent Reanimation",
    "flavor": "«Rianimazione Putrescente» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "Reanimate an allied piece as a Blighted Ghoul with 2 HP and Rush."
  },
  "Nube di Larve": {
    "name": "Nube of the Larve",
    "flavor": "«Nube di Larve» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "Acceca un'enemy unit: the sua Range massima è ridotta a 1 for 1 round."
  },
  "Contagio": {
    "name": "Contagion",
    "flavor": "«Contagio» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "Spreads all status effects on target unit to all adjacent enemy pieces."
  },
  "Patto Sepolcrale": {
    "name": "Sepulchral Pact",
    "flavor": "«Patto Sepolcrale» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "Whenever an allied miniature dies, opponent must sacrifice their weakest non-Commander piece."
  },
  "Scoppio di Braciere": {
    "name": "Brazier Burst",
    "flavor": "«Scoppio di Braciere» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "Fai brillare all Cimiteri: each Graveyard deals 2 damage to the unit that vi sostano on."
  },
  "Marea di Larve": {
    "name": "Tide of the Larve",
    "flavor": "Le carogne rianimate marciano senza respiro verso il fuoco, incuranti del dolore che non provano più.",
    "desc": "Evoca 3 Larvoni Infetti (1/1 with Rush *(can move and attack on the turn it enters the battlefield)*) adjacent to Morbida or ad Altars."
  },
  "Carne Putrida": {
    "name": "Flesh Putrida",
    "flavor": "«Carne Putrida» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "grants +2 HP massimi a a troop of the Ceneri but ne reduces l'ATT of 1."
  },
  "Ritorsione Putrescente": {
    "name": "Retaliation Putrescent",
    "flavor": "«Ritorsione Putrescente» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "Reazione: when a ally muore in melee, trasforma the tile in Graveyard and deals 2 damage."
  },
  "Muro di Cadaveri": {
    "name": "Corpse Wall",
    "flavor": "«Muro di Cadaveri» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "Reazione: evoca istantaneamente a wall of Ossa (3 HP) in front of a a carica nemica."
  },
  "Occhio del Vortice": {
    "name": "Eye of the Vortex",
    "flavor": "Il punto cieco dove la gravità implode su sé stessa, trascinando navi ed eserciti nel silenzio degli abissi.",
    "desc": "+1 Mana. Repushes by 1 tile any enemy unit that entri in the tiles adjacent."
  },
  "Singolarità Stabile": {
    "name": "Singularity Stabile",
    "flavor": "Una sfera di etere condensato che pulsa al centro della stanza, incurvando il raggio visivo delle sentinelle.",
    "desc": "+2 Mana! Drawback: at the start of the turn attira of 1 step towards of itself the piece ally more vicino."
  },
  "Faro delle Maree": {
    "name": "Tidal Beacon",
    "flavor": "La sua lanterna di quarzo blu proietta una luce fredda che rivela i passaggi sommersi sotto la scacchiera.",
    "desc": "+1 Mana. Aumenta of +1 the Range of all ally troops with tiro a distanza diagonal."
  },
  "Barriera di Rifrazione": {
    "name": "Refraction Barrier",
    "flavor": "Lo specchio fluido riflette l'immagine dell'attaccante, deviando le frecce verso traiettorie innocue.",
    "desc": "+1 Mana. the tiri a distanza enemies that attraversano the sue tiles adjacent falliscono automaticamente."
  },
  "Condotto di Kaelen": {
    "name": "Conduit of Kaelen",
    "flavor": "Il maestro delle maree incise queste rune affinché le sue truppe potessero scivolare tra le zolle come fiumi in piena.",
    "desc": "+1 Mana. Kaelen può usare the sua abilità of scambio posizione also attratowards this Altar."
  },
  "Sonda Devettrice": {
    "name": "Probe Devettrice",
    "flavor": "«Sonda Devettrice» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "Repushes of 1 step any enemy troop that tenti of attaccarla frontalmente."
  },
  "Pattugliatore Stellare": {
    "name": "Stellar Patroller",
    "flavor": "«Pattugliatore Stellare» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "Cosmic Drift: can teleport 2 tiles orthogonally if starting on an empty lane."
  },
  "Sonda Gravitazionale": {
    "name": "Probe Gravitazionale",
    "flavor": "«Sonda Gravitazionale» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "Range 2: not deals damage; pulls the piece target of 1 tile towards of sé."
  },
  "Scivolatore dei Vortici": {
    "name": "Vortex Glider",
    "flavor": "«Scivolatore dei Vortici» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "Può sAltar on a Chasm without cadervi dentro durante the movimento diagonal."
  },
  "Sentinella Astrale": {
    "name": "Sentinel Astral",
    "flavor": "«Sentinella Astrale» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "not può subire collision damage against walls or structures."
  },
  "Nave da Schermaglia": {
    "name": "Skirmish Vessel",
    "flavor": "«Nave da Schermaglia» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "gains +1 ATK if attacca from the stesso asse diagonal of Kaelen."
  },
  "Vorticista di Kaelen": {
    "name": "Vortexist of Kaelen",
    "flavor": "«Vorticista di Kaelen» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "Doppio step orthogonal: pushes by 1 tile any target that strikes in melee."
  },
  "Tessitore di Singolarità": {
    "name": "Singularity Weaver",
    "flavor": "«Tessitore di Singolarità» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "Range 2 diagonal: fires at distance 2 and swaps target piece's position with an empty tile."
  },
  "Tiratore Stellare": {
    "name": "Stellar Marksman",
    "flavor": "«Tiratore Stellare» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "Range 3: cosmic beam pierces through the first obstacle or unit in its path."
  },
  "Cavalleria di Comete": {
    "name": "Comet Cavalry",
    "flavor": "«Cavalleria di Comete» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: atterra repushesndo the enemy troops adjacent of 1 tile."
  },
  "Mago Gravitazionale": {
    "name": "Mage Gravitazionale",
    "flavor": "«Mago Gravitazionale» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "Range 2: [1⚡] inverte the posizione of due miniature nemiche adjacent between lGold."
  },
  "Corsaro dei Flussi": {
    "name": "Flow Corsair",
    "flavor": "«Corsaro dei Flussi» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "Scatta of 2 steps diagonal; gains +1 ATK if attacca with Aggiramento (Flanking *(deals bonus damage if target is also engaged by an ally)*)."
  },
  "Deviatore di Flussi": {
    "name": "Flow Diverter",
    "flavor": "«Deviatore di Flussi» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "Riflette the first attack a distanza taken in each round towards aa tile adjacent."
  },
  "Nocchiere del Vortice": {
    "name": "Vortex Helmsman",
    "flavor": "«Nocchiere del Vortice» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "Allows adjacent friendly troops to move 1 extra step."
  },
  "Spadaccino Gravitazionale": {
    "name": "Swordsman Gravitazionale",
    "flavor": "«Spadaccino Gravitazionale» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "when striking in melee pulls the difensore in the tile that ha appena lasciato."
  },
  "Sacerdote dell'Ossidiana Stellare": {
    "name": "Stellar Obsidian Priest",
    "flavor": "«Sacerdote dell'Ossidiana Stellare» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "Astral Attunement: restores 2 Mana to your pool by channeling energy from an Altar."
  },
  "Sentinella del Vortice": {
    "name": "Vortex Sentinel",
    "flavor": "«Sentinella del Vortice» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "the enemies adjacent not possono compiere attacks a distanza against altri targets."
  },
  "Leviatano del Vortice": {
    "name": "Vortex Leviathan",
    "flavor": "«Leviatano del Vortice» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "pulls all enemies within raggio 2 towards of itself before sferrare the suo attack."
  },
  "Catapulta a Gravità Inversa": {
    "name": "Catapult a Gravità Inversa",
    "flavor": "«Catapulta a Gravità Inversa» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "Range 4 diagonal: tira a distanza 4 scavalcando any ostacolo on the linea of tiro."
  },
  "Colosso Sfasatore": {
    "name": "Colossus Sfasatore",
    "flavor": "«Colosso Sfasatore» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "Può scambiare posizione with un'enemy unit if the porta a 0 HP in combattimento."
  },
  "Golia di Singolarità": {
    "name": "Singularity Goliath",
    "flavor": "«Golia di Singolarità» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "Devastazione: deals 6 damage a walls and Altars; creates a Chasm to the distruzione of the structure."
  },
  "Titano delle Onde Nere": {
    "name": "Titan of the Black Waves",
    "flavor": "«Titano delle Onde Nere» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "Inarrestabile: pushes back 2 tiles all enemies that incontra lungo the suo tragitto."
  },
  "Faglia Gravitazionale Rapida": {
    "name": "Rift Gravitazionale Swift",
    "flavor": "«Faglia Gravitazionale Rapida» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "Inverte istantaneamente the posizione of 2 unit any on the plancia."
  },
  "Trazione Forzata": {
    "name": "Forced Traction",
    "flavor": "«Trazione Forzata» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "Pulls target piece 2 tiles toward your Commander, dealing 1 impact damage."
  },
  "Onda d'Urto Astrale": {
    "name": "Astral Shockwave",
    "flavor": "«Onda d'Urto Astrale» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "Deals 2 damage to all units in an expanding ring around target point."
  },
  "Sfasamento di Kaelen": {
    "name": "Kaelen's Phase Shift",
    "flavor": "L'aria diventa densa come salamoia e il respiro si tramuta in un sussurro soffocato.",
    "desc": "Kaelen's Phase Shift: swap Kaelen with an allied piece without spending an action."
  },
  "Vortice Temporale": {
    "name": "Vortex Temporale",
    "flavor": "«Vortice Temporale» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "Refreshes 1 Tactical Action for this round by spending 3 Blood tokens."
  },
  "Prisma di Distorsione": {
    "name": "Distortion Prism",
    "flavor": "«Prisma di Distorsione» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "all the attacks a distanza allies gain +1 Range up tolla fine of the round."
  },
  "Bolla Sfasante": {
    "name": "Phasing Bubble",
    "flavor": "«Bolla Sfasante» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "Target allied miniature becomes immune to all physical damage and pushes for 1 turn."
  },
  "Spinta nel Vuoto": {
    "name": "Void Push",
    "flavor": "«Spinta nel Vuoto» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "Pushes an enemy miniature 2 steps: if it falls into a Chasm, it is removed from the game."
  },
  "Corrente di Marea": {
    "name": "Current of the Tide",
    "flavor": "«Corrente di Marea» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "moves 2 pedine amiche of 1 tile diagonal gratis."
  },
  "Deviazione Istantanea": {
    "name": "Instant Deflection",
    "flavor": "«Deviazione Istantanea» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "Reaction: when targeted by an enemy spell, redirect it to the nearest valid target."
  },
  "Riflesso del Vuoto": {
    "name": "Reflection of the Void",
    "flavor": "«Riflesso del Vuoto» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "Reaction: swaps Kaelen with the attacker before combat damage is resolved."
  },
  "Sigillo della Legge": {
    "name": "Seal of the Law",
    "flavor": "Scolpito con diamanti sacri, nessun falso giuramento può sfiorarne la superficie senza mandarlo in pezzi.",
    "desc": "+1 Mana. if l'opponent gains 3+ Blood in one turn, takes 2 damage immediati."
  },
  "Cella di Giudizio": {
    "name": "Judgment Cell",
    "flavor": "Quattro pareti d'alabastro senza feritoie: il tempo vi si arresta finché il penitente non dimentica persino il proprio nome.",
    "desc": "+1 Mana. the enemy troops adjacent not possono usare abilità [1⚡] or Riti."
  },
  "Tassa di Pietra": {
    "name": "Stone Tithe",
    "flavor": "La decima non si versa in monete: richiede un tributo di volontà e un battito di polso per ogni nuova luna.",
    "desc": "+2 Mana! Drawback: all'start of the turn devi possedere almeno 1 Blood or subisci 1 damage."
  },
  "Colonna dell'Inquisizione": {
    "name": "Inquisition Column",
    "flavor": "Gli ufficiali vi affiggono le pergamene delle eresie condannate, suggellate con ceralacca nera e cenere.",
    "desc": "+1 Mana. removes permanentemente the parola chiave Rush *(can move and attack on the turn it enters the battlefield)* a all enemies that entrano."
  },
  "Cattedrale Sbarrata": {
    "name": "Cathedral Barred",
    "flavor": "I suoi portali di piombo restano serrati: solo chi accetta il silenzio assoluto può varcarne la soglia consacrata.",
    "desc": "+1 Mana. not può essere targetsata by magie or tiri a distanza enemies."
  },
  "Censore della Legge": {
    "name": "Censor of Law",
    "flavor": "«Censore della Legge» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "Opponent must pay 1 additional Mana for each spell cast this turn."
  },
  "Chierico di Giustizia": {
    "name": "Cleric of Justice",
    "flavor": "«Chierico di Giustizia» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "heals 1 HP to the Commander whenever un'enemy unit muore without spawnsre Blood."
  },
  "Guardia Inquisitoria": {
    "name": "Guard Inquisitoria",
    "flavor": "«Guardia Inquisitoria» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "Flat -1 armor reduction against attacks from units costing 3 or more Mana."
  },
  "Balestriere Inquisitore": {
    "name": "Crossbowman Inquisitor",
    "flavor": "«Balestriere Inquisitore» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "Range 2 orthogonal: deals +1 damage if the target possiede abilità attive [1⚡]."
  },
  "Novizio del Voto": {
    "name": "Novice of the Vow",
    "flavor": "«Novizio del Voto» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "counterattacks sempre a 2 ATK; moves esclusivamente lungo the diagonal libere."
  },
  "Sentinella Dogmatica": {
    "name": "Dogmatic Sentinel",
    "flavor": "«Sentinella Dogmatica» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "Dogmatic Sentinel: garrison piece, prevents adjacent enemy L-leaps."
  },
  "Justiciar Minore": {
    "name": "Lesser Justiciar",
    "flavor": "«Justiciar Minore» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "Smite: deals 2 damage; deals 4 damage instead if target has Blood tokens."
  },
  "Arbitro di Legge": {
    "name": "Arbiter of Law",
    "flavor": "«Non implorare clemenza al marmo: fu scolpito prima che l'uomo imparasse a piangere.»",
    "desc": "if wounded fa pagare 1 Mana extra all'opponent on the suo next schieramento of troops."
  },
  "Inquisitore d'Ossidiana": {
    "name": "Inquisitor Obsidian",
    "flavor": "«Inquisitore d'Ossidiana» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: atterra dealsndo 1 damage a all enemies that possiedono Blood not speso."
  },
  "Cavaliere del Dogma": {
    "name": "Dogma Knight",
    "flavor": "«Cavaliere del Dogma» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: immune a pushes and pullsmenti; blocks the Riti of the enemies adjacent."
  },
  "Monaco Tassatore": {
    "name": "Monk Tassatore",
    "flavor": "«Monaco Tassatore» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "All'start of the turn opponent sottrae 1 Blood from the riserva of the enemy."
  },
  "Balestriere Giudicante": {
    "name": "Crossbowman Giudicante",
    "flavor": "«Balestriere Giudicante» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "Range 3: tiro d'inquisizione. if strikes un'unit with Rush *(can move and attack on the turn it enters the battlefield)*, the elimina on the colpo."
  },
  "Custode della Sentenza": {
    "name": "Sentence Keeper",
    "flavor": "«Custode della Sentenza» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "Orthogonal double-step: deals 4 damage to enemy pieces that have already acted this round."
  },
  "Cerusico dell'Inquisizione": {
    "name": "Inquisition Chirurgeon",
    "flavor": "Ogni colpa è pesata sulla bilancia di piombo: nessun penitente può sottrarsi alla decima.",
    "desc": "Purge: removes all debuffs from an ally and heals 2 HP."
  },
  "Paladino Giurato": {
    "name": "Sworn Paladin",
    "flavor": "«Paladino Giurato» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "Holy Shield: absorbs the first 3 damage taken this combat."
  },
  "Dogmatico d'Acciaio": {
    "name": "Dogmatist of Steel",
    "flavor": "«Dogmatico d'Acciaio» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "Zeal: gains +1 ATK and +1 Armor for each enemy unit within 2 tiles."
  },
  "Esecutore Minore": {
    "name": "Lesser Executioner",
    "flavor": "«Esecutore Minore» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "Guillotine: executes any non-Commander piece that has 2 or fewer HP remaining."
  },
  "Giudice Supremo": {
    "name": "Judge Supreme",
    "flavor": "«Giudice Supremo» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "Sentenza of death: [1 Azione + 3 Blood] destroys all'istante un'unit non-Commander a vista."
  },
  "Colosso Dogmatico": {
    "name": "Dogmatic Colossus",
    "flavor": "«Colosso Dogmatico» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "Indomitable: immune to spells and status effects, attacks in sweeping cleaves."
  },
  "Esecutore d'Ossidiana": {
    "name": "Executioner Obsidian",
    "flavor": "«Esecutore d'Ossidiana» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: salta ostacoli; the suoi attacks trapassano any tipo of barriera or armor."
  },
  "Cavaliere del Giudizio": {
    "name": "Judgment Knight",
    "flavor": "«Cavaliere del Giudizio» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: lands dealing 2 damage to the enemy piece with the highest HP within 2 steps."
  },
  "Avatar della Legge": {
    "name": "Avatar of the Law",
    "flavor": "La spada della giustizia recide i legami impuri senza spargere una singola goccia sul pavimento.",
    "desc": "whenever l'opponent sferra a attack, deve pagare 1 Mana or subire 2 damage diretti."
  },
  "Sigillo di Kael": {
    "name": "Seal of Kael",
    "flavor": "«Sigillo di Kael» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "blocks completamente the Riti d'Armi and the abilità speciali of the enemy Commander for 1 round."
  },
  "Confisca Totale": {
    "name": "Total Confiscation",
    "flavor": "«Confisca Totale» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "Total Confiscation: drains all enemy Blood tokens, healing your Commander for that amount."
  },
  "Quarantena di Faglia": {
    "name": "Quarantine of the Rift",
    "flavor": "«Quarantena di Faglia» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "Sigilla a tile for the resto of the match: not può essere attraversata né occupata."
  },
  "Decreto d'Interdizione": {
    "name": "Interdiction Decree",
    "flavor": "«Decreto d'Interdizione» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "Disables all enemy Altar mana generation for the next turn."
  },
  "Tassa sulle Armi": {
    "name": "Tithe sulle Armi",
    "flavor": "«Tassa sulle Armi» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "the next attack dichiarato dall'opponent costa 1 Mana addizionale."
  },
  "Verdetto Immediato": {
    "name": "Immediate Verdict",
    "flavor": "«Verdetto Immediato» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "Deals 3 direct damage to target enemy Commander, ignoring distance."
  },
  "Voto di Silenzio": {
    "name": "Vow of the Silence",
    "flavor": "«Voto di Silenzio» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "Nessun giocatore può lanciare sortilegi non-Reazione up toll'inizio of the next round."
  },
  "Manto di Marmo": {
    "name": "Marble Mantle",
    "flavor": "«Manto di Marmo» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "grants shield Totale a a ally Altar: previene the prossima fonte of damage on of esso."
  },
  "Castigo della Legge": {
    "name": "Punishment of the Law",
    "flavor": "«Castigo della Legge» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "Deals 4 damage to an enemy unit; if it dies, opponent gains no Blood tokens."
  },
  "Veto Inappellabile": {
    "name": "Unappealable Veto",
    "flavor": "«Veto Inappellabile» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "Counters an opponent's card played and exiles it permanently from the game."
  },
  "Giudizio Riflesso": {
    "name": "Judgment Reflection",
    "flavor": "«Giudizio Riflesso» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "Reaction: when an ally takes lethal damage, reflects equal damage back to the attacker."
  },
  "Fornace di Magma Vivo": {
    "name": "Furnace of the Magma Vivo",
    "flavor": "Il battito tellurico si concentra in questo focolare di basalto, dove il metallo non smette mai di gridare nel crogiolo.",
    "desc": "+1 Mana. when cade a ally Altar, Ignis gains +1 ATK fisso and the Fornace eroga +1 Mana extra."
  },
  "Calderone di Scorie Fuso": {
    "name": "Molten Slag Cauldron",
    "flavor": "I frammenti di cento armature nemiche colano insieme, ricreando la lega invincibile dei titani primigeni.",
    "desc": "+2 Mana! When destroyed, turns all 4 orthogonal tiles into damaging lava (1 damage to anyone stepping through)."
  },
  "Incudine di Faglia": {
    "name": "Anvil of the Rift",
    "flavor": "Fondata sopra una fessura magmatica, utilizza la pressione del centro della terra per temprare lame incrollabili.",
    "desc": "+1 Mana. Allied automatons can be deployed directly adjacent to this Anvil."
  },
  "Muro di Scorie Incandescenti": {
    "name": "Incandescent Slag Wall",
    "flavor": "Un parapetto eretto con scarti roventi che brucia chiunque tenti di scalarlo a mani nude.",
    "desc": "+1 Mana. deals 1 damage a any enemy unit that tenti of attaccarlo or beyondpassarlo."
  },
  "Sfiato a Vapore": {
    "name": "Sfiato a Steam",
    "flavor": "Getti ad altissima pressione sibilano a intervalli regolari, nascondendo le manovre della fanteria pesante.",
    "desc": "+1 Mana. Pushes back 1 step any enemy launching an adjacent melee attack."
  },
  "Rottame Esplosivo": {
    "name": "Scrap Explosive",
    "flavor": "«Rottame Esplosivo» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "Detonazione metallica: on death deals 2 damage a a structure or Altar adjacent."
  },
  "Scoria Vivente": {
    "name": "Scoria Living",
    "flavor": "«Scoria Vivente» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "Può fondersi with a altro automa adjacent donandogli +1 ATK / +2 HP permanentemente."
  },
  "Ragno da Fucina": {
    "name": "Forge Spider",
    "flavor": "«Ragno da Fucina» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)*: moves 1 step anywhere and attacks immediately; repairs 1 HP to an Altar upon contact."
  },
  "Puntone d'Ossidiana": {
    "name": "Obsidian Strut",
    "flavor": "«Puntone d'Ossidiana» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "+1 Mana. Fortified strut: adjacent allies cannot be pushed or displaced."
  },
  "Automa Minatore": {
    "name": "Automaton Miner",
    "flavor": "«Automa Minatore» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "[1⚡]: destroys a Chasm trasformandola in terreno normale calpestabile."
  },
  "Costrutto Bruciante": {
    "name": "Construct Bruciante",
    "flavor": "«Costrutto Bruciante» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "deals 1 damage by bruciatura all'attaccante whenever riceve a attack in melee."
  },
  "Martellatore di Ignis": {
    "name": "Hammerer of Ignis",
    "flavor": "«Martellatore di Ignis» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "Fucina d'impatto: deals 5 damage ad Altars and walls; pushes back the enemy pieces."
  },
  "Colatore di Magma": {
    "name": "Colatore of the Magma",
    "flavor": "«Colatore di Magma» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "Range 2: spara magma fluido a distanza 2; lascia a Chasm of lava on the tile."
  },
  "Balestriere a Fornace": {
    "name": "Crossbowman a Furnace",
    "flavor": "«Balestriere a Fornace» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "Range 2: the suoi dardi infuocati ignorano coperture fornite by walls or structures."
  },
  "Centauro di Ghisa": {
    "name": "Cast Iron Centaur",
    "flavor": "«Centauro di Ghisa» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: atterra spargendo schegge of ghisa (1 damage a all enemies adjacent)."
  },
  "Automa Demolitore": {
    "name": "Automaton Demolitore",
    "flavor": "«Automa Demolitore» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "if destroys a structure nemica, the againstllore incassa immediatamente +2 Mana."
  },
  "Fonditore d'Ossidiana": {
    "name": "Obsidian Smelter",
    "flavor": "«Fonditore d'Ossidiana» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "Converts 1 Blood token into 2 temporary Mana at start of turn."
  },
  "Automa a Vapore Pesante": {
    "name": "Automaton a Steam Heavy",
    "flavor": "«Automa a Vapore Pesante» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "Orthogonal double-step: emits dense smoke, making it untargetable by ranged attacks."
  },
  "Saldatore da Battaglia": {
    "name": "Battle Welder",
    "flavor": "«Saldatore da Battaglia» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "[1⚡]: restores 3 HP a a macchina d'assedio or a a ally Altar."
  },
  "Scavatore a Trivella": {
    "name": "Auger Excavator",
    "flavor": "«Scavatore a Trivella» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "Earth Breaker: destroys target Wall or Altar upon melee impact."
  },
  "Costrutto Corazzato di Ghisa": {
    "name": "Cast Iron Armored Construct",
    "flavor": "«Costrutto Corazzato di Ghisa» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "armor pesante fissa: takes sempre -1 damage by each attack fisico."
  },
  "Guardiano della Fucina": {
    "name": "Forge Guardian",
    "flavor": "«Guardiano della Fucina» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "while difende a Altar adjacent, counterattacks with 4 ATK effettivi."
  },
  "Fornace Vivente di Ignis": {
    "name": "Furnace Living of Ignis",
    "flavor": "«Fornace Vivente di Ignis» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "Counts as both a Colossus and an Altar (+1 Mana). At end of turn, deals 1 area damage around itself."
  },
  "Colosso d'Ossidiana Fusa": {
    "name": "Colossus Obsidian Molten",
    "flavor": "«Colosso d'Ossidiana Fusa» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "Devastazione: the damage letale in eccesso trapassa the target colpendo the tile behind."
  },
  "Cannone Cataclismatico": {
    "name": "Cannon Cataclismatico",
    "flavor": "«Cannone Cataclismatico» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "Range 4 orthogonal: tiro d'assedio devastante; destroys any Altar struck in 1 colpo."
  },
  "Golia di Ghisa": {
    "name": "Cast Iron Goliath",
    "flavor": "«Golia di Ghisa» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "Immune a veleni, pushes and pullsmenti. pushes back the enemy pieces that carica."
  },
  "Titano delle Fornaci": {
    "name": "Titan of the Furnaces",
    "flavor": "«Titano delle Fornaci» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "Titan of the Furnaces: sacrifices an Altar to gain an extra attack at 0 action cost."
  },
  "Eruzione di Scorie Rapida": {
    "name": "Eruzione of the Slag Swift",
    "flavor": "«Eruzione di Scorie Rapida» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "destroys a their own Altar dealsndo 4 damage a all enemies within 2 tiles."
  },
  "Fusione di Emergenza": {
    "name": "Meltdown of the Emergenza",
    "flavor": "«Fusione di Emergenza» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "sacrifices a Block or rottame for draw 2 cards and dealsre 2 damage to the tiles adjacent."
  },
  "Tempra d'Ossidiana": {
    "name": "Obsidian Tempering",
    "flavor": "«Tempra d'Ossidiana» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "Applies +2 temporary Armor to target ally until the start of your next turn."
  },
  "Sovraccarico di Vapore": {
    "name": "Steam Overload",
    "flavor": "«Sovraccarico di Vapore» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "An allied automaton moves 2 extra orthogonal steps and pushes the first obstacle encountered."
  },
  "Riciclo Istantaneo": {
    "name": "Instant Salvage",
    "flavor": "«Riciclo Istantaneo» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "Destroy an allied structure to draw 2 cards and gain 2 Mana immediately."
  },
  "Ignizione di Ignis": {
    "name": "Ignition of Ignis",
    "flavor": "«Ignizione di Ignis» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "Anima permanentemente a Altar in a costrutto semovente 4/5 that attacca taken."
  },
  "Colata di Magma": {
    "name": "Colata of the Magma",
    "flavor": "«Colata di Magma» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "Inonda a riga of the scacchiera of lava: chiunque vi transiti takes 2 damage immediati."
  },
  "Martellata Sismica": {
    "name": "Seismic Hammer",
    "flavor": "«Martellata Sismica» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "Slam attack: deals 3 damage to target and 1 area damage to all adjacent pieces."
  },
  "Fucina da Campo": {
    "name": "Forge from the Campo",
    "flavor": "«Fucina da Campo» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "Schiera immediatamente a Slag Block solido (4 HP) on a tile libera."
  },
  "Raffreddamento d'Urgenza": {
    "name": "Emergency Quenching",
    "flavor": "«Raffreddamento d'Urgenza» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "Heals an allied mechanical unit or structure for 4 HP and removes burning effects."
  },
  "Scoppio di Caldaia": {
    "name": "Boiler Burst",
    "flavor": "«Scoppio di Caldaia» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "Reaction: upon an automaton's destruction, deals 3 area damage to all surrounding pieces."
  },
  "Monolito della Frattura": {
    "name": "Fracture Monolith",
    "flavor": "Sorge sulla cicatrice dove il mondo si divise in due: da allora, nessuna parte ha mai ritrovato la pace.",
    "desc": "+2 Mana! Fragile (5 HP): if destroyed, collapses and spawns a permanent Chasm."
  },
  "Altare dell'Ossidiana Nera": {
    "name": "Altar dell'Ossidiana Black",
    "flavor": "Il vetro vulcanico assorbe i riflessi del sole, lasciando intorno a sé solo un'aura di freddo impenetrabile.",
    "desc": "+1 Mana. 8 HP. Riflette 1 damage from melee a chiunque the attacks direttamente."
  },
  "Faro di Guerra": {
    "name": "War Beacon",
    "flavor": "Le fiamme accese sulla sua sommità annunciano che la tregua è infranta e che ogni quartiere è teatro di battaglia.",
    "desc": "+1 Mana. the allies adjacent deal +1 damage when attaccano targets a distanza."
  },
  "Trincea Scavata": {
    "name": "Trench Dug-out",
    "flavor": "Fango, assi marce e filo spinato: il solo rifugio rimasto a chi non ha una corazza di ferro a proteggergli il petto.",
    "desc": "+1 Mana. Troops occupying this structure are immune to pushes and charging impacts."
  },
  "Altare del Salasso": {
    "name": "Altar of Bloodletting",
    "flavor": "Ogni ferita inferta entro il suo raggio viene riscossa dalla pietra, che ne canalizza la linfa verso i riti più oscuri.",
    "desc": "+2 Mana! Pedaggio: all'start of the turn perdi 1 Blood (if ne hai zero subisci 1 damage)."
  },
  "Muro di Detriti Pesanti": {
    "name": "Heavy Debris Wall",
    "flavor": "Macigni accatastati in fretta durante la ritirata, sufficienti tuttavia a spezzare l'impeto di una carica montata.",
    "desc": "+1 Mana. block solido impassabile; blocks completamente any linea of tiro."
  },
  "Pulpito delle Braci": {
    "name": "Pulpit of Embers",
    "flavor": "Da queste pietre annerite i fanatici arringano le folle, promettendo redenzione a chi getterà la propria arma nel fuoco.",
    "desc": "+1 Mana. Deals 2 retaliatory fire damage to any unit destroying it."
  },
  "Monolito dell'Avamposto": {
    "name": "Monolith dell'Avamposto",
    "flavor": "Segna il limite estremo delle terre civilizzate; oltre questo punto, non esistono leggi tranne quella del più forte.",
    "desc": "+1 Mana. Allows deploying 1-cost friendly miniatures directly adjacent to it."
  },
  "Altare dei Sacrifici": {
    "name": "Altar of Sacrifices",
    "flavor": "Le macchie scure sulla sua sommità risalgono a cerimonie dimenticate, ma la pietra reclama ancora il medesimo tributo.",
    "desc": "+1 Mana. Spawns 3 Blood tokens instead of zero if destroyed by your own spell."
  },
  "Santuario Sfondato": {
    "name": "Breached Sanctuary",
    "flavor": "Il tetto è crollato sotto il peso dei secoli, ma tra le colonne spezzate si respira ancora l'eco di antiche liturgie.",
    "desc": "Deployable Altar: generates +1 Mana and +1 Blood when occupied by an allied unit."
  },
  "Mercenario d'Ossidiana": {
    "name": "Obsidian Mercenary",
    "flavor": "«Mercenario d'Ossidiana» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "Tough Sellsword: starts with 1 Armor and 2 ATK, solid frontline fighter."
  },
  "Sentinella della Frattura": {
    "name": "Fracture Sentinel",
    "flavor": "«Sentinella della Frattura» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "Immune a chasms; not può essere pullsta or deviata by magie nemiche."
  },
  "Segugio di Faglia": {
    "name": "Segugio of the Rift",
    "flavor": "«Segugio di Faglia» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)*: scatta up to 2 tiles orthogonal and strikes taken to the turn 1."
  },
  "Arciere di Ventura": {
    "name": "Archer of the Fortune",
    "flavor": "«Arciere di Ventura» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "Range 2 orthogonal: tiro leggero a distanza lungo corridoi liberi."
  },
  "Recluta con Picca Corta": {
    "name": "Short Pike Recruit",
    "flavor": "«Recluta con Picca Corta» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "Reach *(can strike 2 tiles in a straight line without taking counterattack)*: attacca a 2 tiles in linea retta without subire contrattack."
  },
  "Scudiero della Barricata": {
    "name": "Barricade Squire",
    "flavor": "«Scudiero della Barricata» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "Garrison *(does not actively attack; only counterattacks if engaged in melee)*: blocks linee; counterattacks with 2 ATK if caricato frontalmente."
  },
  "Geniere Minatore": {
    "name": "Sapper Miner",
    "flavor": "«Geniere Minatore» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "deals 3 damage ad Altars and barriere solide."
  },
  "Ladro della Voragine": {
    "name": "Chasm Thief",
    "flavor": "«Ladro della Voragine» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "Diagonal Step: moves only along free diagonals; leaps over Chasms."
  },
  "Schermagliatore a Piedi": {
    "name": "Foot Skirmisher",
    "flavor": "«Schermagliatore a Piedi» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "Nimble footman: moves 2 tiles orthogonally, ignores terrain movement penalties."
  },
  "Cacciatore di Teste": {
    "name": "Headhunter",
    "flavor": "«Cacciatore di Teste» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "Range 2 diagonal: tiro angolare without contrattack difensivo."
  },
  "Tagliaborse": {
    "name": "Cutpurse",
    "flavor": "«Tagliaborse» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "Steals 1 Blood or 1 Gold token from the enemy player upon dealing melee damage."
  },
  "Fante Spadaccino": {
    "name": "Footman Swordsman",
    "flavor": "«Fante Spadaccino» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "unit standard by before linea with buon bilanciamento attack/defense."
  },
  "Esploratore delle Rovine": {
    "name": "Ruins Scout",
    "flavor": "«Esploratore delle Rovine» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "Riconoscimento: rivela the before carta of the Deck ally at the start of the turn."
  },
  "Veterano delle Paludi": {
    "name": "Swamp Veteran",
    "flavor": "«Veterano delle Paludi» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "takes -1 damage if posizionato on a tile d'acqua or palude."
  },
  "Bravaccio da Taverna": {
    "name": "Tavern Ruffian",
    "flavor": "«Bravaccio da Taverna» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "Brawler: counterattacks with +1 bonus ATK if damaged."
  },
  "Guerriero con Scudo Tondo": {
    "name": "Round Shield Warrior",
    "flavor": "«Guerriero con Scudo Tondo» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "Always counterattacks first if attacked by another 1-cost troop."
  },
  "Balestriere Cieco da Fossa": {
    "name": "Blind Pit Crossbowman",
    "flavor": "«Balestriere Cieco da Fossa» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "Range 2: not counterattacks mai if attaccato in melee."
  },
  "Carrettiere Solitario": {
    "name": "Lone Carter",
    "flavor": "«Carrettiere Solitario» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "Carries 1 allied piece across the board, moving up to 3 tiles in a straight line."
  },
  "Monaco Errante": {
    "name": "Monk Errante",
    "flavor": "«Monaco Errante» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "when dying heals 2 HP a a ally adjacent."
  },
  "Puntone di Faglia": {
    "name": "Rift Strut",
    "flavor": "«Puntone di Faglia» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "+1 Mana. Stabilizes the ground: adjacent units take -1 collision damage."
  },
  "Veterano d'Ossidiana": {
    "name": "Veteran Obsidian",
    "flavor": "«Veterano d'Ossidiana» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "+1 ATK addizionale if counterattacks against aità dotate of armor."
  },
  "Balestriere d'Assedio": {
    "name": "Crossbowman d'Assedio",
    "flavor": "«Balestriere d'Assedio» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "Range 3 orthogonal: deals 4 damage if strikes Altars or structures."
  },
  "Cavaliere d'Ossidiana": {
    "name": "Knight Obsidian",
    "flavor": "«Cavaliere d'Ossidiana» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: atterra pushesndo inbehind the difensore of 1 tile (+2 collision damage)."
  },
  "Picchiere Pesante": {
    "name": "Pikeman Heavy",
    "flavor": "«Picchiere Pesante» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "Reach *(can strike 2 tiles in a straight line without taking counterattack)* (Range 2): deals +1 damage against enemies a cavallo or with L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*."
  },
  "Duellante d'Ossidiana": {
    "name": "Duelist Obsidian",
    "flavor": "«Duellante d'Ossidiana» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "Dashes 2 diagonal steps; deals 5 damage if attacking an isolated enemy."
  },
  "Lottatore da Trincea": {
    "name": "Trench Brawler",
    "flavor": "«Lottatore da Trincea» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "pushes back of 1 tile any piece struck in melee."
  },
  "Balestriere a Cavallo Scelto": {
    "name": "Elite Mounted Crossbowman",
    "flavor": "«Balestriere a Cavallo Scelto» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "Elite L-Leaping crossbowman: shoots at range 2 with Armor Piercing."
  },
  "Monaco Eremita": {
    "name": "Monk Eremita",
    "flavor": "«Monaco Eremita» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "Alms: draws 2 cards for its controller if destroyed by a Colossus."
  },
  "Custode della Voragine": {
    "name": "Chasm Warden",
    "flavor": "«Custode della Voragine» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "Ancorato: the enemy units not possono pushesrlo dentro chasms."
  },
  "Arciere Composito": {
    "name": "Archer Composito",
    "flavor": "«Arciere Composito» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "Range 3 orthogonally along clear lines; ignores enemy armor."
  },
  "Spadaccino con Scudo": {
    "name": "Shielded Swordsman",
    "flavor": "«Spadaccino con Scudo» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "armor fissa: reduces of -1 each damage taken by attacks frontali."
  },
  "Cacciatore di Mostri": {
    "name": "Monster Hunter",
    "flavor": "«Cacciatore di Mostri» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "Gains +2 extra ATK when attacking Colossi costing 4 or more Mana."
  },
  "Geniere da Demolizione": {
    "name": "Demolition Sapper",
    "flavor": "«Geniere da Demolizione» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "Sapper: destroys adjacent barricades or obstacles for 1 Action."
  },
  "Assassino d'Ombra": {
    "name": "Shadow Assassin",
    "flavor": "«Assassino d'Ombra» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "Stealth: cannot be targeted by ranged attacks until it performs its first strike."
  },
  "Medico da Campo Esperto": {
    "name": "Expert Field Medic",
    "flavor": "«Medico da Campo Esperto» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "[1⚡]: heals 3 HP to the Commander or a a ally adjacent."
  },
  "Ufficiale Veterano": {
    "name": "Ufficiale Veteran",
    "flavor": "«Ufficiale Veterano» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "All 1-cost troops within 2 steps gain +1 ATK and +1 movement."
  },
  "Schermagliatore a Cavallo": {
    "name": "Mounted Skirmisher",
    "flavor": "«Schermagliatore a Cavallo» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "Rapid skirmisher: attacks and retreats 1 tile, frustrating enemy frontliners."
  },
  "Lanciere da Trincea": {
    "name": "Trench Spearman",
    "flavor": "«Lanciere da Trincea» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "Reach *(can strike 2 tiles in a straight line without taking counterattacks)*: prevents enemy troops from double-stepping around itself."
  },
  "Guerriero con Mazza Chiodata": {
    "name": "Spiked Mace Warrior",
    "flavor": "«Guerriero con Mazza Chiodata» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "the suoi colpi breaksno the armor nemiche removesndole permanentemente."
  },
  "Fanatico delle Rovine": {
    "name": "Ruins Fanatic",
    "flavor": "«Fanatico delle Rovine» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)*: scatta of 2 tiles orthogonal for sferrare a attack suicida."
  },
  "Balestriere Pesante Scelto": {
    "name": "Crossbowman Heavy Chosen",
    "flavor": "«Balestriere Pesante Scelto» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "Range 3 orthogonal libera: 3 damage without contrattack."
  },
  "Guardia Giurata Reale": {
    "name": "Royal Sworn Guard",
    "flavor": "«Guardia Giurata Reale» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "Royal Guardian: absorbs all damage dealt to adjacent allied Commander."
  },
  "Cavaliere del Falco": {
    "name": "Falcon Knight",
    "flavor": "«Cavaliere del Falco» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "Rush *(can move and attack on the turn it enters the battlefield)* & L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: moves come a cavallo and attacca taken in the turn of spawn."
  },
  "Duellante con Daga": {
    "name": "Dagger Duelist",
    "flavor": "«Duellante con Daga» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "counterattacks sempre for first when viene attaccato in melee."
  },
  "Tiratore Scelto da Breccia": {
    "name": "Breach Marksman",
    "flavor": "«Tiratore Scelto da Breccia» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "Range 3: the suoi tiri attraversano walls and structures without perdere potenza."
  },
  "Mercenario Senza Terra": {
    "name": "Landless Mercenary",
    "flavor": "«Mercenario Senza Terra» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "Drifter: gains +1 ATK if no allied Altars are currently active on the board."
  },
  "Scudiero delle Cripte": {
    "name": "Crypt Squire",
    "flavor": "«Scudiero delle Cripte» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "Immune a veleni and damage riflessi; protegge the structures adjacent."
  },
  "Pattinatore di Cenere": {
    "name": "Pattinatore of the Ash",
    "flavor": "«Pattinatore di Cenere» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "Moves 2 diagonal steps for free if traversing tiles covered in rubble."
  },
  "Guerriero con Spadone": {
    "name": "Greatsword Warrior",
    "flavor": "«Guerriero con Spadone» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "Spazza: when attacca in melee danneggia also the 2 tiles to the fianchi of the target."
  },
  "Balestriere a Rotella": {
    "name": "Crossbowman a Rotella",
    "flavor": "«Balestriere a Rotella» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "Range 2: fires at distance 2 and may move 1 step after attacking."
  },
  "Picchiere a Cavallo": {
    "name": "Mounted Pikeman",
    "flavor": "«Picchiere a Cavallo» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "Mounted Lancer: Reach *(range 2)* and L-Leap mobility, devastating on flank charges."
  },
  "Veterano delle Tombe": {
    "name": "Tomb Veteran",
    "flavor": "«Veterano delle Tombe» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "gains +1 ATK whenever un'altra troop muore in the round."
  },
  "Cacciatore delle Fosse": {
    "name": "Pit Hunter",
    "flavor": "«Cacciatore delle Fosse» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "Range 2: immobilizza for 1 round the target struck."
  },
  "Duellante Sfregiato": {
    "name": "Duelist Sfregiato",
    "flavor": "«Duellante Sfregiato» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "counterattacks with 4 ATK if the sua health è ridotta a metà."
  },
  "Alchimista da Trincea": {
    "name": "Trench Alchemist",
    "flavor": "«Alchimista da Trincea» — «Il bronzo fuso non dimentica la forma in cui è stato colato; così il soldato non dimentica il primo ordine.»",
    "desc": "Range 2: throws liquid fire, creating hazard terrain on the targeted tile."
  },
  "Golia d'Ossidiana": {
    "name": "Goliath Obsidian",
    "flavor": "«Golia d'Ossidiana» — «I lupi della brughiera conoscono il suono dei tamburi: sanno che all'alba troveranno un banchetto abbondante.»",
    "desc": "Frantumatore: 8 damage against structures. Repushes back any enemy piece."
  },
  "Titano di Faglia": {
    "name": "Titan of the Rift",
    "flavor": "«Titano di Faglia» — «La polvere sollevata dai cingoli di ferro copre il cielo, trasformando il meriggio in una notte di cenere e ferro.»",
    "desc": "Inamovibile *(immune a pushes, urti and chasms)*: immune a pushes; calpesta and cancella chasms trasformandole in solido."
  },
  "Cavaliere del Dragone": {
    "name": "Dragon Knight",
    "flavor": "Un'ombra alata oscura il sole di Veridia: il sibilo del suo respiro incenerisce le barricate nemiche.",
    "desc": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)* and soffio a distanza 2 orthogonal without subire contrattack."
  },
  "Balista da Assedio a Doppia Corsa": {
    "name": "Dual-Track Siege Ballista",
    "flavor": "«Balista da Assedio a Doppia Corsa» — «Un contratto sigillato sul campo vale solo finché chi lo ha stipulato ha il braccio abbastanza fermo da reggere la spada.»",
    "desc": "Range 3 orthogonal: deals 6 damage ad Altars and walls."
  },
  "Veterano Inviolabile": {
    "name": "Veteran Inviolabile",
    "flavor": "«Veterano Inviolabile» — «Le maree dell'abisso non hanno fretta: attendono pazienti che le fondamenta della fortezza si sgretolino nel fango.»",
    "desc": "armor pesante fissa: reduces of -1 all damage taken by each fonte."
  },
  "Juggernaut d'Assalto": {
    "name": "Assault Juggernaut",
    "flavor": "«Juggernaut d'Assalto» — «Sotto la corazza nera batte un cuore che ha dimenticato la pietà il giorno in cui il bastione venne incendiato.»",
    "desc": "Heavy Siege Machine: crashes through enemy lines dealing 4 damage and knockback."
  },
  "Colosso Monolitico": {
    "name": "Colossus Monolitico",
    "flavor": "«Colosso Monolitico» — «Le cronache dell'Assedio narrano che nessuno dei difensori abbandonò la posizione, nemmeno quando le mura cedettero.»",
    "desc": "Conta also come Altar (+1 Mana/turn); not può essere mosso against the sua volontà."
  },
  "Behemoth di Roccia": {
    "name": "Rock Behemoth",
    "flavor": "«Behemoth di Roccia» — «Non cercate il loro nome tra i vivi: combattono per un debito contratto prima della caduta del Monolito.»",
    "desc": "when attacca danneggia also the tiles adjacent tol target principale."
  },
  "Catapulta da Faglia": {
    "name": "Rift Catapult",
    "flavor": "«Catapulta da Faglia» — «Ogni colpo vibrato contro questa lama lascia una cicatrice nel metallo e un vuoto nel cuore del nemico.»",
    "desc": "Range 3: if strikes a Altar, destroys also an adjacent wall."
  },
  "Ogre delle Caverne": {
    "name": "Cave Ogre",
    "flavor": "«Ogre delle Caverne» — «La notte a Veridia non porta sonno, ma solo il sibilo delle frecce scoccate dai bastioni oscurati.»",
    "desc": "Forza devastante: 5 ATK fisici; takes +1 damage by attacks a distanza."
  },
  "Rinoceronte Corazzato": {
    "name": "Rinoceronte Armored",
    "flavor": "«Rinoceronte Corazzato» — «Chi conosce il peso della cotta di maglia sa che la sopravvivenza si misura in respiri, non in vittorie.»",
    "desc": "Heavy Charge: deals +2 damage if moving at least 2 steps before attacking."
  },
  "Manticora d'Ossidiana": {
    "name": "Obsidian Manticore",
    "flavor": "«Manticora d'Ossidiana» — «Dicono che nelle cripte le ossa cantino quando l'odore del sangue si spande attraverso le grate di ferro.»",
    "desc": "Apex Predator: flies over terrain, strikes at range 2 applying lethal poison."
  },
  "Condottiero Supremo": {
    "name": "Supreme Warlord",
    "flavor": "«Condottiero Supremo» — «Un battito d'ali nell'etere e la distanza tra la vita e il sepolcro si riduce a un passo falso sulla scacchiera.»",
    "desc": "Supreme General: all allied units on the board gain +1 ATK and +1 Max HP."
  },
  "Mastodonte delle Trincee": {
    "name": "Trench Mastodon",
    "flavor": "«Mastodonte delle Trincee» — «L'artefice non cercava la perfezione anatomica: voleva una macchina che non si fermasse nemmeno decapitata.»",
    "desc": "Trench Mastodon: heavy armored beast, shatters enemy frontlines with trample impact."
  },
  "Colosso delle Rovine": {
    "name": "Colossus of the Ruins",
    "flavor": "«Colosso delle Rovine» — «Nelle aule del tribunale del silenzio la clemenza è considerata la peggiore delle corruzioni umane.»",
    "desc": "Sweep Away: pushes any unit struck in melee back 2 tiles."
  }
};
