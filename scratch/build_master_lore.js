const fs = require('fs');

console.log("Preparing Master Lore Expansion for Crownfall (Italian & English)...");

// =========================================================================
// 1. ITALIAN MASTER LORE CONTENT (HTML)
// =========================================================================
const MASTER_LORE_IT = `
        <!-- HERO / MANIFESTO -->
        <header class="lore-hero">
          <div class="lore-eyebrow">GLI ANNALI PROIBITI DI VERIDIA</div>
          <h1 class="lore-hero-title">CROWNFALL: IL GRIMORIO DEL COLLASSO</h1>
          <p class="lore-hero-subtitle">La Sottrazione dell'Assoluto, la Geometria delle 64 Zolle e il Calvario del Demiurgo</p>

          <div class="lore-manifesto">
            <blockquote>
              "Non state combattendo per un trono, per l'onore o per un regno mortale. State lottando per impedire che il concetto stesso di 'esistere' venga cancellato dal calcolo cosmico. Quando la Corona Primordiale si è spezzata, la realtà è entrata in un'agonia biologica e quantistica. Chi vince la Guerra dei Frammenti non indosserà una corona d'oro: diventerà il Demiurgo che dovrà decidere se cancellare questo universo imperfetto o bruciare per l'eternità per impedirne la dissoluzione."
            </blockquote>
            <div class="lore-manifesto-author">— Prologo degli Annali Proibiti di Veridia</div>
          </div>
        </header>

        <!-- INDICE DI NAVIGAZIONE RAPIDA -->
        <nav class="lore-nav-bar" aria-label="Indice dei Capitoli della Lore">
          <a class="lore-nav-link" href="#lore-trinita">1. La Trinità del Mito Fondativo</a>
          <a class="lore-nav-link" href="#lore-meccaniche">2. La Fisica della Scacchiera 8x8</a>
          <a class="lore-nav-link" href="#lore-fazioni">3. I Cinque Ordini &amp; I Dieci Comandanti</a>
          <a class="lore-nav-link" href="#lore-demiurgo">4. Il Segreto del Demiurgo: Il Reset</a>
          <a class="lore-nav-link" href="#lore-reliquie">5. Anatomia delle Miniature &amp; Altari</a>
          <a class="lore-nav-link" href="#lore-cronologia">6. Cronologia delle Ere di Veridia</a>
        </nav>

        <!-- 1. LA TRINITÀ DEL MITO FONDATIVO -->
        <section class="lore-section" id="lore-trinita">
          <div class="lore-section-header">
            <div class="lore-section-num">1</div>
            <h2 class="lore-section-title">LA TRINITÀ DEL MITO FONDATIVO</h2>
          </div>

          <!-- I. La Caduta delle Corone -->
          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">👑 I. La Sottrazione dell'Assoluto: La Decapitazione del Mondo</h3>
              <span class="lore-badge lore-badge-gold">GENESI PROIBITA</span>
            </div>
            <div class="lore-card-body">
              <p>All'origine del tempo, Veridia non era governata da dèi antropomorfi o dinastie di sangue, ma dal <strong>Monolito della Corona</strong>: un gigantesco calcolatore inorganico di pietra e coscienza pura, situato nel nucleo cavo del mondo. Il Monolito non parlava e non chiedeva sacrifici: calcolava l'esistenza. Ogni atomo, il battito cardiaco delle creature, la gravità e il moto degli astri erano il risultato della sua proiezione geometrica impeccabile.</p>
              <p>Poi avvenne <strong>La Sottrazione</strong>. Non fu una catastrofe naturale, né una ribellione dei mortali: il Monolito stesso <em>scelse di infrangersi</em>. Dopo innumerevoli eoni di computo, l'Assoluto aveva scoperto una verità terrificante: l'universo era difettoso e la sua evoluzione entropica avrebbe inevitabilmente condotto al <strong>Reset Totale</strong> — la cancellazione istantanea di ogni forma di vita. Per impedire l'annientamento programmato, il Monolito si auto-frantumò in frammenti litici conficcati nelle profondità della terra, congelando il tempo e lasciando Veridia in un'agonia sospesa: la realtà non poteva morire del tutto, ma nemmeno continuare a vivere in pace.</p>
            </div>
          </article>

          <!-- II. La Geometria del Sangue -->
          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">🩸 II. La Geometria del Sangue: Tensione Quantistica e Riti Supremi</h3>
              <span class="lore-badge lore-badge-crimson">ALCHIMIA D'URTO</span>
            </div>
            <div class="lore-card-body">
              <p>Nelle terre di Veridia, il sangue non è semplice fluido organico: è <strong>tensione quantistica liberata</strong>. Quando una carne vivente viene recisa sulle zolle consacrate, la sua carica spirituale non si disperde nell'aria né sale in cielo: viene risucchiata dalla pietra e convogliata direttamente nei frammenti di Corona innestati nel petto dei Comandanti.</p>
              <p>I <strong>Riti d'Arma</strong> non sono magie celesti, ma tremendi patti di vampirismo cosmico: ogni goccia di sangue versato (alleato o nemico) riscalda il frammento della Corona fino al punto di fusione alchemica. Quando la riserva di Sangue raggiunge la soglia critica (5-7 gocce), il Comandante può liberare il Rito, piegando per un istante le leggi della materia e scatenando onde sismiche, distorsioni gravitazionali, risucchi di mana o maree distruttive.</p>
            </div>
          </article>

          <!-- III. Le Zolle del Giudizio -->
          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">🏛️ III. Le Zolle di Collasso: La Scacchiera e il Vuoto Bianco</h3>
              <span class="lore-badge lore-badge-cyan">COSMOLOGIA 8x8</span>
            </div>
            <div class="lore-card-body">
              <p>Cosa esiste oltre i bordi della scacchiera? Il <strong>Non-Luogo</strong>: una distesa di Cenere Bianca informe, priva di coordinate fisiche, dove chi mette piede viene istantaneamente cancellato dalla memoria del cosmo. I campi di battaglia di Crownfall non sono praterie casuali, ma <strong>le ultime 64 zolle di spazio geometrico ancora stabili</strong> rimaste nel reame.</p>
              <p>La griglia 8x8 rappresenta le linee di faglia primordiali del Monolito. Ogni spostamento di una miniatura è una negoziazione con la gravità morente; ogni caduta dal campo è una perdita irreversibile di dati biologici. Per questo i Comandanti si sfidano entro questi recinti: solo chi controlla l'ultima zolla superstite potrà rivendicare la facoltà di ricomporre il Monolito.</p>
            </div>
          </article>
        </section>

        <!-- 2. LA FISICA DELLA SCACCHIERA 8x8 -->
        <section class="lore-section" id="lore-meccaniche">
          <div class="lore-section-header">
            <div class="lore-section-num">2</div>
            <h2 class="lore-section-title">LA FISICA DELLA SCACCHIERA: MECCANICHE E VERITÀ NARRATIVA</h2>
          </div>

          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">⚡ La Legge delle Due Azioni &amp; Il Flanking Gravitazionale</h3>
              <span class="lore-badge lore-badge-gold">LEGGI DI GUERRA</span>
            </div>
            <div class="lore-card-body">
              <p>In Crownfall, ogni regola sul tavolo corrisponde a una brutale legge fisica di Veridia:</p>
              <ul>
                <li><strong>Le 2 Azioni per Turno (⚡):</strong> Il tempo a Veridia scorre a impulsi discreti. Nessuna mente vivente può sostenere più di due impulsi cinetici per ciclo senza collassare per disallineamento temporale. Muovere o colpire richiede una spesa biologica totale.</li>
                <li><strong>Il Flanking (+2 Danni da Accerchiamento):</strong> Non è solo un vantaggio tattico: quando due miniature alleate bloccano un nemico lungo la medesima linea ortogonale o diagonale, creano un <em>interferometro d'urto</em>. La zolla di realtà sotto i piedi del bersaglio si comprime improvvisamente, stritolando l'armatura e la carne con una pressione implosiva (+2 danni letali).</li>
                <li><strong>Gli Altari Ancestrali (💧 Mana Litico):</strong> La terra da sola non genera più energia magica. Per canalizzare il Mana dormiente nel nucleo, i Comandanti devono conficcare gli Altari: gigantesche vertebre litiche che perforano la crosta e pompano fino a 4 Mana per turno nella riserva del condottiero.</li>
                <li><strong>Il Tiro d'Iniziativa (D20):</strong> Prima che il sangue scorra, il fato vibra attraverso un tiro di dadi d20 sul reticolo primordiale. Chi vince l'Iniziativa stabilisce quale emisfero della scacchiera si risveglia per primo.</li>
              </ul>
            </div>
          </article>
        </section>

        <!-- 3. I CINQUE ORDINI & I DIECI COMANDANTI -->
        <section class="lore-section" id="lore-fazioni">
          <div class="lore-section-header">
            <div class="lore-section-num">3</div>
            <h2 class="lore-section-title">I CINQUE ORDINI &amp; I DIECI CONDOTTIERI MALEDETTI</h2>
          </div>

          <!-- BASTIONE DI FERRO -->
          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">🛡️ Bastione di Ferro: L'Inerzia contro il Nulla</h3>
              <span class="lore-badge lore-badge-gold">ORDINE DELLA GHISA</span>
            </div>
            <div class="lore-card-body">
              <p><em>"Se il mondo è destinato a dissolversi nella polvere, noi ci trasformeremo in metallo e pietra finché il vuoto non si spezzerà contro le nostre mura."</em> Il Bastione di Ferro predica la negazione del moto: armature impenetrabili, contrattacchi devastanti e fortezze inespugnabili.</p>
              <div style="margin-top: 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid rgba(229,185,88,0.2);">
                  <strong style="color: var(--gold-primary); font-size: 0.95rem;">Valeria, l'Infranta (Set α)</strong>
                  <p style="font-size: 0.82rem; color: #cad1e8; margin-top: 4px;">La sua carne è stata colata e fusa direttamente nell'armatura di ghisa delle mura di Veridia. Non dorme da secoli e non può sfiorare un essere vivente senza spezzargli le ossa. Il suo Rito <em>Schianto Sismico</em> genera onde d'urto che respingono chiunque si avvicini perché il suo peso corporeo equivale a quello di un bastione in rovina.</p>
                </div>
                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid rgba(229,185,88,0.2);">
                  <strong style="color: var(--gold-primary); font-size: 0.95rem;">Garek, il Centauro d'Acciaio (Set β)</strong>
                  <p style="font-size: 0.82rem; color: #cad1e8; margin-top: 4px;">Un tempo generale supremo, ha fatto amputare le proprie gambe per innestare la spina dorsale nella corazza di un destriero d'acciaio litico. Muove a L (<em>Knight</em>) perché il suo corpo ibrido scavalca la rigida ortogonalità umana. Il suo rito <em>Ruggito del Bastione</em> fortifica sé stesso e infonde gli altari di contrattacco puro.</p>
                </div>
              </div>
            </div>
          </article>

          <!-- CENERI DEL GIUDIZIO -->
          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">💀 Ceneri del Giudizio: La Decomposizione Immortale</h3>
              <span class="lore-badge lore-badge-crimson">ORDINE DEI TUMULI</span>
            </div>
            <div class="lore-card-body">
              <p><em>"La morte non è una tragedia: è l'unico stato della materia che non può più decadere. Solo chi è già cadavere ha conquistato l'immortalità."</em> Le Ceneri trasformano il macello in una risorsa perpetua: ogni caduto è materiale da costruzione, ogni ferita è un legame di sangue.</p>
              <div style="margin-top: 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid rgba(192,57,43,0.3);">
                  <strong style="color: #ff7675; font-size: 0.95rem;">Malakor, il Tessitore di Carne (Set α)</strong>
                  <p style="font-size: 0.82rem; color: #cad1e8; margin-top: 4px;">Vede la carne mortale come una tela strappata da ricucire. Non piange i suoi caduti: li riassorbe nel suolo ed evoca truppe adiacenti anche ai propri Altari. Con il Rito <em>Vincolo di Carne</em>, riflette il 50% di ogni ferita subita sul comandante avversario, trasformando il proprio supplizio in un'arma fatale.</p>
                </div>
                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid rgba(192,57,43,0.3);">
                  <strong style="color: #ff7675; font-size: 0.95rem;">Morbida, la Madre dei Tumuli (Set β)</strong>
                  <p style="font-size: 0.82rem; color: #cad1e8; margin-top: 4px;">Una sibilla sotterranea che ha offerto il proprio grembo a vermi parassiti millenari. I suoi caduti generano Cimiteri maleodoranti che feriscono i nemici al passaggio. Il suo Rito <em>Masticazione</em> consuma i tumuli per infliggere danni diretti e assorbire linfa vitale senza bisogno di linea visiva.</p>
                </div>
              </div>
            </div>
          </article>

          <!-- MAREA ABISSALE -->
          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">🌌 Marea Abissale: La Gravità Sommersa</h3>
              <span class="lore-badge lore-badge-cyan">ORDINE DELL'ABISSO</span>
            </div>
            <div class="lore-card-body">
              <p><em>"Non opporre resistenza al collasso: diventa liquido. Ciò che scorre e devia non potrà mai essere spezzato."</em> La Marea manipola l'attrazione gravitazionale tra le zolle, spostando forzatamente gli avversari e scambiando posizioni sul campo.</p>
              <div style="margin-top: 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid rgba(0,229,255,0.2);">
                  <strong style="color: var(--mana-cyan); font-size: 0.95rem;">Vespera, la Veggente Cieca (Set α)</strong>
                  <p style="font-size: 0.82rem; color: #cad1e8; margin-top: 4px;">Si è cavata gli occhi e li ha gettati nella Faglia Sommersa per poter 'vedere' la scacchiera come un reticolo gravitazionale. Trascina i nemici a inizio turno e scatena il Rito <em>Ritorno di Marea</em>, scagliando il Comandante nemico all'indietro e frantumandone le linee difensive.</p>
                </div>
                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid rgba(0,229,255,0.2);">
                  <strong style="color: var(--mana-cyan); font-size: 0.95rem;">Kaelen, il Demiurgo Pendolare (Set β)</strong>
                  <p style="font-size: 0.82rem; color: #cad1e8; margin-top: 4px;">Muove a doppio passo (<em>Ortho2</em>) perché il suo corpo abita un secondo nel futuro causale. Respinge chiunque osi entrare nella sua casella adiacente e usa il Rito <em>Faglia Gravitazionale</em> per scambiare istantaneamente di posizione due unità qualsiasi entro 4 passi.</p>
                </div>
              </div>
            </div>
          </article>

          <!-- SILENZIO ETERNO -->
          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">⚖️ Silenzio Eterno: L'Azzeramento Dogmatico</h3>
              <span class="lore-badge lore-badge-gold">ORDINE DELLA LEGGE</span>
            </div>
            <div class="lore-card-body">
              <p><em>"Il sangue, le grida e le magie sono rumore d'errore che contamina la purezza del cosmo. La perfezione è l'azzeramento totale."</em> Il Silenzio combatte per cancellare l'energia magica e soffocare il vampirismo del Sangue.</p>
              <div style="margin-top: 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid rgba(212,175,55,0.2);">
                  <strong style="color: var(--gold-ancient); font-size: 0.95rem;">Aurelius, il Censore di Silenzio (Set α)</strong>
                  <p style="font-size: 0.82rem; color: #cad1e8; margin-top: 4px;">Chi muore entro 2 caselle da lui perisce nel mutismo assoluto: non genera Sangue per nessuno. La sua <em>Decima di Ferro</em> prosciuga 2 Mana dalla riserva nemica nel turno successivo e infligge 2 danni diretti al Comandante avversario, soffocandone ogni strategia.</p>
                </div>
                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid rgba(212,175,55,0.2);">
                  <strong style="color: var(--gold-ancient); font-size: 0.95rem;">Justiciar Kael, il Giudice del Sigillo (Set β)</strong>
                  <p style="font-size: 0.82rem; color: #cad1e8; margin-top: 4px;">Considera i Riti altrui un peccato blasfemo: se il nemico accumula 3+ Sangue in un turno, subisce danni immediati. Il suo Rito <em>Sigillo della Legge</em> azzera il Sangue nemico, purifica l'area circostante e colpisce il Comandante nemico, ripristinando l'ordine con il rigore della Legge.</p>
                </div>
              </div>
            </div>
          </article>

          <!-- FORGIA DEL MAGMA -->
          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">🌋 Forgia del Magma: Il Cuore Meccanico</h3>
              <span class="lore-badge lore-badge-crimson">ORDINE DEL CROGIOLO</span>
            </div>
            <div class="lore-card-body">
              <p><em>"Se il mondo è destinato a morire di freddo e oblio, noi lo fonderemo nel magma e lo riforgeremo come una macchina eterna."</em> La Forgia anima la pietra e il ferro, trasformando gli Altari in mostri da guerra semoventi.</p>
              <div style="margin-top: 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid rgba(230,126,34,0.3);">
                  <strong style="color: #e67e22; font-size: 0.95rem;">Vulkan, il Cuore di Scoria (Set α)</strong>
                  <p style="font-size: 0.82rem; color: #cad1e8; margin-top: 4px;">Ha strappato il proprio cuore per alloggiarvi un crogiolo vulcanico. Sacrifica gli Altari adiacenti per curarsi o usa il Rito <em>Altare Semovente</em> per animare una struttura in un <strong>Golem di Forgia 3/6 con Slancio</strong>, capace di muoversi e colpire all'istante.</p>
                </div>
                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid rgba(230,126,34,0.3);">
                  <strong style="color: #e67e22; font-size: 0.95rem;">Ignis, il Martire delle Fiamme (Set β)</strong>
                  <p style="font-size: 0.82rem; color: #cad1e8; margin-top: 4px;">Un reietto incendiario che accumula permanentemente +1 ATT ogni volta che un suo Altare viene abbattuto dal nemico. Più il suo impero crolla, più il suo corpo diventa un sole ardente; il Rito <em>Eruzione di Scorie</em> scatena fiamme vive ortogonali da ogni altare ancora in piedi.</p>
                </div>
              </div>
            </div>
          </article>
        </section>

        <!-- 4. IL SEGRETO DEL DEMIURGO -->
        <section class="lore-section" id="lore-demiurgo">
          <div class="lore-section-header">
            <div class="lore-section-num">4</div>
            <h2 class="lore-section-title">IL SEGRETO DEL DEMIURGO: LA SCELTA PROIBITA DEL VINCITORE</h2>
          </div>

          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">👁️ Cosa attende chi ricompone la Corona?</h3>
              <span class="lore-badge lore-badge-gold">LA VERITÀ FINALE</span>
            </div>
            <div class="lore-card-body">
              <p>Nei miti popolari di Veridia si narra che chi trionferà in tutte le battaglie e raccoglierà i frammenti della Corona diventerà il Re Supremo dell'universo. Ma la verità incisa nel cuore del Monolito è agghiacciante.</p>
              <p>Chi vince non siederà su un trono d'oro. Verrà risucchiato nella <em>Camera di Calcolo</em> del Monolito e posto davanti all'<strong>Unica Scelta del Demiurgo</strong>:</p>
              <ol style="margin-left: 20px; line-height: 1.8; color: #edf0f8;">
                <li><strong>L'Ordine Finale (Il Reset):</strong> Eseguire l'algoritmo originario della Corona. Questo cancellerà istantaneamente Veridia, i suoi popoli, i suoi dolori e le sue guerre, riavviando una nuova era incontaminata e priva di memoria.</li>
                <li><strong>Il Calvario Perpetuo (Sostenere la Frattura):** Rifiutare il reset per lasciare in vita le creature di Veridia, ma diventare la colonna vertebrale vivente che sopporta da sola l'atroce collasso del cosmo, bruciando per l'eternità sulla scacchiera senza mai poter chiudere gli occhi.</li>
              </ol>
              <p style="margin-top: 12px; font-style: italic; color: var(--gold-primary);">"Ogni partita che giochi su Crownfall non è un passatempo: è un voto espresso nell'urna del Demiurgo. Stai decidendo se questo mondo merita di essere salvato o se deve finalmente bruciare."</p>
            </div>
          </article>
        </section>

        <!-- 5. ANATOMIA DELLE MINIATURE & ALTARI -->
        <section class="lore-section" id="lore-reliquie">
          <div class="lore-section-header">
            <div class="lore-section-num">5</div>
            <h2 class="lore-section-title">ANATOMIA DELLE MINIATURE &amp; GLI ALTARI FONDATIVI</h2>
          </div>

          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">🗿 I Tre Gusci Comuni e la Dottrina Litica</h3>
              <span class="lore-badge lore-badge-cyan">RELIQUIE WYSIWYG</span>
            </div>
            <div class="lore-card-body">
              <p>Le truppe che calpestano la scacchiera non sono soldati di carne comune: sono <strong>Gusci Litici</strong>, marionette biologiche animate dal Mana del grimorio:</p>
              <ul>
                <li><strong>Recluta di Leva (1/2, Costo 0, Orth):</strong> Il fante sacrificabile. Creato dalla ghiaia e dal sangue rappreso, serve per contestare le zolle e innescare il Flanking.</li>
                <li><strong>Scudiero Rovinato (2/2, Costo 1, Orth):</strong> Guerriero pesante rinforzato con ferro di recupero, ideale per bloccare le cariche nemiche.</li>
                <li><strong>Segugio Randagio (2/1, Costo 1, Orth, Slancio):</strong> Bestia scheletrica infusa di scorie, capace di muoversi e mordere nello stesso turno in cui entra sul campo.</li>
                <li><strong>Sentinella delle Mura (1/3, Costo 1, Orth):</strong> Muro ambulante che assorbe i colpi diretti per proteggere la ritirata del Comandante.</li>
              </ul>
            </div>
          </article>
        </section>

        <!-- 6. CRONOLOGIA DELLE ERE DI VERIDIA -->
        <section class="lore-section" id="lore-cronologia">
          <div class="lore-section-header">
            <div class="lore-section-num">6</div>
            <h2 class="lore-section-title">CRONOLOGIA DELLE ERE DI VERIDIA</h2>
          </div>

          <article class="lore-card">
            <div class="lore-card-body" style="line-height: 1.8;">
              <p><strong>• Era dell'Assoluto (Anno 0 - 3000):</strong> Il Monolito calcola l'universo. La terra è integra, la morte non esiste come terrore, ma come transizione ordinata.</p>
              <p><strong>• La Grande Sottrazione (Anno 3001):</strong> La Corona si auto-frantuma. Il tempo si congela; il mondo si incrina nelle fessure geometriche dell'8x8.</p>
              <p><strong>• La Guerra dei Cinque (Anno 3002 - 3100, Set α):</strong> I primi 5 Comandanti scoprono i frammenti della Corona e li innestano nei propri corpi, fondando i Cinque Ordini.</p>
              <p><strong>• La Secessione dei Dieci (Anno 3101 - Presente, Set β):</strong> I secondi 5 campioni si ribellano ai vecchi dogmi, scatenando la guerra totale per la nomina del Demiurgo.</p>
            </div>
          </article>
        </section>

        <!-- FOOTER DELLA LORE -->
        <footer class="lore-footer">
          <button type="button" class="btn btn-gold" onclick="showPaneDirect('tutorial')">⚔️ Accademia Tattica</button>
          <button type="button" class="btn btn-crimson" onclick="showPane('battle-lobby')">👑 Schiera la Battaglia</button>
          <button type="button" class="btn" onclick="openDeckBuilder()">📜 Deckbuilder Arena</button>
        </footer>
`;

