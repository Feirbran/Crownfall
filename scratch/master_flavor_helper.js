const fs = require('fs');

console.log("Preparing master flavor text generator for Crownfall...");

// Faction-specific narrative templates & evocative generators based on name and traits
function generateCardFlavor(name, card, faction) {
  const n = name.toLowerCase();
  const desc = (card.desc || '').toLowerCase();
  const type = card.type || 'unit';

  // Specifica per tipo e fazione
  if (type === 'altar') {
    if (faction === 'Ferro') return `I plinti di granito affondano nelle viscere di Veridia, ancorando la scacchiera al ferro antico.`;
    if (faction === 'Ceneri') return `Sotto la cenere fredda covano le anime di chi ha giurato fedeltà oltre la dissoluzione della carne.`;
    if (faction === 'Forgia') return `Il crogiolo alchemico non si spegne: fonde il metallo grezzo nel calore della terra.`;
    if (faction === 'Marea') return `Le maree telluriche convergono verso questo fulcro, piegando le linee di gravità circostanti.`;
    if (faction === 'Silenzio') return `Un pilastro di marmo immacolato dinanzi al quale perfino il sangue cessa di gridare vendetta.`;
    return `Un monumento litico che canalizza la linfa tellurica attraverso le zolle consacrate.`;
  }

  if (type === 'spell' || type === 'reaction') {
    if (faction === 'Ferro') {
      if (n.includes('scudo') || n.includes('muro') || n.includes('difesa')) return `Il metallo battezzato nell'olio della fortezza non cede alla violenza del fendente.`;
      if (n.includes('carica') || n.includes('sfondamento') || n.includes('breccia')) return `Un singolo passo deciso in avanti è sufficiente a frantumare l'illusione di sicurezza del nemico.`;
      return `L'ordine impartito dal comandante risuona come un rintocco di campana nelle armature.`;
    }
    if (faction === 'Ceneri') {
      if (n.includes('sangue') || n.includes('salasso') || n.includes('patto')) return `Ogni goccia versata è un tributo riscosso dalla terra affamata di anime.`;
      if (n.includes('esplosione') || n.includes('fuoco') || n.includes('brace')) return `Ciò che arde distrugge il passato, lasciando solo cenere sterile al proprio risveglio.`;
      return `I sussurri dei caduti strisciano tra le crepe della scacchiera, reclamando un nuovo corpo.`;
    }
    if (faction === 'Forgia') {
      if (n.includes('fusione') || n.includes('fiamma') || n.includes('scoria')) return `Il metallo incandescente non distingue tra carne nemica e pietra: consuma ogni cosa.`;
      return `Una scarica di vapore ad alta pressione risveglia gli ingranaggi dormienti della macchina.`;
    }
    if (faction === 'Marea') {
      if (n.includes('vortice') || n.includes('onda') || n.includes('faglia')) return `Lo spazio si incurva su sé stesso, trascinando i giganti verso la caduta inesorabile.`;
      return `L'abisso respira: un battito d'ali nell'etere e le distanze si azzerano sulla plancia.`;
    }
    if (faction === 'Silenzio') {
      if (n.includes('sigillo') || n.includes('decima') || n.includes('legge') || n.includes('ordine')) return `La sentenza è scritta prima ancora che la colpa venga pronunciata dalla bocca del reo.`;
      return `Il silenzio assoluto non è assenza di suono, ma la presenza schiacciante della Regola.`;
    }
    return `La formula antica riecheggia tra i frammenti della Corona, piegando la materia al volere del Demiurgo.`;
  }

  // Truppe e colossi
  if (faction === 'Ferro') {
    if (n.includes('fante') || n.includes('guardia') || n.includes('soldato') || n.includes('recluta')) return `Un giuramento d'acciaio stretto attorno all'elsa: non un passo indietro finché il battito non cessa.`;
    if (n.includes('picca') || n.includes('lancia') || n.includes('alabarda')) return `La foresta di ferro attende la carica: chi si avventa su queste punte incontra la fine.`;
    if (n.includes('cavaliere') || n.includes('destriero') || n.includes('cavallo')) return `Il trotto pesante frantuma il selciato e scavalca le barricate con ferocia meccanica.`;
    if (n.includes('ariete') || n.includes('balista') || n.includes('titano') || n.includes('colosso')) return `Un bastione semovente scolpito nel basalto: non c'è mura che ne regga l'impatto.`;
    if (n.includes('balestr') || n.includes('tiro') || n.includes('arciere')) return `Il dardo d'acciaio sibila nell'aria fredda, trafiggendo la cotta di maglia senza pietà.`;
    return `Soldati nati nella polvere del bastione, temprati per resistere al crollo del mondo.`;
  }

  if (faction === 'Ceneri') {
    if (n.includes('scheletro') || n.includes('ossa') || n.includes('cadavere') || n.includes('ghoul')) return `Le ossa non conoscono la stanchezza né la paura della morte: obbediscono al richiamo del Monolito.`;
    if (n.includes('spirito') || n.includes('ombra') || n.includes('spettro') || n.includes('banshee')) return `Una sagoma eterea che scivola tra le zolle fredde, lasciando una scia di gelo lunare.`;
    if (n.includes('verme') || n.includes('carogna') || n.includes('kamikaze') || n.includes('guscio')) return `Nato dal fango imputridito della fossa comune, serve da concime per la gloria del Trono.`;
    if (n.includes('drago') || n.includes('abominio') || n.includes('colosso')) return `Un mostro di membra ricucite che avanza tra le fiamme, assetato di linfa vitale.`;
    return `Creature strappate all'oblio del sepolcro per combattere un'ultima, disperata guerra.`;
  }

  if (faction === 'Forgia') {
    if (n.includes('automa') || n.includes('rottame') || n.includes('golem') || n.includes('mecc')) return `Ingranaggi di bronzo e vapore che pulsano con la furia instancabile del magma sotterraneo.`;
    if (n.includes('mastro') || n.includes('forgiatore') || n.includes('artefice') || n.includes('genio')) return `L'incudine modella la materia imperfetta; il fuoco rimuove ogni debolezza mortale.`;
    if (n.includes('colosso') || n.includes('golia') || n.includes('cannone') || n.includes('fornace')) return `Una massa titanica di piastre rivettate che marcia inesorabile verso la trincea avversaria.`;
    return `Creature di metallo e fiamma viva forgiate nel cuore ardente della montagna ferita.`;
  }

  if (faction === 'Marea') {
    if (n.includes('sonda') || n.includes('astrale') || n.includes('etereo') || n.includes('vedetta')) return `Occhi di quarzo che scrutano l'abisso stellare e calcolano la curvatura delle zolle.`;
    if (n.includes('vortice') || n.includes('onda') || n.includes('marea') || n.includes('tessitore')) return `Un flusso continuo che attira e devia, trasformando la forza nemica nella sua stessa rovina.`;
    if (n.includes('corsaro') || n.includes('scivolatore') || n.includes('riflesso')) return `Un'ombra liquida che scivola sulla superficie della scacchiera, scomparendo all'impatto.`;
    return `Guerrieri dell'abisso che si muovono al ritmo delle correnti celesti e telluriche.`;
  }

  if (faction === 'Silenzio') {
    if (n.includes('censore') || n.includes('inquisitore') || n.includes('giudice') || n.includes('arbitro')) return `La giustizia dell'Assoluto non ammette sfumature: ogni trasgressione viene cancellata con piombo fuso.`;
    if (n.includes('monaco') || n.includes('novizio') || n.includes('scriba') || n.includes('penitente')) return `Labbra sigillate dal piombo e occhi chiusi al mondo: la preghiera è l'arma suprema.`;
    if (n.includes('paladino') || n.includes('guardiano') || n.includes('esecutore') || n.includes('giustiziere')) return `La spada cala inflessibile sulla colpa, ristabilendo l'ordine matematico del Monolito.`;
    return `Servitori della Legge che camminano nel silenzio sacro della cattedrale d'avorio.`;
  }

  // Neutrale
  if (n.includes('mercenario') || n.includes('veterano') || n.includes('recluta') || n.includes('scudiero')) return `Hanno percorso ogni trincea di Veridia. Combattono per chi ha abbastanza oro per comprare il loro sangue.`;
  if (n.includes('cane') || n.includes('segugio') || n.includes('belva') || n.includes('lupo')) return `Guidati dal fiuto del sangue rappreso, mordono la carne dei fuggitivi senza pietà.`;
  if (n.includes('esploratore') || n.includes('ladro') || n.includes('sentinella') || n.includes('vedetta')) return `Conoscono i passaggi segreti scavati sotto le rovine del Monolito, dove la luce non giunge mai.`;
  return `Figli della desolazione di Veridia, pedine sacrificabili nell'immensa scacchiera del fato.`;
}

console.log("Generator helper defined successfully!");
module.exports = { generateCardFlavor };
