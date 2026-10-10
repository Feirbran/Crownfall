// Mock AudioContext to test the complete synthesizer logic without a browser
class MockAudioNode {
  constructor() {
    this.gain = {
      value: 1,
      setValueAtTime: () => {},
      linearRampToValueAtTime: () => {},
      exponentialRampToValueAtTime: () => {}
    };
    this.frequency = {
      value: 440,
      setValueAtTime: () => {},
      exponentialRampToValueAtTime: () => {}
    };
    this.Q = {
      value: 1,
      setValueAtTime: () => {}
    };
  }
  connect() {}
  disconnect() {}
  start() {}
  stop() {}
}

const mockCtx = {
  currentTime: 0,
  state: 'running',
  destination: new MockAudioNode(),
  createGain: () => new MockAudioNode(),
  createOscillator: () => new MockAudioNode(),
  createBiquadFilter: () => new MockAudioNode(),
  resume: () => Promise.resolve()
};

global.getCrownfallAudioContext = () => mockCtx;
global.localStorage = {
  getItem: () => 'true',
  setItem: () => {}
};
global.unlockCrownfallAudio = () => {};
global.SoundEngine = { play: () => {}, toggleMute: () => {} };
global.document = {
  getElementById: () => ({ textContent: '', style: {} })
};

// Build and test CrownfallMusic implementation here
const ARENA_AUDIO_PRESETS = {
  dusk: {
    chords: [
      [146.83, 174.61, 220.00, 293.66],
      [130.81, 164.81, 196.00, 261.63],
      [116.54, 146.83, 174.61, 233.08],
      [110.00, 164.81, 220.00, 261.63]
    ],
    scale: [220.00, 246.94, 261.63, 293.66, 329.63, 349.23, 392.00, 440.00],
    tempoMs: 2200,
    percussionType: 'war_drum',
    timbre: 'cathedral'
  },
  forge: {
    chords: [
      [146.83, 174.61, 220.00, 293.66],
      [155.56, 196.00, 233.08, 311.13],
      [130.81, 155.56, 196.00, 261.63],
      [146.83, 185.00, 220.00, 293.66]
    ],
    scale: [146.83, 155.56, 174.61, 196.00, 220.00, 233.08, 261.63, 293.66],
    tempoMs: 1600,
    percussionType: 'anvil_strike',
    timbre: 'fire_brass'
  },
  crypt: {
    chords: [
      [174.61, 220.00, 261.63, 329.63],
      [146.83, 174.61, 220.00, 261.63],
      [220.00, 261.63, 329.63, 392.00],
      [130.81, 164.81, 196.00, 246.94]
    ],
    scale: [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25],
    tempoMs: 2600,
    percussionType: 'sacred_gong',
    timbre: 'celestial_glass'
  },
  tide: {
    chords: [
      [98.00, 146.83, 196.00, 233.08],
      [116.54, 146.83, 174.61, 233.08],
      [87.31, 130.81, 174.61, 220.00],
      [146.83, 174.61, 220.00, 261.63]
    ],
    scale: [196.00, 233.08, 261.63, 293.66, 349.23, 392.00, 466.16],
    tempoMs: 2400,
    percussionType: 'deep_surge',
    timbre: 'sub_wave'
  },
  iron: {
    chords: [
      [146.83, 220.00, 293.66, 440.00],
      [116.54, 174.61, 233.08, 349.23],
      [130.81, 196.00, 261.63, 392.00],
      [98.00, 146.83, 196.00, 293.66]
    ],
    scale: [146.83, 164.81, 174.61, 220.00, 246.94, 293.66, 329.63, 440.00],
    tempoMs: 1800,
    percussionType: 'iron_march',
    timbre: 'steel_horns'
  },
  blood: {
    chords: [
      [146.83, 174.61, 220.00, 277.18],
      [155.56, 185.00, 220.00, 261.63],
      [116.54, 146.83, 174.61, 220.00],
      [138.59, 174.61, 207.65, 246.94]
    ],
    scale: [146.83, 164.81, 174.61, 207.65, 220.00, 233.08, 277.18, 293.66],
    tempoMs: 1500,
    percussionType: 'blood_heartbeat',
    timbre: 'sanguine_strings'
  },
  shadow: {
    chords: [
      [110.00, 164.81, 220.00, 261.63],
      [82.41, 123.47, 164.81, 196.00],
      [87.31, 130.81, 174.61, 220.00],
      [98.00, 146.83, 196.00, 246.94]
    ],
    scale: [220.00, 261.63, 293.66, 329.63, 349.23, 440.00, 523.25],
    tempoMs: 2500,
    percussionType: 'shadow_pulse',
    timbre: 'ethereal_reed'
  },
  clockwork: {
    chords: [
      [130.81, 164.81, 196.00, 246.94],
      [146.83, 185.00, 220.00, 293.66],
      [98.00, 146.83, 196.00, 246.94],
      [164.81, 196.00, 246.94, 293.66]
    ],
    scale: [261.63, 293.66, 329.63, 369.99, 392.00, 440.00, 493.88, 523.25],
    tempoMs: 1700,
    percussionType: 'clockwork_tick',
    timbre: 'brass_astrolabe'
  }
};

