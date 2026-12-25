(()=>{
const st=document.createElement("style");
st.textContent=`
body{--velo:color-mix(in srgb,var(--h1) 17%,#fff)}
.foto,.foto.vera{background:var(--velo)}
.foto.vera img{background:none;mix-blend-mode:multiply}
.foto.mia img{mix-blend-mode:normal}
h2{font-size:31px;letter-spacing:-.3px}
.card h2{font-size:26px}
nav{background:color-mix(in srgb,var(--carta) 88%,transparent);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}

.copertina{position:relative;margin:0 -20px 44px;padding:calc(env(safe-area-inset-top) + 14px) 20px 26px;background:radial-gradient(circle at 50% 46%,#fff,var(--velo) 62%);color:var(--h2);overflow:hidden}
.copertina:before{content:"";position:absolute;top:0;left:0;right:0;height:env(safe-area-inset-top);background:var(--h2)}
[data-tema=notte] .copertina{color:#7a1a4c}
.testata{font:400 37vw/.8 Didot,Georgia,serif;letter-spacing:-.055em;text-align:center;margin:14px 0 0 -.05em}
@media(min-width:600px){.testata{font-size:222px}}
.numero{display:flex;justify-content:space-between;align-items:center;font-size:13px}
.numero button{border:0;background:none;padding:8px 0 8px 14px}
.posa{width:68%;margin:-5vw auto 0}
.posa .vetrina{display:block;margin:0}.posa .capo>:not(.foto){display:none}
.posa .foto,.posa .foto.vera{background:none;padding:0}
.posa .foto img{aspect-ratio:3/4}
.strillo{font:italic 30px/1.12 Didot,Georgia,serif;margin:14px 0 6px}
.copertina .linea{margin:14px 0 6px}

.modulo{margin-bottom:52px}
.lettera{background:#fffaf5;color:#4a1738;padding:34px 26px 30px;margin:0 6px 56px;transform:rotate(-.8deg);box-shadow:0 26px 50px -28px #3b162699;position:relative}
.lettera p{font:20px/1.5 Didot,Georgia,serif}
.lettera .firma{font:34px/1 "Snell Roundhand","Apple Chancery",cursive;margin:20px 0 0}
.lettera .cera{position:absolute;right:22px;bottom:-20px;width:62px;height:62px;border-radius:47% 53% 50% 50%/52% 48% 54% 46%;background:radial-gradient(circle at 35% 28%,#e8638f,#a01650 55%,#6f0f38);color:#ffd9e6;display:grid;place-items:center;box-shadow:0 6px 14px #3b162666,inset 0 0 0 5px #ffffff1c}

.look .vetrina{grid-template-columns:repeat(6,1fr);grid-auto-rows:20vw;gap:8px;margin:16px 0}
@media(min-width:600px){.look .vetrina{grid-auto-rows:120px}}
.look .capo{position:relative;grid-column:span 2;grid-row:span 2}
.look .capo:nth-child(1){grid-column:span 4;grid-row:span 4}
.look .capo:nth-child(n+4){grid-column:span 3}
.look .capo>:not(.foto){display:none}
.look .foto{position:absolute;inset:0;height:100%;padding:8px}
.look .foto img,.look .foto svg{width:100%;height:100%;aspect-ratio:auto;object-fit:contain}
.due{display:flex;gap:10px}.due button{flex:1}
.elenco{font-size:14px;margin-bottom:16px}

.nastro{margin:16px -20px 0}
.nastro .vetrina{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:14px;padding:0 20px;scroll-padding:20px;margin:0;scrollbar-width:none}
.nastro .vetrina::-webkit-scrollbar{display:none}
.nastro .capo{flex:0 0 56%;scroll-snap-align:start}

.sigilli{display:grid;grid-template-columns:repeat(4,1fr);gap:20px 8px;margin-top:18px;text-align:center;font-size:12px;line-height:1.3}
.sigilli i{display:grid;place-items:center;width:56px;height:56px;margin:0 auto 8px;border-radius:50%;border:1px dashed var(--filo);opacity:.55}
.sigilli .preso i{opacity:1;border:0;color:#ffe3ec;background:radial-gradient(circle at 35% 28%,#e8638f,#a01650 55%,#6f0f38);box-shadow:0 5px 12px #3b162640,inset 0 0 0 4px #ffffff1c}
.sigilli .preso svg{fill:currentColor}

body[data-stanza=madame]{--ink:#f7e3ea;--acc:#ffa3c4;--a:#1d0913;--b:#4b1029;--carta:#31101f;--campo:#43172b;--filo:#8f6350;--h1:#a3245c;--h2:#4a0c28}
body[data-stanza=madame] .ordine{background:radial-gradient(circle at 50% 0,#6b1739,#31101f 70%);padding:38px 24px}
body[data-stanza=diario] textarea{background:repeating-linear-gradient(transparent 0 31px,color-mix(in srgb,var(--acc) 26%,transparent) 31px 32px),var(--campo);background-attachment:local;font:19px/32px Didot,Georgia,serif;padding:0 14px;min-height:192px}
body[data-stanza=diario] .nota{font:19px/1.55 Didot,Georgia,serif}

.sipario{position:fixed;inset:0;z-index:90;border:0;width:100%;display:grid;place-content:center;justify-items:center;color:#f4dfc2;background:linear-gradient(102deg,transparent 10%,#ffffff1f 22%,transparent 34%,#0003 46%,transparent 58%,#ffffff1a 72%,transparent 86%),linear-gradient(170deg,#a8386b,#520d2b);animation:via .7s 1.9s cubic-bezier(.7,0,.2,1) forwards}
.sipario svg{width:96px;height:96px;stroke-width:.7;stroke-dasharray:90;stroke-dashoffset:90;animation:traccia 1.4s ease-out forwards}
.sipario span{font:64px/1.1 Didot,Georgia,serif;opacity:0;animation:luce .8s .7s forwards}
@keyframes traccia{to{stroke-dashoffset:0}}@keyframes luce{to{opacity:1}}@keyframes via{to{transform:translateY(-100%);visibility:hidden}}
::view-transition-old(root),::view-transition-new(root){animation-duration:.28s}
@media(prefers-reduced-motion:reduce){.sipario{display:none}.lettera{transform:none}}`;
document.head.append(st);

const NOMI={r:"Rosa",f:"Fucsia",n:"Nero",b:"Bianco",a:"Avorio",o:"Rosso",l:"Lilla",v:"Viola",h:"Bordeaux",d:"Oro",g:"Argento",s:"Nude",u:"Blu"};
const STRILLI=["L'arte di farsi guardare","Seta, tacchi e buone maniere","Il potere di un fiocco","Lezioni di grazia","Tutto il rosa che vuoi","Vestirsi per sé stessa","Obbedire con stile","Il fascino della lentezza","Un guardaroba di segreti"];
// Numero stabile per tutta la giornata
function dado(seme){let x=(seme*2654435761)>>>0;return()=>{x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;return x/4294967296}}
const uno=(l,r)=>l[Math.floor(r()*l.length)];
let mischia=0;

function creaLook(){
 const r=dado(numGiorno()*31+mischia*977+7),t=uno(["r","r","r","n","n","o","b","f","l","h"],r);
 const vicini={r:"rfb",f:"frn",n:"ng",o:"on",b:"bar",l:"lvb",h:"hon"}[t];
 const pezzi=["Abiti","Scarpe","Accessori","Calze","Beauty"].map(c=>{
  const tutti=LIB[c],pari=tutti.filter(x=>x.k[1]===t),simili=tutti.filter(x=>vicini.includes(x.k[1]));
  return{n:uno(pari.length>2?pari:simili.length?simili:tutti,r).n,c}});
 return{nome:"Look in "+NOMI[t],pezzi}}
function mostraLook(padre,l){
 vetrina(padre,l.pezzi);
 el("p",l.pezzi.map(x=>x.n).join(", ")+".","elenco",padre)}

function lettera(){
 const o=new Date(),h=o.getHours(),n=dati.nome||"cara",s=serie(),f=oggi().length,r=[];
 if(o.getMonth()===11&&o.getDate()>=24&&o.getDate()<=26)r.push("Buone feste, "+n+". Oggi il fiocco lo porti tu.");
 else r.push(h<6?"È tardi, "+n+". Una brava sissy riposa.":h<12?"Buongiorno, "+n+". Schiena dritta e un filo di gloss.":h<18?"Buon pomeriggio, "+n+". Ti stavo pensando.":"Buonasera, "+n+". È la nostra ora preferita.");
 if(f===5)r.push("Hai finito tutti i doveri di oggi. Sono fiera di te.");
 else if(f)r.push("Hai già fatto "+(f===1?"un dovere":f+" doveri")+". "+(5-f===1?"Ne manca uno soltanto.":"Ne mancano "+(5-f)+"."));
 else if(s>1)r.push("Sono "+s+" giorni di fila. Non vorrai fermarti proprio oggi.");
 else r.push("Comincia da un dovere piccolo: il resto verrà da sé.");
 if(dati.mad)r.push(dati.ord?"E ricorda: hai ancora un mio ordine da eseguire.":dati.firma?"Più tardi vieni da me. Ho qualcosa in mente.":"Il contratto è sul mio tavolo. Aspetta la tua firma.");
 return r}

const possiede=w=>dati.capi.filter(x=>!!x.w===w).length;
const SIGILLI=[
["Primo passo","cuore","Completa un dovere",()=>Object.values(dati.fatte).some(x=>x.length)],
["Costante","fiocco","3 giorni di fila",()=>serie()>=3],
["Devota","fiocco","7 giorni di fila",()=>serie()>=7],
["Impeccabile","cuore","5 doveri in un giorno",()=>Object.values(dati.fatte).some(x=>x.length>=5)],
["Allieva","scuola","7 tappe",()=>dati.perc.length>=7],
["Diplomata","scuola","Tutte le tappe",()=>dati.perc.length>=PERCORSO.length],
["Confidente","diario","5 pagine di diario",()=>dati.note.length>=5],
["Collezionista","armadio","10 capi tuoi",()=>possiede(false)>=10],
["Sognatrice","armadio","10 desideri",()=>possiede(true)>=10],
["Stilista","armadio","3 look salvati",()=>(dati.looks||[]).length>=3],
["Obbediente","madame","10 ordini eseguiti",()=>dati.obb>=10],
["Promessa","madame","Firma il contratto",()=>!!dati.firma]];
function controllaSigilli(){
 dati.sigilli=dati.sigilli||[];
 const nuovi=SIGILLI.filter(x=>!dati.sigilli.includes(x[0])&&x[3]());
 if(nuovi.length){nuovi.forEach(x=>dati.sigilli.push(x[0]));salva();petali()}}

function modulo(titolo,testo,classe){
 const m=el("section","","modulo"+(classe?" "+classe:""));el("h2",titolo,"",m);
 if(testo)el("p",testo,"",m);
 return m}
function lookbook(){
 pulisci();testa("Lookbook","I look che hai scelto di ricordare.","armadio",true);
 (dati.looks||[]).forEach(l=>{
  const m=modulo(l.nome,new Date(l.d).toLocaleDateString("it-IT",{day:"numeric",month:"long"}),"look");
  mostraLook(m,l);
  el("button","Elimina","link",m,()=>{if(confirm("Eliminare questo look?")){dati.looks=dati.looks.filter(x=>x!==l);salva();lookbook()}})});
 if(!(dati.looks||[]).length)card("Ancora vuoto","Salva il look del giorno dalla Home.")}

pagine.home=function(){
 controllaSigilli();
 const r=dado(numGiorno()*13+3),p=punti();let i=0;LIVELLI.forEach((l,k)=>{if(p>=l[0])i=k});
 const dopo=LIVELLI[i+1];

 const c=el("header","","copertina"),alto=el("div","","numero",c);
 el("span",new Date().toLocaleDateString("it-IT",{weekday:"long",day:"numeric",month:"long"}),"",alto);
 const b=el("button","","",alto,profilo);b.setAttribute("aria-label","Profilo e impostazioni");icona("opz",b);
 el("h1","Rosa","testata",c);
 const abiti=LIB.Abiti.filter(x=>!["b","a"].includes(x.k[1])),scelto=uno(abiti.length?abiti:LIB.Abiti,r);
 vetrina(el("div","","posa",c),[{n:scelto.n,c:"Abiti"}]);
 el("p",uno(STRILLI,r),"strillo",c);
 el("div",(dati.nome?dati.nome+", ":"")+LIVELLI[i][1]+" · "+p+" punti","",c);
 linea(c,dopo?(p-LIVELLI[i][0])/(dopo[0]-LIVELLI[i][0]):1);
 if(dopo)el("small","Ancora "+(dopo[0]-p)+" punti per diventare "+dopo[1],"",c);

 const l=el("section","","lettera");
 lettera().forEach(x=>el("p",x,"",l));
 el("p",dati.mad?"Madame":"Con affetto","firma",l);icona(dati.mad?"madame":"cuore",el("div","","cera",l));

 let m=modulo("I doveri di oggi");linea(m,oggi().length/5);
 MISSIONI.map((x,k)=>x[(numGiorno()+k)%x.length]).forEach((t,k)=>{
  const f=oggi().includes(k);
  riga(m,f,t,()=>{
   dati.fatte[giorno(new Date())]=f?oggi().filter(x=>x!==k):[...oggi(),k];
   salva();if(!f&&oggi().length===5)petali();mostra(true)})});

 const look=creaLook();
 m=modulo(look.nome,"Un abbinamento nuovo ogni giorno, scelto dal tuo Armadio.","look");
 mostraLook(m,look);
 const d=el("div","","due",m);
 el("button","Rimescola","vuoto",d,()=>{mischia++;mostra(true)});
 el("button","Salva","btn",d,()=>{
  dati.looks=dati.looks||[];
  dati.looks.unshift({nome:look.nome,pezzi:look.pezzi,d:Date.now()});salva();petali();mischia++;mostra(true)});
 el("button","Apri il Lookbook · "+(dati.looks||[]).length,"link",m,lookbook);

 m=modulo("Selezione per te");
 const scelta=["Lingerie","Scarpe","Gonne","Accessori","Lingerie","Top","Calze","Beauty"].map(s=>({n:uno(LIB[s],r).n,c:s}));
 vetrina(el("div","","nastro",m),scelta.filter((x,k)=>scelta.findIndex(y=>y.n===x.n)===k));

 m=modulo("I tuoi sigilli",dati.sigilli.length+" conquistati su "+SIGILLI.length);
 const g=el("div","","sigilli",m);
 SIGILLI.forEach(([n,ic,come])=>{
  const ok=dati.sigilli.includes(n),x=el("div","",ok?"preso":"",g);
  icona(ic,el("i","","",x));el("div",ok?n:come,"",x)});

 m=modulo("Il tuo mese",serie()+(serie()===1?" giorno":" giorni")+" di fila");
 const cal=el("div","","cal",m);
 for(let k=27;k>=0;k--){
  const x=new Date();x.setDate(x.getDate()-k);
  const q=(dati.fatte[giorno(x)]||[]).length,h=icona("cuore",cal);
  if(q){h.classList.add("si");h.style.opacity=.35+q*.13}}
 m=modulo("Un momento per te","Qualche minuto di respiro per entrare nel ruolo.");
 el("button","Inizia il rituale","btn",m,rituale)};

// Ogni sezione ha la sua atmosfera, con un passaggio morbido
const mostra0=mostra;
mostra=function(resta){
 const vai=()=>{document.body.dataset.stanza=dati.ok?tab:"";mostra0(resta)};
 if(resta===true||!document.startViewTransition||matchMedia("(prefers-reduced-motion:reduce)").matches)return vai();
 const t=document.startViewTransition(vai);
 [t.ready,t.finished].forEach(p=>p.catch(()=>{}))};

let vista0=false;
try{vista0=!!sessionStorage.getItem("rosahub-sipario");sessionStorage.setItem("rosahub-sipario","1")}catch(e){}
if(!vista0){
 const s=el("button","","sipario",document.body,()=>s.remove());s.setAttribute("aria-label","Entra");
 icona("fiocco",s);el("span","Rosa","",s);setTimeout(()=>s.remove(),2800)}
mostra();

// Quando l'Armadio ha finito di aprirsi, aggiorna la copertina con le foto
let giri=0;
const attendi=setInterval(()=>{
 const pronto=Object.values(LIB).some(l=>l[0]&&l[0].id);
 if(pronto&&tab==="home"&&document.querySelector(".copertina"))mostra(true);
 if(pronto||++giri>40)clearInterval(attendi)},300);
})();
