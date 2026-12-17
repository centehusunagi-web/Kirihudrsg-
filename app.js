/* Mis animes: lógica de la página. Se carga desde index.html */
{
var DAYS=["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"],ORDER=[1,2,3,4,5,6,0];
var ST={viendo:"Viendo",pendiente:"Pendiente",terminado:"Terminado"};
var KEY="mis-animes-v1",items=[],filter="viendo",askDel=-1;
var SEASON=[["The Apothecary Diaries 3",5],["Black Clover 2",6],["Ranma ½ 3",6],["Tokyo Revengers: War of the Three Titans",6],["Blue Box 2",0],["Aoashi 2",0],["Reborn as a Space Mercenary",0],["Uncle's Obsession with Cute Things",0],["Hotel Inhumans 2",0],["From Far Away",0],["Overgeared",0],["Ace of Diamond act II",0],["Mission: Yozakura Family 2",0],["One Piece",0],["The Detective Is Already Dead 2",3],["Sasaki and Peeps 2",3],["Magic Knight Rayearth (2026)",3],["Chitose Is in the Ramune Bottle",2],["Devils' Crest",5],["Welsh & Shedar",5]];
var CLASSICS=["Naruto","Naruto Shippuden","Dragon Ball Z","Fullmetal Alchemist: Brotherhood","Death Note","Attack on Titan","Cowboy Bebop","Neon Genesis Evangelion","Hunter x Hunter (2011)","Bleach","Steins;Gate","Code Geass","One Punch Man","My Hero Academia","Demon Slayer","Jujutsu Kaisen","Sailor Moon","Slam Dunk","Haikyu!!","Gintama","Mob Psycho 100","Vinland Saga","Fruits Basket","Clannad","Monster","Berserk (1997)","Trigun","Samurai Champloo","Ghost in the Shell","Akira","Spirited Away","Princess Mononoke","Your Name","Sword Art Online","Tokyo Ghoul","Chainsaw Man","Spy x Family","Frieren: Beyond Journey's End","Dr. Stone","Fairy Tail","Fire Force","Dragon Ball","Yu Yu Hakusho","Rurouni Kenshin","Death Parade","Violet Evergarden"];
var LISTS={"Clásicos":CLASSICS,
"Acción":["Dragon Ball Super","Dragon Ball Daima","Black Clover","Fate/Zero","Fate/stay night: Unlimited Blade Works","Solo Leveling","Kaiju No. 8","Dandadan","Hell's Paradise","Blue Exorcist","Soul Eater","D.Gray-man","Akame ga Kill!","Bleach: Thousand-Year Blood War","Baki","Record of Ragnarok","Toriko","Fist of the North Star","Saint Seiya","The Seven Deadly Sins","Overlord","Cyberpunk: Edgerunners","Parasyte: The Maxim","Tokyo Revengers"],
"Romance y comedia":["Toradora!","Kaguya-sama: Love Is War","Horimiya","Your Lie in April","Kimi ni Todoke","Ouran High School Host Club","Lovely Complex","Nana","Komi Can't Communicate","The Quintessential Quintuplets","My Dress-Up Darling","Bocchi the Rock!","Nichijou","Grand Blue","KonoSuba","The Disastrous Life of Saiki K.","Azumanga Daioh","Lucky Star","K-On!","Wotakoi","Rascal Does Not Dream of Bunny Girl Senpai","My Teen Romantic Comedy SNAFU","Blue Spring Ride","Maid Sama!","Blue Box","Ranma ½"],
"Fantasía e isekai":["Re:Zero","Mushoku Tensei","That Time I Got Reincarnated as a Slime","No Game No Life","Made in Abyss","The Ancient Magus' Bride","Delicious in Dungeon","The Rising of the Shield Hero","Log Horizon","Magi","Little Witch Academia","The Promised Neverland","Spice and Wolf","Inuyasha","Fushigi Yuugi","Magic Knight Rayearth","Cardcaptor Sakura","Digimon Adventure","Pokémon","Yona of the Dawn","Grimgar of Fantasy and Ash","Fruits Basket (2019)"],
"Deportes":["Kuroko's Basketball","Blue Lock","Ace of Diamond","Hajime no Ippo","Yowamushi Pedal","Free!","The Prince of Tennis","Captain Tsubasa","Initial D","Megalo Box","Chihayafuru","Run with the Wind","Eyeshield 21","Hikaru no Go","Major","Giant Killing","Welcome to the Ballroom","Ping Pong the Animation","Baby Steps","Aoashi"],
"Ciencia ficción":["Mobile Suit Gundam","Mobile Suit Gundam: The Witch from Mercury","Psycho-Pass","Ergo Proxy","Serial Experiments Lain","Planetes","Space Brothers","Gurren Lagann","FLCL","Knights of Sidonia","Ghost in the Shell: Stand Alone Complex","Darling in the Franxx","Vivy: Fluorite Eye's Song","86 Eighty-Six","Eureka Seven","Macross","Legend of the Galactic Heroes","Pluto","Astro Boy","Doraemon"],
"Drama y misterio":["Erased","Higurashi: When They Cry","Another","Paranoia Agent","Hyouka","The Apothecary Diaries","Odd Taxi","Hell Girl","Junji Ito Collection","Anohana","March Comes in Like a Lion","Mushishi","Natsume's Book of Friends","Barakamon","Yuri!!! on Ice","Orange","Charlotte","Angel Beats!","Detective Conan","Welcome to the NHK","The Detective Is Already Dead"],
"Películas":["My Neighbor Totoro","Howl's Moving Castle","Kiki's Delivery Service","Castle in the Sky","Nausicaä of the Valley of the Wind","Ponyo","The Boy and the Heron","Weathering with You","Suzume","A Silent Voice","Perfect Blue","Paprika","Grave of the Fireflies","The Girl Who Leapt Through Time","Wolf Children","Summer Wars","Mirai","Belle","Demon Slayer: Mugen Train","Jujutsu Kaisen 0","Dragon Ball Super: Broly","One Piece Film: Red","Evangelion: 3.0+1.0","Look Back","The First Slam Dunk","Chainsaw Man: Reze Arc"]};
LISTS["Mecha"]=["Mobile Suit Zeta Gundam","Mobile Suit Gundam Wing","Mobile Suit Gundam SEED","Mobile Suit Gundam 00","Mobile Suit Gundam: Iron-Blooded Orphans","Mobile Suit Gundam 0080: War in the Pocket","Mobile Suit Gundam Unicorn","Mobile Suit Gundam Thunderbolt","Mobile Fighter G Gundam","After War Gundam X","Turn A Gundam","Gundam Build Fighters","Macross Frontier","Macross Plus","Aldnoah.Zero","The Vision of Escaflowne","Mazinger Z","Getter Robo","Mobile Police Patlabor","Full Metal Panic!","The Big O","Gunbuster","Martian Successor Nadesico","Zoids","Bokurano","Valvrave the Liberator","Gargantia on the Verdurous Planet","Armored Trooper Votoms","RahXephon","Heavy Object","Break Blade","Majestic Prince","Giant Robo","Code Geass: Lelouch of the Rebellion R2","Darling in the Franxx","Eureka Seven","Tengen Toppa Gurren Lagann","Neon Genesis Evangelion","Rebuild of Evangelion"];
LISTS["Guerra y militar"]=["The Saga of Tanya the Evil","Girls und Panzer","Gate: Thus the JSDF Fought There!","Barefoot Gen","Space Battleship Yamato 2199","The Wind Rises","Kingdom","Berserk","Jormungand","Black Lagoon","Golgo 13","Last Exile","The Heroic Legend of Arslan","Joker Game","Strike Witches","Hetalia: Axis Powers","In This Corner of the World","Area 88","Ninja Scroll","Samurai 7","Hakuoki","Sengoku Basara","Drifters","Zipang","Banner of the Stars","Genocidal Organ","Kantai Collection","Spriggan","The Rose of Versailles","Legend of the Galactic Heroes","Vinland Saga","Attack on Titan","86 Eighty-Six","Fullmetal Alchemist: Brotherhood","Grave of the Fireflies","Gundam: The Origin"];
LISTS["Romance y comedia"]=LISTS["Romance y comedia"].concat(["Clannad: After Story","Say I Love You","Tsurezure Children","Love, Chunibyo & Other Delusions","White Album 2","Tonikawa: Over the Moon for You","Rent-a-Girlfriend","Skip and Loafer","Kamisama Kiss","Skip Beat!","Peach Girl","Itazura na Kiss","Honey and Clover","Paradise Kiss","Nodame Cantabile","My Love Story!!","A Sign of Affection","Given","Sasaki and Miyano","Banana Fish","Domestic Girlfriend","Golden Time","School Rumble","Kare Kano","Monthly Girls' Nozaki-kun","Insomniacs After School","Wolf Girl and Black Prince","Sound! Euphonium"]);
LISTS["Ciencia ficción"]=LISTS["Ciencia ficción"].concat(["Steins;Gate 0","Gantz","Texhnolyze","Trigun Stampede","Outlaw Star","Space Dandy","Bubblegum Crisis","Blame!","Appleseed","Metropolis","Time of Eve","Battle Angel Alita","Dimension W","Terror in Resonance","Tiger & Bunny","Space Battleship Yamato","Space Pirate Captain Harlock","Galaxy Express 999","Cyborg 009","Tekkonkinkreet","Expelled from Paradise","Accel World","Mawaru Penguindrum","Kaiba","Link Click","Sing a Bit of Harmony","Patema Inverted","Mars Red"]);
LISTS["Fantasía e isekai"]=LISTS["Fantasía e isekai"].concat(["Slayers","Record of Lodoss War","The Twelve Kingdoms","Re:Creators","The Eminence in Shadow","Wise Man's Grandchild","Goblin Slayer","Miss Kobayashi's Dragon Maid","Hozuki's Coolheadedness","Noragami","Shaman King","Yu-Gi-Oh!","Tsubasa: Reservoir Chronicle","xxxHOLiC","Is It Wrong to Try to Pick Up Girls in a Dungeon?","Ranking of Kings","The Faraway Paladin","Black Butler","Berserk of Gluttony","Dorohedoro","Dragon Quest: The Adventure of Dai","Princess Tutu","Fate/Apocrypha","The Legend of the Legendary Heroes"]);

LISTS["Clásicos"]=(LISTS["Clásicos"]||[]).concat(["Hunter x Hunter (1999)", "Lupin III: The Castle of Cagliostro", "Candy Candy", "Speed Racer", "Heidi, Girl of the Alps", "3000 Leagues in Search of Mother", "Urusei Yatsura", "Maison Ikkoku", "City Hunter", "Kimagure Orange Road", "Great Teacher Onizuka", "Hellsing", "Beyblade", "Medabots", "Hamtaro", "Ghost Stories", "Dr. Slump", "Love Hina", "Zatch Bell!", "Bobobo-bo Bo-bobo", "UFO Robot Grendizer", "Dragon Ball GT", "Digimon Tamers", "Mermaid Melody", "Tokyo Mew Mew"]);
LISTS["Acción"]=(LISTS["Acción"]||[]).concat(["Boruto: Naruto Next Generations", "Jujutsu Kaisen 2", "Demon Slayer: Entertainment District Arc", "Attack on Titan: The Final Season", "Gachiakuta", "Sakamoto Days", "Wind Breaker", "Mashle: Magic and Muscles", "Undead Unluck", "Kill la Kill", "JoJo's Bizarre Adventure", "Blood Blockade Battlefront", "Noragami Aragoto", "Seraph of the End", "God Eater", "Darwin's Game", "Assassination Classroom", "Bungo Stray Dogs", "Kenichi: The Mightiest Disciple", "Zom 100: Bucket List of the Dead", "Dandadan 2", "Tower of God", "The God of High School", "Lookism", "Solo Leveling 2", "Dragon Ball Z Kai", "Fire Force 3", "Ninja Kamui", "Kagurabachi", "Akame ga Kill!"]);
LISTS["Romance y comedia"]=(LISTS["Romance y comedia"]||[]).concat(["Fruits Basket: The Final", "Kaguya-sama: Ultra Romantic", "The Dangers in My Heart", "Horimiya: The Missing Pieces", "Tamako Love Story", "The Pet Girl of Sakurasou", "Nisekoi", "Snow White with the Red Hair", "My Happy Marriage", "Bloom Into You", "Chobits", "Plastic Memories", "More Than a Married Couple, But Not Lovers", "My Love Story with Yamada-kun at Lv999", "Shikimori's Not Just a Cutie", "Tomo-chan Is a Girl!", "The Girl I Like Forgot Her Glasses", "Teasing Master Takagi-san", "The Way of the Househusband", "Daily Lives of High School Boys", "Hinamatsuri", "Asobi Asobase", "Gabriel DropOut", "Handa-kun", "Spy x Family 2"]);
LISTS["Fantasía e isekai"]=(LISTS["Fantasía e isekai"]||[]).concat(["The Devil Is a Part-Timer!", "Ascendance of a Bookworm", "So I'm a Spider, So What?", "Arifureta", "How a Realist Hero Rebuilt the Kingdom", "Restaurant to Another World", "In Another World With My Smartphone", "Tsukimichi: Moonlit Fantasy", "Mushoku Tensei 2", "Reincarnated as a Sword", "Campfire Cooking in Another World with My Absurd Skill", "I've Been Killing Slimes for 300 Years", "The Executioner and Her Way of Life", "Sword Art Online: Alicization", "Seirei Gensouki: Spirit Chronicles", "Black Summoner", "Banished from the Hero's Party", "The Wrong Way to Use Healing Magic", "Shangri-La Frontier", "Frieren 2", "Re:Zero 3", "That Time I Got Reincarnated as a Slime 3", "Witch Hat Atelier", "The Dragon Dentist"]);
LISTS["Deportes"]=(LISTS["Deportes"]||[]).concat(["Haikyu!! To the Top", "Days", "Sk8 the Infinity", "Tsurune", "Burning Kabaddi", "Ahiru no Sora", "Cross Game", "Touch", "Major 2nd", "Hanebado!", "Blue Lock: Episode Nagi", "Stars Align", "Kuroko's Basketball: Last Game", "The Prince of Tennis II", "Yowamushi Pedal: Limit Break"]);
LISTS["Ciencia ficción"]=(LISTS["Ciencia ficción"]||[]).concat(["Astra Lost in Space", "Carole & Tuesday", "Sonny Boy", "Wonder Egg Priority", "No. 6", "Darker than Black", "A Certain Scientific Railgun", "A Certain Magical Index", "Heavenly Delusion", "Ghost in the Shell: SAC_2045", "Blue Gender", "Eden of the East", "Dennou Coil", "Beatless", "Lazarus", "Orb: On the Movements of the Earth", "Gatchaman Crowds", "Psycho-Pass 3", "Mobile Suit Gundam: The Witch from Mercury 2"]);
LISTS["Drama y misterio"]=(LISTS["Drama y misterio"]||[]).concat(["Kids on the Slope", "Wolf's Rain", "Haibane Renmei", "Oshi no Ko", "Blue Period", "Tokyo Magnitude 8.0", "Hanasaku Iroha", "The Tatami Galaxy", "Kakushigoto", "The Case Study of Vanitas", "Moriarty the Patriot", "Fruits Basket 2nd Season", "Your Lie in April OVA", "Hyouka OVA", "Bocchi the Rock! 2"]);
LISTS["Películas"]=(LISTS["Películas"]||[]).concat(["The Tale of the Princess Kaguya", "Only Yesterday", "Porco Rosso", "Whisper of the Heart", "The Secret World of Arrietty", "When Marnie Was There", "Pom Poko", "Tokyo Godfathers", "Millennium Actress", "Ghost in the Shell (1995)", "Redline", "The Boy and the Beast", "Children of the Sea", "Lu Over the Wall", "Ride Your Wave", "I Want to Eat Your Pancreas", "Her Blue Sky", "The Garden of Words", "5 Centimeters per Second", "Josee, the Tiger and the Fish", "Dragon Ball Super: Super Hero", "One Piece Film: Gold", "One Piece: Stampede", "My Hero Academia: Two Heroes", "Haikyu!! The Dumpster Battle", "Demon Slayer: Infinity Castle", "Spy x Family Code: White", "Promare"]);
LISTS["Mecha"]=(LISTS["Mecha"]||[]).concat(["Mobile Suit Gundam SEED Destiny", "Mobile Suit Gundam: Hathaway", "Mobile Suit Gundam SEED Freedom", "Knight's & Magic", "SSSS.Gridman", "SSSS.Dynazenon", "Gridman Universe", "Kuromukuro", "Captain Earth", "Star Driver", "Buddy Complex", "Granbelm", "Back Arrow", "Guilty Crown", "Gun x Sword", "Mazinger Z: Infinity", "Voltes V", "Patlabor 2: The Movie", "Brave Bang Bravern!", "Mobile Suit Gundam GQuuuuuuX"]);
LISTS["Guerra y militar"]=(LISTS["Guerra y militar"]||[]).concat(["Golden Kamuy", "Valkyria Chronicles", "Arknights: Prelude to Dawn", "Cross Ange", "Kingdom 2", "Requiem for the Phantom", "Full Metal Panic! Invisible Victory", "Attack on Titan: The Final Season", "Zipang", "The Saga of Tanya the Evil: The Movie"]);
LISTS["Terror y suspenso"]=(LISTS["Terror y suspenso"]||[]).concat(["Shiki", "Hellsing Ultimate", "Elfen Lied", "Future Diary", "Deadman Wonderland", "Tokyo Ghoul:re", "Devilman Crybaby", "Mononoke", "Ghost Hunt", "Boogiepop and Others", "Uzumaki", "Shadows House", "Summer Time Rendering", "Talentless Nana", "Kakegurui", "Akudama Drive", "Ajin: Demi-Human", "Dororo", "Vampire Knight", "Blood+", "Parasyte: The Maxim", "Another", "Higurashi: When They Cry", "Junji Ito Collection", "Hell Girl", "Paranoia Agent", "The Promised Neverland", "Mieruko-chan", "Zombieland Saga", "Gyo"]);
LISTS["Vida cotidiana"]=(LISTS["Vida cotidiana"]||[]).concat(["Non Non Biyori", "Laid-Back Camp", "Silver Spoon", "Bunny Drop", "Flying Witch", "Aria the Animation", "Hidamari Sketch", "Shirobako", "A Place Further than the Universe", "Sweetness and Lightning", "Poco's Udon World", "My Roommate Is a Cat", "Tamako Market", "Kiniro Mosaic", "Encouragement of Climb", "Super Cub", "Barakamon", "K-On!", "Nichijou", "Azumanga Daioh", "Lucky Star", "Natsume's Book of Friends", "Mushishi", "Miss Kobayashi's Dragon Maid", "The Disastrous Life of Saiki K."]);
Object.keys(LISTS).forEach(function(k){var seen={};LISTS[k]=LISTS[k].filter(function(n){var l=n.toLowerCase();if(seen[l])return false;seen[l]=1;return true})});

var cat="season",cq="";
function $(id){return document.getElementById(id)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
/* Seguridad: todo lo que llega de internet o de lo guardado se revisa antes de usarse */
function own(o,k){return Object.prototype.hasOwnProperty.call(o,k)}
function str(x,max){return typeof x==="string"?x.replace(/[\u0000-\u001f\u007f]/g," ").slice(0,max||200):""}
function num(x,min,max){x=+x;return isFinite(x)?Math.min(max,Math.max(min,Math.floor(x))):min}
function dayOk(d){return(typeof d==="number"&&d>=-1&&d<=6&&d===Math.floor(d))?d:-1}
var IMGH=["cdn.myanimelist.net","s4.anilist.co","cdn.anime-planet.com","cdn.animenewsnetwork.com","cdn.anisearch.com","media.kitsu.app","cdn.anidb.net","simkl.in","u.livechart.me"];
function safeImg(u){try{var x=new URL(String(u||""));return(x.protocol==="https:"&&IMGH.indexOf(x.hostname)>=0)?x.href:""}catch(e){return""}}
function cleanItem(a){if(!a||typeof a!=="object")return null;var n=str(a.name).replace(/\s+/g," ").trim();if(!n)return null;
  return{name:n,day:dayOk(a.day),ep:num(a.ep,0,99999),status:own(ST,a.status)?a.status:"pendiente"}}
function load(){var r=[];try{r=JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){r=[]}
  items=(Array.isArray(r)?r:[]).slice(0,5000).map(cleanItem).filter(function(a){return a})}
function save(){try{localStorage.setItem(KEY,JSON.stringify(items))}catch(e){}}
function dn(d){return DAYS[d]||"Sin día fijo"}
function addItem(n,d){n=str(n).replace(/\s+/g," ").trim();d=dayOk(d);if(!n||items.some(function(a){return a.name.toLowerCase()===n.toLowerCase()}))return;items.unshift({name:n,day:d,ep:0,status:d>=0?"viendo":"pendiente"})}
function count(k){return items.filter(function(a){return a.status===k}).length}
function render(){
  $("sv").textContent=count("viendo");$("sp").textContent=count("pendiente");$("st").textContent=count("terminado");
  var today=new Date().getDay();
  $("week").innerHTML=ORDER.map(function(d){
    var l=items.filter(function(a){return a.day===d&&a.status==="viendo"});
    return'<div class="day'+(d===today?' today':'')+'"><h3>'+DAYS[d]+(d===today?' · hoy':'')+'</h3>'+
    (l.length?l.map(function(a){return'<div>'+esc(a.name)+'<small>Próximo: episodio '+(a.ep+1)+'</small></div>'}).join(""):'<p>Sin estrenos</p>')+'</div>';
  }).join("");
  $("tabs").innerHTML=Object.keys(ST).map(function(k){return'<button type="button" data-f="'+k+'" aria-pressed="'+(filter===k)+'">'+ST[k]+' ('+count(k)+')</button>'}).join("");
  var l=items.map(function(a,i){return{a:a,i:i}}).filter(function(o){return o.a.status===filter});
  $("list").innerHTML=l.length?l.map(function(o){
    var a=o.a,i=o.i,q=encodeURIComponent(a.name);
    return'<article class="card"><div class="ct"><h3>'+esc(a.name)+'</h3><span class="chip">'+dn(a.day)+'</span></div>'+
    '<div class="ep"><button type="button" data-a="dec" data-i="'+i+'" aria-label="Episodio anterior">−</button><span><small>Episodio</small><b>'+a.ep+'</b></span><button type="button" data-a="inc" data-i="'+i+'" aria-label="Siguiente episodio">+1</button></div>'+
    '<div class="row"><select data-a="st" data-i="'+i+'" aria-label="Estado">'+Object.keys(ST).map(function(k){return'<option value="'+k+'"'+(a.status===k?' selected':'')+'>'+ST[k]+'</option>'}).join("")+'</select>'+
    '<button type="button" data-a="del" data-i="'+i+'">'+(askDel===i?'Confirmar borrar':'Borrar')+'</button></div>'+
    '<div class="row"><button type="button" class="tbtn" data-tq="'+esc(a.name)+'">▶ Ver tráiler</button>'+nBtn(a.name)+'</div>'+
    '<div class="links">Buscar en: <a href="https://www.crunchyroll.com/search?q='+q+'" target="_blank" rel="noopener">Crunchyroll</a><a href="https://www.netflix.com/search?q='+q+'" target="_blank" rel="noopener">Netflix</a><a href="https://www.youtube.com/results?search_query='+q+'+anime+oficial" target="_blank" rel="noopener">YouTube</a></div></article>';
  }).join(""):'<div class="empty">No hay animes en «'+ST[filter]+'». Agrega uno arriba o desde el catálogo.</div>';
  renderCat();
}
function cur(){var q=cq.trim().toLowerCase();if(q){var all=SEASON.slice(),seen={};Object.keys(LISTS).forEach(function(k){LISTS[k].forEach(function(n){all.push([n,-1])})});return all.filter(function(r){var k=r[0].toLowerCase();if(seen[k]||k.indexOf(q)<0)return false;seen[k]=1;return true})}return cat==="season"?SEASON:LISTS[cat].map(function(n){return[n,-1]})}
var shown=[];
function renderCat(){
  var have={};items.forEach(function(a){have[a.name.toLowerCase()]=1});
  $("ctabs").innerHTML=[["season","Esta temporada"]].concat(Object.keys(LISTS).map(function(k){return[k,k]})).map(function(t){return'<button type="button" data-c="'+esc(t[0])+'" aria-pressed="'+(!cq.trim()&&cat===t[0])+'">'+esc(t[1])+'</button>'}).join("");
  shown=cur();var h="";
  if(cat==="season"&&!cq.trim())h+='<div class="row" style="margin-bottom:10px"><button type="button" class="go" data-all="1">Agregar toda la temporada</button></div>';
  h+='<div class="cat">'+shown.map(function(r,i){
    return'<div class="ci"><span>'+esc(r[0])+(r[1]>=0?' <small>· '+DAYS[r[1]]+'</small>':'')+'</span>'+(have[r[0].toLowerCase()]?'<span class="in">En tu lista</span>':'<button type="button" data-add="'+i+'">Agregar</button>')+'</div>';
  }).join("")+'</div>';
  if(!shown.length)h='<div class="empty">Sin resultados. Agrégalo a mano en «Mi lista».</div>';
  $("cat").innerHTML=h;
}
$("f").addEventListener("submit",function(e){
  e.preventDefault();var n=str($("name").value).replace(/\s+/g," ").trim();if(!n)return;
  var d=dayOk(+$("day").value);
  items.unshift({name:n,day:d,ep:num($("ep").value,0,99999),status:"viendo"});
  filter="viendo";askDel=-1;save();$("name").value="";$("ep").value=0;render();
});
$("cq").addEventListener("input",function(e){cq=e.target.value;renderCat()});
document.addEventListener("click",function(e){
  var t=e.target.closest("button");if(!t)return;
  var pcx=t.getAttribute("data-pc");if(pcx!==null){pcOpen(num(pcx,0,PC.length-1));return}
  if(t.id==="pcback"){pcBack();return}
  if(t.id==="pcprev"){pcOpen(pcCur-1);return}
  if(t.id==="pcnext"){pcOpen(pcCur+1);return}
  var nt=t.getAttribute("data-nt");if(nt!==null){nOpen(nt);return}
  var nv=t.getAttribute("data-nv");if(nv!==null){nSet(num(nv,1,10));return}
  if(t.id==="ndel"){nSet(0);return}
  if(t.id==="nclose"){nClose();return}
  var vt=t.getAttribute("data-vt");if(vt!==null){vtTab(vt);return}
  var vv=t.getAttribute("data-vv");if(vv!==null){vVote(vv);return}
  if(t.id==="vtretry"){vtLoad();vtRender();return}
  if(t.classList.contains("vretry")){aLoad();vtRender();return}
  if(t.id==="eshare"){eShare();return}
  var st=t.getAttribute("data-st");if(st!==null){SET.theme=st;applySet();sSave();return}
  var sz=t.getAttribute("data-sz");if(sz!==null){SET.zoom=+sz;applySet();sSave();return}
  var fxm=t.getAttribute("data-fx");if(fxm!==null){if(["auto","snow","rain","off"].indexOf(fxm)>=0){SET.fx=fxm;sSave();sUI();fxStart()}return}
  var ctm=t.getAttribute("data-cat");if(ctm!==null){if(ctm==="on"||ctm==="off"){SET.cat=ctm;sSave();sUI();catStart()}return}
  var cvm=t.getAttribute("data-catv");if(cvm!==null){if(cvm==="on"||cvm==="off"){SET.catv=cvm;sSave();sUI();if(cvm==="on"&&CATS.length){CATX.gest=true;meow(catGet("michi")?catGet("michi").d.pitch:1)}}return}
  if(t.id==="tclose"){trClose();return}
  var tq=t.getAttribute("data-tq");if(tq!==null){trOpen(tq);return}
  var tv=t.getAttribute("data-tv");if(tv!==null){var ta=TV.res[+tv];if(ta){trOpenModal(gName(ta));trShow(gName(ta),trId(ta))}return}
  var tva=t.getAttribute("data-tva");if(tva!==null){var tb=TV.res[+tva];if(tb){addItem(gName(tb),tb._day);save();render();t.outerHTML='<span class="in">En tu lista</span>'}return}
  var tvm=t.getAttribute("data-tvm");if(tvm!==null){tvSet(tvm);return}
  if(t.id==="tvmore"){tvFetch();return}
  var al=t.getAttribute("data-al");if(al!==null){var ar=ALL&&ALL[+al];if(ar){addItem(ar[0],-1);save();render();t.outerHTML='<span class="in">En tu lista</span>'}return}
  var ag=t.getAttribute("data-ag");if(ag!==null){aGen=+ag;aChips();aFilter();return}
  if(t.id==="amore"){if(ALL)aMore();else aLoad();return}
  var f=t.getAttribute("data-f");if(f){filter=f;askDel=-1;render();return}
  var c=t.getAttribute("data-c");if(c){cat=c;cq="";$("cq").value="";renderCat();return}
  var s=t.getAttribute("data-add");if(s!==null){var r=shown[+s];if(r){addItem(r[0],r[1]);save();render()}return}
  if(t.getAttribute("data-all")){SEASON.forEach(function(r){addItem(r[0],r[1])});filter="viendo";save();render();return}
  var v=t.getAttribute("data-v");if(v!==null){vplay(+v);return}
  var a=t.getAttribute("data-a"),i=+t.getAttribute("data-i");if(!a||!items[i])return;
  if(a==="inc")items[i].ep++;
  if(a==="dec")items[i].ep=Math.max(0,items[i].ep-1);
  if(a==="del"){if(askDel===i){items.splice(i,1);askDel=-1}else{askDel=i;render();return}}
  askDel=-1;save();render();
});
document.addEventListener("change",function(e){
  if(e.target.getAttribute("data-a")==="st"){var i=+e.target.getAttribute("data-i");if(items[i]){items[i].status=e.target.value;askDel=-1;save();render()}}
});

/* Reproductor */
var eps=[],vi=0;
function vmsg(t){$("vmsg").textContent=t}
function vlist(){$("eps").innerHTML=eps.length?eps.map(function(e,i){return'<button type="button" data-v="'+i+'" aria-current="'+(i===vi)+'">'+(i+1)+'. '+esc(e.name)+'</button>'}).join(""):'<div class="empty" style="border:0">Sin capítulos todavía.</div>'}
function vshow(i,play){if(i<0||i>=eps.length)return;vi=i;try{localStorage.setItem("mis-animes-vi",String(i))}catch(x){}
  var v=$("vid");v.src=eps[i].url;if(play){var p=v.play();if(p&&p.catch)p.catch(function(){})}
  $("now").textContent="Capítulo "+(i+1)+" de "+eps.length+": "+eps[i].name;vlist()}
function vplay(i){vshow(i,true)}
$("vid").addEventListener("error",function(){if(eps.length)$("now").textContent="Este archivo no se puede reproducir aquí. Conviértelo a MP4 o WebM."});
$("vid").addEventListener("ended",function(){vplay(vi+1)});
$("vprev").addEventListener("click",function(){vplay(vi-1)});
$("vnext").addEventListener("click",function(){vplay(vi+1)});
$("vpick").addEventListener("click",function(){$("vfile").click()});
function idb(cb){try{var r=indexedDB.open("mis-animes",1);r.onupgradeneeded=function(){r.result.createObjectStore("v",{keyPath:"k"})};r.onsuccess=function(){cb(r.result)};r.onerror=function(){cb(null)}}catch(x){cb(null)}}
function sortN(a,b){return a.localeCompare(b,undefined,{numeric:true})}
$("vfile").addEventListener("change",function(e){
  var fs=Array.prototype.slice.call(e.target.files);e.target.value="";if(!fs.length)return;
  eps.forEach(function(x){URL.revokeObjectURL(x.url)});
  fs.sort(function(a,b){return sortN(a.name,b.name)});
  eps=fs.map(function(f){return{name:f.name.replace(/\.[^.]+$/,""),url:URL.createObjectURL(f)}});
  vplay(0);
  idb(function(db){if(!db)return;try{var t=db.transaction("v","readwrite"),s=t.objectStore("v");s.clear();fs.forEach(function(f,i){s.put({k:i,name:f.name,blob:f})});
    t.oncomplete=function(){vmsg("Videos guardados en este navegador.")};t.onabort=function(){vmsg("Se ven ahora, pero no caben para guardarse.")}}catch(x){vmsg("No se pudieron guardar los videos.")}});
});
function vReset(){
  idb(function(db){if(db){try{db.transaction("v","readwrite").objectStore("v").clear()}catch(x){}}});
  eps.forEach(function(x){URL.revokeObjectURL(x.url)});eps=[];vi=0;
  var v=$("vid");v.pause();v.removeAttribute("src");v.load();
  try{localStorage.removeItem("mis-animes-vi")}catch(x){}
  $("now").textContent="Aún no elegiste videos.";vmsg("");vlist();
}
$("vclear").addEventListener("click",vReset);
idb(function(db){if(!db)return;try{var q=db.transaction("v").objectStore("v").getAll();q.onsuccess=function(){
  var rows=(q.result||[]).filter(function(r){return r&&typeof r.name==="string"&&r.blob instanceof Blob});if(!rows.length)return;
  rows.sort(function(a,b){return sortN(a.name,b.name)});
  eps=rows.map(function(r){return{name:r.name.replace(/\.[^.]+$/,""),url:URL.createObjectURL(r.blob)}});
  var n=0;try{n=num(localStorage.getItem("mis-animes-vi"),0,99999)}catch(x){}
  vshow(n<eps.length?n:0,false);vmsg("Videos guardados en este navegador.");
}}catch(x){}});

/* AMVs: agrega tus videos aquí.
   Ejemplos (quita las dos barras // para activarlos):
   {titulo:"Mi AMV", video:"amvs/mi-amv.mp4"}        -> archivo subido junto a esta página
   {titulo:"Mi AMV", youtube:"https://youtu.be/XXXXXXXXXXX"}  -> video de YouTube */
var AMVS=[
  {titulo:"Todos mis videos", playlist:"UU2b5088wjkw30hzbODxBVyg"},
  // {titulo:"Mi primer AMV", video:"amvs/mi-amv.mp4"},
  // {titulo:"Mi AMV en YouTube", youtube:"https://youtu.be/XXXXXXXXXXX"},
];
function ytId(u){var m=String(u||"").match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);return m?m[1]:""}
function amvRender(){
  var el=$("amvs");el.textContent="";
  if(!AMVS.length){var d=document.createElement("div");d.className="empty";d.textContent="Aún no hay AMVs publicados.";el.appendChild(d);return}
  AMVS.forEach(function(r){
    var c=document.createElement("article");c.className="card";
    var t=document.createElement("h3");t.textContent=r.titulo||"AMV";c.appendChild(t);
    var id=ytId(r.youtube),pl=String(r.playlist||"").replace(/[^\w-]/g,"");
    if(pl){var g=document.createElement("iframe");g.src="https://www.youtube-nocookie.com/embed/videoseries?list="+pl;g.title=r.titulo||"AMVs";g.loading="lazy";g.allowFullscreen=true;g.setAttribute("allow","encrypted-media; picture-in-picture; fullscreen");g.referrerPolicy="strict-origin-when-cross-origin";c.appendChild(g);c.style.gridColumn="1/-1"}
    else if(id){var f=document.createElement("iframe");f.src="https://www.youtube-nocookie.com/embed/"+id;f.title=r.titulo||"AMV";f.loading="lazy";f.allowFullscreen=true;f.setAttribute("allow","encrypted-media; picture-in-picture; fullscreen");f.referrerPolicy="strict-origin-when-cross-origin";c.appendChild(f)}
    else if(r.video&&!/^\s*(javascript|data):/i.test(r.video)){var v=document.createElement("video");v.controls=true;v.preload="metadata";v.setAttribute("playsinline","");v.src=r.video;c.appendChild(v)}
    el.appendChild(c);
  });
}

/* Borra la portada personalizada que se haya guardado antes */
try{localStorage.removeItem("mis-animes-bg")}catch(e){}

/* Todo el anime: lista completa en catalogo.json, se descarga una vez */
var ALL=null,ALLS=null,AGEN=[],ATYPES=[],APRE=[],aLoading=false,aView=[],aShown=0,aGen=-1,aQ="",aTimer=0,aColl=null;
function aNorm(x){return String(x).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase()}
function aPic(c){if(!c||typeof c!=="string")return"";var m=/^(\d+):(.*)$/.exec(c);var u=m?(APRE[+m[1]]||"")+m[2]:c;return safeImg(u)}
function aProg(t){$("amsg").textContent=t;$("vamsg").textContent=t;$("vemsg").textContent=t}
function aLoad(){if(ALL||aLoading)return;aLoading=true;$("amore").hidden=true;aProg("Descargando el catálogo completo…");
  fetch("catalogo.json").then(function(res){if(!res.ok)throw new Error("http");
    if(!res.body||!res.body.getReader||!window.TextDecoder)return res.json();
    var rd=res.body.getReader(),parts=[],got=0;
    function pump(){return rd.read().then(function(c){if(c.done)return;parts.push(c.value);got+=c.value.length;
      aProg("Descargando el catálogo completo… "+(got/1048576).toFixed(1).replace(".",",")+" MB");return pump()})}
    return pump().then(function(){var all=new Uint8Array(got),o=0;parts.forEach(function(p){all.set(p,o);o+=p.length});return JSON.parse(new TextDecoder("utf-8").decode(all))})
  }).then(function(j){if(!j||!Array.isArray(j.datos))throw new Error("datos");
    ALL=j.datos.filter(function(r){return Array.isArray(r)&&typeof r[0]==="string"});
    AGEN=Array.isArray(j.generos)?j.generos:[];ATYPES=Array.isArray(j.tipos)?j.tipos:[];APRE=Array.isArray(j.prefijos)?j.prefijos:[];
    ALLS=new Array(ALL.length);for(var i=0;i<ALL.length;i++)ALLS[i]=aNorm(ALL[i][0]+"|"+ALL[i][1]);
    aChips();aFilter();if(!$("votar").hidden)vtRender();
  }).catch(function(){aLoading=false;$("amsg").textContent="No se pudo cargar el catálogo completo. Revisa tu conexión a internet.";
    var b=$("amore");b.textContent="Reintentar";b.hidden=false;if(!$("votar").hidden)vtRender()})}
function aChips(){$("agen").innerHTML='<button type="button" data-ag="-1" aria-pressed="'+(aGen<0)+'">Todos</button>'+
  AGEN.map(function(g,i){return'<button type="button" data-ag="'+i+'" aria-pressed="'+(aGen===i)+'">'+esc(g)+'</button>'}).join("")}
function aFilter(){if(!ALL)return;var raw=$("aq").value.trim(),q=aNorm(raw),t=+$("atype").value,so=+$("asort").value,bit=aGen>=0?(1<<aGen):0,res=[];aQ=q;
  for(var i=0;i<ALL.length;i++){var row=ALL[i];if(t>=0&&row[2]!==t)continue;if(bit&&!(row[7]&bit))continue;if(q&&ALLS[i].indexOf(q)<0)continue;res.push(i)}
  if(so===1)res.sort(function(a,b){return(ALL[b][4]||0)-(ALL[a][4]||0)||a-b});
  else if(so===2){aColl=aColl||new Intl.Collator("es",{sensitivity:"base",ignorePunctuation:true});res.sort(function(a,b){return aColl.compare(ALL[a][0],ALL[b][0])})}
  else if(so===3)res.sort(function(a,b){return aRel(b)-aRel(a)||a-b});
  else if(q){var t0=[],t1=[],t2=[];res.forEach(function(i){var f="|"+ALLS[i]+"|";
    if(f.indexOf("|"+q+"|")>=0)t0.push(i);else if(f.indexOf("|"+q)>=0)t1.push(i);else t2.push(i)});res=t0.concat(t1,t2)}
  aView=res;aShown=0;$("agrid").innerHTML="";aMore();
  $("amsg").textContent=res.length?res.length.toLocaleString("es-AR")+(res.length===1?" título":" títulos")+(raw?" para «"+raw+"»":"")+".":"No se encontró ningún anime con esos filtros. Prueba con otro nombre, en inglés o en japonés."}
function aMore(){if(!ALL)return;var have={};items.forEach(function(x){have[x.name.toLowerCase()]=1});
  var end=Math.min(aShown+48,aView.length),h="";
  for(var k=aShown;k<end;k++){var i=aView[k],row=ALL[i],img=aPic(row[8]),sub="";
    if(aQ&&aNorm(row[0]).indexOf(aQ)<0&&typeof row[1]==="string"&&row[1]){var sy=row[1].split("|");for(var n=0;n<sy.length;n++){if(aNorm(sy[n]).indexOf(aQ)>=0){sub=sy[n];break}}}
    var meta=[ATYPES[row[2]]||"",row[4]||"",row[3]?row[3]+" ep.":"",row[5]===1?"En emisión":row[5]===2?"Próximamente":""].filter(function(x){return x!==""}).join(", ");
    h+='<div class="gp">'+cover(img,row[6]||0)+'<b>'+esc(row[0])+'</b>'+(sub?'<small class="alt">'+esc(sub)+'</small>':'')+'<small>'+esc(meta)+'</small>'+
      (have[row[0].toLowerCase()]?'<span class="in">En tu lista</span>':'<button type="button" data-al="'+i+'">Agregar</button>')+'<div class="gb"><button type="button" class="tbtn" data-tq="'+esc(row[0])+'">▶ Tráiler</button>'+nBtn(row[0])+'</div></div>'}
  $("agrid").insertAdjacentHTML("beforeend",h);aShown=end;var b=$("amore");b.textContent="Ver más";b.hidden=aShown>=aView.length}
$("aq").addEventListener("input",function(){clearTimeout(aTimer);aTimer=setTimeout(aFilter,220)});
$("atype").addEventListener("change",aFilter);$("asort").addEventListener("change",aFilter);
document.addEventListener("error",function(e){var t=e.target;if(!t||t.tagName!=="IMG"||!t.parentNode)return;var p=t.parentNode,th=t.classList.contains("th");
  if(th||p.className==="gp"||p.className==="cv"){var d=document.createElement("div");d.className="gph"+(th?" th":"");p.replaceChild(d,t)}},true);

/* Secciones: se muestra una a la vez */
/* Tráilers oficiales de YouTube. Datos: AniList (principal) y MyAnimeList vía Jikan (respaldo) */
var TVD={Sundays:0,Mondays:1,Tuesdays:2,Wednesdays:3,Thursdays:4,Fridays:5,Saturdays:6};
var TV={mode:"now",page:1,res:[],next:false,busy:false,err:false,loaded:false,req:0,src:"anilist"},trCache=Object.create(null);
var FMT={TV:"TV",TV_SHORT:"TV corto",MOVIE:"Película",SPECIAL:"Especial",OVA:"OVA",ONA:"ONA",MUSIC:"Música"};
var Q_SEASON="query($page:Int,$season:MediaSeason,$year:Int){Page(page:$page,perPage:30){pageInfo{hasNextPage} media(season:$season,seasonYear:$year,type:ANIME,isAdult:false,sort:POPULARITY_DESC){id title{romaji english} format episodes status averageScore coverImage{large} trailer{id site} nextAiringEpisode{airingAt}}}}";
var Q_SEARCH="query($q:String){Page(perPage:5){media(search:$q,type:ANIME,isAdult:false,sort:SEARCH_MATCH){id title{romaji english} trailer{id site}}}}";
function gName(a){return a.title_english||a.title||"Sin título"}
function ytOk(x){return(typeof x==="string"&&/^[\w-]{11}$/.test(x))?x:""}
function trId(a){return a?ytOk(a.yt):""}
/* fetch con tiempo máximo, para no quedarse esperando para siempre */
function tFetch(url,opt,ms){return new Promise(function(ok,fail){var done=false,ctl=window.AbortController?new AbortController():null,o={},k;
  if(opt)for(k in opt)o[k]=opt[k];if(ctl)o.signal=ctl.signal;
  var tm=setTimeout(function(){if(done)return;done=true;if(ctl)ctl.abort();fail(new Error("timeout"))},ms||12000);
  fetch(url,o).then(function(r){if(done)return;done=true;clearTimeout(tm);ok(r)},function(e){if(done)return;done=true;clearTimeout(tm);fail(e)})})}
function alQuery(query,vars){return tFetch("https://graphql.anilist.co",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({query:query,variables:vars})},12000)
  .then(function(r){if(r.status===429)throw new Error("rate");if(!r.ok)throw new Error("http");return r.json()})
  .then(function(j){if(!j||j.errors||!j.data)throw new Error("datos");return j.data})}
