const fs = require('fs');
const path = require('path');

const indexFile = path.join(__dirname, '..', 'index.html');
const crownfallFile = path.join(__dirname, '..', 'crownfall.html');

let content = fs.readFileSync(indexFile, 'utf8');
content = content.replace(/\r\n/g, '\n');

// =========================================================================
// 1. ADD MUSIC & SFX BUTTONS TO GLOBAL NAV
// =========================================================================
const oldNavButtons = `      <button class="btn-nav" id="btn-nav-feedback" onclick="openFeedbackModal()" title="Invia Feedback / Submit Alpha Feedback" style="border-color: #2ecc71; color: #2ecc71; font-weight: 700;">💬 Feedback</button>
      <button class="btn-nav" id="btn-nav-lang" onclick="toggleLanguage()" title="Cambia Lingua / Switch Language" style="font-weight: 800; border-color: var(--border-gold); color: var(--gold-primary);">🇬🇧 EN</button>`;

const newNavButtons = `      <button class="btn-nav" id="btn-audio-toggle" onclick="toggleAudioMute()" title="Effetti Sonori (SFX) / Sound Effects" style="font-weight: 700; border-color: #4a69bd; color: #70a1ff;">🔊 SFX</button>
      <button class="btn-nav" id="btn-music-toggle" onclick="toggleMusic()" title="Musica Dark Fantasy Ambientale / Ambient Music" style="font-weight: 700; border-color: var(--border-gold); color: var(--gold-primary);">🎵 Musica</button>
      <button class="btn-nav" id="btn-nav-feedback" onclick="openFeedbackModal()" title="Invia Feedback / Submit Alpha Feedback" style="border-color: #2ecc71; color: #2ecc71; font-weight: 700;">💬 Feedback</button>
      <button class="btn-nav" id="btn-nav-lang" onclick="toggleLanguage()" title="Cambia Lingua / Switch Language" style="font-weight: 800; border-color: var(--border-gold); color: var(--gold-primary);">🇬🇧 EN</button>`;

if (!content.includes(oldNavButtons)) {
  console.error("Could not find oldNavButtons!");
  process.exit(1);
}
content = content.replace(oldNavButtons, newNavButtons);

