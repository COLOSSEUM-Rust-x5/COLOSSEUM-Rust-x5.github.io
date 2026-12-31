const $=q=>document.querySelector(q),dialog=$('dialog'),ip='client.connect 194.50.234.156:28080',discord='https://discord.gg/UzaYQys2EU',vote='https://rust-servers.net/server/178726/vote/'
let en=false
try{en=(localStorage.getItem('colosseum-lang')||navigator.language.slice(0,2))!=='it'}catch{}
const t=(a,b)=>en?b:a, link=(href,name,cls='')=>`<a class="${cls}" target="_blank" rel="noopener noreferrer" href="${href}">${name} ↗</a>`,tag=i=>`<span class="tag ${i?'':'live'}">${i?t('Prossimo wipe','Next wipe'):t('Disponibile','Available')}</span>`, heading=(n,title)=>`<small class="k">${n}</small><h2>${title}</h2>`,details=(a,b)=>`<details><summary>${a}</summary><p>${b}</p></details>`
function render(){
document.documentElement.lang=t('it','en')
$('#close').ariaLabel=t('Chiudi','Close')
const events=[
['Convoy Reforged','convoy',0,'C',t('I convogli automatici sono aperti a tutti. Quelli acquistati sono riservati alla squadra. Intercetta la colonna lungo la strada annunciata in chat. Elimina la scorta e raggiungi le casse prima delle altre squadre. Easy lascia più spazio a un assalto rapido. Da Medium entrano in gioco Bradley ed elicotteri. Su Master preparati a due elicotteri e alle casse a tempo.','Automatic convoys are open to everyone. Purchased convoys are reserved for your team. Intercept the column on the route announced in chat. Take out its escort and reach the crates ahead of rival squads. Easy leaves room for a quick ambush. Medium introduces Bradley and air support. On Master, prepare for two helicopters and timed crates.')],
['Shipwreck','ship',1,'S',t('I caccia colpiscono il cargo. Segui il naufragio dal mare, prepara ossigeno e pinne e scendi sul relitto. Tra scarsa visibilità, sottomarini e guardie armate, recuperare il bottino è solo metà del lavoro. Tieni abbastanza aria per riemergere.','Jets strike the cargo ship. Track the wreck from the surface, pack fins and air, then dive. With poor visibility, submarines and armed guards, finding the loot is only half the job. Save enough air to get back to the surface.')],
[t('Basi raidabili','Raidable bases'),'r12',0,'',t('Raggiungi una base NPC automatica o sceglila con /raids. Apri un varco tra le difese e cerca la stanza del bottino. Da Easy a Nightmare aumenta l’impegno richiesto. La cupola riserva la base acquistata al compratore e al suo team. Vietato aspettare i giocatori al bordo.','Look for an automatic NPC base or pick one with /raids. Breach the defences and find the loot room. Difficulty runs from Easy to Nightmare. A dome reserves purchased bases for the buyer and their team. Camping its edge is forbidden.')],
['Monument Events','lab',1,'',t('L’avviso indica quale monumento è occupato dagli scienziati. Raggiungilo, libera l’accesso e avvia lo sblocco della cassa. Copri gli ingressi durante l’hacking perché possono arrivare rinforzi. Il premio è il contenuto della cassa.','The alert identifies a monument occupied by scientists. Get there, clear a path and hack the locked crate. Cover the entrances as reinforcements may arrive during the hack. Hold the site to claim the contents.')],
['Armed Deployment','snow',1,'',t('Segui l’avviso di arrivo del Chinook. Il mezzo cala un Bradley, sbarca i soldati e lascia una cassa bloccata. Dividete i compiti tra chi tiene a distanza il blindato e chi protegge lo sblocco.','Follow the Chinook alert. The helicopter lowers a Bradley, deploys troops and delivers a locked crate. Split duties between keeping the APC at bay and covering the player hacking the crate.')],
[t('Elicottero di pattuglia','Patrol helicopter'),'heli',0,'',t('Puoi richiamare la pattuglia dallo shop. Cerca un riparo prima di attirare il fuoco, colpisci i rotori e sorveglia il punto d’impatto. Quando le fiamme si spengono, anche altri team possono puntare alle casse.','Call the patrol from the shop. Find cover before drawing fire, target the rotors and watch the crash site. Once the flames die down, other teams can contest the crates too.')]]
const places=[
[t('Colosseo','Colosseum'),-1535,1010,'arena',t('Già su Diamond Ridge. Sulla 3750 cerca C5. Entra nell’arena e scendi con le tre tessere. Il puzzle verde apre il piano −1, il blu porta alla sala computer al −2 e il rosso agli alloggi al −3. Cerca i pulsanti d’uscita.','Already on Diamond Ridge. Look for C5 on 3750. Bring three cards into the arena. Green opens level −1, blue takes you to the computer room at −2 and red to the quarters at −3. Look for the exit buttons.')],
['Abandoned Hangars',1205,645,'A',t('A U7, gli hangar offrono lunghe linee di tiro alternate a passaggi stretti. Controlla gli angoli prima di attraversare gli spazi aperti e porta la tessera rossa per il lettore della zona.','In U7 the hangars mix long sightlines with narrow passages. Check corners before crossing open ground and pack a red card for the reader in this area.')],
['Bunker 3',-276,576,'B',t('A K8 trovi un complesso compatto e un lettore rosso in zona. Prima di addentrarti individua la via di ritorno. È un monumento distinto dalle aree dove costruire.','K8 has a compact complex with a red reader nearby. Identify your way out before heading inside. This monument is separate from the building sites.')],
[t('Torre sud-ovest','Southwest tower'),-1047,-349,'',t('Una strada di circa 1,6 km passa a 45 m dalla torre. Scegli un punto di osservazione e prepara la ritirata.','A road roughly 1.6 km long passes 45 m from this tower. Choose a lookout and plan a retreat.')],
[t('Torre nord-est','Northeast tower'),744,1279,'',t('A 49 m da una strada più corta, circa 622 m. Avrai meno spazio per seguire il bersaglio.','About 49 m from a shorter road of roughly 622 m. You have less distance to track a target.')],
[t('Grotte edificabili','Buildable caves'),1240,1010,'E',t('Sull’isola ci sono nove grotte standard e dieci siti personalizzati di due tipi. Cerca ingressi riparati e valuta quanto spazio hai per espanderti.','The island features nine standard caves and ten custom sites across two designs. Look for sheltered entrances and room to expand.')],
[t('Bunker edificabili','Buildable bunkers'),253,-804,'D',t('Esamina il terreno prima di costruire. Cerca un accesso riparato e sfrutta la roccia come copertura per la base.','Survey the terrain before building. Look for a sheltered entrance and use the surrounding rock as cover.')]]
const gallery=ids=>`<div class="gallery ${ids.length==2?'two':''}">${ids.map((x,i)=>`<button class="pic" data-pic="${x}"><img loading="lazy" src="${x}.webp" alt="${t('Ingrandisci','Enlarge')} · ${['inside','arena'].includes(x)?'Colosseum':ids.length===2?t('Base raidabile','Raidable base'):t('Scatto dall’isola','Island photo')} ${i+1}"></button>`).join('')}</div>`
const social=[[discord,'Discord'],['https://www.tiktok.com/@colosseumrustx5','TikTok'],['https://www.instagram.com/colosseumrustx5/','Instagram'],['https://www.facebook.com/colosseumrustx5eu/','Facebook']]
const album=[
 [
  "dec5",
  "Fortezza in mare",
  "Offshore fortress"
 ],
 [
  "dec11",
  "Tra le betulle",
  "Among the birches"
 ],
 [
  "dec1",
  "Turbine sul fiume",
  "Riverside turbines"
 ],
 [
  "dec2",
  "Ruote ad acqua",
  "Water wheels"
 ],
 [
  "dec17",
  "Tra le palme",
  "Among the palms"
 ],
 [
  "b16",
  "Il cortile",
  "The courtyard"
 ],
 [
  "b1",
  "Sulla scogliera",
  "On the cliff"
 ],
 [
  "b19",
  "La torre",
  "The tower"
 ],
 [
  "dec14",
  "Attacco alla cupola",
  "Assault on the dome"
 ],
 [
  "dec13",
  "Minicopter sotto tiro",
  "Minicopter under fire"
 ],
 [
  "dec4",
  "Lamiera nella neve",
  "Sheet metal in the snow"
 ],
 [
  "dec10",
  "Grotta sulla costa",
  "Coastal cave"
 ],
 [
  "dec15",
  "Rifugio nella roccia",
  "Cliffside shelter"
 ],
 [
  "b4",
  "Il cubo nero",
  "Black cube"
 ],
 [
  "b7",
  "Mulino a vento",
  "Windmill"
 ],
 [
  "b10",
  "Ciminiere",
  "Chimneys"
 ],
 [
  "dec3",
  "La gola dei cristalli",
  "Crystal gorge"
 ],
 [
  "dec9",
  "Vista dal tetto",
  "Rooftop view"
 ],
 [
  "dec12",
  "In riva al lago",
  "Lakeside"
 ],
 [
  "dec16",
  "Container nel deserto",
  "Desert container"
 ],
 [
  "b13",
  "Rifugio nel bosco",
  "Woodland shelter"
 ],
 [
  "dec7",
  "Paintball · Dicembre 2026",
  "Paintball · December 2026"
 ],
 [
  "dec8",
  "Dentro l’arena · Dicembre 2026",
  "Inside the arena · December 2026"
 ],
 [
  "dec6",
  "Slitta sul mare",
  "Sleigh over the sea"
 ]
]
const nav={events:t('Eventi','Events'),guide:'Plugin'+t('','s'),map:t('Mappa','Map'),skills:'SkillTree',raid:'Raid',shop:'Shop',vip:'VIP',shots:t('Scatti','Gallery'),news:'News',community:'Community'}
const title=i=>news[i][en?4:3]
$('main').innerHTML=`
<header><a href="#home" class="brand"><svg viewBox="0 0 42 36" aria-hidden="true"><path fill-rule="evenodd" d="M1 34V12L30 1v7l11 3v23H1ZM6 30h5v-8a2.5 2.5 0 0 0-5 0Zm9 0h5V20a2.5 2.5 0 0 0-5 0Zm9 0h5V18a2.5 2.5 0 0 0-5 0Zm9 0h4v-9a2 2 0 0 0-4 0ZM6 16l20-7V7L6 14Z"/></svg>COLOSSEUM</a><nav>${Object.entries(nav).map(([k,v])=>`<a href="#${k}">${v}</a>`).join('')}</nav><div class="top"><button class="lang" aria-label="${t('Switch to English','Passa a italiano')}">◎ ${t('EN','IT')}</button><a class="btn" href="#join">${t('Gioca ora','Play now')} ↗</a><button id="menu" aria-expanded="false">☰ Menu</button></div></header>
<div id="home" class="hero"><div><small class="k">ITA / EU &nbsp; · &nbsp; MONTHLY WIPE</small><h1>${lettering()}</h1><p>${t('Tendi un’imboscata al convoglio. Scendi sotto l’arena. Torna alla base prima che inizino i raid.','Ambush the convoy. Descend beneath the arena. Make it home before the raids begin.')}</p><div class="row"><a class="btn" href="#join">${t('Entra nel server','Join server')} ↗</a>${link(vote,t('Vota il server','Vote for the server'),'btn ghost')}</div><div class='social'>${social.map(([url,label])=>link(url,label)).join('')}</div></div></div>
<div class="stats">${[['24/7','PvP'],['X5','Loot'],['4',t('Max squadra','Team limit')],['80','Slot'+t('','s')],['48 H',t('Post-wipe','Post-wipe')]].map(([v,n])=>`<div><strong>${v}</strong><small>${n}</small></div>`).join('')}</div>
<div class="lead">${news.slice(0,3).map(([date,k],i)=>`<a href="#${k}"><small>News &nbsp; / &nbsp; ${news[i][2]?t('Prossimo wipe','Next wipe'):t('Disponibile','Available')}</small>${title(i)} ↘</a>`).join('')}</div>
<section id="events">${heading('01 / PvE + PvP',t('Eventi in campo','Field events'))}
${[0,1].map(state=>`<div class="wave" id="${state?'next-events':'live-events'}">
<h3>${state?t('Prossimo wipe','Next wipe'):t('Disponibili ora','Available now')}</h3>
<p>${state?t('Arrivano tre nuovi eventi. L’obiettivo è mantenerne attivi almeno due contemporaneamente, compatibilmente con le prestazioni del server.','Three new events are coming. We aim to keep at least two events running at once when server performance allows.'):t('Convogli e basi NPC si possono attaccare anche fuori dagli orari di raid. Apri una scheda per preparare l’assalto.','You can attack convoys and NPC bases even outside raid hours. Open a card to plan your attack.')}</p>
<div class="grid events">${events.map(([n,img,s,v],i)=>s===state?`<button class="card" data-event="${i}"><img loading="lazy" src="${img}.webp" alt="">${tag(s)}${v?'<span class="play">▶</span>':''}<span><b>${n}</b><small>${v?'Video · '+(v=='C'?'02:36':'04:27'):t('Come partecipare','How to play')} ↗</small></span></button>`:'').join('')}</div></div>`).join('')}<p class="small">${t('Filmati originali senza audio. Le immagini dei nuovi eventi sono illustrative.','Original silent videos. Images for upcoming events are illustrative.')}</p></section>
<section id="bases">${heading('02 / '+t('Eventi NPC','NPC events'),t('Basi raidabili','Raidable bases'))}<p>${t('Due esempi di basi NPC su Diamond Ridge. Assalta una base comparsa sulla mappa oppure apri <code>/raids</code> per scegliere il livello e acquistarne una per la tua squadra.','Two NPC bases from Diamond Ridge. Attack a base that spawns on the map or open <code>/raids</code> to choose a difficulty and buy one for your team.')}</p>${gallery(['r12','r17'])}</section>
<section id="map">${heading('03 / '+t('Prossimo wipe','Next wipe'),'COLOSSEUM <em>3750</em>')}<p>${t('Seleziona un numero sulla mappa per esplorare i monumenti e trovare un posto per la tua base.','Select a number on the map to explore monuments and find a place for your base.')}</p><div class="pair"><div><div class="map">${places.map(([n,x,z],i)=>`<button class="pin" title="${n}" aria-label="${n}" style="left:${50+x/37.5}%;top:${50-z/37.5}%">${i+1}</button>`).join('')}</div><select id="poi" aria-label="${t('Altri monumenti','Other monuments')}"><option value="">${t('Altri monumenti e luoghi','Other monuments and locations')}</option>${Object.keys(poi).sort().map(k=>'<option>'+k+'</option>').join('')}</select><div id="coords" class="small"></div></div><div><select id="places" aria-label="${nav.map}">${places.map(([n],i)=>'<option>'+ (i+1)+' · '+n+'</option>').join('')}</select><div class="mapdetail box"></div></div></div><br><h3>Colosseum · Diamond Ridge</h3>${gallery(['arena','inside'])}</section>
<section id="skills">${heading('04 / '+t('Progressione','Progression'),'SkillTree')}${tag(1)}<p>${t('Il nuovo albero parte dal livello 1. Completa un nodo o abbatti un albero per 10 XP, raccogli una coltura matura per 4 XP o finisci di scuoiare un animale per 8 XP. Ogni cinque livelli ottieni un punto. Progressi azzerati al wipe.','The new tree starts at level 1. Finish a node or tree for 10 XP, harvest a mature crop for 4 XP or finish skinning an animal for 8 XP. Earn one point every five levels. Progress resets at wipe.')}</p><div class="pair"><div class="skills"><small>${t('Punti per livello','Points per level')}</small><div class="number" id="level"></div><input id="range" aria-label="${t('Livello','Level')}" type="range" min="1" max="100" value="30"><div id="score"></div><p class="small">${t('Esempio · 40 nodi completi valgono 400 XP. Al livello 5 puoi spendere il primo punto.','Example · 40 full nodes earn 400 XP. Spend your first point at level 5.')}</p></div><div>${details(t('Miniera','Mining'),t('Cinque gradi disponibili dai livelli 5, 15, 30, 50 e 75. Investi nella resa del nodo o nella durata del piccone.','Five ranks unlock at levels 5, 15, 30, 50 and 75. Invest in node yield or pickaxe durability.'))}${details(t('Agricoltura','Farming'),t('Raccogli 25 colture mature per 100 XP e investi nella coltivazione per migliorare i raccolti.','Harvest 25 mature plants for 100 XP and invest in cultivation to improve your harvests.'))}${details(t('Animali','Animals'),t('Specializzati nella produzione di latte e lana oppure allunga la vita del coltello che usi per scuoiare.','Specialise in milk and wool production or extend the life of your skinning knife.'))}<p class="small">${t('MENU → Skill · Nessun bonus ai danni PvP. Punti abilità e crediti dello shop sono indipendenti.','MENU → Skill · No PvP damage bonus. Skill points and shop credits are separate.')}</p></div></div></section>

<section id="raid">${heading('05 / Europe · Rome',t('Quando puoi raidare','Raid windows'))}<div class="pair"><div><h3>${t('Lun – Gio','Mon – Thu')} &nbsp; 18:00 – 23:00</h3><div class="bar"><i style="left:75%;width:20.833%"></i></div><h3>${t('Ven 18:00 → Dom 23:00','Fri 18:00 → Sun 23:00')}</h3><div class="bar"><i style="left:25%;width:73.61%"></i></div><p>${t('Ora italiana. Nel weekend si continua anche di notte. Solo le basi dei giocatori seguono questi orari. Protezione di 48 ore dopo il wipe e 36 ore per i nuovi arrivati.','Italian time. Weekend raids continue overnight. These hours apply only to player bases. Protection lasts 48 hours after wipe and 36 hours for newcomers.')}</p></div><div class="box">${tag(1)}<h3>Raid HUD</h3><p>${t('La nuova barra appare sopra la cintura. Scegli un orario del lunedì. La linea bianca indica il momento selezionato, il rosso la finestra raid.','The new bar sits above your hotbar. Select a time on Monday. White marks the selected time and red shows the raid window.')}</p><div class="bar"><i style="left:75%;width:20.833%"></i><u></u></div><input id="hour" aria-label="${t('Ora','Time')}" type="range" min="0" max="1439" value="1160"><div id="clock"></div></div></div>
${details(t('Regolamento dei raid','Raid rules'),t('Massimo quattro giocatori per squadra. Niente alleanze, un solo team per raid e massimo tre raid al giorno contro basi di giocatori. Vietati la distruzione totale della base, gli attacchi alle fondamenta e il campeggio sul bordo delle cupole.','Up to four players per team. No alliances. One team per raid and up to three player-base raids per day. No wiping out a base, raiding foundations or camping dome edges.'))}</section>
<section id="shop">${heading('06 / '+t('Economia','Economy'),t('Shop e kit','Shop and kits'))}<div class="pair"><div><h3>MENU → Shop</h3><p>${t('Gioca per accumulare crediti e controlla il saldo con /saldo. Acquista attrezzi, elettronica, trappole, munizioni, cibo e decorazioni. Per spostarti puoi scegliere moto, barche e minicopter. Verifica se il mezzo ammette il pagamento in scrap.','Earn credits by playing and check /saldo for your balance. Shop for tools, electronics, traps, ammo, food and decorations. Pick a motorbike, boat or minicopter for travel. Check whether your vehicle accepts scrap.')}</p>${details(t('Kit gratis ogni 36 ore · VIP ogni 24 ore','Free kit every 36 hours · VIP every 24 hours'),t('Apri /kit per ritirare il rifornimento gratuito ogni 36 ore. Il kit di risorse iniziale si ritira una volta per wipe. Con il VIP puoi ritirare il pacchetto Legionario ogni 24 ore da MENU → VIP. Trovi anche il kit Respawn per ripartire dopo una morte. Controlla il tempo residuo prima del prossimo riscatto.','Open /kit to claim a free supply drop every 36 hours. The starter resource kit is available once per wipe. VIP members can claim the Legionary pack every 24 hours from MENU → VIP. The Respawn kit helps you recover after a death. Check the cooldown before claiming again.'))}</div><div class="box">${tag(1)}<h3>Server Rewards</h3><p>${t('Il nuovo shop riunisce kit, VIP, veicoli, basi, convogli e pattuglia. Per il prossimo wipe sono previsti 800 crediti ogni 12 minuti attivi, fino a 4.000 in un’ora. Il bonus giornaliero previsto è di 2.000 crediti dopo 30 minuti attivi. I crediti si azzerano al wipe.','The new shop brings kits, VIP, vehicles, bases, convoys and patrols together. The next wipe is set to offer 800 credits per 12 active minutes, up to 4,000 per hour. The planned daily bonus is 2,000 credits after 30 active minutes. Credits reset at wipe.')}</p>${details(t('Prezzi indicativi in crediti','Estimated prices in credits'),t('Basi','Bases')+' · Easy 2 500 / Medium 5 000 / Hard 8 000 / Expert 12 000 / Nightmare 12 000<br><br>Convoy · Easy 2 500 / Medium 5 000 / Hard 7 000 / Master 10 000<br><br>'+t('Pattuglia 10 000. Sabato e domenica −20% sugli eventi indicati. Verifica sempre il prezzo nel menu.','Patrol 10 000. Saturday and Sunday bring 20% off the listed events. Check the in-game price before buying.'))}</div></div></section>
<section id="vip"><div class="vip">${heading('07 / '+t('Sostieni il server','Support the server'),'VIP COLOSSEUM')}<div class="pair"><div><div class="number">${t('8,99 €','€8.99')}</div><small>${t('30 giorni · Attivazione automatica','30 days · Automatic activation')}</small><p>${t('Usa su Tebex lo stesso account Steam con cui giochi. Il primo kit è disponibile subito. Lascia 18 slot liberi e apri MENU → VIP → Ritira.','Use your in-game Steam account on Tebex. Your first kit is available immediately. Leave 18 inventory slots free and open MENU → VIP → Claim.')}</p>${link('https://colosseum-shop.tebex.store/package/7872782',t('Vedi VIP su Tebex','View VIP on Tebex'),'btn')}</div><div><h3>${t('Vantaggi','Benefits')}</h3><p>${t('25 TC e 25 posti tra letti e sacchi a pelo. Tutte le skin del catalogo VIP, colore in chat e ruolo Sostenitore collegando Discord. Un segnale rifornimenti ogni 12 ore.','25 tool cupboards and 25 combined beds and sleeping bags. All VIP catalogue skins, chat colour and the Supporter role when you link Discord. One supply signal every 12 hours.')}</p>${details(t('Kit Legionario · ogni 24 ore','Legionary kit · every 24 hours'),t('LR-300 e fucile a colpo singolo Blackout, ottica variabile e 160 colpi 5,56. Casco, pettorina, kilt, felpa, pantaloni e stivali Blackout. 4 siringhe, 6 bende e 10 zucche. 1.000 HQM, 1.000 minerale di metallo, 1.000 frammenti di metallo, 5.000 legna e un riciclatore piazzabile.','Blackout LR-300 and single-shot rifle, variable zoom scope and 160 rounds of 5.56. Blackout helmet, vest, kilt, hoodie, pants and boots. 4 syringes, 6 bandages and 10 pumpkins. 1,000 HQM, 1,000 metal ore, 1,000 metal fragments, 5,000 wood and a placeable recycler.'))}</div></div></div></section>
<section id="guide">${heading('08 / '+t('Guida al server','Server guide'),t('Plugin e comandi','Plugins and commands'))}
<div class="grid features">${[
['Blueprint Share',t('Progetti condivisi','Shared blueprints'),t('Condividi i progetti con i compagni di squadra. Se uno di voi impara a costruire un’arma e ne condivide il progetto, anche gli altri possono fabbricarla con i materiali e il banco richiesti.','Share blueprints with teammates. When one player learns a weapon recipe and shares it, the others can craft it with the required materials and workbench.')],
['InstantCraft',t('Crafting istantaneo','Instant crafting'),t('Ti manca una porta per chiudere la base? Con il progetto e le risorse necessarie, avvia la fabbricazione e puoi piazzarla subito.','Need a door to seal your base? With the blueprint and resources ready, craft it and place it immediately.')],
['QuickSmelt',t('Fornaci veloci','Faster furnaces'),t('Trasforma più in fretta il minerale di metallo in frammenti. Metti il minerale in fornace mentre sistemi il bottino e usa i frammenti per rinforzare la base.','Turn metal ore into fragments faster. Start smelting while you sort your loot, then use the fragments to upgrade your base.')],
['GatherManager · LootMultiplier',t('Raccolta e bottino','Gathering and loot'),t('Raccogli risorse per la base e apri casse e barili lungo la strada. Il bottino di base è ×5, con scrap ×10 ed esplosivi ×2.','Gather building supplies and check roadside crates and barrels. Base loot is ×5, with ×10 scrap and ×2 explosives.')],
['Backpacks',t('Zaino persistente','Persistent backpack'),t('Apri <code>/backpack</code> e metti da parte gli oggetti più importanti prima di entrare in un monumento. I 12 slot dello zaino conservano il contenuto alla morte.','Open <code>/backpack</code> before entering a monument. Items in the 12 backpack slots stay with you when you die.')],
['NTeleportation · NoEscape',t('Casa e squadra','Home and team'),t('Salva la base con <code>/home add NOME</code> o chiedi di raggiungere un compagno con <code>/tpr NOME</code>. Il teletrasporto si blocca in combattimento e durante i raid.','Save your base with <code>/home add NAME</code> or request a teleport to a teammate with <code>/tpr NAME</code>. Teleports are blocked in combat and during raids.')],
['RemoverTool',t('Modifica la base','Remodel your base'),t('Hai sbagliato a piazzare un muro? Usa <code>/remove</code> per rimuovere gli elementi consentiti. Durante un raid il comando è disattivato.','Placed a wall in the wrong spot? Use <code>/remove</code> on eligible pieces. The command is disabled during raids.')],
['/skin · /bskin · /sil',t('Skin e cartelli','Skins and signs'),t('Scegli una skin per gli oggetti con <code>/skin</code>, cambia l’aspetto delle costruzioni con <code>/bskin</code> e personalizza i cartelli con <code>/sil</code>.','Use <code>/skin</code> to customise items, <code>/bskin</code> for building skins and <code>/sil</code> to personalise signs.')],
['ColosseumRank',t('Classifiche PvP e PvE','PvP and PvE rankings'),t('Apri <code>/rank</code> e confronta le eliminazioni di giocatori e di NPC nelle due classifiche. Le posizioni sono indipendenti dai livelli delle skill.','Open <code>/rank</code> to compare player and NPC kills on separate boards. Rankings are independent of skill levels.')],
['MENU · Chat',t('Traduzione automatica','Automatic translation'),t('Scegli la lingua dal menu per leggere la chat tradotta e organizzarti con giocatori di altri Paesi.','Select your language in the menu to read translated chat and coordinate with players from other countries.')],
['ColosseumShop',t('Crediti e kit','Credits and kits'),t('Controlla i crediti con <code>/saldo</code>, apri <code>/shop</code> per gli acquisti o <code>/kit</code> per scegliere il tuo equipaggiamento.','Check your credits with <code>/saldo</code>, open <code>/shop</code> to buy supplies or <code>/kit</code> to choose a loadout.')],
['ColosseumRaidTime',t('Protezione raid','Raid protection'),t('Il PvP rimane attivo anche quando le basi sono protette. Consulta gli <a href="#raid">orari dei raid</a> prima di preparare un attacco.','PvP stays active even when bases are protected. Check the <a href="#raid">raid schedule</a> before planning an attack.')]
].map(([name,label,body])=>`<div class="box"><small>${name}</small><h3>${label}</h3><p>${body}</p></div>`).join('')}</div>
${details(t('Tutti i comandi utili','Useful commands'),[
['/info · MENU',t('Regole e lingua della chat tradotta','Rules and translated chat language')],['/shop · /saldo · /kit · /raids',t('Acquisti, crediti, equipaggiamento e basi NPC','Shop, balance, loadouts and NPC bases')],['/backpack',t('Apri lo zaino','Open backpack')],['/home · /tpr · /bandit · /outpost',t('Casa, richiesta a un giocatore o viaggio agli avamposti','Travel home, request a teleport to a player or visit trading hubs')],['/skin · /bskin · /sil',t('Personalizza oggetti, costruzioni e cartelli','Customise items, buildings and signs')],['/remove',t('Rimuovi elementi consentiti fuori dai raid','Remove eligible pieces outside raids')],['/rank · /vote',t('Classifiche e riscossione del voto','Rankings and vote claims')]].map(([k,v])=>'<code>'+k+'</code><br>'+v).join('<br><br>'))}</section>
<section id="shots">${heading('Diamond Ridge &nbsp; / &nbsp; '+t('Dicembre','December')+' 2026',t('Scatti dall’isola','Island gallery'))}<p>${t('Dalle basi in mare all’arena di Paintball, 24 scatti dal wipe di dicembre.','From offshore bases to the paintball arena, 24 snapshots from the December wipe.')}</p><div class="gallery">${album.map(([id,it,eng])=>`<button class="pic" data-pic="${id}"><img loading="lazy" decoding="async" src="${id.replace('dec','thumb')}.webp" alt="${t(it,eng)}"></button>`).join('')}</div></section>
<section id="news">${heading('09 / '+t('Archivio','Archive'),'News')}${news.map(([date,k,s],i)=>`<a class="item" href="#${k}"><time>${date.split('-').reverse().join('.')}</time><b>${title(i)} ↗</b>${tag(s)}</a>`).join('')}</section>
<section id="join">${heading('10 / ITA + EU',t('Entra nel server','Join the server'))}<p>${t('Apri Rust, premi F1, incolla il comando e premi Invio. Oppure cerca COLOSSEUM nella scheda Modded e aggiungilo ai preferiti.','Open Rust, press F1, paste the command and hit Enter. Or search for COLOSSEUM under Modded and add it to favourites.')}</p><div class="row"><code id="cmd">${ip}</code><button class="btn" id="copy">${t('Copia comando','Copy command')}</button><a class="btn ghost" href="steam://connect/194.50.234.156:28080">Steam ↗</a></div></section>
<section id="community"><div class="pair"><div><h3>Community</h3><div class="tools">${[...social,['https://colosseum-rust-x5.github.io/',t('Sito ufficiale','Official site')],['https://www.battlemetrics.com/servers/rust/42070821','BattleMetrics'],['https://rust-servers.net/server/178726/','Rust-Servers.net']].map(([h,n])=>link(h,n)).join('')}</div></div><div class="box"><small>Rust-Servers.net</small><h3>${t('Vota il server','Vote for the server')}</h3><p>${t('2.500 crediti al primo voto e 500 per ogni voto successivo. Puoi votare ogni 24 ore. Poi torna in gioco e scrivi <code>/vote</code> in chat per ritirare i crediti.','Earn 2,500 credits for your first vote and 500 for each subsequent vote. Vote every 24 hours. Return to the game and enter <code>/vote</code> in chat to claim your credits.')}</p>${link(vote,t('Vota ora','Vote now'),'btn')}</div></div></section>
<footer>© COLOSSEUM RUST X5 · ${t('Server non ufficiale, non affiliato a Facepunch Studios.','Unofficial server, unaffiliated with Facepunch Studios.')}<a href="#home">↑ COLOSSEUM</a></footer>`
const menu=$('#menu')
menu.onclick=()=>menu.setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{$('nav').classList.remove('open');menu.setAttribute('aria-expanded','false')}
$('.lang').onclick=()=>{en=!en;try{localStorage.setItem('colosseum-lang',t('it','en'))}catch{}render()}
function open(html){$('article').innerHTML=html;dialog.showModal();dialog.scrollTop=0}
document.querySelectorAll('[data-event]').forEach(b=>b.onclick=()=>{
const [n,img,s,v,body]=events[b.dataset.event]
open((v?'<video controls playsinline autoplay muted preload="none" poster="'+img+'.webp" src="'+v+'.mp4"></video>':'<img src="'+img+'.webp" alt="">')+'<div>'+tag(s)+'<h3>'+n+'</h3><p>'+body+'</p>'+(v?'<small>'+t('Filmato originale senza audio','Original silent video')+'</small>':b.dataset.event==='2'?'<a class="btn" href="#bases" onclick="this.closest(\'dialog\').close()">'+t('Vedi le basi NPC','View NPC bases')+' ↓</a>':'')+'</div>')})
document.querySelectorAll('.pic').forEach(b=>b.onclick=()=>{
let i=album.findIndex(x=>x[0]===b.dataset.pic)
if(i<0)return open(`<img src="${b.dataset.pic}.webp" alt="${b.firstChild.alt}">`)
open(`<img><div class="pager"><button aria-label="${t('Precedente','Previous')}">←</button><span aria-live="polite"></span><button aria-label="${t('Successiva','Next')}">→</button></div>`)
function slide(n){
i=(i+n+album.length)%album.length
const [id,it,eng]=album[i],img=$('article img')
img.src=id+'.webp'
img.alt=t(it,eng)
$('.pager span').textContent=`${i+1} / ${album.length} · ${img.alt}`
}
$('.pager button').onclick=()=>slide(-1)
$('.pager button:last-child').onclick=()=>slide(1)
slide(0)
})
dialog.onkeydown=e=>{if($('.pager')&&['ArrowLeft','ArrowRight'].includes(e.key))$(e.key==='ArrowLeft'?'.pager button':'.pager button:last-child').click()}
const pins=[...document.querySelectorAll('.pin')],sel=$('#places')
function place(i){
sel.selectedIndex=i;pins.forEach((b,j)=>b.classList.toggle('on',i===j))
const [n,x,z,img,body]=places[i]
$('.mapdetail').innerHTML='<h3>'+n+'</h3>'+(img?'<img loading="lazy" class="'+(i?'model':'')+'" src="'+img+'.webp" alt="'+n+'"><small>'+(i?t('Modello RustEdit · riferimento','RustEdit reference model'):'Diamond Ridge')+'</small>':'')+'<p>'+body+'</p>'
}
pins.forEach((b,i)=>b.onclick=()=>place(i));sel.onchange=()=>place(sel.selectedIndex);place(0)
$('#poi').onchange=e=>{document.querySelectorAll('.dot').forEach(el=>el.remove());const pts=poi[e.target.value]||[]
$('#coords').textContent=(pts.length?advice(e.target.value)+' · ':'')+pts.map(([x,z])=>'X '+x+' / Z '+z+(Math.max(Math.abs(x),Math.abs(z))>1875?' · offshore':'')).join('  ·  ')
pts.forEach(([x,z])=>{if(Math.max(Math.abs(x),Math.abs(z))<=1875)$('.map').insertAdjacentHTML('beforeend','<span class="dot" style="left:'+(50+x/37.5)+'%;top:'+(50-z/37.5)+'%"></span>')})}
const r=$('#range'),h=$('#hour')
r.oninput=()=>{let n=+r.value;$('#level').textContent=t('Livello ','Level ')+n;$('#score').textContent=t('Punti guadagnati · ','Points earned · ')+Math.floor(n/5)+' / 20'};r.oninput()
h.oninput=()=>{let n=+h.value,active=n>=1080&&n<1380,fmt=m=>[Math.floor(m/60),m%60].map(x=>String(x).padStart(2,'0')).join(':');$('.bar u').style.left=n/14.4+'%';$('#clock').textContent=fmt(n)+(active?t(' · Chiusura tra ',' · Closes in '):t(' · Apertura tra ',' · Opens in '))+fmt((active?1380:n>=1380?2520:1080)-n)};h.oninput()
$('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(ip);b.textContent=t('Copiato ✓','Copied ✓')}catch{getSelection().selectAllChildren($('#cmd'));b.textContent=t('Premi Ctrl+C','Press Ctrl+C')}}
}
$('#close').onclick=()=>dialog.close();dialog.onclose=()=>{if(!dialog.open)$('article').innerHTML=''};dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
render()
