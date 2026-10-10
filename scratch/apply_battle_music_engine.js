const fs = require('fs');

const NEW_AUDIO_BLOCK = `    /* AUDIO PRESETS FOR EACH ARENA */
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
    })();`;

// File updating function
function applyTo(filename) {
  let content = fs.readFileSync(filename, 'utf8');
  const isCrlf = content.includes('\r\n');
  const normalized = content.replace(/\r\n/g, '\n');

  const startMarker = '    /* AUDIO PRESETS FOR EACH ARENA */';
  const endMarker = '    /* ARENA SETUP & THEMATIC ROTATION CONTROLLER */';

  const sIdx = normalized.indexOf(startMarker);
  const eIdx = normalized.indexOf(endMarker);

  if (sIdx === -1 || eIdx === -1) {
    throw new Error('Markers not found in ' + filename);
  }

  const updatedNormalized = normalized.substring(0, sIdx) + NEW_AUDIO_BLOCK + '\n\n' + normalized.substring(eIdx);
  const finalContent = isCrlf ? updatedNormalized.replace(/\n/g, '\r\n') : updatedNormalized;

  fs.writeFileSync(filename, finalContent, 'utf8');
  console.log(`Successfully updated ${filename}!`);
}

applyTo('index.html');
applyTo('crownfall.html');
