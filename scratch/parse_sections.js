const fs = require('fs');
const vm = require('vm');
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync('lore_tutorial_i18n.js', 'utf8'), sandbox);
const lore = sandbox.window.LORE_TUTORIAL_I18N.en.lore;
const tut = sandbox.window.LORE_TUTORIAL_I18N.en.tutorial;

const loreSecs = [...lore.matchAll(/<section class="lore-section" id="([^"]+)">[\s\S]*?<h2 class="lore-section-title">([^<]+)<\/h2>/g)].map(m => m[1] + ': ' + m[2]);
console.log('Lore sections (' + loreSecs.length + '):', loreSecs);

const tutSecs = [...tut.matchAll(/<section class="tutorial-section" id="([^"]+)">[\s\S]*?<h2 class="tutorial-section-title">([^<]+)<\/h2>/g)].map(m => m[1] + ': ' + m[2]);
console.log('Tutorial sections (' + tutSecs.length + '):', tutSecs);
