import sys

sys.stdout.reconfigure(encoding='utf-8')

TUT_EN_HTML = """
        <!-- HERO / ACADEMY MANIFESTO -->
        <header class="tutorial-hero">
          <div class="tutorial-eyebrow">Military Academy of the Five Thrones</div>
          <h1 class="tutorial-hero-title">CROWNFALL TACTICAL MANUAL</h1>
          <p class="tutorial-hero-subtitle">From the first drop of Blood to Decapitation: the definitive guide to mastering the Soils of Judgment.</p>
          
          <div class="tutorial-manifesto">
            <blockquote>
              "The Crown grants no second chances. On the Soils of Judgment, every step is a sentence, every Altar is a pact of power, and every drop of spilled blood fuels a Supreme Rite. Learn the laws of the Rift or be ground into the mud."
            </blockquote>
            <div class="tutorial-manifesto-author">— Grand Weapon Master of the Ancient Bulwark</div>
          </div>
        </header>

        <!-- TABLE OF CONTENTS -->
        <nav class="tutorial-nav-bar" aria-label="Manual Index">
          <a class="tutorial-nav-link" href="#tut-obiettivo">1. Objective: Decapitation</a>
          <a class="tutorial-nav-link" href="#tut-scacchiera">2. 8x8 Battlefield & HUD</a>
          <a class="tutorial-nav-link" href="#tut-risorse">3. The Resource Triangle</a>
          <a class="tutorial-nav-link" href="#tut-azioni">4. Action Economy (0 vs 1)</a>
          <a class="tutorial-nav-link" href="#tut-turno">5. Turn Anatomy (4 Phases)</a>
          <a class="tutorial-nav-link" href="#tut-schieramento">6. Deployment & Altars</a>
          <a class="tutorial-nav-link" href="#tut-movimento">7. Chess-like Movement</a>
          <a class="tutorial-nav-link" href="#tut-combattimento">8. Combat & Counterattack</a>
          <a class="tutorial-nav-link" href="#tut-urto">9. Pushes & Collision Damage</a>
          <a class="tutorial-nav-link" href="#tut-riti">10. Supreme Weapon Rites</a>
          <a class="tutorial-nav-link" href="#tut-regole-speciali">11. Turn 1 Rules</a>
          <a class="tutorial-nav-link" href="#tut-anatomia-carta">12. Card Anatomy</a>
          <a class="tutorial-nav-link" href="#tut-deckbuilding" style="border-color: var(--gold-primary); color: var(--gold-primary); font-weight: 800;">13. 📖 Deckbuilding Guide</a>
        </nav>

        <!-- 1. PRIMARY OBJECTIVE: DECAPITATION -->
        <section class="tutorial-section" id="tut-obiettivo">
          <div class="tutorial-section-header">
            <div class="tutorial-section-num">1</div>
            <h2 class="tutorial-section-title">PRIMARY OBJECTIVE: DECAPITATION</h2>
          </div>

          <article class="tutorial-card">
            <div class="tutorial-card-header">
              <h3 class="tutorial-card-title">👑 How to Win a Match</h3>
              <span class="tutorial-badge gold">Core Rule</span>
            </div>
            <p>In Crownfall, the objective is visceral and absolute: <strong>reduce the enemy Commander's Hit Points (HP) to 0</strong>.</p>
            <p>Unlike other card games where player life is abstract, in Crownfall your leader is physically present on the board as a titanic piece (16 to 24 HP and 1 to 3 ATK). If your Commander falls, the match instantly concludes with your defeat.</p>

            <div class="tutorial-callout blood">
              <div class="tutorial-callout-title">The Law of Instant Dissolution</div>
              <p>All troops and structures on the board are metaphysical shells held together solely by their Commander's Crown shard. When a Commander is decapitated (0 HP), their entire army instantly dissolves into dust. You do not need to slay every enemy footman to win.</p>
            </div>
          </article>
        </section>

        <!-- 2. THE 8x8 BATTLEFIELD & TACTICAL HUD -->
        <section class="tutorial-section" id="tut-scacchiera">
          <div class="tutorial-section-header">
            <div class="tutorial-section-num">2</div>
            <h2 class="tutorial-section-title">THE 8x8 BATTLEFIELD & TACTICAL HUD</h2>
          </div>

          <article class="tutorial-card">
            <div class="tutorial-card-header">
              <h3 class="tutorial-card-title">♟️ Spatial Geometry and Interfaces</h3>
              <span class="tutorial-badge cyan">Tactical Layout</span>
            </div>
            <p>Duels unfold across an 8x8 checkered grid (64 tiles) representing the Soil of Judgment. Coordinates follow standard chess notation: columns <strong>A through H</strong> and ranks <strong>1 through 8</strong>.</p>
            
            <div class="tutorial-grid-2col">
              <div class="tutorial-callout">
                <div class="tutorial-callout-title">Deployment Rows</div>
                <p>• <strong>Player 1 (Blue / Gold):</strong> Deploys on Row 1 (A1 to H1).<br>• <strong>Player 2 / AI (Red):</strong> Deploys on Row 8 (A8 to H8).<br>• <strong>No-Man's Land:</strong> Rows 2 through 7 where Altars, obstacles, and clashes emerge.</p>
              </div>
              <div class="tutorial-callout">
                <div class="tutorial-callout-title">Head-Up Display (HUD)</div>
                <p>• <strong>Top Bar:</strong> Turn Counter, Active Phase Indicator, Action Point tracker (⚡).<br>• <strong>Player Meters:</strong> Commander HP, Blood Pool (🩸), Territorial Mana (💧).<br>• <strong>Hand Tray:</strong> Up to 6 active cards ready to be cast or summoned.</p>
              </div>
            </div>
          </article>
        </section>

        <!-- 3. THE RESOURCE TRIANGLE: MANA, BLOOD & ACTIONS -->
        <section class="tutorial-section" id="tut-risorse">
          <div class="tutorial-section-header">
            <div class="tutorial-section-num">3</div>
            <h2 class="tutorial-section-title">THE RESOURCE TRIANGLE: MANA, BLOOD & ACTIONS</h2>
          </div>

          <article class="tutorial-card">
            <div class="tutorial-card-header">
              <h3 class="tutorial-card-title">⚖️ The Three Currencies of War</h3>
              <span class="tutorial-badge gold">Economy</span>
            </div>
            <p>Every turn in Crownfall balances three interdependent resources:</p>

            <div class="tutorial-grid-3col">
              <div class="tutorial-callout cyan">
                <div class="tutorial-callout-title">💧 1. Territorial Mana</div>
                <p>Generated by holding and occupying Altars. Spent to summon troops, build fortifications, and cast grimoire spells. Refreshes each round based on your controlled Altars.</p>
              </div>
              <div class="tutorial-callout blood">
                <div class="tutorial-callout-title">🩸 2. Primal Blood</div>
                <p>Harvested through violence. Slaying an enemy yields 2 Blood to the attacker; the victim receives 1 Blood as a debt of vengeance. Spent to unleash Supreme Weapon Rites.</p>
              </div>
              <div class="tutorial-callout gold">
                <div class="tutorial-callout-title">⚡ 3. Tactical Actions</div>
                <p>Every player receives <strong>2 Actions (⚡)</strong> per turn during Phase 2. Moving a unit costs 1⚡; launching an attack costs 1⚡. Managing your 2 Actions decides victory.</p>
              </div>
            </div>
          </article>
        </section>

        <!-- 4. ACTION ECONOMY: 0-COST VS 1-COST -->
        <section class="tutorial-section" id="tut-azioni">
          <div class="tutorial-section-header">
            <div class="tutorial-section-num">4</div>
            <h2 class="tutorial-section-title">ACTION ECONOMY: 0-COST VS 1-COST</h2>
          </div>

          <article class="tutorial-card">
            <div class="tutorial-card-header">
              <h3 class="tutorial-card-title">⚡ Free Actions vs Tactical Commitments</h3>
              <span class="tutorial-badge gold">Rules of Execution</span>
            </div>
            <p>Understanding which maneuvers consume an Action Point (⚡) is vital to dominating the pace of duel:</p>

            <div class="tutorial-grid-2col">
              <div class="tutorial-callout gold">
                <div class="tutorial-callout-title">Costs 1 Action (⚡):</div>
                <ul style="margin-left: 18px;">
                  <li>Moving a miniature across the board.</li>
                  <li>Initiating a physical or ranged melee attack.</li>
                  <li>Activating certain specialized unit abilities marked with [1⚡].</li>
                </ul>
              </div>
              <div class="tutorial-callout cyan">
                <div class="tutorial-callout-title">Costs 0 Actions (Free):</div>
                <ul style="margin-left: 18px;">
                  <li>Deploying troops or Altars during Upkeep (Phase 1 or Phase 3).</li>
                  <li>Casting instant Grimoire Spells (costs only Mana or Blood).</li>
                  <li>Unleashing your Commander's Supreme Weapon Rite (costs Blood & 1⚡).</li>
                </ul>
              </div>
            </div>
          </article>
        </section>

        <!-- 5. TURN ANATOMY: THE 4 RIGID PHASES -->
        <section class="tutorial-section" id="tut-turno">
          <div class="tutorial-section-header">
            <div class="tutorial-section-num">5</div>
            <h2 class="tutorial-section-title">TURN ANATOMY: THE 4 RIGID PHASES</h2>
          </div>

          <article class="tutorial-card">
            <div class="tutorial-card-header">
              <h3 class="tutorial-card-title">⏳ The Sequence of Play</h3>
              <span class="tutorial-badge purple">Phase Structure</span>
            </div>

            <div class="tutorial-callout">
              <div class="tutorial-callout-title">Phase 1: Opening Upkeep (💧 Mana & Draw)</div>
              <p>Draw 1 card from your Grimoire (max 6 in hand). Collect Mana from your controlled Altars. You may deploy Altars or summon troops adjacent to your Commander or existing Altars.</p>
            </div>
            <div class="tutorial-callout gold">
              <div class="tutorial-callout-title">Phase 2: Tactical Actions & Movement (⚔️ 2⚡)</div>
              <p>Spend your 2 Tactical Actions to maneuver your Commander and troops, execute strikes, charge enemy positions, or unleash your Commander's Supreme Weapon Rite.</p>
            </div>
            <div class="tutorial-callout cyan">
              <div class="tutorial-callout-title">Phase 3: Final Upkeep (🏰 Late Deployment)</div>
              <p>Spend remaining Mana to deploy reinforcement troops or defensive structures before passing the initiative to your opponent.</p>
            </div>
            <div class="tutorial-callout">
              <div class="tutorial-callout-title">Phase 4: End of Turn (⏳ Hand-off)</div>
              <p>Lingering turn effects expire, transient armor resets, and initiative passes cleanly to your opponent.</p>
            </div>
          </article>
        </section>

        <!-- 6. TROOP DEPLOYMENT & ALTAR RULES -->
        <section class="tutorial-section" id="tut-schieramento">
          <div class="tutorial-section-header">
            <div class="tutorial-section-num">6</div>
            <h2 class="tutorial-section-title">TROOP DEPLOYMENT & ALTAR RULES</h2>
          </div>

          <article class="tutorial-card">
            <div class="tutorial-card-header">
              <h3 class="tutorial-card-title">🏛️ Consecrating the Ground</h3>
              <span class="tutorial-badge cyan">Battlefield Engineering</span>
            </div>
            <p>Troops cannot materialize in the middle of nowhere. Units can only be summoned onto empty tiles <strong>orthogonally adjacent</strong> to your Commander or an active allied Altar.</p>

            <div class="tutorial-grid-2col">
              <div class="tutorial-callout">
                <div class="tutorial-callout-title">Altar Limits</div>
                <p>• Maximum <strong>4 Altars</strong> simultaneously on the board per player.<br>• Maximum <strong>1 Altar</strong> deployed per turn.<br>• Altars are permanent impassable structures blocking movement and line of sight until destroyed.</p>
              </div>
              <div class="tutorial-callout">
                <div class="tutorial-callout-title">Channeling Mana</div>
                <p>Altars do not grant power from afar. A friendly unit must occupy an adjacent tile during upkeep to tap into its telluric vein and pump Mana into your Grimoire.</p>
              </div>
            </div>
          </article>
        </section>

        <!-- 7. CHESS-LIKE MOVEMENT PATTERNS -->
        <section class="tutorial-section" id="tut-movimento">
          <div class="tutorial-section-header">
            <div class="tutorial-section-num">7</div>
            <h2 class="tutorial-section-title">CHESS-LIKE MOVEMENT PATTERNS</h2>
          </div>

          <article class="tutorial-card">
            <div class="tutorial-card-header">
              <h3 class="tutorial-card-title">♟️ Movement Archetypes</h3>
              <span class="tutorial-badge gold">Geometric Vectors</span>
            </div>
            <p>Every piece moves strictly according to its tactical card archetype:</p>

            <div class="tutorial-grid-3col">
              <div class="tutorial-callout">
                <div class="tutorial-callout-title">Orthogonal (Rook)</div>
                <p>Moves forward, backward, left, or right along straight axes. Valeria, heavy footmen, and siege battering rams advance this way.</p>
              </div>
              <div class="tutorial-callout">
                <div class="tutorial-callout-title">Diagonal (Bishop)</div>
                <p>Glides along diagonal corridors. Vespera and skirmishers maneuver diagonally to exploit flank angles.</p>
              </div>
              <div class="tutorial-callout">
                <div class="tutorial-callout-title">L-Leap (Knight)</div>
                <p>Moves 2 tiles in one axis and 1 in the perpendicular direction. Leaps over intervening units, walls, and Altars without impediment.</p>
              </div>
            </div>
          </article>
        </section>

        <!-- 8. COMBAT, COUNTERATTACK & COLLISION DAMAGE -->
        <section class="tutorial-section" id="tut-combattimento">
          <div class="tutorial-section-header">
            <div class="tutorial-section-num">8</div>
            <h2 class="tutorial-section-title">COMBAT, COUNTERATTACK & COLLISION DAMAGE</h2>
          </div>

          <article class="tutorial-card">
            <div class="tutorial-card-header">
              <h3 class="tutorial-card-title">⚔️ Mutual Violence on the Soils</h3>
              <span class="tutorial-badge blood">Clash Resolution</span>
            </div>
            <p>When a unit attacks in melee, violence is reciprocal: <strong>the defender counterattacks simultaneously</strong> unless prevented by special traits (such as Reach or Stun).</p>

            <div class="tutorial-callout blood">
              <div class="tutorial-callout-title">The Clash Formula</div>
              <p>• Attacker deals its ATK in damage to Defender's HP.<br>• Defender simultaneously deals its ATK in damage to Attacker's HP.<br>• <strong>Armor:</strong> Reduces incoming physical damage by 1 (minimum 1).<br>• <strong>Flanking:</strong> Dealing attacks when another ally already threatens the target grants bonus damage!</p>
            </div>
          </article>
        </section>

        <!-- 9. PUSHES & COLLISION DAMAGE -->
        <section class="tutorial-section" id="tut-urto">
          <div class="tutorial-section-header">
            <div class="tutorial-section-num">9</div>
            <h2 class="tutorial-section-title">PUSHES & COLLISION DAMAGE</h2>
          </div>

          <article class="tutorial-card">
            <div class="tutorial-card-header">
              <h3 class="tutorial-card-title">💥 Kinetic Knockback and Wall Slams</h3>
              <span class="tutorial-badge gold">Hazard Physics</span>
            </div>
            <p>Certain powerful abilities, battering rams, and Commander Rites push the target piece back 1 or 2 tiles along the attack vector.</p>

            <div class="tutorial-callout">
              <div class="tutorial-callout-title">Collision Damage Rules</div>
              <p>• If a pushed piece is knocked into a clear tile, it simply relocates.<br>• If a pushed piece collides with an obstacle (Wall, Altar, or board edge), its movement stops and it suffers <strong>+1 or +2 bonus Collision Damage</strong>!<br>• Colliding with another unit deals collision damage to both pieces!</p>
            </div>
          </article>
        </section>

        <!-- 10. SUPREME WEAPON RITES -->
        <section class="tutorial-section" id="tut-riti">
          <div class="tutorial-section-header">
            <div class="tutorial-section-num">10</div>
            <h2 class="tutorial-section-title">SUPREME WEAPON RITES</h2>
          </div>

          <article class="tutorial-card">
            <div class="tutorial-card-header">
              <h3 class="tutorial-card-title">🩸 Unleashing the Commander's Rite</h3>
              <span class="tutorial-badge gold">Ultimate Weaponry</span>
            </div>
            <p>Every Commander wields an ancestral Supreme Rite: a signature game-altering technique fueled by accumulated Blood (🩸).</p>

            <div class="tutorial-grid-2col">
              <div class="tutorial-callout">
                <div class="tutorial-callout-title">Activation Requirements</div>
                <p>• Must be Phase 2 (Actions).<br>• Costs 1 Tactical Action (⚡) and the requisite Blood cost (e.g. 7🩸 for Valeria's Seismic Slam).<br>• Can be activated at most <strong>once per turn</strong>.</p>
              </div>
              <div class="tutorial-callout blood">
                <div class="tutorial-callout-title">Game-Turning Impact</div>
                <p>Valeria slams the earth for area damage and push; Malakor unleashes torrents of molten slag; Vespera sweeps pieces across the grid. Timing your Rite turns the tide of match.</p>
              </div>
            </div>
          </article>
        </section>

        <!-- 11. TURN 1 RULES & DECKBUILDING -->
        <section class="tutorial-section" id="tut-regole-speciali">
          <div class="tutorial-section-header">
            <div class="tutorial-section-num">11</div>
            <h2 class="tutorial-section-title">TURN 1 RULES & STANDARD DECKBUILDING</h2>
          </div>

          <article class="tutorial-card">
            <div class="tutorial-card-header">
              <h3 class="tutorial-card-title">⚖️ Balance and Tournament Format</h3>
              <span class="tutorial-badge purple">Standard Regulations</span>
            </div>

            <div class="tutorial-grid-2col">
              <div class="tutorial-callout">
                <div class="tutorial-callout-title">Turn 1 Restrictions</div>
                <p>To eliminate first-turn advantage, Player 1 cannot launch attacks against enemy pieces during Round 1. Use Turn 1 to deploy Altars, position vanguard footmen, and prepare your lines.</p>
              </div>
              <div class="tutorial-callout">
                <div class="tutorial-callout-title">Standard Grimoire Constraints</div>
                <p>• <strong>Deck Size:</strong> Exactly 30 to 40 cards.<br>• <strong>Copy Limit:</strong> Up to 4 copies of any unique card.<br>• <strong>Faction Purity:</strong> Must align with your Commander's house, supplemented by Neutral mercenary cards.</p>
              </div>
            </div>
          </article>
        </section>

        <!-- 12. CARD ANATOMY -->
        <section class="tutorial-section" id="tut-anatomia-carta">
          <div class="tutorial-section-header">
            <div class="tutorial-section-num">12</div>
            <h2 class="tutorial-section-title">CARD ANATOMY IN CROWNFALL</h2>
          </div>

          <article class="tutorial-card">
            <div class="tutorial-card-header">
              <h3 class="tutorial-card-title">🃏 Reading Your Grimoire</h3>
              <span class="tutorial-badge gold">Card Anatomy</span>
            </div>

            <div class="tutorial-grid-3col">
              <div class="tutorial-callout cyan">
                <div class="tutorial-callout-title">Cost & Type</div>
                <p>• <strong>Top Left:</strong> Mana Cost (💧) or Blood Cost (🩸).<br>• <strong>Type Badge:</strong> Miniature (Unit), Altar (Structure), or Spell (Instant/Reaction).</p>
              </div>
              <div class="tutorial-callout gold">
                <div class="tutorial-callout-title">Combat Stats</div>
                <p>• <strong>Sword (⚔️):</strong> Attack damage dealt in combat.<br>• <strong>Heart (❤️):</strong> Health Points (HP). When HP reaches 0, the piece is destroyed.<br>• <strong>Shield (🛡️):</strong> Armor value.</p>
              </div>
              <div class="tutorial-callout">
                <div class="tutorial-callout-title">Rules & Flavor Text</div>
                <p>• <strong>Keyword Abilities:</strong> Rush, Reach, Flanking, Garrison, Interposition, Massive.<br>• <strong>Rules Text:</strong> Precise trigger conditions and spatial interactions.</p>
              </div>
            </div>
          </article>
        </section>

        <!-- 13. STRATEGIC DECKBUILDING GUIDE -->
        <section class="tutorial-section" id="tut-deckbuilding">
          <div class="tutorial-section-header">
            <div class="tutorial-section-num">13</div>
            <h2 class="tutorial-section-title">STRATEGIC DECKBUILDING GUIDE</h2>
          </div>

          <article class="tutorial-card">
            <div class="tutorial-card-header">
              <h3 class="tutorial-card-title">📖 The Art of Forging the Grimoire</h3>
              <span class="tutorial-badge gold">Master Craft</span>
            </div>
            <p>A triumphant deck in Crownfall harmonizes three fundamental components: early board presence, territorial mana generation, and high-impact endgame spells.</p>

            <div class="tutorial-callout gold">
              <div class="tutorial-callout-title">The Recommended 40-Card Template</div>
              <p>• <strong>8–10 Altars & Structures:</strong> Guarantee early mana generation and spatial anchor points.<br>• <strong>14–18 Miniatures (Troops):</strong> Early footmen (1-2 Mana) for frontline presence, plus elite tactical colossi.<br>• <strong>12–16 Spells & Reactions:</strong> Instant removal, repositioning spells, draw spells, and combat tricks.<br>• <strong>Mana Curve:</strong> Heavily weighted at 1 to 3 Mana, with 4+ Mana cards reserved for decisive win conditions.</p>
            </div>
          </article>
        </section>
"""

with open('scratch/tut_en.html', 'w', encoding='utf-8') as f:
    f.write(TUT_EN_HTML.strip())
print(f'Saved tut_en.html ({len(TUT_EN_HTML)} chars)')
