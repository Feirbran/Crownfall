const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
const crownfallPath = path.join(__dirname, '..', 'crownfall.html');

let html = fs.readFileSync(indexPath, 'utf8');
const isCrlf = html.includes('\r\n');

function normalize(str) {
  return str.replace(/\r\n/g, '\n');
}

let normHtml = normalize(html);

// 1. UPDATE QUEST CSS (add rarity badges, reroll button, catalog info)
const oldQuestsCssMarker = `/* === QUESTS ENGINE & IMPRESE DEL CONDOTTIERO === */`;
if (!normHtml.includes(oldQuestsCssMarker)) throw new Error("oldQuestsCssMarker not found");

const extraQuestsCss = `
    .quest-rarity-badge {
      font-size: 0.62rem;
      font-weight: 800;
      text-transform: uppercase;
      padding: 1px 6px;
      border-radius: 4px;
      letter-spacing: 0.5px;
      display: inline-block;
    }
    .quest-rarity-badge.comune {
      background: rgba(149, 165, 166, 0.18);
      color: #bdc3c7;
      border: 1px solid rgba(189, 195, 199, 0.35);
    }
    .quest-rarity-badge.non_comune {
      background: rgba(52, 152, 219, 0.18);
      color: #3498db;
      border: 1px solid rgba(52, 152, 219, 0.45);
    }
    .quest-rarity-badge.rara {
      background: rgba(241, 196, 15, 0.18);
      color: #f1c40f;
      border: 1px solid rgba(241, 196, 15, 0.5);
      box-shadow: 0 0 6px rgba(241, 196, 15, 0.2);
    }
    .quest-rarity-badge.leggendaria {
      background: linear-gradient(135deg, rgba(155, 89, 182, 0.25), rgba(231, 76, 60, 0.25));
      color: #e056fd;
      border: 1px solid #e056fd;
      box-shadow: 0 0 10px rgba(224, 86, 253, 0.35);
      animation: pulseRarity 2.2s infinite;
    }
    @keyframes pulseRarity {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }
    .btn-quest-reroll {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: #a4b0be;
      border-radius: 6px;
      padding: 2px 7px;
      font-size: 0.68rem;
      cursor: pointer;
      transition: all 0.2s ease;
      font-weight: 700;
    }
    .btn-quest-reroll:hover {
      background: rgba(212, 175, 55, 0.15);
      border-color: var(--gold-primary);
      color: var(--gold-primary);
    }
    .quests-catalog-pill {
      background: rgba(212, 175, 55, 0.12);
      border: 1px solid rgba(212, 175, 55, 0.35);
      color: var(--gold-primary);
      font-size: 0.68rem;
      font-weight: 800;
      padding: 2px 8px;
      border-radius: 10px;
    }
`;

normHtml = normHtml.replace(oldQuestsCssMarker, oldQuestsCssMarker + extraQuestsCss);
console.log("1. Quests CSS enhanced with rarity badges & reroll styles.");

// 2. REPLACE QUEST ENGINE JS BLOCK
const startHeader = `/* ==========================================================================
       QUESTS ENGINE & IMPRESE DEL CONDOTTIERO (DAILY & MILESTONES)
       ========================================================================== */`;

const endHeader = `/* ==========================================================================
       ARENAS DATABASE & DYNAMIC THEMES OF VERIDIA`;

const startIndex = normHtml.indexOf(startHeader);
const endIndex = normHtml.indexOf(endHeader);

if (startIndex === -1 || endIndex === -1) {
  throw new Error(`Quest engine JS block boundaries not found! start: ${startIndex}, end: ${endIndex}`);
}