function jkGet(path){return tFetch("https://api.jikan.moe/v4/"+path,null,12000).then(function(r){if(r.status===429)throw new Error("rate");if(!r.ok)throw new Error("http");return r.json()})}
/* Cada anime que llega de AniList o de MyAnimeList se copia a un formato propio y revisado:
   textos como texto, números como números, imágenes solo de servidores conocidos y solo IDs válidos de YouTube */
function alItem(m){m=(m&&typeof m==="object")?m:{};var t=m.title||{},tr=m.trailer||{},nx=m.nextAiringEpisode,at=nx?+nx.airingAt:0;
  return{mal_id:"al"+num(m.id,0,1e9),title:str(t.romaji),title_english:str(t.english),type:own(FMT,m.format)?FMT[m.format]:"",episodes:num(m.episodes,0,99999),airing:m.status==="RELEASING",sc:num(m.averageScore,0,100),
    img:safeImg(m.coverImage&&m.coverImage.large),yt:tr.site==="youtube"?ytOk(tr.id):"",_day:dayOk(at>0?new Date(at*1000).getDay():-1)}}
function jkItem(a){a=(a&&typeof a==="object")?a:{};var tr=a.trailer||{},b=a.broadcast||{},im=a.images&&a.images.jpg;
  var y=ytOk(tr.youtube_id)||(/(?:embed\/|v=|youtu\.be\/)([\w-]{11})/.exec(str(tr.embed_url||tr.url,500))||[])[1]||"";
  return{mal_id:"mal"+num(a.mal_id,0,1e9),title:str(a.title),title_english:str(a.title_english),type:str(a.type,20),episodes:num(a.episodes,0,99999),airing:a.airing===true,sc:num(Math.round((+a.score||0)*10),0,100),
    img:safeImg(im&&im.image_url),yt:y,_day:(a.airing===true&&own(TVD,b.day))?TVD[b.day]:-1}}