// =========================================================================
// 2. ENGLISH MASTER LORE CONTENT (STRING FOR lore_tutorial_i18n.js)
// =========================================================================
const MASTER_LORE_EN = `<!-- HERO / MANIFESTO -->
        <header class="lore-hero">
          <div class="lore-eyebrow">THE FORBIDDEN ANNALS OF VERIDIA</div>
          <h1 class="lore-hero-title">CROWNFALL: THE GRIMOIRE OF COLLAPSE</h1>
          <p class="lore-hero-subtitle">The Subtraction of the Absolute, the Geometry of the 64 Tiles, and the Demiurge's Ordeal</p>

          <div class="lore-manifesto">
            <blockquote>
              "You are not fighting for a throne, for honor, or for mortal dominion. You are fighting to prevent the very concept of 'existence' from being purged from the cosmic ledger. When the Primordial Crown shattered, reality entered a state of quantum and biological agony. Whoever wins the War of Shards will not wear a golden crown: they will become the Demiurge who must choose whether to erase this flawed universe or burn for eternity to hold back its dissolution."
            </blockquote>
            <div class="lore-manifesto-author">— Prologue to the Forbidden Annals of Veridia</div>
          </div>
        </header>

        <!-- TABLE OF CONTENTS -->
        <nav class="lore-nav-bar" aria-label="Lore Table of Contents">
          <a class="lore-nav-link" href="#lore-trinita">1. The Trinity of the Founding Myth</a>
          <a class="lore-nav-link" href="#lore-meccaniche">2. The Physics of the 8x8 Board</a>
          <a class="lore-nav-link" href="#lore-fazioni">3. The Five Orders &amp; The Ten Commanders</a>
          <a class="lore-nav-link" href="#lore-demiurgo">4. The Secret of the Demiurge: The Reset</a>
          <a class="lore-nav-link" href="#lore-reliquie">5. Anatomy of Miniatures &amp; Altars</a>
          <a class="lore-nav-link" href="#lore-cronologia">6. Chronology of the Ages of Veridia</a>
        </nav>

        <!-- 1. THE TRINITY OF THE FOUNDING MYTH -->
        <section class="lore-section" id="lore-trinita">
          <div class="lore-section-header">
            <div class="lore-section-num">1</div>
            <h2 class="lore-section-title">THE TRINITY OF THE FOUNDING MYTH</h2>
          </div>

          <!-- I. The Decapitation of the Absolute -->
          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">👑 I. The Subtraction of the Absolute: The World's Decapitation</h3>
              <span class="lore-badge lore-badge-gold">FORBIDDEN GENESIS</span>
            </div>
            <div class="lore-card-body">
              <p>At the dawn of time, Veridia was not ruled by pantheons of gods or mortal dynasties, but by the <strong>Monolith of the Crown</strong>: a colossal inorganic calculator of living stone and pure consciousness resting in the hollow core of the world. The Monolith spoke no words and asked for no sacrifices: it computed existence. Every atom, the heartbeat of creatures, gravity, and the turning of stars were the seamless output of its geometric calculation.</p>
              <p>Then came <strong>The Subtraction</strong>. It was no natural cataclysm, nor a mortal revolt: the Monolith itself <em>chose to shatter</em>. After countless eons of computation, the Absolute uncovered a terrifying truth: the universe was flawed, and its entropic trajectory would inevitably trigger the <strong>Total Reset</strong> — the instant annihilation of all life. To halt this programmed doom, the Monolith shattered itself into lithic shards flung into the world's fissures, freezing time and leaving Veridia in suspended agony: reality could neither fully die nor continue in peace.</p>
            </div>
          </article>

          <!-- II. The Geometry of Slaughter -->
          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">🩸 II. The Geometry of Slaughter: Quantum Tension and Supreme Rites</h3>
              <span class="lore-badge lore-badge-crimson">IMPACT ALCHEMY</span>
            </div>
            <div class="lore-card-body">
              <p>In the lands of Veridia, blood is no mere biological fluid: it is <strong>liberated quantum tension</strong>. When living flesh is severed upon consecrated soil, its spiritual charge does not dissipate into the air or ascend to heaven: it is sucked downward through stone fissures and funneled directly into the Crown Shards embedded in the Commanders' chests.</p>
              <p><strong>Supreme Weapon Rites</strong> are not holy miracles, but terrifying pacts of cosmic vampirism: every drop of spilled blood (allied or enemy) superheats the Crown Shard toward alchemical melting point. When the Blood pool reaches critical mass (5-7 drops), the Commander unleashes their Rite, bending physical laws to summon seismic shocks, gravitational warps, mana drain, or cataclysmic tides.</p>
            </div>
          </article>

          <!-- III. The Collapse Tiles -->
          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">🏛️ III. The Collapse Tiles: The Board and the White Void</h3>
              <span class="lore-badge lore-badge-cyan">8x8 COSMOLOGY</span>
            </div>
            <div class="lore-card-body">
              <p>What lies beyond the boundaries of the board? The <strong>Non-Place</strong>: a featureless expanse of White Ash, devoid of physical coordinates, where anyone who steps off is erased from the universe's memory. The battlefields of Crownfall are not arbitrary plains, but <strong>the last 64 tiles of stable geometric reality</strong> remaining in the realm.</p>
              <p>The 8x8 grid represents the Monolith's primal fault lines. Every miniature movement is a negotiation with dying gravity; every fall from the board is an irreversible loss of biological data. For this reason, Commanders clash strictly within these boundaries: only whoever claims the final surviving tile will hold the right to restore the Monolith.</p>
            </div>
          </article>
        </section>

        <!-- 2. THE PHYSICS OF THE 8x8 BOARD -->
        <section class="lore-section" id="lore-meccaniche">
          <div class="lore-section-header">
            <div class="lore-section-num">2</div>
            <h2 class="lore-section-title">THE PHYSICS OF THE BOARD: MECHANICS &amp; NARRATIVE TRUTH</h2>
          </div>

          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">⚡ The Law of Two Actions &amp; Gravitational Flanking</h3>
              <span class="lore-badge lore-badge-gold">LAWS OF WAR</span>
            </div>
            <div class="lore-card-body">
              <p>In Crownfall, every mechanical rule on the table reflects a brutal physical reality of Veridia:</p>
              <ul>
                <li><strong>The 2 Actions per Turn (⚡):</strong> Time in Veridia flows in discrete pulses. No conscious mind can sustain more than two kinetic impulses per cycle without collapsing from causal misalignment. Moving or striking demands a total biological expenditure.</li>
                <li><strong>Flanking (+2 Damage from Pincer Surround):</strong> This is not merely tactical positioning: when two allied miniatures pin an enemy across the same orthogonal or diagonal axis, they create an <em>impact interferometer</em>. The tile beneath the target compresses violently, crushing armor and flesh under implosive force (+2 lethal damage).</li>
                <li><strong>Ancestral Altars (💧 Lithic Mana):</strong> The barren earth no longer produces magical energy on its own. To channel the dormant Mana in the planet's core, Commanders must plant Altars: gigantic stone vertebrae that pierce the crust and pump up to 4 Mana per turn into their reserve.</li>
                <li><strong>The Initiative Roll (D20):</strong> Before steel clashes, fate vibrates through a d20 roll upon the primal grid. Whoever wins Initiative dictates which hemisphere of reality awakens first.</li>
              </ul>
            </div>
          </article>
        </section>

        <!-- 3. THE FIVE ORDERS & THE TEN COMMANDERS -->
        <section class="lore-section" id="lore-fazioni">
          <div class="lore-section-header">
            <div class="lore-section-num">3</div>
            <h2 class="lore-section-title">THE FIVE ORDERS &amp; THE TEN CURSED COMMANDERS</h2>
          </div>

          <!-- IRON BASTION -->
          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">🛡️ Iron Bastion: Inertia Against the Void</h3>
              <span class="lore-badge lore-badge-gold">ORDER OF CAST IRON</span>
            </div>
            <div class="lore-card-body">
              <p><em>"If the world is destined to dissolve into dust, we shall turn to metal and stone until the void shatters against our walls."</em> The Iron Bastion preaches the denial of motion: impenetrable plate, punishing counterattacks, and unyielding redoubts.</p>
              <div style="margin-top: 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid rgba(229,185,88,0.2);">
                  <strong style="color: var(--gold-primary); font-size: 0.95rem;">Valeria, the Unbroken (Set α)</strong>
                  <p style="font-size: 0.82rem; color: #cad1e8; margin-top: 4px;">Her flesh was smelted directly into the cast iron plating of Veridia's ramparts. She has not slept in centuries and cannot touch a living soul without shattering their bones. Her Rite <em>Seismic Slam</em> sends shockwaves pushing all away because her physical mass equals that of a crumbling fortress.</p>
                </div>
                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid rgba(229,185,88,0.2);">
                  <strong style="color: var(--gold-primary); font-size: 0.95rem;">Garek, the Steel Centaur (Set β)</strong>
                  <p style="font-size: 0.82rem; color: #cad1e8; margin-top: 4px;">Once a supreme general, he amputated his legs to graft his spine into the chassis of a lithic war charger. Moving in an L-shape (<em>Knight</em>), his hybrid body bypasses mortal orthogonal rigidity. His Rite <em>Bastion's Roar</em> fortifies himself and infuses altars with devastating counterattack power.</p>
                </div>
              </div>
            </div>
          </article>

          <!-- ASHES OF JUDGMENT -->
          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">💀 Ashes of Judgment: Immortal Decomposition</h3>
              <span class="lore-badge lore-badge-crimson">ORDER OF BARROWS</span>
            </div>
            <div class="lore-card-body">
              <p><em>"Death is no tragedy: it is the only state of matter that can decay no further. Only those already dead have conquered immortality."</em> The Ashes convert slaughter into an endless harvest: every casualty is building material, every wound an alchemical bond.</p>
              <div style="margin-top: 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid rgba(192,57,43,0.3);">
                  <strong style="color: #ff7675; font-size: 0.95rem;">Malakor, the Flesh Weaver (Set α)</strong>
                  <p style="font-size: 0.82rem; color: #cad1e8; margin-top: 4px;">He views mortal bodies as frayed tapestries to be stitched anew. He mourns no fallen soldier: he reabsorbs them into the soil, summoning troops adjacent to his Altars. With his Rite <em>Bond of Flesh</em>, he redirects 50% of all suffered damage back upon the enemy commander.</p>
                </div>
                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid rgba(192,57,43,0.3);">
                  <strong style="color: #ff7675; font-size: 0.95rem;">Morbida, the Barrow Mother (Set β)</strong>
                  <p style="font-size: 0.82rem; color: #cad1e8; margin-top: 4px;">A subterranean sibyl who offered her womb to ancient parasitic worms. Her fallen create reeking Cemeteries that damage trespassing foes. Her Rite <em>Mastication</em> consumes barrows to siphon life and strike commanders directly without line of sight.</p>
                </div>
              </div>
            </div>
          </article>

          <!-- ABYSSAL TIDE -->
          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">🌌 Abyssal Tide: Submerged Gravity</h3>
              <span class="lore-badge lore-badge-cyan">ORDER OF THE ABYSS</span>
            </div>
            <div class="lore-card-body">
              <p><em>"Do not fight collapse: become fluid. That which flows and yields can never be broken."</em> The Tide warps gravitational pull across tiles, displacing adversaries and swapping spatial positions across the board.</p>
              <div style="margin-top: 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid rgba(0,229,255,0.2);">
                  <strong style="color: var(--mana-cyan); font-size: 0.95rem;">Vespera, the Blind Oracle (Set α)</strong>
                  <p style="font-size: 0.82rem; color: #cad1e8; margin-top: 4px;">She gouged out her eyes and threw them into the Sunken Fissure to perceive the board as a gravitational lattice. She drags enemies at turn start and unleashes <em>Tidal Surge</em>, knocking the enemy commander backward and shattering enemy battle lines.</p>
                </div>
                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid rgba(0,229,255,0.2);">
                  <strong style="color: var(--mana-cyan); font-size: 0.95rem;">Kaelen, the Pendular Demiurge (Set β)</strong>
                  <p style="font-size: 0.82rem; color: #cad1e8; margin-top: 4px;">Moving two tiles at once (<em>Ortho2</em>), his body exists one second ahead in the causal stream. He repels any who enter his adjacent space and activates <em>Gravitational Rift</em> to instantaneously swap the positions of any two units within 4 steps.</p>
                </div>
              </div>
            </div>
          </article>

          <!-- ETERNAL SILENCE -->
          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">⚖️ Eternal Silence: Dogmatic Erasure</h3>
              <span class="lore-badge lore-badge-gold">ORDER OF THE LAW</span>
            </div>
            <div class="lore-card-body">
              <p><em>"Blood, battle cries, and sorcery are error noise contaminating the cosmos. Perfection is total zeroing."</em> The Silence fights to starve magical reserves and silence the vampirism of Blood.</p>
              <div style="margin-top: 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid rgba(212,175,55,0.2);">
                  <strong style="color: var(--gold-ancient); font-size: 0.95rem;">Aurelius, the Iron Censor (Set α)</strong>
                  <p style="font-size: 0.82rem; color: #cad1e8; margin-top: 4px;">Those who die within 2 steps of him perish in absolute silence: producing Blood for neither player. His <em>Iron Tithe</em> starves the enemy reserve of 2 Mana next turn and inflicts 2 direct damage on the enemy commander, choking opposing tempo.</p>
                </div>
                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid rgba(212,175,55,0.2);">
                  <strong style="color: var(--gold-ancient); font-size: 0.95rem;">Justiciar Kael, the Seal Judge (Set β)</strong>
                  <p style="font-size: 0.82rem; color: #cad1e8; margin-top: 4px;">He views enemy Rites as blasphemous heresy: if an opponent amasses 3+ Blood in one turn, they suffer immediate damage. His Rite <em>Seal of Law</em> zeroes enemy Blood, cleanses the surrounding area, and deals direct damage to the commander.</p>
                </div>
              </div>
            </div>
          </article>

          <!-- MAGMA FORGE -->
          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">🌋 Magma Forge: The Mechanical Hearth</h3>
              <span class="lore-badge lore-badge-crimson">ORDER OF THE CRUCIBLE</span>
            </div>
            <div class="lore-card-body">
              <p><em>"If the world is doomed to freeze in oblivion, we shall smelt it in magma and reforge it as an eternal machine."</em> The Forge animates stone and iron, transforming Altars into charging war engines.</p>
              <div style="margin-top: 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid rgba(230,126,34,0.3);">
                  <strong style="color: #e67e22; font-size: 0.95rem;">Vulkan, the Slag Heart (Set α)</strong>
                  <p style="font-size: 0.82rem; color: #cad1e8; margin-top: 4px;">He carved out his human heart to house a volcanic crucible. He sacrifices adjacent Altars to mend wounds or triggers <em>Automaton Altar</em> to animate an Altar into a <strong>3/6 Forge Golem with Rush</strong>, ready to move and crush immediately.</p>
                </div>
                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid rgba(230,126,34,0.3);">
                  <strong style="color: #e67e22; font-size: 0.95rem;">Ignis, the Flame Martyr (Set β)</strong>
                  <p style="font-size: 0.82rem; color: #cad1e8; margin-top: 4px;">An incendiary outcast who permanently gains +1 ATT whenever an allied Altar falls. The more his empire collapses, the more his body blazes like a dying sun; his Rite <em>Slag Eruption</em> unleashes living orthogonal magma from every standing altar.</p>
                </div>
              </div>
            </div>
          </article>
        </section>

        <!-- 4. THE SECRET OF THE DEMIURGE -->
        <section class="lore-section" id="lore-demiurgo">
          <div class="lore-section-header">
            <div class="lore-section-num">4</div>
            <h2 class="lore-section-title">THE SECRET OF THE DEMIURGE: THE WINNER'S FORBIDDEN CHOICE</h2>
          </div>

          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">👁️ What Awaits the Sovereign Who Restores the Crown?</h3>
              <span class="lore-badge lore-badge-gold">THE FINAL TRUTH</span>
            </div>
            <div class="lore-card-body">
              <p>Mortal bards sing that whoever conquers all battlefields and reunites the Crown's shards will sit upon a golden throne as Veridia's supreme monarch. But the truth carved into the Monolith's core is harrowing.</p>
              <p>The victor will inherit no golden throne. They will be pulled into the Monolith's <em>Computation Chamber</em> and forced to make the <strong>Demiurge's Unforgiving Choice</strong>:</p>
              <ol style="margin-left: 20px; line-height: 1.8; color: #edf0f8;">
                <li><strong>The Final Order (The Reset):</strong> Execute the Crown's original algorithm. This will instantly erase Veridia, its peoples, its sorrows, and its wars, rebooting a pristine, unblemished universe devoid of memory.</li>
                <li><strong>The Perpetual Ordeal (Holding the Fissure):</strong> Refuse the reset to let Veridia's flawed creatures live, but become the living spinal column that bears the agonizing weight of cosmic collapse, burning for eternity on the 64 tiles without ever closing your eyes.</li>
              </ol>
              <p style="margin-top: 12px; font-style: italic; color: var(--gold-primary);">"Every match you play in Crownfall is not a game: it is a vote cast in the Demiurge's ballot. You are deciding whether this world deserves to be spared or if it must finally burn."</p>
            </div>
          </article>
        </section>

        <!-- 5. ANATOMY OF MINIATURES & ALTARS -->
        <section class="lore-section" id="lore-reliquie">
          <div class="lore-section-header">
            <div class="lore-section-num">5</div>
            <h2 class="lore-section-title">ANATOMY OF MINIATURES &amp; FOUNDATIONAL ALTARS</h2>
          </div>

          <article class="lore-card">
            <div class="lore-card-header">
              <h3 class="lore-card-title">🗿 The Three Common Shells &amp; Lithic Doctrine</h3>
              <span class="lore-badge lore-badge-cyan">WYSIWYG RELICS</span>
            </div>
            <div class="lore-card-body">
              <p>The units marching upon the board are not common soldiers: they are <strong>Lithic Shells</strong>, biological marionettes animated by grimoire Mana:</p>
              <ul>
                <li><strong>Levy Recruit (1/2, Cost 0, Orth):</strong> The expendable foot soldier. Molded from gravel and dried blood, ideal for claiming tiles and setting up Flanking pincers.</li>
                <li><strong>Ruin Squire (2/2, Cost 1, Orth):</strong> Heavy warrior reinforced with scavenged iron plates, designed to halt enemy charges.</li>
                <li><strong>Stray Hound (2/1, Cost 1, Orth, Rush):</strong> Skeletal beast infused with slag, capable of moving and striking on the same turn it enters play.</li>
                <li><strong>Wall Sentinel (1/3, Cost 1, Orth):</strong> Walking rampart that absorbs direct blows to safeguard the Commander's retreat.</li>
              </ul>
            </div>
          </article>
        </section>

        <!-- 6. CHRONOLOGY OF THE AGES OF VERIDIA -->
        <section class="lore-section" id="lore-cronologia">
          <div class="lore-section-header">
            <div class="lore-section-num">6</div>
            <h2 class="lore-section-title">CHRONOLOGY OF THE AGES OF VERIDIA</h2>
          </div>

          <article class="lore-card">
            <div class="lore-card-body" style="line-height: 1.8;">
              <p><strong>• Age of the Absolute (Year 0 - 3000):</strong> The Monolith computes the universe. Reality is whole; death is not terror, but an orderly phase transition.</p>
              <p><strong>• The Great Subtraction (Year 3001):</strong> The Crown shatters itself. Time freezes; the world cracks into the 8x8 geometric fault lines.</p>
              <p><strong>• War of the Five (Year 3002 - 3100, Set α):</strong> The first 5 Commanders unearth Crown Shards and graft them into their chests, founding the Five Orders.</p>
              <p><strong>• Secession of the Ten (Year 3101 - Present, Set β):</strong> Five new champions revolt against ancient dogmas, igniting total war to determine the Demiurge.</p>
            </div>
          </article>
        </section>

        <!-- LORE FOOTER -->
        <footer class="lore-footer">
          <button type="button" class="btn btn-gold" onclick="showPaneDirect('tutorial')">⚔️ Tactical Academy</button>
          <button type="button" class="btn btn-crimson" onclick="showPane('battle-lobby')">👑 Deploy Battle</button>
          <button type="button" class="btn" onclick="openDeckBuilder()">📜 Arena Deckbuilder</button>
        </footer>`;

