import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

# We construct the entire English HTML for Lore
LORE_EN_HTML = """
        <!-- HERO / MANIFESTO -->
        <header class="lore-hero">
          <div class="lore-eyebrow">THE ANNALS OF VERIDIA</div>
          <h1 class="lore-hero-title">CROWNFALL: LORE & WORLD ARCHITECTURE</h1>
          <p class="lore-hero-subtitle">The Trinity of Myth, the Biological Countdown of the Absolute, and the War for the Demiurge</p>

          <div class="lore-manifesto">
            <blockquote>
              "You are not fighting for glory, for a nation, or for a piece of land. You are fighting to continue existing. When the Crown Monolith shattered, the world entered a biological countdown. Whoever wins does not claim a throne: they become the Demiurge who will decide whether this universe will burn, freeze, or dissolve forever."
            </blockquote>
            <div class="lore-manifesto-author">— Prologue to the Heirs of the Crown</div>
          </div>
        </header>

        <!-- TABLE OF CONTENTS -->
        <nav class="lore-nav-bar" aria-label="Table of Contents">
          <a class="lore-nav-link" href="#lore-trinita">1. The Trinity of the Founding Myth</a>
          <a class="lore-nav-link" href="#lore-motore">2. The Engine of Conflict</a>
          <a class="lore-nav-link" href="#lore-set0">3. Set α: The Fracturing of the Five</a>
          <a class="lore-nav-link" href="#lore-dottrina">4. Doctrinal Confrontation</a>
          <a class="lore-nav-link" href="#lore-gusci-altari">5. Shells & Altars (Database Expansion)</a>
          <a class="lore-nav-link" href="#lore-secessione">6. Set β: Heirs of Secession</a>
          <a class="lore-nav-link" href="#lore-roadmap">7. Future Expansions</a>
          <a class="lore-nav-link" href="#lore-regola">8. Battlefield Entry Rule</a>
        </nav>

        <!-- 1. THE TRINITY OF THE FOUNDING MYTH -->
        <section class="lore-section" id="lore-trinita">
          <div class="lore-section-header">
            <div class="lore-section-num">1</div>
            <h2 class="lore-section-title">THE TRINITY OF THE FOUNDING MYTH</h2>
          </div>

          <!-- I. The Fall of the Crowns: Decapitation of the Absolute -->
          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">👑 I. The Fall of the Crowns: Decapitation of the Absolute</h3>
              <span class="lore-badge lore-badge-gold">Metaphysical Origin</span>
            </div>
            <p>In the twilight of the Primal Era, the continent of Veridia was not ruled by mortals, but sustained by a single, colossal scaffold of divine will: the Crown Monolith. It was no mere ornament of gold, but a metaphysical nexus anchored to the world's axis, ensuring the continuity of physics, flesh, and life.</p>
            <p>The "Fall" occurred when the dynastic patriarchs attempted to pry the Crown from the crust of the earth to fuse it into their own souls: the artifact shattered into ten sentient shards.</p>
            
            <div class="lore-callout">
              <div class="lore-callout-title">The Crown Bond</div>
              <p><strong>The Crown Bond:</strong> Each of the 10 Commanders bears one of these shards fused directly into their cranium or grafted into their chest. They do not merely lead armies: they project them.</p>
            </div>

            <div class="lore-callout blood">
              <div class="lore-callout-title">Dissolution (Victory Condition)</div>
              <p><strong>Dissolution (Victory Condition):</strong> Troops on the battlefield are not ordinary conscripts, but shells of clay, flesh, and metal held together solely by the radiant aura of their Commander's Crown. If the Commander falls decapitated, the tether collapses instantly: footmen dissolve into ash and empty armor, constructs shut down like suffocated lanterns. The death of the King is the instantaneous end of reality for all who serve him.</p>
            </div>
          </article>

          <!-- II. The Two-Faced Blood: The Law of Slaughter and Debt -->
          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">🩸 II. The Two-Faced Blood: The Law of Slaughter and Debt</h3>
              <span class="lore-badge lore-badge-crimson">Primal Currency</span>
            </div>
            <p>Blood in CROWNFALL is not merely biological fluid; it is the primal currency of the Rift, the open wound in the fabric of the world that perpetually hungers for the tribute of violence. When a blade severs a throat, blood vaporizes into drops of luminescent ichor obeying two opposing ancestral laws:</p>

            <div class="lore-grid-2col">
              <div class="lore-callout blood">
                <div class="lore-callout-title">2 Drops to the Slayer (The Predator's Extortion)</div>
                <p><strong>2 Drops to the Slayer (The Predator's Extortion):</strong> Kinetic violence tears away the victim's residual life force. The striker absorbs this violent surge: the dark adrenaline of butchery, an immediate feast rewarding tactical aggression and enabling the victorious Commander to fuel assault spells.</p>
              </div>
              <div class="lore-callout">
                <div class="lore-callout-title">1 Drop to the Victim (The Debt of Mourning - Anti-Snowball)</div>
                <p><strong>1 Drop to the Victim (The Debt of Mourning - Anti-Snowball):</strong> Before the vital tether dissolves, the dying breath acts as a curse and anathema. By ontological law of the shattered realm, every sacrifice incurs a blood debt upon the universe: the victim yields their final breath to their disgraced Commander. It is not mercy; it is fuel for vengeance. The more your front line is slaughtered, the greater the pressure of compressed blood within your grimoire, ready to unleash retribution upon those who dared push too far.</p>
              </div>
            </div>
          </article>

          <!-- III. The Soils of Judgment: The 8x8 Battlefield and Ancestral Altars -->
          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">🏛️ III. The Soils of Judgment: The 8x8 Battlefield and Ancestral Altars</h3>
              <span class="lore-badge lore-badge-cyan">Crystallized Vectors</span>
            </div>
            <p>The battlefield is no ordinary plain: it is a Soil of Judgment, a tectonic fault where the laws of physics crystallized into rigid vectors following the cataclysm. Invisible yet impassable rifts crisscross the ground, compelling matter to move only along orthogonal axes, diagonals, or right-angle vectors (the tension of the "L-leap").</p>

            <div class="lore-callout">
              <div class="lore-callout-title">Altars</div>
              <p><strong>Altars:</strong> The exposed roots of the pre-cataclysm world. Indestructible monolithic pillars jutting from the earth like vertebrae of a buried god. They obstruct line of sight and movement. They do not grant passive power; they act as geological valves. Only the physical presence of a sentient body on an adjacent tile can channel the telluric veins below, pumping Territorial Mana (Stone, Iron, Blood, Resonance) directly into the Grimoire's pages.</p>
            </div>

            <div class="lore-callout">
              <div class="lore-callout-title">Shells and the Grimoire (WYSIWYG)</div>
              <p><strong>Shells and the Grimoire (WYSIWYG):</strong> The Commander holds dormant simulacra along the board perimeter (physical miniatures off-board). Cards in the deck are Echoes of Will: mnemonic formulas that, fueled by altar mana, breathe martial soul into a shell and compel it onto the checkered soil. If the shell is not waiting at the board edge, magic finds no vessel to inhabit.</p>
            </div>
          </article>
        </section>

        <!-- 2. THE ENGINE OF CONFLICT: THE LAW OF CRITICAL MASS -->
        <section class="lore-section" id="lore-motore">
          <div class="lore-section-header">
            <div class="lore-section-num">2</div>
            <h2 class="lore-section-title">THE ENGINE OF CONFLICT: THE LAW OF CRITICAL MASS</h2>
          </div>

          <article class="lore-card">
            <p>When the Crown Monolith shattered on the day of the Fall, it did not merely break into ten pieces: it began to bleed dry.</p>
            <p>The realm of Veridia entered an inexorable spiral of thermodynamic and spiritual decay known as <strong>The Subtraction</strong>. Without the central Monolith acting as a universal generator, reality itself is steadily dissolving. Pieces on the board — footmen, fortifications, even the flesh of the Commanders — are unstable shells that, left unanchored, crumble within a few moons into gray dust and silence.</p>
            <p>Surviving humanity is no longer born of the womb; it is summoned and forged through vessels of slate and flesh bound to the blood of the Five Primal Heirs.</p>

            <div class="lore-callout">
              <div class="lore-callout-title">Only two methods exist to forestall dissolution and feed one's Crown shard:</div>
              <ol style="margin-left: 20px; margin-top: 6px;">
                <li><strong>Absorb Territorial Mana</strong> (draining the soils through consecrated Altars).</li>
                <li><strong>Consume External Shards</strong> (tearing the Crown fragment from the cranium of a rival Commander).</li>
              </ol>
            </div>

            <div class="lore-callout blood">
              <h3 class="lore-subhead" style="margin-top: 0; color: #ff7675;">The Logic of Decapitation</h3>
              <p>An isolated Crown shard is like a dying ember. But if a Commander decapitates another and reabsorbs their shard, their Crown doubles in mass, drawing ever closer to the critical threshold of Recreation.</p>
              <p>This is no war of territorial conquest: it is a desperate zero-sum race. Whoever first gathers the required threshold of shards (or stands as the last survivor) will command sufficient energetic mass to rewrite the world's physical laws as the sole Architect of reality. The fallen will not simply die: they will be erased from the memory of time.</p>
            </div>

            <div class="lore-callout">
              <h3 class="lore-subhead" style="margin-top: 0;">The Ultimate End: Architecture and the Demiurge</h3>
              <p>The ultimate goal is encapsulated in a single word: <strong>The Architecture</strong>.</p>
              <p>Whoever exterminates their rivals, gathers all scattered shards, and reforges the Crown Monolith earns the power of the <strong>Demiurge</strong>: resetting the code of reality to rewrite it from nothingness.</p>
              <p>The victor ascends the Throne of Ash, welds the shards together, and imposes their personal ontological design:</p>
              <ul style="margin-left: 20px; margin-top: 6px;">
                <li>Should <strong>Aurelius</strong> prevail, the new dawn will be a silent, geometric theocracy of stone, devoid of passion and blood.</li>
                <li>Should <strong>Malakor</strong> triumph, the cosmos will become an eternal forge where every atom burns with inextinguishable fire.</li>
              </ul>
            </div>

            <div class="lore-callout">
              <h3 class="lore-subhead" style="margin-top: 0;">The Narrative Metagame</h3>
              <p>Every match is not an isolated skirmish, but a historical trial. Every era constructed by the ten Commanders contained a fatal architectural flaw, a calculation error that bred rifts, new horrors, and dissenting factions, throwing open the gates to future expansions.</p>
            </div>
          </article>
        </section>

        <!-- 3. SET α: THE FRACTURING OF THE FIVE -->
        <section class="lore-section" id="lore-set0">
          <div class="lore-section-header">
            <div class="lore-section-num">3</div>
            <h2 class="lore-section-title">SET α: THE FRACTURING OF THE FIVE</h2>
          </div>

          <article class="lore-card">
            <p>The five Commanders of Set α were the five generals seated at the high council when the Monolith fell. Each claimed a shard of that pristine substance and drove it into their own body to withstand oblivion.</p>

            <h3 class="lore-subhead">The Web of Relations (The 5 Founding Factions)</h3>
            <p style="font-size: 0.9rem; color: #a4b0be;">Interactive nexus of primordial tensions between the five founding houses of Set α:</p>

            <!-- VISUAL NEXUS MAP -->
            <div class="lore-relations-nexus">
              <div class="lore-nexus-node ferro">
                <div style="font-size: 1.5rem;">🛡️</div>
                <div class="lore-nexus-name">Valeria</div>
                <span class="lore-faction-tag" style="background:#2980b9;">Iron</span>
                <div class="lore-nexus-role">Defensive Bulwark</div>
              </div>
              <div class="lore-nexus-node marea">
                <div style="font-size: 1.5rem;">🌊</div>
                <div class="lore-nexus-name">Vespera</div>
                <span class="lore-faction-tag" style="background:#0984e3;">Tide</span>
                <div class="lore-nexus-role">Kinetic Control</div>
              </div>
              <div class="lore-nexus-node silenzio">
                <div style="font-size: 1.5rem;">⚖️</div>
                <div class="lore-nexus-name">Aurelius</div>
                <span class="lore-faction-tag" style="background:#d4af37; color:#000;">Silence</span>
                <div class="lore-nexus-role">Inquisition & Mana</div>
              </div>
              <div class="lore-nexus-node ceneri">
                <div style="font-size: 1.5rem;">💀</div>
                <div class="lore-nexus-name">Malakor</div>
                <span class="lore-faction-tag" style="background:#c0392b;">Ashes</span>
                <div class="lore-nexus-role">Carnage & Blood</div>
              </div>
              <div class="lore-nexus-node forgia">
                <div style="font-size: 1.5rem;">⚒️</div>
                <div class="lore-nexus-name">Vulkan</div>
                <span class="lore-faction-tag" style="background:#e67e22;">Forge</span>
                <div class="lore-nexus-role">Creation & Altars</div>
              </div>
            </div>

            <!-- DUEL CARDS -->
            <div class="lore-relations-grid">
              <!-- Valeria vs Vespera -->
              <div class="lore-duel-card rivalry">
                <div class="lore-duel-header">
                  <div class="lore-duel-combatants">
                    <span>🛡️ Valeria of the Bastion</span>
                    <span class="lore-duel-vs">RIVALRY</span>
                    <span>🌊 Vespera of the Tides</span>
                  </div>
                  <div class="lore-duel-theme">Duty vs Abandonment</div>
                </div>
                <div class="lore-duel-desc">
                  <p><strong>Valeria vs Vespera (Duty vs Abandonment):</strong> Vespera was once Valeria's first shield. When the black tide overwhelmed the southern shores, Vespera raised the sluice gates, drowning three cities to preserve herself and embrace the shard of the abyss. To Valeria, Vespera is the living dishonor of martial duty.</p>
                </div>
              </div>

              <!-- Aurelius vs Malakor -->
              <div class="lore-duel-card rivalry">
                <div class="lore-duel-header">
                  <div class="lore-duel-combatants">
                    <span>⚖️ Aurelius the Righteous</span>
                    <span class="lore-duel-vs">FANATICISM vs HERESY</span>
                    <span>💀 Malakor of the Pyre</span>
                  </div>
                  <div class="lore-duel-theme">The Cleaver vs The Plague</div>
                </div>
                <div class="lore-duel-desc">
                  <p><strong>Aurelius vs Malakor (The Cleaver vs The Plague):</strong> Aurelius views Malakor as a rabid beast desecrating corpses. Malakor views Aurelius as a walking cadaver who refuses to accept that the universe is burning and demands to be fed.</p>
                </div>
              </div>

              <!-- Malakor vs Vulkan -->
              <div class="lore-duel-card rivalry">
                <div class="lore-duel-header">
                  <div class="lore-duel-combatants">
                    <span>💀 Malakor of the Pyre</span>
                    <span class="lore-duel-vs">DESTRUCTION vs FORGE</span>
                    <span>⚒️ Vulkan the Smith</span>
                  </div>
                  <div class="lore-duel-theme">The Wildfire vs The Crucible</div>
                </div>
                <div class="lore-duel-desc">
                  <p><strong>Malakor vs Vulkan (The Wildfire vs The Crucible):</strong> Vulkan forges altars and frames to give shape to chaos; Malakor tramples Vulkan's monuments solely to turn them into burning embers and shrapnel to hurl at his foes.</p>
                </div>
              </div>

              <!-- Valeria vs Vulkan -->
              <div class="lore-duel-card alliance">
                <div class="lore-duel-header">
                  <div class="lore-duel-combatants">
                    <span>🛡️ Valeria of the Bastion</span>
                    <span class="lore-duel-vs peace">BITTER TRUCE</span>
                    <span>⚒️ Vulkan the Smith</span>
                  </div>
                  <div class="lore-duel-theme">The Indebted Steel</div>
                </div>
                <div class="lore-duel-desc">
                  <p><strong>Valeria vs Vulkan (The Indebted Steel):</strong> The only uneasy truce. Vulkan forged the plate armor of Valeria's Bastion prior to the Fall. A grim respect endures between them: both know that one day, one will have to unmake the armor of the other.</p>
                </div>
              </div>
            </div>

            <h3 class="lore-subhead" style="margin-top: 18px;">The Five Set α Commanders</h3>

            <div class="lore-grid-commanders">
              <!-- Valeria -->
              <div class="lore-commander-box set-alpha">
                <div class="lore-comm-title">🛡️ 1. Valeria of the Bastion</div>
                <div class="lore-attr-list">
                  <div class="lore-attr-item"><strong>Tactical Role:</strong> Defensive Wall (Tank / Protection).</div>
                  <div class="lore-attr-item"><strong>Key Mechanic:</strong> Living Bastion. Orthogonally adjacent allies take -1 damage. When charging, shatters enemy formations.</div>
                  <div class="lore-attr-item"><strong>Movement:</strong> Orthogonal (Rook).</div>
                  <div class="lore-attr-item"><strong>Shard:</strong> The Crown of Three Gates (three steel plates fused into her ribs and sternum).</div>
                </div>
              </div>

              <!-- Malakor -->
              <div class="lore-commander-box set-alpha">
                <div class="lore-comm-title">💀 2. Malakor of the Pyre</div>
                <div class="lore-attr-list">
                  <div class="lore-attr-item"><strong>Tactical Role:</strong> Frenzied Assailant (Pure Aggro).</div>
                  <div class="lore-attr-item"><strong>Key Mechanic:</strong> Ash Scavenger. Steps on Blood tokens to gain bonus strides or unleash area flurries.</div>
                  <div class="lore-attr-item"><strong>Movement:</strong> Omnidirectional 1 tile (King).</div>
                  <div class="lore-attr-item"><strong>Shard:</strong> The Slag Fang (a horn of white-hot iron driven into the nape, leaking molten iron down the spine).</div>
                </div>
              </div>

              <!-- Vespera -->
              <div class="lore-commander-box set-alpha">
                <div class="lore-comm-title">🌊 3. Vespera of the Tides</div>
                <div class="lore-attr-list">
                  <div class="lore-attr-item"><strong>Tactical Role:</strong> The Puppeteer (Board Control).</div>
                  <div class="lore-attr-item"><strong>Key Mechanic:</strong> Ebb and Flow. Pulls or pushes enemy pieces along diagonal lines, slamming them into walls and Altars.</div>
                  <div class="lore-attr-item"><strong>Movement:</strong> Diagonal (Bishop).</div>
                  <div class="lore-attr-item"><strong>Shard:</strong> The Abyssal Torc (a ring of cold obsidian clamped around her throat, depriving her of speech).</div>
                </div>
              </div>

              <!-- Aurelius -->
              <div class="lore-commander-box set-alpha">
                <div class="lore-comm-title">⚖️ 4. Aurelius the Righteous</div>
                <div class="lore-attr-list">
                  <div class="lore-attr-item"><strong>Tactical Role:</strong> The Inquisitor (Anti-Magic / Retribution).</div>
                  <div class="lore-attr-item"><strong>Key Mechanic:</strong> Lead Silence. Nullifies enemy blood activation on adjacent tiles; drains opponent's mana.</div>
                  <div class="lore-attr-item"><strong>Movement:</strong> Orthogonal 2 tiles.</div>
                  <div class="lore-attr-item"><strong>Shard:</strong> The Seal of Sight / Crown of Blind Ash (waxed silver bandages hammered directly over the eye sockets).</div>
                </div>
              </div>

              <!-- Vulkan -->
              <div class="lore-commander-box set-alpha">
                <div class="lore-comm-title">⚒️ 5. Vulkan the Smith</div>
                <div class="lore-attr-list">
                  <div class="lore-attr-item"><strong>Tactical Role:</strong> The Architect (Sacrifice and Rebirth).</div>
                  <div class="lore-attr-item"><strong>Key Mechanic:</strong> Lithic Reforging. Demolishes occupied Altars to restore maximum HP or animate Slate Golems.</div>
                  <div class="lore-attr-item"><strong>Movement:</strong> Orthogonal 1 / L-Leap.</div>
                  <div class="lore-attr-item"><strong>Shard:</strong> The Anvil Heart (a living basalt plate embedded in his ribcage).</div>
                </div>
              </div>
            </div>
          </article>
        </section>

        <!-- 4. DOCTRINAL CONFRONTATION: AURELIUS VS MALAKOR -->
        <section class="lore-section" id="lore-dottrina">
          <div class="lore-section-header">
            <div class="lore-section-num">4</div>
            <h2 class="lore-section-title">DOCTRINAL CONFRONTATION: AURELIUS VS MALAKOR</h2>
          </div>

          <article class="lore-card">
            <p>The conflict between Aurelius and Malakor is a schism over the very nature of Veridia's wound. To Aurelius, Blood is a corrupting blight that warps the geometry of creation (The Order of the Blind Glass preaches ritual sterilization to reduce reality to pure obedience). To Malakor (The Martyrs of the Ember), Blood is the sole primordial combustible: the Rift must be fed until it triggers a final, cleansing conflagration.</p>

            <h3 class="lore-subhead">Miniature Anatomy</h3>

            <div class="lore-table-wrap">
              <table class="lore-table">
                <thead>
                  <tr>
                    <th>Detail</th>
                    <th>Aurelius the Righteous (40mm Base)</th>
                    <th>Malakor of the Pyre (40mm Base)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Tactical Pose</strong></td>
                    <td>Static, hieratic, rooted upon a cracked marble plinth. Execution greatsword planted two-handed into the soil.</td>
                    <td>Bent, lunging forward in a sprint. Sacrificial axe in one hand, the other clawing through the mud.</td>
                  </tr>
                  <tr>
                    <td><strong>Materials & Texture</strong></td>
                    <td>Angular plate armor without filigree, tight mail shirt, waxed linen blindfold bound over the eyes.</td>
                    <td>Crude rusted iron plates riveted hot with searing chains; raw, scarred skin seared by embers.</td>
                  </tr>
                  <tr>
                    <td><strong>Crown Symbol</strong></td>
                    <td>Matte silver rays radiating from the nape to form an austere, rigid mandorla.</td>
                    <td>Asymmetric horns of warped scrap iron with black smoke congealed in resin.</td>
                  </tr>
                  <tr>
                    <td><strong>Soil Effect</strong></td>
                    <td>Cracked earth, stripped of vegetation, stained in sterile ash-gray.</td>
                    <td>Boiling pools of blood with incandescent slag rendered in thermal contrast.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 class="lore-subhead" style="margin-top: 14px;">Spellbook Cards</h3>

            <div class="lore-cards-grid">
              <!-- Aurelius: Judge's Liturgy -->
              <div class="lore-grimoire-box aurelius">
                <div class="lore-grimoire-head">
                  <div class="lore-grimoire-name">Aurelius: Judge's Liturgy</div>
                  <div class="lore-grimoire-meta">Cost: 2 Stone Mana | Spell</div>
                </div>
                <div class="lore-grimoire-desc">Remove up to 2 Blood tokens adjacent to Aurelius. The controller of the target tile cannot activate movement abilities until the end of the next turn.</div>
                <div class="lore-flavor-text">
                  <blockquote>"Flesh screeches to beg for mercy. Lead remains silent and remits all sin."</blockquote>
                  — Epistles of the Sealed Wax
                </div>
              </div>

              <!-- Aurelius: Eyeless Sentinel -->
              <div class="lore-grimoire-box aurelius">
                <div class="lore-grimoire-head">
                  <div class="lore-grimoire-name">Aurelius: Eyeless Sentinel</div>
                  <div class="lore-grimoire-meta">Cost: 3 Iron Mana | Shell: Heavy Footman</div>
                </div>
                <div class="lore-grimoire-desc">Movement: Orthogonal 1. Generates no Blood for the slayer if destroyed by a frontal attack.</div>
                <div class="lore-flavor-text">
                  <blockquote>"Their helms bear no visors. They perceive the soil solely through the voice of their King, and know no fear of the void."</blockquote>
                </div>
              </div>

              <!-- Malakor: Slag Cannibalism -->
              <div class="lore-grimoire-box malakor">
                <div class="lore-grimoire-head">
                  <div class="lore-grimoire-name">Malakor: Slag Cannibalism</div>
                  <div class="lore-grimoire-meta">Cost: 1 Blood | Reaction</div>
                </div>
                <div class="lore-grimoire-desc">Triggers when an allied piece is destroyed within 2 tiles. Malakor consumes the victim's Blood token: move Malakor 1 tile in any direction and deal 1 damage to the nearest enemy piece.</div>
                <div class="lore-flavor-text">
                  <blockquote>"Shed no tears over the martyr. Drink his smoke before the gale scatters it."</blockquote>
                  — Malakor, at the dawn of the Ebony Soil
                </div>
              </div>

              <!-- Malakor: Furnace Reaper -->
              <div class="lore-grimoire-box malakor">
                <div class="lore-grimoire-head">
                  <div class="lore-grimoire-name">Malakor: Furnace Reaper</div>
                  <div class="lore-grimoire-meta">Cost: 2 Blood, 1 Blood Mana | Shell: Flayed Knight</div>
                </div>
                <div class="lore-grimoire-desc">Movement: L-Leap. If it finishes its move on a tile with Blood tokens, gains Area Cleave.</div>
                <div class="lore-flavor-text">
                  <blockquote>"They excised their own sinews to weave braided brass wire in their stead. They leap walls not by grace, but by sheer kinetic violence."</blockquote>
                </div>
              </div>
            </div>
          </article>
        </section>

        <!-- 5. THE COMMON SHELLS KIT & ALTARS -->
        <section class="lore-section" id="lore-gusci-altari">
          <div class="lore-section-header">
            <div class="lore-section-num">5</div>
            <h2 class="lore-section-title">THE COMMON SHELLS KIT & ALTARS</h2>
          </div>

          <article class="lore-card">
            <h3 class="lore-subhead">The Three Archetypal Common Shells (WYSIWYG)</h3>

            <div class="lore-grid-3col">
              <!-- Ash Phalanx -->
              <div class="lore-grimoire-box">
                <div class="lore-grimoire-head">
                  <div class="lore-grimoire-name">⚔️ 1. The Ash Phalanx (The Footman)</div>
                </div>
                <div class="lore-grimoire-desc">
                  <ul style="margin-left: 18px;">
                    <li><strong>Movement:</strong> 1 tile forward; strikes only along forward diagonals.</li>
                    <li><strong>Mechanic:</strong> When advancing shoulder-to-shoulder in pairs, blocks passage to any enemy piece.</li>
                  </ul>
                </div>
                <div class="lore-flavor-text">
                  <strong>Flavor Text:</strong> <em>"They have no eyes to look backward. Only an oath branded across their knuckles and iron thick enough to delay the inevitable."</em>
                </div>
              </div>

              <!-- Slate Squire -->
              <div class="lore-grimoire-box">
                <div class="lore-grimoire-head">
                  <div class="lore-grimoire-name">🛡️ 2. The Slate Squire (The Altar Guard)</div>
                </div>
                <div class="lore-grimoire-desc">
                  <ul style="margin-left: 18px;">
                    <li><strong>Movement:</strong> Orthogonal 1 tile.</li>
                    <li><strong>Mechanic:</strong> If it ends its turn adjacent to an Altar, generates +1 bonus Mana for the Commander.</li>
                  </ul>
                </div>
                <div class="lore-flavor-text">
                  <strong>Flavor Text:</strong> <em>"They press their brow against the cold stone, listening to its pulse. When they rise, liquid iron drips from their veins."</em>
                </div>
              </div>

              <!-- Rift Crossbowman -->
              <div class="lore-grimoire-box">
                <div class="lore-grimoire-head">
                  <div class="lore-grimoire-name">🏹 3. The Rift Crossbowman (The Ranged Unit)</div>
                </div>
                <div class="lore-grimoire-desc">
                  <ul style="margin-left: 18px;">
                    <li><strong>Movement:</strong> 1 tile. <strong>Range:</strong> 3 orthogonal tiles in an unobstructed straight line.</li>
                    <li><strong>Mechanic:</strong> If it does not move during its turn, its shot pierces through first armor and inflicts bleeding.</li>
                  </ul>
                </div>
                <div class="lore-flavor-text">
                  <strong>Flavor Text:</strong> <em>"Aiming across the Soils is a geometric discipline: you calculate not the wind, but the curvature of the target's guilt."</em>
                </div>
              </div>
            </div>

            <!-- CARD DB SHOWCASE -->
            <div class="lore-db-showcase">
              <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px;">
                <h4 style="font-family: 'Cinzel', serif; color: var(--gold-primary); font-size: 1.05rem; margin: 0;">The Basic Troop Arsenal in the Grimoire (Card DB)</h4>
                <span class="lore-badge lore-badge-gold">Standard Military Catalog</span>
              </div>
              <p style="font-size: 0.88rem; color: #a4b0be; margin: 0;">Beyond the oral archetypes, the legions of Veridia deploy common shells forged within the base catalog:</p>
              
              <div class="lore-db-grid">
                <div class="lore-db-item">
                  <div class="lore-db-item-header"><span>Conscript Recruit</span> <span>1 Mana | 2/2</span></div>
                  <div>Frontline skirmisher. Sacrificial infantry sent forward to absorb the opening enemy surge.</div>
                </div>
                <div class="lore-db-item">
                  <div class="lore-db-item-header"><span>Battered Squire</span> <span>1 Mana | 1/3</span></div>
                  <div>Heavy frontline shield; absorbs charging impacts to protect consecrated Altars.</div>
                </div>
                <div class="lore-db-item">
                  <div class="lore-db-item-header"><span>Stray Hound</span> <span>1 Mana | 2/1</span></div>
                  <div>Fast 1-Mana predator. Deployed to contest tiles and claim spilled Blood drops.</div>
                </div>
                <div class="lore-db-item">
                  <div class="lore-db-item-header"><span>Veteran Mercenary</span> <span>2 Mana | 2/4</span></div>
                  <div>Backbone of vanguard formations; resilient to cleaves and direct spellcraft.</div>
                </div>
                <div class="lore-db-item">
                  <div class="lore-db-item-header"><span>Blind Javeliner</span> <span>2 Mana | 2/2</span></div>
                  <div>Orthogonal marksman with range 2. Hurls javelins tracing the weight of trampled iron.</div>
                </div>
                <div class="lore-db-item">
                  <div class="lore-db-item-header"><span>Crypt Scout</span> <span>1 Mana | 1/2</span></div>
                  <div>Nimble infiltrator designed to flank along unguarded perimeters.</div>
                </div>
              </div>
            </div>

            <!-- FOUR FOUNDING ALTARS -->
            <h3 class="lore-subhead" style="margin-top: 18px;">The Four Founding Lithic Altars</h3>

            <div class="lore-altars-grid">
              <!-- Stone -->
              <div class="lore-altar-card">
                <div class="lore-altar-title">🏛️ Stone Altar (Stability)</div>
                <div style="font-size: 0.88rem; color: #cdd3e6;"><strong>Stone Altar (Stability):</strong> Holding this Altar fortifies troops, reducing damage taken by those guarding the front lines.</div>
              </div>

              <!-- Iron -->
              <div class="lore-altar-card">
                <div class="lore-altar-title">⚙️ Iron Altar (Offense)</div>
                <div style="font-size: 0.88rem; color: #cdd3e6;"><strong>Iron Altar (Offense):</strong> Converts telluric energy into kinetic force, granting assault cards and enhanced push ranges.</div>
              </div>

              <!-- Blood -->
              <div class="lore-altar-card">
                <div class="lore-altar-title">🩸 Blood Altar (Transmutation)</div>
                <div style="font-size: 0.88rem; color: #cdd3e6;"><strong>Blood Altar (Transmutation):</strong> Allows sacrificing Commander HP to draw cards or generate immediate Blood tokens.</div>
              </div>

              <!-- Resonance -->
              <div class="lore-altar-card">
                <div class="lore-altar-title">🌀 Resonance Altar (Kinetics)</div>
                <div style="font-size: 0.88rem; color: #cdd3e6;"><strong>Resonance Altar (Kinetics):</strong> Spatial fold nexus; enables surprise piece translations or position swaps between two allies.</div>
              </div>
            </div>

            <!-- EXPANDED ECOLOGY -->
            <div class="lore-db-showcase">
              <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px;">
                <h4 style="font-family: 'Cinzel', serif; color: var(--gold-primary); font-size: 1.05rem; margin: 0;">Expanded Faction Altar Ecology (Set α & Set β)</h4>
                <span class="lore-badge lore-badge-cyan">50+ Unique Monoliths in Card DB</span>
              </div>
              <p style="font-size: 0.88rem; color: #a4b0be; margin: 0;">Following the shattering of the Crown, the bedrock of the Soils specialized into faction-aligned telluric monoliths:</p>

              <div class="lore-db-grid">
                <div class="lore-db-item" style="border-top: 2px solid #74b9ff;">
                  <div class="lore-db-item-header"><span>Iron Altars</span> <span class="lore-faction-tag" style="background:#2980b9;">Iron</span></div>
                  <div><em>Black Granite Monolith, Obsidian Fissure, Harpoon Spire, Molten Plate Wall, Knight's Redoubt.</em> Specialized in steel defense, unit anchoring, and flanking immunity.</div>
                </div>

                <div class="lore-db-item" style="border-top: 2px solid #ff7675;">
                  <div class="lore-db-item-header"><span>Ashes Altars</span> <span class="lore-faction-tag" style="background:#c0392b;">Ashes</span></div>
                  <div><em>Putrescent Graveyard, Broodmother's Nest, Pitch Cauldron, Altar of Worms, Bone Barrow.</em> Turns fallen ground into necrotic traps and yields immediate Blood upon sacrifice.</div>
                </div>

                <div class="lore-db-item" style="border-top: 2px solid #00e5ff;">
                  <div class="lore-db-item-header"><span>Tide Altars</span> <span class="lore-faction-tag" style="background:#0984e3;">Tide</span></div>
                  <div><em>Eye of the Maelstrom, Stable Singularity, Tidal Beacon, Refraction Barrier, Conduit of Kaelen.</em> Gravitational curvature: pulls or pushes enemies and amplifies missile range.</div>
                </div>

                <div class="lore-db-item" style="border-top: 2px solid #f5cd79;">
                  <div class="lore-db-item-header"><span>Silence Altars</span> <span class="lore-faction-tag" style="background:#d4af37; color:#000;">Silence</span></div>
                  <div><em>Seal of the Law, Judgment Cell, Stone Tithe, Pillar of the Inquisition, Barred Cathedral.</em> Imposes tariff sanctions on enemy mana, silences rival Rites, and penalizes blood hoarding.</div>
                </div>

                <div class="lore-db-item" style="border-top: 2px solid #e17055;">
                  <div class="lore-db-item-header"><span>Forge Altars</span> <span class="lore-faction-tag" style="background:#e67e22;">Forge</span></div>
                  <div><em>Living Magma Crucible, Molten Slag Vat, Fissure Anvil, Searing Slag Wall.</em> Awakens automatons, augments ATK, and detonates lava bursts upon destruction.</div>
                </div>

                <div class="lore-db-item" style="border-top: 2px solid #a4b0be;">
                  <div class="lore-db-item-header"><span>Fracture Monoliths</span> <span class="lore-faction-tag" style="background:#57606f;">Neutral</span></div>
                  <div><em>Fracture Monolith (+2 Mana), Black Obsidian Altar (Damage Reflection), War Beacon, Dug Trench, Altar of Bloodletting.</em> Ancient ruins granting up to 2 Mana per turn at severe physical drawbacks.</div>
                </div>
              </div>
            </div>
          </article>
        </section>

        <!-- 6. SET β: HEIRS OF SECESSION -->
        <section class="lore-section" id="lore-secessione">
          <div class="lore-section-header">
            <div class="lore-section-num">6</div>
            <h2 class="lore-section-title">SET β: HEIRS OF SECESSION</h2>
          </div>

          <article class="lore-card">
            <p>While the five founders bled each other dry across primary soils, the pressure of blood within the earth ruptured the seals of outer provinces and subterranean vaults. The secessionists emerge to feast on the weakened founders in <strong>Set β</strong>.</p>

            <div class="lore-grid-commanders">
              <!-- Garek -->
              <div class="lore-commander-box set-beta">
                <div class="lore-comm-title">♞ 1. Garek the Breaker (The Border Anvil)</div>
                <div class="lore-attr-list">
                  <div class="lore-attr-item"><strong>Role:</strong> Linebreaker / L-Leap.</div>
                  <div class="lore-attr-item"><strong>Mechanic:</strong> Pins enemies upon landing, arresting their movement next turn; awakens altars into impact anvils.</div>
                  <div class="lore-attr-item"><strong>Vision:</strong> The earth must be pulverized until only those who can endure the weight of iron remain standing.</div>
                </div>
              </div>

              <!-- Morbida -->
              <div class="lore-commander-box set-beta">
                <div class="lore-comm-title">🪦 2. Morbida, the Nurse (Queen of the Barrows)</div>
                <div class="lore-attr-list">
                  <div class="lore-attr-item"><strong>Role:</strong> Spatial Necrosis & Trap Graveyards.</div>
                  <div class="lore-attr-item"><strong>Mechanic:</strong> Parasitizes dead tiles; summons Maggots that poison anyone stepping through; claims blood from her own units' demise.</div>
                  <div class="lore-attr-item"><strong>Vision:</strong> Flesh is merely composting soil for the kingdom of the worm.</div>
                </div>
              </div>

              <!-- Elyon -->
              <div class="lore-commander-box set-beta">
                <div class="lore-comm-title">🌌 3. Elyon the Wanderer (Astromancer of the Fissure)</div>
                <div class="lore-attr-list">
                  <div class="lore-attr-item"><strong>Role:</strong> Gravity Manipulation & Tactical Teleportation.</div>
                  <div class="lore-attr-item"><strong>Mechanic:</strong> Bends distance; swaps pieces across the board and inverts impact vectors.</div>
                  <div class="lore-attr-item"><strong>Vision:</strong> The world is a crumbling prism: those who cannot leap across dimensions will fall into the void.</div>
                </div>
              </div>

              <!-- Vane -->
              <div class="lore-commander-box set-beta">
                <div class="lore-comm-title">📖 4. Vane the Censor (Inquisitor of the Cold Seal)</div>
                <div class="lore-attr-list">
                  <div class="lore-attr-item"><strong>Role:</strong> Economic Interdiction & Mana Taxation.</div>
                  <div class="lore-attr-item"><strong>Mechanic:</strong> Locks enemy Altars; taxes spell casting; executes pieces that exceed allowed movement.</div>
                  <div class="lore-attr-item"><strong>Vision:</strong> Reality must be locked in a frozen archive of absolute obedience.</div>
                </div>
              </div>

              <!-- Ignis -->
              <div class="lore-commander-box set-beta">
                <div class="lore-comm-title">🌋 5. Ignis the Renegade (Black Smith of the Crater)</div>
                <div class="lore-attr-list">
                  <div class="lore-attr-item"><strong>Role:</strong> Destructive Overheating & Unstable Golems.</div>
                  <div class="lore-attr-item"><strong>Mechanic:</strong> Sacrifices maximum HP to overheat automatons; triggers magma eruptions upon death.</div>
                  <div class="lore-attr-item"><strong>Vision:</strong> If the world must perish, let it end in a blaze of incandescent slag.</div>
                </div>
              </div>
            </div>

            <!-- DUEL CARDS SET BETA -->
            <div class="lore-relations-grid" style="margin-top: 14px;">
              <!-- Garek vs Valeria -->
              <div class="lore-duel-card rivalry">
                <div class="lore-duel-header">
                  <div class="lore-duel-combatants">
                    <span>♞ Garek the Breaker</span>
                    <span class="lore-duel-vs">INSURRECTION</span>
                    <span>🛡️ Valeria of the Bastion</span>
                  </div>
                  <div class="lore-duel-theme">The Sledge vs The Shield</div>
                </div>
                <div class="lore-duel-desc">
                  <p><strong>Garek vs Valeria (The Sledge vs The Shield):</strong> Garek was Valeria's chief siege master. He abandoned the fortress walls, declaring that static defense is a coward's tomb. He returns with war sledges designed specifically to shatter Valeria's bulwarks.</p>
                </div>
              </div>

              <!-- Morbida vs Malakor -->
              <div class="lore-duel-card rivalry">
                <div class="lore-duel-header">
                  <div class="lore-duel-combatants">
                    <span>🪦 Morbida the Nurse</span>
                    <span class="lore-duel-vs">PARASITE vs PYRE</span>
                    <span>💀 Malakor of the Pyre</span>
                  </div>
                  <div class="lore-duel-theme">Rot vs Ash</div>
                </div>
                <div class="lore-duel-desc">
                  <p><strong>Morbida vs Malakor (Rot vs Ash):</strong> Malakor burns corpses to ashes; Morbida requires rotting flesh to hatch her brood. Each slain warrior is a disputed prize: ash yields no food for worms, and blight chokes the forge's fire.</p>
                </div>
              </div>

              <!-- Elyon vs Vespera -->
              <div class="lore-duel-card rivalry">
                <div class="lore-duel-header">
                  <div class="lore-duel-combatants">
                    <span>🌌 Elyon the Wanderer</span>
                    <span class="lore-duel-vs">COSMOS vs ABYSS</span>
                    <span>🌊 Vespera of the Tides</span>
                  </div>
                  <div class="lore-duel-theme">The Starlight vs The Trenches</div>
                </div>
                <div class="lore-duel-desc">
                  <p><strong>Elyon vs Vespera (The Starlight vs The Trenches):</strong> Both command kinetic force, but Elyon bends the stars above while Vespera drags all into the seabed below. Their duels twist gravity, lifting tiles and crushing soldiers against the ceiling of the world.</p>
                </div>
              </div>

              <!-- Vane vs Aurelius -->
              <div class="lore-duel-card rivalry">
                <div class="lore-duel-header">
                  <div class="lore-duel-combatants">
                    <span>📖 Vane the Censor</span>
                    <span class="lore-duel-vs">SCHISM</span>
                    <span>⚖️ Aurelius the Righteous</span>
                  </div>
                  <div class="lore-duel-theme">The Ledger vs The Sword</div>
                </div>
                <div class="lore-duel-desc">
                  <p><strong>Vane vs Aurelius (The Ledger vs The Sword):</strong> Vane considers Aurelius a crude butcher whose zeal lacks economic discipline. Aurelius views Vane as a parasitic bureaucrat who measures the divine will in ledger coins.</p>
                </div>
              </div>

              <!-- Ignis vs Vulkan -->
              <div class="lore-duel-card rivalry">
                <div class="lore-duel-header">
                  <div class="lore-duel-combatants">
                    <span>🌋 Ignis the Renegade</span>
                    <span class="lore-duel-vs">HERESY OF THE FORGE</span>
                    <span>⚒️ Vulkan the Smith</span>
                  </div>
                  <div class="lore-duel-theme">The Smelter vs The Anvil</div>
                </div>
                <div class="lore-duel-desc">
                  <p><strong>Ignis vs Vulkan (The Smelter vs The Anvil):</strong> Ignis was Vulkan's apprentice who broke the sacred seals of temperance. He seeks not to build, but to melt reality into raw magma. Vulkan forged the chains that once bound Ignis in the deep crater.</p>
                </div>
              </div>
            </div>
          </article>
        </section>

        <!-- 7. ROADMAP OF FUTURE EXPANSIONS -->
        <section class="lore-section" id="lore-roadmap">
          <div class="lore-section-header">
            <div class="lore-section-num">7</div>
            <h2 class="lore-section-title">ROADMAP OF FUTURE EXPANSIONS</h2>
          </div>

          <article class="lore-card">
            <div class="lore-grid-3col">
              <div class="lore-roadmap-card">
                <div class="lore-roadmap-badge">Set γ • Expansion 2</div>
                <h3 class="lore-roadmap-title">The Deep Heretics</h3>
                <p>Crystalline aberrations and blind entities crawling up from the bottom of the Rift, unbinding the physical vectors of the board.</p>
              </div>
              <div class="lore-roadmap-card">
                <div class="lore-roadmap-badge">Set δ • Expansion 3</div>
                <h3 class="lore-roadmap-title">The Sky Sovereigns</h3>
                <p>Floating bastions and airborne constructs that ignore ground tiles, introducing vertical air lanes and artillery bombardments.</p>
              </div>
              <div class="lore-roadmap-card">
                <div class="lore-roadmap-badge">Set ε • Expansion 4</div>
                <h3 class="lore-roadmap-title">The Primal Void</h3>
                <p>The final confrontation at the core of the Monolith. Entropy consumes the board itself, collapsing tiles into the abyss round by round.</p>
              </div>
            </div>
          </article>
        </section>

        <!-- 8. ENTRY RULE TO THE BATTLEFIELD -->
        <section class="lore-section" id="lore-regola">
          <div class="lore-section-header">
            <div class="lore-section-num">8</div>
            <h2 class="lore-section-title">ENTRY RULE TO THE BATTLEFIELD</h2>
          </div>

          <article class="lore-card">
            <div class="lore-callout blood">
              <div class="lore-callout-title">The WYSIWYG Law of Physical Manifestation</div>
              <p>A miniature cannot step onto the Soil of Judgment unless its physical shell is physically arrayed on the border bench. A card in your hand is merely an Echo: without an available vessel, no amount of Mana can summon steel to the field.</p>
            </div>
          </article>
        </section>
"""

with open('scratch/lore_en.html', 'w', encoding='utf-8') as f:
    f.write(LORE_EN_HTML.strip())
print(f'Saved lore_en.html ({len(LORE_EN_HTML)} chars)')
