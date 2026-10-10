const fs = require('fs');
const s = fs.readFileSync('index.html', 'utf8');
const lines = s.split('\n');
console.log('ARENA_AUDIO_PRESETS starts at:', lines.findIndex(l => l.includes('const ARENA_AUDIO_PRESETS =')));
console.log('setupBattleArena starts at:', lines.findIndex(l => l.includes('function setupBattleArena(')));
console.log('toggleAudioMute starts at:', lines.findIndex(l => l.includes('function toggleAudioMute(')));
