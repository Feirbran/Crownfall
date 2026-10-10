const fs = require('fs');

console.log("=== FIXING AUDIO RECURSION AND SYNCHRONIZING ===");

let indexContent = fs.readFileSync('index.html', 'utf8');
const isCRLF = indexContent.includes('\r\n');
let norm = indexContent.replace(/\r\n/g, '\n');

// 1. Update unlockCrownfallAudio with re-entrancy guard
const oldUnlockMarker = `    function unlockCrownfallAudio() {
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
    }`;

const newUnlock = `    let _unlockingAudio = false;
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
    }`;

if (!norm.includes(oldUnlockMarker)) {
  console.error("Could not find oldUnlockMarker!");
  process.exit(1);
}
norm = norm.replace(oldUnlockMarker, newUnlock);
console.log("Updated unlockCrownfallAudio with re-entrancy guard ✅");

// 2. Fix CrownfallMusic.start to NOT call unlockCrownfallAudio and set isPlaying first
const oldStartMarker = `        start() {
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
        },`;

const newStart = `        start() {
          if (isPlaying) return;
          const c = getCrownfallAudioContext();
          if (!c) return;
          isPlaying = true;

          if (c.state === 'suspended') {
            c.resume().then(() => {
              if (isPlaying) {
                playDrone();
                playPadChord();
              }
            }).catch(() => {});
          } else {
            playDrone();
            playPadChord();
          }

          chordTimer = setInterval(playPadChord, 6800);

          function scheduleNextLute() {
            if (!isPlaying) return;
            playLutePluck();
            luteTimer = setTimeout(scheduleNextLute, 2200 + Math.random() * 2500);
          }
          scheduleNextLute();

          drumTimer = setInterval(playWarDrum, 2400);
          this.updateUi();
        },`;

if (!norm.includes(oldStartMarker)) {
  console.error("Could not find oldStartMarker!");
  process.exit(1);
}
norm = norm.replace(oldStartMarker, newStart);
console.log("Updated CrownfallMusic.start to eliminate mutual recursion ✅");

// Save identical files
const finalContent = isCRLF ? norm.replace(/\n/g, '\r\n') : norm;
fs.writeFileSync('index.html', finalContent, 'utf8');
fs.writeFileSync('crownfall.html', finalContent, 'utf8');
console.log("Saved index.html and crownfall.html identically! ✅");