// =========================================================================
// 2. ENHANCE SOUNDENGINE AND ADD CROWNFALLMUSIC ENGINE
// =========================================================================
const oldSoundEngineBlock = `    const SoundEngine = (function() {
      let ctx = null;
      let isMuted = localStorage.getItem('crownfall_sound_muted') === 'true';

      function initCtx() {
        if (!ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) ctx = new AudioCtx();
        }
        if (ctx && ctx.state === 'suspended') {
          ctx.resume();
        }
        return ctx;
      }

      // Resume context on user click/interaction
      if (typeof window !== 'undefined') {
        window.addEventListener('click', () => { initCtx(); }, { once: true });
        window.addEventListener('keydown', () => { initCtx(); }, { once: true });
      }

      function playTone(freq, duration, type = 'sine', gainVal = 0.15) {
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
        toggleMute() {
          isMuted = !isMuted;
          localStorage.setItem('crownfall_sound_muted', isMuted);
          const btn = document.getElementById('btn-audio-toggle');
          if (btn) {
            btn.textContent = isMuted ? '🔇 Muto' : '🔊 Audio';
            btn.style.color = isMuted ? 'var(--text-muted)' : 'var(--gold-primary)';
          }
          if (!isMuted) playTone(440, 0.08, 'triangle', 0.15);
          return !isMuted;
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

            if (soundName === 'card' || soundName === 'deploy') {
              const osc = c.createOscillator();
              const gain = c.createGain();
              osc.type = 'triangle';
              osc.frequency.setValueAtTime(340, t);
              osc.frequency.exponentialRampToValueAtTime(80, t + 0.12);
              gain.gain.setValueAtTime(0.24, t);
              gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
              osc.connect(gain);
              gain.connect(c.destination);
              osc.start(t);
              osc.stop(t + 0.15);
            } else if (soundName === 'attack') {
              const osc = c.createOscillator();
              const gain = c.createGain();
              osc.type = 'sawtooth';
              osc.frequency.setValueAtTime(560, t);
              osc.frequency.exponentialRampToValueAtTime(120, t + 0.15);
              gain.gain.setValueAtTime(0.2, t);
              gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
              osc.connect(gain);
              gain.connect(c.destination);
              osc.start(t);
              osc.stop(t + 0.16);
            } else if (soundName === 'damage') {
              const osc1 = c.createOscillator();
              const osc2 = c.createOscillator();
              const gain = c.createGain();
              osc1.type = 'sawtooth';
              osc2.type = 'sine';
              osc1.frequency.setValueAtTime(180, t);
              osc1.frequency.exponentialRampToValueAtTime(45, t + 0.22);
              osc2.frequency.setValueAtTime(95, t);
              osc2.frequency.exponentialRampToValueAtTime(30, t + 0.22);
              gain.gain.setValueAtTime(0.28, t);
              gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
              osc1.connect(gain);
              osc2.connect(gain);
              gain.connect(c.destination);
              osc1.start(t);
              osc2.start(t);
              osc1.stop(t + 0.23);
              osc2.stop(t + 0.23);
            } else if (soundName === 'shield') {
              [580, 870, 1160].forEach((f, idx) => {
                const osc = c.createOscillator();
                const gain = c.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(f, t);
                gain.gain.setValueAtTime(0.18 / (idx + 1), t);
                gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
                osc.connect(gain);
                gain.connect(c.destination);
                osc.start(t);
                osc.stop(t + 0.36);
              });
            } else if (soundName === 'spell') {
              [440, 554, 659, 880].forEach((f, idx) => {
                const osc = c.createOscillator();
                const gain = c.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(f, t + idx * 0.04);
                gain.gain.setValueAtTime(0.12, t + idx * 0.04);
                gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45 + idx * 0.04);
                osc.connect(gain);
                gain.connect(c.destination);
                osc.start(t + idx * 0.04);
                osc.stop(t + 0.5 + idx * 0.04);
              });
            } else if (soundName === 'altar') {
              const osc = c.createOscillator();
              const gain = c.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(140, t);
              osc.frequency.exponentialRampToValueAtTime(40, t + 0.35);
              gain.gain.setValueAtTime(0.35, t);
              gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
              osc.connect(gain);
              gain.connect(c.destination);
              osc.start(t);
              osc.stop(t + 0.36);
            } else if (soundName === 'rite') {
              const osc = c.createOscillator();
              const gain = c.createGain();
              osc.type = 'sawtooth';
              osc.frequency.setValueAtTime(110, t);
              osc.frequency.exponentialRampToValueAtTime(440, t + 0.28);
              gain.gain.setValueAtTime(0.25, t);
              gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
              osc.connect(gain);
              gain.connect(c.destination);
              osc.start(t);
              osc.stop(t + 0.36);
            } else if (soundName === 'turn') {
              [220, 277, 330].forEach((f) => {
                const osc = c.createOscillator();
                const gain = c.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(f, t);
                gain.gain.setValueAtTime(0.15, t);
                gain.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
                osc.connect(gain);
                gain.connect(c.destination);
                osc.start(t);
                osc.stop(t + 0.4);
              });
            } else if (soundName === 'victory') {
              const notes = [261.63, 329.63, 392.00, 523.25, 659.25];
              notes.forEach((f, i) => {
                const osc = c.createOscillator();
                const gain = c.createGain();
                osc.type = 'triangle';
                const startT = t + i * 0.1;
                osc.frequency.setValueAtTime(f, startT);
                gain.gain.setValueAtTime(0.18, startT);
                gain.gain.exponentialRampToValueAtTime(0.0001, startT + 0.6);
                osc.connect(gain);
                gain.connect(c.destination);
                osc.start(startT);
                osc.stop(startT + 0.65);
              });
            } else if (soundName === 'defeat') {
              [130.81, 155.56, 185.00].forEach(f => {
                const osc = c.createOscillator();
                const gain = c.createGain();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(f, t);
                gain.gain.setValueAtTime(0.2, t);
                gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
                osc.connect(gain);
                gain.connect(c.destination);
                osc.start(t);
                osc.stop(t + 1.25);
              });
            } else if (soundName === 'click') {
              playTone(600, 0.04, 'sine', 0.08);
            }
          } catch(e) {}
        }
      };
    })();

    function playSfx(name) {
      SoundEngine.play(name);
    }

    function toggleAudioMute() {
      SoundEngine.toggleMute();
    }`;

