const fs = require('fs');

const raw = fs.readFileSync('index.html', 'utf8');

// Extract Lore
const loreStart = raw.indexOf('<div class="lore-content-pane">');
const loreEnd = raw.indexOf('</header>\n\n          <div class="lore-manifesto">') !== -1 ? raw.indexOf('</div>\n    </div>\n\n    <!-- TUTORIAL:') : raw.indexOf('</div>\n    </div>\n\n    <!-- TUTORIAL');

const loreSectionRegex = /<div class="lore-content-pane">([\s\S]*?)<\/div>\s*<\/div>\s*<!--\s*TUTORIAL/i;
const loreMatch = raw.match(loreSectionRegex);

if (!loreMatch) {
  console.error("Could not find lore section regex!");
} else {
  console.log("Lore section extracted! Length:", loreMatch[1].length);
  fs.writeFileSync('scratch/lore_italian_raw.html', loreMatch[1], 'utf8');
}

// Extract Tutorial
const tutSectionRegex = /<div class="tutorial-container">([\s\S]*?)<\/div>\s*<\/div>\s*<!--\s*HOME/i;
const tutMatch = raw.match(tutSectionRegex);

if (!tutMatch) {
  console.error("Could not find tutorial section regex!");
} else {
  console.log("Tutorial section extracted! Length:", tutMatch[1].length);
  fs.writeFileSync('scratch/tutorial_italian_raw.html', tutMatch[1], 'utf8');
}