function seasonNow(){var d=new Date(),m=d.getMonth();return[m<3?"WINTER":m<6?"SPRING":m<9?"SUMMER":"FALL",d.getFullYear()]}
function seasonNext(s){var o=["WINTER","SPRING","SUMMER","FALL"],i=o.indexOf(s[0]);return i===3?["WINTER",s[1]+1]:[o[i+1],s[1]]}
function pickTrailer(list,title){var low=title.toLowerCase(),i;
  for(i=0;i<list.length;i++){if(String(list[i].title||"").toLowerCase()===low||String(list[i].title_english||"").toLowerCase()===low){var x=trId(list[i]);if(x)return x;break}}
  for(i=0;i<list.length;i++){var y=trId(list[i]);if(y)return y}return""}
function trLookupAL(title){return alQuery(Q_SEARCH,{q:title}).then(function(d){var m=d&&d.Page&&d.Page.media;return pickTrailer((Array.isArray(m)?m:[]).slice(0,10).map(alItem),title)})}
function trLookupJK(title){return jkGet("anime?sfw=true&limit=5&q="+encodeURIComponent(title)).then(function(j){return pickTrailer((Array.isArray(j&&j.data)?j.data:[]).slice(0,10).map(jkItem),title)})}
function trOpenModal(title){$("tmodal").hidden=false;document.body.style.overflow="hidden";$("ttitle").textContent=title;$("tvid").textContent="";$("tmsg").textContent="Buscando el tráiler…";try{$("tclose").focus()}catch(e){}}
function trClose(){$("tmodal").hidden=true;$("tvid").textContent="";document.body.style.overflow=""}
function trLink(href,text){var l=document.createElement("a");l.href=href;l.target="_blank";l.rel="noopener";l.textContent=text;return l}
function trShow(title,id){id=ytOk(id);if(!id){trNone(title);return}var box=$("tvid"),m=$("tmsg");box.textContent="";m.textContent="";
  var f=document.createElement("iframe");f.src="https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1&rel=0";f.title="Tráiler de "+title;
  f.setAttribute("allow","autoplay; encrypted-media; picture-in-picture; fullscreen");f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";box.appendChild(f);
  m.appendChild(trLink("https://www.youtube.com/watch?v="+id,"Abrir en YouTube"))}