const newQuestEngineCode = `${startHeader}
    // POOL COMPLETO DELLE IMPRESE DI VERIDIA (255 IMPRESE UNICHE PROCEDURALI)
    function generateCrownfallQuestPool() {
      const pool = [];
      function add(cat, id, tIt, tEn, dIt, dEn, type, target, gold, icon, rarity = 'comune') {
        pool.push({
          id, category: cat, title: tIt, titleEn: tEn, desc: dIt, descEn: dEn,
          type, target, rewardGold: gold, icon, rarity
        });
      }

      // 1. MATCHES & WINS (42 quests)
      const matchTiers = [
        { n: 1, g: 120, r: 'comune' }, { n: 2, g: 175, r: 'non_comune' },
        { n: 3, g: 225, r: 'non_comune' }, { n: 4, g: 300, r: 'rara' }
      ];
      matchTiers.forEach(t => {
        add('matches', 'play_' + t.n, ('Battesimo della Spada ' + (t.n > 1 ? t.n : '')).trim(), ('Baptism of the Blade ' + (t.n > 1 ? t.n : '')).trim(), 'Gioca ' + t.n + ' partit' + (t.n>1?'e':'a') + ' nel Reame.', 'Play ' + t.n + ' match' + (t.n>1?'es':'') + ' in the Realm.', 'play_matches', t.n, t.g, '⚔️', t.r);
        add('matches', 'win_' + t.n, ('Corona Trionfante ' + (t.n > 1 ? t.n : '')).trim(), ('Triumphant Crown ' + (t.n > 1 ? t.n : '')).trim(), 'Conquista ' + t.n + ' vittori' + (t.n>1?'e':'a') + ' in battaglia.', 'Claim ' + t.n + ' victor' + (t.n>1?'ies':'y') + ' in battle.', 'win_matches', t.n, t.g + 50, '👑', t.r);
        add('matches', 'ai_play_' + t.n, ('Addestramento Tattico ' + (t.n > 1 ? t.n : '')).trim(), ('Tactical Training ' + (t.n > 1 ? t.n : '')).trim(), 'Sfida l\\'Automa IA in ' + t.n + ' partit' + (t.n>1?'e':'a') + '.', 'Face AI Automaton in ' + t.n + ' match' + (t.n>1?'es':'') + '.', 'ai_match', t.n, t.g, '🤖', t.r);
        add('matches', 'ai_win_' + t.n, ('Dominio dell\\'Automa ' + (t.n > 1 ? t.n : '')).trim(), ('Automaton Mastery ' + (t.n > 1 ? t.n : '')).trim(), 'Sconfiggi l\\'IA in ' + t.n + ' battagli' + (t.n>1?'e':'a') + '.', 'Defeat AI in ' + t.n + ' battle' + (t.n>1?'s':'') + '.', 'ai_win', t.n, t.g + 40, '🎯', t.r);
        add('matches', 'p2p_play_' + t.n, ('Duello d\\'Onore ' + (t.n > 1 ? t.n : '')).trim(), ('Honor Duel ' + (t.n > 1 ? t.n : '')).trim(), 'Affronta ' + t.n + ' duell' + (t.n>1?'i':'o') + ' Multigiocatore Online.', 'Engage in ' + t.n + ' Multiplayer Online duel' + (t.n>1?'s':'') + '.', 'p2p_match', t.n, t.g + 60, '🌐', t.r);
        add('matches', 'p2p_win_' + t.n, ('Sovrano della Rete ' + (t.n > 1 ? t.n : '')).trim(), ('Net Monarch ' + (t.n > 1 ? t.n : '')).trim(), 'Vinci ' + t.n + ' duell' + (t.n>1?'i':'o') + ' Multigiocatore Online.', 'Win ' + t.n + ' Multiplayer Online duel' + (t.n>1?'s':'') + '.', 'p2p_win', t.n, t.g + 100, '⚡', 'rara');
      });
      add('matches', 'win_healthy_1', 'Vittoria Incontaminata', 'Flawless Skirmish', 'Vinci 1 partita mantenendo il Comandante sopra i 15 PV.', 'Win 1 match keeping Commander above 15 HP.', 'win_healthy_cmd', 1, 250, '🛡️', 'rara');
      add('matches', 'win_healthy_2', 'Scudo Imperiale', 'Imperial Aegis', 'Vinci 2 partite con il Comandante sano.', 'Win 2 matches with healthy Commander.', 'win_healthy_cmd', 2, 350, '🛡️', 'leggendaria');
      add('matches', 'win_swift_1', 'Trionfo Lampo', 'Lightning Victory', 'Vinci 1 partita entro il turno 8.', 'Win 1 match within turn 8.', 'win_swift', 1, 240, '⚡', 'rara');
      add('matches', 'win_swift_2', 'Furia Travolgente', 'Overwhelming Fury', 'Vinci 2 partite rapide entro il turno 8.', 'Win 2 quick matches within turn 8.', 'win_swift', 2, 320, '⚡', 'leggendaria');
      add('matches', 'win_clutch_1', 'Rimonta Disperata', 'Desperate Comeback', 'Conquista 1 vittoria con il Comandante a 8 PV o meno.', 'Claim 1 victory with Commander at 8 HP or less.', 'win_clutch', 1, 260, '🔥', 'rara');
      add('matches', 'win_clutch_2', 'Miracolo sul Campo', 'Miracle on the Field', 'Vinci 2 battaglie uscendo dal baratro (8 PV o meno).', 'Win 2 battles from the brink (8 HP or less).', 'win_clutch', 2, 360, '🔥', 'leggendaria');

      // 2. COMMANDERS (10 commanders * 6 = 60 quests)
      const commanders = [
        { id: 'aurelius', name: 'Aurelius', icon: '⚜️' }, { id: 'valeria', name: 'Valeria', icon: '🐎' },
        { id: 'malakor', name: 'Malakor', icon: '🗡️' }, { id: 'vespera', name: 'Vespera', icon: '🔮' },
        { id: 'vulkan', name: 'Vulkan', icon: '🔨' }, { id: 'ignis', name: 'Ignis', icon: '🔥' },
        { id: 'selene', name: 'Selene', icon: '🌙' }, { id: 'morvath', name: 'Morvath', icon: '💀' },
        { id: 'zephyr', name: 'Zephyr', icon: '🌪️' }, { id: 'lyra', name: 'Lyra', icon: '🎵' }
      ];
      commanders.forEach(c => {
        add('commanders', 'cmd_' + c.id + '_play_1', 'La Via di ' + c.name, 'The Way of ' + c.name, 'Gioca 1 partita guidando ' + c.name + '.', 'Play 1 match leading ' + c.name + '.', 'cmd_' + c.id, 1, 150, c.icon, 'comune');
        add('commanders', 'cmd_' + c.id + '_play_2', 'Comandante ' + c.name + ' II', 'Commander ' + c.name + ' II', 'Gioca 2 partite con ' + c.name + '.', 'Play 2 matches with ' + c.name + '.', 'cmd_' + c.id, 2, 220, c.icon, 'non_comune');
        add('commanders', 'cmd_' + c.id + '_win_1', 'Gloria di ' + c.name, 'Glory of ' + c.name, 'Vinci 1 partita al comando di ' + c.name + '.', 'Win 1 match commanding ' + c.name + '.', 'cmd_' + c.id + '_win', 1, 200, c.icon, 'non_comune');
        add('commanders', 'cmd_' + c.id + '_win_2', 'Trionfo di ' + c.name, 'Triumph of ' + c.name, 'Vinci 2 partite al comando di ' + c.name + '.', 'Win 2 matches commanding ' + c.name + '.', 'cmd_' + c.id + '_win', 2, 300, c.icon, 'rara');
        add('commanders', 'cmd_' + c.id + '_rite', 'Rito Supremo di ' + c.name, 'Supreme Rite of ' + c.name, 'Attiva il Rito d\\'Arma guidando ' + c.name + '.', 'Activate Weapon Rite leading ' + c.name + '.', 'rite_' + c.id, 1, 180, c.icon, 'non_comune');
        add('commanders', 'cmd_' + c.id + '_master', 'Maestro di ' + c.name, 'Master of ' + c.name, 'Gioca 3 partite con ' + c.name + '.', 'Play 3 matches with ' + c.name + '.', 'cmd_' + c.id, 3, 260, c.icon, 'rara');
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
        add('factions', 'fac_' + f.id + '_play_2', 'Faville di ' + f.name, 'Sparks of ' + f.en, 'Gioca 2 carte della Fazione ' + f.name + '.', 'Play 2 cards from ' + f.en + ' Faction.', 'faction_' + f.id, 2, 130, f.icon, 'comune');
        add('factions', 'fac_' + f.id + '_play_4', 'Forza di ' + f.name, 'Strength of ' + f.en, 'Gioca 4 carte della Fazione ' + f.name + '.', 'Play 4 cards from ' + f.en + ' Faction.', 'faction_' + f.id, 4, 180, f.icon, 'non_comune');
        add('factions', 'fac_' + f.id + '_play_7', 'Marea di ' + f.name, 'Tide of ' + f.en, 'Gioca 7 carte della Fazione ' + f.name + '.', 'Play 7 cards from ' + f.en + ' Faction.', 'faction_' + f.id, 7, 260, f.icon, 'rara');
        add('factions', 'fac_' + f.id + '_unit_2', 'Guerrieri di ' + f.name, 'Warriors of ' + f.en, 'Schiera 2 unità della Fazione ' + f.name + '.', 'Deploy 2 units from ' + f.en + ' Faction.', 'faction_' + f.id + '_unit', 2, 140, f.icon, 'comune');
        add('factions', 'fac_' + f.id + '_unit_4', 'Armata di ' + f.name, 'Army of ' + f.en, 'Schiera 4 unità della Fazione ' + f.name + '.', 'Deploy 4 units from ' + f.en + ' Faction.', 'faction_' + f.id + '_unit', 4, 200, f.icon, 'non_comune');
        add('factions', 'fac_' + f.id + '_spell_2', 'Incanti di ' + f.name, 'Spells of ' + f.en, 'Lancia 2 incantesimi di ' + f.name + '.', 'Cast 2 spells from ' + f.en + '.', 'faction_' + f.id + '_spell', 2, 150, f.icon, 'comune');
        add('factions', 'fac_' + f.id + '_spell_3', 'Grimorio di ' + f.name, 'Grimoire of ' + f.en, 'Lancia 3 incantesimi di ' + f.name + '.', 'Cast 3 spells from ' + f.en + '.', 'faction_' + f.id + '_spell', 3, 220, f.icon, 'non_comune');
        add('factions', 'fac_' + f.id + '_altar_1', 'Altare di ' + f.name, 'Altar of ' + f.en, 'Schiera 1 Altare della Fazione ' + f.name + '.', 'Deploy 1 Altar from ' + f.en + ' Faction.', 'faction_' + f.id + '_altar', 1, 160, f.icon, 'comune');
        add('factions', 'fac_' + f.id + '_win_1', 'Vittoria di ' + f.name, 'Victory of ' + f.en, 'Vinci 1 partita con carte ' + f.name + '.', 'Win 1 match with ' + f.en + ' cards.', 'faction_' + f.id + '_win', 1, 210, f.icon, 'rara');
        add('factions', 'fac_' + f.id + '_titan_1', 'Titano di ' + f.name, 'Titan of ' + f.en, 'Schiera 1 titano o unità pesante di ' + f.name + '.', 'Deploy 1 titan or heavy unit of ' + f.en + '.', 'faction_' + f.id + '_titan', 1, 230, f.icon, 'rara');
      });

      // 4. COMBAT & GRID TACTICS (50 quests)
      const flankTiers = [ { n: 1, g: 130 }, { n: 2, g: 180 }, { n: 3, g: 240 }, { n: 4, g: 300 } ];
      flankTiers.forEach(t => {
        add('tactics', 'flank_' + t.n, ('Manovra a Tenaglia ' + (t.n > 1 ? t.n : '')).trim(), ('Pincer Maneuver ' + (t.n > 1 ? t.n : '')).trim(), 'Esegui ' + t.n + ' attacch' + (t.n>1?'i':'o') + ' con bonus Accerchiamento (Flank).', 'Execute ' + t.n + ' attack' + (t.n>1?'s':'') + ' with Flank bonus.', 'flanking_attack', t.n, t.g, '📐', t.n > 2 ? 'rara' : 'comune');
      });

      const killTiers = [ { n: 1, g: 120 }, { n: 2, g: 150 }, { n: 3, g: 190 }, { n: 4, g: 230 }, { n: 6, g: 300 } ];
      killTiers.forEach(t => {
        add('tactics', 'kill_unit_' + t.n, ('Lama Mietitrice ' + (t.n > 1 ? t.n : '')).trim(), ('Reaping Blade ' + (t.n > 1 ? t.n : '')).trim(), 'Sconfiggi ' + t.n + ' unit' + (t.n>1?'à nemiche':'à nemica') + ' in combattimento.', 'Defeat ' + t.n + ' enemy unit' + (t.n>1?'s':'') + ' in combat.', 'kill_units', t.n, t.g, '🗡️', t.n >= 4 ? 'rara' : 'comune');
      });

      const altarDestTiers = [ { n: 1, g: 160 }, { n: 2, g: 220 }, { n: 3, g: 280 } ];
      altarDestTiers.forEach(t => {
        add('tactics', 'dest_altar_' + t.n, ('Frantumazione Sacrilega ' + (t.n > 1 ? t.n : '')).trim(), ('Sacrilegious Shatter ' + (t.n > 1 ? t.n : '')).trim(), 'Distruggi ' + t.n + ' Altar' + (t.n>1?'i nemici':'e nemico') + '.', 'Destroy ' + t.n + ' enemy Altar' + (t.n>1?'s':'') + '.', 'destroy_enemy_altars', t.n, t.g, '💥', 'non_comune');
      });

      const counterTiers = [ { n: 1, g: 130 }, { n: 2, g: 180 }, { n: 3, g: 240 } ];
      counterTiers.forEach(t => {
        add('tactics', 'counter_' + t.n, ('Muro di Picche ' + (t.n > 1 ? t.n : '')).trim(), ('Wall of Pikes ' + (t.n > 1 ? t.n : '')).trim(), 'Infliggi danno da Controffensiva/Presidio ' + t.n + ' volt' + (t.n>1?'e':'a') + '.', 'Deal Counterattack damage ' + t.n + ' time' + (t.n>1?'s':'') + '.', 'counter_damage', t.n, t.g, '🛡️', 'comune');
      });

      for (let i = 1; i <= 5; i++) {
        add('tactics', 'grid_maneuver_' + i, 'Avanzata sulla Griglia ' + i, 'Grid Advance ' + i, 'Sposta le tue unità per un totale di ' + (i * 3) + ' caselle.', 'Move your units for a total of ' + (i * 3) + ' tiles.', 'move_units', i * 3, 110 + i * 25, '♟️', 'comune');
        add('tactics', 'absorb_armor_' + i, 'Baluardo d\\'Acciaio ' + i, 'Steel Bulwark ' + i, 'Assorbi ' + (i * 2) + ' danni grazie all\\'Armatura delle tue unità.', 'Absorb ' + (i * 2) + ' damage via Unit Armor.', 'absorb_armor', i * 2, 120 + i * 30, '🛡️', 'non_comune');
        add('tactics', 'dmg_dealt_' + i, 'Furia della Battaglia ' + i, 'Battle Fury ' + i, 'Infliggi un totale di ' + (i * 10) + ' danni in combattimento.', 'Deal a total of ' + (i * 10) + ' combat damage.', 'deal_damage', i * 10, 120 + i * 25, '💥', 'comune');
        add('tactics', 'heal_hp_' + i, 'Grazia Celestiale ' + i, 'Celestial Grace ' + i, 'Ripristina ' + (i * 3) + ' PV alle tue unità o al Comandante.', 'Restore ' + (i * 3) + ' HP to units or Commander.', 'heal_hp', i * 3, 130 + i * 30, '💖', 'non_comune');
      }

      add('tactics', 'first_blood_1', 'Primo Sangue', 'First Blood', 'Infliggi il primo colpo della battaglia.', 'Strike the first blow in battle.', 'first_blood', 1, 150, '🩸', 'comune');
      add('tactics', 'first_blood_2', 'Iniziativa di Guerra', 'War Initiative', 'Infliggi il primo danno in 2 battaglie.', 'Strike first in 2 battles.', 'first_blood', 2, 220, '🩸', 'non_comune');
      add('tactics', 'siege_wall_1', 'Assedio alle Mura', 'Siege to the Walls', 'Distruggi 1 barricata, muro o ostacolo nemico.', 'Destroy 1 enemy wall or obstacle.', 'destroy_obstacle', 1, 160, '🧱', 'comune');
      add('tactics', 'siege_wall_2', 'Breccia Monumentale', 'Monumental Breach', 'Distruggi 2 barricate o ostacoli.', 'Destroy 2 walls or obstacles.', 'destroy_obstacle', 2, 230, '🧱', 'non_comune');
      add('tactics', 'full_flock_1', 'Presidio Totale', 'Total Garrison', 'Schiera almeno 3 unità adiacenti al Comandante.', 'Deploy 3 units adjacent to Commander.', 'adjacent_cmd', 1, 170, '🛡️', 'non_comune');
      add('tactics', 'alpha_veteran_1', 'Pietra Angolare dell\\'Alpha', 'Alpha Keystone', 'Gioca 5 partite complete nel periodo di testing.', 'Play 5 full matches during playtest period.', 'play_matches', 5, 300, '💎', 'leggendaria');

      // 5. CARDS, SPELLS, ALTARS, RITES, TITANS (42 quests)
      const spellTiers = [ { n: 1, g: 120 }, { n: 2, g: 160 }, { n: 3, g: 200 }, { n: 4, g: 240 }, { n: 6, g: 300 } ];
      spellTiers.forEach(t => {
        add('spells', 'spell_' + t.n, ('Sortilegio Arcano ' + (t.n > 1 ? t.n : '')).trim(), ('Arcane Incantation ' + (t.n > 1 ? t.n : '')).trim(), 'Lancia ' + t.n + ' Incantesim' + (t.n>1?'i':'o') + ' durante le battaglie.', 'Cast ' + t.n + ' Spell' + (t.n>1?'s':'') + ' during battles.', 'cast_spells', t.n, t.g, '✨', t.n >= 4 ? 'rara' : 'comune');
      });

      const deployAltarTiers = [ { n: 1, g: 130 }, { n: 2, g: 170 }, { n: 3, g: 220 }, { n: 4, g: 270 } ];
      deployAltarTiers.forEach(t => {
        add('altars', 'altar_' + t.n, ('Presidio dei Leyline ' + (t.n > 1 ? t.n : '')).trim(), ('Leyline Bastion ' + (t.n > 1 ? t.n : '')).trim(), 'Schiera ' + t.n + ' Altar' + (t.n>1?'i':'e') + ' sul campo di battaglia.', 'Deploy ' + t.n + ' Altar' + (t.n>1?'s':'') + ' onto the battlefield.', 'deploy_altars', t.n, t.g, '🏛️', 'comune');
      });

      const riteTiers = [ { n: 1, g: 140 }, { n: 2, g: 190 }, { n: 3, g: 250 }, { n: 4, g: 310 } ];
      riteTiers.forEach(t => {
        add('rites', 'rite_' + t.n, ('Sangue del Condottiero ' + (t.n > 1 ? t.n : '')).trim(), ('Blood of the Commander ' + (t.n > 1 ? t.n : '')).trim(), 'Scatena ' + t.n + ' Rit' + (t.n>1?'i':'o') + ' d\\'Arma Suprem' + (t.n>1?'i':'o') + '.', 'Unleash ' + t.n + ' Supreme Weapon Rite' + (t.n>1?'s':'') + '.', 'use_rites', t.n, t.g, '🩸', 'non_comune');
      });

      const titanTiers = [ { n: 1, g: 150 }, { n: 2, g: 220 }, { n: 3, g: 290 } ];
      titanTiers.forEach(t => {
        add('units', 'titan_' + t.n, ('Risveglio del Colosso ' + (t.n > 1 ? t.n : '')).trim(), ('Colossus Awakening ' + (t.n > 1 ? t.n : '')).trim(), 'Schiera ' + t.n + ' unit' + (t.n>1?'à titaniche':'à titanica') + ' (costo 5+).', 'Deploy ' + t.n + ' Titan unit' + (t.n>1?'s':'') + ' (cost 5+).', 'deploy_titans', t.n, t.g, '👹', 'non_comune');
      });

      const lowCostTiers = [ { n: 2, g: 120 }, { n: 4, g: 160 }, { n: 6, g: 210 } ];
      lowCostTiers.forEach(t => {
        add('units', 'low_' + t.n, ('Avanguardia Rapida ' + (t.n > 2 ? t.n : '')).trim(), ('Swift Vanguard ' + (t.n > 2 ? t.n : '')).trim(), 'Schiera ' + t.n + ' unità rapide a basso costo (1-2 Sangue).', 'Deploy ' + t.n + ' low-cost swift units (1-2 Blood).', 'deploy_lowcost', t.n, t.g, '🏃', 'comune');
      });

      const deployAllTiers = [ { n: 3, g: 130 }, { n: 5, g: 170 }, { n: 8, g: 230 } ];
      deployAllTiers.forEach(t => {
        add('units', 'deploy_' + t.n, ('Adunata della Legione ' + (t.n > 3 ? t.n : '')).trim(), ('Legion Muster ' + (t.n > 3 ? t.n : '')).trim(), 'Schiera ' + t.n + ' unità sul campo di battaglia.', 'Deploy ' + t.n + ' units onto the battlefield.', 'deploy_units', t.n, t.g, '🛡️', 'comune');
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
        { id: 'clockwork', it: 'Apice dell\\'Astrolabio', en: 'Clockwork Apex', icon: '⚙️' }
      ];
      arenaThemes.forEach(a => {
        add('arenas', 'arena_' + a.id + '_1', 'Pellegrino: ' + a.it, 'Pilgrim: ' + a.en, 'Combatti 1 partita nell\\'arena ' + a.it + '.', 'Fight 1 match in ' + a.en + '.', 'play_arena_' + a.id, 1, 140, a.icon, 'comune');
        add('arenas', 'arena_' + a.id + '_2', 'Veterano: ' + a.it, 'Veteran: ' + a.en, 'Combatti 2 partite nell\\'arena ' + a.it + '.', 'Fight 2 matches in ' + a.en + '.', 'play_arena_' + a.id, 2, 200, a.icon, 'non_comune');
        add('arenas', 'arena_' + a.id + '_win', 'Sovrano di ' + a.it, 'Ruler of ' + a.en, 'Conquista 1 vittoria nell\\'arena ' + a.it + '.', 'Claim 1 victory in ' + a.en + '.', 'win_arena_' + a.id, 1, 220, a.icon, 'rara');
      });

      // 7. COMMUNITY, MARKET, DECKBUILDER & SOCIAL (30 quests)
      add('social', 'feed_1', 'La Voce dell\\'Araldo', 'Herald\\'s Voice', 'Invia 1 Feedback per plasmare l\\'Alpha.', 'Submit 1 Feedback to shape the Alpha.', 'submit_feedback', 1, 250, '💬', 'rara');
      add('social', 'feed_2', 'Critico Tattico', 'Tactical Critic', 'Invia 2 segnalazioni o suggerimenti.', 'Submit 2 reports or suggestions.', 'submit_feedback', 2, 350, '💬', 'leggendaria');
      add('market', 'pack_1', 'Brama di Tesori', 'Thirst for Treasure', 'Apri 1 Skirmish Box nel Mercato.', 'Open 1 Skirmish Box in Market.', 'open_packs', 1, 150, '📦', 'comune');
      add('market', 'pack_2', 'Collezionista Insaziabile', 'Insatiable Collector', 'Apri 2 Skirmish Box nel Mercato.', 'Open 2 Skirmish Boxes in Market.', 'open_packs', 2, 260, '📦', 'non_comune');
      add('market', 'pack_3', 'Mecenate dei Reami', 'Patron of the Realms', 'Apri 3 Skirmish Box nel Mercato.', 'Open 3 Skirmish Boxes in Market.', 'open_packs', 3, 350, '📦', 'rara');
      add('deck', 'deck_save_1', 'Strategia nel Grimorio', 'Grimoire Strategy', 'Modifica o Salva 1 mazzo nel Deckbuilder.', 'Edit or Save 1 deck in Deckbuilder.', 'edit_deck', 1, 130, '🎴', 'comune');
      add('deck', 'deck_save_2', 'Mente Maestro', 'Mastermind', 'Salva o adatta 2 mazzi diversi.', 'Save or adapt 2 different decks.', 'edit_deck', 2, 200, '🎴', 'non_comune');
      add('deck', 'deck_auto_1', 'Ingegno Meccanico', 'Clockwork Ingenuity', 'Genera un mazzo con il Deck Auto-Builder.', 'Build a deck using the Auto-Builder.', 'autobuild_deck', 1, 150, '⚙️', 'comune');

      for (let i = 1; i <= 10; i++) {
        add('progression', 'exp_step_' + i, 'Cammino del Guerriero ' + i, 'Warrior Path ' + i, 'Completa ' + i + ' battaglie tattiche nel Reame.', 'Complete ' + i + ' tactical battles in the Realm.', 'play_matches', i, 100 + i * 20, '🎖️', i > 5 ? 'rara' : 'comune');
      }

      return pool;
    }

    const CROWNFALL_QUEST_POOL = generateCrownfallQuestPool();

    const DEFAULT_MILESTONES = [
      {
        id: 'ms_win_5',
        title: 'Veterano delle Cento Guerre',
        titleEn: 'Veteran of a Hundred Skirmishes',
        desc: 'Ottieni 5 vittorie gloriose sul campo di battaglia.',
        descEn: 'Achieve 5 glorious victories on the battlefield.',
        type: 'win_matches',
        target: 5,
        progress: 0,
        rewardGold: 400,
        rewardPack: true,
        icon: '🏆',
        claimed: false
      },
      {
        id: 'ms_win_15',
        title: 'Campione Sovrano dei Reami',
        titleEn: 'Sovereign Champion of Realms',
        desc: 'Conquista 15 trionfi leggendari in battaglia.',
        descEn: 'Conquer 15 legendary triumphs in battle.',
        type: 'win_matches',
        target: 15,
        progress: 0,
        rewardGold: 750,
        rewardPack: true,
        icon: '👑',
        claimed: false
      },
      {
        id: 'ms_altars_10',
        title: 'Architetto dei Leyline',
        titleEn: 'Leyline Architect',
        desc: 'Schiera 10 Altari per incanalare l\\'Etere di Veridia.',
        descEn: 'Deploy 10 Altars to channel the Ether of Veridia.',
        type: 'deploy_altars',
        target: 10,
        progress: 0,
        rewardGold: 350,
        icon: '🏛️',
        claimed: false
      },
      {
        id: 'ms_rites_10',
        title: 'Maestro delle Reliquie Ancestrali',
        titleEn: 'Master of Ancestral Relics',
        desc: 'Scatena 10 Riti d\\'Arma Supremi in combattimento.',
        descEn: 'Unleash 10 Supreme Weapon Rites in combat.',
        type: 'use_rites',
        target: 10,
        progress: 0,
        rewardGold: 400,
        icon: '🩸',
        claimed: false
      },
      {
        id: 'ms_spells_15',
        title: 'Maestro dei Grimori Arcani',
        titleEn: 'Master of Arcane Grimoires',
        desc: 'Lancia 15 Incantesimi o Sortilegi tattici.',
        descEn: 'Cast 15 Spells or tactical incantations.',
        type: 'cast_spells',
        target: 15,
        progress: 0,
        rewardGold: 400,
        icon: '✨',
        claimed: false
      },
      {
        id: 'ms_p2p_3',
        title: 'Duellante dell\\'Aether Online',
        titleEn: 'Online Aether Duelist',
        desc: 'Affronta 3 duelli multigiocatore P2P online.',
        descEn: 'Fight 3 multiplayer P2P online duels.',
        type: 'p2p_match',
        target: 3,
        progress: 0,
        rewardGold: 450,
        rewardPack: true,
        icon: '🌐',
        claimed: false
      },
      {
        id: 'ms_flank_10',
        title: 'Tattico della Tenaglia',
        titleEn: 'Pincer Strategist',
        desc: 'Esegui 10 manovre di Accerchiamento (Flank).',
        descEn: 'Execute 10 Flank pincer maneuvers.',
        type: 'flanking_attack',
        target: 10,
        progress: 0,
        rewardGold: 380,
        icon: '📐',
        claimed: false
      },
      {
        id: 'ms_kills_25',
        title: 'Flagello delle Armate',
        titleEn: 'Scourge of Armies',
        desc: 'Sconfiggi 25 unità nemiche in combattimento.',
        descEn: 'Defeat 25 enemy units in combat.',
        type: 'kill_units',
        target: 25,
        progress: 0,
        rewardGold: 500,
        rewardPack: true,
        icon: '🗡️',
        claimed: false
      },
      {
        id: 'ms_packs_5',
        title: 'Tesoro dei Sovrani',
        titleEn: 'Treasure of Sovereigns',
        desc: 'Apri 5 Skirmish Box nel Mercato.',
        descEn: 'Open 5 Skirmish Boxes in the Market.',
        type: 'open_packs',
        target: 5,
        progress: 0,
        rewardGold: 500,
        icon: '📦',
        claimed: false
      },
      {
        id: 'ms_feedback_3',
        title: 'Araldo Fondatore dell\\'Alpha',
        titleEn: 'Founding Alpha Herald',
        desc: 'Invia 3 Feedback o note di bilanciamento per plasmare il gioco.',
        descEn: 'Submit 3 Feedbacks or balance notes to shape the game.',
        type: 'submit_feedback',
        target: 3,
        progress: 0,
        rewardGold: 600,
        rewardPack: true,
        icon: '💬',
        claimed: false
      }
    ];

    // SELEZIONE GIORNALIERA DETERMINISTICA O CASUALE DA 255 IMPRESE
    function pickDailyQuests(pool, seedStr = '') {
      if (!seedStr) {
        seedStr = new Date().toISOString().split('T')[0];
      }
      let hash = 0;
      for (let i = 0; i < seedStr.length; i++) {
        hash = ((hash << 5) - hash) + seedStr.charCodeAt(i);
        hash |= 0;
      }
      hash = Math.abs(hash);

      const shuffled = [...pool];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = (hash + i * 37) % (i + 1);
        const temp = shuffled[i];
        shuffled[i] = shuffled[j];
        shuffled[j] = temp;
      }

      const selected = [];
      const usedCats = new Set();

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
        category: q.category,
        title: q.title,
        titleEn: q.titleEn,
        desc: q.desc,
        descEn: q.descEn,
        type: q.type,
        target: q.target,
        progress: 0,
        rewardGold: q.rewardGold,
        icon: q.icon,
        rarity: q.rarity || 'comune',
        claimed: false
      }));
    }

    let currentQuestsTab = 'daily';

    function ensureUserStateQuests() {
      if (!userState) return;
      const today = new Date().toISOString().split('T')[0];
      if (!userState.quests || !Array.isArray(userState.quests.daily) || userState.quests.daily.length === 0) {
        userState.quests = {
          lastDailyDate: today,
          daily: pickDailyQuests(CROWNFALL_QUEST_POOL, today),
          milestones: JSON.parse(JSON.stringify(DEFAULT_MILESTONES))
        };
      } else {
        // Rotazione automatica a mezzanotte
        if (userState.quests.lastDailyDate !== today) {
          resetDailyQuests(false);
        }
        // Assicura che le pietre miliari siano aggiornate
        if (!Array.isArray(userState.quests.milestones) || userState.quests.milestones.length < DEFAULT_MILESTONES.length) {
          const existingIds = new Set((userState.quests.milestones || []).map(m => m.id));
          const merged = [...(userState.quests.milestones || [])];
          DEFAULT_MILESTONES.forEach(defM => {
            if (!existingIds.has(defM.id)) {
              merged.push(JSON.parse(JSON.stringify(defM)));
            }
          });
          userState.quests.milestones = merged;
        }
      }
      updateQuestsNavBadge();
    }

    function resetDailyQuests(force = false) {
      if (!userState) return;
      const today = new Date().toISOString().split('T')[0];
      const seed = force ? (today + '_' + Date.now()) : today;
      if (!userState.quests) userState.quests = {};
      userState.quests.lastDailyDate = today;
      userState.quests.daily = pickDailyQuests(CROWNFALL_QUEST_POOL, seed);
      if (typeof saveCloudState === 'function') saveCloudState();
      updateQuestsNavBadge();
      renderQuestsModal();
      renderHomeQuestsSummary();
      if (force) {
        const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
        showToast(isEn ? "🔄 Daily Quests refreshed from the Realm Catalog (255 Quests)!" : "🔄 Nuove 4 Imprese estratte dal Catalogo di Veridia (255 Imprese)!");
      }
    }

    // REROLL DI UNA SINGOLA IMPRESA GIORNALIERA (QoL Playtester)
    function rerollSingleDailyQuest(questId) {
      if (!userState || !userState.quests || !Array.isArray(userState.quests.daily)) return;
      const idx = userState.quests.daily.findIndex(q => q.id === questId);
      if (idx === -1) return;

      const currentIds = new Set(userState.quests.daily.map(q => q.id));
      const candidates = CROWNFALL_QUEST_POOL.filter(q => !currentIds.has(q.id));
      if (candidates.length === 0) return;

      const newQ = candidates[Math.floor(Math.random() * candidates.length)];
      userState.quests.daily[idx] = {
        id: newQ.id,
        category: newQ.category,
        title: newQ.title,
        titleEn: newQ.titleEn,
        desc: newQ.desc,
        descEn: newQ.descEn,
        type: newQ.type,
        target: newQ.target,
        progress: 0,
        rewardGold: newQ.rewardGold,
        icon: newQ.icon,
        rarity: newQ.rarity || 'comune',
        claimed: false
      };

      if (typeof saveCloudState === 'function') saveCloudState();
      updateQuestsNavBadge();
      renderQuestsModal();
      renderHomeQuestsSummary();

      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      showToast(isEn ? "🔄 Quest swapped with a new objective!" : "🔄 Impresa sostituita con un nuovo obiettivo!");
    }

    function trackQuestProgress(actionType, amount = 1) {
      if (!userState) return;
      ensureUserStateQuests();
      let completedCount = 0;
      const allQuests = [...(userState.quests.daily || []), ...(userState.quests.milestones || [])];
      allQuests.forEach(q => {
        if (q.type === actionType && !q.claimed) {
          const prev = q.progress || 0;
          q.progress = Math.min(q.target, prev + amount);
          if (q.progress >= q.target && prev < q.target) {
            completedCount++;
            const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
            const qTitle = isEn ? (q.titleEn || q.title) : q.title;
            showToast(isEn ? \`🎉 QUEST COMPLETED: "\${qTitle}"!\` : \`🎉 IMPRESA COMPLETATA: "\${qTitle}"!\`);
            if (typeof SoundEngine !== 'undefined' && SoundEngine.rite) {
              SoundEngine.rite();
            }
          }
        }
      });

      if (completedCount > 0 || amount > 0) {
        updateQuestsNavBadge();
        renderHomeQuestsSummary();
      }
    }

    function claimQuestReward(questId) {
      if (!userState || !userState.quests) return;
      const allQuests = [...(userState.quests.daily || []), ...(userState.quests.milestones || [])];
      const quest = allQuests.find(q => q.id === questId);
      if (!quest || quest.claimed) return;
      if ((quest.progress || 0) < quest.target) return;

      quest.claimed = true;
      let toastMsg = '';
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');

      if (quest.rewardGold) {
        userState.gold = (userState.gold || 0) + quest.rewardGold;
        toastMsg += isEn ? \`+\${quest.rewardGold} Gold\` : \`+\${quest.rewardGold} Oro\`;
      }

      if (quest.rewardPack) {
        if (typeof buyExpansion1Pack === 'function') {
          setTimeout(() => {
            buyExpansion1Pack(true);
          }, 300);
        }
        toastMsg += isEn ? ' & 1 Skirmish Box 📦' : ' & 1 Box d\\'Espansione 📦';
      }

      if (typeof SoundEngine !== 'undefined' && SoundEngine.gold) {
        SoundEngine.gold();
      }

      showToast(isEn ? \`🏆 REWARD CLAIMED: \${toastMsg}!\` : \`🏆 RICOMPENSA RISCOSSA: \${toastMsg}!\`);
      if (typeof saveCloudState === 'function') saveCloudState();
      updateQuestsNavBadge();
      renderQuestsModal();
      renderHomeQuestsSummary();
      if (typeof updateHomeStatsUI === 'function') updateHomeStatsUI();
    }

    function openQuestsModal() {
      ensureUserStateQuests();
      const modal = document.getElementById('quests-modal');
      if (!modal) return;
      modal.style.display = 'flex';
      renderQuestsModal();
      if (typeof SoundEngine !== 'undefined' && SoundEngine.paper) {
        SoundEngine.paper();
      }
    }

    function closeQuestsModal() {
      const modal = document.getElementById('quests-modal');
      if (modal) modal.style.display = 'none';
    }

    function setQuestsTab(tab) {
      currentQuestsTab = tab;
      const btnDaily = document.getElementById('tab-quests-daily');
      const btnMs = document.getElementById('tab-quests-milestones');
      if (btnDaily && btnMs) {
        btnDaily.classList.toggle('active', tab === 'daily');
        btnMs.classList.toggle('active', tab === 'milestones');
      }
      renderQuestsModal();
    }

    function renderQuestsModal() {
      ensureUserStateQuests();
      const listEl = document.getElementById('quests-list-container');
      if (!listEl || !userState || !userState.quests) return;

      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      const quests = (currentQuestsTab === 'daily') ? (userState.quests.daily || []) : (userState.quests.milestones || []);

      const dailyCount = (userState.quests.daily || []).filter(q => (q.progress || 0) >= q.target && !q.claimed).length;
      const msCount = (userState.quests.milestones || []).filter(q => (q.progress || 0) >= q.target && !q.claimed).length;

      const tabDaily = document.getElementById('tab-quests-daily');
      const tabMs = document.getElementById('tab-quests-milestones');
      if (tabDaily) tabDaily.textContent = isEn ? \`📅 DAILY QUESTS (\${dailyCount})\` : \`📅 IMPRESE GIORNALIERE (\${dailyCount})\`;
      if (tabMs) tabMs.textContent = isEn ? \`🏆 MILESTONES OF VERIDIA (\${msCount})\` : \`🏆 PIETRE MILIARI DI VERIDIA (\${msCount})\`;

      if (quests.length === 0) {
        listEl.innerHTML = \`<div style="text-align:center; padding:30px; color:var(--text-muted);">\${isEn ? 'No quests available.' : 'Nessuna impresa disponibile.'}</div>\`;
        return;
      }

      listEl.innerHTML = quests.map(q => {
        const title = isEn ? (q.titleEn || q.title) : q.title;
        const desc = isEn ? (q.descEn || q.desc) : q.desc;
        const prog = Math.min(q.target, q.progress || 0);
        const pct = Math.min(100, Math.round((prog / q.target) * 100));
        const isReady = prog >= q.target && !q.claimed;
        const isClaimed = q.claimed;
        const rarity = q.rarity || 'comune';
        const rarityLabel = isEn ? rarity.replace('_', ' ').toUpperCase() : rarity.replace('_', ' ').toUpperCase();

        return \`
          <div class="quest-card \${isReady ? 'ready-to-claim' : ''} \${isClaimed ? 'claimed' : ''}">
            <div class="quest-card-header">
              <div class="quest-title-block">
                <span class="quest-icon">\${q.icon || '⚔️'}</span>
                <div>
                  <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                    <span class="quest-title">\${title}</span>
                    <span class="quest-rarity-badge \${rarity}">\${rarityLabel}</span>
                  </div>
                  <div class="quest-desc">\${desc}</div>
                </div>
              </div>
              <div style="display:flex; align-items:center; gap:8px;">
                <div class="quest-reward-pill">
                  \${q.rewardGold ? \`+\${q.rewardGold} 🪙\` : ''}
                  \${q.rewardPack ? ' + 📦 Box' : ''}
                </div>
                \${(currentQuestsTab === 'daily' && !isClaimed && !isReady) ? \`
                  <button class="btn-quest-reroll" onclick="rerollSingleDailyQuest('\${q.id}')" title="\${isEn ? 'Swap quest' : 'Cambia impresa'}">🔄</button>
                \` : ''}
              </div>
            </div>
            <div class="quest-progress-row">
              <div class="quest-progress-bar-bg">
                <div class="quest-progress-bar-fill \${pct >= 100 ? 'complete' : ''}" style="width: \${pct}%;"></div>
              </div>
              <span class="quest-progress-text">\${prog}/\${q.target}</span>
              \${isReady ? \`
                <button class="btn-claim-quest" onclick="claimQuestReward('\${q.id}')">
                  \${isEn ? '✨ Claim' : '✨ Riscatta'}
                </button>
              \` : (isClaimed ? \`
                <span style="color:#2ecc71; font-weight:800; font-size:0.75rem;">\${isEn ? '✓ Claimed' : '✓ Riscosso'}</span>
              \` : '')}
            </div>
          </div>
        \`;
      }).join('');
    }

    function updateQuestsNavBadge() {
      const badge = document.getElementById('nav-quests-badge');
      if (!badge || !userState || !userState.quests) return;
      const allQuests = [...(userState.quests.daily || []), ...(userState.quests.milestones || [])];
      const readyCount = allQuests.filter(q => (q.progress || 0) >= q.target && !q.claimed).length;

      if (readyCount > 0) {
        badge.style.display = 'inline-block';
        badge.textContent = readyCount;
      } else {
        badge.style.display = 'none';
      }
    }

    function renderHomeQuestsSummary() {
      const container = document.getElementById('home-quests-summary-list');
      if (!container || !userState || !userState.quests) return;
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      const dailyList = userState.quests.daily || [];

      container.innerHTML = dailyList.slice(0, 4).map(q => {
        const title = isEn ? (q.titleEn || q.title) : q.title;
        const prog = Math.min(q.target, q.progress || 0);
        const pct = Math.min(100, Math.round((prog / q.target) * 100));
        const isReady = prog >= q.target && !q.claimed;

        return \`
          <div class="hqw-item \${isReady ? 'claimable' : ''}">
            <span class="hqw-item-icon">\${q.icon || '⚔️'}</span>
            <div class="hqw-item-info">
              <div class="hqw-item-title">
                <span>\${title}</span>
                <span style="color:\${isReady ? '#ffd32a' : (q.claimed ? '#2ecc71' : 'var(--text-muted)')}; font-weight:800;">
                  \${q.claimed ? '✓' : (isReady ? '✨ Riscatta' : \`\${prog}/\${q.target}\`)}
                </span>
              </div>
              <div class="hqw-progress-bar-bg">
                <div class="hqw-progress-bar-fill \${pct >= 100 ? 'complete' : ''}" style="width: \${pct}%;"></div>
              </div>
            </div>
          </div>
        \`;
      }).join('');
    }

    `;

