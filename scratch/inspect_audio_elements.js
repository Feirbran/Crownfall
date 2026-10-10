const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

// Let's inspect all places where SoundEngine or CrownfallMusic is used, or where audio elements exist!
console.log('HTML length:', html.length);

const audioTags = [...html.matchAll(/<audio[^>]*>/gi)].map(m => m[0]);
console.log('Audio tags found:', audioTags);

const musicMatches = [...html.matchAll(/CrownfallMusic\.[a-zA-Z0-9_]+/g)].map(m => m[0]);
console.log('CrownfallMusic calls:', [...new Set(musicMatches)]);

// Check SoundEngine methods
const soundMatches = [...html.matchAll(/SoundEngine\.[a-zA-Z0-9_]+/g)].map(m => m[0]);
console.log('SoundEngine calls:', [...new Set(soundMatches)]);