function trYT(title){return trLink("https://www.youtube.com/results?search_query="+encodeURIComponent(title+" tráiler oficial"),"Buscarlo en YouTube")}
function trNone(title){$("tvid").textContent="";var m=$("tmsg");m.textContent="No encontré el tráiler de este anime. ";m.appendChild(trYT(title))}
function trOpen(title){trOpenModal(title);
  if(Object.prototype.hasOwnProperty.call(trCache,title)){var c=trCache[title];if(c)trShow(title,c);else trNone(title);return}
  trLookupAL(title).then(function(id){return id||trLookupJK(title).catch(function(){return""})},function(){return trLookupJK(title)})
  .then(function(id){if($("tmodal").hidden||$("ttitle").textContent!==title)return;trCache[title]=id;if(id)trShow(title,id);else trNone(title)})
  .catch(function(){if($("tmodal").hidden||$("ttitle").textContent!==title)return;var m=$("tmsg");m.textContent="No se pudo buscar el tráiler ahora. ";m.appendChild(trYT(title))})}
function tvLoad(){if(!TV.loaded){TV.loaded=true;tvFetch()}}
function tvSet(m){TV.mode=m;TV.page=1;TV.res=[];TV.next=false;TV.err=false;TV.busy=false;TV.req++;TV.src="anilist";
  var bs=document.querySelectorAll("#tvtabs button");for(var i=0;i<bs.length;i++)bs[i].setAttribute("aria-pressed",String(bs[i].getAttribute("data-tvm")===m));
  $("tvgrid").innerHTML="";tvFetch()}
function tvAppend(list){var have={};items.forEach(function(x){have[x.name.toLowerCase()]=1});var h="";
  list.forEach(function(a){var i=TV.res.indexOf(a),nm=gName(a),img=safeImg(a.img);
    var meta=[a.type||"",a.episodes?a.episodes+" ep.":"",a.airing?"En emisión":(TV.mode==="upcoming"?"Próximamente":"")].filter(function(x){return x!==""}).join(", ");
    h+='<div class="gp">'+cover(img,a.sc)+'<b>'+esc(nm)+'</b><small>'+esc(meta)+'</small>'+
      '<button type="button" class="go" data-tv="'+i+'">▶ Ver tráiler</button><div class="gb">'+(have[nm.toLowerCase()]?'<span class="in">En tu lista</span>':'<button type="button" data-tva="'+i+'">Agregar</button>')+nBtn(a.title||nm)+'</div></div>'});
  $("tvgrid").insertAdjacentHTML("beforeend",h)}
function tvSource(){
  if(TV.src==="jikan")return jkGet("seasons/"+TV.mode+"?sfw=true&limit=24&page="+TV.page).then(function(j){return{list:(Array.isArray(j&&j.data)?j.data:[]).slice(0,50).map(jkItem),next:!!(j&&j.pagination&&j.pagination.has_next_page===true)}});
  var s=seasonNow();if(TV.mode==="upcoming")s=seasonNext(s);
  return alQuery(Q_SEASON,{page:TV.page,season:s[0],year:s[1]}).then(function(d){var pg=d.Page||{};return{list:(Array.isArray(pg.media)?pg.media:[]).slice(0,50).map(alItem),next:!!(pg.pageInfo&&pg.pageInfo.hasNextPage===true)}})}
function tvFetch(){if(TV.busy)return;TV.busy=true;var my=++TV.req;$("tvmore").hidden=true;$("tvmsg").textContent=TV.page===1?"Cargando tráilers…":"Cargando más…";
  tvSource().then(function(r){if(my!==TV.req)return;var seen={},add=[];TV.res.forEach(function(a){seen[a.mal_id]=1});
    r.list.forEach(function(a){if(a&&!seen[a.mal_id]&&trId(a)){seen[a.mal_id]=1;TV.res.push(a);add.push(a)}});
    TV.next=r.next;TV.err=false;TV.page++;tvAppend(add);
    $("tvmsg").textContent=TV.res.length?TV.res.length+(TV.res.length===1?" tráiler":" tráilers")+(TV.mode==="now"?" de esta temporada.":" de próximos estrenos."):"Todavía no hay tráilers para mostrar.";
    if(!add.length&&TV.next){TV.busy=false;tvFetch()}
  }).catch(function(e){if(my!==TV.req)return;
    if(TV.src==="anilist"&&TV.page===1){TV.src="jikan";TV.busy=false;tvFetch();return}
    TV.err=true;$("tvmsg").textContent=(e&&e.message==="rate")?"Hubo muchas cargas seguidas. Espera unos segundos y toca «Reintentar».":"Los servicios de tráilers no responden ahora. Revisa tu conexión y toca «Reintentar»."
  }).then(function(){if(my!==TV.req)return;TV.busy=false;var b=$("tvmore");b.textContent=TV.err?"Reintentar":"Cargar más";b.hidden=!(TV.next||TV.err)})}
$("tmodal").addEventListener("click",function(e){if(e.target===$("tmodal"))trClose()});
document.addEventListener("keydown",function(e){if(e.key!=="Escape")return;if(!$("nmodal").hidden)nClose();else if(!$("tmodal").hidden)trClose()});

/* Manga y cómics: Pepper&Carrot (Pimienta y Zanahoria), de David Revoy, licencia CC BY 4.0.
   Las páginas se cargan desde peppercarrot.com, el sitio oficial del cómic, una tras otra hasta el final del episodio. */
var PC=["Potion-of-Flight|Poción de vuelo","Rainbow-potions|Las pociones arco iris","The-secret-ingredients|Los ingredientes secretos","Stroke-of-genius|Golpe de genialidad",
  "Special-holiday-episode|Episodio especial de Navidad","The-Potion-Contest|El concurso de pociones","The-Wish|El deseo","Pepper-s-Birthday-Party|El cumpleaños de Pimienta",
  "The-Remedy|El antídoto","Summer-Special|Especial de verano","The-Witches-of-Chaosah|Las brujas de Chaosah","Autumn-Clearout|Limpieza de otoño","The-Pyjama-Party|La fiesta del pijama",
  "The-Dragon-s-Tooth|El diente de dragón","The-Crystal-Ball|La bola de cristal","The-Sage-of-the-Mountain|El Sabio de la Montaña","A-Fresh-Start|Un nuevo comienzo",
  "The-Encounter|El encuentro","Pollution|Polución","The-Picnic|El pícnic","The-Magic-Contest|El concurso de magia","The-Voting-System|El sistema de voto",
  "Take-a-Chance|Aprovechar la oportunidad","The-Unity-Tree|El árbol de Unidad","There-are-no-Shortcuts|No hay atajos","Books-Are-Great|Los libros son geniales",
  "Coriander-s-Invention|El invento de Celandria","The-Festivities|Los festejos","Destroyer-of-Worlds|El Destructor de Mundos","Need-a-Hug|Necesito un abrazo",
  "The-Fight|El combate","The-Battlefield|El campo de batalla","Spell-of-War|Hechizo de guerra","The-Knighting-of-Shichimi|La investidura de Shichimi",
  "The-Reflection|El reflejo","The-Surprise-Attack|El ataque sorpresa","The-Tears-of-the-Phoenix|Las lágrimas del Fénix","The-Healer|La Curandera","The-Tavern|La Taberna"];
