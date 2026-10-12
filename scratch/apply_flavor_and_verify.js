const fs = require('fs');

console.log("Reading cards_alpha.js and cards_i18n.js...");
let alphaContent = fs.readFileSync('cards_alpha.js', 'utf8');
let i18nContent = fs.readFileSync('cards_i18n.js', 'utf8');

// Sample cards to enrich with flavor texts:
const cardFlavorsIT = {
  // Bastione di Ferro
  "Baluardo di Granito Vivente": "Estratto dalle radici del Monolito, non conosce il dubbio né il tremito della terra.",
  "Altare della Fortezza": "I giuramenti pronunciati dinanzi alla pietra non possono essere sciolti neppure dalla morte.",
  "Torretta di Ferro Fuso": "Il metallo liquido ribolle nell'anima della torre, pronto a punire ogni affronto.",
  "Fante Corazzato": "Non hanno occhi per guardare indietro. Hanno solo un giuramento sulle nocche e ferro abbastanza spesso.",
  "Fante con Scudo a Torre": "Un muro di metallo mobile tra i dardi nemici e la vita dei propri confratelli.",
  "Recluta con Brocchiero": "Ha sollevato lo scudo per la prima volta oggi. Forse non ci sarà un domani.",
  "Sentinella del Bastione": "Immobile come una statua sepolcrale finché la lama nemica non sfiora la sua corazza.",
  "Picchiere di Presidio": "Una foresta di punte affilate che tiene a bada anche le bestie più feroci del baratro.",
  "Balestriere della Guardia": "Prendere la mira sulle Zolle è una scienza geometrica: non si calcola il vento, ma la colpa del bersaglio.",
  "Ariete da Breccia": "Nessuna porta resiste quando la determinazione del ferro incontra la fragilità del legno.",
  "Titano della Porta": "Cammina come una fortezza errante, impassibile di fronte alle tempeste e agli incantesimi.",
  "Formazione a Testuggine": "Mille piastre sovrapposte che trasformano un manipolo di uomini in un guscio invulnerabile.",

  // Rogo delle Ceneri
  "Altare delle Ceneri": "Brucia senza consumarsi, nutrito dai rimorsi e dalle ossa dei caduti.",
  "Fante Scheletrico": "La carne svanisce in poche stagioni, ma il dovere verso il Trono non ha scadenza.",
  "Divoratore di Carogne": "Nelle zolle insanguinate non si spreca nulla: ogni brandello è energia per la rinascita.",
  "Cavaliere del Sepolcro": "Cavalca sulle macerie di imperi dimenticati, lasciando solo polvere al suo passaggio.",
  "Mietitore del Rogo": "La sua falce non taglia l'erba, ma il filo sottile che tiene insieme il respiro e l'anima.",

  // Forgia del Magma
  "Altare della Forgia": "Il cuore ardente del vulcano incanalato in condutture di bronzo immortale.",
  "Automa di Rame": "Gli ingranaggi scandiscono il ritmo della distruzione con precisione impeccabile.",
  "Golem di Scoria": "Nato dal rifiuto della fusione, indurito dal freddo della superficie.",
  "Mastro Forgiatore": "Ogni colpo d'incudine corregge una sbavatura nella geometria imperfetta del cosmo.",
  "Colosso di Bronzo": "I suoi passi fanno tremare le fondamenta del reame, calpestando senza distinzione.",

  // Marea Abissale
  "Altare delle Maree": "Respira con il flusso gravitazionale dell'abisso cosmico.",
  "Sussurratore dell'Onda": "Ascolta il silenzio delle profondità e ne traduce la pressione in correnti devastanti.",
  "Corsaro della Nebbia": "Appare dove l'orizzonte si confonde con l'acqua, svanendo prima del contrattacco.",
  "Vortice Abissale": "La spirale che risucchia ogni certezza e fa collassare le distanze sulla scacchiera.",

  // Silenzio Eterno
  "Altare del Silenzio": "Un monolite di marmo bianco che soffoca ogni eco e cancella ogni peccato.",
  "Inquisitore Dogmatico": "Non ascolta confessioni né scuse: la legge della Corona è scolpita in lettere indelebili.",
  "Monaco Cenobita": "Ha cucito le proprie labbra per conservare intatta la parola dell'Assoluto.",
  "Sigillo di Soppressione": "Un istante di quiete assoluta in cui perfino la magia esita e cade a terra.",

  // Neutrali Fondamentali
  "Altare": "Un pilastro litico piantato nel cuore di Veridia, da cui fluisce la linfa tellurica delle zolle.",
  "Recluta di Leva": "Gusci d'argilla e sangue rappreso: la carne da cannone che lastrica la strada della vittoria.",
  "Scudiero Rovinato": "Poggiano la fronte sulla pietra fredda. Quando si rialzano, le loro vene colano ferro liquido.",
  "Segugio Randagio": "Creato dalla polvere e dalla fame, non conosce la paura degli zoccoli o delle spade.",
  "Sentinella delle Mura": "Un blocco di granito con un cuore che batte solo per intercettare il colpo fatale.",
  "Mercenario Veterano": "Ha visto dieci regni crollare e venti re decapitati. Il suo prezzo aumenta ad ogni funerale.",
  "Giavellottiere Cieco": "Non ha bisogno della vista per colpire: percepisce lo spostamento d'aria del colpevole.",
  "Esploratore delle Cripte": "Cammina nel buio tra i sarcofagi come altri camminano sotto il sole di mezzogiorno.",
  "Frantumare la Pietra": "Ciò che il tempo ha unito in ere geologiche, un colpo ben assestato lo restituisce alla polvere.",
  "Marcia Forzata": "Le gambe possono cedere, ma il decreto della Corona ordina un ultimo, decisivo passo."
};

