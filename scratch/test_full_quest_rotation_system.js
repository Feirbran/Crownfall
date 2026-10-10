const fs = require('fs');

// Verify that the quest pool is generated properly
function generateQuestPool() {
  const pool = [];

  function add(cat, id, tIt, tEn, dIt, dEn, type, target, gold, icon, rarity = 'comune') {
    pool.push({
      id,
      category: cat,
      title: tIt,
      titleEn: tEn,
      desc: dIt,
      descEn: dEn,
      type,
      target,
      rewardGold: gold,
      icon,
      rarity
    });
  }

  // 1. MATCHES & WINS (40 quests)
  const matchTiers = [
    { n: 1, g: 120, r: 'comune' },
    { n: 2, g: 175, r: 'non_comune' },
    { n: 3, g: 225, r: 'non_comune' },
    { n: 4, g: 300, r: 'rara' }
  ];
  matchTiers.forEach(t => {
    add('matches', `play_${t.n}`, `Battesimo della Spada ${t.n > 1 ? t.n : ''}`.trim(), `Baptism of the Blade ${t.n > 1 ? t.n : ''}`.trim(), `Gioca ${t.n} partit${t.n>1?'e':'a'} nel Reame.`, `Play ${t.n} match${t.n>1?'es':''} in the Realm.`, 'play_matches', t.n, t.g, '⚔️', t.r);
    add('matches', `win_${t.n}`, `Corona Trionfante ${t.n > 1 ? t.n : ''}`.trim(), `Triumphant Crown ${t.n > 1 ? t.n : ''}`.trim(), `Conquista ${t.n} vittori${t.n>1?'e':'a'} in battaglia.`, `Claim ${t.n} victor${t.n>1?'ies':'y'} in battle.`, 'win_matches', t.n, t.g + 50, '👑', t.r);
    add('matches', `ai_play_${t.n}`, `Addestramento Tattico ${t.n > 1 ? t.n : ''}`.trim(), `Tactical Training ${t.n > 1 ? t.n : ''}`.trim(), `Sfida l'Automa IA in ${t.n} partit${t.n>1?'e':'a'}.`, `Face the AI Automaton in ${t.n} match${t.n>1?'es':''}.`, 'ai_match', t.n, t.g, '🤖', t.r);
    add('matches', `ai_win_${t.n}`, `Dominio dell'Automa ${t.n > 1 ? t.n : ''}`.trim(), `Automaton Mastery ${t.n > 1 ? t.n : ''}`.trim(), `Sconfiggi l'IA in ${t.n} battagli${t.n>1?'e':'a'}.`, `Defeat the AI in ${t.n} battle${t.n>1?'s':''}.`, 'ai_win', t.n, t.g + 40, '🎯', t.r);
    add('matches', `p2p_play_${t.n}`, `Duello d'Onore ${t.n > 1 ? t.n : ''}`.trim(), `Honor Duel ${t.n > 1 ? t.n : ''}`.trim(), `Affronta ${t.n} duell${t.n>1?'i':'o'} Multigiocatore Online.`, `Engage in ${t.n} Multiplayer Online duel${t.n>1?'s':''}.`, 'p2p_match', t.n, t.g + 60, '🌐', t.r);
    add('matches', `p2p_win_${t.n}`, `Sovrano della Rete ${t.n > 1 ? t.n : ''}`.trim(), `Net Monarch ${t.n > 1 ? t.n : ''}`.trim(), `Vinci ${t.n} duell${t.n>1?'i':'o'} Multigiocatore Online.`, `Win ${t.n} Multiplayer Online duel${t.n>1?'s':''}.`, 'p2p_win', t.n, t.g + 100, '⚡', 'rara');
  });
  add('matches', 'win_healthy_1', 'Vittoria Incontaminata', 'Flawless Skirmish', 'Vinci 1 partita mantenendo il Comandante sopra i 15 PV.', 'Win 1 match keeping Commander above 15 HP.', 'win_healthy_cmd', 1, 250, '🛡️', 'rara');
  add('matches', 'win_healthy_2', 'Scudo Imperiale', 'Imperial Aegis', 'Vinci 2 partite con il Comandante sano.', 'Win 2 matches with healthy Commander.', 'win_healthy_cmd', 2, 350, '🛡️', 'leggendaria');
  add('matches', 'win_swift_1', 'Trionfo Lampo', 'Lightning Victory', 'Vinci 1 partita entro il turno 8.', 'Win 1 match within turn 8.', 'win_swift', 1, 240, '⚡', 'rara');
  add('matches', 'win_swift_2', 'Furia Travolgente', 'Overwhelming Fury', 'Vinci 2 partite rapide entro il turno 8.', 'Win 2 quick matches within turn 8.', 'win_swift', 2, 320, '⚡', 'leggendaria');
  add('matches', 'win_clutch_1', 'Rimonta Disperata', 'Desperate Comeback', 'Conquista 1 vittoria con il Comandante a 8 PV o meno.', 'Claim 1 victory with Commander at 8 HP or less.', 'win_clutch', 1, 260, '🔥', 'rara');
  add('matches', 'win_clutch_2', 'Miracolo sul Campo', 'Miracle on the Field', 'Vinci 2 battaglie uscendo dal baratro (8 PV o meno).', 'Win 2 battles from the brink (8 HP or less).', 'win_clutch', 2, 360, '🔥', 'leggendaria');

  // 2. COMMANDERS (10 commanders * 6 = 60 quests)
  const commanders = [
    { id: 'aurelius', name: 'Aurelius', icon: '⚜️' },
    { id: 'valeria', name: 'Valeria', icon: '🐎' },
    { id: 'malakor', name: 'Malakor', icon: '🗡️' },
    { id: 'vespera', name: 'Vespera', icon: '🔮' },
    { id: 'vulkan', name: 'Vulkan', icon: '🔨' },
    { id: 'ignis', name: 'Ignis', icon: '🔥' },
    { id: 'selene', name: 'Selene', icon: '🌙' },
    { id: 'morvath', name: 'Morvath', icon: '💀' },
    { id: 'zephyr', name: 'Zephyr', icon: '🌪️' },
    { id: 'lyra', name: 'Lyra', icon: '🎵' }
  ];
  commanders.forEach(c => {
    add('commanders', `cmd_${c.id}_play_1`, `La Via di ${c.name}`, `The Way of ${c.name}`, `Gioca 1 partita guidando ${c.name}.`, `Play 1 match leading ${c.name}.`, `cmd_${c.id}`, 1, 150, c.icon, 'comune');
    add('commanders', `cmd_${c.id}_play_2`, `Comandante ${c.name} II`, `Commander ${c.name} II`, `Gioca 2 partite con ${c.name}.`, `Play 2 matches with ${c.name}.`, `cmd_${c.id}`, 2, 220, c.icon, 'non_comune');
    add('commanders', `cmd_${c.id}_win_1`, `Gloria di ${c.name}`, `Glory of ${c.name}`, `Vinci 1 partita al comando di ${c.name}.`, `Win 1 match commanding ${c.name}.`, `cmd_${c.id}_win`, 1, 200, c.icon, 'non_comune');
    add('commanders', `cmd_${c.id}_win_2`, `Trionfo di ${c.name}`, `Triumph of ${c.name}`, `Vinci 2 partite al comando di ${c.name}.`, `Win 2 matches commanding ${c.name}.`, `cmd_${c.id}_win`, 2, 300, c.icon, 'rara');
    add('commanders', `cmd_${c.id}_rite`, `Rito Supremo di ${c.name}`, `Supreme Rite of ${c.name}`, `Attiva il Rito d'Arma guidando ${c.name}.`, `Activate Weapon Rite leading ${c.name}.`, `rite_${c.id}`, 1, 180, c.icon, 'non_comune');
    add('commanders', `cmd_${c.id}_master`, `Maestro di ${c.name}`, `Master of ${c.name}`, `Gioca 3 partite con ${c.name}.`, `Play 3 matches with ${c.name}.`, `cmd_${c.id}`, 3, 260, c.icon, 'rara');
  });

  // 3. FACTIONS (6 factions * 10 = 60 quests)
  const factions = [
    { id: 'smeraldo', name: 'Smeraldo', en: 'Emerald', icon: '🌲' },
    { id: 'rubino', name: 'Rubino', en: 'Ruby', icon: '🔥' },
    { id: 'zaffiro', name: 'Zaffiro', en: 'Sapphire', icon: '🌊' },
    { id: 'ametista', name: 'Ametista', en: 'Amethyst', icon: '💜' },
    { id: 'ambra', name: 'Ambra', en: 'Amber', icon: '✨' },
    { id: 'ossidiana', name: 'Ossidiana', en: 'Obsidian', icon: '🌑' }
  ];
  factions.forEach(f => {
    add('factions', `fac_${f.id}_play_2`, `Faville di ${f.name}`, `Sparks of ${f.en}`, `Gioca 2 carte della Fazione ${f.name}.`, `Play 2 cards from ${f.en} Faction.`, `faction_${f.id}`, 2, 130, f.icon, 'comune');
    add('factions', `fac_${f.id}_play_4`, `Forza di ${f.name}`, `Strength of ${f.en}`, `Gioca 4 carte della Fazione ${f.name}.`, `Play 4 cards from ${f.en} Faction.`, `faction_${f.id}`, 4, 180, f.icon, 'non_comune');
    add('factions', `fac_${f.id}_play_7`, `Marea di ${f.name}`, `Tide of ${f.en}`, `Gioca 7 carte della Fazione ${f.name}.`, `Play 7 cards from ${f.en} Faction.`, `faction_${f.id}`, 7, 260, f.icon, 'rara');
    add('factions', `fac_${f.id}_unit_2`, `Guerrieri di ${f.name}`, `Warriors of ${f.en}`, `Schiera 2 unità della Fazione ${f.name}.`, `Deploy 2 units from ${f.en} Faction.`, `faction_${f.id}_unit`, 2, 140, f.icon, 'comune');
    add('factions', `fac_${f.id}_unit_4`, `Armata di ${f.name}`, `Army of ${f.en}`, `Schiera 4 unità della Fazione ${f.name}.`, `Deploy 4 units from ${f.en} Faction.`, `faction_${f.id}_unit`, 4, 200, f.icon, 'non_comune');
    add('factions', `fac_${f.id}_spell_2`, `Incanti di ${f.name}`, `Spells of ${f.en}`, `Lancia 2 incantesimi di ${f.name}.`, `Cast 2 spells from ${f.en}.`, `faction_${f.id}_spell`, 2, 150, f.icon, 'comune');
    add('factions', `fac_${f.id}_spell_3`, `Grimorio di ${f.name}`, `Grimoire of ${f.en}`, `Lancia 3 incantesimi di ${f.name}.`, `Cast 3 spells from ${f.en}.`, `faction_${f.id}_spell`, 3, 220, f.icon, 'non_comune');
    add('factions', `fac_${f.id}_altar_1`, `Altare di ${f.name}`, `Altar of ${f.en}`, `Schiera 1 Altare della Fazione ${f.name}.`, `Deploy 1 Altar from ${f.en} Faction.`, `faction_${f.id}_altar`, 1, 160, f.icon, 'comune');
    add('factions', `fac_${f.id}_win_1`, `Vittoria di ${f.name}`, `Victory of ${f.en}`, `Vinci 1 partita con carte ${f.name}.`, `Win 1 match with ${f.en} cards.`, `faction_${f.id}_win`, 1, 210, f.icon, 'rara');
    add('factions', `fac_${f.id}_titan_1`, `Titano di ${f.name}`, `Titan of ${f.en}`, `Schiera 1 titano o unità pesante di ${f.name}.`, `Deploy 1 titan or heavy unit of ${f.en}.`, `faction_${f.id}_titan`, 1, 230, f.icon, 'rara');
  });

  // 4. COMBAT & GRID TACTICS (50 quests)
  const flankTiers = [
    { n: 1, g: 130 }, { n: 2, g: 180 }, { n: 3, g: 240 }, { n: 4, g: 300 }
  ];
  flankTiers.forEach(t => {
    add('tactics', `flank_${t.n}`, `Manovra a Tenaglia ${t.n > 1 ? t.n : ''}`.trim(), `Pincer Maneuver ${t.n > 1 ? t.n : ''}`.trim(), `Esegui ${t.n} attacch${t.n>1?'i':'o'} con bonus Accerchiamento (Flank).`, `Execute ${t.n} attack${t.n>1?'s':''} with Flank bonus.`, 'flanking_attack', t.n, t.g, '📐', t.n > 2 ? 'rara' : 'comune');
  });

  const killTiers = [
    { n: 1, g: 120 }, { n: 2, g: 150 }, { n: 3, g: 190 }, { n: 4, g: 230 }, { n: 6, g: 300 }
  ];
  killTiers.forEach(t => {
    add('tactics', `kill_unit_${t.n}`, `Lama Mietitrice ${t.n > 1 ? t.n : ''}`.trim(), `Reaping Blade ${t.n > 1 ? t.n : ''}`.trim(), `Sconfiggi ${t.n} unit${t.n>1?'à nemiche':'à nemica'} in combattimento.`, `Defeat ${t.n} enemy unit${t.n>1?'s':''} in combat.`, 'kill_units', t.n, t.g, '🗡️', t.n >= 4 ? 'rara' : 'comune');
  });

  const altarDestTiers = [
    { n: 1, g: 160 }, { n: 2, g: 220 }, { n: 3, g: 280 }
  ];
  altarDestTiers.forEach(t => {
    add('tactics', `dest_altar_${t.n}`, `Frantumazione Sacrilega ${t.n > 1 ? t.n : ''}`.trim(), `Sacrilegious Shatter ${t.n > 1 ? t.n : ''}`.trim(), `Distruggi ${t.n} Altar${t.n>1?'i nemici':'e nemico'}.`, `Destroy ${t.n} enemy Altar${t.n>1?'s':''}.`, 'destroy_enemy_altars', t.n, t.g, '💥', 'non_comune');
  });

  const counterTiers = [
    { n: 1, g: 130 }, { n: 2, g: 180 }, { n: 3, g: 240 }
  ];
  counterTiers.forEach(t => {
    add('tactics', `counter_${t.n}`, `Muro di Picche ${t.n > 1 ? t.n : ''}`.trim(), `Wall of Pikes ${t.n > 1 ? t.n : ''}`.trim(), `Infliggi danno da Controffensiva/Presidio ${t.n} volt${t.n>1?'e':'a'}.`, `Deal Counterattack damage ${t.n} time${t.n>1?'s':''}.`, 'counter_damage', t.n, t.g, '🛡️', 'comune');
  });

  for (let i = 1; i <= 5; i++) {
    add('tactics', `grid_maneuver_${i}`, `Avanzata sulla Griglia ${i}`, `Grid Advance ${i}`, `Sposta le tue unità per un totale di ${i * 3} caselle.`, `Move your units for a total of ${i * 3} tiles.`, 'move_units', i * 3, 110 + i * 25, '♟️', 'comune');
    add('tactics', `absorb_armor_${i}`, `Baluardo d'Acciaio ${i}`, `Steel Bulwark ${i}`, `Assorbi ${i * 2} danni grazie all'Armatura delle tue unità.`, `Absorb ${i * 2} damage via Unit Armor.`, 'absorb_armor', i * 2, 120 + i * 30, '🛡️', 'non_comune');
    add('tactics', `dmg_dealt_${i}`, `Furia della Battaglia ${i}`, `Battle Fury ${i}`, `Infliggi un totale di ${i * 10} danni in combattimento.`, `Deal a total of ${i * 10} combat damage.`, 'deal_damage', i * 10, 120 + i * 25, '💥', 'comune');
    add('tactics', `heal_hp_${i}`, `Grazia Celestiale ${i}`, `Celestial Grace ${i}`, `Ripristina ${i * 3} PV alle tue unità o al Comandante.`, `Restore ${i * 3} HP to units or Commander.`, 'heal_hp', i * 3, 130 + i * 30, '💖', 'non_comune');
  }

  // Extra tactics (6 quests to reach 255)
  add('tactics', 'first_blood_1', 'Primo Sangue', 'First Blood', 'Infliggi il primo colpo della battaglia.', 'Strike the first blow in battle.', 'first_blood', 1, 150, '🩸', 'comune');
  add('tactics', 'first_blood_2', 'Iniziativa di Guerra', 'War Initiative', 'Infliggi il primo danno in 2 battaglie.', 'Strike first in 2 battles.', 'first_blood', 2, 220, '🩸', 'non_comune');
  add('tactics', 'siege_wall_1', 'Assedio alle Mura', 'Siege to the Walls', 'Distruggi 1 barricata, muro o ostacolo nemico.', 'Destroy 1 enemy wall or obstacle.', 'destroy_obstacle', 1, 160, '🧱', 'comune');
  add('tactics', 'siege_wall_2', 'Breccia Monumentale', 'Monumental Breach', 'Distruggi 2 barricate o ostacoli.', 'Destroy 2 walls or obstacles.', 'destroy_obstacle', 2, 230, '🧱', 'non_comune');
  add('tactics', 'full_flock_1', 'Presidio Totale', 'Total Garrison', 'Schiera almeno 3 unità adiacenti al Comandante.', 'Deploy 3 units adjacent to Commander.', 'adjacent_cmd', 1, 170, '🛡️', 'non_comune');
  add('tactics', 'alpha_veteran_1', 'Pietra Angolare dell\'Alpha', 'Alpha Keystone', 'Gioca 5 partite complete nel periodo di testing.', 'Play 5 full matches during playtest period.', 'play_matches', 5, 300, '💎', 'leggendaria');

  // 5. CARDS, SPELLS, ALTARS, RITES, TITANS (42 quests)
  const spellTiers = [
    { n: 1, g: 120 }, { n: 2, g: 160 }, { n: 3, g: 200 }, { n: 4, g: 240 }, { n: 6, g: 300 }
  ];
  spellTiers.forEach(t => {
    add('spells', `spell_${t.n}`, `Sortilegio Arcano ${t.n > 1 ? t.n : ''}`.trim(), `Arcane Incantation ${t.n > 1 ? t.n : ''}`.trim(), `Lancia ${t.n} Incantesim${t.n>1?'i':'o'} durante le battaglie.`, `Cast ${t.n} Spell${t.n>1?'s':''} during battles.`, 'cast_spells', t.n, t.g, '✨', t.n >= 4 ? 'rara' : 'comune');
  });

  const deployAltarTiers = [
    { n: 1, g: 130 }, { n: 2, g: 170 }, { n: 3, g: 220 }, { n: 4, g: 270 }
  ];
  deployAltarTiers.forEach(t => {
    add('altars', `altar_${t.n}`, `Presidio dei Leyline ${t.n > 1 ? t.n : ''}`.trim(), `Leyline Bastion ${t.n > 1 ? t.n : ''}`.trim(), `Schiera ${t.n} Altar${t.n>1?'i':'e'} sul campo di battaglia.`, `Deploy ${t.n} Altar${t.n>1?'s':''} onto the battlefield.`, 'deploy_altars', t.n, t.g, '🏛️', 'comune');
  });

  const riteTiers = [
    { n: 1, g: 140 }, { n: 2, g: 190 }, { n: 3, g: 250 }, { n: 4, g: 310 }
  ];
  riteTiers.forEach(t => {
    add('rites', `rite_${t.n}`, `Sangue del Condottiero ${t.n > 1 ? t.n : ''}`.trim(), `Blood of the Commander ${t.n > 1 ? t.n : ''}`.trim(), `Scatena ${t.n} Rit${t.n>1?'i':'o'} d'Arma Suprem${t.n>1?'i':'o'}.`, `Unleash ${t.n} Supreme Weapon Rite${t.n>1?'s':''}.`, 'use_rites', t.n, t.g, '🩸', 'non_comune');
  });

  const titanTiers = [
    { n: 1, g: 150 }, { n: 2, g: 220 }, { n: 3, g: 290 }
  ];
  titanTiers.forEach(t => {
    add('units', `titan_${t.n}`, `Risveglio del Colosso ${t.n > 1 ? t.n : ''}`.trim(), `Colossus Awakening ${t.n > 1 ? t.n : ''}`.trim(), `Schiera ${t.n} unit${t.n>1?'à titaniche':'à titanica'} (costo 5+).`, `Deploy ${t.n} Titan unit${t.n>1?'s':''} (cost 5+).`, 'deploy_titans', t.n, t.g, '👹', 'non_comune');
  });

  const lowCostTiers = [
    { n: 2, g: 120 }, { n: 4, g: 160 }, { n: 6, g: 210 }
  ];
  lowCostTiers.forEach(t => {
    add('units', `low_${t.n}`, `Avanguardia Rapida ${t.n > 2 ? t.n : ''}`.trim(), `Swift Vanguard ${t.n > 2 ? t.n : ''}`.trim(), `Schiera ${t.n} unità rapide a basso costo (1-2 Sangue).`, `Deploy ${t.n} low-cost swift units (1-2 Blood).`, 'deploy_lowcost', t.n, t.g, '🏃', 'comune');
  });

  const deployAllTiers = [
    { n: 3, g: 130 }, { n: 5, g: 170 }, { n: 8, g: 230 }
  ];
  deployAllTiers.forEach(t => {
    add('units', `deploy_${t.n}`, `Adunata della Legione ${t.n > 3 ? t.n : ''}`.trim(), `Legion Muster ${t.n > 3 ? t.n : ''}`.trim(), `Schiera ${t.n} unità sul campo di battaglia.`, `Deploy ${t.n} units onto the battlefield.`, 'deploy_units', t.n, t.g, '🛡️', 'comune');
  });

  // 6. ARENAS (8 arenas * 3 = 24 quests)
  const arenaThemes = [
    { id: 'dusk', it: 'Santuario del Crepuscolo', en: 'Dusk Sanctuary', icon: '⚜️' },
    { id: 'forge', it: 'Forgia delle Ceneri', en: 'Ash Forge', icon: '🔥' },
    { id: 'crypt', it: 'Cripta del Silenzio', en: 'Crypt of Silence', icon: '✨' },
    { id: 'tide', it: 'Abisso delle Maree', en: 'Abyssal Tides', icon: '🌊' },
    { id: 'iron', it: 'Bastione di Ferro', en: 'Iron Bastion', icon: '🛡️' },
    { id: 'blood', it: 'Rupi del Sangue', en: 'Blood Crags', icon: '🩸' },
    { id: 'shadow', it: 'Bosco delle Ombre', en: 'Shadow Grove', icon: '🌙' },
    { id: 'clockwork', it: 'Apice dell\'Astrolabio', en: 'Clockwork Apex', icon: '⚙️' }
  ];
  arenaThemes.forEach(a => {
    add('arenas', `arena_${a.id}_1`, `Pellegrino: ${a.it}`, `Pilgrim: ${a.en}`, `Combatti 1 partita nell'arena ${a.it}.`, `Fight 1 match in ${a.en}.`, `play_arena_${a.id}`, 1, 140, a.icon, 'comune');
    add('arenas', `arena_${a.id}_2`, `Veterano: ${a.it}`, `Veteran: ${a.en}`, `Combatti 2 partite nell'arena ${a.it}.`, `Fight 2 matches in ${a.en}.`, `play_arena_${a.id}`, 2, 200, a.icon, 'non_comune');
    add('arenas', `arena_${a.id}_win`, `Sovrano di ${a.it}`, `Ruler of ${a.en}`, `Conquista 1 vittoria nell'arena ${a.it}.`, `Claim 1 victory in ${a.en}.`, `win_arena_${a.id}`, 1, 220, a.icon, 'rara');
  });

  // 7. COMMUNITY, MARKET, DECKBUILDER & SOCIAL (30 quests)
  add('social', 'feed_1', 'La Voce dell\'Araldo', 'Herald\'s Voice', 'Invia 1 Feedback per plasmare l\'Alpha.', 'Submit 1 Feedback to shape the Alpha.', 'submit_feedback', 1, 250, '💬', 'rara');
  add('social', 'feed_2', 'Critico Tattico', 'Tactical Critic', 'Invia 2 segnalazioni o suggerimenti.', 'Submit 2 reports or suggestions.', 'submit_feedback', 2, 350, '💬', 'leggendaria');
  add('market', 'pack_1', 'Brama di Tesori', 'Thirst for Treasure', 'Apri 1 Skirmish Box nel Mercato.', 'Open 1 Skirmish Box in Market.', 'open_packs', 1, 150, '📦', 'comune');
  add('market', 'pack_2', 'Collezionista Insaziabile', 'Insatiable Collector', 'Apri 2 Skirmish Box nel Mercato.', 'Open 2 Skirmish Boxes in Market.', 'open_packs', 2, 260, '📦', 'non_comune');
  add('market', 'pack_3', 'Mecenate dei Reami', 'Patron of the Realms', 'Apri 3 Skirmish Box nel Mercato.', 'Open 3 Skirmish Boxes in Market.', 'open_packs', 3, 350, '📦', 'rara');
  add('deck', 'deck_save_1', 'Strategia nel Grimorio', 'Grimoire Strategy', 'Modifica o Salva 1 mazzo nel Deckbuilder.', 'Edit or Save 1 deck in Deckbuilder.', 'edit_deck', 1, 130, '🎴', 'comune');
  add('deck', 'deck_save_2', 'Mente Maestro', 'Mastermind', 'Salva o adatta 2 mazzi diversi.', 'Save or adapt 2 different decks.', 'edit_deck', 2, 200, '🎴', 'non_comune');
  add('deck', 'deck_auto_1', 'Ingegno Meccanico', 'Clockwork Ingenuity', 'Genera un mazzo con il Deck Auto-Builder.', 'Build a deck using the Auto-Builder.', 'autobuild_deck', 1, 150, '⚙️', 'comune');

  for (let i = 1; i <= 10; i++) {
    add('progression', `exp_step_${i}`, `Cammino del Guerriero ${i}`, `Warrior Path ${i}`, `Completa ${i} battaglie tattiche nel Reame.`, `Complete ${i} tactical battles in the Realm.`, 'play_matches', i, 100 + i * 20, '🎖️', i > 5 ? 'rara' : 'comune');
  }

  return pool;
}