var PCB="https://www.peppercarrot.com/0_sources/",pcCur=-1,pcGen=0;
function pcN(i){return(i<9?"0":"")+(i+1)}
function pcSlug(i){return"ep"+pcN(i)+"_"+PC[i].split("|")[0]}
function pcName(i){return PC[i].split("|")[1]}
function pcLast(){var n=-1;try{var v=localStorage.getItem("mis-animes-pc");if(v!==null)n=num(v,0,PC.length-1)}catch(e){}return n}
function pcList(){var last=pcLast();$("pcl").innerHTML=PC.map(function(x,i){return'<button type="button" data-pc="'+i+'"'+(i===last?' class="last" aria-current="true"':'')+'><b>'+(i+1)+'</b><span>'+esc(pcName(i))+(i===last?' · aquí quedaste':'')+'</span></button>'}).join("")}
function pcImg(i,p){return PCB+pcSlug(i)+"/low-res/es_Pepper-and-Carrot_by-David-Revoy_E"+pcN(i)+"P"+(p<10?"0":"")+p+".jpg"}
function pcOpen(i){if(i<0||i>=PC.length)return;pcCur=i;var gen=++pcGen,box=$("pcpages"),got=0;box.textContent="";
  $("pcl").hidden=true;$("pcr").hidden=false;$("pct").textContent="Episodio "+(i+1)+": "+pcName(i);$("pcmsg").textContent="Cargando el episodio…";
  $("pccred").href="https://www.peppercarrot.com/es/webcomic/"+pcSlug(i)+"__sources.html";$("pcprev").disabled=i===0;$("pcnext").disabled=i===PC.length-1;
  try{localStorage.setItem("mis-animes-pc",String(i))}catch(e){}
  function add(p){if(p>60)return;var im=new Image();im.alt=p?"Página "+p:"Título del episodio";
    im.onload=function(){if(gen!==pcGen)return;box.appendChild(im);got++;$("pcmsg").textContent="Cargando…";add(p+1)};
    im.onerror=function(){if(gen!==pcGen)return;if(p===0){add(1);return}$("pcmsg").textContent=got?"Fin del episodio "+(i+1)+".":"No se pudo cargar este episodio. Revisa tu conexión y vuelve a intentarlo."};
    im.src=pcImg(i,p)}
  add(0);try{$("pcr").scrollIntoView({block:"start"})}catch(e){}}
function pcBack(){pcGen++;$("pcr").hidden=true;$("pcpages").textContent="";$("pcl").hidden=false;pcList()}

/* Puntuación: la nota de los fans (AniList, MyAnimeList y otros) y la nota de cada visitante (solo en su dispositivo) */
function scTxt(s){return s>0?"★ "+(s/10).toFixed(1).replace(".",","):""}
function cover(img,s){return'<div class="cv">'+(img?'<img src="'+esc(img)+'" alt="" loading="lazy">':'<div class="gph"></div>')+(s>0?'<span class="sc">'+scTxt(s)+'</span>':'')+'</div>'}
var NK="mis-animes-notas",NOTAS=Object.create(null),nCur="";
function nKey(t){return aNorm(String(t)).replace(/\s+/g," ").trim().slice(0,200)}
function nLoad(){var o={},c=0;try{o=JSON.parse(localStorage.getItem(NK)||"{}")||{}}catch(e){o={}}NOTAS=Object.create(null);
  if(typeof o==="object"&&!Array.isArray(o))Object.keys(o).forEach(function(k){var v=o[k],t,n;if(c>=3000||!v||typeof v!=="object")return;t=str(v.t).replace(/\s+/g," ").trim();n=v.n;
    if(t&&typeof n==="number"&&n>=1&&n<=10&&n===Math.floor(n)){NOTAS[nKey(t)]={t:t,n:n};c++}})}
function nSave(){try{localStorage.setItem(NK,JSON.stringify(NOTAS))}catch(e){}}
function nGet(t){var k=nKey(t);return own(NOTAS,k)?NOTAS[k].n:0}
function nBtn(t){var n=nGet(t);return'<button type="button" class="nb'+(n?' rated':'')+'" data-nt="'+esc(t)+'">'+(n?"Mi nota: "+n:"Puntuar")+'</button>'}
function nSync(){var bs=document.querySelectorAll("button[data-nt]");for(var i=0;i<bs.length;i++){var n=nGet(bs[i].getAttribute("data-nt"));bs[i].textContent=n?"Mi nota: "+n:"Puntuar";bs[i].classList.toggle("rated",!!n)}
  if(!$("votar").hidden&&VT==="n")vtRender()}
function nOpen(t){nCur=str(t).replace(/\s+/g," ").trim();if(!nCur)return;$("nname").textContent=nCur;var n=nGet(nCur),h="";
  for(var i=1;i<=10;i++)h+='<button type="button" data-nv="'+i+'" aria-pressed="'+(i===n)+'">'+i+'</button>';
  $("nsc").innerHTML=h;$("ndel").hidden=!n;$("nmodal").hidden=false;document.body.style.overflow="hidden";try{$("nclose").focus()}catch(e){}}
function nClose(){$("nmodal").hidden=true;document.body.style.overflow="";nCur=""}
function nSet(n){if(!nCur)return;var k=nKey(nCur);if(n)NOTAS[k]={t:nCur,n:n};else delete NOTAS[k];nSave();nClose();nSync()}
$("nmodal").addEventListener("click",function(e){if(e.target===$("nmodal"))nClose()});

/* Votaciones: tres separadas. Cada voto se guarda solo en el dispositivo de cada visitante.
   «Próximo AMV»: los visitantes votan cualquier anime del catálogo. Cambia aquí:
   - pregunta: el texto de la votación
   - id: cámbialo cuando empieces una votación nueva (así todos pueden votar otra vez)
   - ganador: cuando lo anuncies, escribe su título como aparece en el catálogo */
var AMV={
  id:"amv-1",
  pregunta:"¿Qué anime quieres ver en mi próximo AMV?",
  ganador:""
};
var VK="mis-animes-votos",VOT={t:null,a:null,e:null},VT="t",VS={loaded:false,busy:false,err:false,list:[],prev:[]},ATOP=null,vaT=0;
function vClean(o){if(!o||typeof o!=="object")return null;var n=str(o.n).replace(/\s+/g," ").trim();if(!n)return null;return{n:n,p:str(o.p,40),i:safeImg(o.i),s:num(o.s,0,100)}}
function vLoad(){var v={};try{v=JSON.parse(localStorage.getItem(VK)||"{}")||{}}catch(e){v={}}VOT={t:vClean(v.t),a:vClean(v.a),e:vClean(v.e)}}
function vSave(){try{localStorage.setItem(VK,JSON.stringify(VOT))}catch(e){}}
var SMES={WINTER:"enero a marzo",SPRING:"abril a junio",SUMMER:"julio a septiembre",FALL:"octubre a diciembre"};
function seasonPrev(s){var o=["WINTER","SPRING","SUMMER","FALL"],i=o.indexOf(s[0]);return i===0?["FALL",s[1]-1]:[o[i-1],s[1]]}
function sLabel(s){return SMES[s[0]]+" de "+s[1]}
function sKey(s){return s[1]+"-"+s[0]}
var Q_VOTE="query($s:MediaSeason,$y:Int,$ps:MediaSeason,$py:Int){now:Page(perPage:30){media(season:$s,seasonYear:$y,type:ANIME,isAdult:false,sort:POPULARITY_DESC){id title{romaji english} format episodes status averageScore coverImage{large}}} prev:Page(perPage:30){media(season:$ps,seasonYear:$py,type:ANIME,isAdult:false,sort:POPULARITY_DESC){id title{romaji english} format episodes status averageScore coverImage{large}}}}";
function best(l){var b=null;l.forEach(function(a){if(a.sc>0&&(!b||a.sc>b.sc))b=a});return b}
function uniq(l){var seen={};return l.filter(function(a){if(!a||seen[a.mal_id])return false;seen[a.mal_id]=1;return true})}
function vtLoad(){if(VS.loaded||VS.busy)return;VS.busy=true;VS.err=false;$("vtretry").hidden=true;$("vtmsg").textContent="Cargando los anime de la temporada…";
  var s=seasonNow(),p=seasonPrev(s);
  function L(x,f){return(Array.isArray(x)?x:[]).slice(0,30).map(f)}
  alQuery(Q_VOTE,{s:s[0],y:s[1],ps:p[0],py:p[1]}).then(function(d){return{now:L(d.now&&d.now.media,alItem),prev:L(d.prev&&d.prev.media,alItem)}})
  .catch(function(){return jkGet("seasons/now?sfw=true&limit=25").then(function(j){var now=L(j&&j.data,jkItem);
    return jkGet("seasons/"+p[1]+"/"+p[0].toLowerCase()+"?sfw=true&limit=25").then(function(k){return{now:now,prev:L(k&&k.data,jkItem)}},function(){return{now:now,prev:[]}})})})
  .then(function(r){VS.list=uniq(r.now);VS.prev=uniq(r.prev);VS.loaded=VS.list.length>0;VS.err=!VS.loaded},function(){VS.err=true})
  .then(function(){VS.busy=false;if(!$("votar").hidden)vtRender()})}
function winCard(lbl,name,img,s,extra){return'<div class="win'+(img===false?' nt':'')+'">'+(img===false?'':img?'<img class="th" src="'+esc(img)+'" alt="" loading="lazy">':'<div class="gph th"></div>')+
  '<div><small>'+esc(lbl)+'</small><b>'+esc(name)+'</b>'+(s>0?'<span class="wsc">'+scTxt(s)+'</span>':'')+(extra||"")+'</div></div>'}
function vtTab(t){if(["t","a","e","n"].indexOf(t)<0)t="t";VT=t;var bs=document.querySelectorAll("#vtabs button");for(var i=0;i<bs.length;i++)bs[i].setAttribute("aria-pressed",String(bs[i].getAttribute("data-vt")===t));
  ["t","a","e","n"].forEach(function(k){$("vt-"+k).hidden=k!==t});if(t==="t")vtLoad();if(t==="a"||t==="e")aLoad();vtRender()}
function vtRender(){if(VT==="t")vtRenderT();else if(VT==="a")vtRenderA();else if(VT==="e")vtRenderE();else vtRenderN()}
function voted(v,name){return!!v&&nKey(v.n)===nKey(name)}
function vBtn(k,i,on){return on?'<span class="in">✓ Tu voto</span>':'<button type="button" class="go" data-vv="'+k+i+'">Votar</button>'}
function vtRenderT(){var s=seasonNow(),mine=(VOT.t&&VOT.t.p===sKey(s))?VOT.t:null,w="";
  $("vtlbl").textContent="Anime de la temporada: "+sLabel(s);
  if(VS.loaded){var b=best(VS.list),pb=best(VS.prev);if(b)w+=winCard("Va ganando según los fans",gName(b),b.img,b.sc);if(pb)w+=winCard("Ganador de "+sLabel(seasonPrev(s)),gName(pb),pb.img,pb.sc)}
  if(mine)w+=winCard("Tu voto",mine.n,mine.i,mine.s,'<span class="msg">Puedes cambiarlo hasta que termine la temporada.</span>');
  $("tw").innerHTML=w;
  if(!VS.loaded){$("vtgrid").innerHTML="";if(VS.err){$("vtmsg").textContent="No se pudieron cargar los anime de la temporada. Revisa tu conexión y toca «Reintentar».";$("vtretry").hidden=false}return}
  $("vtretry").hidden=true;$("vtmsg").textContent=mine?"":"Toca «Votar» en tu favorito de esta temporada.";
  $("vtgrid").innerHTML=VS.list.map(function(a,i){var nm=gName(a);return'<div class="gp">'+cover(a.img,a.sc)+'<b>'+esc(nm)+'</b>'+(a.type?'<small>'+esc(a.type)+'</small>':'')+vBtn("t",i,voted(mine,nm))+nBtn(a.title||nm)+'</div>'}).join("")}
/* «Todos»: solo cuentan títulos conocidos, terminados o en emisión (así una nota inflada por pocos votos no gana) */
function aRel(i){var r=ALL[i];return(i<6000&&r[6]>0&&r[6]<=94&&(r[5]===0||r[5]===1))?r[6]:0}
function aTop(){if(ATOP)return ATOP;var c=[];for(var i=0;i<Math.min(6000,ALL.length);i++){if((ALL[i][2]===0||ALL[i][2]===1)&&aRel(i))c.push(i)}
  c.sort(function(a,b){return ALL[b][6]-ALL[a][6]||a-b});ATOP=c.slice(0,10);return ATOP}
function vFail(id){var m=$(id),r=document.createElement("button");m.textContent="No se pudo cargar el catálogo. Revisa tu conexión. ";r.type="button";r.className="vretry";r.textContent="Reintentar";m.appendChild(r)}
function vtRenderA(){var mine=VOT.a,w="";
  if(!ALL){$("aw").innerHTML=mine?winCard("Tu favorito de todos los tiempos",mine.n,mine.i,mine.s):"";$("varows").innerHTML="";$("atop").innerHTML="";if(!aLoading)vFail("vamsg");return}
  var top=aTop();if(top.length){var r0=ALL[top[0]];w+=winCard("Ganador de todos los tiempos según los fans",r0[0],aPic(r0[8]),r0[6])}
  if(mine)w+=winCard("Tu favorito de todos los tiempos",mine.n,mine.i,mine.s);$("aw").innerHTML=w;
  $("atop").innerHTML=top.map(function(i,n){var r=ALL[i];return'<li><i>'+(n+1)+'</i><span>'+esc(r[0])+'</span><b class="wsc">'+scTxt(r[6])+'</b></li>'}).join("");
  vSearch("a")}
/* Buscador para votar cualquier anime del catálogo («Todos los anime» y «Próximo AMV») */
var VSRCH={a:["vaq","varows","vamsg"],e:["veq","verows","vemsg"]};
function eMine(){return(VOT.e&&VOT.e.p===AMV.id)?VOT.e:null}
function vSearch(k){if(!ALL)return;var ids=VSRCH[k],q=aNorm($(ids[0]).value.trim()),mine=k==="a"?VOT.a:eMine(),msg=$(ids[2]);
  if(!q){$(ids[1]).innerHTML="";msg.textContent=k==="a"?(mine?"¿Cambiaste de favorito? Búscalo y vótalo.":"Busca tu anime favorito y vótalo."):(mine?"¿Cambiaste de idea? Busca otro anime y vótalo.":"Busca cualquier anime y vótalo para el próximo AMV.");return}
  var t0=[],t1=[],t2=[];for(var i=0;i<ALL.length&&t0.length<8;i++){var f="|"+ALLS[i]+"|";if(f.indexOf(q)<0)continue;if(f.indexOf("|"+q+"|")>=0)t0.push(i);else if(f.indexOf("|"+q)>=0){if(t1.length<8)t1.push(i)}else if(t2.length<8)t2.push(i)}
  var res=t0.concat(t1,t2).slice(0,8);msg.textContent=res.length?"":"No encontré ese anime. Prueba con otro nombre, en inglés o en japonés.";
  $(ids[1]).innerHTML=res.map(function(i){var r=ALL[i],img=aPic(r[8]);return'<div class="vr">'+(img?'<img class="th" src="'+esc(img)+'" alt="" loading="lazy">':'<div class="gph th"></div>')+
    '<div><b>'+esc(r[0])+'</b><small>'+esc([r[4]||"",scTxt(r[6]||0)].filter(function(x){return x!==""}).join(" · "))+'</small></div>'+vBtn(k,i,voted(mine,r[0]))+'</div>'}).join("")}
