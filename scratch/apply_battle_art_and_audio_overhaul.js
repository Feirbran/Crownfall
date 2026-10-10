const fs = require('fs');

console.log("=== APPLYING BATTLE SCENERY ART & ROBUST AUDIO OVERHAUL ===");

let indexContent = fs.readFileSync('index.html', 'utf8');
const isCRLF = indexContent.includes('\r\n');
let norm = indexContent.replace(/\r\n/g, '\n');

// 1. UPDATE CSS FOR BATTLE ENVIRONMENT (#pane-battle & #chessboard)
const oldBattleCssMarker = `    #pane-battle {
      height: 100%;
      background: #06070a;
      background-image:
        radial-gradient(ellipse at 15% 25%, rgba(20, 52, 94, 0.28) 0%, transparent 55%),
        radial-gradient(ellipse at 85% 25%, rgba(72, 22, 28, 0.26) 0%, transparent 55%),
        radial-gradient(circle at 50% 50%, rgba(24, 30, 44, 0.45) 0%, rgba(6, 7, 10, 0.96) 78%),
        radial-gradient(circle at 50% 100%, rgba(14, 18, 30, 0.6) 0%, transparent 60%);
      position: relative;
      overflow: hidden;
    }
    #pane-battle::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 50% 50%, transparent 45%, rgba(3, 4, 6, 0.65) 100%);
      pointer-events: none;
      z-index: 1;
    }`;

const newBattleCss = `    #pane-battle {
      height: 100%;
      background: #06070a url('assets/battle_bg_dusk_arena.jpg') no-repeat center center / cover;
      position: relative;
      overflow: hidden;
    }
    #pane-battle::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 50% 50%, rgba(6, 9, 16, 0.28) 0%, rgba(3, 4, 7, 0.76) 100%);
      pointer-events: none;
      z-index: 1;
    }`;

if (!norm.includes(oldBattleCssMarker)) {
  console.error("Could not find oldBattleCssMarker!");
  process.exit(1);
}
norm = norm.replace(oldBattleCssMarker, newBattleCss);
console.log("Updated #pane-battle background with dusk sanctuary artwork ✅");

// Update .chessboard-container and .square styling
const oldBoardCssMarker = `    /* FANTASY TACTICAL CHESSBOARD TABLETOP */
    .chessboard-container {
      width: min(88vw, calc(100vh - 330px), 620px);
      height: min(88vw, calc(100vh - 330px), 620px);
      display: grid;
      grid-template-columns: repeat(8, 1fr);
      grid-template-rows: repeat(8, 1fr);
      gap: 2px;
      padding: 4px;
      border: 8px solid #1a202d;
      border-radius: 12px;
      position: relative;
      box-shadow: 
        0 28px 75px rgba(0,0,0,0.98),
        0 0 35px rgba(212, 175, 55, 0.16),
        inset 0 0 25px rgba(0,0,0,0.95);
      background: #0d1017;
      outline: 2px solid rgba(212, 175, 55, 0.4);
      outline-offset: -3px;
    }
    .square {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 3px;
      transition: background-color 0.2s ease, box-shadow 0.2s ease;
      cursor: pointer;
    }
    /* Square coordinates stamped by CSS ::after */
    .square::after {
      content: attr(data-coord);
      position: absolute;
      bottom: 2px;
      right: 3px;
      font-family: 'Cinzel', serif;
      font-size: 0.52rem;
      font-weight: 800;
      color: rgba(212, 175, 55, 0.22);
      pointer-events: none;
      user-select: none;
      letter-spacing: 0.5px;
      z-index: 1;
      transition: color 0.2s ease;
    }
    .square:hover::after {
      color: rgba(212, 175, 55, 0.65);
    }
    /* Weathered Moonstone / Granite slab */
    .square.light {
      background: linear-gradient(135deg, #272e40 0%, #1c2230 100%);
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.08), inset 0 0 8px rgba(0,0,0,0.45);
    }
    /* Obsidian / Basalt slab */
    .square.dark {
      background: linear-gradient(135deg, #131722 0%, #0a0d14 100%);
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.02), inset 0 0 10px rgba(0,0,0,0.8);
    }`;

