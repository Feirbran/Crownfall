const fs = require('fs');

const cardFlavorsIT = {
  // Bastione di Ferro
  "Baluardo di Granito Vivente": "Estratto dalle radici del Monolito, non conosce il dubbio né il tremito della terra.",
  "Altare della Fortezza": "I giuramenti pronunciati dinanzi alla pietra non possono essere sciolti neppure dalla morte.",
  "Torretta di Ferro Fuso": "Il metallo liquido ribolle nell'anima della torre, pronto a punire ogni affronto.",
  "Fossa dei Picchieri": "Chi cade nella fossa impara che la terra di Veridia ha denti aguzzi come punte d'acciaio.",
  "Contrafforte di Trincea": "Assorbe l'urto affinché le mura non debbano cedere al primo assalto.",
  "Fante Corazzato": "Non hanno occhi per guardare indietro. Hanno solo un giuramento sulle nocche e ferro abbastanza spesso.",
  "Fante con Scudo a Torre": "Un muro di metallo mobile tra i dardi nemici e la vita dei propri confratelli.",
  "Recluta con Brocchiero": "Ha sollevato lo scudo per la prima volta oggi. Forse non ci sarà un domani.",
  "Sentinella del Bastione": "Immobile come una statua sepolcrale finché la lama nemica non sfiora la sua corazza.",
  "Picchiere di Presidio": "Una foresta di punte affilate che tiene a bada anche le bestie più feroci del baratro.",
  "Guardia alla Porta": "La soglia della fortezza è tracciata nel sangue: nessuno passa senza pagare il pedaggio.",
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

let alphaCode = fs.readFileSync('cards_alpha.js', 'utf8');

let updatedCount = 0;
for (const [cardName, flavor] of Object.entries(cardFlavorsIT)) {
  // Regex to match "CardName": { ... desc: "..." }
  // Look for `"CardName":\s*\{[^}]*desc:\s*"`
  const escapedName = cardName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`("${escapedName}":\\s*\\{[^}]*?)(desc:\\s*")`, 'g');
  if (regex.test(alphaCode)) {
    // If not already containing flavor:
    const checkRegex = new RegExp(`"${escapedName}":\\s*\\{[^}]*?flavor:`);
    if (!checkRegex.test(alphaCode)) {
      alphaCode = alphaCode.replace(regex, `$1flavor: "${flavor.replace(/"/g, '\\"')}", $2`);
      updatedCount++;
    }
  } else {
    console.warn("Could not find regex match for card in Alpha:", cardName);
  }
}

fs.writeFileSync('cards_alpha.js', alphaCode, 'utf8');
console.log(`Updated cards_alpha.js: ${updatedCount} cards enriched with flavor!`);