const newSoundAndMusicEngineBlock = `    /* ==========================================================================
       TACTICAL SOUND FX ENGINE (PHYSICS-SYNTHESIZED HIGH IMPACT SFX)
       ========================================================================== */
    const SoundEngine = (function() {
      let ctx = null;
      let isMuted = localStorage.getItem('crownfall_sound_muted') === 'true';

      function initCtx() {
        if (!ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) ctx = new AudioCtx();
        }
        if (ctx && ctx.state === 'suspended') {
          ctx.resume();
        }
        return ctx;
      }

      if (typeof window !== 'undefined') {
        window.addEventListener('click', () => { initCtx(); }, { once: true });
        window.addEventListener('keydown', () => { initCtx(); }, { once: true });
      }

      function playTone(freq, duration, type = 'sine', gainVal = 0.15) {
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
          if (!isMuted) this.play('click');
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
              // Delicato fruscio carta (rumore bianco filtrato passa-alto molto lieve)
              const bufferSize = c.sampleRate * 0.035;
              const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
              const data = buffer.getChannelData(0);
              for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
              const noise = c.createBufferSource();
              noise.buffer = buffer;
              const filter = c.createBiquadFilter();
              filter.type = 'highpass';
              filter.frequency.setValueAtTime(1400, t);
              const gain = c.createGain();
              gain.gain.setValueAtTime(0.035, t);
              gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);
              noise.connect(filter);
              filter.connect(gain);
              gain.connect(c.destination);
              noise.start(t);
            } else if (soundName === 'card_select') {
              // Scatto tattile carta sollevata
              const osc = c.createOscillator();
              const gain = c.createGain();
              osc.type = 'triangle';
              osc.frequency.setValueAtTime(420, t);
              osc.frequency.exponentialRampToValueAtTime(540, t + 0.05);
              gain.gain.setValueAtTime(0.14, t);
              gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
              osc.connect(gain);
              gain.connect(c.destination);
              osc.start(t);
              osc.stop(t + 0.07);
            } else if (soundName === 'stone_move') {
              // Scorrimento e assestamento del pezzo sulla pietra
              const osc = c.createOscillator();
              const gain = c.createGain();
              osc.type = 'triangle';
              osc.frequency.setValueAtTime(110, t);
              osc.frequency.exponentialRampToValueAtTime(52, t + 0.16);
              gain.gain.setValueAtTime(0.22, t);
              gain.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
              osc.connect(gain);
              gain.connect(c.destination);
              osc.start(t);
              osc.stop(t + 0.18);
            } else if (soundName === 'card' || soundName === 'deploy') {
              // Schieramento / piazzamento con rimbombo e anello magico
              const osc1 = c.createOscillator();
              const osc2 = c.createOscillator();
              const gain = c.createGain();
              osc1.type = 'sine';
              osc1.frequency.setValueAtTime(120, t);
              osc1.frequency.exponentialRampToValueAtTime(36, t + 0.22);
              osc2.type = 'triangle';
              osc2.frequency.setValueAtTime(330, t);
              osc2.frequency.exponentialRampToValueAtTime(165, t + 0.18);
              gain.gain.setValueAtTime(0.26, t);
              gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
              osc1.connect(gain);
              osc2.connect(gain);
              gain.connect(c.destination);
              osc1.start(t);
              osc2.start(t);
              osc1.stop(t + 0.25);
              osc2.stop(t + 0.25);
            } else if (soundName === 'attack' || soundName === 'clash') {
              // Scontro all'arma bianca (fendente metallico e impatto)
              const osc1 = c.createOscillator();
              const osc2 = c.createOscillator();
              const gain = c.createGain();
              osc1.type = 'sawtooth';
              osc1.frequency.setValueAtTime(880, t);
              osc1.frequency.exponentialRampToValueAtTime(140, t + 0.15);
              osc2.type = 'sawtooth';
              osc2.frequency.setValueAtTime(1250, t);
              osc2.frequency.exponentialRampToValueAtTime(220, t + 0.14);
              gain.gain.setValueAtTime(0.25, t);
              gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
              osc1.connect(gain);
              osc2.connect(gain);
              gain.connect(c.destination);
              osc1.start(t);
              osc2.start(t);
              osc1.stop(t + 0.17);
              osc2.stop(t + 0.17);
            } else if (soundName === 'damage') {
              // Colpo pesante subito (crunch)
              const osc = c.createOscillator();
              const gain = c.createGain();
              osc.type = 'sawtooth';
              osc.frequency.setValueAtTime(160, t);
              osc.frequency.exponentialRampToValueAtTime(35, t + 0.2);
              gain.gain.setValueAtTime(0.28, t);
              gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
              osc.connect(gain);
              gain.connect(c.destination);
              osc.start(t);
              osc.stop(t + 0.23);
            } else if (soundName === 'shield') {
              // Rintocco cristallino barriera / scudo
              [587.33, 880.00, 1174.66].forEach((f, idx) => {
                const osc = c.createOscillator();
                const gain = c.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(f, t);
                gain.gain.setValueAtTime(0.18 / (idx + 1), t);
                gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
                osc.connect(gain);
                gain.connect(c.destination);
                osc.start(t);
                osc.stop(t + 0.42);
              });
            } else if (soundName === 'spell') {
              // Vortice arcano scintillante
              [440, 554.37, 659.25, 880, 1108.73].forEach((f, idx) => {
                const osc = c.createOscillator();
                const gain = c.createGain();
                osc.type = 'sine';
                const noteT = t + idx * 0.045;
                osc.frequency.setValueAtTime(f, noteT);
                gain.gain.setValueAtTime(0.14, noteT);
                gain.gain.exponentialRampToValueAtTime(0.0001, noteT + 0.48);
                osc.connect(gain);
                gain.connect(c.destination);
                osc.start(noteT);
                osc.stop(noteT + 0.5);
              });
            } else if (soundName === 'altar') {
              // Monolite ancestrale che canalizza mana
              const osc = c.createOscillator();
              const gain = c.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(150, t);
              osc.frequency.exponentialRampToValueAtTime(38, t + 0.38);
              gain.gain.setValueAtTime(0.35, t);
              gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
              osc.connect(gain);
              gain.connect(c.destination);
              osc.start(t);
              osc.stop(t + 0.42);
            } else if (soundName === 'rite') {
              // Ruggito del Rito d'Armi (corno di guerra e impulso del sangue)
              const osc1 = c.createOscillator();
              const osc2 = c.createOscillator();
              const gain = c.createGain();
              osc1.type = 'sawtooth';
              osc1.frequency.setValueAtTime(95, t);
              osc1.frequency.exponentialRampToValueAtTime(260, t + 0.32);
              osc2.type = 'sine';
              osc2.frequency.setValueAtTime(65, t);
              osc2.frequency.exponentialRampToValueAtTime(130, t + 0.35);
              gain.gain.setValueAtTime(0.3, t);
              gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
              osc1.connect(gain);
              osc2.connect(gain);
              gain.connect(c.destination);
              osc1.start(t);
              osc2.start(t);
              osc1.stop(t + 0.42);
              osc2.stop(t + 0.42);
            } else if (soundName === 'turn') {
              // Scatto meccanico dell'astrolabio e campana di bronzo
              [220, 293.66, 440].forEach((f, idx) => {
                const osc = c.createOscillator();
                const gain = c.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(f, t);
                gain.gain.setValueAtTime(0.16 / (idx + 1), t);
                gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
                osc.connect(gain);
                gain.connect(c.destination);
                osc.start(t);
                osc.stop(t + 0.42);
              });
            } else if (soundName === 'pack_open') {
              // Apertura scrigno celestiale
              const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99];
              notes.forEach((f, i) => {
                const osc = c.createOscillator();
                const gain = c.createGain();
                osc.type = 'triangle';
                const startT = t + i * 0.06;
                osc.frequency.setValueAtTime(f, startT);
                gain.gain.setValueAtTime(0.16, startT);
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
                gain.gain.setValueAtTime(0.2, startT);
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
                gain.gain.setValueAtTime(0.18, startT);
                gain.gain.exponentialRampToValueAtTime(0.0001, startT + 1.2);
                osc.connect(gain);
                gain.connect(c.destination);
                osc.start(startT);
                osc.stop(startT + 1.25);
              });
            } else if (soundName === 'click') {
              playTone(650, 0.035, 'triangle', 0.08);
            }
          } catch(e) {}
        }
      };
    })();

    /* ==========================================================================
       PROCEDURAL DARK FANTASY AMBIENT MUSIC ENGINE (SYNTHESIZED LIVE IN WEB AUDIO)
       Zero Network Overhead • D Dorian Cathedral Choir & Lute Arpeggios • Battle War Drums
       ========================================================================== */
    const CrownfallMusic = (function() {
      let ctx = null;
      let masterGain = null;
      let isPlaying = false;
      let isEnabled = localStorage.getItem('crownfall_music_enabled') !== 'false';
      let mode = 'ambient'; // 'ambient' | 'battle'
      let chordIndex = 0;
      let chordTimer = null;
      let luteTimer = null;
      let drumTimer = null;
      let activeNodes = [];

      // Sequenza progressioni accordi Cattedrale Gotica (in Re Minore / Dorico)
      const CHORDS = [
        [146.83, 174.61, 220.00, 293.66], // Re Minore (D3, F3, A3, D4)
        [116.54, 146.83, 174.61, 233.08], // Si Bemolle Maggiore (Bb2, D3, F3, Bb3)
        [98.00, 146.83, 196.00, 233.08],  // Sol Minore (G2, D3, G3, Bb3)
        [110.00, 164.81, 220.00, 261.63]  // La Sospeso / La Minore (A2, E3, A3, C4)
      ];

      // Scala Dorica Medievale per pizzichi di liuto / arpa acustica
      const LUTE_SCALE = [220.00, 261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 523.25, 587.33];

      function initCtx() {
        if (!ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) {
            ctx = new AudioCtx();
            masterGain = ctx.createGain();
            masterGain.gain.setValueAtTime(0.14, ctx.currentTime);
            masterGain.connect(ctx.destination);
          }
        }
        if (ctx && ctx.state === 'suspended') {
          ctx.resume();
        }
        return ctx;
      }

      function playDrone() {
        if (!ctx || !isPlaying) return;
        try {
          const t = ctx.currentTime;
          // Pedale di basso profondo (73.42 Hz = D2 e 110 Hz = A2)
          [73.42, 110.00].forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const filter = ctx.createBiquadFilter();
            const gain = ctx.createGain();

            osc.type = idx === 0 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(freq, t);

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(160, t);

            gain.gain.setValueAtTime(0.06 / (idx + 1), t);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(masterGain);

            osc.start(t);
            activeNodes.push(osc);
          });
        } catch(e) {}
      }

      function playPadChord() {
        if (!ctx || !isPlaying) return;
        try {
          const t = ctx.currentTime;
          const chord = CHORDS[chordIndex % CHORDS.length];
          chordIndex++;
          const duration = 7.5;

          chord.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const filter = ctx.createBiquadFilter();
            const gain = ctx.createGain();

            osc.type = i % 2 === 0 ? 'triangle' : 'sawtooth';
            osc.frequency.setValueAtTime(freq + (Math.random() * 0.4 - 0.2), t);

            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(freq * 1.5, t);
            filter.Q.setValueAtTime(2.2, t);

            // Attacco etereo lento (2.5s) e rilascio morbido
            gain.gain.setValueAtTime(0.0001, t);
            gain.gain.linearRampToValueAtTime(0.035, t + 2.5);
            gain.gain.setValueAtTime(0.035, t + duration - 2.5);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(masterGain);

            osc.start(t);
            osc.stop(t + duration);
          });
        } catch(e) {}
      }

      function playLutePluck() {
        if (!ctx || !isPlaying) return;
        try {
          const t = ctx.currentTime;
          const freq = LUTE_SCALE[Math.floor(Math.random() * LUTE_SCALE.length)];
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();

          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t);

          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(freq * 2.8, t);

          gain.gain.setValueAtTime(0.065, t);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(masterGain);

          osc.start(t);
          osc.stop(t + 1.7);
        } catch(e) {}
      }

      function playWarDrum() {
        if (!ctx || !isPlaying || mode !== 'battle') return;
        try {
          const t = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(85, t);
          osc.frequency.exponentialRampToValueAtTime(28, t + 0.38);

          gain.gain.setValueAtTime(0.12, t);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);

          osc.connect(gain);
          gain.connect(masterGain);

          osc.start(t);
          osc.stop(t + 0.45);
        } catch(e) {}
      }

      return {
        initCtx,
        isEnabled() {
          return isEnabled;
        },
        isPlaying() {
          return isPlaying;
        },
        start() {
          if (isPlaying) return;
          initCtx();
          if (!ctx) return;
          isPlaying = true;

          playDrone();
          playPadChord();
          chordTimer = setInterval(playPadChord, 7000);

          // Pluck del liuto a intervalli casuali
          function scheduleNextLute() {
            if (!isPlaying) return;
            playLutePluck();
            luteTimer = setTimeout(scheduleNextLute, 2400 + Math.random() * 2600);
          }
          scheduleNextLute();

          // Battito tamburo di guerra in modalità battaglia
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
          if (isEnabled) {
            this.start();
          } else {
            this.stop();
          }
          this.updateUi();
          return isEnabled;
        },
        setMode(newMode) {
          mode = newMode;
          if (masterGain && ctx) {
            // Volume leggermente più concentrato e intenso in battaglia
            masterGain.gain.setValueAtTime(mode === 'battle' ? 0.16 : 0.13, ctx.currentTime);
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
    }

    // Auto-avvio fluido al primo tocco / clic dell'utente
    if (typeof window !== 'undefined') {
      window.addEventListener('click', () => {
        SoundEngine.initCtx();
        if (CrownfallMusic.isEnabled() && !CrownfallMusic.isPlaying()) {
          CrownfallMusic.start();
        }
      }, { once: true });
    }`;

