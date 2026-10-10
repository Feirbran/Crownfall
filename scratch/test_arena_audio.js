// Test synthesizer logic in node (synthesizer node graphs and parameters)
const ARENA_AUDIO_PRESETS = {
  dusk: {
    name: 'Dusk Sanctuary',
    chords: [
      [146.83, 174.61, 220.00, 293.66], // Dm
      [130.81, 164.81, 196.00, 261.63], // C
      [116.54, 146.83, 174.61, 233.08], // Bb
      [110.00, 164.81, 220.00, 261.63]  // As4
    ],
    scale: [220.00, 246.94, 261.63, 293.66, 329.63, 349.23, 392.00, 440.00], // Dorian
    tempoMs: 2200,
    percussionType: 'war_drum',
    timbre: 'cathedral'
  },
  forge: {
    name: 'Forge of Embers',
    chords: [
      [146.83, 174.61, 220.00, 293.66], // Dm
      [155.56, 196.00, 233.08, 311.13], // Eb (Phrygian tension)
      [130.81, 155.56, 196.00, 261.63], // Cm
      [146.83, 185.00, 220.00, 293.66]  // D
    ],
    scale: [146.83, 155.56, 174.61, 196.00, 220.00, 233.08, 261.63, 293.66], // Phrygian
    tempoMs: 1600,
    percussionType: 'anvil_strike',
    timbre: 'fire_brass'
  },
  crypt: {
    name: 'Crypt of Silence',
    chords: [
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [146.83, 174.61, 220.00, 261.63], // Dm7
      [220.00, 261.63, 329.63, 392.00], // Am7
      [130.81, 164.81, 196.00, 246.94]  // Cmaj7
    ],
    scale: [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25], // Sacred
    tempoMs: 2600,
    percussionType: 'sacred_gong',
    timbre: 'celestial_glass'
  },
  tide: {
    name: 'Abyss of Tides',
    chords: [
      [98.00, 146.83, 196.00, 233.08],  // Gm
      [116.54, 146.83, 174.61, 233.08], // Bb
      [87.31, 130.81, 174.61, 220.00],  // F
      [146.83, 174.61, 220.00, 261.63]  // Dm
    ],
    scale: [196.00, 233.08, 261.63, 293.66, 349.23, 392.00, 466.16], // Ocean pentatonic
    tempoMs: 2400,
    percussionType: 'deep_surge',
    timbre: 'sub_wave'
  },
  iron: {
    name: 'Iron Bastion',
    chords: [
      [146.83, 220.00, 293.66, 440.00], // D5 martial fifths
      [116.54, 174.61, 233.08, 349.23], // Bb5
      [130.81, 196.00, 261.63, 392.00], // C5
      [98.00, 146.83, 196.00, 293.66]   // G5
    ],
    scale: [146.83, 164.81, 174.61, 220.00, 246.94, 293.66, 329.63, 440.00], // Martial Dorian
    tempoMs: 1800,
    percussionType: 'iron_march',
    timbre: 'steel_horns'
  },
  blood: {
    name: 'Blood Covenant Crags',
    chords: [
      [146.83, 174.61, 220.00, 277.18], // Dm(maj7) / dark tension
      [155.56, 185.00, 220.00, 261.63], // D#dim
      [116.54, 146.83, 174.61, 220.00], // Bb maj7
      [138.59, 174.61, 207.65, 246.94]  // C#dim7
    ],
    scale: [146.83, 164.81, 174.61, 207.65, 220.00, 233.08, 277.18, 293.66], // Blood harmonic
    tempoMs: 1500,
    percussionType: 'blood_heartbeat',
    timbre: 'sanguine_strings'
  },
  shadow: {
    name: 'Shadow Grove',
    chords: [
      [110.00, 164.81, 220.00, 261.63], // Am
      [82.41, 123.47, 164.81, 196.00],  // Em
      [87.31, 130.81, 174.61, 220.00],  // F
      [98.00, 146.83, 196.00, 246.94]   // G
    ],
    scale: [220.00, 261.63, 293.66, 329.63, 349.23, 440.00, 523.25], // Mystical Aeolian
    tempoMs: 2500,
    percussionType: 'shadow_pulse',
    timbre: 'ethereal_reed'
  },
  clockwork: {
    name: 'Astrolabe Apex',
    chords: [
      [130.81, 164.81, 196.00, 246.94], // Cmaj7
      [146.83, 185.00, 220.00, 293.66], // D
      [98.00, 146.83, 196.00, 246.94],  // G
      [164.81, 196.00, 246.94, 293.66]  // Em
    ],
    scale: [261.63, 293.66, 329.63, 369.99, 392.00, 440.00, 493.88, 523.25], // Lydian celestial
    tempoMs: 1700,
    percussionType: 'clockwork_tick',
    timbre: 'brass_astrolabe'
  }
};

console.log('Presets loaded:', Object.keys(ARENA_AUDIO_PRESETS).length);
for (const [k, v] of Object.entries(ARENA_AUDIO_PRESETS)) {
    console.log(`- ${k}: ${v.name} (${v.percussionType}, ${v.tempoMs}ms)`);
}