const newBoardCss = `    /* FANTASY TACTICAL CHESSBOARD TABLETOP */
    .chessboard-container {
      width: min(88vw, calc(100vh - 330px), 620px);
      height: min(88vw, calc(100vh - 330px), 620px);
      display: grid;
      grid-template-columns: repeat(8, 1fr);
      grid-template-rows: repeat(8, 1fr);
      gap: 3px;
      padding: 8px;
      border: 12px solid #141724;
      border-radius: 14px;
      position: relative;
      box-shadow: 
        0 30px 90px rgba(0,0,0,0.98),
        0 0 50px rgba(0,0,0,0.92),
        0 0 35px rgba(212, 175, 55, 0.35),
        inset 0 0 30px rgba(0,0,0,0.95);
      background: #090c13;
      outline: 2px solid rgba(212, 175, 55, 0.65);
      outline-offset: -5px;
    }
    .chessboard-container::before, .chessboard-container::after {
      content: '⚜';
      position: absolute;
      font-size: 1.15rem;
      color: rgba(212, 175, 55, 0.75);
      text-shadow: 0 0 8px rgba(212, 175, 55, 0.85);
      pointer-events: none;
      z-index: 5;
    }
    .chessboard-container::before {
      top: -11px;
      left: -9px;
    }
    .chessboard-container::after {
      bottom: -11px;
      right: -9px;
    }
    .square {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 3px;
      transition: background-color 0.2s ease, box-shadow 0.2s ease;
      cursor: pointer;
    }
    /* Square coordinates stamped by CSS ::after */
    .square::after {
      content: attr(data-coord);
      position: absolute;
      bottom: 2px;
      right: 3px;
      font-family: 'Cinzel', serif;
      font-size: 0.54rem;
      font-weight: 800;
      color: rgba(212, 175, 55, 0.35);
      pointer-events: none;
      user-select: none;
      letter-spacing: 0.5px;
      z-index: 1;
      transition: color 0.2s ease;
    }
    .square:hover::after {
      color: rgba(212, 175, 55, 0.85);
    }
    /* Weathered Moonstone / Granite slab */
    .square.light {
      background: linear-gradient(135deg, #2c3447 0%, #1e2433 100%);
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.12), inset 0 0 10px rgba(0,0,0,0.5);
      border: 1px solid rgba(255, 255, 255, 0.05);
    }
    /* Obsidian / Basalt slab */
    .square.dark {
      background: linear-gradient(135deg, #131722 0%, #080a10 100%);
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.03), inset 0 0 12px rgba(0,0,0,0.85);
      border: 1px solid rgba(0, 0, 0, 0.35);
    }`;

if (!norm.includes(oldBoardCssMarker)) {
  console.error("Could not find oldBoardCssMarker!");
  process.exit(1);
}
norm = norm.replace(oldBoardCssMarker, newBoardCss);
console.log("Updated .chessboard-container with fantasy stone frame & crests ✅");

// 2. OVERHAUL SOUND ENGINE & MUSIC FOR ROBUST UNIFIED WEBAUDIO
const soundBlockStart = `    /* ==========================================================================
       TACTICAL SOUND FX ENGINE (PHYSICS-SYNTHESIZED HIGH IMPACT SFX)
       ========================================================================== */`;

const soundBlockEnd = `    // Auto-avvio fluido al primo tocco / clic dell'utente
    if (typeof window !== 'undefined') {
      window.addEventListener('click', () => {
        SoundEngine.initCtx();
        if (CrownfallMusic.isEnabled() && !CrownfallMusic.isPlaying()) {
          CrownfallMusic.start();
        }
      }, { once: true });
    }`;

const oldSoundIdx = norm.indexOf(soundBlockStart);
const oldSoundEndIdx = norm.indexOf(soundBlockEnd);

if (oldSoundIdx === -1 || oldSoundEndIdx === -1) {
  console.error("Could not find sound engine block!");
  process.exit(1);
}