if (!content.includes(oldSoundEngineBlock)) {
  console.error("Could not find oldSoundEngineBlock!");
  process.exit(1);
}
content = content.replace(oldSoundEngineBlock, newSoundAndMusicEngineBlock);

// =========================================================================
// 3. WIRE SFX INTO GAMEPLAY EVENTS
// =========================================================================

// Move piece SFX:
content = content.replace(
  "glidePiece(fromIdx, toIdx, () => {",
  "playSfx('stone_move');\n      glidePiece(fromIdx, toIdx, () => {"
);

// Attack piece SFX:
content = content.replace(
  "executeAttackAction(from, to, player = getMyRole(), isOriginator = true) {\n      const att = battleState.grid[from];\n      const def = battleState.grid[to];\n      if (!att || !def) return;",
  "executeAttackAction(from, to, player = getMyRole(), isOriginator = true) {\n      const att = battleState.grid[from];\n      const def = battleState.grid[to];\n      if (!att || !def) return;\n      playSfx('clash');"
);

// Damage piece SFX in executeAttackAction:
content = content.replace(
  "def.hp -= damage;\n\n      if (att.cardId === 'colossus' || att.name === 'Colosso di Basalto')",
  "def.hp -= damage;\n      if (damage > 0) playSfx('damage');\n\n      if (att.cardId === 'colossus' || att.name === 'Colosso di Basalto')"
);