// =========================================================================
// 3. APPLY TO index.html and crownfall.html
// =========================================================================
let html = fs.readFileSync('index.html', 'utf8');
const isCRLF = html.includes('\r\n');
function norm(s) { return s.replace(/\r\n/g, '\n'); }

let content = norm(html);

const itLoreStartMarker = '<div class="lore-content-pane">';
const itLoreEndMarker = '<!-- TUTORIAL: ACCADEMIA TATTICA DI VERIDIA -->';

const startIndex = content.indexOf(itLoreStartMarker);
const endIndex = content.indexOf(itLoreEndMarker);

if (startIndex === -1 || endIndex === -1) {
  console.error("ERROR: Could not locate lore-content-pane in index.html");
  process.exit(1);
}

// Find closing </div>\n    </div> of pane-lore right before itLoreEndMarker
const paneLoreClosing = '</div>\n    </div>\n\n    ' + itLoreEndMarker;
const paneLoreClosingAlt = '</div>\n    </div>\n\n' + itLoreEndMarker;

let actualEndIndex = -1;
if (content.includes(paneLoreClosing)) {
  actualEndIndex = content.indexOf(paneLoreClosing);
} else if (content.includes(paneLoreClosingAlt)) {
  actualEndIndex = content.indexOf(paneLoreClosingAlt);
} else {
  // Find last </div>\n    </div> before itLoreEndMarker
  const sub = content.slice(startIndex, endIndex);
  const lastDivs = sub.lastIndexOf('</div>\n    </div>');
  if (lastDivs !== -1) {
    actualEndIndex = startIndex + lastDivs;
  }
}