$("vaq").addEventListener("input",function(){clearTimeout(vaT);vaT=setTimeout(function(){vSearch("a")},200)});
$("veq").addEventListener("input",function(){clearTimeout(vaT);vaT=setTimeout(function(){vSearch("e")},200)});
var gIdx=null;
function vtRenderE(){var mine=eMine(),w="",g=str(AMV.ganador).trim();
  $("eq").textContent=AMV.pregunta;
  if(g){if(ALL&&gIdx===null){var gk=nKey(g);gIdx=-1;for(var i=0;i<ALL.length;i++){if(nKey(ALL[i][0])===gk){gIdx=i;break}}}
    var gr=(ALL&&gIdx>=0)?ALL[gIdx]:null;w+=winCard("Ganador elegido por VR FÉNIX",g,gr?aPic(gr[8]):"",gr?(gr[6]||0):0)}
  if(mine)w+=winCard("Tu voto",mine.n,mine.i,mine.s,'<div class="row" style="margin-top:8px"><button type="button" id="eshare">Compartir mi voto</button><a class="btn" href="https://www.tiktok.com/@kiritovr81" target="_blank" rel="noopener">Cuéntaselo en TikTok</a></div><span class="msg" id="eshmsg"></span>');
  $("ew").innerHTML=w;$("emsg").textContent=g?"":"El ganador lo anuncia VR FÉNIX en TikTok.";
  if(!ALL){$("verows").innerHTML="";if(!aLoading)vFail("vemsg");return}
  vSearch("e")}
function eShare(){var v=VOT.e,m=$("eshmsg");if(!v||!m)return;var url="https://centehusunagi-web.github.io/Kirihudrsg-/#votar",txt="Voté por "+v.n+" para el próximo AMV de VR FÉNIX. ¡Vota tú también!";
  function show(){m.textContent=txt+" "+url}
  if(navigator.share){navigator.share({title:"Mis animes",text:txt,url:url}).catch(function(){});return}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt+" "+url).then(function(){m.textContent="Copiado. Pégalo en TikTok o WhatsApp."},show);else show()}
/* «A full hoy»: los anime del momento con la nota de VR FÉNIX (de 1 a 100). Cambia la nota o agrega más aquí. */
var AFULL=[
  {titulo:"Black Clover 2nd Season", otro:"Black Clover temporada 2", nota:99, img:"https://cdn.myanimelist.net/images/anime/1717/154518.jpg"},
  {titulo:"Dragon Ball Super: Beerus", otro:"Dragon Ball Super remasterizado", nota:99, img:"https://cdn.myanimelist.net/images/anime/1015/155108.jpg"},
  {titulo:"Hotaru no Yomeiri", otro:"Firefly Wedding", nota:99, img:"https://cdn.myanimelist.net/images/anime/1889/156269.jpg"}
];
function fxRender(){$("fxgrid").innerHTML=AFULL.map(function(c){var n=num(c.nota,1,100),img=safeImg(c.img),t=str(c.titulo);
  return'<div class="gp"><div class="cv">'+(img?'<img src="'+esc(img)+'" alt="" loading="lazy">':'<div class="gph"></div>')+'<span class="sc fx">'+n+'/100</span></div><b>'+esc(t)+'</b>'+(c.otro?'<small class="alt">'+esc(str(c.otro))+'</small>':'')+
    '<div class="gb"><button type="button" class="tbtn" data-tq="'+esc(t)+'">▶ Tráiler</button>'+nBtn(t)+'</div></div>'}).join("")}
function vtRenderN(){fxRender();var L=Object.keys(NOTAS).map(function(k){return NOTAS[k]});
  if(!L.length){$("nw").innerHTML="";$("nrows").innerHTML='<div class="empty">Todavía no pusiste notas. Toca «Puntuar» en cualquier anime del catálogo, de los tráilers, de tu lista o de las votaciones.</div>';return}
  L.sort(function(a,b){return b.n-a.n||a.t.localeCompare(b.t)});var sum=0;L.forEach(function(x){sum+=x.n});
  $("nw").innerHTML=winCard("Tu anime ganador",L[0].t,false,0,'<span class="wsc">Mi nota: '+L[0].n+'</span><span class="msg">'+L.length+(L.length===1?" anime puntuado":" animes puntuados")+" · tu promedio: "+(sum/L.length).toFixed(1).replace(".",",")+'</span>');
  $("nrows").innerHTML=L.map(function(x){return'<div class="vr nt"><div><b>'+esc(x.t)+'</b></div>'+nBtn(x.t)+'</div>'}).join("")}
function vVote(v){var k=v.charAt(0),i=num(v.slice(1),0,99999),a;
  if(k==="t"){a=VS.list[i];if(!a)return;VOT.t={n:gName(a),p:sKey(seasonNow()),i:a.img,s:a.sc}}
  else if(k==="a"){a=ALL&&ALL[i];if(!a)return;VOT.a={n:a[0],p:"",i:aPic(a[8]),s:a[6]||0}}
  else if(k==="e"){a=ALL&&ALL[i];if(!a)return;VOT.e={n:a[0],p:AMV.id,i:aPic(a[8]),s:a[6]||0}}
  else return;vSave();vtRender()}

var VIEWS=["semana","lista","reproductor","amv","catalogo","trailers","votar","manga","gratis","ajustes"];
function route(){var h=location.hash.replace("#","");if(VIEWS.indexOf(h)<0)h="inicio";
  var home=h==="inicio";$("hero").hidden=!home;$("inicio").hidden=!home;
  VIEWS.forEach(function(v){$(v).hidden=v!==h});
  var links=document.querySelectorAll(".scroll a");for(var i=0;i<links.length;i++){if(links[i].getAttribute("href")==="#"+h)links[i].setAttribute("aria-current","page");else links[i].removeAttribute("aria-current")}
  if(h==="catalogo")aLoad();
  if(h==="trailers")tvLoad();
  if(h==="votar")vtTab(VT);
  if(h!=="manga"&&!$("pcr").hidden)pcBack();
  if(!$("tmodal").hidden)trClose();
  if(!$("nmodal").hidden)nClose();
  window.scrollTo(0,0);catHelp(h)}
window.addEventListener("hashchange",route);route();

/* TikTok: se carga solo cuando hace falta, para que la página abra rápido */
var ttDone=false;
function loadTT(){if(ttDone)return;ttDone=true;var box=$("ttbox");
  box.innerHTML='<blockquote class="tiktok-embed" cite="https://www.tiktok.com/@kiritovr81" data-unique-id="kiritovr81" data-embed-type="creator" style="max-width:780px;min-width:288px;margin:0"><section><a target="_blank" rel="noopener" href="https://www.tiktok.com/@kiritovr81?refer=creator_embed">@kiritovr81 en TikTok</a></section></blockquote>';
  box.hidden=false;var sc=document.createElement("script");sc.async=true;sc.src="https://www.tiktok.com/embed.js";document.body.appendChild(sc);$("ttload").hidden=true}
$("ttload").addEventListener("click",loadTT);
if("IntersectionObserver" in window){var ttObs=new IntersectionObserver(function(en){if(en[0].isIntersecting){loadTT();ttObs.disconnect()}},{rootMargin:"300px"});ttObs.observe($("ttcard"))}

/* App instalable */
var deferred=null,standalone=(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true;
var isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),isAndroid=/android/i.test(navigator.userAgent);
if("serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})})}
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e});
window.addEventListener("appinstalled",function(){deferred=null;$("install").textContent="App instalada";$("dlhelp").hidden=true});
if(standalone)$("install").hidden=true;
$("install").addEventListener("click",function(){
  if(deferred){deferred.prompt();deferred.userChoice.then(function(){deferred=null});return}
  var h=$("dlhelp");
  h.textContent=isIOS?"En iPhone: abre esta página en Safari, toca el botón Compartir y luego «Agregar a inicio».":isAndroid?"En Android: abre esta página en Chrome, toca el menú ⋮ y luego «Instalar app» o «Agregar a la pantalla principal».":"En PC: abre esta página en Chrome o Edge y toca el ícono de instalar en la barra de direcciones, o el menú ⋮ y luego «Instalar Mis animes».";
  h.hidden=!h.hidden;
});

/* Ajustes de apariencia, perfil y portada (solo en este dispositivo) */
var SK="mis-animes-ajustes",PK="mis-animes-perfil",CK="mis-animes-portada";
var SET={theme:"dark",zoom:1,bright:100,hc:false},PRO={name:"",gender:"",photo:""};
var HEROIMG=document.querySelector(".hero-img"),HERO0=HEROIMG?HEROIMG.getAttribute("src"):"";
/* Solo se aceptan valores válidos: si algo guardado está dañado o fue alterado, se ignora */
function sClean(s){s=(s&&typeof s==="object")?s:{};return{theme:["dark","light","auto"].indexOf(s.theme)>=0?s.theme:"dark",zoom:[1,1.15,1.3].indexOf(s.zoom)>=0?s.zoom:1,
  bright:(typeof s.bright==="number"&&s.bright>=70&&s.bright<=130)?Math.round(s.bright/5)*5:100,hc:s.hc===true,fx:["auto","snow","rain","off"].indexOf(s.fx)>=0?s.fx:"auto",cat:s.cat==="off"?"off":"on",catv:s.catv==="off"?"off":"on"}}
function okPhoto(u){return typeof u==="string"&&u.length<400000&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/]+=*$/.test(u)}
function okCover(u){return typeof u==="string"&&u.length<4000000&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/]+=*$/.test(u)}
function sLoad(){try{SET=sClean(JSON.parse(localStorage.getItem(SK)||"{}"))}catch(e){SET=sClean({})}
  var p={};try{p=JSON.parse(localStorage.getItem(PK)||"{}")||{}}catch(e){p={}}
  PRO={name:str(p.name,30).replace(/\s+/g," ").trim(),gender:["","m","f","nb","o"].indexOf(p.gender)>=0?p.gender:"",photo:okPhoto(p.photo)?p.photo:""}}
function sSave(){try{localStorage.setItem(SK,JSON.stringify(SET))}catch(e){}}
function themeNow(){var t=SET.theme;if(t==="auto")t=(window.matchMedia&&matchMedia("(prefers-color-scheme: light)").matches)?"light":"dark";return t}
function applySet(){var r=document.documentElement,t=themeNow();r.setAttribute("data-theme",t);
  r.style.zoom=SET.zoom!==1?String(SET.zoom):"";r.style.filter=SET.bright!==100?"brightness("+(SET.bright/100)+")":"";
  if(SET.hc)r.classList.add("hc");else r.classList.remove("hc");
  var mt=document.querySelector('meta[name="theme-color"]');if(mt)mt.setAttribute("content",t==="light"?"#f3f6fd":"#080c1c");sUI();fxStart();catStart()}
function sUI(){var i,b=document.querySelectorAll("[data-st]");for(i=0;i<b.length;i++)b[i].setAttribute("aria-pressed",String(b[i].getAttribute("data-st")===SET.theme));
  b=document.querySelectorAll("[data-sz]");for(i=0;i<b.length;i++)b[i].setAttribute("aria-pressed",String(+b[i].getAttribute("data-sz")===SET.zoom));
  $("sbright").value=SET.bright;$("sbv").textContent=SET.bright+" %";$("shc").checked=!!SET.hc;
  b=document.querySelectorAll("[data-fx]");for(i=0;i<b.length;i++)b[i].setAttribute("aria-pressed",String(b[i].getAttribute("data-fx")===SET.fx));
  b=document.querySelectorAll("[data-cat]");for(i=0;i<b.length;i++)b[i].setAttribute("aria-pressed",String(b[i].getAttribute("data-cat")===SET.cat));
  b=document.querySelectorAll("[data-catv]");for(i=0;i<b.length;i++)b[i].setAttribute("aria-pressed",String(b[i].getAttribute("data-catv")===SET.catv));
  $("fxmsg").textContent=(SET.fx==="auto"&&fxReduced())?"Tu dispositivo pide menos movimiento, así que en Automático el efecto queda apagado.":"Automático: nieve en las fiestas y en invierno, lluvia el resto del año."}
function initials(n){var p=n.trim().split(/\s+/).filter(function(x){return x});return p.length?(p[0][0]+(p[1]?p[1][0]:"")).toUpperCase():"?"}
function proRender(){var n=PRO.name.trim(),ph=okPhoto(PRO.photo)?PRO.photo:"";
  $("pfini").textContent=initials(n);$("pfimg").hidden=!ph;$("pfini").hidden=!!ph;if(ph)$("pfimg").src=ph;else $("pfimg").removeAttribute("src");$("pfdel").hidden=!ph;
  $("pfname").value=PRO.name;$("pfgen").value=PRO.gender;
  var chip=$("mechip");chip.hidden=!(n||ph);$("meini").textContent=initials(n);$("meimg").hidden=!ph;$("meini").hidden=!!ph;if(ph)$("meimg").src=ph;else $("meimg").removeAttribute("src");
  var w=$("welcomeT");if(!n)w.textContent="¡Bienvenidos a Mis animes!";else w.textContent="¡"+(PRO.gender==="m"?"Bienvenido":PRO.gender==="f"?"Bienvenida":"Te damos la bienvenida")+", "+n+"!"}
function proSave(){try{localStorage.setItem(PK,JSON.stringify(PRO));return true}catch(e){return false}}
/* Reduce una imagen elegida a un tamaño liviano para guardarla en el dispositivo */
function shrink(file,max,square,q,done){var fr=new FileReader();fr.onload=function(){var im=new Image();im.onload=function(){
    var w=im.width,h=im.height,sx=0,sy=0,sw=w,sh=h,c=document.createElement("canvas");
    if(square){var m=Math.min(w,h);sx=(w-m)/2;sy=(h-m)/2;sw=sh=m;c.width=c.height=Math.min(max,m)}else{var k=Math.min(1,max/Math.max(w,h));c.width=Math.round(w*k);c.height=Math.round(h*k)}
    c.getContext("2d").drawImage(im,sx,sy,sw,sh,0,0,c.width,c.height);done(c.toDataURL("image/jpeg",q))};
  im.onerror=function(){done("")};im.src=fr.result};fr.onerror=function(){done("")};fr.readAsDataURL(file)}