normHtml = normHtml.substring(0, startIndex) + newQuestEngineCode + normHtml.substring(endIndex);
console.log("2. Quest Engine JS replaced with 255 unique quests pool, reroll, and rotation.");

// 3. HOOK INTO executeMoveAction
const oldMoveTrack = `trackPlayerAction('move', { from: fromIdx, to: toIdx });`;
const newMoveTrack = `trackPlayerAction('move', { from: fromIdx, to: toIdx });
        trackQuestProgress('move_units', 1);`;

if (!normHtml.includes(oldMoveTrack)) throw new Error("oldMoveTrack not found");
normHtml = normHtml.replace(oldMoveTrack, newMoveTrack);
console.log("3. Move units quest hook added.");

// 4. HOOK INTO executeAttackAction (attacks, damage, flank, counter, absorb)
const oldAtkTrack = `trackPlayerAction('attack', { from, to });`;
const newAtkTrack = `trackPlayerAction('attack', { from, to });
        trackQuestProgress('unit_attacks', 1);`;

if (!normHtml.includes(oldAtkTrack)) throw new Error("oldAtkTrack not found");
normHtml = normHtml.replace(oldAtkTrack, newAtkTrack);

const oldFlankSnippet = `damage += flankingBonus;
          addLog(\`[\${att.name} (\${player.toUpperCase()})] -> [Aggiramento (Flanking)] -> [\${def.name}] = [+\${flankingBonus} Danni Extra Flanking]\`, player);`;

