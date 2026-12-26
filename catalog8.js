const orbits=[24,25], ties=new Map()
function tie(i,j){return ties.get(i+','+j)}
function expand(data){
function add(a,b,k,r){return data.push({a,b,k,r})-1}
const index=new Map()
function person(name){return index.get(name)??data.findIndex(x=>x.a===name)}
const teams=`15,57|Fantastic Four
Johnny Storm|Az Emberi Fáklya plazmaburkot von maga köré. Sue öccseként azt is meg kell tanulnia, mikor kérjen segítséget.
Alicia Masters|A vak szobrász tapintással ismeri meg Ben kőarcát. A portréi azt őrzik meg, amit Ben a tükörben nehezen vesz észre.
Puppet Master|Philip Masters radioaktív agyagból mintázott figurákkal irányít embereket. Alicia művészete ennek az erkölcsi ellenpontja.
Annihilus|A Negatív Zóna ura a Kozmikus Irányítórúdhoz köti túlélését. A veszteségtől való félelme egész világokat fenyeget.
Kang|Az időutazó hódító számára a múlt meghódítható terület. Saját más időpontokból érkező változatai is vetélytársai.
Kristoff Vernard|Doom fogadott fia megkapja mentora emlékeit. Mit ér egy örökség, ha a saját személyiségedet kell érte feladnod?
Mole Man|Harvey Elder a felszín alatt talál otthont. A Fantasztikus Négyes első ellenfeleként szörnyek fölött rendelkezik.
Mad Thinker|A számítások mestere szinte minden lépést előre lát. A szabad döntés az a változó, amely újra felborítja terveit.
27,44|Kozmikus történetek
Silver Surfer|Norrin Radd a saját bolygójáért vállalja a hírnök szerepét. Minden új világ kiválasztásakor mások fizetik meg Zenn-La megmenekülését.
Uatu|A Holdról figyelő Szemlélő beavatkozási tilalma próbára kerül, amikor Galactus eléri a Földet.
Adam Warlock|A Lélekkő hordozója belülről ismeri a kő foglyainak világát. Magusban saját lehetséges jövőjével találkozik.
Gamora|Thanos nevelt lánya a tőle kapott kiképzést végül ellene is fordítja.
Nebula|Az Infinity Gauntlet lapjain Thanos úgy gondolja, teljesen kiszolgáltatottá tette. Éppen ezért nem számol vele a döntő pillanatban.
Drax|Arthur Douglas új teste egyetlen célra készült, Thanos elpusztítására. Mi marad ebből az identitásból a küldetés után?
Rocket|A taktikus fegyvermester gyakran hamarabb vesz észre egy kijáratot, mint társai a csapdát. Groot beszédét is érti.
Groot|A növényi lény egy letört hajtásból is képes újranőni. Barátai a szavak mögötti hangsúlyból értik meg.
Richard Rider · Nova|A Nova Corps emberi tagja az Annihilation során egy egész alakulat erejét és felelősségét viseli.
Ronan|A Kree Birodalom vádlójaként egyszerre képviseli és hajtja végre az ítéletet. Fegyvere az Univerzális Fegyver.
Quasar|Wendell Vaughn a kvantumpántok energiáját formálja. A megfontoltság, amelyet korábban gyengeségnek véltek, segít irányítani őket.
Terrax|A kőzeteket mozgató Tyros már Galactus szolgálata előtt is uralkodó volt. Hírnökként sem mond le saját hatalmáról.
Eternity|Az Örökkévalóság egy univerzum egészét képes emberi alakban megjeleníteni. A vele folytatott beszélgetésben a kozmosz maga válaszol.
Infinity|A Végtelenség a tér kozmikus megszemélyesítője. Eternity párjaként a mérhető távolságok határán túlra mutat.
Death|A Halál alakjában kozmikus elv kap arcot. Thanos az ő elismerését keresi az Infinity Gauntlet történetében.
Living Tribunal|A háromarcú bíró a valóságok egyensúlyát mérlegeli. Ítéletei egyetlen univerzum érdekein túlra tekintenek.
Beyonder|Az 1984-es Secret Wars kísérletének kezdeményezője a vágyat és a konfliktust vizsgálja. A későbbi Beyonders csoport külön adatlapot kapott.
Mephisto|A démon alkui a kimondott kívánság és a valódi szándék közti rést használják ki.
50,128|Mutánsok
Charles Xavier|A telepata iskolát alapít a fiatal mutánsoknak. Emlékekhez való hozzáférése a bizalom határait is próbára teszi.
Jean Grey|Telekinézissel tárgyakat, telepátiával gondolatokat ér el. A Főnix történeteiben az emlékezet és az én határai is elmosódnak.
Ororo Munroe · Vihar|Az időjárás irányítója képességei elvesztése után is vezető marad. Küklopsszal vívott párbaja ezt teszi láthatóvá.
Hank McCoy · Bestia|A genetikus saját testén kísérletezik. Tudományos kíváncsisága az Illuminátusok döntéseiben is szerepet kap.
Bobby Drake · Jégember|A hő elvonásával jeget formál. Amikor a teste is jéggé válik, egyre kevésbé egyértelmű, hol ér véget az alakja.
Warren Worthington|Angyal szárnyainak elvesztése után Apokalipszis ajánlatot tesz neki. Az új fémszárnyak ára az engedelmesség.
Rogue|Érintéssel emlékeket és képességeket vesz át. Carol Danvers emlékei jóval az érintés után is vele maradnak.
Gambit|A cajun tolvaj mozgási energiával tölti fel kártyáit. A múltját őrző titkok a csapat bizalmát veszélyeztetik.
Kurt Wagner · Árnyék|Teleportáláskor röviden egy másik dimenzión halad át. A biztonságos érkezéshez ismernie kell a célt.
Colossus|Pjotr szerves acéllá változik. A festészethez vonzódó férfinak gyakran a csapat legerősebb harcosaként kell fellépnie.
Magik|Illyana Limbo kapuin keresztül utazik. A testvérének rövid távollét számára éveket jelentett.
Cable|Nathan Summers a jövőben nő fel. Telekinézisének egy részével folyamatosan a testét támadó vírust tartja féken.
Bishop|A jövő rendfenntartója energiát nyel el és bocsát vissza. A múltban a történelemkönyveiből ismert hősökkel találkozik.
Emma Frost|A telepata gyémánttestben ellenáll a fizikai sérüléseknek, viszont ilyenkor elesik gondolatolvasó képességétől.
Mystique|Raven mások külsejét veszi fel. Családtagjai sokszor jobban ismerik az álneveit, mint a terveit.
Destiny|Irene Adler lehetséges jövőket lát. Naplói mások kezében maguk is befolyásolják a megjósolt eseményeket.
Legion|David Haller eltérő személyiségei más és más képességeket hordoznak. Egy időutazása indítja el az Apokalipszis korát.
Havok|Alex Summers kozmikus energiát alakít plazmává. Scott öccseként saját vezetői hangot keres.
Polaris|Lorna Dane mágneses képességei apjáéra emlékeztetnek. Magneto örökségéhez való viszonya folyton változik.
Psylocke · Betsy|A telepata pszichés pengével összpontosítja erejét. Britanniához a Braddock családon keresztül is kötődik.
Jubilee|Jubilation robbanó fénygömböket hoz létre. A csapatot eleinte rejtekhelyéről, kívülállóként ismeri meg.
Laura Kinney|Logan genetikai örökségével nő fel fegyvernek szánva. A Rozsomák név felvétele már a saját döntése.
Deadpool|Wade Wilson regenerációja rendkívüli sérüléseket tesz túlélhetővé. Az olvasó megszólításával a történet kereteit is átlépi.
Sabretooth|Victor Creed érzékei és gyógyulása Loganét idézik. Kettejük harca rendre személyes emlékeket hoz felszínre.
Mr. Sinister|Nathaniel Essex családfákban keresi a megfelelő genetikai kombinációt. A Summers családot generációkon át figyeli.
Forge|Ösztönösen érti a szerkezetek működését. Egy képességeket kioltó találmánya Vihar sorsát is megváltoztatja.
46,99|Pókháló
Mary Jane Watson|A színpadon szerzett tapasztalata segít felismerni Peter hétköznapi szerepjátékát. Sokáig ő is titkolja, mennyit tud.
May Parker néni|Ben halála után Peterrel ketten tartják össze a családot. Peter gyakran éppen előtte próbálja elrejteni sérüléseit.
Ben Parker|Peter nagybátyjának elvesztése egy elmulasztott közbelépés következménye. Ebből nő ki Peter felelősségtudata.
Norman Osborn|A Zöld Manó üzleti befolyását személyes bosszúval kapcsolja össze. Peter civil életét is célba veszi.
Harry Osborn|Peter barátja apja titkos örökségére bukkan. A Manó maszkja egyszerre jelent számára közelséget és veszélyt.
Eddie Brock|Peter egykori szimbiótája és az újságíró közös sérelmekből formálja meg Venomot.
Cletus Kasady|A Venom szimbióta utódja a sorozatgyilkossal egyesül. Carnage megállítása miatt régi ellenségek fognak össze.
Felicia Hardy|A Fekete Macska betörőként és szövetségesként is felbukkan. Peter maszkos és civil életéhez különbözően viszonyul.
Curt Connors|A hiányzó karját visszanöveszteni próbáló kutató hüllők regenerációját tanulmányozza. A kísérletből születik a Gyík.
Adrian Toomes|A Keselyű saját repülőhámjával fordítja előnyére a mérnöki tudását. Ellenfelei a kora miatt rendszeresen alábecsülik.
Mysterio|Quentin Beck filmes trükkökkel hamisít bizonyítékot. Pókembernek az érzékei hitelességét is ellenőriznie kell.
Kraven|Sergei Kravinoff a vadászat végső próbájának tekinti Pókembert. A Kraven utolsó vadászatában a helyét is elfoglalja.
Miguel O’Hara|Az Alchemax genetikusa saját DNS-ének megváltozása után karmokkal kapaszkodik. A 2099-es vállalati renddel kerül szembe.
Mayday Parker|Peter és Mary Jane lánya a családi múlt nyomait követve válik Spider-Girllé. Apja pontosan tudja, mit kockáztat.
Jessica Drew|A Spider-Woman nevet viselő kém bioelektromos csapásokra képes. A hálózatok világában fedett ügynökként is otthon van.
Cindy Moon|A Petert megcsípő pók őt is eléri. Silk hosszú elzártság után keresi eltűnt családját.
Ben Reilly|Peter klónja közös emlékekkel indul útnak. A Scarlet Spider névvel külön életet próbál teremteni.
Hobie Brown · Spider-Punk|A punkzenész gitárja a tiltakozás eszköze. Hálóvetőként a tekintélyelvű hatalom ellen szervez közösséget.
Peter Porker|A pók eredetileg is pók volt, mielőtt egy radioaktív malac megharapta. A Spider-Ham történetek így fordítják ki Peter eredetét.
Peni Parker|Az SP//dr pilótáját pszichés kapcsolat fűzi a gépben lakó pókhoz. A feladatot apja után örökli.
134,135|Bosszúállók és szövetségesek
Thor Odinson|Asgard villámistene számára a méltóság kérdése akkor válik igazán személyessé, amikor más emeli fel a kalapácsát.
Bruce Banner|A gammarobbanást túlélő kutató Hulk alakjában saját elfojtott indulataival találkozik. A két én viszonya történetenként változik.
Natasha Romanoff|A Vörös Szobában kiképzett kém múltbeli kapcsolatait a Bosszúállók oldalán is felhasználja.
Clint Barton|A cirkuszi íjász különleges erő nélkül keresi a helyét a csapatban. Brooklynban a ház lakói is számítanak rá.
Wanda Maximoff|A Skarlát Boszorkány valóságformáló ereje a House of M során egész családok történetét írja át.
Pietro Maximoff|A szupergyors Pietro testvére védelmében hozott döntése a House of M fordulópontja.
Vision|Ultron alkotása képes változtatni teste sűrűségét. A Bosszúállókhoz csatlakozva alkotója céljait is felülírja.
Janet van Dyne|A Darázs parányi méretben repül és energiacsapást mér. A Bosszúállók alapítójaként a csapat nevét is ő javasolja.
Scott Lang|A volt betörő lánya megmentéséért szerzi meg Hank Pym felszerelését. Később annak beleegyezésével lesz Hangya.
Sam Wilson|A Sólyom légi felderítésben jártas. A pajzs átvételekor el kell döntenie, mit képviseljen Amerika Kapitányként.
Bucky Barnes|Steve egykori társa Tél Katonájaként tér vissza. Emlékeinek helyreállása után együtt kell élnie a parancsra végzett tettekkel.
James Rhodes|Tony barátja a Vasember páncélját is viselte. Hadigépként a katonai tapasztalatát saját felszereléssel párosítja.
Nick Fury|A S.H.I.E.L.D. vezetőjeként információt oszt meg és tart vissza. A titkolózás a szövetségesei bizalmába kerülhet.
Shuri|Wakanda hercegnője bátyja távollétében a Fekete Párduc feladatát is vállalja. A korona saját döntésekre kényszeríti.
Monica Rambeau|Elektromágneses sugárzássá tud alakulni. A Marvel Kapitány nevet a Bosszúállók vezetőjeként is viselte.
Kamala Khan|Jersey City alakváltó hőse Carol példáját követi. A Ms. Marvel név alatt saját közössége gondjaira keres megoldást.
Kate Bishop|Clint mellett szintén a Sólyomszem nevet használja. Magánnyomozóként a megfigyelés legalább olyan fontos neki, mint a célzás.
Jennifer Kale|A floridai mocsarakhoz kötődő varázslónő a Man-Thing történeteiben más világok átjáróival találkozik.
Hercules|Az olümposzi hős a régi próbák után modern csapatokban tanul együttműködést. Thorral való versengése gyakran baráti.
Black Bolt|Attilan uralkodójának egyetlen suttogása is pusztító. Medusa gyakran közvetíti az akaratát.
Crystal|Az embertelen hercegnő az elemeket irányítja. A Fantasztikus Négyesben Sue feladatait is átvette.
13,139|Mágia és az utcák
Wong|Strange szövetségese a Sanctum védelmét és a mindennapi élet folytonosságát biztosítja.
Clea|A Sötét Dimenzióból érkező varázslónő saját birodalmának felszabadításáért harcol. Strange tanítványából a társa lesz.
Dormammu|A Sötét Dimenzió ura más valóságokat akar bekebelezni. Strange többször egy ígéret pontos szövegével tartja távol.
Baron Mordo|Az Ősmágus tanítványaként a mestere helyére pályázik. Összeesküvése tereli Strange-et a mágia tanulása felé.
Agatha Harkness|Franklin Richards nevelőjeként bukkan fel a családnál. Később Wanda mágikus képzésében is részt vesz.
Marc Spector|A zsoldos Khonshu szolgálatában tér vissza a halál küszöbéről. Holdlovagként az isten szándékait is megkérdőjelezi.
Blade|Eric Brooks életét már születésekor meghatározza egy vámpírtámadás. Vadászként belülről ismeri ellenfelei természetét.
Johnny Blaze|A motoros kaszkadőr egy alku után válik a bosszú szellemének hordozójává. A lángoló koponya az átalakulás jele.
Frank Castle|Családja halála után Megtorlóként háborút indít a szervezett bűnözés ellen. Matt számára az eszközei elfogadhatatlanok.
Elektra|Matt egykori szerelme bérgyilkosként tér vissza. A Kézhez fűződő múltja újra meg újra közéjük áll.
Wilson Fisk|A Vezér törvényes üzletek mögé rejti hálózatát. Matt titkának megismerése után annak civil életét is támadja.
Bullseye|A bérgyilkos hétköznapi tárgyakat is halálos pontossággal hajít el. Matt környezetében is áldozatokat keres.
Luke Cage|Egy börtönkísérlet acélkeménységű bőrt ad neki. Harlemben megbízásokat vállal, és Danny Randdel társul.
Danny Rand|K’un-Lunban szerzi meg a Vasököl erejét. A koncentrált csít egyetlen ütésbe képes sűríteni.
Jessica Jones|A magánnyomozó saját manipuláltságának tapasztalatával hallgatja meg ügyfeleit. Az Alias irodában rendkívüli ügyeket is vállal.
Misty Knight|A volt rendőr elvesztett karját Stark bionikus protézise pótolja. Colleen Winggel nyomozóirodát működtet.
Colleen Wing|A kardforgató nyomozó Misty oldalán dolgozik. Danny Rand New York-i kapcsolatai között is fontos szerepe van.
Howard the Duck|Egy másik világból érkező kacsa szemével az emberi hétköznapok szabályai válnak abszurddá.
Squirrel Girl|Doreen a mókusokkal is szót ért. Galactus érkezésekor egy másik táplálékforrás felkutatásával oldja fel a konfliktust.`
let refs,topic
for(let line of teams.split('\n')){
 let [a,b]=line.split('|')
 if(/^\d/.test(a)){refs=a.split(',').map(Number);topic=b}
 else index.set(a,add(a,b+' · Tematikus útvonal — '+topic,1,refs.slice()))
}
for(let line of `15|csapattársak|Johnny Storm
41|testvérek|Johnny Storm
45|társak|Alicia Masters
Alicia Masters|mostohaapa és lánya|Puppet Master
12|fogadott család|Kristoff Vernard
27|hírnök és ura|Silver Surfer
27|hírnök és ura|Terrax
Uatu|Galactus érkezése|Silver Surfer
44|nevelőapa és lánya|Gamora
44|ellenfelek|Drax
44|a kesztyűért küzdenek|Nebula
44|megszállottság|Death
Rocket|útitársak|Groot
49|az Őrzők|Rocket
49|az Őrzők|Gamora
26|kozmikus konfliktus|Living Tribunal
Eternity|kozmikus pár|Infinity
Beyonder|az első Battleworld|19
Charles Xavier|apa és fia|Legion
Charles Xavier|barátok és vitapartnerek|128
50|testvérek|Havok
50|apa és fia|Cable
50|társak|Jean Grey
Jean Grey|mentor és tanítvány|Charles Xavier
128|apa és lánya|Polaris
Colossus|testvérek|Magik
Rogue|házastársak|Gambit
Rogue|átvett emlékek|138
Mystique|házastársak|Destiny
Mystique|család|Kurt Wagner · Árnyék
Forge|elveszett képesség|Ororo Munroe · Vihar
140|genetikai örökség|Laura Kinney
140|ellenfelek|Sabretooth
129|a Halál lovasa|Warren Worthington
66|ikertestvérek|Psylocke · Betsy
46|család|May Parker néni
46|örökség|Ben Parker
46|klón és eredeti|Ben Reilly
46|közös eredet|Cindy Moon
46|társak|Mary Jane Watson
Mary Jane Watson|anya és lánya|Mayday Parker
Norman Osborn|apa és fia|Harry Osborn
Eddie Brock|rokon szimbióták|Cletus Kasady
Eddie Brock|Venom hordozói|130
Thor Odinson|a kalapács hordozói|48
Thor Odinson|család|136
Thor Odinson|méltóság próbája|70
Wanda Maximoff|ikertestvérek|Pietro Maximoff
Wanda Maximoff|házasság|Vision
67|alkotó és alkotás|Vision
133|alapítótársak|Janet van Dyne
133|a Hangya öröksége|Scott Lang
134|a pajzs öröksége|Sam Wilson
134|háborús bajtársak|Bucky Barnes
Clint Barton|közös hősnév|Kate Bishop
135|páncélt viselő barátok|James Rhodes
18|testvérek|Shuri
138|példakép|Kamala Khan
141|házastársak|Black Bolt
141|testvérek|Crystal
13|szövetség|Wong
13|házastársak|Clea
Clea|rokonok és ellenfelek|Dormammu
13|rivális tanítványok|Baron Mordo
Agatha Harkness|mágikus képzés|Wanda Maximoff
139|régi szerelem|Elektra
139|ellenségek|Wilson Fisk
139|erkölcsi vita|Frank Castle
Elektra|ellenfelek|Bullseye
Luke Cage|házastársak|Jessica Jones
Luke Cage|üzlettársak|Danny Rand
Misty Knight|nyomozótársak|Colleen Wing`.split('\n')){
 let [a,label,b]=line.split('|'),i=resolve(a),j=resolve(b)
 ties.set(i+','+j,label);ties.set(j+','+i,label)
 for(let [x,y] of [[i,j],[j,i]])if(!data[x].r.includes(y))data[x].r=[...data[x].r,y]
}
const worlds=`65|Gwen hálója|Gwen kapja az erőt, Peter a Gyík útjára lép.|Edge of Spider-Verse #2|126
295|Apokalipszis kora|Xavier korai halála után Magneto vezeti az ellenállást.|X-Men: Alpha|129
311|Erzsébet udvara|A hősök a kora újkori Anglia udvari intrikái közé érkeznek.|Marvel 1602|40
712|Squadron Supreme|A csapat maga vállalja a társadalom újjászervezését.|Squadron Supreme|120
811|Az Őrrobotok jövője|Kitty tudata a múltban próbálja megelőzni a mutánsüldözést.|Uncanny X-Men #141|68
928|Nueva York|A vállalatok uralta jövőben az Alchemax egyik kutatója hálót vet.|Spider-Man 2099|Miguel O’Hara
982|A következő nemzedék|A Parker családban az új generáció örökli a hálóvetőt.|What If? #105|Mayday Parker
1287|Morituri|A megszállók ellen kapott képességek használóik életébe kerülhetnek.|Strikeforce: Morituri|24
1298|A Hatok|Havok egy másik Alex testében ébred, ismerős, de megváltozott társak között.|Mutant X|Havok
2149|Éhség|A fertőzött hősök megtartják intelligenciájukat, így más világokat is fenyegetnek.|Marvel Zombies|101
2301|Mangaverzum|Peter nindzsaként viszi tovább a pókklán örökségét.|Marvel Mangaverse|46
6160|Az átírt eredet|A Maker időben közbelépve akadályozza meg a hősök születését.|Ultimate Invasion|16
7642|Közös égbolt|Pókember és Superman ugyanazon a világon találkozik.|Superman vs. The Amazing Spider-Man|46
8101|A majmok világa|A Gibbon olyan társadalomra talál, ahol a majmok alkotják a hősök csapatát.|Marvel Apes|46
8311|Pókmalac|Az állati hősök világában még a radioaktív csípés iránya is megfordul.|Marvel Tails|Peter Porker
9591|Romok|Phil Sheldon egy olyan világot jár be, ahol a csodák katasztrófákká váltak.|Ruins|Bruce Banner
9602|Amalgám|A két kiadó hősei összeolvadnak. Dark Claw Logan és Batman vonásait viseli.|Amalgam Comics|140
9997|Föld X|A szuperképességek mindennapossá válása új szerepet ad a régi hősöknek.|Earth X|134
20051|Első kalandok|Önállóan is követhető történetekben Peter az iskola és a hőslét között ingázik.|Marvel Adventures Spider-Man|46
21798|Bosszúállók nélkül|A Squadron Supreme foglalja el a legismertebb hőscsapat helyét. Blade emlékei kilógnak a képből.|Heroes Reborn (2021)|Blade
21923|Logan útja|A megtört Logan a Pusztaság határát átlépve más tartományokba kerül.|Old Man Logan (2015)|90
40081|Erő nélkül|Peter, Matt és Logan különleges képességek nélkül kerülnek erkölcsi válaszút elé.|Powerless|139
58163|Az M-ház|A Maximoff család uralma alatt a mutánsok társadalmi helyzete megfordul.|House of M (2005)|Wanda Maximoff
90214|Noir|A gazdasági világválság idején Peter a korrupció nyomába ered.|Spider-Man Noir|46
148611|Új univerzum|A Fehér Esemény hétköznapi emberek életét változtatja meg.|Star Brand|24
807128|A gonoszok győzelme|A hősök bukása után Logan családapaként próbál távol maradni az erőszaktól.|Wolverine #66|140
42|Az elveszett pók|A dimenzióból elkerült pók hiánya Miles sorsát is átírja.|Across the Spider-Verse|17
1610B|Brooklyn kapuja|Egy részecskegyorsító különböző világok hálós hőseit sodorja össze.|Into the Spider-Verse|17
6799|A rajzolt háló|Peter újságfotósként próbálja dokumentálni saját hőstetteit.|Spider-Man (1967)|46
8096|Menekülő mutánsok|A szétszóródott csapatot Logan próbálja újra egyesíteni.|Wolverine and the X-Men|140
11052|Bayville|A mutánsok középiskolásként igyekeznek elrejteni képességeiket.|X-Men: Evolution|50
12041|Fury tanítványai|Peter egy fiatal hősökből álló csapatban kap kiképzést.|Ultimate Spider-Man (2012)|Nick Fury
14123|San Fransokyo|Hiro egy ápolórobot segítségével nyomoz bátyja halála után.|Big Hero 6|24
15866|A másik bolygó|Reed kísérleti átjárója egy idegen tájhoz és a csapat átalakulásához vezet.|Fantastic Four (2015)|15
17040|David emlékei|A néző David Haller bizonytalan emlékein át ismeri meg a világot.|Legion|Legion
17372|A földalatti hálózat|Egy család a mutánsmenekülteket segítő ellenálláshoz csatlakozik.|The Gifted|Polaris
10022|Sakaar arénája|A száműzött Hulk gladiátorként talál társakra.|Planet Hulk (2010)|Bruce Banner
26496|Kettős műszak|Peter laborban dolgozik, miközben az iskolát és a hálóvetést is össze kell egyeztetnie.|The Spectacular Spider-Man|46
51778|Leopardon|Takuya Yamashiro óriásrobotot is bevet az idegen támadók ellen.|Supaidāman|46
92131|Jubilee érkezése|Egy bevásárlóközpontban indul a fiatal mutáns találkozása az X-Mennel.|X-Men (1992)|Jubilee
121347|Az alku|Johnny apja életéért köt egyezséget, majd a démon adósságot hajt be.|Ghost Rider (2007)|Johnny Blaze
634962|A hírnök|Norrin Radd távoli bolygók között kutat múltja után.|Silver Surfer (1998)|Silver Surfer
6109|A mesterek támadása|Doom szövetsége ellen több hőscsapatból válogathatsz.|Marvel: Ultimate Alliance|12
7964|Alison kiképzése|Magma szemszögéből nyílik meg Xavier iskolája.|X-Men Legends|Charles Xavier
13122|Kockákra hullva|A széttört szörfdeszka kozmikus darabjaiért folyik a verseny.|LEGO Marvel Super Heroes|Silver Surfer
20824|Az imposztor|A lopással megvádolt Pókember saját hasonmása után nyomoz.|Spider-Man (2000)|46
21178|A bírság|Egy elhibázott vadászat után az Őrzők a Nova Corps bírságát próbálják kifizetni.|Guardians of the Galaxy (2021)|49
38264|A nap után|Kamala a szétesett Bosszúállók nyomát keresi az A-Day után.|Marvel’s Avengers|Kamala Khan`
function resolve(s){let id=/^\d+$/.test(s)?+s:person(s);if(!data[id])throw Error(s);return id}
for(let row of worlds.split('\n')){
 let [num,title,detail,source,link]=row.split('|')
 orbits.push(add('Föld–'+num+' · '+title,detail+' Kiindulópont — '+source+'.',3,[...new Set([resolve(link),24])]))
}
for(let row of `Kozmikus Kocka|A gondolatot valósággá alakító tárgy hatalmát a használó képzelete is korlátozza. A Vörös Koponya ellen Steve gyakran ezt használja ki.|134|44
Ezüst Utazó deszkája|Norrin gondolattal irányítja. A deszka elválasztása a hírnöktől rövid időre megváltoztatja az üldözés esélyeit.|Silver Surfer|27
Vibrániumpajzs|Steve korongja elnyeli az ütések energiáját. Amikor más viseli, a tárgy politikai jelentése is megváltozik.|134|Sam Wilson
Agamotto Szeme|Strange amulettje leleplezheti a megtévesztést. A filmekben egy Végtelen Kő rejtekhelye is.|13|31
Sötétség Könyve · Darkhold|Chthon szövege hatalmat kínál, közben az olvasó feletti befolyását növeli. A filmben az álomjárás eszköze.|Wanda Maximoff|31
Cerebro|A telepátiát felerősítő gép segít megtalálni más mutánsokat. Ugyanez a keresés rossz kezekben célpontlistát ad.|Charles Xavier|128
Pym-részecskék|A méretváltás technológiáját több hős örökli. Scott számára egy betöréskor válik életmentő eszközzé.|133|Scott Lang
Kozmikus Irányítórúd|Annihilus a rúd energiájával hosszabbítja meg életét. A tárgy elvesztése számára az idő elvesztése is.|Annihilus|15
Lélekkő|A benne rejlő világ miatt egy elragadott lélek sorsa a kövön belül is folytatódhat.|Adam Warlock|28
A Végső Megsemmisítő|Reed a Galactus elleni első összecsapás végén olyan fegyvert mutat fel, amely saját használóját is veszélyezteti.|Uatu|27`.split('\n')){
 let [a,b,x,y]=row.split('|');add(a,b,5,[resolve(x),resolve(y)])
}
}