function coverApply(){var c="";try{c=localStorage.getItem(CK)||""}catch(e){}var ok=okCover(c);
  if(HEROIMG)HEROIMG.src=ok?c:HERO0;$("cvimg").src=ok?c:HERO0;$("cvreset").hidden=!ok}
$("pfphoto").addEventListener("click",function(){$("pffile").click()});
$("pffile").addEventListener("change",function(e){var f=e.target.files[0];e.target.value="";if(!f)return;$("pfmsg").textContent="Preparando la foto…";
  shrink(f,256,true,0.85,function(u){if(!u){$("pfmsg").textContent="No se pudo leer esa imagen. Prueba con otra.";return}PRO.photo=u;proRender();
    $("pfmsg").textContent=proSave()?"Foto guardada.":"La foto se ve ahora, pero no se pudo guardar en este dispositivo."})});
$("pfdel").addEventListener("click",function(){PRO.photo="";proSave();proRender();$("pfmsg").textContent="Foto quitada."});
$("pfsave").addEventListener("click",function(){PRO.name=$("pfname").value.replace(/\s+/g," ").trim().slice(0,30);PRO.gender=$("pfgen").value;
  $("pfmsg").textContent=proSave()?"Perfil guardado.":"No se pudo guardar el perfil en este dispositivo.";proRender()});
$("sbright").addEventListener("input",function(e){SET.bright=+e.target.value;applySet()});
$("sbright").addEventListener("change",sSave);
$("shc").addEventListener("change",function(e){SET.hc=e.target.checked;applySet();sSave()});
$("sreset").addEventListener("click",function(){SET=sClean({});applySet();sSave()});
$("cvpick").addEventListener("click",function(){$("cvfile").click()});
$("cvfile").addEventListener("change",function(e){var f=e.target.files[0];e.target.value="";if(!f)return;$("cvmsg").textContent="Preparando la portada…";
  shrink(f,1440,false,0.8,function(u){if(!u){$("cvmsg").textContent="No se pudo leer esa imagen. Prueba con otra.";return}
    var saved=true;try{localStorage.setItem(CK,u)}catch(x){saved=false}
    if(saved){coverApply();$("cvmsg").textContent="Portada guardada."}else{if(HEROIMG)HEROIMG.src=u;$("cvimg").src=u;$("cvmsg").textContent="La imagen es muy pesada para guardarse; se ve solo hasta que cierres la página."}})});
$("cvreset").addEventListener("click",function(){try{localStorage.removeItem(CK)}catch(x){}coverApply();$("cvmsg").textContent="Volviste a la portada original."});
if(window.matchMedia){try{matchMedia("(prefers-color-scheme: light)").addEventListener("change",function(){if(SET.theme==="auto")applySet()})}catch(e){}}

/* Efecto animado de nieve o lluvia (Ajustes → Apariencia). Se dibuja en una capa que no tapa los botones.
   Automático: nieve en las fiestas (diciembre al 6 de enero) y en invierno (junio a agosto); lluvia el resto del año.
   Si el dispositivo pide menos movimiento, en Automático queda apagado. */
var fxCv=null,fxCtx=null,fxP=[],fxKind="",fxRaf=0,fxW=0,fxH=0,fxLast=0;
function fxReduced(){return!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)}
function fxAuto(){var d=new Date(),m=d.getMonth();return(m===11||(m===0&&d.getDate()<=6)||(m>=5&&m<=7))?"snow":"rain"}
function fxWant(){if(SET.fx==="off")return"";if(SET.fx==="snow"||SET.fx==="rain")return SET.fx;return fxReduced()?"":fxAuto()}
function fxStart(){var k=fxWant();if(k===fxKind)return;fxStop();if(!k||!window.requestAnimationFrame)return;
  var cv=document.createElement("canvas");if(!cv.getContext)return;fxKind=k;fxCv=cv;cv.id="fx";cv.setAttribute("aria-hidden","true");cv.setAttribute("data-kind",k);
  document.body.appendChild(cv);fxCtx=cv.getContext("2d");fxSize();fxSeed();fxLast=0;fxRaf=requestAnimationFrame(fxTick)}
function fxStop(){if(fxRaf)cancelAnimationFrame(fxRaf);fxRaf=0;if(fxCv&&fxCv.parentNode)fxCv.parentNode.removeChild(fxCv);fxCv=null;fxCtx=null;fxP=[];fxKind=""}
function fxSize(){var d=Math.min(2,window.devicePixelRatio||1);fxW=fxCv.clientWidth||window.innerWidth;fxH=fxCv.clientHeight||window.innerHeight;
  fxCv.width=Math.round(fxW*d);fxCv.height=Math.round(fxH*d);fxCtx.setTransform(d,0,0,d,0,0)}
function fxNew(top){if(fxKind==="snow")return{x:Math.random()*fxW,y:top?-8:Math.random()*fxH,r:1+Math.random()*2.6,v:22+Math.random()*38,a:Math.random()*6.28,w:.5+Math.random()*1.2};
  return{x:Math.random()*(fxW+120)-60,y:top?-30:Math.random()*fxH,l:10+Math.random()*16,v:480+Math.random()*320}}
function fxSeed(){var n=Math.round(fxW*fxH/(fxKind==="snow"?9000:6000));n=Math.max(40,Math.min(150,n));fxP=[];for(var i=0;i<n;i++)fxP.push(fxNew(false))}
function fxTick(t){if(!fxCtx)return;fxRaf=requestAnimationFrame(fxTick);var dt=fxLast?Math.min(.05,(t-fxLast)/1000):.016,c=fxCtx,light=document.documentElement.getAttribute("data-theme")==="light",i,p;fxLast=t;
  c.clearRect(0,0,fxW,fxH);c.beginPath();
  if(fxKind==="snow"){for(i=0;i<fxP.length;i++){p=fxP[i];p.y+=p.v*dt;p.a+=p.w*dt;p.x+=Math.sin(p.a)*14*dt;if(p.y>fxH+6){fxP[i]=fxNew(true);continue}c.moveTo(p.x+p.r,p.y);c.arc(p.x,p.y,p.r,0,6.2832)}
    c.fillStyle=light?"rgba(90,120,175,.5)":"rgba(255,255,255,.82)";c.fill()}
  else{for(i=0;i<fxP.length;i++){p=fxP[i];p.y+=p.v*dt;p.x+=p.v*.16*dt;if(p.y-p.l>fxH){fxP[i]=fxNew(true);continue}c.moveTo(p.x,p.y);c.lineTo(p.x-p.l*.16,p.y-p.l)}
    c.lineWidth=1.2;c.lineCap="round";c.strokeStyle=light?"rgba(40,80,140,.35)":"rgba(170,210,255,.5)";c.stroke()}}
window.addEventListener("resize",function(){if(fxCv)fxSize()});
if(window.matchMedia){try{matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",function(){sUI();fxStart()})}catch(e){}}

/* Gatos de Mis animes: Michi te ayuda en cada sección y Mochi, la guardiana, avisa cuando la página bloquea algo.
   Caminan por toda la pantalla, juegan con una pelota si tocas un lugar vacío, ronronean si los tocas y duermen si no hay
   actividad (Mochi se queda de guardia con los ojos brillando). No reciben toques: nunca tapan un botón.
   La voz se crea con el sintetizador de sonido del navegador, sin archivos. Se ocultan o se silencian en Ajustes → Apariencia. */
function catSvg(o){return'<svg viewBox="0 0 84 60" aria-hidden="true"><g class="ct-tail"><path d="M18 36C6 32 4 16 13 9"/></g>'+
  '<g class="ct-leg l1"><rect x="20" y="38" width="6" height="17" rx="3"/></g><g class="ct-leg l2"><rect x="29" y="39" width="6" height="16" rx="3"/></g>'+
  '<g class="ct-leg l3"><rect x="47" y="39" width="6" height="16" rx="3"/></g><g class="ct-leg l4"><rect x="56" y="38" width="6" height="17" rx="3"/></g>'+
  '<ellipse class="ct-fur" cx="40" cy="36" rx="25" ry="12"/><ellipse class="ct-belly" cx="42" cy="42" rx="14" ry="5"/>'+(o.back||"")+
  '<polygon class="ct-fur" points="55,17 57,3 64,13"/><polygon class="ct-fur" points="66,13 73,3 75,17"/><polygon class="ct-ear" points="57.5,14 58.5,7 62,12.5"/><polygon class="ct-ear" points="68,12.5 71.5,7 72.5,14"/>'+
  '<circle class="ct-fur" cx="65" cy="24" r="12"/>'+(o.head||"")+
  '<ellipse class="ct-glow" cx="60.5" cy="23" rx="4.6" ry="5.2"/><ellipse class="ct-glow" cx="69.5" cy="23" rx="4.6" ry="5.2"/>'+
  '<g class="ct-eyes"><ellipse class="ct-eye" cx="60.5" cy="23" rx="2.4" ry="3.2"/><ellipse class="ct-eye" cx="69.5" cy="23" rx="2.4" ry="3.2"/>'+
  '<rect class="ct-pupil" x="60" y="20.6" width="1" height="4.8" rx=".5"/><rect class="ct-pupil" x="69" y="20.6" width="1" height="4.8" rx=".5"/></g>'+
  '<path class="ct-nose" d="M63.6 27.6h2.8l-1.4 1.8z"/><path class="ct-line" d="M65 29.4c-.6 1.2-1.8 1.4-2.6.8M65 29.4c.6 1.2 1.8 1.4 2.6.8"/>'+
  '<path class="ct-line" d="M58 28l-7-1.2M58 29.6l-7 .6M72 28l7-1.2M72 29.6l7 .6"/>'+(o.neck||"")+'</svg>'}
var CATDEF=[
  {id:"michi",name:"Michi",pitch:1,neck:'<path class="ct-scarf" d="M53 31c4 4 12 4 18 0l1 4c-6 4-14 4-20 0z"/><path class="ct-scarf" d="M56 34l-6 9 5-1z"/>'},
  {id:"mochi",name:"Mochi",pitch:1.25,guard:true,
    back:'<ellipse class="ct-p1" cx="33" cy="31" rx="11" ry="6.5"/><ellipse class="ct-p2" cx="21" cy="37" rx="5" ry="4"/><ellipse class="ct-p2" cx="47" cy="33" rx="4" ry="3"/>',
    head:'<ellipse class="ct-p2" cx="57" cy="17" rx="5" ry="4.5"/><ellipse class="ct-p1" cx="73.5" cy="26" rx="3.4" ry="4"/>',
    neck:'<path class="ct-collar" d="M54 32c4 3 11 3 16 0l.8 2.6c-5 3.4-12 3.4-17.6 0z"/><circle class="ct-tag" cx="62" cy="36.6" r="2"/>'}];
var CAT_TIPS={
  inicio:"¡Hola! Soy Michi y ella es Mochi, nuestra guardiana. Toca una sección y te ayudo. Si tocas un lugar vacío, jugamos.",
  semana:"Aquí ves los anime que estás viendo, ordenados por día de estreno. Hoy está marcado.",
  lista:"Escribe un anime arriba y agrégalo. Después toca «+1» cada vez que veas un episodio.",
  reproductor:"Elige videos de tu celular y se ordenan solos como capítulos.",
  amv:"¡Los AMVs de VR FÉNIX! Toca «Seguir en TikTok» para no perderte ninguno.",
  catalogo:"Busca entre más de 39 mil anime. Puedes escribir el nombre en español, inglés o japonés.",
  trailers:"Toca «Ver tráiler» y se reproduce aquí mismo.",
  votar:"Elige una pestaña y vota tu favorito. Con «Puntuar» le pones tu nota a cada anime.",
  manga:"Lee Pepper&Carrot aquí mismo, o manga oficial en MANGA Plus y MANGA MILLION.",
  gratis:"Estos servicios son gratis y legales. ¡A mirar anime!",
  ajustes:"Aquí cambias el modo claro u oscuro, la letra, la nieve… y si quieres, nos escondes o nos dejas sin sonido."};
var CAT_PLAY=["¡Miau! ¡La atrapé!","¡Otra vez, otra vez!","¡Prrr! Me encanta jugar.","¡Esa pelota es mía!"];
var CAT_PET=["¡Prrr! Toca un lugar vacío y jugamos.","¡Miau! ¿Me rascas la cabeza?","¡Prrr! Estoy aquí para ayudarte."];
var CATS=[],CATX={bub:null,ball:null,talkT:0,alertT:0,raf:0,last:0,quiet:0,hello:false,lastAlert:0,gest:false,guardSaid:false},AC=null;
function catPick(a){return a[Math.floor(Math.random()*a.length)]}

/* Voz de los gatos: maullido, ronroneo y bufido, sintetizados (solo suenan después de que el visitante toca la página) */
function acx(){if(SET.catv==="off"||!CATX.gest)return null;try{if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C()}
  if(AC.state==="suspended"){var p=AC.resume();if(p&&p.catch)p.catch(function(){})}
  clearTimeout(CATX.acT);CATX.acT=setTimeout(function(){try{if(AC&&AC.state==="running"){var q=AC.suspend();if(q&&q.catch)q.catch(function(){})}}catch(e){}},3000);return AC}catch(e){return null}}
function meow(pitch){var a=acx();if(!a)return;try{var t=a.currentTime+.02,p=pitch||1,o=a.createOscillator(),f=a.createBiquadFilter(),g=a.createGain();
  o.type="sawtooth";o.frequency.setValueAtTime(520*p,t);o.frequency.linearRampToValueAtTime(900*p,t+.13);o.frequency.linearRampToValueAtTime(720*p,t+.36);o.frequency.linearRampToValueAtTime(470*p,t+.62);
  f.type="bandpass";f.Q.value=2.5;f.frequency.setValueAtTime(1000,t);f.frequency.linearRampToValueAtTime(1900,t+.15);f.frequency.linearRampToValueAtTime(1100,t+.62);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3,t+.06);g.gain.setValueAtTime(.3,t+.38);g.gain.exponentialRampToValueAtTime(.0001,t+.66);
  o.connect(f);f.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.7)}catch(e){}}
