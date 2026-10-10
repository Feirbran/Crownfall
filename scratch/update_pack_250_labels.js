const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
const crownfallPath = path.join(__dirname, '..', 'crownfall.html');

let html = fs.readFileSync(indexPath, 'utf8');

const t1 = '<button class="btn btn-gold action-btn" onclick="event.stopPropagation(); showPane(\'packs\')">SBUSTA (100 🪙)</button>';
const r1 = '<button class="btn btn-gold action-btn" onclick="event.stopPropagation(); showPane(\'packs\')">SBUSTA (250 🪙)</button>';

const t2 = "if (shopActionBtn) shopActionBtn.textContent = isEn ? 'OPEN PACK (100 🪙)' : 'SBUSTA (100 🪙)';";
const r2 = "if (shopActionBtn) shopActionBtn.textContent = isEn ? 'OPEN PACK (250 🪙)' : 'SBUSTA (250 🪙)';";

const t3 = "if (shopBoxCost) shopBoxCost.textContent = isEn ? 'Cost: 100 🪙' : 'Costo: 100 🪙';";
const r3 = "if (shopBoxCost) shopBoxCost.textContent = isEn ? 'Cost: 250 🪙' : 'Costo: 250 🪙';";

const t4 = "if (shopBuyBtn) shopBuyBtn.textContent = isEn ? 'BUY BOX (100 🪙)' : 'ACQUISTA BOX (100 🪙)';";
const r4 = "if (shopBuyBtn) shopBuyBtn.textContent = isEn ? 'BUY BOX (250 🪙)' : 'ACQUISTA BOX (250 🪙)';";

if (!html.includes(t1)) throw new Error('t1 not found');
if (!html.includes(t2)) throw new Error('t2 not found');
if (!html.includes(t3)) throw new Error('t3 not found');
if (!html.includes(t4)) throw new Error('t4 not found');

html = html.replace(t1, r1).replace(t2, r2).replace(t3, r3).replace(t4, r4);

fs.writeFileSync(indexPath, html, 'utf8');
fs.writeFileSync(crownfallPath, html, 'utf8');
console.log('Successfully updated all pack cost strings to 250 in both index.html and crownfall.html');
