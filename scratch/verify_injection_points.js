const fs = require('fs');

console.log("Preparing engagement suite implementation...");

// Let's read index.html
let html = fs.readFileSync('index.html', 'utf8');

// Check that all needed placeholders exist
console.log("has home-hero-cta:", html.includes('home-hero-cta'));
console.log("has home-quests-widget:", html.includes('home-quests-widget'));
console.log("has modal-quests:", html.includes('id="modal-quests"'));
console.log("has pane-deck:", html.includes('id="pane-deck"'));
console.log("has finalizeMatchRecord:", html.includes('function finalizeMatchRecord('));
console.log("has checkWin:", html.includes('function checkWin('));
console.log("has showPaneDirect:", html.includes('function showPaneDirect('));
console.log("has </style>:", html.includes('</style>'));
