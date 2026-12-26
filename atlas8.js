function seal(i,cls){
 const {a,k}=data[i]
 return `<span aria-hidden="true" class="sigil ${cls}" style="--h:${i*137%360}">${k===3?'◉':k===5?'◇':a.split(' · ')[0].split(' ').slice(0,2).map(x=>x[0]).join('')}</span>`
}
const modes=['Világtérkép','Szereplők','Variánsok','Kozmikus rend','Képregénytár','Kapcsolati háló','Ereklyék','MCU','Időágak','3D séta']
const ids=k=>data.flatMap((x,i)=>x.k===k?[i]:[])
const card=(i,label=data[i].a)=>`<button onclick="show(${i})">${label} ↗</button>`
const pick=(arr,id,action,v)=>`<select aria-label="Kiválasztás" onchange="${action}">${arr.map((t,i)=>`<option value="${id?i:t}" ${(id?i:t)===v?'selected':''}>${id?t:data[t].a}</option>`).join('')}</select>`
function network(i){panel(5,i);atlas.scrollIntoView()}
function panel(m=0,v){
 atlas.innerHTML='<small>MULTIVERSE NEXUS　 /　08　 ✦　 KUTATÓATLASZ</small><nav>'+modes.map((t,i)=>`<button aria-pressed="${m===i}" onclick="panel(${i})">${t}</button>`).join('')+'</nav><div id="lens8"></div>'
 const strip=atlas.querySelector('nav'),current=strip.children[m]
 strip.scrollLeft=current.offsetLeft-(strip.clientWidth-current.offsetWidth)/2
 const body=document.querySelector('#lens8')
 const grid=list=>'<div class="grid8">'+list.map(i=>`<button onclick="show(${i})">${art(i,'mini8')}<span>${done.includes(i)?'✓ ':''}${data[i].a}</span></button>`).join('')+'</div>'
 if(m===0){
 let j=v??0,id=orbits[j],x=data[id]
 body.innerHTML=`<div class="split8"><div class="chart8"><div class="stars8">${orbits.map((i,l)=>{
 const a=l*2.39996,r=46*Math.sqrt(l/49)
 return `<button aria-label="${data[i].a}" title="${data[i].a}" aria-pressed="${l===j}" style="--c:${l<28?'#ffcd85':l<44?'#79e5fb':'#ec99ff'};left:${50+r*Math.cos(a)}%;top:${50+r*Math.sin(a)}%" onclick="panel(0,${l})"><span>${data[i].a.match(/\d+B?/)[0]}</span></button>`
 }).join('')}</div></div><div><small>VALÓSÁG　${j+1} / 50</small><h2>${x.a}</h2><p>${x.b}</p>${pick(orbits,false,'panel(0,+this.value)',id).replace('panel(0,+this.value)','panel(0,orbits.indexOf(+this.value))')}<p><button onclick="panel(0,${(j+49)%50})">←</button> ${card(id,'Adatlap')} <button onclick="panel(0,${(j+1)%50})">→</button></p>${j<2?`<button class="on" onclick="explore(${j?60:56})">3D séta · ${j?'Brooklyn':'Wakanda'}</button>`:card(x.r[0])}<p class="key8">● Képregény　<b>● Képernyő</b>　<i>● Játék</i></p><a href="https://en.wikipedia.org/wiki/Multiverse_(Marvel_Comics)#List_of_main_alternate_Earths_and_universes" target="_blank" rel="noopener">Világjelölések és források ↗</a></div></div>`
 }else if([1,4,6].includes(m)){
 let list=ids(({1:1,4:17,6:5})[m])
 body.innerHTML=`<h2>${modes[m]} · ${list.length}</h2><input aria-label="Szűrés" type="search" placeholder="Szűrés név vagy tartalom szerint…">${m===4?'<button id="unread8" aria-pressed="false">Csak olvasatlan</button>':''}<div id="hits8"></div>`
 let input=body.querySelector('input'),unread=false
 let fold=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 function filter(){let found=list.filter(i=>(!unread||!done.includes(i))&&fold(data[i].a+' '+data[i].b.split('!')[0]).includes(fold(input.value)));hits8.innerHTML=found.length?grid(found):'Nincs találat.'}
 input.oninput=filter
 if(m===4)unread8.onclick=()=>{unread=!unread;unread8.setAttribute('aria-pressed',unread);filter()}
 body.refresh=filter;filter()
 }else if(m===2||m===7){
 let pairs=m===2?[
 ['Reed Richards','Föld–616',15,'Mentőhajót épít. A tudomány célja, hogy valaki másnak is legyen jövője.','Föld–1610',16,'A Maker saját városában gyorsítja fel a fejlődést. Ki szólhat bele az eredménybe?'],
 ['Steve Rogers','Greenland',89,'Egy barát felkutatásához át kell kelnie a Hulkok földjén.','Timely',124,'Seriffként közvetlenül a város lakóinak felel. Ugyanaz a hűség más léptékben működik.'],
 ['Tony Stark','Technopolis',95,'A páncél itt életfenntartó infrastruktúra. Aki ellenőrzi, mások túléléséről is dönt.','Timely',124,'Egy fegyver megalkotása személyes veszteséghez kötődik. A feltaláló már látja a következményt.'],
 ['Peter Parker','Föld–616',46,'Ben elvesztése után a beavatkozás felelősségét tanulja meg.','Föld–65',126,'Gwen mellett ő az, aki erőt szeretne szerezni. A Gyík tragédiája Gwen döntéseit formálja.'],
 ['Kitty Pryde','X-Men',68,'Az anyagon átjutó mutáns csapattársai életét védi.','Battleworld',105,'A másik világ Kittyje egy olyan Peter Quill-lel találkozik, aki egy korábbi kapcsolatot keres benne.'],
 ['Logan','Fővilág',140,'Az X-Men mellett fiatal mutánsok mentora is lesz.','Pusztaság',90,'Egy bukott világ túlélőjeként a visszavonulás árát mérlegeli.']
 ]:[
 ['Betörések','New Avengers',20,'Két Föld kerül egy térbe. Az Illuminátusoknak órák alatt kell dönteniük két világ sorsáról.','Doctor Strange 2',31,'Reed a valóságok közötti utazás veszélyeként magyarázza a jelenséget.'],
 ['A kesztyű','Infinity Gauntlet',28,'Thanos a Halál elismerését keresi, ezért tüntet el életeket.','Végtelen háború',44,'A filmes Thanos az erőforrások szűkösségével indokolja a tervét.'],
 ['Ultron','Avengers',133,'Hank Pym saját gondolkodásának mintájára épít mesterséges intelligenciát.','Ultron kora',67,'Tony és Bruce a jogarban talált intelligenciát próbálják védelmi rendszerbe illeszteni.'],
 ['Loki','Agent of Asgard',123,'A saját történetét próbálja újraírni, hogy kiléphessen a neki szánt szerepből.','Loki',30,'A TVA irattárában a saját meg nem élt jövőjét látja.'],
 ['Illuminátusok','Föld–616',51,'A titkos csoport tagjai saját közösségeik elől is elrejtik döntéseiket.','Föld–838',31,'A film tanácsa Strange felett ítélkezik. A névegyezés ellenére más a tagság és a történet.']
 ]
 let i=v??0,row=pairs[i]
 body.innerHTML='<h2>'+ (m===2?'Egy név, két sors':'Képregény és film')+'</h2>'+pick(pairs.map(r=>r[0]),true,'panel('+m+',+this.value)',i)+'<div class="split8">'+[1,4].map(t=>`<div class="plate8"><small>0${t===1?1:2} / ${row[t]}</small><h3>${row[0]}</h3><p>${row[t+2]}</p>${card(row[t+1])}</div>`).join('')+'</div>'
 }else if(m===3){
 body.innerHTML='<h2>Kozmikus rend</h2><p>A szerepkörök hatóköre történetenként változik. A sorok a döntések léptékét mutatják.</p>'+[
 ['Valóságokon átívelő ítélet','Ki mérlegeli az univerzumok közös érdekét?','Living Tribunal'],
 ['A rendszeren kívül','A kísérlet kezdeményezői más szabályok szerint működnek.',26,'Beyonder'],
 ['Kozmikus alapelvek','Az idő, a tér és az elmúlás személyes alakban szólal meg.','Eternity','Infinity','Death'],
 ['Világok sorsa','Az egyik bolygókat emészt fel, a másik megfigyeli a választásokat.',27,'Uatu'],
 ['Kölcsönzött hatalom','Battleworld rendje a hatalom forrása és használója közötti kapcsolaton áll.',14,12,13]
 ].map(([a,b,...people],i)=>`<div class="tier8" style="--i:${i}"><strong>${a}</strong><p>${b}</p>${people.map(x=>card(typeof x==='number'?x:data.findIndex(y=>y.a===x))).join(' ')}</div>`).join('')
 }else if(m===5){
 let i=v??12,links=[...new Set([...data[i].r,...data.flatMap((x,j)=>x.r.includes(i)?[j]:[])])].filter(j=>j!==i).sort((a,b)=>Number(!!tie(i,b))-Number(!!tie(i,a)))
 body.innerHTML='<h2>Kapcsolati háló</h2>'+pick(data.map((_,j)=>j),false,'panel(5,+this.value)',i)+'<div class="tree8"><div>'+art(i,'mini8')+card(i)+'</div><div class="edges8">'+links.map(j=>`<button onclick="panel(5,${j})"><small>${tie(i,j)??(data[i].r.includes(j)?data[j].r.includes(i)?'↔ Kölcsönös':'→ Kapcsolódó':'← Ide hivatkozik')}</small><br>${data[j].a}</button>`).join('')+'</div></div>'
 }else if(m===8){
 let paths=[['1984 · A Beyonder kísérlete','Hősök és ellenfelek egy távoli harctérre kerülnek. A 2015-ös történet a címet és a helyszín nevét új helyzetre használja.',19,1,5],['2013 · Két Föld','T’Challa észleli az első betörést. Melyik csoport válaszát követed?',20,2,3],['Illuminátusok','A kiút keresése közben a titoktartás lassan felőrli a bizalmat.',51,4],['Cabal','Namor szövetségesei vállalják a pusztítást. Meddig marad irányítható ez a csoport?',52,4],['2015 · Az utolsó nap','A történetszálak a két Föld találkozásánál futnak össze. Innen két olvasási irány nyílik.',80,6,7],['1984 · Doom terve','Doom már az első történet során megpróbálja elvenni a Beyonder hatalmát. Figyeld meg a későbbi párhuzamot.',12,1],['A trón','A bárók szemszögéből a rend már készen áll. A kérdés az, ki tartja fenn.',81,8],['A mentőhajó','A túlélők emlékei veszélyeztetik a világ elfogadott történetét.',82,8],['2016 · A kilencedik füzet','Reed és Doom vitájában új jelentést kap a világ megmentése. A lezárás az adatlapon nyitható meg.',88]]
 let trail=v||[0],node=paths[trail.at(-1)]
 body.innerHTML='<h2>Secret Wars · Olvasási útvonalak</h2><p>A választások a nézőpontot és az olvasási sorrendet változtatják.</p>'+trail.map((j,t)=>`<button onclick="panel(8,[${trail.slice(0,t+1)}])">${paths[j][0]}</button>`).join(' → ')+`<div class="plate8"><h3>${node[0]}</h3><p>${node[1]}</p>${card(node[2])}</div>`+node.slice(3).map(j=>`<button class="on" onclick="panel(8,[${trail},${j}])">${paths[j][0]} →</button>`).join(' ')+' <button onclick="panel(8)">Újrakezdés</button>'
 }else body.innerHTML='<h2>Astra 6.0 · 27 helyszín</h2>'+regions.map((list,w)=>'<h3>'+names[w]+'</h3><div class="grid8">'+list.map(i=>`<button onclick="explore(${i})">${art(i,'art')}${data[i].a} ↗</button>`).join('')+'</div>').join('')
}
d.addEventListener('close',()=>document.querySelector('#lens8')?.refresh?.())
panel()
