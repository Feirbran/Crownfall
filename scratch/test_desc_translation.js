const fs = require('fs');
const path = require('path');

const rawCards = JSON.parse(fs.readFileSync(path.join(__dirname, 'raw_cards.json'), 'utf8'));

// Helper for comprehensive description translation
function translateDescription(desc) {
  let s = desc;

  // 1. Keyword parentheticals & headers
  s = s.replace(/Massiccio\s*\*\([^)]*\)\*:\s*immune a spinte\.?/gi, 'Massive *(immune to pushes and collisions)*: immune to pushes.');
  s = s.replace(/Interposizione\s*\*\([^)]*\)\*:\s*i tiri a distanza nemici contro alleati adiacenti deviano su di lui\.?/gi, 'Interposition *(enemy ranged attacks against adjacent allies redirect to this unit)*: enemy ranged attacks against adjacent allies redirect to this unit.');
  s = s.replace(/Presidio\s*\*\([^)]*\)\*:\s*non attacca attivamente;\s*contrattacca a 2 ATT solo se colpita in mischia\.?/gi, 'Garrison *(does not actively attack; only counterattacks if engaged in melee)*: does not actively attack; counterattacks at 2 ATK only if struck in melee.');
  s = s.replace(/Allungo\s*\*\([^)]*\)\*:\s*attacca a 2 caselle senza contrattacco;\s*muove solo avanti o indietro\.?/gi, 'Reach *(can strike 2 tiles in a straight line without taking counterattack)*: attacks at 2 tiles without taking counterattack; moves only forward or backward.');
  s = s.replace(/Allungo\s*\*\([^)]*\)\*:\s*colpisce a 2 caselle in linea retta senza subire contrattacco difensivo\.?/gi, 'Reach *(can strike 2 tiles in a straight line without taking counterattack)*: strikes 2 tiles in a straight line without taking defensive counterattack.');
  s = s.replace(/Allungo\s*\*\([^)]*\)\*:\s*([^\n.;]+)/gi, 'Reach *(can strike 2 tiles in a straight line without taking counterattack)*: $1');
  s = s.replace(/Allungo\s*\*\([^)]*\)\*/gi, 'Reach *(can strike 2 tiles in a straight line without taking counterattack)*');
  s = s.replace(/Flanking\s*\*\([^)]*\)\*:\s*([^\n.;]+)/gi, 'Flanking *(deals bonus damage if target is also engaged by an ally)*: $1');
  s = s.replace(/Flanking\s*\*\([^)]*\)\*/gi, 'Flanking *(deals bonus damage if target is also engaged by an ally)*');
  s = s.replace(/Leap\s*\*\([^)]*\)\*:\s*([^\n.;]+)/gi, 'Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: $1');
  s = s.replace(/Leap\s*\*\([^)]*\)\*/gi, 'Leap *(moves and leaps over pieces and obstacles in an L-pattern)*');
  s = s.replace(/Volante\s*\*\([^)]*\)\*:\s*([^\n.;]+)/gi, 'Flying *(can fly over units and obstacles)*: $1');
  s = s.replace(/Volante\s*\*\([^)]*\)\*/gi, 'Flying *(can fly over units and obstacles)*');
  s = s.replace(/Infiltratore\s*\*\([^)]*\)\*:\s*([^\n.;]+)/gi, 'Infiltrator *(can deploy on opponent\'s half)*: $1');
  s = s.replace(/Infiltratore\s*\*\([^)]*\)\*/gi, 'Infiltrator *(can deploy on opponent\'s half)*');
  s = s.replace(/Furtività\s*\*\([^)]*\)\*:\s*([^\n.;]+)/gi, 'Stealth *(cannot be targeted until its first attack)*: $1');
  s = s.replace(/Furtività\s*\*\([^)]*\)\*/gi, 'Stealth *(cannot be targeted until its first attack)*');

  // Common replacements
  const replacements = [
    // PV & Stats
    [/(\d+)\s*PV\b/g, '$1 HP'],
    [/(\d+)\s*ATT\b/g, '$1 ATK'],
    [/\+1 Mana\./g, '+1 Mana.'],
    [/\+2 Mana\./g, '+2 Mana.'],
    
    // Core mechanics & keywords
    [/Copertura:\s*-2 danni fisici adiacenti\.?/gi, 'Cover: -2 adjacent physical damage taken.'],
    [/Armatura:\s*riduce di -1 ogni danno fisico subito\s*\(minimo 1\)\.?/gi, 'Armor: reduces incoming physical damage by 1 (min 1).'],
    [/Armatura titanica:\s*subisce sempre -1 danno fisico da ogni fonte\.?/gi, 'Titanic Armor: always takes -1 physical damage from all sources.'],
    [/Muro di Scudi:\s*alleati e Altari adiacenti sono immuni a danni da impatto contro ostacoli\.?/gi, 'Shield Wall: adjacent allies and Altars are immune to collision damage against obstacles.'],
    [/Tiro Coperto:\s*Gittata 2 senza contrattacco;\s*non contrattacca in mischia\.?/gi, 'Cover Fire: Range 2 without counterattack; does not counterattack in melee.'],
    [/Reach\s*\(Gittata 2\)/gi, 'Reach (Range 2)'],
    [/Frattura:\s*distruggendo un Altare crea una Voragine permanente impassabile\.?/gi, 'Fracture: destroying an Altar creates a permanent impassable Chasm.'],
    [/Schianto:\s*spinge indietro di 2 caselle il bersaglio in mischia\s*\(\+2 danni urto\)\.?/gi, 'Slam: pushes melee target back 2 tiles (+2 collision damage).'],
    [/Spazza via:\s*spinge di 2 caselle all'indietro qualsiasi unità che colpisce in mischia\.?/gi, 'Sweep Away: pushes any unit struck in melee back 2 tiles.'],
    [/Inarrestabile:\s*riduce tutti i danni subiti di 1\.\s*Immune a spinte e trascinamenti\.?/gi, 'Unstoppable: reduces all damage taken by 1. Immune to pushes and pulls.'],

    // Phrases
    [/Alleati adiacenti infliggono \+1 danno extra durante il contrattacco\.?/gi, 'Adjacent allies deal +1 bonus damage during counterattack.'],
    [/Contrattacca a distanza 2 se un alleato adiacente subisce attacchi ortogonali\.?/gi, 'Counterattacks at range 2 if an adjacent ally suffers orthogonal attacks.'],
    [/Nemici che muovono adiacenti a questa struttura subiscono 1 danno immediato\.?/gi, 'Enemies that move adjacent to this structure take 1 immediate damage.'],
    [/Assorbe 1 danno subito da un alleato adiacente trasferendolo su di sé\.?/gi, 'Absorbs 1 damage taken by an adjacent ally, transferring it to itself.'],
    [/Ha 1 armatura temporanea solo nel primo round in cui subisce un attacco\.?/gi, 'Has 1 temporary armor only in the first round it suffers an attack.'],
    [/I nemici non possono attraversare le caselle ortogonalmente adiacenti a lui\.?/gi, 'Enemies cannot cross tiles orthogonally adjacent to this unit.'],
    [/Comandante e alleati adiacenti ad Altari azzerano i danni a distanza per 1 round\.?/gi, 'Commander and allies adjacent to Altars nullify ranged damage for 1 round.'],
    [/2 alleati diventano immuni a spinte,\s*trascinamenti e danni urto fino al prossimo turno\.?/gi, '2 allies become immune to pushes, pulls and collision damage until next turn.'],
    [/Alleati adiacenti tra loro ottengono \+1 armatura;\s*non possono muovere in questo turno\.?/gi, 'Allies adjacent to each other gain +1 armor; cannot move this turn.'],
    [/Un'unità con armatura muove di 1 casella extra a costo 0 Azioni e spinge ostacoli\.?/gi, 'An armored unit moves 1 extra tile at 0 Action cost and pushes obstacles.'],
    [/Ripristina 3 PV a un Altare alleato o conferisce 3 PV temporanei a una struttura\.?/gi, 'Restores 3 HP to an ally Altar or grants 3 temporary HP to a structure.'],
    [/Rimuove permanentemente armature e scudi passivi da un nemico entro 3 passi\.?/gi, 'Permanently removes armor and passive shields from an enemy within 3 steps.'],
    [/Reazione su attacco mischia:\s*riduce il danno di 2 e infligge 2 danni all'attaccante\.?/gi, 'Reaction on melee attack: reduces damage by 2 and deals 2 damage to attacker.'],
    [/Reazione:\s*azzera completamente il danno di un attacco a distanza nemico\.?/gi, 'Reaction: completely nullifies damage from an enemy ranged attack.'],
    [/Reazione:\s*alla morte di un alleato,\s*infligge 2 danni immediati all'uccisore\.?/gi, 'Reaction: on ally death, deals 2 immediate damage to the slayer.'],
    [/Reazione:\s*quando subisci danno,\s*trasferisci 3 danni su una truppa nemica\.?/gi, 'Reaction: when taking damage, redirects 3 damage to an enemy troop.'],
    [/Reazione:\s*quando un Altare subisce danno letale,\s*sopravvive a 1 PV diventando Blocco\.?/gi, 'Reaction: when an Altar suffers lethal damage, it survives at 1 HP, becoming a Block.'],

    // Vocabulary rules
    [/Reazione su attacco mischia:/gi, 'Reaction on melee attack:'],
    [/Reazione:\s*/gi, 'Reaction: '],
    [/Sortilegio:\s*/gi, 'Spell: '],
    [/Gittata\s*(\d+)/gi, 'Range $1'],
    [/senza subire contrattacco/gi, 'without taking counterattack'],
    [/senza contrattacco/gi, 'without taking counterattack'],
    [/non contrattacca in mischia/gi, 'does not counterattack in melee'],
    [/infligge (\d+) danni anziché (\d+) se attacca con Aggiramento/gi, 'deals $1 damage instead of $2 when attacking with Flanking'],
    [/infligge (\d+) danni/gi, 'deals $1 damage'],
    [/infligge (\d+) danno/gi, 'deals $1 damage'],
    [/subisce (\d+) danni/gi, 'takes $1 damage'],
    [/subisce (\d+) danno/gi, 'takes $1 damage'],
    [/subiscono (\d+) danni/gi, 'take $1 damage'],
    [/subiscono (\d+) danno/gi, 'take $1 damage'],
    [/subisce danni/gi, 'takes damage'],
    [/subisce danno/gi, 'takes damage'],
    [/danni fisici/gi, 'physical damage'],
    [/danno fisico/gi, 'physical damage'],
    [/danni da impatto/gi, 'collision damage'],
    [/danno da impatto/gi, 'collision damage'],
    [/danni urto/gi, 'collision damage'],
    [/danno urto/gi, 'collision damage'],
    [/danni ad area/gi, 'area damage'],
    [/danno ad area/gi, 'area damage'],
    [/danni/gi, 'damage'],
    [/danno/gi, 'damage'],
    [/alleato adiacente/gi, 'adjacent ally'],
    [/alleati adiacenti/gi, 'adjacent allies'],
    [/nemico adiacente/gi, 'adjacent enemy'],
    [/nemici adiacenti/gi, 'adjacent enemies'],
    [/caselle adiacenti/gi, 'adjacent tiles'],
    [/casella adiacente/gi, 'adjacent tile'],
    [/adiacente a/gi, 'adjacent to'],
    [/adiacenti a/gi, 'adjacent to'],
    [/adiacente/gi, 'adjacent'],
    [/adiacenti/gi, 'adjacent'],
    [/alleato/gi, 'ally'],
    [/alleati/gi, 'allies'],
    [/nemico/gi, 'enemy'],
    [/nemici/gi, 'enemies'],
    [/avversario/gi, 'opponent'],
    [/avversari/gi, 'opponents'],
    [/bersaglio/gi, 'target'],
    [/bersagli/gi, 'targets'],
    [/truppa/gi, 'troop'],
    [/truppe/gi, 'troops'],
    [/unità/gi, 'unit'],
    [/struttura/gi, 'structure'],
    [/strutture/gi, 'structures'],
    [/Altare alleato/gi, 'ally Altar'],
    [/Altari alleati/gi, 'ally Altars'],
    [/Altare nemico/gi, 'enemy Altar'],
    [/Altari nemici/gi, 'enemy Altars'],
    [/Altare/gi, 'Altar'],
    [/Altari/gi, 'Altars'],
    [/Comandante/gi, 'Commander'],
    [/casella/gi, 'tile'],
    [/caselle/gi, 'tiles'],
    [/linea retta/gi, 'straight line'],
    [/in mischia/gi, 'in melee'],
    [/a distanza/gi, 'ranged'],
    [/attacco a distanza/gi, 'ranged attack'],
    [/attacchi a distanza/gi, 'ranged attacks'],
    [/attacco mischia/gi, 'melee attack'],
    [/attacchi mischia/gi, 'melee attacks'],
    [/contrattacco/gi, 'counterattack'],
    [/contrattacca/gi, 'counterattacks'],
    [/ortogonale/gi, 'orthogonal'],
    [/ortogonali/gi, 'orthogonal'],
    [/ortogonalmente/gi, 'orthogonally'],
    [/diagonale/gi, 'diagonal'],
    [/diagonali/gi, 'diagonal'],
    [/diagonalmente/gi, 'diagonally'],
    [/muove di (\d+) casella/gi, 'moves $1 tile'],
    [/muove di (\d+) caselle/gi, 'moves $1 tiles'],
    [/muovono/gi, 'move'],
    [/muove/gi, 'moves'],
    [/movimento/gi, 'movement'],
    [/spinge indietro di (\d+) caselle/gi, 'pushes back $1 tiles'],
    [/spinge di (\d+) caselle/gi, 'pushes by $1 tiles'],
    [/spinge/gi, 'pushes'],
    [/trascina di (\d+) caselle/gi, 'pulls by $1 tiles'],
    [/trascina/gi, 'pulls'],
    [/spinte e trascinamenti/gi, 'pushes and pulls'],
    [/spinte/gi, 'pushes'],
    [/trascinamenti/gi, 'pulls'],
    [/pesca (\d+) carte/gi, 'draws $1 cards'],
    [/pesca (\d+) carta/gi, 'draws $1 card'],
    [/pescare (\d+) carte/gi, 'draw $1 cards'],
    [/pescare/gi, 'draw'],
    [/pesca/gi, 'draws'],
    [/scarta (\d+) carte/gi, 'discards $1 cards'],
    [/scarta (\d+) carta/gi, 'discards $1 card'],
    [/scarta/gi, 'discards'],
    [/scartando/gi, 'discarding'],
    [/distrugge/gi, 'destroys'],
    [/distruggendo/gi, 'destroying'],
    [/distrutto/gi, 'destroyed'],
    [/distrutta/gi, 'destroyed'],
    [/sacrifica/gi, 'sacrifices'],
    [/sacrificando/gi, 'sacrificing'],
    [/sacrificio/gi, 'sacrifice'],
    [/alla morte/gi, 'on death'],
    [/all'inizio del proprio turno/gi, 'at the start of their turn'],
    [/all'inizio del turno/gi, 'at the start of the turn'],
    [/alla fine del proprio turno/gi, 'at the end of their turn'],
    [/alla fine del turno/gi, 'at the end of the turn'],
    [/fino al prossimo turno/gi, 'until next turn'],
    [/fino alla fine del turno/gi, 'until end of turn'],
    [/per (\d+) round/gi, 'for $1 round'],
    [/per (\d+) turno/gi, 'for $1 turn'],
    [/in questo turno/gi, 'this turn'],
    [/questo turno/gi, 'this turn'],
    [/prossimo turno/gi, 'next turn'],
    [/prossimo round/gi, 'next round'],
    [/proprio turno/gi, 'their turn'],
    [/turno/gi, 'turn'],
    [/ostacolo/gi, 'obstacle'],
    [/ostacoli/gi, 'obstacles'],
    [/Cimitero/gi, 'Graveyard'],
    [/Grimorio/gi, 'Grimoire'],
    [/Mazzo/gi, 'Deck'],
    [/Sangue/gi, 'Blood'],
    [/Mana/gi, 'Mana'],
    [/Oro/gi, 'Gold'],
    [/armatura/gi, 'armor'],
    [/armature/gi, 'armors'],
    [/scudo/gi, 'shield'],
    [/scudi/gi, 'shields'],
    [/Voragine permanente impassabile/gi, 'permanent impassable Chasm'],
    [/Voragine/gi, 'Chasm'],
    [/Faglia/gi, 'Rift'],
    [/Blocco di Scorie/gi, 'Slag Block'],
    [/Blocco/gi, 'Block'],
    [/Muro/gi, 'Wall'],
    [/Muri/gi, 'Walls'],
    [/ripara (\d+) PV/gi, 'repairs $1 HP'],
    [/ripristina (\d+) PV/gi, 'restores $1 HP'],
    [/cura (\d+) PV/gi, 'heals $1 HP'],
    [/cura/gi, 'heals'],
    [/guadagna/gi, 'gains'],
    [/ottengono/gi, 'gain'],
    [/ottiene/gi, 'gains'],
    [/conferisce/gi, 'grants'],
    [/rimuove/gi, 'removes'],
    [/azzera/gi, 'nullifies'],
    [/riduce/gi, 'reduces'],
    [/riduzione/gi, 'reduction'],
    [/uccisore/gi, 'slayer'],
    [/caduti/gi, 'fallen'],
    [/caduto/gi, 'fallen'],
    [/permanente/gi, 'permanent'],
    [/temporaneo/gi, 'temporary'],
    [/temporanea/gi, 'temporary'],
    [/temporanei/gi, 'temporary'],
    [/temporanee/gi, 'temporary'],
    [/immediato/gi, 'immediate'],
    [/immediata/gi, 'immediate'],
    [/immediati/gi, 'immediate'],
    [/immediatamente/gi, 'immediately'],
    [/libera/gi, 'free'],
    [/libere/gi, 'free'],
    [/liberi/gi, 'free'],
    [/libero/gi, 'free']
  ];

  for (const [pattern, repl] of replacements) {
    s = s.replace(pattern, repl);
  }

  return s;
}

// Test with sample cards
console.log('Testing translateDescription on sample cards:');
const sample = rawCards.slice(0, 10);
sample.forEach(c => {
  console.log(`[${c.italianName}] => ${translateDescription(c.desc)}`);
});