const newFlankSnippet = `damage += flankingBonus;
          if (player === getMyRole()) trackQuestProgress('flanking_attack', 1);
          addLog(\`[\${att.name} (\${player.toUpperCase()})] -> [Aggiramento (Flanking)] -> [\${def.name}] = [+\${flankingBonus} Danni Extra Flanking]\`, player);`;

if (!normHtml.includes(oldFlankSnippet)) throw new Error("oldFlankSnippet not found");
normHtml = normHtml.replace(oldFlankSnippet, newFlankSnippet);

const oldDmgSfx = `if (damage > 0) playSfx('damage');`;
const newDmgSfx = `if (damage > 0) {
        playSfx('damage');
        if (player === getMyRole()) trackQuestProgress('deal_damage', damage);
      }`;

if (!normHtml.includes(oldDmgSfx)) throw new Error("oldDmgSfx not found");
normHtml = normHtml.replace(oldDmgSfx, newDmgSfx);

console.log("4. Combat attack, flanking & damage quest hooks added.");

// 5. HOOK INTO handlePieceDefeated (kill units, destroy altars, obstacles)
const oldHandlePiece = `function handlePieceDefeated(idx, killerOwner) {
      const piece = battleState.grid[idx];
      if (!piece) return;

      battleState.grid[idx] = null;`;