const cardFlavorsEN = {
  "Living Granite Bulwark": "Extracted from the roots of the Monolith, it knows neither doubt nor the trembling of the earth.",
  "Fortress Altar": "Oaths sworn before the stone cannot be undone, not even by death.",
  "Molten Iron Turret": "Liquid metal boils within the soul of the turret, ready to punish any trespass.",
  "Armored Footman": "They have no eyes to look backward. Only an oath branded across their knuckles and iron thick enough.",
  "Tower Shield Footman": "A moving wall of metal between enemy arrows and the breath of his brethren.",
  "Buckler Recruit": "He raised his shield for the very first time today. Tomorrow may never come.",
  "Bastion Sentinel": "Motionless as a tombstone until the enemy's blade grazes its plate.",
  "Garrison Pikeman": "A forest of sharpened points holding back even the wildest beasts of the rift.",
  "Guard Crossbowman": "Aiming across the Soils is a geometric discipline: you calculate not the wind, but the curvature of the target's guilt.",
  "Breaching Ram": "No gate withstands when the resolve of iron clashes against the fragility of wood.",
  "Titan of the Gate": "He strides like a wandering fortress, unmoved by storm or spell.",
  "Testudo Formation": "A thousand overlapping plates that forge a handful of soldiers into an unyielding shell.",

  "Altar of Ashes": "It burns without turning to ash, nourished by remorse and the marrow of the fallen.",
  "Skeletal Footman": "Flesh decays within a few seasons, but service to the Throne never expires.",
  "Carrion Scavenger": "Across the blood-soaked soils nothing is wasted: every shred is fuel for rebirth.",
  "Sepulcher Knight": "Rides upon the rubble of forgotten empires, leaving only dust in his wake.",
  "Pyre Harvester": "His scythe cuts no grass, but the fragile thread binding breath to spirit.",

  "Forge Altar": "The burning core of the furnace channeled through eternal bronze conduits.",
  "Copper Automaton": "Gears ticking the rhythm of destruction with flawless mechanical precision.",
  "Slag Golem": "Born from foundry reject, hardened by the cold winds of the surface.",
  "Master Smith": "Every hammer strike mends a flaw in the cosmos's imperfect geometry.",
  "Bronze Colossus": "His heavy strides shake the foundations of the realm, trampling without distinction.",

  "Tide Altar": "Breathing with the gravitational pull of the cosmic abyss.",
  "Wave Whisperer": "Heeding the silence of deep waters, transmuting pressure into crushing currents.",
  "Mist Corsair": "Appearing where horizon dissolves into water, fading away before the counterstrike.",
  "Abyssal Vortex": "The spiral that swallows all certainty and collapses distance across the checkered soil.",

  "Altar of Silence": "A monolith of white marble smothering every echo and washing clean every transgression.",
  "Dogmatic Inquisitor": "Hearing neither confession nor excuse: the law of the Crown is engraved in indelible stone.",
  "Cenobite Monk": "Having sewn his own lips shut to preserve pristine the utterance of the Absolute.",
  "Suppression Seal": "A heartbeat of absolute quiet where even magic wavers and falls to the earth.",

  "Altar": "A lithic pillar driven into the heart of Veridia, where telluric sap surges through the soils.",
  "Conscript Recruit": "Shells of clay and coagulated blood: fodder paving the avenue of conquest.",
  "Ruined Squire": "They press their brow against the cold stone. When they rise, liquid iron drips from their veins.",
  "Stray Hound": "Fashioned from grit and hunger, knowing no terror of hoof or blade.",
  "Wall Sentinel": "A slab of granite with a pulse beating only to intercept the mortal blow.",
  "Veteran Mercenary": "Witnessed ten kingdoms crumble and twenty kings beheaded. His tariff climbs with every funeral.",
  "Blind Javelinist": "Needing no vision to pierce his mark: sensing the disturbance of air around the guilty.",
  "Crypt Scout": "Treading the dark among sarcophagi as others walk beneath the midday sun.",
  "Shatter Stone": "What geological epochs bound together, one true hammer strike returns to dust.",
  "Forced March": "Limbs may falter, but the decree of the Crown commands one final, decisive stride."
};

console.log("Card flavors prepared:", Object.keys(cardFlavorsIT).length);