// Deploy piece SFX:
content = content.replace(
  "executeDeployAction(idx, cardId, player = getMyRole(), isOriginator = true) {\n      const card = CARDS_DB[cardId];",
  "executeDeployAction(idx, cardId, player = getMyRole(), isOriginator = true) {\n      const card = CARDS_DB[cardId];\n      if (card) playSfx(card.type === 'altar' ? 'altar' : 'deploy');"
);

// Spell cast SFX:
content = content.replace(
  "executeSpellAction(targetIdx, cardId, player = getMyRole(), isOriginator = true) {\n      const card = CARDS_DB[cardId];",
  "executeSpellAction(targetIdx, cardId, player = getMyRole(), isOriginator = true) {\n      const card = CARDS_DB[cardId];\n      playSfx('spell');"
);

// Blood rite SFX in useWeaponRiteP1:
content = content.replace(
  "function useWeaponRiteP1() {\n      if (!battleState) return;",
  "function useWeaponRiteP1() {\n      if (!battleState) return;\n      playSfx('rite');"
);

// Turn phase advance SFX in advanceTurnPhase:
content = content.replace(
  "function advanceTurnPhase() {\n      if (!battleState) return;",
  "function advanceTurnPhase() {\n      if (!battleState) return;\n      playSfx('turn');"
);