const newHandlePiece = `function handlePieceDefeated(idx, killerOwner) {
      const piece = battleState.grid[idx];
      if (!piece) return;

      if (killerOwner === getMyRole()) {
        if (piece.type === 'unit') {
          trackQuestProgress('kill_units', 1);
        } else if (piece.type === 'altar') {
          trackQuestProgress('destroy_enemy_altars', 1);
        } else if (piece.type === 'wall' || (piece.desc && piece.desc.includes('Muro'))) {
          trackQuestProgress('destroy_obstacle', 1);
        }
      }

      battleState.grid[idx] = null;`;

if (!normHtml.includes(oldHandlePiece)) throw new Error("oldHandlePiece not found");
normHtml = normHtml.replace(oldHandlePiece, newHandlePiece);
console.log("5. Kill units and destroy altars/obstacles quest hooks added.");

// 6. HOOK INTO executeDeployAction (units, titans, lowcost, factions)
const oldDeployHook = `        if (card.type === 'altar') {
          battleState[player].altarDeployedThisTurn = true;
          if (player === getMyRole()) trackQuestProgress('deploy_altars', 1);
          recalculatePlayerMaxMana(player);`;

const newDeployHook = `        if (card.type === 'altar') {
          battleState[player].altarDeployedThisTurn = true;
          if (player === getMyRole()) trackQuestProgress('deploy_altars', 1);
          recalculatePlayerMaxMana(player);
        }
        if (player === getMyRole()) {
          if (card.type === 'unit') {
            trackQuestProgress('deploy_units', 1);
            if (card.cost >= 5) trackQuestProgress('deploy_titans', 1);
            if (card.cost <= 2) trackQuestProgress('deploy_lowcost', 1);
          }
          if (card.faction) {
            const fac = card.faction.toLowerCase();
            trackQuestProgress('faction_' + fac, 1);
            if (card.type === 'unit') trackQuestProgress('faction_' + fac + '_unit', 1);
            if (card.type === 'altar') trackQuestProgress('faction_' + fac + '_altar', 1);
            if (card.cost >= 5) trackQuestProgress('faction_' + fac + '_titan', 1);
          }`;

