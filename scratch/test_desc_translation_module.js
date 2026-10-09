function translateDescription(desc) {
  if (!desc) return '';
  let s = desc;

  // 1. Keyword parentheticals & headers
  s = s.replace(/Slancio\s*\*\([^)]*\)\*/gi, 'Rush *(can move and attack on the turn it enters the battlefield)*');
  s = s.replace(/Balzo a L\s*\*\([^)]*\)\*/gi, 'L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*');
  s = s.replace(/Massiccio\s*\*\([^)]*\)\*:\s*immune a spinte\.?/gi, 'Massive *(immune to pushes and collisions)*: immune to pushes.');
  s = s.replace(/Massiccio\s*\*\([^)]*\)\*/gi, 'Massive *(immune to pushes and collisions)*');
  s = s.replace(/Interposizione\s*\*\([^)]*\)\*:\s*i tiri a distanza nemici contro alleati adiacenti deviano su di lui\.?/gi, 'Interposition *(enemy ranged attacks against adjacent allies redirect to this unit)*: enemy ranged attacks against adjacent allies redirect to this unit.');
  s = s.replace(/Interposizione\s*\*\([^)]*\)\*/gi, 'Interposition *(enemy ranged attacks against adjacent allies redirect to this unit)*');
  s = s.replace(/Presidio\s*\*\([^)]*\)\*:\s*non attacca attivamente;\s*contrattacca a 2 ATT solo se colpita in mischia\.?/gi, 'Garrison *(does not actively attack; only counterattacks if engaged in melee)*: does not actively attack; counterattacks at 2 ATK only if struck in melee.');
  s = s.replace(/Presidio\s*\*\([^)]*\)\*/gi, 'Garrison *(does not actively attack; only counterattacks if engaged in melee)*');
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

  // Exact card / mechanic phrases
  const phrasePairs = [
    [/Rimuove dal gioco un'unità per 1 intero round;s*riappare al round dopo nella stessa casella.?/gi, 'Removes a unit from the game for 1 full round; it reappears the following round on the same tile.'],
    [/Trappola invisibile:\s*il primo nemico che vi entra subisce 2 danni e si ferma\.?/gi, 'Invisible trap: the first enemy entering it takes 2 damage and stops.'],
    [/Tutti gli attacchi a distanza sono impediti per 1 intero round di gioco.?/gi, 'All ranged attacks are prevented for 1 full round.'],
    [/Spinge una miniatura nemica di 2 passi:s*se finisce in una Voragine,s*viene rimossa dal gioco.?/gi, 'Pushes an enemy miniature 2 steps: if it falls into a Chasm, it is removed from the game.'],
    [/Trappola invisibile:s*/gi, 'Invisible trap: '],
    [/dal gioco/gi, 'from the game'],
    [/di gioco/gi, 'of the game'],

    [/Copertura:\s*-2 danni fisici adiacenti\.?/gi, 'Cover: -2 adjacent physical damage taken.'],
    [/Armatura:\s*riduce di -1 ogni danno fisico subito\s*\(minimo 1\)\.?/gi, 'Armor: reduces incoming physical damage by 1 (min 1).'],
    [/Armatura titanica:\s*subisce sempre -1 danno fisico da ogni fonte\.?/gi, 'Titanic Armor: always takes -1 physical damage from all sources.'],
    [/Muro di Scudi:\s*alleati e Altari adiacenti sono immuni a danni da impatto contro ostacoli\.?/gi, 'Shield Wall: adjacent allies and Altars are immune to collision damage against obstacles.'],
    [/Tiro Coperto:\s*Gittata 2 senza contrattacco;\s*non contrattacca in mischia\.?/gi, 'Cover Fire: Range 2 without counterattack; does not counterattack in melee.'],
    [/Frattura:\s*distruggendo un Altare crea una Voragine permanente impassabile\.?/gi, 'Fracture: destroying an Altar creates a permanent impassable Chasm.'],
    [/Schianto:\s*spinge indietro di 2 caselle il bersaglio in mischia\s*\(\+2 danni urto\)\.?/gi, 'Slam: pushes melee target back 2 tiles (+2 collision damage).'],
    [/Spazza via:\s*spinge di 2 caselle all'indietro qualsiasi unità che colpisce in mischia\.?/gi, 'Sweep Away: pushes any unit struck in melee back 2 tiles.'],
    [/Inarrestabile:\s*riduce tutti i danni subiti di 1\.\s*Immune a spinte e trascinamenti\.?/gi, 'Unstoppable: reduces all damage taken by 1. Immune to pushes and pulls.'],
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
    [/Alla morte genera 2 Rottami Semoventi nelle caselle libere ortogonali\.?/gi, 'On death, spawns 2 Self-Propelled Scraps on free orthogonal tiles.'],
    [/Sacrifica un proprio Altare o Blocco per pescare 2 carte e infliggere 2 danni ad area\.?/gi, 'Sacrifices a friendly Altar or Block to draw 2 cards and deal 2 area damage.'],
    [/Converte un Muro in Blocco di Scorie e infligge 1 danno alle unità adiacenti\.?/gi, 'Converts a Wall into a Slag Block and deals 1 damage to adjacent units.'],
    [/Non può essere spinta o deviata\.\s*Se urta un ostacolo,\s*non subisce danni da collisione\.?/gi, 'Cannot be pushed or deflected. If it hits an obstacle, takes no collision damage.'],
    [/atterra bloccando per 1 round il movimento di tutti i nemici ortogonalmente adiacenti\.?/gi, 'lands blocking for 1 round the movement of all orthogonally adjacent enemies.'],
    [/se colpisce un'unità con armatura,\s*ignora la riduzione di danno\.?/gi, 'if striking an armored unit, ignores damage reduction.'],
    [/ottiene \+1 armatura fisica permanente se atterra adiacente a un Altare alleato\.?/gi, 'gains +1 permanent physical armor if landing adjacent to an ally Altar.'],
    [/Le truppe alleate adiacenti con armatura infliggono \+1 danno in mischia\.?/gi, 'Adjacent ally troops with armor deal +1 damage in melee.'],
    [/Copertura Mobile:\s*le caselle retrostanti sono protette contro tiri a distanza\.?/gi, 'Mobile Cover: tiles behind this unit are protected against ranged attacks.'],
    [/Il prossimo attacco alleato ignora coperture difensive e spinge indietro il difensore\.?/gi, 'The next ally attack ignores defensive cover and pushes back the defender.'],
    [/Cura 3 PV al Comandante e conferisce Scudo Totale contro il prossimo colpo subito\.?/gi, 'Heals 3 HP to the Commander and grants Total Shield against the next hit taken.'],
    [/I nemici non possono attraversare una specifica riga con movimenti lineari nel prossimo round\.?/gi, 'Enemies cannot cross a specified row with linear movements during the next round.'],
    [/Quando un alleato muore adiacente a questo Altare,\s*incassi \+1 Sangue extra\.?/gi, 'When an ally dies adjacent to this Altar, gain +1 bonus Blood.'],
    [/Sacrificando volontariamente questa struttura ottieni 3 Sangue immediati\.?/gi, 'Voluntarily sacrificing this structure grants 3 immediate Blood.'],
    [/Quando un'unità muore entro 2 caselle,\s*infligge 1 danno al nemico più vicino\.?/gi, 'When a unit dies within 2 tiles, deals 1 damage to the nearest enemy.'],
    [/Detonazione:\s*alla morte infligge 2 danni a tutte le 4 caselle ortogonali adiacenti\.?/gi, 'Detonation: on death, deals 2 damage to all 4 orthogonally adjacent tiles.'],
    [/entra,\s*muove lungo le diagonali e attacca subito\.?/gi, 'enters, moves diagonally and attacks immediately.'],
    [/salta ostacoli e attacca subito nel turno di ingresso\.?/gi, 'leaps over obstacles and attacks immediately on the turn of entry.'],
    [/Imboscata:\s*ottiene Slancio[^)]*\)\s*se entra dove è morta un'unità in questo round\.?/gi, 'Ambush: gains Rush if deployed where a unit died this round.'],
    [/\[1⚡\]:\s*distrugge un alleato con 1 PV per ripristinare interamente la propria salute\.?/gi, '[1⚡]: destroys an ally with 1 HP to fully restore its own health.'],
    [/Quando lanci un sortilegio che spende Sangue,\s*infligge 1 danno al Comandante nemico\.?/gi, 'When casting a spell that spends Blood, deals 1 damage to the enemy Commander.'],
    [/Gittata 2:\s*quando colpisce un nemico,\s*gli impedisce di contrattaccare per il turno\.?/gi, 'Range 2: when striking an enemy, prevents them from counterattacking this turn.'],
    [/ottiene \+1 ATT se attacca bersagli che hanno già subito danni nel round\.?/gi, 'gains +1 ATK when attacking targets that already took damage this round.'],
    [/Banchetto:\s*recupera 2 PV ogni volta che distrugge un pezzo nemico in combattimento\.?/gi, 'Feast: recovers 2 HP whenever destroying an enemy piece in combat.'],
    [/Gittata 2 diagonale:\s*sottrae 1 Sangue all'avversario ogni volta che danneggia un pezzo\.?/gi, 'Range 2 diagonal: drains 1 Blood from opponent whenever damaging a piece.']
  ];

  for (const [p, r] of phrasePairs) {
    s = s.replace(p, r);
  }

  // Turno & timing expressions
  s = s.replace(/a inizio turno/gi, 'at the start of the turn');
  s = s.replace(/a fine turno/gi, 'at the end of the turn');
  s = s.replace(/inizio turno/gi, 'start of turn');
  s = s.replace(/fine turno/gi, 'end of turn');
  s = s.replace(/per il turno/gi, 'for the turn');
  s = s.replace(/nel suo turno successivo/gi, 'on their next turn');
  s = s.replace(/turno successivo/gi, 'next turn');
  s = s.replace(/nello stesso turno in cui/gi, 'on the same turn that');
  s = s.replace(/in questo turno/gi, 'this turn');
  s = s.replace(/questo turno/gi, 'this turn');
  s = s.replace(/prossimo turno/gi, 'next turn');
  s = s.replace(/ogni turno/gi, 'each turn');
  s = s.replace(/per turno/gi, 'per turn');
  s = s.replace(/un turno/gi, 'one turn');
  s = s.replace(/1 turno/gi, '1 turn');
  s = s.replace(/fine del turno/gi, 'end of the turn');
  s = s.replace(/inizio del turno/gi, 'start of the turn');
  s = s.replace(/fine del proprio turno/gi, 'end of their turn');
  s = s.replace(/inizio del proprio turno/gi, 'start of their turn');
  s = s.replace(/\bturno\b/gi, 'turn');
  s = s.replace(/\bturni\b/gi, 'turns');

  // Muro, Blocco, Voragine, Mischia, Gioco, Morte
  s = s.replace(/distrugge un muro adiacente/gi, 'destroys an adjacent wall');
  s = s.replace(/distrugge un muro/gi, 'destroys a wall');
  s = s.replace(/un muro adiacente/gi, 'an adjacent wall');
  s = s.replace(/un muro/gi, 'a wall');
  s = s.replace(/\bmuro\b/gi, 'wall');
  s = s.replace(/\bmuri\b/gi, 'walls');
  s = s.replace(/Blocco di Scorie/gi, 'Slag Block');
  s = s.replace(/un Blocco/gi, 'a Block');
  s = s.replace(/\bblocco\b/gi, 'block');
  s = s.replace(/\bblocchi\b/gi, 'blocks');
  s = s.replace(/una Voragine/gi, 'a Chasm');
  s = s.replace(/\bvoragine\b/gi, 'chasm');
  s = s.replace(/\bvoragini\b/gi, 'chasms');
  s = s.replace(/ritorna in gioco/gi, 'returns to the battlefield');
  s = s.replace(/rimetti in gioco/gi, 'return to the battlefield');
  s = s.replace(/entra in gioco/gi, 'enters the battlefield');
  s = s.replace(/in gioco/gi, 'in play');
  s = s.replace(/da mischia/gi, 'from melee');
  s = s.replace(/in mischia/gi, 'in melee');
  s = s.replace(/\bmischia\b/gi, 'melee');
  s = s.replace(/alla morte/gi, 'on death');
  s = s.replace(/la sua morte/gi, 'its death');
  s = s.replace(/\bmorte\b/gi, 'death');
  s = s.replace(/danni da urto/gi, 'collision damage');
  s = s.replace(/danno da urto/gi, 'collision damage');
  s = s.replace(/danni urto/gi, 'collision damage');
  s = s.replace(/\burto\b/gi, 'collision');
  s = s.replace(/se entra/gi, 'if deployed');
  s = s.replace(/entro (\d+) caselle/gi, 'within $1 tiles');
  s = s.replace(/entro 2 caselle/gi, 'within 2 tiles');
  s = s.replace(/entro 3 caselle/gi, 'within 3 tiles');
  s = s.replace(/entro 4 caselle/gi, 'within 4 tiles');
  s = s.replace(/\bentro\b/gi, 'within');

  // Common vocabulary replacements
  const words = [
    // Actions & Targeting
    [/infligge (\d+) danni/gi, 'deals $1 damage'],
    [/infligge (\d+) danno/gi, 'deals $1 damage'],
    [/infliggono (\d+) danni/gi, 'deal $1 damage'],
    [/infliggono (\d+) danno/gi, 'deal $1 damage'],
    [/infligge/gi, 'deals'],
    [/infliggono/gi, 'deal'],
    [/subisce (\d+) danni/gi, 'takes $1 damage'],
    [/subisce (\d+) danno/gi, 'takes $1 damage'],
    [/subiscono (\d+) danni/gi, 'take $1 damage'],
    [/subiscono (\d+) danno/gi, 'take $1 damage'],
    [/subisce/gi, 'takes'],
    [/subiscono/gi, 'take'],
    [/subito/gi, 'taken'],
    [/subita/gi, 'taken'],
    [/subiti/gi, 'taken'],
    [/subite/gi, 'taken'],
    [/danni fisici/gi, 'physical damage'],
    [/danno fisico/gi, 'physical damage'],
    [/danni ad area/gi, 'area damage'],
    [/danno ad area/gi, 'area damage'],
    [/danni da impatto/gi, 'collision damage'],
    [/danno da impatto/gi, 'collision damage'],
    [/danni/gi, 'damage'],
    [/danno/gi, 'damage'],

    [/pesca (\d+) carte/gi, 'draws $1 cards'],
    [/pesca (\d+) carta/gi, 'draws $1 card'],
    [/pescare (\d+) carte/gi, 'draw $1 cards'],
    [/pescare/gi, 'draw'],
    [/pesca/gi, 'draws'],
    [/scarta (\d+) carte/gi, 'discards $1 cards'],
    [/scarta (\d+) carta/gi, 'discards $1 card'],
    [/scartando/gi, 'discarding'],
    [/scarta/gi, 'discards'],

    [/cura (\d+) PV/gi, 'heals $1 HP'],
    [/cura/gi, 'heals'],
    [/ripristina (\d+) PV/gi, 'restores $1 HP'],
    [/ripristina/gi, 'restores'],
    [/ripara (\d+) PV/gi, 'repairs $1 HP'],
    [/ripara/gi, 'repairs'],
    [/salute/gi, 'health'],
    [/vita/gi, 'life'],

    [/spinge indietro di (\d+) caselle/gi, 'pushes back $1 tiles'],
    [/spinge di (\d+) caselle all'indietro/gi, 'pushes back $1 tiles'],
    [/spinge di (\d+) caselle/gi, 'pushes by $1 tiles'],
    [/spinge di (\d+) casella/gi, 'pushes by $1 tile'],
    [/spinge indietro/gi, 'pushes back'],
    [/spinge/gi, 'pushes'],
    [/spinto/gi, 'pushed'],
    [/spinta/gi, 'push'],
    [/spinte/gi, 'pushes'],
    [/trascina di (\d+) caselle/gi, 'pulls by $1 tiles'],
    [/trascina/gi, 'pulls'],
    [/trascinamenti/gi, 'pulls'],

    // Conjunctions & Prepositions
    [/quando lanci/gi, 'when casting'],
    [/quando muore/gi, 'when dying'],
    [/quando colpisce/gi, 'when striking'],
    [/quando subisci/gi, 'when taking'],
    [/quando entra/gi, 'when entering'],
    [/quando/gi, 'when'],
    [/ogni volta che/gi, 'whenever'],
    [/ogni/gi, 'each'],
    [/ciascuno/gi, 'each'],
    [/ciascun/gi, 'each'],
    [/ciascuna/gi, 'each'],
    [/qualsiasi/gi, 'any'],
    [/tutti i/gi, 'all'],
    [/tutte le/gi, 'all'],
    [/tutti/gi, 'all'],
    [/tutte/gi, 'all'],
    [/tutto/gi, 'all'],
    [/contro i/gi, 'against'],
    [/contro le/gi, 'against'],
    [/contro il/gi, 'against the'],
    [/contro la/gi, 'against the'],
    [/contro un/gi, 'against a'],
    [/contro/gi, 'against'],
    [/verso il/gi, 'towards the'],
    [/verso la/gi, 'towards the'],
    [/verso un/gi, 'towards a'],
    [/verso/gi, 'towards'],
    [/dietro/gi, 'behind'],
    [/davanti/gi, 'in front of'],
    [/sotto/gi, 'under'],
    [/sopra/gi, 'on'],
    [/oltre/gi, 'beyond'],
    [/prima di/gi, 'before'],
    [/prima/gi, 'before'],
    [/dopo/gi, 'after'],
    [/fino a/gi, 'up to'],
    [/fino al/gi, 'until the'],
    [/fino alla/gi, 'until the'],
    [/fino/gi, 'until'],
    [/senza/gi, 'without'],
    [/mentre/gi, 'while'],

    // Units, Structures, Altars
    [/Comandante nemico/gi, 'enemy Commander'],
    [/Comandante alleato/gi, 'ally Commander'],
    [/Comandante/gi, 'Commander'],
    [/Altare alleato/gi, 'ally Altar'],
    [/Altari alleati/gi, 'ally Altars'],
    [/Altare nemico/gi, 'enemy Altar'],
    [/Altari nemici/gi, 'enemy Altars'],
    [/Altare/gi, 'Altar'],
    [/Altari/gi, 'Altars'],
    [/Cimitero/gi, 'Graveyard'],
    [/Grimorio/gi, 'Grimoire'],
    [/Mazzo/gi, 'Deck'],
    [/mano/gi, 'hand'],
    [/truppa nemica/gi, 'enemy troop'],
    [/truppe nemiche/gi, 'enemy troops'],
    [/truppa alleata/gi, 'ally troop'],
    [/truppe alleate/gi, 'ally troops'],
    [/truppa/gi, 'troop'],
    [/truppe/gi, 'troops'],
    [/unità nemica/gi, 'enemy unit'],
    [/unità nemiche/gi, 'enemy units'],
    [/unità alleata/gi, 'ally unit'],
    [/unità alleate/gi, 'ally units'],
    [/unità/gi, 'unit'],
    [/struttura/gi, 'structure'],
    [/strutture/gi, 'structures'],
    [/pezzo nemico/gi, 'enemy piece'],
    [/pezzi nemici/gi, 'enemy pieces'],
    [/pezzo/gi, 'piece'],
    [/pezzi/gi, 'pieces'],
    [/alleato/gi, 'ally'],
    [/alleati/gi, 'allies'],
    [/nemico/gi, 'enemy'],
    [/nemici/gi, 'enemies'],
    [/avversario/gi, 'opponent'],
    [/bersaglio/gi, 'target'],
    [/bersagli/gi, 'targets'],

    // Combat & Grid
    [/armatura fisica/gi, 'physical armor'],
    [/armatura/gi, 'armor'],
    [/armature/gi, 'armor'],
    [/scudo/gi, 'shield'],
    [/scudi/gi, 'shields'],
    [/attacco/gi, 'attack'],
    [/attacchi/gi, 'attacks'],
    [/difesa/gi, 'defense'],
    [/contrattacco/gi, 'counterattack'],
    [/contrattacca/gi, 'counterattacks'],
    [/Gittata\s*(\d+)/gi, 'Range $1'],
    [/Gittata/gi, 'Range'],
    [/casella/gi, 'tile'],
    [/caselle/gi, 'tiles'],
    [/ortogonale/gi, 'orthogonal'],
    [/ortogonali/gi, 'orthogonal'],
    [/ortogonalmente/gi, 'orthogonally'],
    [/diagonale/gi, 'diagonal'],
    [/diagonali/gi, 'diagonal'],
    [/diagonalmente/gi, 'diagonally'],
    [/adiacente a/gi, 'adjacent to'],
    [/adiacenti a/gi, 'adjacent to'],
    [/adiacente/gi, 'adjacent'],
    [/adiacenti/gi, 'adjacent'],

    // Modifiers & Verbs
    [/guadagna/gi, 'gains'],
    [/guadagnano/gi, 'gain'],
    [/ottiene/gi, 'gains'],
    [/ottengono/gi, 'gain'],
    [/ottieni/gi, 'gain'],
    [/conferisce/gi, 'grants'],
    [/sacrifica/gi, 'sacrifices'],
    [/sacrificando/gi, 'sacrificing'],
    [/distrugge/gi, 'destroys'],
    [/distruggendo/gi, 'destroying'],
    [/rimuove/gi, 'removes'],
    [/azzera/gi, 'nullifies'],
    [/riduce/gi, 'reduces'],
    [/riducono/gi, 'reduce'],
    [/annulla/gi, 'cancels'],
    [/impedisce di/gi, 'prevents from'],
    [/impedisce/gi, 'prevents'],
    [/blocca/gi, 'blocks'],
    [/genera/gi, 'spawns'],
    [/crea/gi, 'creates'],
    [/colpisce/gi, 'strikes'],
    [/colpito/gi, 'struck'],
    [/ferita/gi, 'wounded'],
    [/ferite/gi, 'wounds'],
    [/ferito/gi, 'wounded'],
    [/feriti/gi, 'wounded'],
    [/muove/gi, 'moves'],
    [/muovono/gi, 'move'],
    [/spacca/gi, 'breaks'],
    [/diventa/gi, 'becomes'],
    [/diventano/gi, 'become'],
    [/primo/gi, 'first'],
    [/secondo/gi, 'second'],
    [/prossimo/gi, 'next'],
    [/proprio/gi, 'their own'],
    [/propria/gi, 'their own'],
    [/propri/gi, 'their own'],
    [/proprie/gi, 'their own'],
    [/Sangue/gi, 'Blood'],
    [/Mana/gi, 'Mana'],
    [/Oro/gi, 'Gold'],
    [/(\d+)\s*PV\b/gi, '$1 HP'],
    [/(\d+)\s*ATT\b/gi, '$1 ATK']
  ];

  for (const [wPattern, wRepl] of words) {
    s = s.replace(wPattern, wRepl);
  }

  // Cleanup leftover Italian articles & prepositions
  s = s.replace(/\b(il|lo|la|i|gli|le)\s+/gi, 'the ');
  s = s.replace(/\b(un|uno|una|un')\s+/gi, 'a ');
  s = s.replace(/\b(del|dello|della|dei|degli|delle)\s+/gi, 'of the ');
  s = s.replace(/\b(al|allo|alla|ai|agli|alle)\s+/gi, 'to the ');
  s = s.replace(/\b(dal|dallo|dalla|dai|dagli|dalle)\s+/gi, 'from the ');
  s = s.replace(/\b(nel|nello|nella|nei|negli|nelle)\s+/gi, 'in the ');
  s = s.replace(/\b(sul|sullo|sulla|sui|sugli|sulle)\s+/gi, 'on the ');
  s = s.replace(/\b(di|d')\s+/gi, 'of ');
  s = s.replace(/\b(da)\s+/gi, 'by ');
  s = s.replace(/\b(in)\s+/gi, 'in ');
  s = s.replace(/\b(con)\s+/gi, 'with ');
  s = s.replace(/\b(su)\s+/gi, 'on ');
  s = s.replace(/\b(per)\s+/gi, 'for ');
  s = s.replace(/\b(tra|fra)\s+/gi, 'between ');
  s = s.replace(/\b(e|ed)\s+/gi, 'and ');
  s = s.replace(/\b(o|od)\s+/gi, 'or ');
  s = s.replace(/\b(ma)\s+/gi, 'but ');
  s = s.replace(/\b(se)\s+/gi, 'if ');
  s = s.replace(/\b(non)\s+/gi, 'not ');
  s = s.replace(/\b(più)\s+/gi, 'more ');
  s = s.replace(/\b(meno)\s+/gi, 'less ');
  s = s.replace(/\b(anche)\s+/gi, 'also ');
  s = s.replace(/\b(solo)\s+/gi, 'only ');
  s = s.replace(/\b(loro)\s+/gi, 'them ');
  s = s.replace(/\b(sé)\s+/gi, 'itself ');
  s = s.replace(/\b(lui)\s+/gi, 'it ');
  s = s.replace(/\b(lei)\s+/gi, 'it ');
  s = s.replace(/\b(cui)\s+/gi, 'which ');
  s = s.replace(/\b(che)\s+/gi, 'that ');
  s = s.replace(/\b(chi)\s+/gi, 'who ');
  s = s.replace(/\b(dove)\s+/gi, 'where ');

  // Clean double spaces
  s = s.replace(/\s+/g, ' ').trim();

  return s;
}

module.exports = { translateDescription };