// Commander placement SFX:
content = content.replace(
  "battleState.p1Placed = true;\n          addLog(`P1 piazza Comandante su cella ${idx}`, 'p1');",
  "battleState.p1Placed = true;\n          playSfx('deploy');\n          addLog(`P1 piazza Comandante su cella ${idx}`, 'p1');"
);

content = content.replace(
  "battleState.p2Placed = true;\n          addLog(`P2 piazza Comandante su cella ${idx}`, 'p2');",
  "battleState.p2Placed = true;\n          playSfx('deploy');\n          addLog(`P2 piazza Comandante su cella ${idx}`, 'p2');"
);

// Hand card hover and select SFX in renderHand():
content = content.replace(
  "cardEl.onmouseenter = (e) => showHoverCard(c, e);",
  "cardEl.onmouseenter = (e) => { playSfx('card_hover'); showHoverCard(c, e); };"
);

content = content.replace(
  "battleState.selectedHandIndex = (battleState.selectedHandIndex === i) ? null : i;\n          renderHand();",
  "battleState.selectedHandIndex = (battleState.selectedHandIndex === i) ? null : i;\n          playSfx('card_select');\n          renderHand();"
);

// Pack open SFX in openSinglePack:
content = content.replace(
  "function openSinglePack(cardsPool, boxName) {\n      userState.gold = Math.max(0, userState.gold - 100);",
  "function openSinglePack(cardsPool, boxName) {\n      playSfx('pack_open');\n      userState.gold = Math.max(0, userState.gold - 100);"
);

// Mode sync in showPaneDirect:
content = content.replace(
  "if (id === 'battle-lobby') initLobby();\n      if (id === 'home') updateHomeStatsUI();",
  "if (id === 'battle-lobby') initLobby();\n      if (id === 'home') updateHomeStatsUI();\n      if (typeof CrownfallMusic !== 'undefined') CrownfallMusic.setMode(id === 'battle' ? 'battle' : 'ambient');"
);

// Convert back to CRLF
content = content.replace(/\n/g, '\r\n');

// Write to index.html and crownfall.html
fs.writeFileSync(indexFile, content, 'utf8');
fs.writeFileSync(crownfallFile, content, 'utf8');

console.log("Successfully integrated MusicEngine and tactical SFX into Crownfall!");