const newAudioSystemCode = `    /* ==========================================================================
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

    function unlockCrownfallAudio() {
      const ctx = getCrownfallAudioContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        ctx.resume().then(() => {
          if (typeof CrownfallMusic !== 'undefined' && CrownfallMusic.isEnabled() && !CrownfallMusic.isPlaying()) {
            CrownfallMusic.start();
          }
        }).catch(() => {});
      } else if (ctx.state === 'running') {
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
       PROCEDURAL DARK FANTASY AMBIENT MUSIC ENGINE (SYNTHESIZED LIVE IN WEB AUDIO)
       Clear, Majestic & Resonant Cathedral Pad, Lute Arpeggios & War Drums
       ========================================================================== */
    const CrownfallMusic = (function() {
      let masterGain = null;
      let isPlaying = false;
      let isEnabled = localStorage.getItem('crownfall_music_enabled') !== 'false';
      let mode = 'ambient'; // 'ambient' | 'battle'
      let chordIndex = 0;
      let chordTimer = null;
      let luteTimer = null;
      let drumTimer = null;
      let activeNodes = [];

      // Accordi Cattedrale in Re Minore Dorico (caldi ed eterei)
      const CHORDS = [
        [146.83, 174.61, 220.00, 293.66], // Re Minore (D3, F3, A3, D4)
        [116.54, 146.83, 174.61, 233.08], // Si Bemolle Maggiore (Bb2, D3, F3, Bb3)
        [98.00, 146.83, 196.00, 233.08],  // Sol Minore (G2, D3, G3, Bb3)
        [110.00, 164.81, 220.00, 261.63]  // La Sospeso (A2, E3, A3, C4)
      ];

      const LUTE_SCALE = [220.00, 261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 523.25, 587.33];

      function ensureMaster() {
        const c = getCrownfallAudioContext();
        if (!c) return null;
        if (!masterGain) {
          masterGain = c.createGain();
          masterGain.gain.setValueAtTime(0.40, c.currentTime);
          masterGain.connect(c.destination);
        }
        return masterGain;
      }

      function playDrone() {
        const c = getCrownfallAudioContext();
        if (!c || !isPlaying) return;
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
            filter.frequency.setValueAtTime(180, t);

            gain.gain.setValueAtTime(0.18 / (idx + 1), t);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(mg);

            osc.start(t);
            activeNodes.push(osc);
          });
        } catch(e) {}
      }

      function playPadChord() {
        const c = getCrownfallAudioContext();
        if (!c || !isPlaying) return;
        try {
          const mg = ensureMaster();
          if (!mg) return;
          const t = c.currentTime;
          const chord = CHORDS[chordIndex % CHORDS.length];
          chordIndex++;
          const duration = 7.0;

          chord.forEach((freq, i) => {
            const osc = c.createOscillator();
            const filter = c.createBiquadFilter();
            const gain = c.createGain();

            osc.type = i % 2 === 0 ? 'triangle' : 'sawtooth';
            osc.frequency.setValueAtTime(freq + (Math.random() * 0.4 - 0.2), t);

            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(freq * 1.5, t);
            filter.Q.setValueAtTime(2.2, t);

            // Attacco sonoro ben calibrato ed avvolgente
            gain.gain.setValueAtTime(0.001, t);
            gain.gain.linearRampToValueAtTime(0.18, t + 2.0);
            gain.gain.setValueAtTime(0.18, t + duration - 2.0);
            gain.gain.exponentialRampToValueAtTime(0.001, t + duration);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(mg);

            osc.start(t);
            osc.stop(t + duration);
          });
        } catch(e) {}
      }

      function playLutePluck() {
        const c = getCrownfallAudioContext();
        if (!c || !isPlaying) return;
        try {
          const mg = ensureMaster();
          if (!mg) return;
          const t = c.currentTime;
          const freq = LUTE_SCALE[Math.floor(Math.random() * LUTE_SCALE.length)];
          const osc = c.createOscillator();
          const filter = c.createBiquadFilter();
          const gain = c.createGain();

          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t);

          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(freq * 3.2, t);

          gain.gain.setValueAtTime(0.22, t);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(mg);

          osc.start(t);
          osc.stop(t + 1.7);
        } catch(e) {}
      }

      function playWarDrum() {
        const c = getCrownfallAudioContext();
        if (!c || !isPlaying || mode !== 'battle') return;
        try {
          const mg = ensureMaster();
          if (!mg) return;
          const t = c.currentTime;
          const osc = c.createOscillator();
          const gain = c.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(95, t);
          osc.frequency.exponentialRampToValueAtTime(32, t + 0.38);

          gain.gain.setValueAtTime(0.32, t);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);

          osc.connect(gain);
          gain.connect(mg);

          osc.start(t);
          osc.stop(t + 0.45);
        } catch(e) {}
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
          unlockCrownfallAudio();
          const c = getCrownfallAudioContext();
          if (!c) return;
          isPlaying = true;

          playDrone();
          playPadChord();
          chordTimer = setInterval(playPadChord, 6800);

          function scheduleNextLute() {
            if (!isPlaying) return;
            playLutePluck();
            luteTimer = setTimeout(scheduleNextLute, 2200 + Math.random() * 2500);
          }
          scheduleNextLute();

          drumTimer = setInterval(playWarDrum, 2400);
          this.updateUi();
        },
        stop() {
          if (!isPlaying) return;
          isPlaying = false;
          clearInterval(chordTimer);
          clearTimeout(luteTimer);
          clearInterval(drumTimer);
          activeNodes.forEach(node => {
            try { node.stop(); node.disconnect(); } catch(e) {}
          });
          activeNodes = [];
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
          mode = newMode;
          const c = getCrownfallAudioContext();
          if (masterGain && c) {
            masterGain.gain.setValueAtTime(mode === 'battle' ? 0.45 : 0.38, c.currentTime);
          }
        },
        updateUi() {
          const btn = document.getElementById('btn-music-toggle');
          if (btn) {
            const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
            btn.textContent = isEnabled ? '🎵 Musica' : (isEn ? '🔇 Mute Music' : '🔇 No Musica');
            btn.style.color = isEnabled ? 'var(--gold-primary)' : 'var(--text-muted)';
            btn.style.borderColor = isEnabled ? 'var(--border-gold)' : 'var(--border-frame)';
          }
        }
      };
    })();

    function playSfx(name) {
      SoundEngine.play(name);
    }

    function toggleAudioMute() {
      SoundEngine.toggleMute();
    }

    function toggleMusic() {
      CrownfallMusic.toggle();
    }`;

