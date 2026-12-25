(()=>{
const st=document.createElement("style");
st.textContent=`
.foto.vera{padding:0;overflow:hidden}
.foto img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover;animation:appare .5s}
@keyframes appare{from{opacity:0}}
.provini{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0}
.provini button{border:0;padding:0;background:none}
.provini img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover}
.fonte{font-size:12px;opacity:.75;text-align:center}.fonte a{color:inherit}`;
document.head.append(st);

const EN={slip:"satin dress",skater:"dress",gala:"evening gown",tubino:"elegant dress",manica:"long dress",sirena:"gown",
camicia:"blouse",tee:"t-shirt",cami:"top fashion",corset:"corset",maglia:"sweater",bardot:"summer top",
mini:"skirt",pieghe:"pleated skirt",tutu:"tutu",matita:"skirt",lunga:"long skirt",ruota:"skirt",
regg:"bra",culotte:"lingerie",completo:"lingerie",body:"lingerie",vestaglia:"silk robe",giarretta:"garter",baby:"nightgown",
alte:"stockings",collant:"tights",corte:"socks",parigine:"socks",scalda:"leg warmers",
deco:"high heels",jane:"women shoes",plateau:"platform shoes",sandalo:"sandals",stivale:"boots",balle:"ballet shoes",sneaker:"sneakers",mule:"slippers",
collana:"necklace",perle:"pearl necklace",borsa:"handbag",clutch:"purse",orecchini:"earrings",guanti:"gloves",choker:"choker",fiocco:"ribbon bow",cerchietto:"headband",cappello:"hat",cintura:"belt",foulard:"scarf",occhiali:"sunglasses",anello:"ring",ventaglio:"hand fan",parrucca:"wig",
rossetto:"lipstick",smalto:"nail polish",profumo:"perfume",palette:"eyeshadow",vasetto:"face cream",tubo:"mascara",pennello:"makeup brush",crema:"hand cream",specchio:"mirror"};
const COLORI={r:"pink",f:"pink",c:"beige",b:"white",n:"black",o:"red",l:"purple",v:"purple",a:"white",d:"gold",g:"silver",z:"blue",m:"green",p:"orange",k:"brown",y:"yellow",u:"blue",e:"green",h:"red",s:"beige"};

const GIORNO=864e5;
let chiave="",cache={},errore="";
try{chiave=localStorage.getItem("rosahub-pixabay")||"";cache=JSON.parse(localStorage.getItem("rosahub-cache")||"{}")}catch(e){}
Object.keys(cache).forEach(k=>{if(Date.now()-cache[k].t>GIORNO)delete cache[k]});
function salvaCache(){
 try{localStorage.setItem("rosahub-cache",JSON.stringify(cache))}
 catch(e){try{localStorage.removeItem("rosahub-cache")}catch(x){}}}

let coda=Promise.resolve();
function chiedi(par){
 const id="v2"+new URLSearchParams(par).toString();
 if(cache[id])return Promise.resolve(cache[id].h);
 const p=coda.then(async()=>{
  if(cache[id])return cache[id].h;
  if(errore)throw new Error(errore);
  let r;
  try{r=await fetch("https://pixabay.com/api/?"+new URLSearchParams({key:chiave,image_type:"photo",safesearch:"false",per_page:"24",...par}))}
  catch(e){throw new Error("Connessione a Pixabay non riuscita.")}
  if(!r.ok){
   if(r.status===429){errore="Troppe richieste: riprova tra un minuto.";setTimeout(()=>{errore=""},6e4);throw new Error(errore)}
   if(par.id)return[];
   if([400,401,403].includes(r.status)){errore="Pixabay ha rifiutato la richiesta: controlla la chiave.";throw new Error(errore)}
   throw new Error("Pixabay non risponde (errore "+r.status+").")}
  const h=((await r.json()).hits||[]).map(x=>({id:x.id,u:x.webformatURL,p:x.pageURL,a:x.user,g:String(x.tags||"").toLowerCase()}));
  cache[id]={t:Date.now(),h};salvaCache();
  return h});
 coda=p.catch(()=>{}).then(()=>new Promise(ok=>setTimeout(ok,650)));
 return p}

async function risultati(n,c){
 const [f,col]=figura(n,c),g=EN[f]||"fashion",colore=COLORI[col]||"",trovate=[];
 for(const q of [colore+" "+g,g]){
  (await chiedi({q:q.trim()})).forEach(x=>{if(!trovate.some(y=>y.id===x.id))trovate.push(x)});
  if(trovate.length>=8)break}
 const parola=g.split(" ").pop().replace(/s$/,""),giuste=trovate.filter(x=>x.g.includes(parola));
 return giuste.length>=3?giuste:trovate}
const numero=t=>[...t].reduce((s,x)=>(s*31+x.charCodeAt(0))>>>0,7);
const nomeFoto=(n,c)=>c+"|"+n;
async function trovaFoto(n,c){
 const s=(dati.foto||{})[nomeFoto(n,c)];
 if(s===0)return null;
 if(s){const h=await chiedi({id:String(s)});if(h[0])return h[0]}
 const l=await risultati(n,c);
 return l.length?l[numero(n)%Math.min(l.length,14)]:null}
async function riempi(box,n,c){
 const h=await trovaFoto(n,c);
 if(!h||!box.isConnected)return h;
 const i=new Image();i.alt=n;
 i.onload=()=>{box.replaceChildren(i);box.classList.add("vera")};
 i.src=h.u;return h}
function fonte(padre,h){
 const p=el("p",h?"Foto di "+h.a+" su ":"Foto fornite da ","fonte",padre),a=el("a","Pixabay","",p);
 a.href=h&&String(h.p).startsWith("https://pixabay.com/")?h.p:"https://pixabay.com/";a.target="_blank";a.rel="noopener"}

const attesa=new WeakMap();
const occhio=new IntersectionObserver(v=>v.forEach(e=>{
 if(!e.isIntersecting)return;
 occhio.unobserve(e.target);
 const x=attesa.get(e.target);
 if(x)riempi(e.target,x.n,x.c).catch(avvisa)}),{rootMargin:"150px"});
function avvisa(e){
 const a=document.getElementById("avviso-foto");if(a)a.textContent=e.message}

const vetrina0=vetrina;
vetrina=function(padre,lista){
 vetrina0(padre,lista);
 if(!chiave)return;
 const g=[...padre.querySelectorAll(".vetrina")].pop();
 [...g.children].forEach((a,i)=>{const b=a.querySelector(".foto");attesa.set(b,lista[i]);occhio.observe(b)})};

const scheda0=scheda;
scheda=function(n,c){
 scheda0(n,c);
 if(!chiave)return;
 const box=app.querySelector(".grande"),credito=el("div");box.after(credito);
 riempi(box,n,c).then(h=>{if(h)fonte(credito,h)}).catch(e=>el("p",e.message,"fonte",credito));
 const scegli=id=>{
  dati.foto=dati.foto||{};
  if(id===null)delete dati.foto[nomeFoto(n,c)];else dati.foto[nomeFoto(n,c)]=id;
  salva();scheda(n,c)};
 const k=card("Cambia foto","Scegli tra le proposte o cerca con parole tue.");
 const q=el("input","","",k);q.type="search";q.placeholder="Es. vestito raso rosa";q.setAttribute("aria-label","Cerca una foto");
 const zona=el("div");
 const mostraProvini=async lavoro=>{
  zona.textContent="Cerco…";
  try{
   const l=await lavoro();zona.replaceChildren();
   if(!l.length)return el("p","Nessuna foto trovata. Prova con parole più semplici.","",zona);
   const g=el("div","","provini",zona);
   l.slice(0,18).forEach((h,i)=>{
    const b=el("button","","",g,()=>scegli(h.id)),m=el("img","","",b);
    m.src=h.u;m.alt="Proposta "+(i+1);m.loading="lazy"});
   fonte(zona)
  }catch(e){zona.textContent=e.message}};
 const cercaFoto=()=>{const t=q.value.trim().slice(0,90);mostraProvini(()=>t?chiedi({q:t,lang:"it"}):risultati(n,c))};
 q.onkeydown=e=>{if(e.key==="Enter")cercaFoto()};
 el("button","Mostra proposte","btn",k,cercaFoto);
 k.append(zona);
 el("button","Usa l'illustrazione","link",k,()=>scegli(0));
 el("button","Scelta automatica","link",k,()=>scegli(null))};

function cartaChiave(){
 const c=card("Attiva le foto","Incolla la tua chiave gratuita di Pixabay. Resta salvata solo su questo dispositivo.");
 const i=el("input","","",c);i.placeholder="Chiave API";i.value=chiave;i.autocomplete="off";i.autocapitalize="off";i.spellcheck=false;i.setAttribute("aria-label","Chiave API di Pixabay");
 el("button","Salva la chiave","btn",c,()=>{
  chiave=i.value.trim();errore="";
  try{localStorage.setItem("rosahub-pixabay",chiave)}catch(e){alert("Salvataggio non riuscito")}
  mostra()});
 return c}

const armadio0=pagine.armadio;
pagine.armadio=function(){
 armadio0();
 if(!chiave){app.insertBefore(cartaChiave(),app.children[1]);return}
 const a=el("p","","fonte");a.id="avviso-foto";app.insertBefore(a,app.children[1]);
 fonte(app);
 const b=el("button","Modifica la chiave delle foto","link",app,()=>{b.replaceWith(cartaChiave())})};
mostra();
})();