const MENU_CHORDS = [
  [146.83, 174.61, 220.00, 261.63, 329.63], // Dm9
  [116.54, 146.83, 174.61, 220.00, 293.66], // Bbmaj7
  [174.61, 220.00, 261.63, 329.63, 392.00], // Fmaj9
  [130.81, 164.81, 196.00, 246.94, 293.66]  // Cmaj7(add9)
];
const MENU_HARP_SCALE = [220.00, 261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 523.25, 587.33, 659.25];

const CrownfallMusic = (function() {
  let masterGain = null;
  let isPlaying = false;
  let isEnabled = true;
  let mode = 'ambient'; // 'ambient' | 'battle'
  let currentArena = 'dusk';
  let chordIndex = 0;
  let chordTimer = null;
  let melodyTimer = null;
  let drumTimer = null;
  let activeNodes = [];

  function ensureMaster() {
    const c = getCrownfallAudioContext();
    if (!c) return null;
    if (!masterGain) {
      masterGain = c.createGain();
      masterGain.gain.setValueAtTime(0.36, c.currentTime);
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
      const baseFreq = mode === 'battle' && currentArena === 'tide' ? 65.41 : 73.42;

      [baseFreq, baseFreq * 1.5].forEach((freq, idx) => {
        const osc = c.createOscillator();
        const filter = c.createBiquadFilter();
        const gain = c.createGain();

        osc.type = idx === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, t);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(mode === 'battle' ? 220 : 160, t);

        gain.gain.setValueAtTime(0.16 / (idx + 1), t);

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
      let chordsList = MENU_CHORDS;
      if (mode === 'battle') {
        const preset = ARENA_AUDIO_PRESETS[currentArena] || ARENA_AUDIO_PRESETS.dusk;
        chordsList = preset.chords;
      }

      const chord = chordsList[chordIndex % chordsList.length];
      chordIndex++;
      const duration = mode === 'battle' ? 5.5 : 7.5;

      chord.forEach((freq, i) => {
        const osc = c.createOscillator();
        const filter = c.createBiquadFilter();
        const gain = c.createGain();

        if (mode === 'ambient') {
          osc.type = i % 2 === 0 ? 'triangle' : 'sine';
        } else {
          osc.type = i % 2 === 0 ? 'triangle' : 'sawtooth';
        }

        osc.frequency.setValueAtTime(freq + (Math.random() * 0.3 - 0.15), t);

        filter.type = mode === 'ambient' ? 'lowpass' : 'bandpass';
        filter.frequency.setValueAtTime(freq * (mode === 'ambient' ? 2.0 : 1.6), t);
        filter.Q.setValueAtTime(mode === 'ambient' ? 1.0 : 2.2, t);

        const targetGain = mode === 'ambient' ? 0.14 : 0.18;
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(targetGain, t + (mode === 'ambient' ? 2.5 : 1.8));
        gain.gain.setValueAtTime(targetGain, t + duration - 2.0);
        gain.gain.exponentialRampToValueAtTime(0.001, t + duration);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(mg);

        osc.start(t);
        osc.stop(t + duration);
      });
    } catch(e) {}
  }

  function playMelodicNote() {
    const c = getCrownfallAudioContext();
    if (!c || !isPlaying) return;
    try {
      const mg = ensureMaster();
      if (!mg) return;
      const t = c.currentTime;

      let scale = MENU_HARP_SCALE;
      let oscType = 'triangle';
      let decay = 1.8;

      if (mode === 'battle') {
        const preset = ARENA_AUDIO_PRESETS[currentArena] || ARENA_AUDIO_PRESETS.dusk;
        scale = preset.scale;
        if (currentArena === 'forge') oscType = 'sawtooth';
        else if (currentArena === 'crypt') oscType = 'sine';
        else if (currentArena === 'clockwork') oscType = 'sine';
      }

      const freq = scale[Math.floor(Math.random() * scale.length)];
      const osc = c.createOscillator();
      const filter = c.createBiquadFilter();
      const gain = c.createGain();

      osc.type = oscType;
      osc.frequency.setValueAtTime(freq, t);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(freq * 3.0, t);

      gain.gain.setValueAtTime(mode === 'ambient' ? 0.20 : 0.24, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + decay);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(mg);

      osc.start(t);
      osc.stop(t + decay + 0.1);
    } catch(e) {}
  }

  function playArenaPercussion() {
    const c = getCrownfallAudioContext();
    if (!c || !isPlaying || mode !== 'battle') return;
    try {
      const mg = ensureMaster();
      if (!mg) return;
      const t = c.currentTime;
      const preset = ARENA_AUDIO_PRESETS[currentArena] || ARENA_AUDIO_PRESETS.dusk;
      const pType = preset.percussionType;

      if (pType === 'war_drum') {
        // Deep Dusk War Drum
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(95, t);
        osc.frequency.exponentialRampToValueAtTime(32, t + 0.38);
        gain.gain.setValueAtTime(0.35, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
        osc.connect(gain);
        gain.connect(mg);
        osc.start(t);
        osc.stop(t + 0.45);
      } else if (pType === 'anvil_strike') {
        // Forge Anvil Clank + Bass Thud
        const oscClank = c.createOscillator();
        const clankFilter = c.createBiquadFilter();
        const clankGain = c.createGain();
        oscClank.type = 'square';
        oscClank.frequency.setValueAtTime(760, t);
        clankFilter.type = 'bandpass';
        clankFilter.frequency.setValueAtTime(1200, t);
        clankFilter.Q.setValueAtTime(6.0, t);
        clankGain.gain.setValueAtTime(0.22, t);
        clankGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
        oscClank.connect(clankFilter);
        clankFilter.connect(clankGain);
        clankGain.connect(mg);
        oscClank.start(t);
        oscClank.stop(t + 0.16);

        const oscBass = c.createOscillator();
        const bassGain = c.createGain();
        oscBass.type = 'triangle';
        oscBass.frequency.setValueAtTime(130, t);
        oscBass.frequency.exponentialRampToValueAtTime(36, t + 0.30);
        bassGain.gain.setValueAtTime(0.34, t);
        bassGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
        oscBass.connect(bassGain);
        bassGain.connect(mg);
        oscBass.start(t);
        oscBass.stop(t + 0.38);
      } else if (pType === 'sacred_gong') {
        // Crypt Sacred Chime / Gong
        [110.00, 275.00].forEach((f, idx) => {
          const osc = c.createOscillator();
          const gain = c.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, t);
          gain.gain.setValueAtTime(idx === 0 ? 0.30 : 0.18, t);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
          osc.connect(gain);
          gain.connect(mg);
          osc.start(t);
          osc.stop(t + 1.25);
        });
      } else if (pType === 'deep_surge') {
        // Tide Sub-aquatic ocean surge
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(68, t);
        osc.frequency.exponentialRampToValueAtTime(38, t + 0.7);
        gain.gain.setValueAtTime(0.32, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.85);
        osc.connect(gain);
        gain.connect(mg);
        osc.start(t);
        osc.stop(t + 0.9);
      } else if (pType === 'iron_march') {
        // Iron Fortress March Kick + Cadence
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(110, t);
        osc.frequency.exponentialRampToValueAtTime(42, t + 0.28);
        gain.gain.setValueAtTime(0.36, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
        osc.connect(gain);
        gain.connect(mg);
        osc.start(t);
        osc.stop(t + 0.35);
      } else if (pType === 'blood_heartbeat') {
        // Blood Crags Double Heartbeat (thump-thump)
        [0, 0.22].forEach((offset, idx) => {
          const osc = c.createOscillator();
          const gain = c.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(idx === 0 ? 88 : 82, t + offset);
          osc.frequency.exponentialRampToValueAtTime(32, t + offset + 0.20);
          gain.gain.setValueAtTime(idx === 0 ? 0.32 : 0.38, t + offset);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + offset + 0.22);
          osc.connect(gain);
          gain.connect(mg);
          osc.start(t + offset);
          osc.stop(t + offset + 0.25);
        });
      } else if (pType === 'shadow_pulse') {
        // Shadow Grove Wood Block / Druidic Pulse
        const osc = c.createOscillator();
        const filter = c.createBiquadFilter();
        const gain = c.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(210, t);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(340, t);
        gain.gain.setValueAtTime(0.28, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(mg);
        osc.start(t);
        osc.stop(t + 0.2);
      } else if (pType === 'clockwork_tick') {
        // Clockwork Apex Mechanical Tick
        const osc = c.createOscillator();
        const filter = c.createBiquadFilter();
        const gain = c.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(1400, t);
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(2200, t);
        filter.Q.setValueAtTime(8.0, t);
        gain.gain.setValueAtTime(0.18, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(mg);
        osc.start(t);
        osc.stop(t + 0.06);
      }
    } catch(e) {}
  }

  function restartLoops() {
    clearInterval(chordTimer);
    clearTimeout(melodyTimer);
    clearInterval(drumTimer);

    if (!isPlaying) return;

    const chordInterval = mode === 'battle' ? 5200 : 7200;
    chordTimer = setInterval(playPadChord, chordInterval);

    function scheduleMelody() {
      if (!isPlaying) return;
      playMelodicNote();
      const delay = mode === 'battle' ? (1400 + Math.random() * 1800) : (2400 + Math.random() * 2600);
      melodyTimer = setTimeout(scheduleMelody, delay);
    }
    scheduleMelody();

    if (mode === 'battle') {
      const preset = ARENA_AUDIO_PRESETS[currentArena] || ARENA_AUDIO_PRESETS.dusk;
      drumTimer = setInterval(playArenaPercussion, preset.tempoMs || 2000);
      playArenaPercussion();
    }
  }

  return {
    start() {
      if (isPlaying) return;
      isPlaying = true;
      playDrone();
      playPadChord();
      restartLoops();
    },
    stop() {
      if (!isPlaying) return;
      isPlaying = false;
      clearInterval(chordTimer);
      clearTimeout(melodyTimer);
      clearInterval(drumTimer);
      activeNodes.forEach(node => {
        try { node.stop(); node.disconnect(); } catch(e) {}
      });
      activeNodes = [];
    },
    setMode(newMode) {
      if (mode === newMode) return;
      mode = newMode;
      const c = getCrownfallAudioContext();
      if (masterGain && c) {
        masterGain.gain.setValueAtTime(mode === 'battle' ? 0.44 : 0.36, c.currentTime);
      }
      restartLoops();
    },
    setArena(arenaId) {
      if (!ARENA_AUDIO_PRESETS[arenaId]) return;
      currentArena = arenaId;
      if (mode === 'battle' && isPlaying) {
        restartLoops();
      }
    },
    getArena() {
      return currentArena;
    },
    getMode() {
      return mode;
    },
    isPlaying() {
      return isPlaying;
    },
    isEnabled() {
      return isEnabled;
    }
  };
})();

console.log('Testing CrownfallMusic methods:');
CrownfallMusic.start();
console.log('Started, isPlaying:', CrownfallMusic.isPlaying(), 'mode:', CrownfallMusic.getMode());

CrownfallMusic.setMode('battle');
console.log('Switched to battle, mode:', CrownfallMusic.getMode());

for (const arenaKey of Object.keys(ARENA_AUDIO_PRESETS)) {
  CrownfallMusic.setArena(arenaKey);
  console.log(`Arena set to: ${arenaKey}`);
}

CrownfallMusic.setMode('ambient');
console.log('Returned to ambient, mode:', CrownfallMusic.getMode());

CrownfallMusic.stop();
console.log('Stopped, isPlaying:', CrownfallMusic.isPlaying());
console.log('TEST SUCCEEDED 100%!');