if (!normHtml.includes(oldDeployHook)) throw new Error("oldDeployHook not found");
normHtml = normHtml.replace(oldDeployHook, newDeployHook);
console.log("6. Deploy units, titans, lowcost and factions quest hooks added.");

// 7. HOOK INTO executeSpellAction (faction spells)
const oldSpellHook = `      if (player === getMyRole()) {
        trackPlayerCardPlayed(cardId, card);
        trackPlayerAction('spell', { cardId, targetIdx });
        trackQuestProgress('cast_spells', 1);
      }`;

const newSpellHook = `      if (player === getMyRole()) {
        trackPlayerCardPlayed(cardId, card);
        trackPlayerAction('spell', { cardId, targetIdx });
        trackQuestProgress('cast_spells', 1);
        if (card && card.faction) {
          const fac = card.faction.toLowerCase();
          trackQuestProgress('faction_' + fac, 1);
          trackQuestProgress('faction_' + fac + '_spell', 1);
        }
      }`;

if (!normHtml.includes(oldSpellHook)) throw new Error("oldSpellHook not found");
normHtml = normHtml.replace(oldSpellHook, newSpellHook);
console.log("7. Faction spells quest hooks added.");

// 8. HOOK INTO finalizeMatchRecord (commander win/play, swift win, healthy cmd, clutch win, arena play/win)
const oldFinalizeHooks = `      userState.matchesPlayed = (userState.matchesPlayed || 0) + 1;
      trackQuestProgress('play_matches', 1);
      if (isWinner) {
        userState.matchesWon = (userState.matchesWon || 0) + 1;
        trackQuestProgress('win_matches', 1);
      } else {
        userState.matchesLost = (userState.matchesLost || 0) + 1;
      }`;