norm = norm.substring(0, oldSoundIdx) + newAudioSystemCode + norm.substring(oldSoundEndIdx + soundBlockEnd.length);
console.log("Unified AudioContext and enhanced SoundEngine & CrownfallMusic ✅");

// 3. Ensure startBattle and startBattleP2P call unlockCrownfallAudio & CrownfallMusic.start()
const startBattleMarker = `    function startBattle(mode) {`;
const startBattleReplacement = `    function startBattle(mode) {
      unlockCrownfallAudio();
      if (typeof CrownfallMusic !== 'undefined' && CrownfallMusic.isEnabled()) {
        CrownfallMusic.start();
        CrownfallMusic.setMode('battle');
      }`;

if (!norm.includes(startBattleMarker)) {
  console.error("Could not find startBattleMarker!");
  process.exit(1);
}
norm = norm.replace(startBattleMarker, startBattleReplacement);
console.log("Hooked battle start with audio unlock in startBattle ✅");

const startBattleP2PMarker = `    function startBattleP2P(hostData, guestData, role) {`;
const startBattleP2PReplacement = `    function startBattleP2P(hostData, guestData, role) {
      unlockCrownfallAudio();
      if (typeof CrownfallMusic !== 'undefined' && CrownfallMusic.isEnabled()) {
        CrownfallMusic.start();
        CrownfallMusic.setMode('battle');
      }`;

if (!norm.includes(startBattleP2PMarker)) {
  console.error("Could not find startBattleP2PMarker!");
  process.exit(1);
}
norm = norm.replace(startBattleP2PMarker, startBattleP2PReplacement);
console.log("Hooked battle start with audio unlock in startBattleP2P ✅");

// Write identical files
const finalContent = isCRLF ? norm.replace(/\n/g, '\r\n') : norm;
fs.writeFileSync('index.html', finalContent, 'utf8');
fs.writeFileSync('crownfall.html', finalContent, 'utf8');
console.log("Saved index.html and crownfall.html identically! ✅");
