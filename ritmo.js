(()=>{
const st=document.createElement("style");
st.textContent=`
.palco{position:fixed;inset:0;z-index:50;background:#14060d;color:#fff;overflow:hidden}
.palco img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .7s}
.palco img.su{opacity:1}
.palco:after{content:"";position:absolute;inset:0;background:linear-gradient(#14060dcc,transparent 22%,transparent 62%,#14060df2);pointer-events:none}
.palco>div{position:absolute;left:0;right:0;z-index:2;text-align:center;padding:0 24px}
.palco .alto{top:calc(18px + env(safe-area-inset-top));font-size:14px}
.palco .basso{bottom:calc(22px + env(safe-area-inset-bottom))}
.palco .frase{font:italic 25px/1.3 Didot,Georgia,serif;margin-bottom:14px;text-shadow:0 1px 8px #000}
.palco .battito{width:58px;height:58px;margin:0 auto 14px;border-radius:50%;border:1px solid #f1d9b8;background:#e0558f;display:grid;place-items:center;font-weight:600}
.palco .riga2{display:flex;gap:10px}
.palco .riga2 button{flex:1;margin:0;color:#fff;border-color:#fff8;background:#14060d99}
.campo{display:block;margin-bottom:14px}.campo b{float:right;color:var(--acc)}
.campo input[type=range]{padding:0;border:0;background:none;accent-color:var(--acc);margin:6px 0 0}
.fase{display:flex;gap:8px;align-items:center}.fase input{margin-bottom:8px}`;
document.head.append(st);

const MODI={
cost:["Costante","Una sola velocità."],
cresc:["Crescendo","Parte lento e accelera fino alla fine."],
onde:["Onde","Sale e scende ogni minuto."],
caso:["Imprevedibile","Cambia ogni 15 secondi, decide Madame."],
stop:["Fermati e riparti","40 secondi di ritmo, 15 di attesa."],
mio:["Personalizzato","Le tue fasi, ripetute in ordine."]};
const SUONI={legno:"Legno",clic:"Clic",campana:"Campana",cuore:"Cuore"};
const FRASI_ON=["Segui il ritmo.","Schiena dritta, principessa.","Non correre avanti.","Brava, così.","Respira piano.","Guarda e prendi ispirazione.","Decide Madame, non tu."];
const FRASI_OFF=["Fermati.","Mani ferme.","Aspetta il permesso.","Resisti."];
const VERDETTI=["Non oggi. Madame ti vuole in attesa.","Permesso concesso, con gratitudine.","Aspetta fino a domani.","Prima un inchino, poi chiedi di nuovo.","Hai resistito bene. Resta così."];
const base=()=>({b:70,m:130,modo:"cost",suono:"legno",vol:70,min:10,ogni:5,acc:4,fasi:[{b:60,s:30},{b:90,s:30},{b:0,s:15}],mie:true,cat:true,ver:true});
function conf(){const d=dati.ritmo=dati.ritmo||{},b=base();Object.keys(b).forEach(k=>{if(!(k in d))d[k]=b[k]});return d}

// Foto personali, solo su questo dispositivo
const db=new Promise((ok,no)=>{
 const r=indexedDB.open("rosahub-ritmo",1);
 r.onupgradeneeded=()=>r.result.createObjectStore("i",{autoIncrement:true});
 r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
db.catch(()=>{});
async function usa(scrivi,fai){
 const d=await db;
 return new Promise((ok,no)=>{
  const t=d.transaction("i",scrivi?"readwrite":"readonly"),q=fai(t.objectStore("i"));
  t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no(t.error)})}
function riduci(file){
 return new Promise((ok,no)=>{
  const u=URL.createObjectURL(file),i=new Image();
  i.onload=()=>{
   const s=Math.min(1,1400/Math.max(i.width,i.height)),c=document.createElement("canvas");
   c.width=Math.round(i.width*s);c.height=Math.round(i.height*s);
   c.getContext("2d").drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);
   c.toBlob(b=>b?ok(b):no(new Error("Conversione non riuscita")),"image/jpeg",.85)};
  i.onerror=()=>{URL.revokeObjectURL(u);no(new Error("Immagine non leggibile"))};
  i.src=u})}
function mescola(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
async function raccogli(c){
 const l=[],daLiberare=[];
 if(c.mie)try{(await usa(false,s=>s.getAll())).forEach(b=>{const u=URL.createObjectURL(b);daLiberare.push(u);l.push(u)})}catch(e){}
 if(c.cat)try{
  const salvate=new Set((await(await caches.open("rosahub-img")).keys()).map(r=>r.url));
  ["Lingerie","Calze"].forEach(s=>(LIB[s]||[]).forEach(x=>{
   if(!x.id)return;
   const u=new URL("foto-cat/"+encodeURIComponent(x.id),location.href).href;
   if(salvate.has(u))l.push(u)}))}catch(e){}
 return{l:mescola(l),daLiberare}}

// Velocità in un dato secondo: 0 significa pausa
function velocita(c,t,durata,sorte){
 const su=Math.max(c.b,c.m);
 if(c.modo==="cresc")return c.b+(su-c.b)*Math.min(1,t/durata);
 if(c.modo==="onde")return c.b+(su-c.b)*(.5-.5*Math.cos(t/60*2*Math.PI));
 if(c.modo==="caso"){
  const k=Math.floor(t/15);
  if(!(k in sorte))sorte[k]=k&&sorte[k-1]!==0&&Math.random()<.18?0:c.b+Math.random()*(su-c.b);
  return sorte[k]}
 if(c.modo==="stop"){const k=Math.floor(t/55);return t%55<40?Math.min(su,c.b+k*8):0}
 if(c.modo==="mio"){
  const tot=c.fasi.reduce((n,f)=>n+f.s,0);let r=t%tot;
  for(const f of c.fasi){if(r<f.s)return f.b;r-=f.s}}
 return c.b}

let ac=null;
function nota(c,uscita,quando,forte){
 const colpo=(tipo,hz,dur,vol,dopo)=>{
  const o=ac.createOscillator(),g=ac.createGain(),q=quando+(dopo||0);
  o.type=tipo;o.frequency.setValueAtTime(hz,q);
  g.gain.setValueAtTime(.0001,q);g.gain.exponentialRampToValueAtTime(vol,q+.004);
  g.gain.exponentialRampToValueAtTime(.0001,q+dur);
  o.connect(g).connect(uscita);o.start(q);o.stop(q+dur+.03)};
 if(c.suono==="clic")colpo("square",forte?1700:1200,.035,.35);
 else if(c.suono==="campana")colpo("sine",forte?1320:990,.45,.6);
 else if(c.suono==="cuore"){colpo("sine",forte?95:80,.16,1);colpo("sine",70,.14,.7,.14)}
 else colpo("triangle",forte?980:700,.08,.9)}

async function avvia(extra){
 const c={...conf(),fasi:conf().fasi.map(f=>({...f})),...(extra&&extra.modo?extra:{})};
 if(c.modo==="mio"&&!c.fasi.some(f=>f.b>0))return alert("Aggiungi almeno una fase con una velocità.");
 // L'audio va sbloccato subito, mentre il tocco è ancora valido
 try{
  if(navigator.audioSession)navigator.audioSession.type="playback";
  if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();
  ac.resume()}catch(e){return alert("Audio non disponibile su questo dispositivo.")}
 const uscita=ac.createGain();uscita.gain.value=c.vol/100;uscita.connect(ac.destination);

 const p=el("section","","palco",document.body);p.setAttribute("role","dialog");p.setAttribute("aria-label","Sessione in corso");
 const foto=[el("img","","",p),el("img","","",p)];foto.forEach(i=>i.alt="");
 const alto=el("div","","alto",p),basso=el("div","","basso",p);
 const frase=el("div","Preparati…","frase",basso),bat=el("div","","battito",basso),tasti=el("div","","riga2",basso);
 const pausaB=el("button","Pausa","vuoto",tasti,()=>inPausa?riprendi():ferma());
 el("button","Termina","vuoto",tasti,()=>chiudi(false));
 el("button","Safeword","vuoto",tasti,()=>chiudi(false,true));

 const {l,daLiberare}=await raccogli(c);
 if(!l.length)alto.textContent="Nessuna foto disponibile: solo ritmo";
 const durata=c.min*60,sorte={},t0=ac.currentTime+1.5;
 let prossimo=t0,colpi=0,ultima=-1,davanti=0,inPausa=false,finita=false,sveglia=null,ultimaFase=null,cambioFrase=0;
 const blocca=async()=>{try{sveglia=await navigator.wakeLock.request("screen")}catch(e){}};blocca();
 function mostraFoto(n){
  if(!l.length)return;
  const i=foto[1-davanti];
  i.onload=()=>{if(finita)return;foto[davanti].classList.remove("su");davanti=1-davanti;i.classList.add("su")};
  i.src=l[n%l.length]}
 function passo(){
  if(inPausa||finita)return;
  const ora=ac.currentTime,t=ora-t0;
  if(t>=durata)return chiudi(true);
  while(prossimo<ora+.12){
   const v=velocita(c,Math.max(0,prossimo-t0),durata,sorte);
   if(!v){prossimo+=.1;continue}
   nota(c,uscita,prossimo,c.acc>1&&colpi%c.acc===0);colpi++;
   setTimeout(()=>{if(!finita&&!inPausa&&bat.animate)bat.animate([{transform:"scale(1.25)"},{transform:"scale(1)"}],{duration:180})},Math.max(0,(prossimo-ora)*1000));
   prossimo+=60/v}
  if(t<0)return;
  const v=velocita(c,t,durata,sorte),attiva=v>0;
  bat.textContent=attiva?Math.round(v):"—";
  if(attiva!==ultimaFase||t>cambioFrase){ultimaFase=attiva;cambioFrase=t+12;frase.textContent=caso(attiva?c.frasi||FRASI_ON:FRASI_OFF)}
  const r=Math.ceil(durata-t);
  if(l.length||t>4)alto.textContent=Math.floor(r/60)+":"+String(r%60).padStart(2,"0");
  const n=Math.floor(t/c.ogni);if(n!==ultima){ultima=n;mostraFoto(n)}}
 const orologio=setInterval(passo,25);
 function ferma(){inPausa=true;ac.suspend();pausaB.textContent="Riprendi";frase.textContent="In pausa"}
 function riprendi(){inPausa=false;cambioFrase=0;ac.resume();pausaB.textContent="Pausa";blocca()}
 const nascosta=()=>{if(document.hidden&&!inPausa&&!finita)ferma()};
 document.addEventListener("visibilitychange",nascosta);
 function chiudi(completa,safe){
  if(finita)return;finita=true;
  clearInterval(orologio);document.removeEventListener("visibilitychange",nascosta);
  uscita.disconnect();if(sveglia)sveglia.release().catch(()=>{});
  p.remove();daLiberare.forEach(u=>URL.revokeObjectURL(u));
  if(safe)return coccole();
  if(!completa)return c.torna?c.torna():apri();
  if(c.finito){pulisci();testa("Sessione finita",c.verdetto,"madame");const k=card("Prenditi un momento","Respira, bevi un po' d'acqua e mettiti comoda.");el("button","Segna il giorno come fatto","btn",k,c.finito);el("button","Non ancora","link",k,c.torna);return}
  dati.obb++;salva();petali();pulisci();
  testa("Sessione finita",c.ver?caso(VERDETTI):"Sei stata bravissima.","madame",true);
  const k=card("Prenditi un momento","Respira, bevi un po' d'acqua e mettiti comoda.");
  el("button","Un'altra sessione","btn",k,apri)}}

function cursore(padre,testo,chiave,min,max,passo,unita){
 const c=conf(),b=el("label","","campo",padre);b.append(testo);
 const v=el("b",c[chiave]+unita,"",b),i=el("input","","",b);
 i.type="range";i.min=min;i.max=max;i.step=passo;i.value=c[chiave];
 i.oninput=()=>{c[chiave]=+i.value;v.textContent=i.value+unita};i.onchange=salva}
function apri(resta){
 const y=resta===true?scrollY:0,c=conf(),ridisegna=()=>{salva();apri(true)};
 pulisci();testa("Orgasm Diet","Il ritmo lo decide Madame.","madame",true);
 let k=card("Ritmo",MODI[c.modo][1]);
 scelte(k,Object.entries(MODI).map(([id,m])=>[id,m[0]]),x=>x===c.modo,x=>{c.modo=x;ridisegna()});
 if(c.modo!=="mio")cursore(k,c.modo==="cost"?"Velocità":"Velocità minima","b",30,200,1," bpm");
 if(!["cost","mio"].includes(c.modo))cursore(k,"Velocità massima","m",30,200,1," bpm");
 if(c.modo==="mio"){
  el("p","Velocità (0 = pausa) e durata in secondi:","",k);
  c.fasi.forEach((f,i)=>{
   const r=el("div","","fase",k);
   [["b",0,200,"Velocità"],["s",5,600,"Secondi"]].forEach(([z,mi,ma,t])=>{
    const n=el("input","","",r);n.type="number";n.inputMode="numeric";n.min=mi;n.max=ma;n.value=f[z];n.setAttribute("aria-label",t+" fase "+(i+1));
    n.onchange=()=>{
     let v=Math.min(ma,Math.max(mi,Math.round(+n.value)||mi));
     if(z==="b"&&v>0&&v<30)v=30;
     f[z]=v;n.value=v;salva()}});
   if(c.fasi.length>1)el("button","Togli","link",r,()=>{c.fasi.splice(i,1);ridisegna()})});
  if(c.fasi.length<12)el("button","+ Aggiungi fase","link",k,()=>{c.fasi.push({b:80,s:30});ridisegna()})}
 cursore(k,"Durata","min",1,60,1," min");

 k=card("Suono");
 scelte(k,Object.entries(SUONI),x=>x===c.suono,x=>{c.suono=x;ridisegna()});
 cursore(k,"Volume","vol",5,100,5,"%");
 el("p","Accento:","",k);
 scelte(k,[[1,"Nessuno"],[2,"Ogni 2"],[3,"Ogni 3"],[4,"Ogni 4"]],x=>x===c.acc,x=>{c.acc=x;ridisegna()});

 k=card("Immagini");
 cursore(k,"Cambia ogni","ogni",2,30,1," s");
 scelte(k,[["mie","Le mie foto"],["cat","Dall'Armadio"]],x=>c[x],x=>{c[x]=!c[x];ridisegna()});
 const conta=el("p","","",k);conta.setAttribute("role","status");
 const quante=()=>usa(false,s=>s.count()).then(n=>{conta.textContent=n+(n===1?" foto tua":" foto tue")+" su questo telefono"}).catch(()=>{conta.textContent="Archivio foto non disponibile"});
 quante();
 el("small","Aggiungi foto, anche molte insieme. Solo persone adulte.","",k);
 const f=el("input","","",k);f.type="file";f.accept="image/*";f.multiple=true;f.setAttribute("aria-label","Aggiungi foto");
 f.onchange=async()=>{
  const l=[...f.files];let ok=0;f.disabled=true;
  for(let i=0;i<l.length;i++){
   conta.textContent="Salvo "+(i+1)+" di "+l.length+"…";
   try{const b=await riduci(l[i]);await usa(true,s=>s.add(b));ok++}catch(e){}}
  f.disabled=false;f.value="";
  if(ok<l.length)alert((l.length-ok)+" foto non salvate.");
  quante()};
 el("button","Elimina le mie foto","link",k,async()=>{
  if(!confirm("Eliminare tutte le foto di questa sezione?"))return;
  try{await usa(true,s=>s.clear())}catch(e){alert("Eliminazione non riuscita")}quante()});

 k=card("Finale");
 scelte(k,[[true,"Decide Madame"],[false,"Nessun verdetto"]],x=>x===c.ver,x=>{c.ver=x;ridisegna()});
 el("p","Fermati se senti dolore o fastidio. La safeword chiude tutto subito.","",k);
 el("button","Inizia la sessione","btn",k,avvia);
 if(resta===true){app.className="fermo";scrollTo(0,y)}}

window.RITMO={avvia};
const madame0=pagine.madame;
pagine.madame=function(){
 madame0();
 if(!dati.mad)return;
 const k=card("Orgasm Diet","Metronomo, immagini e attesa. Il ritmo lo scegli tu, il finale no.");
 el("button","Apri","btn",k,()=>apri());
 app.insertBefore(k,app.children[1])};
mostra();
 // Esplora Pixabay e aggiungi le foto scelte
const st2=document.createElement("style");
st2.textContent=`
.esplora{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:18px 0}
.esplora button{position:relative;border:0;padding:0;background:#0003;overflow:hidden}
.esplora img{display:block;width:100%;aspect-ratio:3/4;object-fit:cover}
.esplora button:after{content:"";position:absolute;right:8px;top:8px;width:28px;height:28px;border-radius:50%;border:2px solid #fff;background:#0005;color:#fff;font:700 16px/24px sans-serif;text-align:center}
.esplora .on:after{content:"✓";background:#d6417f}
.esplora .on img,.esplora .gia img{opacity:.6}
.esplora .gia:after{content:"✓";background:#3f8f63}
.barra-scelta{position:sticky;bottom:calc(78px + env(safe-area-inset-bottom));z-index:3}`;
document.head.append(st2);
const SPUNTI=[["Lingerie","woman lingerie"],["Boudoir","woman boudoir"],["Calze","woman stockings"],["Tacchi","woman high heels"],["Corsetti","woman corset"],["Pin-up","pin up woman"],["Raso","woman satin"],["Abiti da sera","woman evening dress"],["Glamour","glamour woman portrait"],["Burlesque","burlesque woman"]];
const NO_IT=/bambin|ragazzin|neonat|adolescen|scuola|student|figli[ao]|piccola|incinta|gravidanza/;
const DONNA_IT=/\bdonn[ae]\b|\bmodell[ae]\b|\bsignor[ae]\b/;
const PREF="rosahub-ritmo-preferite";
// l: foto che Pixabay non lascia copiare, tenute come collegamento; id: tutte quelle già aggiunte
let pref={l:[],id:[]};
try{pref=Object.assign(pref,JSON.parse(localStorage.getItem(PREF)||"{}"))}catch(e){}
function salvaPref(){try{localStorage.setItem(PREF,JSON.stringify(pref))}catch(e){}}
async function chiediPix(par){
 const k=chiavePix();if(!k)throw new Error("Prima inserisci la chiave Pixabay in Orgasm Diet, alla voce Immagini.");
 let r;
 try{r=await fetch("https://pixabay.com/api/?"+new URLSearchParams({key:k,image_type:"photo",safesearch:"true",...par}))}
 catch(e){throw new Error("Connessione a Pixabay non riuscita.")}
 if(!r.ok)throw new Error(r.status===429?"Troppe richieste: riprova tra un minuto.":"Pixabay non accetta la richiesta (codice "+r.status+").");
 return(await r.json()).hits||[]}
const adatta=x=>{
 const g=String(x.tags||"").toLowerCase(),adulta=DONNA.test(g)||DONNA_IT.test(g);
 return!NO.test(g)&&!NO_IT.test(g)&&(adulta||!/girl|ragazz/.test(g))};
async function aggiungiFoto(h){
 if(pref.id.includes(h.id))return;
 try{
  const r=await fetch(h.largeImageURL||h.webformatURL);if(!r.ok)throw 0;
  const b=await riduci(await r.blob());await usa(true,s=>s.add(b))
 }catch(e){pref.l.push({id:h.id,u:h.largeImageURL||h.webformatURL,t:Date.now()})}
 pref.id.push(h.id);salvaPref()}
async function preferite(){
 // I collegamenti di Pixabay scadono dopo un giorno: li rinnovo
 for(const x of pref.l.filter(y=>Date.now()-y.t>7.5e7).slice(0,60)){
  try{const h=(await chiediPix({id:String(x.id)}))[0];if(h){x.u=h.largeImageURL||h.webformatURL;x.t=Date.now()}}catch(e){break}}
 salvaPref();
 return pref.l.filter(y=>Date.now()-y.t<8.6e7).map(y=>y.u)}
const raccogli0=raccogli;
raccogli=async function(c){
 const r=await raccogli0(c);
 if(c.mie&&pref.l.length){r.l.push(...await preferite());mescola(r.l)}
 return r};

function esplora(){
 pulisci();testa("Esplora Pixabay","Tocca le foto che vuoi tenere.","madame");
 el("button","‹ Torna a Orgasm Diet","link",app,()=>apri());
 const q=el("input","","",app);q.type="search";q.placeholder="Cerca, es. donna calze nere";q.setAttribute("aria-label","Cerca su Pixabay");
 const temi=el("div","","chip",app),msg=el("p","","",app),g=el("div","","esplora",app);msg.setAttribute("role","status");
 const altre=el("button","Altre foto","vuoto",app,()=>carica(true));altre.hidden=true;
 const barra=el("div","","barra-scelta",app),tieni=el("button","","btn",barra);barra.hidden=true;
 const link=el("p","Foto fornite da ","",app),a=el("a","Pixabay","",link);a.href="https://pixabay.com/";a.target="_blank";a.rel="noopener";a.style.color="inherit";
 let ora=null,pagina=1,turno=0;const scelte2=new Map();
 const conta=()=>{barra.hidden=!scelte2.size;tieni.textContent="Aggiungi "+scelte2.size+" foto"};
 async function carica(avanti){
  if(!ora)return;
  const t=++turno;pagina=avanti?pagina+1:1;if(!avanti)g.replaceChildren();
  msg.textContent="Cerco…";altre.hidden=true;
  try{
   const tutte=await chiediPix({...ora,per_page:"40",page:String(pagina)});
   if(t!==turno)return;
   const l=tutte.filter(adatta);
   l.forEach(h=>{
    const b=el("button","",pref.id.includes(h.id)?"gia":scelte2.has(h.id)?"on":"",g,()=>{
     if(b.className==="gia")return;
     if(scelte2.has(h.id)){scelte2.delete(h.id);b.className=""}else{scelte2.set(h.id,{h,b});b.className="on"}
     b.setAttribute("aria-pressed",scelte2.has(h.id));conta()});
    const i=el("img","","",b);i.loading="lazy";i.src=h.webformatURL;i.alt="Foto di "+h.user});
   msg.textContent=g.children.length?"":"Nessuna foto adatta. Prova con altre parole.";
   altre.hidden=tutte.length<40
  }catch(e){if(t===turno){msg.textContent=e.message;if(avanti){pagina--;altre.hidden=false}}}}
 SPUNTI.forEach(([nome,testo])=>{const b=el("button",nome,"",temi,()=>{
  [...temi.children].forEach(x=>x.className="");b.className="on";q.value="";ora={q:testo};carica()})});
 q.onkeydown=e=>{
  if(e.key!=="Enter"||!q.value.trim())return;
  [...temi.children].forEach(x=>x.className="");ora={q:q.value.trim().slice(0,90),lang:"it"};q.blur();carica()};
 tieni.onclick=async()=>{
  const l=[...scelte2.values()];tieni.disabled=true;
  for(let i=0;i<l.length;i++){tieni.textContent="Salvo "+(i+1)+" di "+l.length+"…";await aggiungiFoto(l[i].h);l[i].b.className="gia"}
  scelte2.clear();tieni.disabled=false;conta();petali()};
 temi.firstChild.click()}

const apri0=apri;
apri=function(resta){
 apri0(resta);
 const k=card("Esplora Pixabay","Cerca nuove foto e aggiungile alle tue."+(pref.id.length?" Ne hai già aggiunte "+pref.id.length+".":""));
 el("button","Scegli le foto","btn",k,esplora);
 el("button","Apri il sito","vuoto",k,()=>window.open("https://pixabay.com/","_blank","noopener"));
 if(pref.l.length)el("button","Rimuovi le foto collegate","link",k,()=>{
  if(!confirm("Rimuovere le foto tenute come collegamento?"))return;
  const via=new Set(pref.l.map(x=>x.id));pref={l:[],id:pref.id.filter(x=>!via.has(x))};salvaPref();apri(true)});
 app.insertBefore(k,app.lastElementChild===k?app.children[app.children.length-2]:null);
 if(resta===true)app.className="fermo"};
})();