function noise(a,len){var b=a.createBuffer(1,Math.floor(a.sampleRate*len),a.sampleRate),d=b.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;var s=a.createBufferSource();s.buffer=b;return s}
function purr(){var a=acx();if(!a)return;try{var t=a.currentTime+.02,s=noise(a,1.4),f=a.createBiquadFilter(),m=a.createGain(),lfo=a.createOscillator(),lg=a.createGain(),g=a.createGain();
  f.type="lowpass";f.frequency.value=320;m.gain.value=.5;lfo.frequency.value=24;lg.gain.value=.45;lfo.connect(lg);lg.connect(m.gain);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.35,t+.15);g.gain.setValueAtTime(.35,t+1.1);g.gain.exponentialRampToValueAtTime(.0001,t+1.4);
  s.connect(f);f.connect(m);m.connect(g);g.connect(a.destination);s.start(t);lfo.start(t);s.stop(t+1.4);lfo.stop(t+1.4)}catch(e){}}
function hiss(){var a=acx();if(!a)return;try{var t=a.currentTime+.02,s=noise(a,.7),f=a.createBiquadFilter(),g=a.createGain();f.type="highpass";f.frequency.value=2500;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.25,t+.04);g.gain.exponentialRampToValueAtTime(.0001,t+.7);
  s.connect(f);f.connect(g);g.connect(a.destination);s.start(t);s.stop(t+.7)}catch(e){}}
/* Tocar, usar el teclado o mover la página cuenta como actividad y despierta a los gatos. La voz se habilita con el primer toque. */
function catActive(){if(CATS.length&&Date.now()-CATX.quiet>800)catWake()}
document.addEventListener("pointerdown",catActive,{passive:true});
["click","keydown"].forEach(function(ev){document.addEventListener(ev,function(){CATX.gest=true;catActive()},true)});
window.addEventListener("scroll",catActive,{passive:true});

function catPos(c){c.el.style.setProperty("--cx",Math.round(c.x)+"px");c.el.style.setProperty("--cy",Math.round(c.y)+"px")}
function catBounds(){return{x0:4,x1:Math.max(4,window.innerWidth-88),y0:70,y1:Math.max(70,window.innerHeight-66)}}
function catStart(){if(SET.cat==="off"){catStop();return}if(CATS.length||!document.body)return;
  var u=document.createElement("div");u.id="mbub";u.setAttribute("role","status");document.body.appendChild(u);CATX.bub=u;var B=catBounds();
  CATDEF.forEach(function(d,i){var el=document.createElement("span");el.id=d.id;el.className="gato";el.setAttribute("aria-hidden","true");el.innerHTML='<span class="ct-in">'+catSvg(d)+'</span>';document.body.appendChild(el);
    var c={d:d,el:el,x:i?B.x1-12:B.x0+12,y:B.y1-(i?26:0),tx:0,ty:0,v:0,mode:"idle",next:Date.now()+3500+i*3000,sleep:false,zT:0};c.tx=c.x;c.ty=c.y;
    if(i)el.style.setProperty("--cd","-1");catPos(c);CATS.push(c)});
  CATX.quiet=Date.now();CATX.last=0;CATX.raf=requestAnimationFrame(catTick);catHelp(location.hash.replace("#","")||"inicio")}
function catStop(){if(CATX.raf)cancelAnimationFrame(CATX.raf);CATX.raf=0;clearTimeout(CATX.talkT);clearTimeout(CATX.alertT);
  CATS.forEach(function(c){if(c.el.parentNode)c.el.parentNode.removeChild(c.el)});CATS=[];
  [CATX.bub,CATX.ball].forEach(function(n){if(n&&n.parentNode)n.parentNode.removeChild(n)});CATX.bub=CATX.ball=null}
function catGet(id){for(var i=0;i<CATS.length;i++){if(CATS[i].d.id===id)return CATS[i]}return null}
function catGuard(){return catGet("mochi")||CATS[0]||null}
function catSay(c,t,ms){var b=CATX.bub;if(!b||!c)return;b.textContent="";var n=document.createElement("b");n.textContent=c.d.name+": ";b.appendChild(n);b.appendChild(document.createTextNode(t));
  var w=Math.min(260,window.innerWidth-16),up=c.y>170;b.style.left=Math.max(8,Math.min(window.innerWidth-w-8,c.x-40))+"px";b.style.top=(up?c.y-6:c.y+64)+"px";
  b.classList.toggle("up",up);b.classList.add("on");clearTimeout(CATX.talkT);CATX.talkT=setTimeout(function(){if(CATX.bub)CATX.bub.classList.remove("on")},ms||6500)}
function catJump(c){if(!c||fxReduced())return;c.el.classList.remove("jump");void c.el.offsetWidth;c.el.classList.add("jump");setTimeout(function(){c.el.classList.remove("jump")},600)}
function catGo(c,x,y,mode){var B=catBounds();c.tx=Math.max(B.x0,Math.min(B.x1,x));c.ty=Math.max(B.y0,Math.min(B.y1,y));c.mode=mode;c.v=mode==="run"?320:50;
  if(fxReduced()){c.x=c.tx;c.y=c.ty;catPos(c);catArrive(c);return}
  c.el.classList.toggle("run",mode==="run");c.el.classList.toggle("walk",mode==="walk")}
function catArrive(c){var m=c.mode;c.el.classList.remove("walk","run");c.mode="idle";c.next=Date.now()+3000+Math.random()*6000;if(m!=="run")return;
  catJump(c);meow(c.d.pitch);catSay(c,catPick(CAT_PLAY),3500);
  if(CATX.ball){var bl=CATX.ball,dir=c.el.style.getPropertyValue("--cd")==="-1"?-1:1;CATX.ball=null;bl.classList.add("roll");
    bl.style.transform="translate("+(parseFloat(bl.getAttribute("data-x"))+dir*90)+"px,"+bl.getAttribute("data-y")+"px) rotate("+(dir*540)+"deg)";
    setTimeout(function(){if(bl.parentNode)bl.parentNode.removeChild(bl)},800)}}
function catWake(){CATX.quiet=Date.now();CATX.guardSaid=false;CATS.forEach(function(c){if(c.sleep){c.sleep=false;c.el.classList.remove("sleep");c.next=Date.now()+1500}c.el.classList.remove("guard")})}
function catZ(c){var z=document.createElement("span");z.className="zz";z.textContent="z";z.setAttribute("aria-hidden","true");z.style.left=(c.x+58)+"px";z.style.top=(c.y+4)+"px";
  document.body.appendChild(z);setTimeout(function(){if(z.parentNode)z.parentNode.removeChild(z)},2500)}
function catTick(t){if(!CATS.length)return;CATX.raf=requestAnimationFrame(catTick);
  var dt=CATX.last?Math.min(.05,(t-CATX.last)/1000):.016,now=Date.now(),idle=now-CATX.quiet>45000,talking=!!(CATX.bub&&CATX.bub.classList.contains("on"));CATX.last=t;
  CATS.forEach(function(c){
    if(c.mode==="walk"||c.mode==="run"){var dx=c.tx-c.x,dy=c.ty-c.y,dist=Math.sqrt(dx*dx+dy*dy);if(dist<2){c.x=c.tx;c.y=c.ty;catPos(c);catArrive(c);return}
      if(Math.abs(dx)>1)c.el.style.setProperty("--cd",dx<0?"-1":"1");var st=Math.min(dist,c.v*dt);c.x+=dx/dist*st;c.y+=dy/dist*st;catPos(c);return}
    if(idle){if(c.d.guard){if(!c.el.classList.contains("guard")){c.el.classList.add("guard");if(!CATX.guardSaid){CATX.guardSaid=true;catSay(c,"Michi se durmió. Yo cuido la página mientras tanto.",6000)}}return}
      if(!c.sleep){c.sleep=true;c.el.classList.add("sleep");c.zT=0}if(!fxReduced()&&now>c.zT){c.zT=now+1600;catZ(c)}return}
    if(!c.sleep&&now>c.next&&!talking&&!fxReduced()){var B=catBounds();catGo(c,B.x0+Math.random()*(B.x1-B.x0),B.y0+Math.random()*(B.y1-B.y0),"walk")}})}
function catHearts(c){for(var k=0;k<3;k++){var h=document.createElement("span");h.className="mheart";h.textContent="♥";h.setAttribute("aria-hidden","true");
    h.style.left=(c.x+34+k*10)+"px";h.style.top=(c.y-4-k*6)+"px";h.style.animationDelay=(k*.15)+"s";document.body.appendChild(h);
    (function(h){setTimeout(function(){if(h.parentNode)h.parentNode.removeChild(h)},1600)})(h)}}
function secSummary(){var k=secChecks(),on=k.filter(function(x){return x[1]}).length;
  if(window.MA_PREVIEW)return"Estoy de guardia. En esta vista previa algunas protecciones están apagadas; al publicar la página se activan todas.";
  return on===k.length?"Estoy de guardia: las "+on+" protecciones de la página están activas.":"Estoy de guardia: "+on+" de "+k.length+" protecciones activas."}
function catPet(c){var s=c.sleep;catWake();catJump(c);catHearts(c);purr();catSay(c,c.d.guard?secSummary():(s?"¡Miau! Me quedé dormido. ¿Jugamos?":catPick(CAT_PET)),4500)}
function catBall(x,y){if(CATX.ball&&CATX.ball.parentNode)CATX.ball.parentNode.removeChild(CATX.ball);
  var bl=document.createElement("span"),bx=Math.max(4,Math.min(window.innerWidth-22,x-9)),by=Math.max(60,Math.min(window.innerHeight-24,y-9));
  bl.className="mball";bl.setAttribute("aria-hidden","true");bl.setAttribute("data-x",String(bx));bl.setAttribute("data-y",String(by));bl.style.transform="translate("+bx+"px,"+by+"px)";
  document.body.appendChild(bl);CATX.ball=bl}
function catHelp(h){if(!CATS||!CATS.length||!own(CAT_TIPS,h))return;if(h==="inicio"){if(CATX.hello)return;CATX.hello=true}
  var c=catGet("michi")||CATS[0];catWake();c.mode="idle";c.el.classList.remove("walk","run");c.next=Date.now()+9000;catJump(c);meow(c.d.pitch);catSay(c,CAT_TIPS[h],7000)}
/* Mochi, la guardiana: cuando la protección de la página bloquea algo que no está permitido, bufa y avisa (como mucho una vez por minuto) */
function catAlert(){var c=catGuard();if(!c)return;var now=Date.now();if(now-CATX.lastAlert<60000)return;CATX.lastAlert=now;catWake();
  c.el.classList.add("alert");catJump(c);hiss();catSay(c,"¡Fsss! Bloqueé algo que la página no permite. Todo sigue seguro.",6000);
  clearTimeout(CATX.alertT);CATX.alertT=setTimeout(function(){c.el.classList.remove("alert")},5000)}
document.addEventListener("securitypolicyviolation",function(e){if(/extension:/.test(String(e.blockedURI||"")+" "+String(e.sourceFile||"")))return;catAlert()});
document.addEventListener("click",function(e){if(!CATS.length)return;var t=e.target,x=e.clientX,y=e.clientY;catWake();
  if(t&&t.closest&&t.closest("a,button,input,select,textarea,label,iframe,video,.modal"))return;if(typeof x!=="number")return;
  for(var i=0;i<CATS.length;i++){var r=CATS[i].el.getBoundingClientRect();if(x>=r.left-6&&x<=r.right+6&&y>=r.top-12&&y<=r.bottom+6){catPet(CATS[i]);return}}
  var best=null,bd=1e12;CATS.forEach(function(c){var dx=c.x+42-x,dy=c.y+30-y,d=dx*dx+dy*dy;if(d<bd){bd=d;best=c}});
  catBall(x,y);catGo(best,x-42,y-34,"run");CATS.forEach(function(c){if(c!==best)c.el.style.setProperty("--cd",(x<c.x+42)?"-1":"1")})});
window.addEventListener("resize",function(){if(!CATS.length)return;var B=catBounds();CATS.forEach(function(c){c.x=c.tx=Math.min(c.x,B.x1);c.y=c.ty=Math.min(c.y,B.y1);c.mode="idle";c.el.classList.remove("walk","run");catPos(c)})});

/* Privacidad y seguridad: estado real de las protecciones y borrado de los datos del dispositivo */
function secChecks(){return[["Conexión cifrada (HTTPS)",location.protocol==="https:"],
   ["Protección contra código no autorizado",!!document.querySelector('meta[http-equiv="Content-Security-Policy"]')],
   ["Protección contra páginas que intenten incrustarla",window.MA_FG===true],
   ["Revisión de los datos de internet y del dispositivo",true]]}
function secRender(){var ul=$("secl"),pv=!!window.MA_PREVIEW;ul.textContent="";
  secChecks().forEach(function(r){
    var li=document.createElement("li"),t=document.createElement("span"),c=document.createElement("b");
    t.textContent=r[0];c.textContent=r[1]?"Activa":(pv?"Al publicar":"Inactiva");c.className=r[1]?"on":(pv?"pv":"off");
    li.appendChild(t);li.appendChild(c);ul.appendChild(li)})}
var wipeT=0,WIPE0="Borrar mis datos de este dispositivo";
function wipeIdle(){clearTimeout(wipeT);wipeT=0;var b=$("wipe");b.textContent=WIPE0;b.classList.remove("warn")}
$("wipe").addEventListener("click",function(){var b=$("wipe");
  if(!wipeT){b.textContent="Toca otra vez para borrar todo";b.classList.add("warn");wipeT=setTimeout(wipeIdle,6000);return}
  wipeIdle();
  try{var ks=[],i,k;for(i=0;i<localStorage.length;i++){k=localStorage.key(i);if(k&&k.indexOf("mis-animes")===0)ks.push(k)}ks.forEach(function(x){localStorage.removeItem(x)})}catch(e){}
  vReset();items=[];filter="viendo";askDel=-1;render();
  SET=sClean({});applySet();PRO={name:"",gender:"",photo:""};proRender();coverApply();trCache=Object.create(null);
  NOTAS=Object.create(null);VOT={t:null,a:null,e:null};nSync();if(!$("votar").hidden)vtRender();
  $("pfmsg").textContent="";$("cvmsg").textContent="";
  $("wipemsg").textContent="Listo: se borraron tu lista, tu perfil, tus ajustes, tu portada, tus videos, tus votos y tus notas de este dispositivo."});
sLoad();applySet();proRender();coverApply();secRender();

nLoad();vLoad();load();render();vlist();amvRender();pcList();
/* Número de versión, para comprobar que se cargó la última que se subió */
var VERSION="35";$("ver").textContent="Versión beta "+VERSION+".";
}
