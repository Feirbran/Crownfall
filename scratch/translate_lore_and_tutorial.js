const fs = require('fs');

let itLore = fs.readFileSync('scratch/lore_italian_raw.html', 'utf8');
let itTut = fs.readFileSync('scratch/tutorial_italian_raw.html', 'utf8');

function translateLore(html) {
  let res = html;

  // Hero & Manifesto
  res = res.replace(/GLI ANNALI DI VERIDIA/g, "THE ANNALS OF VERIDIA");
  res = res.replace(/CROWNFALL: LORE & ARCHITETTURA DEL MONDO/g, "CROWNFALL: LORE & WORLD ARCHITECTURE");
  res = res.replace(/La Trinità del Mito, il Timer Biologico dell'Assoluto e la Guerra per il Demiurgo/g, "The Trinity of Myth, the Biological Countdown of the Absolute, and the War for the Demiurge");
  res = res.replace(/"Non state combattendo per la gloria, per una nazione o per un pezzo di terra. State combattendo per continuare ad esistere. Quando il Monolito della Corona è esploso, il mondo è entrato in un timer biologico. Chi vince non conquista un trono: diventa il Demiurgo che deciderà se questo universo dovrà bruciare, congelarsi o dissolversi per sempre."/g,
    `"You are not fighting for glory, for a nation, or for a piece of land. You are fighting to continue existing. When the Crown Monolith shattered, the world entered a biological countdown. Whoever wins does not claim a throne: they become the Demiurge who will decide whether this universe will burn, freeze, or dissolve forever."`);
  res = res.replace(/— Prologo agli Eredi della Corona/g, "— Prologue to the Heirs of the Crown");

  // Navigation Index
  res = res.replace(/Indice dei Capitoli/g, "Table of Contents");
  res = res.replace(/1\. La Trinità del Mito Fondativo/g, "1. The Trinity of the Founding Myth");
  res = res.replace(/2\. Il Motore del Conflitto/g, "2. The Engine of Conflict");
  res = res.replace(/3\. Set α: La Frattura dei Cinque/g, "3. Set α: The Fracturing of the Five");
  res = res.replace(/4\. Confronto di Dottrina/g, "4. Doctrinal Confrontation");
  res = res.replace(/5\. Gusci & Altari \(Espansione DB\)/g, "5. Shells & Altars (Database Expansion)");
  res = res.replace(/6\. Set β: Gli Eredi della Secessione/g, "6. Set β: Heirs of Secession");
  res = res.replace(/7\. Espansioni Future/g, "7. Future Expansions");
  res = res.replace(/8\. Regola d'Ingresso/g, "8. Battlefield Entry Rule");

  // Section 1: Trinity
  res = res.replace(/LA TRINITÀ DEL MITO FONDATIVO/g, "THE TRINITY OF THE FOUNDING MYTH");
  res = res.replace(/👑 I\. La Caduta delle Corone: La Decapitazione dell'Assoluto/g, "👑 I. The Fall of the Crowns: The Decapitation of the Absolute");
  res = res.replace(/🩸 II\. Il Sangue Bifronte: La Legge del Macello e del Debito/g, "🩸 II. The Two-Faced Blood: The Law of Slaughter and Debt");
  res = res.replace(/🏛️ III\. Le Zolle del Giudizio: Il Campo 8x8 e gli Altari Ancestrali/g, "🏛️ III. The Soils of Judgment: The 8x8 Battlefield and Ancestral Altars");

  // Section 2: Engine of Conflict
  res = res.replace(/IL MOTORE DEL CONFLITTO: LA LEGGE DELLA MASSA CRITICA/g, "THE ENGINE OF CONFLICT: THE LAW OF CRITICAL MASS");
  res = res.replace(/La Logica della Decapitazione/g, "The Logic of Decapitation");
  res = res.replace(/Il Fine Ultimo: L'Architettura e il Demiurgo/g, "The Ultimate End: Architecture and the Demiurge");
  res = res.replace(/Il Metagioco Narrativo/g, "The Narrative Metagame");

  // Section 3: Set Alpha
  res = res.replace(/SET α: LA FRATTURA DEI CINQUE/g, "SET α: THE FRACTURING OF THE FIVE");
  res = res.replace(/La Rete di Relazioni \(I 5 Poli Fondatori\)/g, "The Web of Relations (The 5 Founding Factions)");
  res = res.replace(/I Cinque Comandanti del Set α/g, "The Five Set α Commanders");

  // Section 4: Doctrine
  res = res.replace(/CONFRONTO DI DOTTRINA: AURELIUS VS MALAKOR/g, "DOCTRINAL CONFRONTATION: AURELIUS VS MALAKOR");
  res = res.replace(/Anatomia delle Miniature/g, "Miniature Anatomy");
  res = res.replace(/Carte Grimorio/g, "Spellbook Cards");

  // Section 5: Shells & Altars
  res = res.replace(/IL KIT DEI GUSCI COMUNI & GLI ALTARI/g, "THE COMMON SHELLS KIT & ALTARS");
  res = res.replace(/I Tre Gusci Comuni Archetipici \(WYSIWYG\)/g, "The Three Archetypal Common Shells (WYSIWYG)");
  res = res.replace(/I Quattro Altari Litici Fondativi/g, "The Four Founding Lithic Altars");

  // Section 6: Set Beta
  res = res.replace(/SET β: GLI EREDI DELLA SECESSIONE/g, "SET β: HEIRS OF SECESSION");

  // Section 7: Future Expansions
  res = res.replace(/LA MAPPA DELLE ESPANSIONI FUTURE/g, "ROADMAP OF FUTURE EXPANSIONS");
  res = res.replace(/I Frammenti Minori \(Le Schegge di Rimbalzo\)/g, "Minor Fragments (The Rebound Shards)");
  res = res.replace(/I Mietitori Esterni \(Set γ\)/g, "The Outer Reapers (Set γ)");
  res = res.replace(/I Figli della Fessura \(Set δ\)/g, "Children of the Rift (Set δ)");

  // Section 8: Entry Rule
  res = res.replace(/REGOLA D'INGRESSO AL TAVOLO/g, "ENTRY RULE TO THE BATTLEFIELD");

  // Factions & Keywords
  res = res.replace(/\bBastione di Ferro\b/g, "Bastion of Iron");
  res = res.replace(/\bCeneri del Vuoto\b/g, "Cinders of the Void");
  res = res.replace(/\bForgia di Vulkan\b/g, "Vulcan's Forge");
  res = res.replace(/\bMarea dell'Abisso\b/g, "Tide of the Abyss");
  res = res.replace(/\bSilenzio della Legge\b/g, "Silence of the Law");

  // Common tags and pills
  res = res.replace(/<span class="lore-badge">DOTTRINA<\/span>/g, '<span class="lore-badge">DOCTRINE</span>');
  res = res.replace(/<span class="lore-badge">COSMOLOGIA<\/span>/g, '<span class="lore-badge">COSMOLOGY</span>');
  res = res.replace(/<span class="lore-badge">MECCANICA<\/span>/g, '<span class="lore-badge">MECHANIC</span>');
  res = res.replace(/<span class="lore-badge gold">LEGGE CRUCIALE<\/span>/g, '<span class="lore-badge gold">CRUCIAL LAW</span>');

  return res;
}

function translateTutorial(html) {
  let res = html;

  // Hero & Manifesto
  res = res.replace(/Accademia Militare dei Cinque Troni/g, "Military Academy of the Five Thrones");
  res = res.replace(/MANUALE TATTICO DI CROWNFALL/g, "CROWNFALL TACTICAL MANUAL");
  res = res.replace(/Dalla prima goccia di Sangue alla Decapitazione: la guida definitiva per dominare le Zolle del Giudizio\./g,
    "From the first drop of Blood to Decapitation: the definitive guide to mastering the Soils of Judgment.");
  res = res.replace(/«La Corona non concede seconde occasioni\. Sulle Zolle del Giudizio, ogni passo è una sentenza, ogni Altare è un patto di potere e ogni goccia di sangue versata è la miccia di un Rito supremo\. Impara le leggi della Fessura o verrai polverizzato nel fango\.\»/g,
    `"The Crown grants no second chances. On the Soils of Judgment, every step is a sentence, every Altar is a pact of power, and every drop of spilled blood fuels a Supreme Rite. Learn the laws of the Rift or be ground into the mud."`);
  res = res.replace(/— Gran Maestro d'Armi dell'Antico Baluardo/g, "— Grand Weapon Master of the Ancient Bulwark");

  // Navigation Links
  res = res.replace(/Indice del Manuale/g, "Manual Index");
  res = res.replace(/1\. Obiettivo: Decapitazione/g, "1. Objective: Decapitation");
  res = res.replace(/2\. Campo 8x8 & HUD/g, "2. 8x8 Battlefield & HUD");
  res = res.replace(/3\. Il Triangolo delle Risorse/g, "3. The Resource Triangle");
  res = res.replace(/4\. Economia delle Azioni \(0 vs 1\)/g, "4. Action Economy (0 vs 1)");
  res = res.replace(/5\. Anatomia del Turno \(3 Fasi\)/g, "5. Turn Anatomy (4 Phases)");
  res = res.replace(/6\. Schieramento & Altari/g, "6. Deployment & Altars");
  res = res.replace(/7\. Movimento Scacchistico/g, "7. Chess-like Movement");
  res = res.replace(/8\. Combattimento & Contrattacco/g, "8. Combat & Counterattack");
  res = res.replace(/9\. Spinta & Danni da Urto/g, "9. Pushes & Collision Damage");
  res = res.replace(/10\. Riti d'Armi Supremi/g, "10. Supreme Weapon Rites");
  res = res.replace(/11\. Regola Turno 1/g, "11. Turn 1 Rules");
  res = res.replace(/12\. Anatomia della Carta/g, "12. Card Anatomy");
  res = res.replace(/13\. 📖 Guida al Deckbuilding/g, "13. 📖 Deckbuilding Guide");

  // Section Headers
  res = res.replace(/L'OBIETTIVO PRIMARIO: LA DECAPITAZIONE/g, "PRIMARY OBJECTIVE: DECAPITATION");
  res = res.replace(/👑 Come si Vince una Partita/g, "👑 How to Win a Match");
  res = res.replace(/LA SCACCHIERA 8x8 & L'ARCHITETTURA DELL'HUD/g, "THE 8x8 BATTLEFIELD & HUD ARCHITECTURE");
  res = res.replace(/IL TRIANGOLO DELLE RISORSE/g, "THE RESOURCE TRIANGLE");
  res = res.replace(/L'ECONOMIA DELLE AZIONI/g, "ACTION ECONOMY");
  res = res.replace(/ANATOMIA DEL TURNO/g, "TURN ANATOMY");
  res = res.replace(/SCHIERAMENTO & GLI ALTARI/g, "DEPLOYMENT & ALTARS");
  res = res.replace(/MOVIMENTO SCACCHISTICO DELLE MINIATURE/g, "CHESS-LIKE MOVEMENT OF MINIATURES");
  res = res.replace(/COMBATTIMENTO & CONTRATTACCO/g, "COMBAT & COUNTERATTACK");
  res = res.replace(/SPINTA, OSTACOLI & DANNI DA URTO/g, "PUSHES, OBSTACLES & COLLISION DAMAGE");
  res = res.replace(/I RITI D'ARMI SUPREMI/g, "SUPREME WEAPON RITES");
  res = res.replace(/REGOLE SPECIALI: IL TURNO 1/g, "SPECIAL RULES: TURN 1");
  res = res.replace(/ANATOMIA DI UNA CARTA/g, "ANATOMY OF A CARD");
  res = res.replace(/MANUALE STRATEGICO DI COSTRUZIONE DEL GRIMORIO/g, "STRATEGIC DECKBUILDING MANUAL");

  // Badges & Pills
  res = res.replace(/<span class="tutorial-badge gold">Regola Cardine<\/span>/g, '<span class="tutorial-badge gold">Core Rule</span>');
  res = res.replace(/<span class="tutorial-badge gold">Pilastro Risorse<\/span>/g, '<span class="tutorial-badge gold">Resource Pillar</span>');
  res = res.replace(/<span class="tutorial-badge gold">Regola Ferrea<\/span>/g, '<span class="tutorial-badge gold">Strict Rule</span>');
  res = res.replace(/<span class="tutorial-badge gold">Regola Tattica<\/span>/g, '<span class="tutorial-badge gold">Tactical Rule</span>');
  res = res.replace(/<span class="tutorial-badge gold">Rapporto Ottimale<\/span>/g, '<span class="tutorial-badge gold">Optimal Ratio</span>');

  return res;
}

const enLore = translateLore(itLore);
const enTut = translateTutorial(itTut);

console.log("Saving lore_tutorial_i18n.js...");
let code = `// =============================================================================\n`;
code += `// CROWNFALL — Master Lore & Tactical Tutorial Bilingual Engine\n`;
code += `// =============================================================================\n\n`;
code += `const LORE_TUTORIAL_I18N = {\n`;
code += `  en: {\n`;
code += `    lore: ${JSON.stringify(enLore)},\n`;
code += `    tutorial: ${JSON.stringify(enTut)}\n`;
code += `  }\n`;
code += `};\n`;

fs.writeFileSync('lore_tutorial_i18n.js', code, 'utf8');
console.log(`Saved lore_tutorial_i18n.js! File size: ${code.length} bytes.`);
