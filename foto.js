(()=>{
const st=document.createElement("style");
st.textContent=`
.foto.mia{padding:0;overflow:hidden}
.foto.mia img{display:block;width:100%;aspect-ratio:3/4;object-fit:cover;object-position:top}
.fonte{font-size:12px;opacity:.75;text-align:center}
.originale{font:italic 17px/1.45 Didot,Georgia,serif;text-align:center}`;
document.head.append(st);

const URL_CAT="https://raw.githubusercontent.com/arturayupov/womens-fashion-catalog-open-data/main/data/products.json";
const MASSIMO=220,VERSIONE=1,CHIAVE="livo";
// Per ogni sezione: parole nel titolo | nome italiano | forma del disegno di riserva
const TIPI={
Abiti:`sweater dress|Abito in maglia|tubino
slip dress|Slip dress|slip
bodycon|Abito aderente|tubino
maxi|Abito lungo|gala
midi|Abito midi|manica
mini|Miniabito|skater
gown|Abito da sera|gala
.|Abito|skater`,
Top:`corset|Corsetto|corset
bustier|Bustier|corset
bodysuit|Body|body
cami|Canotta|cami
tank|Canotta|cami
crop|Crop top|bardot
blouse|Blusa|camicia
cardigan|Cardigan|maglia
sweater|Maglia|maglia
t-?shirt|T-shirt|tee
\\btee\\b|T-shirt|tee
shirt|Camicia|camicia
.|Top|bardot`,
Gonne:`tulle|Gonna in tulle|tutu
mini|Minigonna|mini
maxi|Gonna lunga|lunga
midi|Gonna midi|ruota
pencil|Gonna a matita|matita
pleat|Gonna a pieghe|pieghe
.|Gonna|ruota`,
Lingerie:`bralette|Bralette|regg
\\bbras?\\b|Reggiseno|regg
robe|Vestaglia|vestaglia
babydoll|Babydoll|baby
chemise|Sottoveste|slip
night ?(gown|dress)|Camicia da notte|baby
sleep ?(dress|shirt)|Camicia da notte|baby
pajama|Pigiama|vestaglia
corset|Corsetto|corset
bodysuit|Body|body
teddy|Body|body
shap(e|ing)|Intimo modellante|body
pant(y|ies)|Slip|culotte
.|Intimo|completo`,
Calze:`tights|Collant|collant
pantyhose|Collant|collant
stocking|Calze|alte
leg ?warmer|Scaldamuscoli|scalda
knee|Calzettoni|parigine
.|Calzini|corte`,
Scarpe:`over.the.knee|Cuissardes|stivale
ankle boot|Stivaletti|stivale
bootie|Stivaletti|stivale
boot|Stivali|stivale
sneaker|Sneakers|sneaker
wedge|Zeppe|plateau
sandal|Sandali|sandalo
stiletto|Scarpe a spillo|deco
pump|Décolleté|deco
ballet|Ballerine|balle
\\bflats?\\b|Ballerine|balle
loafer|Mocassini|balle
mule|Mules|mule
slide|Ciabattine|mule
slipper|Pantofole|mule
heel|Scarpe col tacco|deco
.|Scarpe|deco`,
Accessori:`earring|Orecchini|orecchini
choker|Choker|choker
necklace|Collana|collana
bracelet|Bracciale|anello
\\brings?\\b|Anello|anello
clutch|Pochette|clutch
tote|Borsa shopper|borsa
crossbody|Borsa a tracolla|borsa
\\bbag|Borsa|borsa
purse|Borsetta|borsa
handbag|Borsa|borsa
belt|Cintura|cintura
sunglass|Occhiali da sole|occhiali
scar(f|ves)|Foulard|foulard
glove|Guanti|guanti
headband|Cerchietto|cerchietto
hair|Accessorio per capelli|fiocco
\\b(hat|beanie|beret|cap)\\b|Cappello|cappello
.|Accessorio|fiocco`
};
const REGOLE={};
Object.entries(TIPI).forEach(([s,t])=>REGOLE[s]=t.split("\n").map(r=>{
 const p=r.split("|"),forma=p.pop(),nome=p.pop();return{re:new RegExp(p.join("|"),"i"),nome,forma}}));

const COLORI=[["hot pink|fuchsia|magenta|raspberry","Fucsia","f"],["pink|blush|\\brose\\b|dusty rose|mauve","Rosa","r"],["black","Nero","n"],["ivory|cream|off.?white|ecru|eggshell","Avorio","a"],["white","Bianco","b"],["burgundy|bordeaux|wine|maroon|oxblood","Bordeaux","h"],["\\bred\\b|scarlet|crimson|cherry","Rosso","o"],["lilac|lavender","Lilla","l"],["purple|violet|plum|grape","Viola","v"],["navy","Blu notte","u"],["turquoise|aqua|teal","Turchese","z"],["sky|light blue|baby blue","Celeste","z"],["blue|denim|cobalt","Blu","u"],["mint|sage","Menta","m"],["green|emerald|olive|moss","Verde","e"],["yellow|mustard","Giallo","y"],["coral|peach|orange|apricot|rust","Corallo","p"],["\\bgold","Oro","d"],["silver","Argento","g"],["gr[ae]y|charcoal","Grigio","g"],["brown|camel|cognac|chocolate|whisky|mocha|coffee","Marrone","k"],["nude|beige|\\btan\\b|champagne|taupe|khaki|sand|apricot","Nude","s"],["multi|rainbow","Multicolore","r"]].map(x=>[new RegExp(x[0],"i"),x[1],x[2]]);
const DETTAGLI=[["lace(?!.?up)","in pizzo","z"],["satin","in raso"],["\\bsilk","effetto seta"],["velvet","in velluto"],["sequin","con paillettes","l"],["polka","a pois","p"],["strip(e|ed)\\b","a righe","s"],["floral|flower","a fiori","f"],["gingham|plaid|check|tartan","a quadri","q"],["leopard|animal print|cheetah","animalier","a"],["leather","effetto pelle"],["suede","scamosciato"],["rhinestone|crystal|diamond","con strass","l"],["glitter|shimmer|metallic|sparkl","luccicante","l"],["tulle","in tulle"],["chiffon","in chiffon"],["crochet|openwork","traforato","z"],["\\bknit","in maglia"],["denim","in denim"],["fishnet","a rete","r"],["sheer|mesh","velato"],["feather|\\bfur\\b|fuzzy","con pelliccia sintetica"],["embroid","con ricami","f"],["pearl","con perle"],["\\bbow\\b|bowknot","con fiocco"],["ruffle|frill|flounce","con volant"],["pleat","a pieghe"],["strapless|tube","senza spalline"],["backless|open back","con schiena scoperta"],["halter","all'americana"],["off.?(the.?)?shoulder","a spalle scoperte"],["one.?shoulder","monospalla"],["long sleeve","a maniche lunghe"],["puff sleeve","con maniche a sbuffo"],["sleeveless","senza maniche"],["v.?neck","con scollo a V"],["square neck","con scollo quadrato"],["mock neck|turtleneck","a collo alto"],["cut.?out","con cut-out"],["\\bslit","con spacco"],["wrap","a portafoglio"],["smocked|ruched","arricciato"],["ankle strap","con cinturino"],["lace.?up","con lacci"],["block heel","con tacco largo"],["platform","con plateau"],["pointed","a punta"],["strappy","con listini"],["woven|braided","intrecciato"],["ribbed","a costine"],["heart","con cuori"],["tiered","a balze"]].map(x=>[new RegExp(x[0],"i"),x[1],x[2]]);
const FEMMINILE=/lace(?!.?up)|satin|\bbow|ruffle|floral|pink|sequin|heel|mini|corset|tulle|velvet|pearl|rhinestone|feather|strapless|stiletto|bodycon|pleat|ballet|sheer|mesh|slip dress|rose|glitter|heart|cami|crop/gi;
const ESCLUDI=/\bset\b|\bpants?\b|shorts|jumpsuit|romper|legging|jogger|\bjeans?\b|swim|bikini|cover.?up|overall|men's|\bkids?\b|\bgirls?\b|\bbaby\b(?!.?doll)|toddler/i;

function sezione(p){
 const t=p.title||"",tipo=p.product_type||"",via=(p.category&&p.category.full_path)||"",tutto=t+" "+tipo;
 if(/\bkids?\b|\bgirls?\b|toddler|\bmen's\b/i.test(tutto))return null;
 if(/\bsocks?\b|tights|stocking|hosiery|pantyhose|leg ?warmer/i.test(t))return"Calze";
 if(/> Shoes/.test(via)||/sandal|sneaker|\bboots?\b|\bheels\b|\bpumps?\b|loafer|slipper/i.test(tipo))return"Scarpe";
 if(!/sport|active|yoga/i.test(tutto)&&/lingerie|bralette|\bbras?\b|\brobe\b|pajama|night ?(gown|dress)|sleep(wear| ?dress| ?shirt)|chemise|babydoll|teddy|shapewear|pant(y|ies)\b|underwear|lace bodysuit/i.test(tutto+" "+via.split(">").pop()))return"Lingerie";
 if(via&&!/> Clothing(?! Accessories)/.test(via)&&/Apparel/.test(via)||/earring|necklace|bracelet|handbag|\bbags?\b|\bbelts?\b|\bhats?\b|scarf|sunglasses|jewelry|headband/i.test(tipo))return"Accessori";
 if(ESCLUDI.test(t))return null;
 if(/\bskirt\b/i.test(t)&&!/\bdress\b/i.test(t))return"Gonne";
 if(/\bdress\b|\bgown\b/i.test(t)||/Dresses/.test(via))return"Abiti";
 if(/\btops?\b|blouse|shirt|\btee\b|cami|tank|sweater|cardigan|bodysuit|corset|bustier/i.test(t)&&!/hoodie|sweatshirt|sport/i.test(t))return"Top";
 return null}
function coloreDi(p){
 const f=p.featured_image_url,i=(p.images||[]).find(x=>x.url===f)||(p.images||[])[0],m=i&&/ in ([^–-]+)$/.exec(i.alt||"");
 const v=(p.variants||[])[0],testo=(m&&m[1])||(v&&v.options&&v.options.Color)||"";
 let c=null,dove=1e9;
 COLORI.forEach(x=>{const d=testo.search(x[0]);if(d>=0&&d<dove){dove=d;c=x}});
 return c}
function battezza(p,s,usati){
 const t=p.title,r=REGOLE[s].find(x=>x.re.test(t)),c=coloreDi(p),coda=c?" · "+c[1]:"";
 const det=DETTAGLI.filter(d=>d[0].test(t)&&!r.nome.includes(d[1].split(" ").pop()));
 let n="";
 for(let q=Math.min(2,det.length);q<=Math.min(4,det.length);q++){
  n=[r.nome,...det.slice(0,q).map(d=>d[1])].join(" ")+coda;if(!usati.has(n))break}
 if(usati.has(n)){let j=2;while(usati.has(n+" n. "+j))j++;n+=" n. "+j}
 usati.add(n);
 return{n,k:[r.forma,c?c[2]:"r",(det.find(d=>d[2])||[])[2]||"-"],q:r.nome}}
function prepara(prodotti){
 const gruppi={};Object.keys(TIPI).forEach(s=>gruppi[s]=[]);
 prodotti.forEach(p=>{
  const u=p.featured_image_url||((p.images||[])[0]||{}).url;
  if(!u||!p.title)return;
  const s=sezione(p);if(!s)return;
  gruppi[s].push({p,u,v:(p.title.match(FEMMINILE)||[]).length*2+(Number(p.id)%97)/60})});
 const fuori={};
 Object.entries(gruppi).forEach(([s,l])=>{
  const usati=new Set();
  fuori[s]=l.sort((a,b)=>b.v-a.v).slice(0,MASSIMO).map(({p,u})=>({...battezza(p,s,usati),id:"lv"+p.id,t:p.title,w:p.url,u:u+(u.includes("?")?"&":"?")+"width=700"}))});
 return fuori}

// Archivi sul dispositivo
function apri(nome,store){
 const p=new Promise((ok,no)=>{
  const r=indexedDB.open(nome,1);
  r.onupgradeneeded=()=>r.result.createObjectStore(store);
  r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
 p.catch(()=>{});return p}
async function opera(db,store,modo,fai){
 const d=await db;
 return new Promise((ok,no)=>{
  const t=d.transaction(store,modo),r=fai(t.objectStore(store));
  t.oncomplete=()=>ok(r&&r.result);t.onerror=t.onabort=()=>no(t.error)})}
const dbFoto=apri("rosahub-foto","f"),dbCat=apri("rosahub-cat","s");
const ORIGINALI={...LIB};
let cat={},via=new Set(),problema="",inCorso=false,caricato=false,quando=0;
function applica(){
 Object.keys(ORIGINALI).forEach(s=>{
  const l=cat[s]=(cat[s]||[]).filter(x=>!via.has(x.id));
  // Se una sezione ha pochi prodotti, la completo con i capi illustrati
  LIB[s]=l.length>=12?l:[...l,...ORIGINALI[s]]})}
const salvaCat=()=>opera(dbCat,"s","readwrite",s=>s.put({v:VERSIONE,t:quando,cat,via:[...via]},CHIAVE)).catch(()=>{});
const totale=()=>Object.values(cat).reduce((n,l)=>n+l.length,0);
async function scarica(){
 if(inCorso)return;
 inCorso=true;problema="";stato();
 try{
  let r;
  try{r=await fetch(URL_CAT)}catch(e){throw new Error("Catalogo non raggiungibile: controlla la connessione.")}
  if(!r.ok)throw new Error("Il catalogo ha risposto con il codice "+r.status+".");
  const nuovo=prepara(await r.json());
  if(Object.values(nuovo).reduce((n,l)=>n+l.length,0)<50)throw new Error("Il catalogo è cambiato e non riesco a leggerlo.");
  cat=nuovo;quando=Date.now();applica();
  await opera(dbCat,"s","readwrite",s=>s.clear()).catch(()=>{});
  await salvaCat()
 }catch(e){problema=e.message||"Errore nel caricamento."}
 inCorso=false;aggiornaPagina()}
function aggiornaPagina(){
 stato();
 if(document.getElementById("avviso-foto")||(tab==="home"&&document.querySelector(".copertina")))mostra(true)}
function avvisa(t){const a=document.getElementById("avviso-foto");if(a)a.textContent=t}
function stato(){
 avvisa(problema||(inCorso?"Scarico il catalogo, solo la prima volta…":caricato?totale()+" capi con foto":"Apro l'Armadio…"));
 const b=document.getElementById("riprova-foto");if(b)b.hidden=!problema}

// Foto salvate sul telefono
const CASSA="rosahub-img",archivio=new Set(),fila=[];let attivi=0;
const indirizzo=id=>new URL("foto-cat/"+encodeURIComponent(id),location.href).href;
const pronta=id=>archivio.has(id)&&!!(navigator.serviceWorker&&navigator.serviceWorker.controller);
async function salvaImg(y){
 if(archivio.has(y.id)||!y.u)return;
 let r;
 try{r=await fetch(y.u)}catch(e){r=await fetch(y.u,{mode:"no-cors"})}
 if(!r.ok&&r.type!=="opaque")return;
 await(await caches.open(CASSA)).put(indirizzo(y.id),r);archivio.add(y.id)}
function pompa(){while(attivi<3&&fila.length){attivi++;salvaImg(fila.shift()).catch(()=>{}).then(()=>{attivi--;pompa()})}}
function archivia(y){if(window.caches&&!archivio.has(y.id)){fila.push(y);pompa()}}

const voce=(n,c)=>(cat[c]||[]).find(x=>x.n===n);
function vicino(n,c){
 const parole=n.toLowerCase().split(/[^a-zà-ÿ]+/).filter(p=>p.length>3).map(p=>p.slice(0,-1));
 let m=null,max=1;
 (cat[c]||[]).forEach(x=>{const t=x.n.toLowerCase(),v=parole.filter(p=>t.includes(p)).length;if(v>max){max=v;m=x}});
 return m}
function trova(n,c){
 const y=voce(n,c);if(y)return y;
 const x=mio(n,c);if(!x)return null;
 if(x.f&&(pronta(x.f.id)||x.f.u))return x.f;
 return vicino(n,c)}
// Un capo scelto conserva la sua foto anche se il catalogo cambia
const metti0=metti;
metti=function(n,c,w){
 metti0(n,c,w);
 const x=mio(n,c),y=voce(n,c);
 if(x&&y&&!x.f){x.f={id:y.id,u:y.u,t:y.t};salva()}};
const figura0=figura;
figura=function(n,c){const v=(ORIGINALI[c]||[]).find(x=>x.n===n);return v?v.k:figura0(n,c)};

// Foto personali
const mie=new Map(),nomeFoto=(n,c)=>c+"|"+n;
async function scrivi(k,v){
 await opera(dbFoto,"f","readwrite",s=>v?s.put(v,k):s.delete(k));
 if(v)mie.set(k,v);else mie.delete(k)}
function riduci(file){
 return new Promise((ok,no)=>{
  const u=URL.createObjectURL(file),i=new Image();
  i.onload=()=>{
   const s=Math.min(1,900/Math.max(i.width,i.height)),c=document.createElement("canvas");
   c.width=Math.round(i.width*s);c.height=Math.round(i.height*s);
   c.getContext("2d").drawImage(i,0,0,c.width,c.height);
   URL.revokeObjectURL(u);ok(c.toDataURL("image/jpeg",.84))};
  i.onerror=()=>{URL.revokeObjectURL(u);no(new Error("Immagine non leggibile"))};
  i.src=u})}

function mettiImmagine(box,src,n,errore){
 const i=new Image();i.alt=n;i.onerror=errore||null;
 i.onload=()=>{box.replaceChildren(i);box.classList.add("vera","mia")};i.src=src}
function mostraFoto(box,n,c){
 const h=trova(n,c);if(!h)return null;
 if(pronta(h.id))mettiImmagine(box,indirizzo(h.id),n,()=>{archivio.delete(h.id);if(h.u)mettiImmagine(box,h.u,n)});
 else if(h.u){mettiImmagine(box,h.u,n);archivia(h)}
 return h}
const attesa=new WeakMap();
const occhio=new IntersectionObserver(v=>v.forEach(e=>{
 if(!e.isIntersecting)return;
 occhio.unobserve(e.target);
 const x=attesa.get(e.target);if(x)mostraFoto(e.target,x.n,x.c)}),{rootMargin:"500px"});
const vetrina0=vetrina;
vetrina=function(padre,lista){
 vetrina0(padre,lista);
 const g=[...padre.querySelectorAll(".vetrina")].pop();
 [...g.children].forEach((a,i)=>{
  const b=a.querySelector(".foto"),x=lista[i],m=mie.get(nomeFoto(x.n,x.c));
  if(m)mettiImmagine(b,m,x.n);else{attesa.set(b,x);occhio.observe(b)}})};

const scheda0=scheda;
scheda=function(n,c){
 scheda0(n,c);
 const k=nomeFoto(n,c),box=app.querySelector(".grande"),info=el("div"),y=voce(n,c);box.after(info);
 if(mie.has(k))mettiImmagine(box,mie.get(k),n);
 else{
  const h=mostraFoto(box,n,c);
  if(h&&h.t){el("p","«"+h.t+"»","originale",info);el("p","Nome originale · Catalogo Livostyle","fonte",info)}}
 if(y){
  const simili=cat[c].filter(z=>z.q===y.q&&z!==y),da=Math.max(0,simili.findIndex(z=>z.k[1]===y.k[1]));
  const l=[...simili.slice(da),...simili.slice(0,da)].slice(0,6).map(z=>({n:z.n,c}));
  if(l.length){el("h2","Potrebbero piacerti");vetrina(app,l)}}
 const p=card("La tua foto","Se lo possiedi, puoi usare una foto tua. Resta solo sul telefono.");
 const f=el("input","","",p);f.type="file";f.accept="image/*";f.setAttribute("aria-label","Scegli una tua foto");
 f.onchange=async()=>{
  if(!f.files[0])return;
  try{await scrivi(k,await riduci(f.files[0]));scheda(n,c)}catch(e){alert("Non riesco a usare questa foto.")}};
 if(mie.has(k))el("button","Rimuovi la mia foto","link",p,async()=>{
  try{await scrivi(k,null);scheda(n,c)}catch(e){alert("Rimozione non riuscita")}});
 if(y)el("button","Non c'entra: togli dalla collezione","link",app,()=>{via.add(y.id);applica();salvaCat();mostra()})};

const armadio0=pagine.armadio;
pagine.armadio=function(){
 armadio0();
 const a=el("p","","fonte");a.id="avviso-foto";a.setAttribute("role","status");app.insertBefore(a,app.children[1]);
 const r=el("button","Riprova","vuoto",app,scarica);r.id="riprova-foto";r.hidden=true;a.after(r);
 el("p","Foto: catalogo aperto Livostyle, licenza MIT","fonte");
 el("button","Aggiorna il catalogo","link",app,scarica);
 stato()};

async function avvio(){
 if(navigator.serviceWorker)navigator.serviceWorker.register("sw.js").catch(()=>{});
 if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
 try{
  if(dati.ok){
   const chiavi=await opera(dbFoto,"f","readonly",s=>s.getAllKeys()),valori=await opera(dbFoto,"f","readonly",s=>s.getAll());
   chiavi.forEach((k,i)=>mie.set(k,valori[i]))
  }else await opera(dbFoto,"f","readwrite",s=>s.clear())}catch(e){}
 try{(await(await caches.open(CASSA)).keys()).forEach(r=>archivio.add(decodeURIComponent(r.url.split("/").pop())))}catch(e){}
 let x=null;
 try{x=await opera(dbCat,"s","readonly",s=>s.get(CHIAVE))}catch(e){}
 if(x){via=new Set(x.via||[]);if(x.v===VERSIONE){cat=x.cat;quando=x.t;applica()}}
 caricato=true;
 if(totale())aggiornaPagina();else scarica()}
avvio();
 // Tutti i capi da donna del catalogo, con nuove sezioni e senza limite
const NUOVE={
Pantaloni:`legging|Leggings|collant
jogger|Jogger|collant
jeans?|Jeans|collant
shorts?|Shorts|mini
palazzo|Pantaloni palazzo|collant
wide leg|Pantaloni ampi|collant
.|Pantaloni|collant`,
Completi:`jumpsuit|Tuta intera|manica
catsuit|Tuta aderente|body
romper|Tutina|skater
overall|Salopette|skater
skirt|Completo con gonna|skater
shorts?|Completo con shorts|skater
pants?|Completo con pantaloni|manica
.|Completo|manica`,
Giacche:`blazer|Blazer|camicia
trench|Trench|vestaglia
coat|Cappotto|vestaglia
puffer|Piumino|maglia
denim|Giacca di jeans|camicia
kimono|Kimono|vestaglia
vest\\b|Gilet|corset
poncho|Poncho|maglia
.|Giacca|camicia`,
Costumi:`bikini|Bikini|completo
two.?piece|Bikini|completo
cover.?up|Copricostume|baby
one.?piece|Costume intero|body
.|Costume|body`,
Sport:`\\bbras?\\b|Top sportivo|cami
legging|Leggings sportivi|collant
shorts?|Shorts sportivi|mini
\\bset\\b|Completo sportivo|completo
.|Capo sportivo|tee`,
"Altri capi":`.|Capo|skater`};
Object.entries(NUOVE).forEach(([s,t])=>{
 TIPI[s]=t;
 REGOLE[s]=t.split("\n").map(r=>{const p=r.split("|"),forma=p.pop(),nome=p.pop();return{re:new RegExp(p.join("|"),"i"),nome,forma}})});
REGOLE.Top.unshift({re:/hoodie/i,nome:"Felpa con cappuccio",forma:"maglia"},{re:/sweatshirt/i,nome:"Felpa",forma:"maglia"});

// Queste versioni sostituiscono quelle scritte più in alto
function sezione(p){
 const t=p.title||"",tipo=p.product_type||"",strada=(p.category&&p.category.full_path)||"",ultima=strada.split(">").pop(),tutto=t+" "+tipo+" "+ultima;
 if(/\bkids?\b|\bgirls?\b|toddler|\bmen's\b|\bboys?\b/i.test(tutto))return null;
 if(/\bsocks?\b|\btights\b|stocking|hosiery|pantyhose|leg ?warmer/i.test(t))return"Calze";
 if(/> Shoes/.test(strada)||/sandal|sneaker|\bboots?\b|\bheels\b|\bpumps?\b|loafer|slipper/i.test(tipo))return"Scarpe";
 if(/swim|bikini|cover.?up/i.test(tutto))return"Costumi";
 if(/sports? bra|activewear|\byoga\b|workout|athletic|\bgym\b/i.test(tutto))return"Sport";
 if(/lingerie|bralette|\bbras?\b|\brobe\b|pajama|night ?(gown|dress)|sleep(wear| ?dress| ?shirt)|chemise|babydoll|teddy|shapewear|pant(y|ies)\b|underwear|lace bodysuit/i.test(tutto))return"Lingerie";
 if(/earring|necklace|bracelet|handbag|\bbags?\b|\bbelts?\b|\bhats?\b|scar(f|ves)|sunglasses|jewelry|headband/i.test(tipo+" "+ultima)||(/Apparel/.test(strada)&&!/> Clothing(?! Accessories)/.test(strada)))return"Accessori";
 if(/\bset\b|two.?piece|jumpsuit|romper|overalls?\b|catsuit/i.test(t+" "+ultima))return"Completi";
 if(/jacket|\bcoat|blazer|shacket|trench|puffer|kimono|poncho|\bvest\b/i.test(t)&&!/sweater vest|\bdress\b/i.test(t))return"Giacche";
 if(/\bdress\b|\bgown\b/i.test(t))return"Abiti";
 if(/\bskirt\b|\bskorts?\b/i.test(t))return"Gonne";
 if(/\bpants?\b|trousers?|\bjeans?\b|leggings?|joggers?|\bshorts?\b(?! sleeve)|palazzo|capris?/i.test(t))return"Pantaloni";
 if(/Dresses/.test(strada))return"Abiti";
 if(/\btops?\b|blouse|shirt|\btee\b|cami|tank|sweater|cardigan|pullover|hoodie|bodysuit|corset|bustier|\btunic/i.test(t)||/Tops|Shirts/.test(strada))return"Top";
 return"Altri capi"}
function prepara(prodotti){
 const gruppi={};Object.keys(TIPI).forEach(s=>gruppi[s]=[]);
 prodotti.forEach(p=>{
  const u=p.featured_image_url||((p.images||[])[0]||{}).url;
  if(!u||!p.title)return;
  const s=sezione(p);if(!s)return;
  gruppi[s].push({p,u,v:(p.title.match(FEMMINILE)||[]).length*2+(Number(p.id)%97)/60})});
 const fuori={};
 Object.entries(gruppi).forEach(([s,l])=>{
  const usati=new Set();
  fuori[s]=l.sort((a,b)=>b.v-a.v).map(({p,u})=>({...battezza(p,s,usati),id:"lv"+p.id,t:p.title,w:p.url,u:u+(u.includes("?")?"&":"?")+"width=700"}))});
 return fuori}
function applica(){
 [...new Set([...Object.keys(ORIGINALI),...Object.keys(TIPI)])].forEach(s=>{
  const l=cat[s]=(cat[s]||[]).filter(x=>!via.has(x.id)),disegni=ORIGINALI[s]||[];
  if(l.length>=12||(l.length&&!disegni.length))LIB[s]=l;
  else if(disegni.length)LIB[s]=[...l,...disegni];
  else{delete LIB[s];if(reparto===s)reparto="Abiti"}})}

// Le sezioni grandi si caricano a gruppi di 60 mentre scorri
const vetrina1=vetrina;
vetrina=function(padre,lista){
 if(lista.length<=60)return vetrina1(padre,lista);
 const box=el("div","","",padre);let i=0;
 const ancora=()=>{
  vetrina1(box,lista.slice(i,i+60));i+=60;
  if(i>=lista.length)return;
  const fine=el("div","","",box);fine.style.height="1px";
  const o=new IntersectionObserver(v=>{if(v.some(e=>e.isIntersecting)){o.disconnect();fine.remove();ancora()}},{rootMargin:"900px"});
  o.observe(fine)};
 ancora()};

// Chi aveva già scaricato il catalogo ridotto lo riceve completo una volta
const amplia=setInterval(()=>{
 if(!caricato||inCorso)return;
 clearInterval(amplia);
 try{
  if(localStorage.getItem("rosahub-cat-ampio")==="1")return;
  localStorage.setItem("rosahub-cat-ampio","1")}catch(e){return}
 if(!NUOVE||!Object.keys(NUOVE).some(s=>(cat[s]||[]).length))scarica()},300);
 // Solo stile sexy, bimbo e sissy, da più negozi
const ORDINE=["Lingerie","Abiti","Scarpe","Calze","Parrucche","Top","Gonne","Completi","Accessori","Beauty","Pantaloni","Giacche","Costumi"];
// d: dominio, s: sezione prevista, p: pagine da 250 prodotti, sicuro: negozio già in stile
const NEGOZI=[
{n:"Wigs.com",d:"www.wigs.com",s:"Parrucche",p:3},
{n:"Playful Promises",d:"playfulpromises.com",s:"Lingerie",p:4,sicuro:1},
{n:"Honey Birdette",d:"www.honeybirdette.com",s:"Lingerie",p:3,sicuro:1},
{n:"Dolls Kill",d:"www.dollskill.com",s:"",p:5,sicuro:1},
{n:"Simmi",d:"simmi.com",s:"Scarpe",p:3,sicuro:1},
{n:"Public Desire",d:"www.publicdesire.com",s:"Scarpe",p:3,sicuro:1},
{n:"ColourPop",d:"colourpop.com",s:"Beauty",p:2}];
let mieiNegozi=[],esiti={};
try{mieiNegozi=JSON.parse(localStorage.getItem("rosahub-negozi")||"[]");esiti=JSON.parse(localStorage.getItem("rosahub-esiti")||"{}")}catch(e){}

const regola=t=>t.split("\n").map(r=>{const p=r.split("|"),forma=p.pop(),nome=p.pop();return{re:new RegExp(p.join("|"),"i"),nome,forma}});
REGOLE.Parrucche=regola(`ponytail|Coda posticcia|parrucca
bang|fringe|Frangia posticcia|parrucca
topper|hairpiece|extension|clip.?in|Extension|parrucca
pixie|Parrucca corta|parrucca
\\bbob\\b|Parrucca a caschetto|parrucca
long|Parrucca lunga|parrucca
curl|wav|Parrucca mossa|parrucca
short|Parrucca corta|parrucca
lace front|Parrucca lace front|parrucca
.|Parrucca|parrucca`);
REGOLE.Scarpe=regola(`over.the.knee|thigh.?high|Cuissardes|stivale
ankle boot|bootie|Stivaletti|stivale
boot|Stivali|stivale
mary.?jane|Mary Jane|jane
stiletto|spike|Scarpe a spillo|deco
pump|court|Décolleté|deco
platform|Scarpe con plateau|plateau
.|Scarpe col tacco|deco`);
REGOLE.Lingerie=regola(`babydoll|Babydoll|baby
garter|suspender|Reggicalze|giarretta
corset|basque|bustier|Corsetto|corset
bralette|Bralette|regg
\\bbras?\\b|Reggiseno|regg
thong|g-?string|Perizoma|culotte
pant(y|ies)|brief|knicker|Slip|culotte
bodysuit|teddy|\\bbody\\b|playsuit|Body|body
robe|kimono|Vestaglia|vestaglia
chemise|slip|Sottoveste|slip
harness|Harness|completo
\\bset\\b|Completo intimo|completo
.|Lingerie|completo`);
REGOLE.Beauty=regola(`gloss|Lip gloss|tubo
liner|Matita|tubo
lip|Rossetto|rossetto
shadow|palette|Ombretto|palette
blush|Blush|palette
highlight|Illuminante|vasetto
mascara|Mascara|tubo
lash|Ciglia finte|tubo
nail|Smalto|smalto
glitter|Glitter|vasetto
.|Trucco|palette`);
const CALDO=/mini\b|micro|bodycon|lace(?!.?up)|satin|sheer|mesh|corset|bustier|cut.?out|backless|strapless|halter|plung|deep v|off.?(the.?)?shoulder|\bcrop|\bcami\b|\bslit\b|ruched|sequin|rhinestone|leather|latex|vinyl|\bpvc\b|leopard|pink|\bbow\b|ruffle|feather|\bfur\b|velvet|tulle|\bslip\b|bodysuit|catsuit|fishnet|stiletto|heart|glitter|metallic|\btube\b|strappy|bunny|\bmaid\b|sexy|barbie|bimbo/gi;
const FORTE=/\bslit\b|bodycon|backless|cut.?out|lace(?!.?up)|satin|sheer|mesh|sequin|strapless|halter|corset|plung|\bslip\b|velvet|leather|latex/i;
const NOIOSO=/oversized|relaxed|loose|slouchy|baggy|modest|linen|fleece|thermal|sweatpant|jogger|hoodie|sweatshirt|pajama|pyjama|lounge|tunic|button.?(up|down)|utility|cargo|poncho|puffer|parka|casual|basic|everyday|maternity|nursing|t-?shirt|\btee\b|crew ?neck|half.?zip|henley|turtleneck|overall/i;
const MAI=/\bkids?\b|\bgirls?'? (dress|size)|toddler|\bbaby\b(?!.?(doll|pink|blue))|\bmen's\b|\bmens\b|\bboys?\b|gift ?card|sticker|\bmug\b|poster|\bpet\b|candle|\bbook\b|shipping|insurance|sample|swatch|unisex/i;

function sezione(p){
 const t=p.title||"",tipo=p.product_type||"",strada=(p.category&&p.category.full_path)||"",tt=t+" "+tipo+" "+strada.split(">").pop();
 if(MAI.test(tt))return null;
 if(p.fissa==="Beauty")return/lip|gloss|shadow|palette|blush|highlight|mascara|liner|lash|nail|glitter/i.test(tt)&&!/remover|cleanser|serum|\bbag\b|balm wash/i.test(tt)?"Beauty":null;
 if(p.fissa==="Parrucche"||/\bwigs?\b|hairpiece|clip.?in/i.test(tt))
  return/shampoo|conditioner|\bspray\b|wig (cap|liner|stand|brush|comb|grip|care|band)|\btape\b|adhesive|\bkit\b|detangl|holder|mannequin|color ring|headwrap|turban|\bhat\b|scarf/i.test(t)?null:"Parrucche";
 if(/\btights\b|stocking|hosiery|pantyhose|hold.?ups?|leg ?warmer|\bsocks?\b/i.test(tt)||/thigh.?highs?\b/i.test(t)&&!/boot|slit|dress|skirt/i.test(t))return"Calze";
 if(/> Shoes/.test(strada)||/\bheels?\b|\bboots?\b|bootie|\bpumps?\b|sandal|sneaker|loafer|slipper|\bflats\b|\bshoes?\b|platforms\b|footwear/i.test(tipo))return"Scarpe";
 if(/swim|bikini|cover.?up/i.test(tt))return"Costumi";
 if(/sports? bra|activewear|\byoga\b|workout|athletic|\bgym\b/i.test(tt))return null;
 if(/lingerie|bralette|\bbras?\b|\brobe\b|night ?(gown|dress)|chemise|babydoll|teddy|garter|suspender|thong|g-?string|knicker|basque|pant(y|ies)\b|underwear|\bbriefs?\b|lace bodysuit|harness|pajama|sleepwear|shapewear/i.test(tt))return"Lingerie";
 if(/earring|necklace|bracelet|handbag|\bbags?\b|\bbelts?\b|\bhats?\b|sunglasses|jewelry|headband|choker|gloves?\b|purse|hair clip|accessor/i.test(tipo+" "+strada.split(">").pop()))return"Accessori";
 if(/\bset\b|two.?piece|jumpsuit|romper|playsuit|catsuit/i.test(tt))return"Completi";
 if(/jacket|\bcoat|blazer|shacket|trench|kimono|\bvest\b/i.test(t)&&!/\bdress\b/i.test(t))return"Giacche";
 if(/\bdress\b|\bgown\b/i.test(t))return"Abiti";
 if(/\bskirt\b|\bskorts?\b/i.test(t))return"Gonne";
 if(/\bpants?\b|trousers?|\bjeans?\b|leggings?|\bshorts\b/i.test(t))return"Pantaloni";
 if(/dress/i.test(tipo)||/Dresses/.test(strada))return"Abiti";
 if(/skirt/i.test(tipo))return"Gonne";
 if(/\btops?\b|blouse|shirt|\btee\b|cami|tank|sweater|bodysuit|corset|bustier/i.test(tt))return"Top";
 return p.fissa||null}
function inStile(p,s){
 const t=p.title||"",caldi=(t.match(CALDO)||[]).length,sera=/date night|party|club|sexy|cocktail|night out/i.test((p.tags||[]).join(" "));
 if(s==="Parrucche"||s==="Beauty")return true;
 if(s==="Scarpe")return!/wedge|\bflats?\b|ballet|ballerina|\bslides?\b|slipper|sneaker|trainer|loafer|espadrille|clog|flip|moccasin|\brain\b|snow|winter|hik|fuzzy|fluffy/i.test(t)
  &&(!/sandal|\bmules?\b/i.test(t)||/stiletto|spike|high heel/i.test(t))&&(/heel|pump|stiletto|boot|platform|mary.?jane|court|oxford/i.test(t+" "+(p.product_type||"")));
 if(s==="Lingerie")return!/pajama|pyjama|lounge|sleep|night ?shirt|cotton|long sleeve|jogger|\bpants\b|\bshorts?\b|sports?|nursing|shaper|shapewear|shaping|comfort|wireless|t-?shirt/i.test(t+" "+(p.product_type||""));
 if(s==="Calze")return!/ankle|crew|athletic|compression|sport|wool|cozy|fuzzy|slipper|no.?show/i.test(t);
 if(s==="Costumi")return!/cover|tankini|rash|swim ?dress|skirted|board|long sleeve|boy ?short/i.test(t);
 if(s==="Accessori")return/choker|necklace|earring|glove|garter|clutch|\bmini\b|heart|pearl|rhinestone|crystal|\bbow\b|headband|\bfur\b|pink|cat.?eye|corset|chain|anklet|collar|lace|feather|leather|sequin|glitter/i.test(t)&&!/tote|backpack|beanie|\bcap\b|wallet|phone|travel|laptop|tapestry/i.test(t);
 if(NOIOSO.test(t))return false;
 if(s==="Pantaloni"||s==="Giacche")return/leather|latex|vinyl|lace(?!.?up)|mesh|sheer|satin|sequin|rhinestone|mini|micro|metallic|leopard|pink|cut.?out|feather|\bfur\b|corset|\bcrop|\bhot\b/i.test(t);
 if(/maxi|midi/i.test(t)&&!FORTE.test(t))return false;
 return!!p.sicuro||caldi>1||(caldi===1&&(sera||FORTE.test(t)||/mini\b|micro|\bcrop|\bcami\b|pink/i.test(t)))}
function coloreDi(p){
 const f=p.featured_image_url,i=(p.images||[]).find(x=>x.url===f)||(p.images||[])[0],m=i&&/ in ([^–-]+)$/.exec(i.alt||""),v=(p.variants||[])[0];
 const cerca2=testo=>{let c=null,dove=1e9;COLORI.forEach(x=>{const d=String(testo).search(x[0]);if(d>=0&&d<dove){dove=d;c=x}});return c};
 return(m&&cerca2(m[1]))||cerca2(p.title)||(v&&v.options&&cerca2(v.options.Color||""))||(/wig|hair/i.test(p.title)&&/blonde?|platinum/i.test((v&&v.options&&v.options.Color)||"")?[0,"Biondo","y"]:null)}
function battezza(p,s,usati){
 const t=p.title,r=REGOLE[s].find(x=>x.re.test(t)),c=coloreDi(p),coda=c?" · "+c[1]:"";
 const det=DETTAGLI.filter(d=>d[0].test(t)&&!r.nome.includes(d[1].split(" ").pop()));
 // Le parrucche hanno un nome proprio, più utile di un numero
 const proprio=s==="Parrucche"&&t.includes("|")?" «"+t.split("|")[0].trim()+"»":"",utili=s==="Parrucche"||s==="Beauty"?[]:det;
 let n=r.nome+proprio+coda;
 for(let q=Math.min(2,utili.length);!proprio&&q<=Math.min(4,utili.length);q++){
  n=[r.nome,...utili.slice(0,q).map(d=>d[1])].join(" ")+coda;if(!usati.has(n))break}
 if(usati.has(n)){let j=2;while(usati.has(n+" n. "+j))j++;n+=" n. "+j}
 usati.add(n);
 return{n,k:[r.forma,c?c[2]:"r",(det.find(d=>d[2])||[])[2]||"-"],q:r.nome}}

async function leggiNegozio(z){
 const fuori=[];
 for(let n=1;n<=(z.p||3);n++){
  let l;
  try{
   const r=await fetch("https://"+z.d+"/products.json?limit=250&page="+n);
   if(!r.ok)throw 0;
   l=(await r.json()).products||[]
  }catch(e){if(n===1)throw new Error("non disponibile");break}
  l.forEach(p=>{
   const i=(p.options||[]).findIndex(o=>/colou?r/i.test(o.name||o)),v=(p.variants||[])[0]||{};
   const foto=(p.images||[]).map(x=>({url:x.src,alt:""}));if(!foto.length)return;
   fuori.push({id:z.d+p.id,title:p.title,product_type:p.product_type,tags:[].concat(p.tags||[]),url:"https://"+z.d+"/products/"+p.handle,images:foto,featured_image_url:foto[0].url,variants:[{options:{Color:i<0?"":v["option"+(i+1)]||""}}],fissa:z.s,sicuro:z.sicuro})});
  if(l.length<250)break}
 return fuori}
function smista(prodotti,nuovo,usati,prefisso){
 let n=0;
 prodotti.forEach(p=>{
  const u=p.featured_image_url||((p.images||[])[0]||{}).url;if(!u||!p.title)return;
  const s=sezione(p);if(!s||!REGOLE[s]||!ORDINE.includes(s)||!inStile(p,s))return;
  const id=(prefisso+p.id).replace(/[^\w.-]/g,"");
  if(nuovo[s].some(x=>x.id===id))return;
  const voto=(p.title.match(CALDO)||[]).length+(p.sicuro?1.5:0)+([...id].reduce((a,x)=>(a*31+x.charCodeAt(0))>>>0,7)%97)/40;
  nuovo[s].push({...battezza(p,s,usati[s]),id,t:p.title,w:p.url,u:u+(u.includes("?")?"&":"?")+"width=700",v:voto});n++});
 return n}
function applica(){
 ORDINE.forEach(s=>{
  const l=cat[s]=(cat[s]||[]).filter(x=>!via.has(x.id)).sort((a,b)=>(b.v||0)-(a.v||0)),disegni=ORIGINALI[s]||[];
  delete LIB[s];
  if(l.length>=12||(l.length&&!disegni.length))LIB[s]=l;
  else if(disegni.length)LIB[s]=[...l,...disegni]});
 Object.keys(LIB).forEach(s=>{if(!ORDINE.includes(s))delete LIB[s]});
 Object.keys(cat).forEach(s=>{if(!ORDINE.includes(s))delete cat[s]});
 if(!LIB[reparto])reparto="Lingerie"}
let faccio="";
async function scarica(){
 if(inCorso)return;
 inCorso=true;problema="";
 const nuovo={},usati={},conto={};ORDINE.forEach(s=>{nuovo[s]=[];usati[s]=new Set()});
 const mostraOra=()=>{cat={};ORDINE.forEach(s=>cat[s]=[...nuovo[s]]);applica()};
 const lista=[{n:"Livostyle",livo:1},...NEGOZI,...mieiNegozi.map(x=>({n:x.d,d:x.d,s:x.s,p:3,sicuro:1}))];
 let primo=true;
 for(const z of lista){
  faccio=z.n;stato();
  try{
   let prodotti;
   if(z.livo){const r=await fetch(URL_CAT);if(!r.ok)throw 0;prodotti=await r.json()}else prodotti=await leggiNegozio(z);
   conto[z.n]=smista(prodotti,nuovo,usati,z.livo?"lv":"");
   if(conto[z.n]&&primo){primo=false;mostraOra();aggiornaPagina()}
  }catch(e){conto[z.n]=-1}}
 inCorso=false;faccio="";
 if(ORDINE.reduce((n,s)=>n+nuovo[s].length,0)<30)problema="I negozi non rispondono: controlla la connessione.";
 else{mostraOra();quando=Date.now();esiti=conto;try{localStorage.setItem("rosahub-esiti",JSON.stringify(esiti))}catch(e){}await salvaCat()}
 aggiornaPagina()}
function stato(){
 avvisa(problema||(inCorso?"Preparo la collezione: "+faccio+"…":caricato?totale()+" capi con foto":"Apro l'Armadio…"));
 const b=document.getElementById("riprova-foto");if(b)b.hidden=!problema}

const armadio1=pagine.armadio;
pagine.armadio=function(){
 armadio1();
 const c=card("Negozi","Da dove arrivano i capi:");
 Object.entries(esiti).forEach(([n,q])=>el("div",n+": "+(q<0?"non disponibile":q+" capi"),"",c));
 mieiNegozi.forEach(z=>el("button","Togli "+z.d,"link",c,()=>{mieiNegozi=mieiNegozi.filter(x=>x!==z);salvaNegozi()}));
 el("p","Puoi aggiungere un negozio che usa Shopify:","",c);
 const i=el("input","","",c);i.placeholder="Es. nomenegozio.com";i.autocapitalize="off";i.autocomplete="off";i.spellcheck=false;i.setAttribute("aria-label","Dominio del negozio");
 const s=el("select","","",c);s.setAttribute("aria-label","Sezione prevista");
 ["Riconosci da solo",...ORDINE].forEach(x=>el("option",x,"",s));
 el("button","Aggiungi negozio","vuoto",c,()=>{
  const d=i.value.trim().toLowerCase().replace(/^https?:\/\//,"").split("/")[0];
  if(!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(d))return alert("Scrivi solo il dominio, ad esempio nomenegozio.com");
  if(inCorso)return alert("Aspetta che la collezione sia pronta.");
  mieiNegozi=mieiNegozi.filter(x=>x.d!==d);mieiNegozi.push({d,s:s.selectedIndex?s.value:""});salvaNegozi()})};
function salvaNegozi(){
 try{localStorage.setItem("rosahub-negozi",JSON.stringify(mieiNegozi))}catch(e){}
 scrollTo(0,0);scarica()}

// La collezione si rifà una volta con il nuovo stile
const rifinisci=setInterval(()=>{
 if(!caricato||inCorso)return;
 clearInterval(rifinisci);
 try{
  if(localStorage.getItem("rosahub-cat-sexy")==="1")return;
  localStorage.setItem("rosahub-cat-sexy","1")}catch(e){return}
 scarica()},400);
 // Toys
ORDINE.push("Toys");
NEGOZI.push(
{n:"Chastity Cage Co",d:"chastitycage.co",s:"Toys",p:2,sicuro:1},
{n:"Chastity Cages",d:"chastitycages.co",s:"Toys",p:2,sicuro:1},
{n:"GXLOCK",d:"gxlockstore.myshopify.com",s:"Toys",p:2,sicuro:1},
{n:"Chastity Box",d:"chastitybox.com",s:"Toys",p:2,sicuro:1},
{n:"AdultVibeToys",d:"adultvibetoys.com",s:"Toys",p:8,sicuro:1},
{n:"Stag Shop",d:"stagshop.com",s:"Toys",p:6,sicuro:1},
{n:"HoneySX",d:"www.honeysx.com",s:"Toys",p:2,sicuro:1},
{n:"DirtyToyz",d:"dirtytoyz.com",s:"Toys",p:2,sicuro:1},
{n:"OTOUCH",d:"www.otouchfun.com",s:"Toys",p:1,sicuro:1});
const GENERI=[
["Chastity cage",/chastity|cock.?cage|cock.?lock/i],
["Masturbatore",/masturbat|stroker|fleshlight/i],
["Butt plug",/butt.?plug|anal.?plug|\bplugs?\b|anal beads|prostate/i],
["Dildo",/dildo|\bdong\b|strap.?on/i],
["Vibratore",/vibrat|\bwand\b|massager|\bbullet\b|rabbit|clit|suction toy|love egg/i]];
REGOLE.Toys=GENERI.map(([nome,re])=>({nome,re,forma:"fiocco"}));
REGOLE.Toys.push({nome:"Toy",re:/./,forma:"fiocco"});
const TOY_NO=/\bdolls?\b|torso|teen|school|anime|hentai|young|virgin|loli|petite|\blube|lubricant|cleaner|batter(y|ies)|charger|\bbook\b|dvd|gift ?card|popper|condom|replacement|spare|\bpills?\b|cream|spray|horse|\bdogs?\b|canine|equine|wolf|animal|\bpup|\bkids?\b|\bbaby\b|storage|poster|t-?shirt|sticker/i;
const TOY_DETTAGLI=[["micro|mini|small|tiny|nub","mini"],["inverted|negative","inverso"],["\\bflat\\b","piatto"],["belt","con cintura"],["steel|metal","in metallo"],["glass","in vetro"],["resin|3d","in resina"],["wood","in legno"],["realistic|lifelike","realistico"],["double|dual","doppio"],["huge|\\bxl\\b|xxl|large|giant","grande"],["suction cup","con ventosa"],["fantasy|monster|dragon|tentacle|alien","fantasy"],["strap.?on|harness","strap-on"],["\\btail\\b","con coda"],["jewel|\\bgem\\b|crystal|rhinestone","gioiello"],["beads","a sfere"],["inflatable","gonfiabile"],["prostate","per prostata"],["wand","wand"],["rabbit","rabbit"],["bullet","bullet"],["\\begg\\b","a ovetto"],["suck|suction(?! cup)|air pulse","a suzione"],["thrust","a spinta"],["remote","con telecomando"],["\\bapp\\b","con app"],["heat","riscaldante"],["automatic|hands.?free","automatico"],["clear|transparent","trasparente"],["\\bset\\b|\\bkit\\b","in set"]].map(x=>[new RegExp(x[0],"i"),x[1]]);

const sezione1=sezione;
sezione=function(p){
 if(p.fissa!=="Toys")return sezione1(p);
 const t=(p.title||"")+" "+(p.product_type||"");
 return!TOY_NO.test(t)&&GENERI.some(g=>g[1].test(t))?"Toys":null};
const inStile1=inStile;
inStile=function(p,s){return s==="Toys"||inStile1(p,s)};
const battezza1=battezza;
battezza=function(p,s,usati){
 if(s!=="Toys")return battezza1(p,s,usati);
 const t=p.title,tutto=t+" "+(p.product_type||""),g=GENERI.find(x=>x[1].test(t))||GENERI.find(x=>x[1].test(tutto)),c=coloreDi(p);
 const m=/(\d+(?:\.\d+)?)\s*-?\s*(?:inch(?:es)?\b|in\b|["”″])/i.exec(t),cm=/(\d+(?:\.\d+)?)\s*cm\b/i.exec(t);
 let lungo=cm?+cm[1]:m?+m[1]*2.54:0;if(lungo<2||lungo>60)lungo=0;
 const det=TOY_DETTAGLI.filter(d=>d[0].test(t)).map(d=>d[1]);
 if(g[0]!=="Vibratore"&&/vibrat/i.test(t))det.push("vibrante");
 const coda=(lungo?" "+Math.round(lungo)+" cm":"")+(c?" · "+c[1]:"");
 let n="";
 for(let q=Math.min(2,det.length);q<=Math.min(4,det.length);q++){n=[g[0],...det.slice(0,q)].join(" ")+coda;if(!usati.has(n))break}
 if(usati.has(n)){let j=2;while(usati.has(n+" n. "+j))j++;n+=" n. "+j}
 usati.add(n);
 return{n,k:["fiocco",c?c[2]:"r","-"],q:g[0]}};

// Carica solo i Toys, senza rifare il resto dell'Armadio
async function caricaToys(){
 if(inCorso)return;
 inCorso=true;problema="";
 const nuovo={},usati={},conto={};ORDINE.forEach(s=>{nuovo[s]=[];usati[s]=new Set()});
 for(const z of NEGOZI.filter(x=>x.s==="Toys")){
  faccio=z.n;stato();
  try{conto[z.n]=smista(await leggiNegozio(z),nuovo,usati,"")}catch(e){conto[z.n]=-1}}
 inCorso=false;faccio="";
 if(nuovo.Toys.length)cat.Toys=nuovo.Toys;
 esiti={...esiti,...conto};
 try{localStorage.setItem("rosahub-esiti",JSON.stringify(esiti))}catch(e){}
 applica();await salvaCat();aggiornaPagina()}

const armadio2=pagine.armadio;
pagine.armadio=function(){
 armadio2();
 if(sala!=="lib"||reparto!=="Toys")return;
 const riga=app.querySelector(".scorri");if(!riga)return;
 const box=el("div");riga.after(box);
 scelte(box,[["","Tutti"],["Chastity cage","Chastity cage"],["Dildo","Dildo"],["Butt plug","Butt plug"],["Vibratore","Vibratori"],["Masturbatore","Masturbatori"]],x=>x===cerca,x=>{
  const r=document.querySelector(".scorri"),pos=r?r.scrollLeft:0;
  cerca=x;mostra(true);
  const nuova=document.querySelector(".scorri");if(nuova)nuova.scrollLeft=pos})};
const scheda2=scheda;
scheda=function(n,c){
 scheda2(n,c);
 if(c!=="Toys")return;
 const testo=/^Chastity/.test(n)?"Inizia con poche ore, tieni una chiave di riserva a portata di mano e toglila subito in caso di dolore, intorpidimento, freddo o cambio di colore."
  :/^Butt plug|^Dildo/.test(n)?"Per l'uso anale scegli solo modelli con base larga, tanto lubrificante e misure graduali. Fermati se senti dolore."
  :"Pulisci dopo ogni uso e segui le istruzioni del produttore.";
 const nota=el("p",testo,"fonte");app.insertBefore(nota,app.querySelector(".card")||null)};

const primiToys=setInterval(()=>{
 if(!caricato||inCorso)return;
 clearInterval(primiToys);
 try{
  if(localStorage.getItem("rosahub-cat-toys")==="1")return;
  localStorage.setItem("rosahub-cat-toys","1")}catch(e){return}
 if(!(cat.Toys||[]).length)caricaToys()},500);
 // Più calze
const NEGOZI_CALZE=[
{n:"Simply Hosiery",d:"simplyhosieryonline.co.uk",s:"",p:5,sicuro:1},
{n:"Oh So Luxe",d:"www.ohsoluxe.co.uk",s:"",p:5,sicuro:1},
{n:"The Hosiery Box",d:"hosierybox.com",s:"",p:4,sicuro:1},
{n:"Mayfair Stockings",d:"www.mayfairstockings.com",s:"",p:3,sicuro:1},
{n:"Moody MuMu",d:"moodymumu.com",s:"",p:3,sicuro:1},
{n:"Swedish Stockings",d:"swedishstockings.com",s:"",p:2,sicuro:1},
{n:"Saint Sass",d:"saintsass.com",s:"",p:1,sicuro:1},
{n:"Pixie Sparkle",d:"pixiesparkleshop.com",s:"",p:3,sicuro:1},
{n:"Kixies",d:"kixies.com",s:"Calze",p:1,sicuro:1}];
NEGOZI.push(...NEGOZI_CALZE);
REGOLE.Calze=regola(`bodystocking|Bodystocking|collant
crotchless|open (tights|gusset)|Collant aperti|collant
suspender.*tights|garter.*tights|Collant effetto reggicalze|collant
tights?\\b|pantyhose|Collant|collant
hold.?ups?|stay.?ups?|thigh.?high|Autoreggenti|alte
leg ?warmer|Scaldamuscoli|scalda
over.the.knee|Parigine|alte
knee.?high|\\bknee\\b|Calzettoni|parigine
stocking|Calze da reggicalze|alte
sock|Calzini|corte
.|Calze|alte`);
const CALZE_NO=/child|\bkids?\b|toddler|\bmen'?s\b|maternity|support|diabetic|compression|cotton|thermal|fleece|merino|wool|cashmere|\bliners?\b|invisible|footsie|no.?show|leggings?|wash bag|\bbag\b|gloves?$/i;
const DETTAGLI_CALZE=[["fish.?net|\\bnet\\b|whale","a rete"],["lace","in pizzo"],["seam","con riga"],["polka|\\bdots?\\b|spot","a pois"],["strip","a righe"],["\\bbows?\\b","con fiocco"],["heart","con cuori"],["floral|flower|\\brose","a fiori"],["glitter|sparkl|shimmer|lurex","luccicanti"],["rhinestone|crystal|diamante|jewel|embellish","con strass"],["gloss|shin(e|y)","lucide"],["opaque","coprenti"],["sheer","velate"],["cuban","con tallone cubano"],["leopard|animal|zebra","animalier"],["satin","in raso"],["vintage|retro","vintage"],["ruffle|frill","con volant"],["\\bwet|latex|vinyl|leather","effetto lucido"],["pattern|jacquard","fantasia"]].map(x=>[new RegExp(x[0],"i"),x[1]]);

const inStile2=inStile;
inStile=function(p,s){return s==="Calze"?!CALZE_NO.test((p.title||"")+" "+(p.product_type||""))&&inStile2(p,s):inStile2(p,s)};
const battezza2=battezza;
battezza=function(p,s,usati){
 if(s!=="Calze")return battezza2(p,s,usati);
 const t=p.title,r=REGOLE.Calze.find(x=>x.re.test(t)),c=coloreDi(p),den=/(\d{1,3})\s*-?\s*(?:den(?:ier)?\b|d\b)/i.exec(t);
 const det=DETTAGLI_CALZE.filter(d=>d[0].test(t)).map(d=>d[1]),base=r.nome+(den?" "+den[1]+" den":""),coda=c?" · "+c[1]:"";
 let n="";
 for(let q=Math.min(2,det.length);q<=Math.min(4,det.length);q++){n=[base,...det.slice(0,q)].join(" ")+coda;if(!usati.has(n))break}
 if(usati.has(n)){let j=2;while(usati.has(n+" n. "+j))j++;n+=" n. "+j}
 usati.add(n);
 const fant=/a rete/.test(n)?"r":/in pizzo/.test(n)?"z":/a pois/.test(n)?"p":/a righe/.test(n)?"s":/a fiori/.test(n)?"f":/luccic|strass/.test(n)?"l":/animalier/.test(n)?"a":"-";
 return{n,k:[r.forma,c?c[2]:"n",fant],q:r.nome}};

// Aggiunge nuovi negozi senza toccare i capi già presenti
async function aggiungiNegozi(lista){
 if(inCorso)return;
 inCorso=true;problema="";
 const nuovo={},usati={},conto={};
 ORDINE.forEach(s=>{nuovo[s]=[...(cat[s]||[])];usati[s]=new Set(nuovo[s].map(x=>x.n))});
 for(const z of lista){
  faccio=z.n;stato();
  try{conto[z.n]=smista(await leggiNegozio(z),nuovo,usati,"")}catch(e){conto[z.n]=-1}}
 inCorso=false;faccio="";cat=nuovo;esiti={...esiti,...conto};
 try{localStorage.setItem("rosahub-esiti",JSON.stringify(esiti))}catch(e){}
 applica();await salvaCat();aggiornaPagina()}
const primeCalze=setInterval(()=>{
 if(!caricato||inCorso||!totale())return;
 clearInterval(primeCalze);
 try{
  if(localStorage.getItem("rosahub-cat-calze")==="1")return;
  localStorage.setItem("rosahub-cat-calze","1")}catch(e){return}
 aggiungiNegozi(NEGOZI_CALZE)},900);
})();
