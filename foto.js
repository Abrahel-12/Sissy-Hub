(()=>{
const st=document.createElement("style");
st.textContent=`
.foto.vera{padding:12px;background:#fff}
.foto img,.provini img{display:block;width:100%;aspect-ratio:4/5;object-fit:contain;background:#fff}
.foto.mia{padding:0}.foto.mia img{object-fit:cover}
.provini{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0}
.provini button{border:1px solid var(--filo);padding:4px;background:#fff}
.fonte{font-size:12px;opacity:.75;text-align:center}
.originale{font:italic 17px/1.45 Didot,Georgia,serif;text-align:center}`;
document.head.append(st);

// forma: ricerca :: parole che identificano il tipo di prodotto
const TIPI={slip:"slip dress::dress|gown|chemise",skater:"skater dress::dress",gala:"evening gown::gown|dress",tubino:"pencil dress::dress",manica:"long sleeve dress::dress",sirena:"mermaid gown::gown|dress",
camicia:"blouse::blouse|shirt",tee:"t-shirt::t-?shirt|\\btee\\b",cami:"camisole top::cami|tank|\\btop\\b",corset:"corset::corset|bustier",maglia:"sweater::sweater|cardigan|pullover|jumper",bardot:"off shoulder top::off.?(the.?)?shoulder|bardot|crop",
mini:"mini skirt::skirt",pieghe:"pleated skirt::skirt",tutu:"tulle skirt::tutu|tulle|skirt",matita:"pencil skirt::skirt",lunga:"maxi skirt::skirt",ruota:"midi skirt::skirt",
regg:"bra::\\bbras?\\b|bralette",culotte:"panties::pant(y|ies)|briefs?\\b|knickers|thong",completo:"lingerie set::lingerie|\\bbras?\\b|intimate",body:"lace bodysuit::bodysuit|teddy|\\bbody\\b",vestaglia:"robe::robe|kimono",giarretta:"garter belt::garter|suspender",baby:"babydoll nightgown::babydoll|nightgown|nightie|chemise|negligee",
alte:"thigh high stockings::stocking|thigh.?high|hold.?up",collant:"tights::tights|pantyhose",corte:"ankle socks::socks?\\b",parigine:"knee high socks::socks?\\b",scalda:"leg warmers::leg.?warmer",
deco:"pumps::pumps?\\b|heels?\\b|stiletto",jane:"mary jane shoes::mary.?jane",plateau:"platform pumps::platform",sandalo:"heeled sandals::sandal",stivale:"boots::boots?\\b",balle:"ballet flats::ballet|flats?\\b|ballerina",sneaker:"sneakers::sneaker|trainer",mule:"mules slippers::mules?\\b|slipper",
collana:"pendant necklace::necklace|pendant",perle:"pearl necklace::pearl",borsa:"handbag::bags?\\b|handbag|satchel|tote|purse",clutch:"clutch::clutch|evening bag",orecchini:"earrings::earring",guanti:"gloves::glove",choker:"choker::choker",fiocco:"hair bow::\\bbow\\b",cerchietto:"headband::headband",cappello:"hat::\\bhats?\\b|fedora",cintura:"belt::\\bbelts?\\b",foulard:"scarf::scar(f|ves)|bandana",occhiali:"sunglasses::sunglass",anello:"ring::\\brings?\\b",ventaglio:"hand fan::\\bfan\\b",parrucca:"wig::\\bwigs?\\b",
rossetto:"lipstick::lipstick|lip balm|lip colou?r",smalto:"nail polish::nail (polish|lacquer|colou?r|varnish)",profumo:"perfume::perfume|parfum|fragrance|eau de",palette:"eyeshadow palette::palette|eye.?shadow",vasetto:"face cream::cream|butter|scrub|mask|balm|powder",tubo:"mascara::mascara|gloss|liner|concealer",pennello:"makeup brush::brush",crema:"hand cream::cream|lotion|foundation|primer|gel",specchio:"mirror::mirror"};
const LIBERI=["profumo","palette","vasetto","tubo","pennello","crema","specchio"];
const TINTE={r:"pink::pink|blush|\\brose\\b",f:"fuchsia::fuchsia|hot pink|magenta|pink",c:"blush::blush|nude|beige|champagne|dusty|pale pink",b:"white::white|ivory",n:"black::black|noir",o:"red::\\bred\\b|scarlet|crimson|rouge",l:"lilac::lilac|lavender|purple|violet|wisteria",v:"purple::purple|violet|plum",a:"ivory::ivory|cream|off.?white|beige",d:"gold::gold",g:"silver::silver|metallic|gr[ae]y",z:"light blue::blue|aqua|turquoise",m:"mint::mint|green|aqua",p:"peach::peach|coral|apricot|orange",k:"brown::brown|tan\\b|camel|cognac|leopard|tortoise",y:"yellow::yellow|blonde?|gold",u:"navy::navy|blue",e:"green::green|emerald",h:"burgundy::burgundy|bordeaux|wine|maroon|oxblood|dark red",s:"nude::nude|beige|\\btan\\b|natural|skin",x:"grey::gr[ae]y"};
const PAROLE=[[/fucsia|fuxia/,"f"],[/cipria/,"c"],[/bordeaux|vino|amaranto/,"h"],[/rosa|confetto/,"r"],[/bianc/,"b"],[/ner[oaei]\b/,"n"],[/ross[oaei]/,"o"],[/lilla|lavanda|glicine/,"l"],[/viola/,"v"],[/avorio|panna/,"a"],[/oro\b|dorat/,"d"],[/argent/,"g"],[/celest|azzurr/,"z"],[/menta/,"m"],[/pesca|corallo|arancio/,"p"],[/marron|cuoio/,"k"],[/giall|biond/,"y"],[/blu\b/,"u"],[/verde|smeraldo/,"e"],[/nud[oaei]|beige|sabbia/,"s"],[/grigi/,"x"]];
const DETTAGLI=[[/pizzo|macram|sangallo/,"lace"],[/raso|satin/,"satin"],[/seta/,"silk"],[/vellut/,"velvet"],[/paillettes|lam[eé]/,"sequin"],[/pois|plumetis/,"polka dot","polka|\\bdots?\\b|dotted"],[/righe|rigat|gessat|marinar/,"striped","strip"],[/fior|floreal|margherit/,"floral","floral|flower|rose print"],[/vichy|quadrett/i,"gingham","gingham|check"],[/scozzes|kilt/,"plaid","plaid|tartan|check"],[/leopard|maculat|animalier/,"leopard"],[/similpelle|in pelle|cuoio/,"leather"],[/vernice/,"patent"],[/strass|cristall|gioiello/,"crystal","crystal|rhinestone|jewel|embellish"],[/glitter|brillant|scintill|luccic/,"glitter","glitter|sparkl|shimmer|sequin"],[/tulle/,"tulle"],[/chiffon/,"chiffon"],[/mohair/,"mohair"],[/lana\b/,"wool"],[/rete/,"fishnet"],[/trasparent|velat/,"sheer"],[/piumett|piume/,"feather"],[/ricam/,"embroidered","embroid"],[/paglia/,"straw"],[/opac/,"matte"],[/seamless|invisibile/,"seamless"],[/ginocchio/,"knee"],[/cat-eye/,"cat eye","cat.?eye"],[/pendente|goccia/,"drop","drop|pendant|dangle"],[/vaniglia/,"vanilla"],[/iris/,"iris"],[/gelsomino/,"jasmine"],[/muschio/,"musk"],[/alla rosa/,"rose"],[/mascara/,"mascara"],[/gloss/,"lip gloss","gloss"],[/eyeliner/,"eyeliner","liner"],[/correttore/,"concealer"],[/karit/,"shea butter","shea|butter"],[/scrub/,"lip scrub","scrub"],[/argilla/,"clay mask","clay|mask"],[/fondotinta/,"foundation"],[/primer/,"primer"]];
const ABB="dress|gown|skirt|\\btops?\\b|blouse|sweater|pants\\b|jean|coat|jacket|jumpsuit|swim|bikini",SCA="shoe|pump|sandal|boot|heel|flats|sneaker|slipper|loafer|clog|oxford",ACC="bag|clutch|wallet|jewel|earring|necklace|bracelet|\\brings?\\b|\\bhats?\\b|belt|scar[fv]|sunglass|watch|glove",BEA="makeup|polish|fragrance|lipstick|skincare|cosmetic|mascara",CASA="decor|furnitur|\\bhome\\b|lighting|\\bart\\b|pillow|\\brugs?\\b";
const FUORI={Abiti:[SCA,ACC,BEA,CASA,"skirt|pants\\b|jean|\\btops?\\b|swim"],Top:[SCA,ACC,BEA,CASA,"dress|skirt|pants\\b|jean|swim|bikini"],Gonne:[SCA,ACC,BEA,CASA,"dress|\\btops?\\b|jean|swim"],Lingerie:[SCA,ACC,BEA,CASA,"swim|bikini|pants\\b|jean|coat"],Calze:[SCA,ACC,BEA,CASA,"dress|skirt|swim"],Scarpe:[ABB,ACC,BEA,CASA,"sock|hosiery"],Accessori:[SCA,ABB,BEA,CASA],Beauty:[SCA,ABB,ACC]};
Object.keys(FUORI).forEach(k=>FUORI[k]=new RegExp(FUORI[k].join("|")));
const VIETATE=/child|\bkids?\b|\bbab(y|ies)\b(?!.?doll)|toddler|infant|teen|\bgirls?'?\b|\bboys?'?\b|\bmen'?s?\b|\bdolls?\b|costume jewelry box/;

function analizza(n,c){
 const testo=n.toLowerCase(),[f,colK,fan]=figura(n,c),nota=(LIB[c]||[]).some(x=>x.n===n);
 const [cerca,tipo]=(TIPI[f]||"fashion::.").split("::");
 let k=colK;
 if(!nota){const p=PAROLE.find(x=>x[0].test(testo));if(p)k=p[1]}
 const [tinta,colore]=(TINTE[k]||TINTE.b).split("::");
 const det=DETTAGLI.filter(d=>d[0].test(testo)).map(d=>[d[1],new RegExp(d[2]||d[1])]);
 if(nota&&fan==="z"&&!det.some(d=>d[0]==="lace"))det.push(["lace",/lace/]);
 return{c,cerca,tipo:new RegExp(tipo),tinta,colore:new RegExp(colore),libero:LIBERI.includes(f),det}}
function voto(x,a){
 const cat=x.c,t=x.t,tutto=cat+" "+t;
 if(VIETATE.test(tutto)||(FUORI[a.c]&&FUORI[a.c].test(cat)))return -1;
 const inCat=a.tipo.test(cat),inTesto=a.tipo.test(t);
 if(!inCat&&!inTesto)return -1;
 const tinta=a.colore.test(t);
 if(!tinta&&!a.libero)return -1;
 let v=(inCat?5:0)+(inTesto?3:0)+(tinta?4:0);
 a.det.forEach(d=>{if(d[1].test(tutto))v+=4});
 a.cerca.split(" ").forEach(p=>{if(tutto.includes(p))v+=1});
 return v-Math.min(2,t.length/90)}

const API="https://datasets-server.huggingface.co/",DS="dataset=Marqo%2Fpolyvore&config=default&split=data";
const pausa=ms=>new Promise(ok=>setTimeout(ok,ms));
const corsie=[Promise.resolve(),Promise.resolve(),Promise.resolve()];let giro=0;
function prendi(url){
 const i=giro++%corsie.length;
 const p=corsie[i].then(async()=>{
  for(let n=0;n<4;n++){
   let r=null;
   try{r=await fetch(API+url)}catch(e){}
   if(r&&r.ok)return r.json();
   if(r&&r.status<500&&r.status!==429)throw new Error("Il catalogo ha risposto con errore "+r.status+".");
   if(n<3)await pausa(2500*(n+1))}
  throw new Error("Il catalogo non risponde. Riprova tra qualche minuto.")});
 corsie[i]=p.catch(()=>{}).then(()=>pausa(250));
 return p}
const leggiRiga=r=>({i:r.row_idx,id:r.row.item_ID,u:(r.row.image||{}).src,c:String(r.row.category||"").toLowerCase(),t:String(r.row.text||"").toLowerCase(),q:Date.now()});
const ricerche=new Map();
function cercaCatalogo(q){
 if(!ricerche.has(q)){
  const p=prendi("search?"+DS+"&query="+encodeURIComponent(q)+"&offset=0&length=100").then(j=>(j.rows||[]).map(leggiRiga).filter(x=>x.u));
  p.catch(()=>ricerche.delete(q));ricerche.set(q,p)}
 return ricerche.get(q)}
async function classifica(n,c){
 const a=analizza(n,c),visti=new Set(),tutti=[];
 const aggiungi=l=>l.forEach(x=>{if(visti.has(x.id))return;visti.add(x.id);const v=voto(x,a);if(v>=0)tutti.push({v,x})});
 const base=a.libero?a.cerca:a.tinta+" "+a.cerca,ricca=[a.libero?"":a.tinta,...a.det.slice(0,2).map(d=>d[0]),a.cerca].filter(Boolean).join(" ");
 aggiungi(await cercaCatalogo(ricca));
 if(tutti.length<6&&ricca!==base)aggiungi(await cercaCatalogo(base));
 return tutti.sort((p,q)=>q.v-p.v).map(o=>o.x)}

// Abbinamenti salvati: le foto restano le stesse
let abb={};
try{abb=JSON.parse(localStorage.getItem("rosahub-catalogo")||"{}");localStorage.removeItem("rosahub-cache")}catch(e){}
function salvaAbb(){try{localStorage.setItem("rosahub-catalogo",JSON.stringify(abb))}catch(e){}}
const nome=(n,c)=>c+"|"+n;
function fresca(x){const m=/[?&]Expires=(\d+)/.exec(x.u);return m?m[1]*1000>Date.now()+6e4:Date.now()-x.q<18e5}
async function trova(n,c){
 const k=nome(n,c);
 if((dati.scelte||{})[k]===0)return null;
 const x=abb[k];
 if(x){
  if(fresca(x))return x;
  const r=((await prendi("rows?"+DS+"&offset="+x.i+"&length=1")).rows||[]).map(leggiRiga)[0];
  if(r&&r.id===x.id&&r.u){abb[k]=r;salvaAbb();return r}
  delete abb[k]}
 const l=await classifica(n,c),usate=new Set(Object.values(abb).map(y=>y.id));
 const scelta=l.find(y=>!usate.has(y.id))||null;
 if(scelta){abb[k]=scelta;salvaAbb()}
 return scelta}

// Foto personali già salvate sul dispositivo
const mie=new Map();
const db=new Promise((ok,no)=>{
 const r=indexedDB.open("rosahub-foto",1);
 r.onupgradeneeded=()=>r.result.createObjectStore("f");
 r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
db.catch(()=>{});
async function scrivi(k,v){
 const d=await db;
 await new Promise((ok,no)=>{
  const t=d.transaction("f","readwrite"),s=t.objectStore("f");
  if(v)s.put(v,k);else s.delete(k);
  t.oncomplete=()=>ok();t.onerror=t.onabort=()=>no(t.error)});
 if(v)mie.set(k,v);else mie.delete(k)}
async function leggiMie(){
 const d=await db;
 if(!dati.ok){d.transaction("f","readwrite").objectStore("f").clear();return}
 await new Promise((ok,no)=>{
  const r=d.transaction("f").objectStore("f").openCursor();
  r.onsuccess=()=>{const c=r.result;if(c){mie.set(c.key,c.value);c.continue()}else ok()};
  r.onerror=()=>no(r.error)})}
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

function mettiImmagine(box,src,n,mia){
 const i=new Image();i.alt=n;
 i.onload=()=>{box.replaceChildren(i);box.classList.add("vera");box.classList.toggle("mia",!!mia)};i.src=src}
function avvisa(e){const a=document.getElementById("avviso-foto");if(a)a.textContent=e.message}
const attesa=new WeakMap();
const occhio=new IntersectionObserver(v=>v.forEach(async e=>{
 if(!e.isIntersecting)return;
 occhio.unobserve(e.target);
 const x=attesa.get(e.target);
 try{const h=x&&await trova(x.n,x.c);if(h&&e.target.isConnected)mettiImmagine(e.target,h.u,x.n)}catch(err){avvisa(err)}}),{rootMargin:"250px"});

const vetrina0=vetrina;
vetrina=function(padre,lista){
 vetrina0(padre,lista);
 const g=[...padre.querySelectorAll(".vetrina")].pop();
 [...g.children].forEach((a,i)=>{
  const b=a.querySelector(".foto"),x=lista[i],m=mie.get(nome(x.n,x.c));
  if(m)mettiImmagine(b,m,x.n,true);else{attesa.set(b,x);occhio.observe(b)}})};

const scheda0=scheda;
scheda=function(n,c){
 scheda0(n,c);
 const k=nome(n,c),box=app.querySelector(".grande"),info=el("div");box.after(info);
 if(mie.has(k))mettiImmagine(box,mie.get(k),n,true);
 else trova(n,c).then(h=>{
  if(!h)return;
  if(box.isConnected)mettiImmagine(box,h.u,n);
  el("p","«"+h.t+"»","originale",info);
  el("p","Descrizione originale · Catalogo Polyvore","fonte",info)
 }).catch(e=>el("p",e.message,"fonte",info));
 const scegli=x=>{
  dati.scelte=dati.scelte||{};
  if(x){abb[k]=x;salvaAbb();delete dati.scelte[k]}else dati.scelte[k]=0;
  salva();scheda(n,c)};
 const p=card("Alternative","Altri prodotti simili a questa descrizione.");
 if(!mie.has(k)){
  const zona=el("div");
  el("button","Mostra alternative","btn",p,async()=>{
   zona.textContent="Cerco nel catalogo…";
   try{
    const l=await classifica(n,c);zona.replaceChildren();
    if(!l.length)return el("p","Nessun prodotto abbastanza simile.","",zona);
    const g=el("div","","provini",zona);
    l.slice(0,24).forEach(x=>{const b=el("button","","",g,()=>scegli(x)),i=el("img","","",b);i.src=x.u;i.alt=x.t;i.loading="lazy"})
   }catch(e){zona.textContent=e.message}});
  p.append(zona);
  el("button","Usa l'illustrazione","link",p,()=>scegli(null))}
 el("small","Oppure una foto tua, salvata solo sul telefono:","",p);
 const f=el("input","","",p);f.type="file";f.accept="image/*";f.setAttribute("aria-label","Scegli una tua foto");
 f.onchange=async()=>{
  if(!f.files[0])return;
  try{await scrivi(k,await riduci(f.files[0]));scheda(n,c)}catch(e){alert("Non riesco a usare questa foto.")}};
 if(mie.has(k))el("button","Rimuovi la mia foto","link",p,async()=>{
  try{await scrivi(k,null);scheda(n,c)}catch(e){alert("Rimozione non riuscita")}})};

const armadio0=pagine.armadio;
pagine.armadio=function(){
 armadio0();
 const a=el("p","","fonte");a.id="avviso-foto";app.insertBefore(a,app.children[1]);
 el("p","Foto: catalogo Polyvore, tramite Hugging Face","fonte");
 el("button","Ricalcola tutti gli abbinamenti","link",app,()=>{
  if(!confirm("Cercare di nuovo tutte le foto?"))return;
  abb={};salvaAbb();ricerche.clear();mostra()})};
leggiMie().catch(()=>{}).then(()=>mostra());
})();