const newFinalizeHooks = `      userState.matchesPlayed = (userState.matchesPlayed || 0) + 1;
      trackQuestProgress('play_matches', 1);
      if (battleState && battleState.isP2P) {
        trackQuestProgress('p2p_match', 1);
      } else {
        trackQuestProgress('ai_match', 1);
      }

      const myCmdId = (myRole === 'p1') ? (battleState.p1Commander || 'aurelius') : (battleState.p2Commander || 'aurelius');
      trackQuestProgress('cmd_' + myCmdId, 1);

      if (typeof currentArenaTheme !== 'undefined' && currentArenaTheme) {
        trackQuestProgress('play_arena_' + currentArenaTheme, 1);
      }

      if (isWinner) {
        userState.matchesWon = (userState.matchesWon || 0) + 1;
        trackQuestProgress('win_matches', 1);
        if (battleState && battleState.isP2P) {
          trackQuestProgress('p2p_win', 1);
        } else {
          trackQuestProgress('ai_win', 1);
        }
        trackQuestProgress('cmd_' + myCmdId + '_win', 1);
        if (typeof currentArenaTheme !== 'undefined' && currentArenaTheme) {
          trackQuestProgress('win_arena_' + currentArenaTheme, 1);
        }
        if (turnCount <= 8) {
          trackQuestProgress('win_swift', 1);
        }
        const myCmdPiece = (myRole === 'p1') ? battleState.p1CommanderPiece : battleState.p2CommanderPiece;
        if (myCmdPiece && myCmdPiece.hp >= 15) {
          trackQuestProgress('win_healthy_cmd', 1);
        }
        if (myCmdPiece && myCmdPiece.hp <= 8) {
          trackQuestProgress('win_clutch', 1);
        }
      } else {
        userState.matchesLost = (userState.matchesLost || 0) + 1;
      }`;