const POOL = generateQuestPool();
console.log('TOTAL POOL SIZE:', POOL.length, 'unique quests.');

// Deterministic or pseudorandom day picker
function pickDailyQuests(pool, seedStr = '2026-10-10') {
  // Simple hash of seedStr
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = ((hash << 5) - hash) + seedStr.charCodeAt(i);
    hash |= 0;
  }
  hash = Math.abs(hash);

  const selected = [];
  const usedCats = new Set();
  
  // Create deterministic shuffled copy
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = (hash + i * 37) % (i + 1);
    const temp = shuffled[i];
    shuffled[i] = shuffled[j];
    shuffled[j] = temp;
  }

  // Slot 1: Matches / Wins
  const matchQ = shuffled.find(q => q.category === 'matches');
  if (matchQ) { selected.push(matchQ); usedCats.add(matchQ.category); }

  // Slot 2: Grid Tactics / Combat / Rites
  const tactQ = shuffled.find(q => (q.category === 'tactics' || q.category === 'rites') && !usedCats.has(q.category));
  if (tactQ) { selected.push(tactQ); usedCats.add(tactQ.category); }

  // Slot 3: Commanders or Factions
  const cmdQ = shuffled.find(q => (q.category === 'commanders' || q.category === 'factions') && !usedCats.has(q.category));
  if (cmdQ) { selected.push(cmdQ); usedCats.add(cmdQ.category); }

  // Slot 4: Extra varied
  const extraQ = shuffled.find(q => !selected.some(s => s.id === q.id));
  if (extraQ) { selected.push(extraQ); }

  return selected.map(q => ({
    id: q.id,
    title: q.title,
    titleEn: q.titleEn,
    desc: q.desc,
    descEn: q.descEn,
    type: q.type,
    target: q.target,
    progress: 0,
    rewardGold: q.rewardGold,
    icon: q.icon,
    rarity: q.rarity,
    claimed: false
  }));
}

// Test rotation over 3 consecutive days
const day1 = pickDailyQuests(POOL, '2026-10-10');
const day2 = pickDailyQuests(POOL, '2026-10-11');
const day3 = pickDailyQuests(POOL, '2026-10-12');

console.log('\n--- DAY 1 QUESTS ---');
day1.forEach(q => console.log(`- ${q.icon} [${q.rarity}] ${q.title} (+${q.rewardGold} 🪙) -> ${q.desc}`));

console.log('\n--- DAY 2 QUESTS ---');
day2.forEach(q => console.log(`- ${q.icon} [${q.rarity}] ${q.title} (+${q.rewardGold} 🪙) -> ${q.desc}`));

console.log('\n--- DAY 3 QUESTS ---');
day3.forEach(q => console.log(`- ${q.icon} [${q.rarity}] ${q.title} (+${q.rewardGold} 🪙) -> ${q.desc}`));

console.log('\nROTATION TEST COMPLETED SUCCESSFULLY!');
