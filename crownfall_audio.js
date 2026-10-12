    /* ==========================================================================
       SOUND ENGINE (PROCEDURAL WEB AUDIO API - ZERO NETWORK DEPENDENCIES)
       ========================================================================== */
    /* ==========================================================================
       UNIFIED CROWNFALL AUDIO ARCHITECTURE (SHARED WEBAUDIO CONTEXT & AUTO-RESUME)
       ========================================================================== */
    let _sharedCrownfallAudioCtx = null;
    function getCrownfallAudioContext() {
      if (!_sharedCrownfallAudioCtx && typeof window !== 'undefined') {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          _sharedCrownfallAudioCtx = new AudioCtx();
        }
      }
      return _sharedCrownfallAudioCtx;
    }

    let _unlockingAudio = false;
    function unlockCrownfallAudio() {
      if (_unlockingAudio) return;
      _unlockingAudio = true;
      const ctx = getCrownfallAudioContext();
      if (!ctx) { _unlockingAudio = false; return; }
      if (ctx.state === 'suspended') {
        ctx.resume().then(() => {
          _unlockingAudio = false;
          if (typeof CrownfallMusic !== 'undefined' && CrownfallMusic.isEnabled() && !CrownfallMusic.isPlaying()) {
            CrownfallMusic.start();
          }
        }).catch(() => { _unlockingAudio = false; });
      } else {
        _unlockingAudio = false;
        if (typeof CrownfallMusic !== 'undefined' && CrownfallMusic.isEnabled() && !CrownfallMusic.isPlaying()) {
          CrownfallMusic.start();
        }
      }
    }

    // Auto-sblocco audio su qualsiasi primo input utente
    if (typeof window !== 'undefined') {
      ['click', 'mousedown', 'keydown', 'touchstart'].forEach(evtName => {
        window.addEventListener(evtName, () => {
          unlockCrownfallAudio();
        }, { passive: true });
      });
    }

    /* ==========================================================================
       TACTICAL SOUND FX ENGINE (AUDIBLE & SATISFYING HIGH IMPACT SFX)
       ========================================================================== */
    const SoundEngine = (function() {
      let isMuted = localStorage.getItem('crownfall_sound_muted') === 'true';

      function initCtx() {
        const c = getCrownfallAudioContext();
        if (c && c.state === 'suspended') {
          c.resume().catch(() => {});
        }
        return c;
      }

      function playTone(freq, duration, type = 'sine', gainVal = 0.28) {
        if (isMuted) return;
        try {
          const c = initCtx();
          if (!c) return;
          const osc = c.createOscillator();
          const gain = c.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(freq, c.currentTime);
          gain.gain.setValueAtTime(gainVal, c.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + duration);
          osc.connect(gain);
          gain.connect(c.destination);
          osc.start();
          osc.stop(c.currentTime + duration);
        } catch(e) {}
      }

      return {
        initCtx,
        toggleMute() {
          isMuted = !isMuted;
          localStorage.setItem('crownfall_sound_muted', isMuted);
          this.updateUi();
          if (!isMuted) {
            unlockCrownfallAudio();
            this.play('stone_move');
          }
          return !isMuted;
        },
        updateUi() {
          const btn = document.getElementById('btn-audio-toggle');
          if (btn) {
            const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
            btn.textContent = isMuted ? (isEn ? '🔇 Mute SFX' : '🔇 Muto SFX') : '🔊 SFX';
            btn.style.color = isMuted ? 'var(--text-muted)' : '#70a1ff';
            btn.style.borderColor = isMuted ? 'var(--border-frame)' : '#4a69bd';
          }
        },
        isMuted() {
          return isMuted;
        },
        play(soundName) {
          if (isMuted) return;
          try {
            const c = initCtx();
            if (!c) return;
            const t = c.currentTime;

            if (soundName === 'card_hover') {
              const osc = c.createOscillator();
              const gain = c.createGain();
              osc.type = 'triangle';
              osc.frequency.setValueAtTime(320, t);
              osc.frequency.linearRampToValueAtTime(380, t + 0.04);
              gain.gain.setValueAtTime(0.08, t);
              gain.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
              osc.connect(gain);
              gain.connect(c.destination);
              osc.start(t);
              osc.stop(t + 0.05);
            } else if (soundName === 'card_select') {
              const osc = c.createOscillator();
              const gain = c.createGain();
              osc.type = 'triangle';
              osc.frequency.setValueAtTime(440, t);
              osc.frequency.exponentialRampToValueAtTime(620, t + 0.06);
              gain.gain.setValueAtTime(0.24, t);
              gain.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
              osc.connect(gain);
              gain.connect(c.destination);
              osc.start(t);
              osc.stop(t + 0.08);
            } else if (soundName === 'stone_move') {
              // Rintocco e sfregamento minerale della miniatura sulla pietra
              const osc1 = c.createOscillator();
              const osc2 = c.createOscillator();
              const gain = c.createGain();
              osc1.type = 'triangle';
              osc2.type = 'sine';
              osc1.frequency.setValueAtTime(140, t);
              osc1.frequency.exponentialRampToValueAtTime(65, t + 0.18);
              osc2.frequency.setValueAtTime(220, t);
              osc2.frequency.exponentialRampToValueAtTime(80, t + 0.14);
              gain.gain.setValueAtTime(0.32, t);
              gain.gain.exponentialRampToValueAtTime(0.001, t + 0.19);
              osc1.connect(gain);
              osc2.connect(gain);
              gain.connect(c.destination);
              osc1.start(t);
              osc2.start(t);
              osc1.stop(t + 0.2);
              osc2.stop(t + 0.2);
            } else if (soundName === 'card' || soundName === 'deploy') {
              // Schieramento / piazzamento con rimbombo e campana arcana
              const osc1 = c.createOscillator();
              const osc2 = c.createOscillator();
              const gain = c.createGain();
              osc1.type = 'sine';
              osc2.type = 'triangle';
              osc1.frequency.setValueAtTime(90, t);
              osc1.frequency.exponentialRampToValueAtTime(45, t + 0.28);
              osc2.frequency.setValueAtTime(320, t);
              osc2.frequency.exponentialRampToValueAtTime(180, t + 0.25);
              gain.gain.setValueAtTime(0.35, t);
              gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
              osc1.connect(gain);
              osc2.connect(gain);
              gain.connect(c.destination);
              osc1.start(t);
              osc2.start(t);
              osc1.stop(t + 0.32);
              osc2.stop(t + 0.32);
            } else if (soundName === 'attack' || soundName === 'clash') {
              // Fendente metallico risonante con impatto
              const osc = c.createOscillator();
              const gain = c.createGain();
              osc.type = 'sawtooth';
              osc.frequency.setValueAtTime(420, t);
              osc.frequency.exponentialRampToValueAtTime(85, t + 0.22);
              gain.gain.setValueAtTime(0.32, t);
              gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
              osc.connect(gain);
              gain.connect(c.destination);
              osc.start(t);
              osc.stop(t + 0.25);
            } else if (soundName === 'altar') {
              // Monolite ancestrale: sub-bass profondo
              const osc = c.createOscillator();
              const gain = c.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(60, t);
              osc.frequency.exponentialRampToValueAtTime(35, t + 0.45);
              gain.gain.setValueAtTime(0.38, t);
              gain.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
              osc.connect(gain);
              gain.connect(c.destination);
              osc.start(t);
              osc.stop(t + 0.5);
            } else if (soundName === 'spell') {
              // Cascata arcana scintillante (4 note ascendenti)
              [330, 440, 550, 660].forEach((freq, idx) => {
                const osc = c.createOscillator();
                const gain = c.createGain();
                osc.type = 'sine';
                const noteT = t + idx * 0.05;
                osc.frequency.setValueAtTime(freq, noteT);
                gain.gain.setValueAtTime(0.24, noteT);
                gain.gain.exponentialRampToValueAtTime(0.001, noteT + 0.25);
                osc.connect(gain);
                gain.connect(c.destination);
                osc.start(noteT);
                osc.stop(noteT + 0.26);
              });
            } else if (soundName === 'damage') {
              // Schianto da impatto con sub-basso
              const osc = c.createOscillator();
              const gain = c.createGain();
              osc.type = 'square';
              osc.frequency.setValueAtTime(95, t);
              osc.frequency.exponentialRampToValueAtTime(32, t + 0.18);
              gain.gain.setValueAtTime(0.28, t);
              gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
              osc.connect(gain);
              gain.connect(c.destination);
              osc.start(t);
              osc.stop(t + 0.22);
            } else if (soundName === 'turn') {
              // Scatto astrolabio e campana di bronzo
              playTone(520, 0.09, 'sine', 0.25);
              setTimeout(() => playTone(680, 0.25, 'triangle', 0.22), 60);
            } else if (soundName === 'dice') {
              // Rotolamento dadi: rimbalzi acustici risonanti e impatto decisivo
              const clickTimes = [0, 0.05, 0.11, 0.16, 0.21, 0.27, 0.34, 0.43];
              clickTimes.forEach((delay, idx) => {
                const osc = c.createOscillator();
                const gain = c.createGain();
                osc.type = (idx % 2 === 0) ? 'triangle' : 'sine';
                const freq = 420 + Math.random() * 180 - (idx * 20);
                osc.frequency.setValueAtTime(freq, t + delay);
                osc.frequency.exponentialRampToValueAtTime(75, t + delay + 0.04);
                const vol = (idx === clickTimes.length - 1) ? 0.34 : 0.18 + (idx * 0.02);
                gain.gain.setValueAtTime(vol, t + delay);
                gain.gain.exponentialRampToValueAtTime(0.001, t + delay + 0.05);
                osc.connect(gain);
                gain.connect(c.destination);
                osc.start(t + delay);
                osc.stop(t + delay + 0.06);
              });
            } else if (soundName === 'rite') {
              // Corno da guerra del Comandante Supremo
              const osc = c.createOscillator();
              const gain = c.createGain();
              osc.type = 'sawtooth';
              osc.frequency.setValueAtTime(110, t);
              osc.frequency.linearRampToValueAtTime(165, t + 0.35);
              osc.frequency.linearRampToValueAtTime(130, t + 0.6);
              gain.gain.setValueAtTime(0.35, t);
              gain.gain.exponentialRampToValueAtTime(0.001, t + 0.65);
              osc.connect(gain);
              gain.connect(c.destination);
              osc.start(t);
              osc.stop(t + 0.68);
            } else if (soundName === 'pack_open') {
              [261.63, 329.63, 392.00, 523.25].forEach((f, i) => {
                const osc = c.createOscillator();
                const gain = c.createGain();
                osc.type = 'triangle';
                const startT = t + i * 0.07;
                osc.frequency.setValueAtTime(f, startT);
                gain.gain.setValueAtTime(0.24, startT);
                gain.gain.exponentialRampToValueAtTime(0.0001, startT + 0.55);
                osc.connect(gain);
                gain.connect(c.destination);
                osc.start(startT);
                osc.stop(startT + 0.6);
              });
            } else if (soundName === 'victory') {
              const notes = [293.66, 369.99, 440.00, 587.33, 739.99];
              notes.forEach((f, i) => {
                const osc = c.createOscillator();
                const gain = c.createGain();
                osc.type = 'triangle';
                const startT = t + i * 0.12;
                osc.frequency.setValueAtTime(f, startT);
                gain.gain.setValueAtTime(0.30, startT);
                gain.gain.exponentialRampToValueAtTime(0.0001, startT + 0.85);
                osc.connect(gain);
                gain.connect(c.destination);
                osc.start(startT);
                osc.stop(startT + 0.9);
              });
            } else if (soundName === 'defeat') {
              [146.83, 138.59, 130.81, 110.00].forEach((f, i) => {
                const osc = c.createOscillator();
                const gain = c.createGain();
                osc.type = 'sawtooth';
                const startT = t + i * 0.2;
                osc.frequency.setValueAtTime(f, startT);
                gain.gain.setValueAtTime(0.26, startT);
                gain.gain.exponentialRampToValueAtTime(0.0001, startT + 1.2);
                osc.connect(gain);
                gain.connect(c.destination);
                osc.start(startT);
                osc.stop(startT + 1.25);
              });
            } else if (soundName === 'click') {
              playTone(650, 0.04, 'triangle', 0.18);
            }
          } catch(e) {}
        }
      };
    })();

    /* ==========================================================================
       QUESTS ENGINE & IMPRESE DEL CONDOTTIERO (DAILY & MILESTONES)
       ========================================================================== */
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
        add('matches', 'ai_play_' + t.n, ('Addestramento Tattico ' + (t.n > 1 ? t.n : '')).trim(), ('Tactical Training ' + (t.n > 1 ? t.n : '')).trim(), 'Sfida l\'Automa IA in ' + t.n + ' partit' + (t.n>1?'e':'a') + '.', 'Face AI Automaton in ' + t.n + ' match' + (t.n>1?'es':'') + '.', 'ai_match', t.n, t.g, '🤖', t.r);
        add('matches', 'ai_win_' + t.n, ('Dominio dell\'Automa ' + (t.n > 1 ? t.n : '')).trim(), ('Automaton Mastery ' + (t.n > 1 ? t.n : '')).trim(), 'Sconfiggi l\'IA in ' + t.n + ' battagli' + (t.n>1?'e':'a') + '.', 'Defeat AI in ' + t.n + ' battle' + (t.n>1?'s':'') + '.', 'ai_win', t.n, t.g + 40, '🎯', t.r);
        add('matches', 'p2p_play_' + t.n, ('Duello d\'Onore ' + (t.n > 1 ? t.n : '')).trim(), ('Honor Duel ' + (t.n > 1 ? t.n : '')).trim(), 'Affronta ' + t.n + ' duell' + (t.n>1?'i':'o') + ' Multigiocatore Online.', 'Engage in ' + t.n + ' Multiplayer Online duel' + (t.n>1?'s':'') + '.', 'p2p_match', t.n, t.g + 60, '🌐', t.r);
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
        add('commanders', 'cmd_' + c.id + '_rite', 'Rito Supremo di ' + c.name, 'Supreme Rite of ' + c.name, 'Attiva il Rito d\'Arma guidando ' + c.name + '.', 'Activate Weapon Rite leading ' + c.name + '.', 'rite_' + c.id, 1, 180, c.icon, 'non_comune');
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
        add('tactics', 'absorb_armor_' + i, 'Baluardo d\'Acciaio ' + i, 'Steel Bulwark ' + i, 'Assorbi ' + (i * 2) + ' danni grazie all\'Armatura delle tue unità.', 'Absorb ' + (i * 2) + ' damage via Unit Armor.', 'absorb_armor', i * 2, 120 + i * 30, '🛡️', 'non_comune');
        add('tactics', 'dmg_dealt_' + i, 'Furia della Battaglia ' + i, 'Battle Fury ' + i, 'Infliggi un totale di ' + (i * 10) + ' danni in combattimento.', 'Deal a total of ' + (i * 10) + ' combat damage.', 'deal_damage', i * 10, 120 + i * 25, '💥', 'comune');
        add('tactics', 'heal_hp_' + i, 'Grazia Celestiale ' + i, 'Celestial Grace ' + i, 'Ripristina ' + (i * 3) + ' PV alle tue unità o al Comandante.', 'Restore ' + (i * 3) + ' HP to units or Commander.', 'heal_hp', i * 3, 130 + i * 30, '💖', 'non_comune');
      }

      add('tactics', 'first_blood_1', 'Primo Sangue', 'First Blood', 'Infliggi il primo colpo della battaglia.', 'Strike the first blow in battle.', 'first_blood', 1, 150, '🩸', 'comune');
      add('tactics', 'first_blood_2', 'Iniziativa di Guerra', 'War Initiative', 'Infliggi il primo danno in 2 battaglie.', 'Strike first in 2 battles.', 'first_blood', 2, 220, '🩸', 'non_comune');
      add('tactics', 'siege_wall_1', 'Assedio alle Mura', 'Siege to the Walls', 'Distruggi 1 barricata, muro o ostacolo nemico.', 'Destroy 1 enemy wall or obstacle.', 'destroy_obstacle', 1, 160, '🧱', 'comune');
      add('tactics', 'siege_wall_2', 'Breccia Monumentale', 'Monumental Breach', 'Distruggi 2 barricate o ostacoli.', 'Destroy 2 walls or obstacles.', 'destroy_obstacle', 2, 230, '🧱', 'non_comune');
      add('tactics', 'full_flock_1', 'Presidio Totale', 'Total Garrison', 'Schiera almeno 3 unità adiacenti al Comandante.', 'Deploy 3 units adjacent to Commander.', 'adjacent_cmd', 1, 170, '🛡️', 'non_comune');
      add('tactics', 'alpha_veteran_1', 'Pietra Angolare dell\'Alpha', 'Alpha Keystone', 'Gioca 5 partite complete nel periodo di testing.', 'Play 5 full matches during playtest period.', 'play_matches', 5, 300, '💎', 'leggendaria');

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
        add('rites', 'rite_' + t.n, ('Sangue del Condottiero ' + (t.n > 1 ? t.n : '')).trim(), ('Blood of the Commander ' + (t.n > 1 ? t.n : '')).trim(), 'Scatena ' + t.n + ' Rit' + (t.n>1?'i':'o') + ' d\'Arma Suprem' + (t.n>1?'i':'o') + '.', 'Unleash ' + t.n + ' Supreme Weapon Rite' + (t.n>1?'s':'') + '.', 'use_rites', t.n, t.g, '🩸', 'non_comune');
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
        { id: 'clockwork', it: 'Apice dell\'Astrolabio', en: 'Clockwork Apex', icon: '⚙️' }
      ];
      arenaThemes.forEach(a => {
        add('arenas', 'arena_' + a.id + '_1', 'Pellegrino: ' + a.it, 'Pilgrim: ' + a.en, 'Combatti 1 partita nell\'arena ' + a.it + '.', 'Fight 1 match in ' + a.en + '.', 'play_arena_' + a.id, 1, 140, a.icon, 'comune');
        add('arenas', 'arena_' + a.id + '_2', 'Veterano: ' + a.it, 'Veteran: ' + a.en, 'Combatti 2 partite nell\'arena ' + a.it + '.', 'Fight 2 matches in ' + a.en + '.', 'play_arena_' + a.id, 2, 200, a.icon, 'non_comune');
        add('arenas', 'arena_' + a.id + '_win', 'Sovrano di ' + a.it, 'Ruler of ' + a.en, 'Conquista 1 vittoria nell\'arena ' + a.it + '.', 'Claim 1 victory in ' + a.en + '.', 'win_arena_' + a.id, 1, 220, a.icon, 'rara');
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
        desc: 'Schiera 10 Altari per incanalare l\'Etere di Veridia.',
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
        desc: 'Scatena 10 Riti d\'Arma Supremi in combattimento.',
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
        title: 'Duellante dell\'Aether Online',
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
        title: 'Araldo Fondatore dell\'Alpha',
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
          milestones: JSON.parse(JSON.stringify(DEFAULT_MILESTONES)),
          rerollsRemaining: 1
        };
      } else {
        // Rotazione automatica a mezzanotte
        if (userState.quests.lastDailyDate !== today) {
          resetDailyQuests(false);
        }
        if (typeof userState.quests.rerollsRemaining !== 'number') {
          userState.quests.rerollsRemaining = 1;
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
      userState.quests.rerollsRemaining = 1; // Ricarica esattamente 1 cambio giornaliero a scelta
      if (typeof saveCloudState === 'function') saveCloudState();
      updateQuestsNavBadge();
      renderQuestsModal();
      renderHomeQuestsSummary();
      if (force) {
        const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
        showToast(isEn ? "🔄 Daily Quests refreshed! 1 swap available." : "🔄 Nuove 4 Imprese estratte! 1 cambio giornaliero disponibile.");
      }
    }

    // REROLL DI UNA SINGOLA IMPRESA GIORNALIERA A SCELTA (1 solo cambio al giorno)
    function rerollSingleDailyQuest(questId) {
      if (!userState || !userState.quests || !Array.isArray(userState.quests.daily)) return;
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');

      if (typeof userState.quests.rerollsRemaining !== 'number') {
        userState.quests.rerollsRemaining = 1;
      }

      if (userState.quests.rerollsRemaining <= 0) {
        return showToast(isEn ? "⚠️ Daily swap limit reached (1/1 used for today). Returns tomorrow!" : "⚠️ Hai già utilizzato il tuo cambio giornaliero per oggi (1/1). Ritorna domani a mezzanotte!");
      }

      const idx = userState.quests.daily.findIndex(q => q.id === questId);
      if (idx === -1) return;

      const targetQ = userState.quests.daily[idx];
      if (targetQ.claimed || (targetQ.progress || 0) >= targetQ.target) {
        return showToast(isEn ? "Cannot swap a completed or claimed quest." : "Non puoi cambiare un'impresa già completata o riscossa.");
      }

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

      // Consuma l'unico cambio giornaliero a disposizione
      userState.quests.rerollsRemaining = 0;

      if (typeof saveCloudState === 'function') saveCloudState();
      updateQuestsNavBadge();
      renderQuestsModal();
      renderHomeQuestsSummary();

      showToast(isEn ? "🔄 Quest swapped! Daily swap consumed (0/1 remaining today)." : "🔄 Impresa sostituita! Cambio giornaliero utilizzato (0/1 rimanenti per oggi).");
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
            showToast(isEn ? `🎉 QUEST COMPLETED: "${qTitle}"!` : `🎉 IMPRESA COMPLETATA: "${qTitle}"!`);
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
        toastMsg += isEn ? `+${quest.rewardGold} Gold` : `+${quest.rewardGold} Oro`;
      }

      if (quest.rewardPack) {
        if (typeof buyExpansion1Pack === 'function') {
          setTimeout(() => {
            buyExpansion1Pack(true);
          }, 300);
        }
        toastMsg += isEn ? ' & 1 Skirmish Box 📦' : ' & 1 Box d\'Espansione 📦';
      }

      if (typeof SoundEngine !== 'undefined' && SoundEngine.gold) {
        SoundEngine.gold();
      }

      showToast(isEn ? `🏆 REWARD CLAIMED: ${toastMsg}!` : `🏆 RICOMPENSA RISCOSSA: ${toastMsg}!`);
      if (typeof saveCloudState === 'function') saveCloudState();
      updateQuestsNavBadge();
      renderQuestsModal();
      renderHomeQuestsSummary();
      if (typeof updateHomeStatsUI === 'function') updateHomeStatsUI();
    }

    function openQuestsModal() {
      ensureUserStateQuests();
      const modal = document.getElementById('modal-quests') || document.getElementById('quests-modal');
      if (!modal) return;
      modal.classList.add('active');
      modal.style.display = 'flex';
      modal.style.opacity = '1';
      renderQuestsModal();
      if (typeof SoundEngine !== 'undefined' && SoundEngine.paper) {
        SoundEngine.paper();
      }
    }

    function closeQuestsModal() {
      const modal = document.getElementById('modal-quests') || document.getElementById('quests-modal');
      if (modal) {
        modal.classList.remove('active');
        modal.style.display = 'none';
        modal.style.opacity = '0';
      }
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

    function switchQuestsTab(tab) {
      return setQuestsTab(tab);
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
      if (tabDaily) tabDaily.textContent = isEn ? `📅 DAILY QUESTS (${dailyCount})` : `📅 IMPRESE GIORNALIERE (${dailyCount})`;
      if (tabMs) tabMs.textContent = isEn ? `🏆 MILESTONES OF VERIDIA (${msCount})` : `🏆 PIETRE MILIARI DI VERIDIA (${msCount})`;

      const rerollRemaining = (typeof userState.quests.rerollsRemaining === 'number') ? userState.quests.rerollsRemaining : 1;
      const hasReroll = (rerollRemaining > 0);
      const rerollPill = document.getElementById('quest-reroll-status-pill');
      if (rerollPill) {
        if (currentQuestsTab === 'daily') {
          rerollPill.style.display = 'inline-flex';
          rerollPill.className = 'quest-reroll-pill ' + (hasReroll ? '' : 'exhausted');
          rerollPill.textContent = hasReroll ? (isEn ? '🔄 1 Swap Available' : '🔄 1 Cambio Disponibile') : (isEn ? '🔒 Swap Used (0/1)' : '🔒 Cambio Usato (0/1)');
          rerollPill.title = hasReroll ? (isEn ? 'You can swap 1 daily quest today' : 'Puoi sostituire 1 sola impresa a tua scelta oggi') : (isEn ? 'Daily swap already used for today. Resets at midnight!' : 'Cambio giornaliero già utilizzato per oggi. Ritorna a mezzanotte!');
        } else {
          rerollPill.style.display = 'none';
        }
      }

      if (quests.length === 0) {
        listEl.innerHTML = `<div style="text-align:center; padding:30px; color:var(--text-muted);">${isEn ? 'No quests available.' : 'Nessuna impresa disponibile.'}</div>`;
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
        const QUEST_RARITY_SIGLE = { comune: 'C', non_comune: 'NC', rara: 'R', leggendaria: 'L' };
        const rarityLabel = QUEST_RARITY_SIGLE[rarity] || 'C';

        return `
          <div class="quest-card ${isReady ? 'ready-to-claim' : ''} ${isClaimed ? 'claimed' : ''}">
            <div class="qc-icon-wrap">${q.icon || '⚔️'}</div>
            <div class="qc-content">
              <div class="qc-title-row">
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                  <span class="qc-title">${title}</span>
                  <span class="quest-rarity-badge ${rarity}">${rarityLabel}</span>
                </div>
                <div style="display:flex; align-items:center; gap:8px;">
                  <span class="qc-reward-badge">${q.rewardGold ? `+${q.rewardGold} 🪙` : ''}${q.rewardPack ? ' + 📦 Box' : ''}</span>
                  ${(currentQuestsTab === 'daily' && !isClaimed && !isReady) ? (
                    hasReroll ? `
                      <button class="btn-quest-reroll" onclick="rerollSingleDailyQuest('${q.id}')" title="${isEn ? 'Swap this quest (1 daily swap available)' : 'Sostituisci questa impresa (1 cambio a scelta per oggi)'}">🔄 ${isEn ? 'Swap' : 'Cambia'}</button>
                    ` : `
                      <button class="btn-quest-reroll" disabled title="${isEn ? 'Daily swap already used today (0/1)' : 'Cambio giornaliero già utilizzato per oggi (0/1)'}">🔒 ${isEn ? 'Used' : 'Usato'}</button>
                    `
                  ) : ''}
                </div>
              </div>
              <div class="qc-desc">${desc}</div>
              <div style="display:flex; align-items:center; gap:12px;">
                <div class="hqw-progress-bar-bg" style="flex:1;">
                  <div class="hqw-progress-bar-fill ${pct >= 100 ? 'complete' : ''}" style="width: ${pct}%;"></div>
                </div>
                <span style="font-size:0.75rem; font-weight:800; color:var(--text-muted); min-width:36px; text-align:right;">${prog}/${q.target}</span>
              </div>
            </div>
            ${isReady ? `
              <button class="qc-btn-claim" onclick="claimQuestReward('${q.id}')">
                ${isEn ? '✨ Claim' : '✨ Riscatta'}
              </button>
            ` : (isClaimed ? `
              <span class="qc-status-pill claimed">${isEn ? '✓ Claimed' : '✓ Riscosso'}</span>
            ` : `
              <span class="qc-status-pill">${prog}/${q.target}</span>
            `)}
          </div>
        `;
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

        return `
          <div class="hqw-item ${isReady ? 'claimable' : ''}">
            <span class="hqw-item-icon">${q.icon || '⚔️'}</span>
            <div class="hqw-item-info">
              <div class="hqw-item-title">
                <span>${title}</span>
                <span style="color:${isReady ? '#ffd32a' : (q.claimed ? '#2ecc71' : 'var(--text-muted)')}; font-weight:800;">
                  ${q.claimed ? '✓' : (isReady ? '✨ Riscatta' : `${prog}/${q.target}`)}
                </span>
              </div>
              <div class="hqw-progress-bar-bg">
                <div class="hqw-progress-bar-fill ${pct >= 100 ? 'complete' : ''}" style="width: ${pct}%;"></div>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    /* ==========================================================================
       ARENAS DATABASE & DYNAMIC THEMES OF VERIDIA
       ========================================================================== */
    const BATTLE_ARENAS = {
      dusk: {
        id: 'dusk',
        name: 'Santuario del Crepuscolo',
        nameEn: 'Dusk Sanctuary',
        subtitle: 'Rovine Gotiche & Nebbia Lunare di Veridia',
        subtitleEn: 'Gothic Ruins & Lunar Mist of Veridia',
        bg: 'assets/arenas/arena_dusk.jpg',
        glyph: '⚜',
        theme: 'dusk',
        accent: '#d4af37'
      },
      forge: {
        id: 'forge',
        name: 'Forgia delle Ceneri',
        nameEn: 'Forge of Embers',
        subtitle: 'Crateri Vulcanici, Basalto & Fiumi di Magma',
        subtitleEn: 'Volcanic Craters, Basalt & Magma Rivers',
        bg: 'assets/arenas/arena_forge.jpg',
        glyph: '🔥',
        theme: 'forge',
        accent: '#ff793f'
      },
      crypt: {
        id: 'crypt',
        name: 'Cripta del Silenzio',
        nameEn: 'Crypt of Silence',
        subtitle: 'Alabastro Sacro, Runi Auree & Luce Celestiale',
        subtitleEn: 'Sacred Alabaster, Golden Runes & Celestial Light',
        bg: 'assets/arenas/arena_crypt.jpg',
        glyph: '✨',
        theme: 'crypt',
        accent: '#f1c40f'
      },
      tide: {
        id: 'tide',
        name: 'Abisso delle Maree',
        nameEn: 'Abyss of Tides',
        subtitle: 'Rovine Sommerse, Coralli Bioluminescenti & Zaffiro',
        subtitleEn: 'Sunken Ruins, Bioluminescent Coral & Deep Sapphire',
        bg: 'assets/arenas/arena_tide.jpg',
        glyph: '🌊',
        theme: 'tide',
        accent: '#00cec9'
      },
      iron: {
        id: 'iron',
        name: 'Bastione di Ferro',
        nameEn: 'Iron Bastion',
        subtitle: 'Cittadella Fortificata, Granito & Stendardi di Guerra',
        subtitleEn: 'Fortified Citadel, Granite & War Banners',
        bg: 'assets/arenas/arena_iron.jpg',
        glyph: '🛡️',
        theme: 'iron',
        accent: '#74b9ff'
      },
      blood: {
        id: 'blood',
        name: 'Rupi del Patto di Sangue',
        nameEn: 'Blood Covenant Crags',
        subtitle: 'Eclissi Cremisi, Ossidiana & Antichi Glifi di Sangue',
        subtitleEn: 'Crimson Eclipse, Obsidian & Ancient Blood Runes',
        bg: 'assets/arenas/arena_blood.jpg',
        glyph: '🩸',
        theme: 'blood',
        accent: '#ff4757'
      },
      shadow: {
        id: 'shadow',
        name: 'Bosco delle Ombre',
        nameEn: 'Shadow Grove',
        subtitle: 'Foresta Notturna, Funghi Eterei & Bruma Violacea',
        subtitleEn: 'Night Forest, Ethereal Spores & Violet Mist',
        bg: 'assets/arenas/arena_shadow.jpg',
        glyph: '🌙',
        theme: 'shadow',
        accent: '#a55eea'
      },
      clockwork: {
        id: 'clockwork',
        name: "Apice dell'Astrolabio",
        nameEn: 'Astrolabe Apex',
        subtitle: 'Terrazza Stellare, Sfere Armillari & Ingranaggi Celesti',
        subtitleEn: 'Star Terrace, Armillary Spheres & Celestial Cogs',
        bg: 'assets/arenas/arena_clockwork.jpg',
        glyph: '⚙️',
        theme: 'clockwork',
        accent: '#f39c12'
      }
    };

    /* AUDIO PRESETS FOR EACH ARENA */
    const ARENA_AUDIO_PRESETS = {
      dusk: {
        name: 'Santuario del Crepuscolo',
        tempoBpm: 110,
        bassFreqs: [73.42, 73.42, 87.31, 98.00, 73.42, 73.42, 65.41, 55.00], // D2-D2-F2-G2-D2-D2-C2-A1
        chords: [
          [146.83, 174.61, 220.00, 293.66], // Dm
          [130.81, 164.81, 196.00, 261.63], // C
          [116.54, 146.83, 174.61, 233.08], // Bb
          [110.00, 164.81, 220.00, 261.63]  // Am
        ],
        scale: [220.00, 246.94, 261.63, 293.66, 329.63, 349.23, 392.00, 440.00],
        percussionType: 'war_drum',
        timbre: 'gothic_brass'
      },
      forge: {
        name: 'Forgia delle Ceneri',
        tempoBpm: 122,
        bassFreqs: [73.42, 77.78, 73.42, 58.27, 73.42, 77.78, 98.00, 87.31], // D2-Eb2-D2-Bb1...
        chords: [
          [146.83, 174.61, 220.00, 293.66], // Dm
          [155.56, 196.00, 233.08, 311.13], // Eb
          [130.81, 155.56, 196.00, 261.63], // Cm
          [146.83, 185.00, 220.00, 293.66]  // D
        ],
        scale: [146.83, 155.56, 174.61, 196.00, 220.00, 233.08, 261.63, 293.66],
        percussionType: 'anvil_strike',
        timbre: 'fire_brass'
      },
      crypt: {
        name: 'Cripta del Silenzio',
        tempoBpm: 96,
        bassFreqs: [87.31, 87.31, 73.42, 73.42, 110.00, 110.00, 65.41, 65.41],
        chords: [
          [174.61, 220.00, 261.63, 329.63], // Fmaj7
          [146.83, 174.61, 220.00, 261.63], // Dm7
          [220.00, 261.63, 329.63, 392.00], // Am7
          [130.81, 164.81, 196.00, 246.94]  // Cmaj7
        ],
        scale: [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25],
        percussionType: 'sacred_gong',
        timbre: 'celestial_glass'
      },
      tide: {
        name: 'Abisso delle Maree',
        tempoBpm: 104,
        bassFreqs: [49.00, 73.42, 98.00, 116.54, 49.00, 73.42, 87.31, 110.00],
        chords: [
          [98.00, 146.83, 196.00, 233.08],  // Gm
          [116.54, 146.83, 174.61, 233.08], // Bb
          [87.31, 130.81, 174.61, 220.00],  // F
          [146.83, 174.61, 220.00, 261.63]  // Dm
        ],
        scale: [196.00, 233.08, 261.63, 293.66, 349.23, 392.00, 466.16],
        percussionType: 'deep_surge',
        timbre: 'sub_wave'
      },
      iron: {
        name: 'Bastione di Ferro',
        tempoBpm: 114,
        bassFreqs: [73.42, 73.42, 110.00, 73.42, 58.27, 58.27, 87.31, 65.41],
        chords: [
          [146.83, 220.00, 293.66, 440.00], // D5
          [116.54, 174.61, 233.08, 349.23], // Bb5
          [130.81, 196.00, 261.63, 392.00], // C5
          [98.00, 146.83, 196.00, 293.66]   // G5
        ],
        scale: [146.83, 164.81, 174.61, 220.00, 246.94, 293.66, 329.63, 440.00],
        percussionType: 'iron_march',
        timbre: 'steel_horns'
      },
      blood: {
        name: 'Rupi del Patto di Sangue',
        tempoBpm: 124,
        bassFreqs: [73.42, 77.78, 69.30, 73.42, 73.42, 77.78, 103.83, 69.30],
        chords: [
          [146.83, 174.61, 220.00, 277.18], // Dm(maj7)
          [155.56, 185.00, 220.00, 261.63], // Ebdim
          [116.54, 146.83, 174.61, 220.00], // Bb
          [138.59, 174.61, 207.65, 246.94]  // C#dim
        ],
        scale: [146.83, 164.81, 174.61, 207.65, 220.00, 233.08, 277.18, 293.66],
        percussionType: 'blood_heartbeat',
        timbre: 'sanguine_strings'
      },
      shadow: {
        name: 'Bosco delle Ombre',
        tempoBpm: 100,
        bassFreqs: [55.00, 55.00, 82.41, 110.00, 43.65, 43.65, 65.41, 82.41],
        chords: [
          [110.00, 164.81, 220.00, 261.63], // Am
          [82.41, 123.47, 164.81, 196.00],  // Em
          [87.31, 130.81, 174.61, 220.00],  // F
          [98.00, 146.83, 196.00, 246.94]   // G
        ],
        scale: [220.00, 261.63, 293.66, 329.63, 349.23, 440.00, 523.25],
        percussionType: 'shadow_pulse',
        timbre: 'ethereal_reed'
      },
      clockwork: {
        name: "Apice dell'Astrolabio",
        tempoBpm: 116,
        bassFreqs: [65.41, 98.00, 65.41, 130.81, 73.42, 110.00, 98.00, 130.81],
        chords: [
          [130.81, 164.81, 196.00, 246.94], // Cmaj7
          [146.83, 185.00, 220.00, 293.66], // D
          [98.00, 146.83, 196.00, 246.94],  // G
          [164.81, 196.00, 246.94, 293.66]  // Em
        ],
        scale: [261.63, 293.66, 329.63, 369.99, 392.00, 440.00, 493.88, 523.25],
        percussionType: 'clockwork_tick',
        timbre: 'brass_astrolabe'
      }
    };

    const MENU_CHORDS = [
      [146.83, 174.61, 220.00, 261.63, 329.63], // Dm9
      [116.54, 146.83, 174.61, 220.00, 293.66], // Bbmaj7
      [174.61, 220.00, 261.63, 329.63, 392.00], // Fmaj9
      [130.81, 164.81, 196.00, 246.94, 293.66]  // Cmaj7
    ];
    const MENU_HARP_SCALE = [220.00, 261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 523.25, 587.33, 659.25];

    /* ==========================================================================
       PROCEDURAL DUAL-MODE MUSIC ENGINE V2 (SYNTHESIZED LIVE IN WEB AUDIO)
       Mode 1: Regal Tavern/Citadel Harp & Cathedral Pad (Menu / Deck / Packs)
       Mode 2: 8 Dynamic Thematic Skirmish Soundscapes with Driving Battle Rhythms
               (Instant Battle Stinger, Rhythmic Bass Ostinato, War Drums, Fanfares)
       ========================================================================== */
    const CrownfallMusic = (function() {
      let masterGain = null;
      let isPlaying = false;
      let isEnabled = localStorage.getItem('crownfall_music_enabled') !== 'false';
      let mode = 'ambient'; // 'ambient' | 'battle'
      let currentArena = 'dusk';
      let chordIndex = 0;
      let stepIndex = 0;
      let ambientChordTimer = null;
      let ambientMelodyTimer = null;
      let battleStepTimer = null;
      let activeNodes = [];

      function ensureMaster() {
        const c = getCrownfallAudioContext();
        if (!c) return null;
        if (!masterGain) {
          masterGain = c.createGain();
          masterGain.gain.setValueAtTime(0.34, c.currentTime);
          masterGain.connect(c.destination);
        }
        return masterGain;
      }

      function stopActiveNodes() {
        activeNodes.forEach(n => {
          try { n.stop(); n.disconnect(); } catch(e) {}
        });
        activeNodes = [];
      }

      /* AMBIENT MODE IMPLEMENTATION */
      function playAmbientDrone() {
        const c = getCrownfallAudioContext();
        if (!c || !isPlaying || mode !== 'ambient') return;
        try {
          const mg = ensureMaster();
          if (!mg) return;
          const t = c.currentTime;
          [73.42, 110.00].forEach((freq, idx) => {
            const osc = c.createOscillator();
            const filter = c.createBiquadFilter();
            const gain = c.createGain();
            osc.type = idx === 0 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(freq, t);
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(160, t);
            gain.gain.setValueAtTime(0.12 / (idx + 1), t);
            osc.connect(filter);
            filter.connect(gain);
            gain.connect(mg);
            osc.start(t);
            activeNodes.push(osc);
          });
        } catch(e) {}
      }

      function playAmbientChord() {
        const c = getCrownfallAudioContext();
        if (!c || !isPlaying || mode !== 'ambient') return;
        try {
          const mg = ensureMaster();
          if (!mg) return;
          const t = c.currentTime;
          const chord = MENU_CHORDS[chordIndex % MENU_CHORDS.length];
          chordIndex++;
          const duration = 7.0;
          chord.forEach((freq, i) => {
            const osc = c.createOscillator();
            const filter = c.createBiquadFilter();
            const gain = c.createGain();
            osc.type = i % 2 === 0 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(freq, t);
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(freq * 2.2, t);
            gain.gain.setValueAtTime(0.001, t);
            gain.gain.linearRampToValueAtTime(0.12, t + 2.2);
            gain.gain.setValueAtTime(0.12, t + duration - 2.0);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
            osc.connect(filter);
            filter.connect(gain);
            gain.connect(mg);
            osc.start(t);
            osc.stop(t + duration);
            activeNodes.push(osc);
          });
        } catch(e) {}
      }

      function playAmbientHarpNote() {
        const c = getCrownfallAudioContext();
        if (!c || !isPlaying || mode !== 'ambient') return;
        try {
          const mg = ensureMaster();
          if (!mg) return;
          const t = c.currentTime;
          const freq = MENU_HARP_SCALE[Math.floor(Math.random() * MENU_HARP_SCALE.length)];
          const osc = c.createOscillator();
          const filter = c.createBiquadFilter();
          const gain = c.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t);
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(freq * 3.5, t);
          gain.gain.setValueAtTime(0.18, t);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 2.0);
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(mg);
          osc.start(t);
          osc.stop(t + 2.1);
        } catch(e) {}
      }

      /* BATTLE MODE IMPLEMENTATION (IMMEDIATE, MARTIAL, PUNCHY) */
      function playBattleStinger() {
        const c = getCrownfallAudioContext();
        if (!c || !isPlaying) return;
        try {
          const mg = ensureMaster();
          if (!mg) return;
          const t = c.currentTime;
          // 1. War Horn Call (Power Fifth D3 + A3 sliding up to D4)
          [146.83, 220.00].forEach((baseFreq) => {
            const osc = c.createOscillator();
            const filter = c.createBiquadFilter();
            const gain = c.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(baseFreq, t);
            osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.5, t + 0.45);
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(800, t);
            filter.frequency.linearRampToValueAtTime(1600, t + 0.3);
            filter.Q.setValueAtTime(3.0, t);
            gain.gain.setValueAtTime(0.25, t);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
            osc.connect(filter);
            filter.connect(gain);
            gain.connect(mg);
            osc.start(t);
            osc.stop(t + 0.95);
          });

          // 2. Battle Entry Gong / Drum Crash
          const drumOsc = c.createOscillator();
          const drumGain = c.createGain();
          drumOsc.type = 'sine';
          drumOsc.frequency.setValueAtTime(180, t);
          drumOsc.frequency.exponentialRampToValueAtTime(42, t + 0.6);
          drumGain.gain.setValueAtTime(0.40, t);
          drumGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
          drumOsc.connect(drumGain);
          drumGain.connect(mg);
          drumOsc.start(t);
          drumOsc.stop(t + 0.75);
        } catch(e) {}
      }

      function playBattleDrum(type, t, mg, c, isAccent) {
        const osc = c.createOscillator();
        const gain = c.createGain();
        const startPitch = isAccent ? 210 : 160;
        const endPitch = isAccent ? 48 : 38;
        osc.type = type === 'anvil_strike' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(startPitch, t);
        osc.frequency.exponentialRampToValueAtTime(endPitch, t + (isAccent ? 0.35 : 0.22));
        gain.gain.setValueAtTime(isAccent ? 0.42 : 0.32, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + (isAccent ? 0.38 : 0.26));
        osc.connect(gain);
        gain.connect(mg);
        osc.start(t);
        osc.stop(t + (isAccent ? 0.40 : 0.30));

        // Metallic transient / rim snap for cadence
        if (type === 'anvil_strike' || type === 'iron_march' || type === 'clockwork_tick') {
          const snap = c.createOscillator();
          const snapFilter = c.createBiquadFilter();
          const snapGain = c.createGain();
          snap.type = 'square';
          snap.frequency.setValueAtTime(type === 'clockwork_tick' ? 1600 : 920, t);
          snapFilter.type = 'bandpass';
          snapFilter.frequency.setValueAtTime(1400, t);
          snapGain.gain.setValueAtTime(0.20, t);
          snapGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
          snap.connect(snapFilter);
          snapFilter.connect(snapGain);
          snapGain.connect(mg);
          snap.start(t);
          snap.stop(t + 0.09);
        }
      }

      function playBattleBassStep(freq, t, mg, c) {
        const osc = c.createOscillator();
        const filter = c.createBiquadFilter();
        const gain = c.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, t);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(320, t);
        filter.Q.setValueAtTime(3.0, t);
        gain.gain.setValueAtTime(0.24, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(mg);
        osc.start(t);
        osc.stop(t + 0.30);
      }

      function playBattleChordStab(chord, t, mg, c, duration) {
        duration = duration || 1.4;
        chord.forEach((freq, idx) => {
          const osc = c.createOscillator();
          const filter = c.createBiquadFilter();
          const gain = c.createGain();
          osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
          osc.frequency.setValueAtTime(freq, t);
          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(freq * 1.8, t);
          filter.Q.setValueAtTime(2.0, t);
          gain.gain.setValueAtTime(0.18, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(mg);
          osc.start(t);
          osc.stop(t + duration + 0.05);
        });
      }

      function playBattleLeadMotif(scale, t, mg, c) {
        const notes = [
          scale[Math.floor(Math.random() * scale.length)],
          scale[Math.floor(Math.random() * scale.length)],
          scale[Math.floor(Math.random() * scale.length)]
        ];
        notes.forEach((freq, idx) => {
          const noteTime = t + (idx * 0.22);
          const osc = c.createOscillator();
          const filter = c.createBiquadFilter();
          const gain = c.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(freq, noteTime);
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(freq * 2.5, noteTime);
          gain.gain.setValueAtTime(0.22, noteTime);
          gain.gain.exponentialRampToValueAtTime(0.0001, noteTime + 0.35);
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(mg);
          osc.start(noteTime);
          osc.stop(noteTime + 0.40);
        });
      }

      function onBattleStep() {
        const c = getCrownfallAudioContext();
        if (!c || !isPlaying || mode !== 'battle') return;
        try {
          const mg = ensureMaster();
          if (!mg) return;
          const t = c.currentTime;
          const preset = ARENA_AUDIO_PRESETS[currentArena] || ARENA_AUDIO_PRESETS.dusk;
          const step = stepIndex % 16;
          stepIndex++;

          // 1. Driving Bass Ostinato on EVERY eighth note
          const bassFreqs = preset.bassFreqs || [73.42];
          const bassFreq = bassFreqs[step % bassFreqs.length];
          playBattleBassStep(bassFreq, t, mg, c);

          // 2. Battle Percussion
          if (step === 0) {
            playBattleDrum(preset.percussionType, t, mg, c, true);
          } else if (step === 4 || step === 12) {
            playBattleDrum(preset.percussionType, t, mg, c, false);
          } else if (step === 8) {
            playBattleDrum(preset.percussionType, t, mg, c, false);
          } else if (step === 14) {
            playBattleDrum(preset.percussionType, t, mg, c, false);
          }

          // 3. Battle Chord Stab every 8 steps
          if (step === 0 || step === 8) {
            const chordList = preset.chords;
            const chord = chordList[chordIndex % chordList.length];
            chordIndex++;
            playBattleChordStab(chord, t, mg, c, 1.6);
          }

          // 4. Dramatic Battle Fanfare on step 8
          if (step === 8 && Math.random() < 0.75) {
            playBattleLeadMotif(preset.scale, t, mg, c);
          }
        } catch(e) {}
      }

      function restartLoops() {
        clearInterval(ambientChordTimer);
        clearTimeout(ambientMelodyTimer);
        clearInterval(battleStepTimer);
        stopActiveNodes();

        if (!isPlaying) return;

        if (mode === 'ambient') {
          playAmbientDrone();
          playAmbientChord();
          ambientChordTimer = setInterval(playAmbientChord, 6800);

          function loopHarp() {
            if (!isPlaying || mode !== 'ambient') return;
            playAmbientHarpNote();
            ambientMelodyTimer = setTimeout(loopHarp, 2200 + Math.random() * 2400);
          }
          loopHarp();
        } else if (mode === 'battle') {
          const preset = ARENA_AUDIO_PRESETS[currentArena] || ARENA_AUDIO_PRESETS.dusk;
          const bpm = preset.tempoBpm || 110;
          const stepIntervalMs = Math.round(60000 / (bpm * 2));
          stepIndex = 0;
          chordIndex = 0;

          // Play immediate battle intro stinger + first downbeat
          playBattleStinger();
          onBattleStep();

          battleStepTimer = setInterval(onBattleStep, stepIntervalMs);
        }
      }

      return {
        isEnabled() {
          return isEnabled;
        },
        isPlaying() {
          return isPlaying;
        },
        start() {
          if (isPlaying) return;
          const c = getCrownfallAudioContext();
          if (!c) return;
          isPlaying = true;

          if (c.state === 'suspended') {
            c.resume().then(() => {
              if (isPlaying) restartLoops();
            }).catch(() => {});
          } else {
            restartLoops();
          }
          this.updateUi();
        },
        stop() {
          if (!isPlaying) return;
          isPlaying = false;
          clearInterval(ambientChordTimer);
          clearTimeout(ambientMelodyTimer);
          clearInterval(battleStepTimer);
          stopActiveNodes();
          this.updateUi();
        },
        toggle() {
          isEnabled = !isEnabled;
          localStorage.setItem('crownfall_music_enabled', isEnabled);
          unlockCrownfallAudio();
          if (isEnabled) {
            this.start();
            SoundEngine.play('pack_open');
          } else {
            this.stop();
          }
          this.updateUi();
          return isEnabled;
        },
        setMode(newMode) {
          if (mode === newMode) return;
          mode = newMode;
          const c = getCrownfallAudioContext();
          if (masterGain && c) {
            masterGain.gain.setValueAtTime(mode === 'battle' ? 0.38 : 0.32, c.currentTime);
          }
          restartLoops();
        },
        setArena(arenaId) {
          if (!ARENA_AUDIO_PRESETS[arenaId]) return;
          const changed = currentArena !== arenaId;
          currentArena = arenaId;
          if (mode === 'battle' && isPlaying && changed) {
            restartLoops();
          }
        },
        getArena() {
          return currentArena;
        },
        getMode() {
          return mode;
        },
        updateUi() {
          const btn = document.getElementById('btn-music-toggle');
          if (btn) {
            const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
            btn.textContent = isEnabled ? '🎵 Musica' : (isEn ? '🔇 Muta' : '🔇 Muta');
            btn.style.color = isEnabled ? 'var(--gold-primary)' : 'var(--text-muted)';
            btn.style.borderColor = isEnabled ? 'var(--border-gold)' : 'var(--border-frame)';
          }
        }
      };
    })();