if (!normHtml.includes(oldFinalizeHooks)) throw new Error("oldFinalizeHooks not found");
normHtml = normHtml.replace(oldFinalizeHooks, newFinalizeHooks);
console.log("8. Comprehensive match completion quest hooks added.");

// 9. HOOK INTO finishDeckBuilding & autoCompleteDeck
const oldFinishDeck = `function finishDeckBuilding() {
      const deck = userState.decks[userState.activeDeckName];`;

const newFinishDeck = `function finishDeckBuilding() {
      trackQuestProgress('edit_deck', 1);
      const deck = userState.decks[userState.activeDeckName];`;

if (!normHtml.includes(oldFinishDeck)) throw new Error("oldFinishDeck not found");
normHtml = normHtml.replace(oldFinishDeck, newFinishDeck);

const oldAutoDeck = `function autoCompleteDeck(forceRebuild = false) {
      const deck = userState.decks[userState.activeDeckName];`;

const newAutoDeck = `function autoCompleteDeck(forceRebuild = false) {
      trackQuestProgress('autobuild_deck', 1);
      const deck = userState.decks[userState.activeDeckName];`;

if (!normHtml.includes(oldAutoDeck)) throw new Error("oldAutoDeck not found");
normHtml = normHtml.replace(oldAutoDeck, newAutoDeck);
console.log("9. Deckbuilder save and autobuild quest hooks added.");

// 10. Update Modal Subtitle to highlight the 255 Quests Catalog
const oldSub = `id="quests-modal-subtitle-text">Completa gli obiettivi del reame per guadagnare Oro ed espandere il tuo Grimorio</div>`;
const newSub = `id="quests-modal-subtitle-text">Completa gli obiettivi dal Catalogo dei Reami (255 Imprese uniche) per guadagnare Oro ed espandere il Grimorio</div>`;
if (normHtml.includes(oldSub)) {
  normHtml = normHtml.replace(oldSub, newSub);
  console.log("10. Modal subtitle updated to emphasize 255 quests catalog.");
}

// Convert back to CRLF
const finalOutput = isCrlf ? normHtml.replace(/\n/g, '\r\n') : normHtml;

fs.writeFileSync(indexPath, finalOutput, 'utf8');
fs.writeFileSync(crownfallPath, finalOutput, 'utf8');

console.log("SUCCESS: 255 Quests Engine applied with 100% byte-for-byte parity!");