if (actualEndIndex === -1) {
  console.error("ERROR: Could not find exact pane-lore end boundary");
  process.exit(1);
}

const beforeLore = content.slice(0, startIndex + itLoreStartMarker.length);
const afterLore = content.slice(actualEndIndex);

content = beforeLore + '\n' + norm(MASTER_LORE_IT) + '\n      ' + afterLore;

if (isCRLF) {
  content = content.replace(/\n/g, '\r\n');
}

fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');
console.log("✓ Successfully injected Master Italian Lore into index.html and crownfall.html");

// =========================================================================
// 4. APPLY TO lore_tutorial_i18n.js (ENGLISH)
// =========================================================================
let i18n = fs.readFileSync('lore_tutorial_i18n.js', 'utf8');
const isI18nCRLF = i18n.includes('\r\n');
let normI18n = norm(i18n);

const enLoreMarker = '  en: {\n    lore: "';
const enTutMarker = '",\n    tutorial: "';

const enLoreIdx = normI18n.indexOf(enLoreMarker);
const enTutIdx = normI18n.indexOf(enTutMarker, enLoreIdx);

if (enLoreIdx === -1 || enTutIdx === -1) {
  console.error("ERROR: Could not find en.lore boundaries in lore_tutorial_i18n.js");
  process.exit(1);
}

// JSON-escape the English HTML string so it embeds cleanly in the JS file
function escapeJsString(str) {
  return JSON.stringify(str).slice(1, -1);
}

const escapedEnLore = escapeJsString(MASTER_LORE_EN);

const beforeEnLore = normI18n.slice(0, enLoreIdx + enLoreMarker.length);
const afterEnLore = normI18n.slice(enTutIdx);

normI18n = beforeEnLore + escapedEnLore + afterEnLore;

if (isI18nCRLF) {
  normI18n = normI18n.replace(/\n/g, '\r\n');
}

fs.writeFileSync('lore_tutorial_i18n.js', normI18n, 'utf8');
console.log("✓ Successfully injected Master English Lore into lore_tutorial_i18n.js");
