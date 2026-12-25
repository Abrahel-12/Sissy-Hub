(()=>{
const st=document.createElement("style");
st.textContent=`
.foto.vera{padding:12px}
.foto img{display:block;width:100%;aspect-ratio:4/5;object-fit:contain}
.foto.mia{padding:0}.foto.mia img{object-fit:cover}
.fonte{font-size:12px;opacity:.75;text-align:center}
.originale{font:italic 17px/1.45 Didot,Georgia,serif;text-align:center}`;
document.head.append(st);

const PER_SEZIONE=140,PER_RICERCA=9,VERSIONE="5";
// ricerca | nome | forma dell'illustrazione | parole che identificano il prodotto
const SPEC={
Abiti:`evening gown|Abito da sera|gala|dress|gown
cocktail dress|Abito da cocktail|skater|dress
lace dress|Abito in pizzo|slip|dress
satin slip dress|Slip dress|slip|dress
pink dress|Abito|skater|dress
bodycon dress|Abito aderente|tubino|dress
skater dress|Abito svasato|skater|dress
maxi dress|Abito lungo|gala|dress
wedding dress bridal|Abito da sposa|gala|dress|gown
sequin dress|Abito gioiello|sirena|dress
prom dress ball gown|Abito da ballo|gala|dress|gown
vintage 1950s dress|Abito rétro|skater|dress
off shoulder dress|Abito a spalle scoperte|manica|dress
velvet dress|Abito in velluto|tubino|dress
floral dress|Abito a fiori|manica|dress
polka dot dress|Abito a pois|skater|dress`,
Top:`silk blouse|Blusa in seta|camicia|blouse|shirt|\\btops?\\b
pussy bow blouse|Blusa con fiocco|camicia|blouse|shirt|\\btops?\\b
lace top|Top in pizzo|cami|\\btops?\\b|blouse|cami
crop top|Crop top|bardot|crop
camisole|Canotta|cami|cami|tank
corset top|Corsetto|corset|corset|bustier
bustier|Bustier|corset|corset|bustier
off shoulder top|Top a spalle scoperte|bardot|shoulder|bardot
pink sweater|Maglia|maglia|sweater|pullover|jumper|cardigan
cardigan|Cardigan|maglia|cardigan
sequin top|Top con paillettes|cami|\\btops?\\b|cami|blouse
chiffon blouse|Blusa in chiffon|camicia|blouse|shirt|\\btops?\\b
halter top|Top all'americana|cami|halter
white shirt blouse|Camicia|camicia|shirt|blouse
graphic tee pink|T-shirt|tee|\\btee\\b|t-?shirt
ruffle top|Top con volant|bardot|\\btops?\\b|blouse`,
Gonne:`mini skirt|Minigonna|mini|skirt
pleated skirt|Gonna a pieghe|pieghe|skirt
tulle skirt|Gonna in tulle|tutu|skirt|tutu
tutu|Tutù|tutu|tutu
pencil skirt|Gonna a matita|matita|skirt
maxi skirt|Gonna lunga|lunga|skirt
midi skirt|Gonna midi|ruota|skirt
leather skirt|Gonna in pelle|mini|skirt
pink skirt|Gonna|ruota|skirt
floral skirt|Gonna a fiori|ruota|skirt
lace skirt|Gonna in pizzo|matita|skirt
plaid skirt|Gonna scozzese|pieghe|skirt
sequin skirt|Gonna con paillettes|mini|skirt
denim skirt|Gonna in denim|mini|skirt
satin skirt|Gonna in raso|lunga|skirt
skater skirt|Gonna a ruota|ruota|skirt`,
Lingerie:`lace bra|Reggiseno in pizzo|regg|\\bbras?\\b|bralette
push up bra|Push-up|regg|\\bbras?\\b
bralette|Bralette|regg|bralette|\\bbras?\\b
lace panties|Culotte in pizzo|culotte|pant(?:y|ies)|brief|thong|knicker
thong|Perizoma|culotte|thong|g-?string
high waist briefs panties|Culotte a vita alta|culotte|brief|pant(?:y|ies)|knicker
babydoll|Babydoll|baby|babydoll
chemise lingerie|Sottoveste|slip|chemise|slip
silk robe|Vestaglia|vestaglia|robe|kimono
lingerie bodysuit teddy|Body|body|bodysuit|teddy|\\bbody\\b
garter belt|Reggicalze|giarretta|garter|suspender
corset lingerie|Corsetto intimo|corset|corset|bustier|basque
lingerie set|Completo intimo|completo|lingerie|\\bbras?\\b
nightgown|Camicia da notte|baby|nightgown|nightie|nightdress
satin pajamas|Pigiama in raso|vestaglia|pajama|pyjama
pink lingerie|Intimo|completo|lingerie|intimate|\\bbras?\\b|pant(?:y|ies)`,
Calze:`lace stockings|Calze in pizzo|alte|stocking|thigh.?high|hold.?up
thigh high stockings|Autoreggenti|alte|stocking|thigh.?high|hold.?up
fishnet tights|Calze a rete|collant|fishnet
sheer tights|Collant velati|collant|tights?\\b|pantyhose|hosiery
black tights|Collant|collant|tights?\\b|pantyhose
patterned tights|Collant fantasia|collant|tights?\\b|pantyhose
polka dot tights|Collant a pois|collant|tights?\\b|pantyhose|stocking
seamed stockings|Calze con riga|alte|stocking|tights?\\b|seam
ankle socks|Calzini|corte|socks?\\b
ruffle lace socks|Calzini con pizzo|corte|socks?\\b
knee high socks|Calzettoni|parigine|socks?\\b
over the knee socks|Parigine|parigine|socks?\\b|over.?the.?knee
striped socks|Calze a righe|parigine|socks?\\b|stocking|tights?\\b
leg warmers|Scaldamuscoli|scalda|leg.?warmer
pink socks|Calzini|corte|socks?\\b
hosiery|Calze|collant|hosiery|stocking|tights?\\b`,
Scarpe:`stiletto pumps|Décolleté a spillo|deco|pumps?\\b|heel|stiletto
pink pumps|Décolleté|deco|pumps?\\b|heel
patent leather pumps|Décolleté in vernice|deco|pumps?\\b|heel
platform heels|Scarpe con plateau|plateau|platform
mary jane shoes|Mary Jane|jane|mary.?jane
ballet flats|Ballerine|balle|ballet|flats?\\b|ballerina
strappy sandals heels|Sandali con listini|sandalo|sandal
ankle strap heels|Scarpe con cinturino|sandalo|heel|sandal|pumps?\\b
glitter heels|Scarpe glitter|deco|heel|pumps?\\b|sandal
over the knee boots|Cuissardes|stivale|boots?\\b
ankle boots heel|Tronchetti|stivale|boots?\\b|bootie
knee high boots|Stivali|stivale|boots?\\b
satin heels bridal shoes|Scarpe da sposa|deco|heel|pumps?\\b|shoe
marabou slippers mules|Mules|mule|mules?\\b|slipper
red heels|Scarpe col tacco|deco|heel|pumps?\\b
pink sneakers|Sneakers|sneaker|sneaker|trainer`,
Accessori:`pearl necklace|Collana di perle|perle|necklace
choker|Choker|choker|choker
pendant necklace|Collana con pendente|collana|necklace|pendant
crystal earrings|Orecchini con cristalli|orecchini|earring
drop earrings|Orecchini pendenti|orecchini|earring
pink handbag|Borsa|borsa|bag|purse|satchel|tote
quilted shoulder bag|Borsa a spalla|borsa|bag|purse
clutch evening bag|Pochette|clutch|clutch|evening bag
lace gloves|Guanti|guanti|glove
hair bow|Fiocco per capelli|fiocco|\\bbow\\b
headband|Cerchietto|cerchietto|headband
floral crown tiara|Tiara|cerchietto|tiara|crown
fascinator hat|Cappello|cappello|\\bhats?\\b|fascinator
silk scarf|Foulard|foulard|scar(?:f|ves)
cat eye sunglasses|Occhiali da sole|occhiali|sunglass
waist belt|Cintura|cintura|\\bbelts?\\b`,
Beauty:`red lipstick|Rossetto|rossetto|lipstick
pink lipstick|Rossetto|rossetto|lipstick
matte lipstick|Rossetto opaco|rossetto|lipstick
lip gloss|Lip gloss|tubo|gloss
nail polish|Smalto|smalto|nail (?:polish|lacquer|colou?r|varnish)
glitter nail polish|Smalto glitter|smalto|nail (?:polish|lacquer|colou?r|varnish)
perfume eau de parfum|Profumo|profumo|parfum|perfume|fragrance|eau de
eyeshadow palette|Palette occhi|palette|palette|eye.?shadow
blush|Blush|palette|blush
mascara|Mascara|tubo|mascara
eyeliner|Eyeliner|tubo|eye.?liner
false eyelashes|Ciglia finte|tubo|lashes?\\b|eyelash
makeup brushes|Pennelli trucco|pennello|brush
highlighter powder|Illuminante|vasetto|highlight|powder|illuminat
body lotion cream|Crema corpo|crema|cream|lotion|butter
foundation makeup|Fondotinta|crema|foundation`
};
const RICETTE={};
Object.entries(SPEC).forEach(([s,t])=>RICETTE[s]=t.split("\n").map(r=>{
 const [q,nome,forma,...re]=r.trim().split("|");
 return{q,nome,forma,re:new RegExp(re.join("|"))}}));

const TINTE=[["hot pink|fuchsia|magenta","Fucsia","f"],["pink|blush|\\brose\\b","Rosa","r"],["black|noir","Nero","n"],["ivory|cream|off.?white","Avorio","a"],["white","Bianco","b"],["burgundy|bordeaux|\\bwine\\b|maroon|oxblood","Bordeaux","h"],["\\bred\\b|scarlet|crimson|rouge","Rosso","o"],["lilac|lavender","Lilla","l"],["purple|violet|plum","Viola","v"],["navy","Blu notte","u"],["turquoise|aqua|teal","Turchese","z"],["blue","Blu","u"],["mint","Menta","m"],["green|emerald|olive","Verde","e"],["yellow|mustard","Giallo","y"],["coral|peach|orange|apricot","Corallo","p"],["\\bgold(?:en)?\\b","Oro","d"],["silver","Argento","g"],["gr[ae]y","Grigio","g"],["brown|camel|cognac|chocolate","Marrone","k"],["nude|beige|\\btan\\b|champagne|taupe","Nude","s"]].map(x=>[new RegExp(x[0]),x[1],x[2]]);
const DETTAGLI=[["lace(?!.?up)","in pizzo","z"],["satin","in raso"],["silk","in seta"],["velvet","in velluto"],["sequin","con paillettes","l"],["polka","a pois","p"],["strip","a righe","s"],["floral|flower","a fiori","f"],["gingham|check","a quadretti","q"],["plaid|tartan","scozzese","q"],["leopard","leopardato","a"],["leather","in pelle"],["suede","in camoscio"],["patent","in vernice"],["crystal|rhinestone","con cristalli","l"],["glitter|sparkl","con glitter","l"],["tulle","in tulle"],["chiffon","in chiffon"],["crochet","all'uncinetto","z"],["\\bknit","in maglia"],["cotton","in cotone"],["denim","in denim"],["fishnet","a rete","r"],["sheer|mesh","trasparente"],["feather|marabou","con piume"],["embroid","con ricami","f"],["pearl","con perle"],["\\bbow\\b","con fiocco"],["ruffle|frill","con volant"],["pleat","a pieghe"],["strapless","senza spalline"],["backless","schiena scoperta"],["halter","all'americana"],["long.?sleeve","a maniche lunghe"],["off.?the.?shoulder|off.?shoulder","a spalle scoperte"],["ankle strap","con cinturino"],["lace.?up","con lacci"],["platform","con plateau"],["peep.?toe|open.?toe","open toe"],["pointed","a punta"],["heart","con cuori"],["vintage|retro","vintage"],["matte","opaco"],["ribbed","a costine"],["padded","imbottito"],["wool|cashmere","in lana"]].map(x=>[new RegExp(x[0]),x[1],x[2]]);

// Controllo sul testo: categoria del prodotto e parole da evitare
const ABB="dress|gown|skirt|\\btops?\\b|blouse|sweater|pants\\b|jean|coat|jacket|jumpsuit|swim|bikini",SCA="shoe|pump|sandal|boot|heel|flats|sneaker|slipper|loafer|clog|oxford|bootie|mule|wedge",ACC="bag|clutch|wallet|jewel|earring|necklace|bracelet|\\brings?\\b|\\bhats?\\b|belt|scar[fv]|sunglass|watch|glove",BEA="makeup|polish|fragrance|lipstick|skincare|cosmetic|mascara",CASA="decor|furnitur|\\bhome\\b|lighting|\\bart\\b|pillow|\\brugs?\\b|backgrounds?|dresser";
const FUORI={Abiti:[SCA,ACC,BEA,CASA,"skirt|pants\\b|jean|\\btops?\\b|swim"],Top:[SCA,ACC,BEA,CASA,"dress|skirt|pants\\b|jean|swim|bikini"],Gonne:[SCA,ACC,BEA,CASA,"dress|\\btops?\\b|jean|swim"],Lingerie:[SCA,ACC,BEA,CASA,"swim|bikini|jean|coat"],Calze:[SCA,ACC,BEA,CASA,"dress|skirt|swim"],Scarpe:[ABB,ACC,BEA,CASA,"sock|hosiery"],Accessori:[SCA,ABB,BEA,CASA],Beauty:[SCA,ABB,ACC,"candle"]};
Object.keys(FUORI).forEach(k=>FUORI[k]=new RegExp(FUORI[k].join("|")));
const REPARTI={Abiti:/dress|gown/,Top:/\btops?\b|blouse|shirt|\btees?\b|sweater|cardigan|tank|cami|corset|bustier|knit|tunic/,Gonne:/skirt/,Lingerie:/intimate|lingerie|\bbras?\b|pant(y|ies)|underwear|robe|sleep|night|pajama|chemise|shapewear|corset|garter|bodysuit/,Calze:/sock|hosiery|tights?\b|stocking|leg.?warmer/,Scarpe:new RegExp(SCA),Accessori:new RegExp(ACC+"|accessor|headband|choker|pendant|tiara|hair"),Beauty:new RegExp(BEA+"|beauty|eye|lip|nail|face|brush|blush|foundation|perfume|bath|body|lash")};
const VIETATE=/child|\bkids?\b|\bbab(y|ies)\b(?!.?doll)|toddler|infant|teen|\bgirls?'?\b|\bboys?'?\b|\bmen'?s?\b|\bdolls?\b/;
const buono=(x,s,r)=>x.u&&x.t.length>3&&!VIETATE.test(x.c+" "+x.t)&&!FUORI[s].test(x.c)&&REPARTI[s].test(x.c)&&(r.re.test(x.c)||r.re.test(x.t));

// Collegamento al catalogo
const API="https://datasets-server.huggingface.co/",DS="dataset=Marqo%2Fpolyvore&config=default&split=data",BLOCCO=30;
const pausa=ms=>new Promise(ok=>setTimeout(ok,ms));
const corsie=Array.from({length:3},()=>Promise.resolve());let giro=0,nota="";
function prendi(url){
 const i=giro++%corsie.length;
 const p=corsie[i].then(async()=>{
  let ultimo="nessuna risposta";
  for(let n=0;n<4;n++){
   let r=null;
   try{r=await fetch(API+url)}catch(e){ultimo="connessione"}
   if(r&&r.ok){nota="";return r.json()}
   if(r){
    ultimo="codice "+r.status;
    if(r.status<500&&r.status!==429)break}
   if(n<3){
    const troppe=r&&r.status===429;
    nota=troppe?" · il catalogo chiede una pausa, attendo":" · il catalogo è lento, riprovo";stato();
    await pausa((troppe?12000:3500)*(n+1))}}
  nota="";
  throw new Error("Il catalogo non risponde ("+ultimo+"). Riprovo da solo tra un minuto.")});
 corsie[i]=p.catch(()=>{}).then(()=>pausa(200));
 return p}
const leggiRiga=r=>({i:r.row_idx,id:r.row.item_ID,u:(r.row.image||{}).src,c:String(r.row.category||"").toLowerCase(),t:String(r.row.text||"").toLowerCase(),o:Date.now()});
const ricerche=new Map();
function ricerca(q,pagina){
 const k=q+"@"+pagina,v=ricerche.get(k);
 if(v&&Date.now()-v.o<12e5)return v.p;
 const p=prendi("search?"+DS+"&query="+encodeURIComponent(q)+"&offset="+pagina*BLOCCO+"&length="+BLOCCO).then(j=>(j.rows||[]).map(leggiRiga));
 p.catch(()=>ricerche.delete(k));ricerche.set(k,{p,o:Date.now()});
 return p}
function fresca(x){
 if(!x.u)return false;
 const m=/[?&]Expires=(\d+)/.exec(x.u);
 return m?m[1]*1000>Date.now()+6e4:Date.now()-(x.o||0)<18e5}

// Archivi sul dispositivo
function apri(nome,store){
 const p=new Promise((ok,no)=>{
  const r=indexedDB.open(nome,1);
  r.onupgradeneeded=()=>r.result.createObjectStore(store);
  r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
 p.catch(()=>{});return p}
async function scriviIn(db,store,k,v){
 const d=await db;
 await new Promise((ok,no)=>{
  const t=d.transaction(store,"readwrite"),s=t.objectStore(store);
  if(v)s.put(v,k);else s.delete(k);
  t.oncomplete=()=>ok();t.onerror=t.onabort=()=>no(t.error)})}
async function leggiDa(db,store,fatto){
 const d=await db;
 await new Promise((ok,no)=>{
  const r=d.transaction(store).objectStore(store).openCursor();
  r.onsuccess=()=>{const c=r.result;if(c){fatto(c.key,c.value);c.continue()}else ok()};
  r.onerror=()=>no(r.error)})}
const dbFoto=apri("rosahub-foto","f"),dbCat=apri("rosahub-cat","s");

// Immagini del catalogo salvate sul telefono
const CASSA="rosahub-img",archivio=new Set(),filaImg=[];let attivi=0;
const indirizzo=id=>new URL("foto-cat/"+encodeURIComponent(id),location.href).href;
const pronta=id=>archivio.has(id)&&!!(navigator.serviceWorker&&navigator.serviceWorker.controller);
async function salvaImg(y){
 if(archivio.has(y.id)||!fresca(y))return;
 let r;
 try{r=await fetch(y.u)}catch(e){r=await fetch(y.u,{mode:"no-cors"})}
 if(!r.ok&&r.type!=="opaque")return;
 await(await caches.open(CASSA)).put(indirizzo(y.id),r);
 archivio.add(y.id)}
function pompa(){
 while(attivi<3&&filaImg.length){
  attivi++;
  salvaImg(filaImg.shift()).catch(()=>{}).then(()=>{attivi--;pompa()})}}
function archivia(y){if(window.caches&&!archivio.has(y.id)){filaImg.push(y);pompa()}}

// Collezione: per ogni sezione i capi (l) e le ricerche già fatte (f)
const ORIGINALI={...LIB};
let cat={},vecchi={},caricato=false;
const nuovaSez=()=>({l:[],f:[]});
Object.keys(RICETTE).forEach(s=>cat[s]=nuovaSez());
const totale=()=>Object.values(cat).reduce((n,x)=>n+x.l.length,0);
const completa=s=>cat[s].l.length>=PER_SEZIONE||RICETTE[s].every(r=>cat[s].f.includes(r.q));
function salvaSez(s){return scriviIn(dbCat,"s",s,cat[s]).catch(()=>{avvisa("Non riesco a salvare la collezione su questo dispositivo.")})}

function battezza(x,r,usati){
 let tinta=null,dove=1e9;
 TINTE.forEach(y=>{const m=x.t.search(y[0]);if(m>=0&&m<dove){dove=m;tinta=y}});
 const det=DETTAGLI.filter(d=>d[0].test(x.t)&&!r.nome.toLowerCase().includes(d[1].split(" ").pop()));
 const coda=tinta?" · "+tinta[1]:"";
 let n="";
 for(let q=Math.min(2,det.length);q<=Math.min(4,det.length);q++){
  n=[r.nome,...det.slice(0,q).map(d=>d[1])].join(" ")+coda;
  if(!usati.has(n))break}
 if(usati.has(n)){let j=2;while(usati.has(n+" n. "+j))j++;n+=" n. "+j}
 usati.add(n);
 return{n,k:[r.forma,tinta?tinta[2]:"r",(det.find(d=>d[2])||[])[2]||"-"]}}
// I capi si vedono subito; il controllo della foto arriva dopo
async function completaRicerca(s,r){
 const sez=cat[s],nuovi=[],visti=new Set(),usati=new Set();
 const segna=()=>{visti.clear();usati.clear();sez.l.forEach(y=>{visti.add(y.id);visti.add(y.t);usati.add(y.n)})};
 for(let pag=0;pag<3&&nuovi.length<PER_RICERCA&&sez.l.length<PER_SEZIONE;pag++){
  const pagina=await ricerca(r.q,pag);
  if(cat[s]!==sez)return;
  segna();
  for(const x of pagina){
   if(nuovi.length>=PER_RICERCA||sez.l.length>=PER_SEZIONE)break;
   if(visti.has(x.id)||visti.has(x.t)||!buono(x,s,r))continue;
   visti.add(x.id);visti.add(x.t);
   const y={...battezza(x,r,usati),i:x.i,id:x.id,t:x.t,q:r.q,u:x.u,o:x.o};
   sez.l.push(y);nuovi.push(y)}
  if(pagina.length<BLOCCO)break}
 sez.f.push(r.q);LIB[s]=sez.l.length?sez.l:ORIGINALI[s];
 salvaSez(s);mostraNuovi(s,nuovi);revisiona()}
const inVista=s=>tab==="armadio"&&s===reparto&&sala==="lib"&&!!document.getElementById("avviso-foto");
function mostraNuovi(s,nuovi){
 if(!nuovi.length||cerca||!inVista(s))return;
 const g=app.querySelector(".vetrina");if(!g)return;
 const zona=g.parentNode;
 if(cat[s].l.length===nuovi.length)zona.replaceChildren();
 vetrina(zona,nuovi.map(y=>({n:y.n,c:s})))}

// Analisi della foto, in secondo piano
const MINIMI={Abiti:.33,Top:.35,Gonne:.36,Lingerie:.2,Calze:.14,Scarpe:.2,Accessori:.05,Beauty:.1};
const COLORE_EN={n:"black",b:"white",g:"grey",r:"pink",f:"fuchsia",o:"red",h:"burgundy",p:"coral",k:"brown",s:"nude",y:"yellow",d:"gold",e:"green",z:"turquoise",u:"blue",v:"purple",l:"lilac"};
function secchio(r,g,b){
 r/=255;g/=255;b/=255;
 const M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2,d=M-m,s=d?d/(1-Math.abs(2*l-1)):0;
 if(l<.16)return"n";
 if(s<.13||d<.06)return l>.84?"b":l<.27?"n":"g";
 let h=M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4;h*=60;
 if(h<14||h>=345)return l<.27?"h":l>.66?"r":"o";
 if(h<42)return l<.42?"k":l>.7?"s":"p";
 if(h<68)return l<.5?"d":"y";
 if(h<160)return"e";
 if(h<196)return"z";
 if(h<252)return"u";
 if(h<292)return l>.64?"l":"v";
 return l>.68?"r":l<.27?"h":"f"}
async function scaricaFoto(y){
 if(archivio.has(y.id)){
  const r=await(await caches.open(CASSA)).match(indirizzo(y.id));
  return r&&r.type!=="opaque"?r.blob():null}
 if(!fresca(y))return null;
 let r;
 try{r=await fetch(y.u)}catch(e){archivia(y);return null}
 if(!r.ok)return null;
 const b=await r.blob();
 try{
  await(await caches.open(CASSA)).put(indirizzo(y.id),new Response(b,{headers:{"Content-Type":b.type||"image/jpeg"}}));
  archivio.add(y.id)}catch(e){}
 return b}
function carica(blob){
 return new Promise((ok,no)=>{
  const u=URL.createObjectURL(blob),i=new Image();
  i.onload=()=>{URL.revokeObjectURL(u);ok(i)};
  i.onerror=()=>{URL.revokeObjectURL(u);no(new Error("foto illeggibile"))};
  i.src=u})}
// Restituisce i dubbi sulla foto e il colore principale; se non può leggerla, non giudica
async function verifica(y,s){
 const b=await scaricaFoto(y);if(!b||!b.size)return{};
 const i=await carica(b),L=80,sc=L/Math.max(i.naturalWidth,i.naturalHeight),w=Math.max(8,Math.round(i.naturalWidth*sc)),h=Math.max(8,Math.round(i.naturalHeight*sc));
 const c=document.createElement("canvas");c.width=w;c.height=h;
 const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,w,h);g.drawImage(i,0,0,w,h);
 const d=g.getImageData(0,0,w,h).data,a=[0,1,2].map(k=>(d[k]+d[(w-1)*4+k]+d[(h-1)*w*4+k]+d[(h*w-1)*4+k])/4);
 let x0=w,x1=-1,y0=h,y1=-1,n=0,tratti=0;const conta={};
 for(let r=0;r<h;r++){
  let dentro=false;
  for(let q=0;q<w;q++){
   const p=(r*w+q)*4,colpito=Math.abs(d[p]-a[0])+Math.abs(d[p+1]-a[1])+Math.abs(d[p+2]-a[2])>34;
   if(colpito){
    n++;x0=Math.min(x0,q);x1=Math.max(x1,q);y0=Math.min(y0,r);y1=Math.max(y1,r);
    if(!dentro)tratti++;
    const z=secchio(d[p],d[p+1],d[p+2]);conta[z]=(conta[z]||0)+1}
   dentro=colpito}}
 if(n<w*h*.03)return{};
 const bw=x1-x0+1,bh=y1-y0+1,densita=n/(bw*bh),forma=bh/bw,righeMedie=tratti/bh;
 const scritta=!["Accessori","Calze","Lingerie"].includes(s)&&righeMedie>3.3;
 return{m:scritta||densita<MINIMI[s]||(s==="Abiti"&&forma<1.05),w:scritta||(s==="Abiti"&&forma<.9),col:Object.entries(conta).sort((p,q)=>q[1]-p[1])[0][0]}}
let revisori=0;const inEsame=new Set();
function daRivedere(){
 for(const s of [reparto,...Object.keys(RICETTE)]){
  const y=cat[s].l.find(z=>!z.v&&!inEsame.has(z.id));
  if(y)return[s,y]}
 return null}
function revisiona(){
 while(revisori<3){
  const x=daRivedere();if(!x)return;
  const [s,y]=x;revisori++;inEsame.add(y.id);
  verifica(y,s).catch(()=>({})).then(e=>{
   y.v=1;if(e.m)y.m=1;if(e.w)y.w=1;if(e.col)y.col=e.col;
   inEsame.delete(y.id);revisori--;chiudiSezione(s);revisiona()})}}
// A sezione finita toglie gli intrusi e completa i nomi con il colore della foto
function chiudiSezione(s){
 const sez=cat[s];
 if(sez.ok||!completa(s)||sez.l.some(y=>!y.v))return;
 let via=sez.l.filter(y=>y.m);
 if(via.length>sez.l.length*.4)via=sez.l.filter(y=>y.w);
 if(via.length>sez.l.length*.4)via=[];
 const restano=sez.l.filter(y=>!via.includes(y)||mio(y.n,s)),usati=new Set();
 restano.forEach(y=>{
  const r=RICETTE[s].find(z=>z.q===y.q);
  if(!r||mio(y.n,s)){usati.add(y.n);return}
  const noto=TINTE.some(t=>t[0].test(y.t));
  Object.assign(y,battezza({t:noto||!y.col?y.t:y.t+" "+COLORE_EN[y.col]},r,usati))});
 sez.l.splice(0,sez.l.length,...restano);sez.ok=1;
 salvaSez(s);if(inVista(s))mostra(true)}

// Tre ricerche alla volta, prima la sezione aperta
const presi=new Set();let operai=0,problema="";
function prossimo(){
 for(const s of [reparto,...Object.keys(RICETTE)]){
  if(cat[s].ok||cat[s].l.length>=PER_SEZIONE)continue;
  const r=RICETTE[s].find(x=>!cat[s].f.includes(x.q)&&!presi.has(s+"|"+x.q));
  if(r)return[s,r]}
 return null}
async function operaio(){
 operai++;
 for(let x;!problema&&(x=prossimo());){
  const [s,r]=x,k=s+"|"+r.q;presi.add(k);
  try{await completaRicerca(s,r)}catch(e){problema=e.message}
  presi.delete(k);stato()}
 operai--;stato()}
function prepara(){
 if(!caricato)return;
 problema="";
 for(let n=operai;n<3&&prossimo();n++)operaio();
 revisiona();stato()}
setInterval(()=>{if(problema)prepara()},60000);
function avvisa(t){const a=document.getElementById("avviso-foto");if(a)a.textContent=t}
function stato(){
 const tot=totale(),manca=Object.keys(RICETTE).some(s=>!cat[s].ok&&!completa(s));
 avvisa(problema||(!caricato?"Apro la collezione…":manca?"Collezione in arrivo: "+tot+" capi"+nota:tot+" capi nella collezione"));
 const b=document.getElementById("riprova-foto");if(b)b.hidden=!problema}

const righe=new Map();
async function riga(f){
 if(pronta(f.id))return f;
 const v=righe.get(f.id);
 if(v&&fresca(v))return v;
 const x=((await prendi("rows?"+DS+"&offset="+f.i+"&length=1")).rows||[]).map(leggiRiga)[0];
 if(!x||x.id!==f.id)return null;
 righe.set(f.id,x);return x}
const elenco=c=>cat[c]?cat[c].l:[];
const voce=(n,c)=>elenco(c).find(x=>x.n===n);
function vicino(n,c){
 const parole=n.toLowerCase().split(/[^a-zà-ÿ]+/).filter(p=>p.length>3).map(p=>p.slice(0,-1));
 let m=null,max=1;
 elenco(c).forEach(x=>{const t=x.n.toLowerCase(),v=parole.filter(p=>t.includes(p)).length;if(v>max){max=v;m=x}});
 return m}
async function aggiorna(y,c){
 if(pronta(y.id)||fresca(y))return y;
 const nuove=new Map((await ricerca(y.q,0)).map(x=>[x.id,x]));
 elenco(c).forEach(z=>{const x=nuove.get(z.id);if(x){z.u=x.u;z.o=x.o}});
 if(!fresca(y)){const x=await riga(y);if(x){y.u=x.u;y.o=x.o}}
 return y}
async function trova(n,c){
 const y=voce(n,c);if(y)return aggiorna(y,c);
 const x=mio(n,c),f=(x&&x.f)||vecchi[c+"|"+n];
 if(f){const r=await riga(f);if(r)return r}
 const v=vicino(n,c);return v?aggiorna(v,c):null}

// Un capo scelto conserva la sua foto anche se rinnovi la collezione
const metti0=metti;
metti=function(n,c,w){
 metti0(n,c,w);
 const x=mio(n,c),y=voce(n,c);
 if(x&&y&&!x.f){x.f={i:y.i,id:y.id,t:y.t};salva()}};
const figura0=figura;
figura=function(n,c){const v=(ORIGINALI[c]||[]).find(x=>x.n===n);return v?v.k:figura0(n,c)};

// Foto personali
const mie=new Map(),nomeFoto=(n,c)=>c+"|"+n;
async function scrivi(k,v){await scriviIn(dbFoto,"f",k,v);if(v)mie.set(k,v);else mie.delete(k)}
async function riduci(file){
 const i=await carica(file),s=Math.min(1,900/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement("canvas");
 c.width=Math.round(i.naturalWidth*s);c.height=Math.round(i.naturalHeight*s);
 c.getContext("2d").drawImage(i,0,0,c.width,c.height);
 return c.toDataURL("image/jpeg",.84)}

function mettiImmagine(box,src,n,mia,errore){
 const i=new Image();i.alt=n;i.onerror=errore||null;
 i.onload=()=>{box.replaceChildren(i);box.classList.add("vera");box.classList.toggle("mia",!!mia)};i.src=src}
async function mostraFoto(box,n,c){
 const h=await trova(n,c);
 if(!h||!box.isConnected)return h;
 if(pronta(h.id))mettiImmagine(box,indirizzo(h.id),n,false,async()=>{
  // Copia salvata illeggibile: la scarico di nuovo
  archivio.delete(h.id);
  try{
   await(await caches.open(CASSA)).delete(indirizzo(h.id));
   const x=await trova(n,c);if(x&&x.u&&box.isConnected){mettiImmagine(box,x.u,n);archivia(x)}
  }catch(e){avvisa(e.message)}});
 else if(h.u){mettiImmagine(box,h.u,n);archivia(h)}
 return h}
const attesa=new WeakMap();
const occhio=new IntersectionObserver(v=>v.forEach(e=>{
 if(!e.isIntersecting)return;
 occhio.unobserve(e.target);
 const x=attesa.get(e.target);
 if(x)mostraFoto(e.target,x.n,x.c).catch(err=>avvisa(err.message))}),{rootMargin:"500px"});
const vetrina0=vetrina;
vetrina=function(padre,lista){
 vetrina0(padre,lista);
 const g=[...padre.querySelectorAll(".vetrina")].pop();
 [...g.children].forEach((a,i)=>{
  const b=a.querySelector(".foto"),x=lista[i],m=mie.get(nomeFoto(x.n,x.c));
  if(m)mettiImmagine(b,m,x.n,true);
  else if(voce(x.n,x.c)||mio(x.n,x.c)){attesa.set(b,x);occhio.observe(b)}})};

const scheda0=scheda;
scheda=function(n,c){
 scheda0(n,c);
 const k=nomeFoto(n,c),box=app.querySelector(".grande"),info=el("div"),y=voce(n,c);box.after(info);
 if(mie.has(k))mettiImmagine(box,mie.get(k),n,true);
 else mostraFoto(box,n,c).then(h=>{
  if(!h||!h.t)return;
  el("p","«"+h.t+"»","originale",info);
  el("p","Descrizione originale · Catalogo Polyvore","fonte",info)
 }).catch(e=>el("p",e.message,"fonte",info));
 if(y){
  const simili=elenco(c).filter(z=>z.q===y.q&&z!==y).slice(0,6).map(z=>({n:z.n,c}));
  if(simili.length){el("h2","Potrebbero piacerti");vetrina(app,simili)}}
 const p=card("La tua foto","Se lo possiedi, puoi usare una foto tua. Resta solo sul telefono.");
 const f=el("input","","",p);f.type="file";f.accept="image/*";f.setAttribute("aria-label","Scegli una tua foto");
 f.onchange=async()=>{
  if(!f.files[0])return;
  try{await scrivi(k,await riduci(f.files[0]));scheda(n,c)}catch(e){alert("Non riesco a usare questa foto.")}};
 if(mie.has(k))el("button","Rimuovi la mia foto","link",p,async()=>{
  try{await scrivi(k,null);scheda(n,c)}catch(e){alert("Rimozione non riuscita")}});
 if(y)el("button","Non c'entra: togli dalla collezione","link",app,()=>{
  const l=cat[c].l,i=l.indexOf(y);if(i>=0)l.splice(i,1);
  salvaSez(c);mostra()})};

const armadio0=pagine.armadio;
pagine.armadio=function(){
 armadio0();
 const a=el("p","","fonte");a.id="avviso-foto";a.setAttribute("role","status");app.insertBefore(a,app.children[1]);
 const r=el("button","Riprova","vuoto",app,prepara);r.id="riprova-foto";r.hidden=true;a.after(r);
 el("p","Foto: catalogo Polyvore, tramite Hugging Face","fonte");
 el("button","Rinnova la collezione","link",app,()=>{
  if(operai)return alert("Aspetta che la collezione sia pronta.");
  if(!confirm("Ricreare tutta la collezione? I tuoi capi e desideri restano."))return;
  Object.keys(RICETTE).forEach(s=>{cat[s]=nuovaSez();LIB[s]=ORIGINALI[s];salvaSez(s)});
  ricerche.clear();mostra()});
 stato();
 if(!problema)prepara()};

async function avvio(){
 if(navigator.serviceWorker)navigator.serviceWorker.register("sw.js").catch(()=>{});
 if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
 try{
  if(dati.ok)await leggiDa(dbFoto,"f",(k,v)=>mie.set(k,v));
  else (await dbFoto).transaction("f","readwrite").objectStore("f").clear()}catch(e){}
 try{await leggiDa(dbCat,"s",(k,v)=>{if(cat[k]&&v&&Array.isArray(v.l)&&Array.isArray(v.f))cat[k]=v})}catch(e){}
 try{
  vecchi=JSON.parse(localStorage.getItem("rosahub-catalogo")||"{}");
  localStorage.removeItem("rosahub-collezione");
  // Le collezioni create dalle versioni precedenti si rifanno una volta sola
  if(localStorage.getItem("rosahub-versione")!==VERSIONE){
   for(const s of Object.keys(cat)){cat[s]=nuovaSez();await salvaSez(s)}
   localStorage.setItem("rosahub-versione",VERSIONE)}}catch(e){}
 Object.keys(cat).forEach(s=>{if(cat[s].l.length)LIB[s]=cat[s].l});
 try{(await(await caches.open(CASSA)).keys()).forEach(r=>archivio.add(decodeURIComponent(r.url.split("/").pop())))}catch(e){}
 caricato=true;
 if(tab==="armadio"&&document.getElementById("avviso-foto"))mostra(true)}
avvio();
})();
