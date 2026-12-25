// Il Libro: rito, abitudini, registri, ruoli, competenze, misure e budget.
// Tutto resta sul telefono, dentro lo stesso salvataggio dell'hub.
(()=>{
const st=document.createElement("style");
st.textContent=`
.capitoli h2{margin:34px 0 6px}
.capitoli .voce{display:flex;justify-content:space-between;gap:14px;align-items:baseline;width:100%;text-align:left;border:0;border-bottom:1px solid var(--filo);background:none;padding:15px 0}
.capitoli .voce span{font:20px/1.2 Didot,Georgia,serif}
.capitoli .voce small{color:var(--acc);text-align:right;flex:none;max-width:46%}
.sett{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;align-items:center;font-size:15px}
.sett span{grid-column:1/-1;margin-top:8px}
.sett b{text-align:center;font-weight:400;font-size:12px}
.sett .adesso{color:var(--acc);font-weight:700}
.sett h3{grid-column:1/-1;font:20px Didot,Georgia,serif;margin:18px 0 4px}
.sett button{height:38px;border:1px solid var(--filo);background:none;padding:0;display:grid;place-items:center;font-size:12px;color:color-mix(in srgb,var(--ink) 55%,transparent)}
.sett button.on{background:var(--h2);border-color:var(--h2);color:#fff}
.sett button:disabled{opacity:.3}
.sett svg{width:15px;height:15px;fill:currentColor}
.cambia{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
.cambia .link{padding:9px 6px}
.dati-r{border-bottom:1px solid var(--filo);padding:14px 0}
.dati-r p{margin:2px 0;overflow-wrap:anywhere}
.dati-r strong{font:19px/1.3 Didot,Georgia,serif;overflow-wrap:anywhere}
.numeri{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:14px 10px;margin:4px 0 18px}
.numeri b{display:block;font:400 28px/1.1 Didot,Georgia,serif;color:var(--acc)}
.numeri small{line-height:1.3;display:block}
.coppia{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}
.etic{display:block;font-size:13px}
.etic input,.etic select,.etic textarea{margin-top:3px}
.liv{display:flex;justify-content:space-between;gap:12px;align-items:center;width:100%;border:0;border-bottom:1px solid #b8286a1f;background:none;padding:12px 0;text-align:left}
.liv i{display:flex;gap:4px;flex:none}
.liv i u{width:12px;height:12px;border-radius:50%;border:1px solid var(--acc)}
.liv i .on{background:var(--acc)}
.graf{display:block;width:100%;height:auto;margin-bottom:8px}
.prova{margin-bottom:18px}
.prova img,.prova video{display:block;width:100%;max-height:70vh;object-fit:contain;background:#14060d}`;
document.head.append(st);

const G=()=>{
 const l=dati.libro=dati.libro&&typeof dati.libro==="object"?dati.libro:{};
 [["rito",{n:0,u:""}],["ab",{}],["ril",[]],["son",[]],["ipn",[]],["com",[]],["cre",[]],["ruoli",[]],["car",{}],["comp",{}],["ob",[]],["obm",[]],["reg",null],["mis",[]],["rac",[]],["inv",[]],["acq",[]],["ent",[]],["usc",[]],["sal",[]],["gio",null],["per",{moda:15,gioc:25,corso:20,risp:40}],["val","€"]].forEach(([k,v])=>{if(!(k in l))l[k]=v});
 if(!l.reg)l.reg=Object.entries(REGOLE_BASE).flatMap(([g,x])=>x.map(t=>({g,t:pul(t),i:intima(t)})));
 if(!l.gio)l.gio=GIORNATA.map(([o,t])=>({o,t}));
 return l};
const pul=t=>t.replace("_",""),intima=t=>t.includes("_");
const intime=()=>!(dati.acc&&dati.acc.intime===false);
const vedi=t=>intime()||!intima(t);
const iso=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const daIso=s=>{const p=String(s).split("-");return new Date(+p[0],p[1]-1,+p[2])};
const breve=s=>s?daIso(s).toLocaleDateString("it-IT",{day:"numeric",month:"short",year:"numeric"}):"Senza data";
const diff=(a,b)=>Math.round((Date.UTC(...ymd(a))-Date.UTC(...ymd(b)))/864e5),ymd=s=>{const d=daIso(s);return[d.getFullYear(),d.getMonth(),d.getDate()]};
const num=v=>{const n=parseFloat(String(v).replace(",","."));return isFinite(n)?n:0};
const it=(v,d=1)=>(Math.round(v*10**d)/10**d).toLocaleString("it-IT");
const soldi=v=>it(v,2)+" "+G().val;
const somma=(l,k)=>l.reduce((n,x)=>n+num(x[k]),0);

let torna=null;
function pagina(titolo,sotto,ic,indietro){
 pulisci();const t=testa(titolo,sotto,ic||"diario",true);
 t.querySelector("button").onclick=indietro||torna||(()=>mostra())}
const rifai=f=>{const y=scrollY;f();app.className="fermo";scrollTo(0,y)};
function numeri(padre,l){const g=el("div","","numeri",padre);l.forEach(([v,t])=>{const d=el("div","","",g);el("b",String(v),"",d);el("small",t,"",d)})}

// Motore dei registri: campi {k,t,tipo,op,min,max,oggi}
function campo(padre,c,v){
 const e=el("label","","etic",padre);e.append(c.t);
 const i=el(c.tipo==="select"?"select":c.tipo==="area"?"textarea":"input","","",e);
 if(c.tipo==="select")c.op.forEach(o=>{const z=el("option",o||"Scegli","",i);z.value=o});
 else if(c.tipo==="num"){i.type="text";i.inputMode="decimal"}
 else if(c.tipo==="data")i.type="date";
 else if(c.tipo==="ora")i.type="time";
 else if(c.tipo==="url"){i.type="url";i.placeholder="https://"}
 if(v!==undefined&&v!=="")i.value=v;else if(c.oggi)i.value=iso();
 return i}
function registro(o){
 let modifica=null;
 const disegna=()=>{
  pagina(o.n,o.s,o.ic,o.indietro);
  const lista=G()[o.k];
  if(o.sopra)o.sopra(lista,()=>rifai(disegna));
  const c=card(modifica?"Modifica":o.nuovo||"Nuova voce",o.aiuto),g=el("div","","coppia",c),ing={};
  o.campi.forEach(f=>{
   const z=f.tipo==="area"||f.largo?el("div","","",g):g;if(z!==g)z.style.gridColumn="1/-1";
   ing[f.k]=campo(z,f,modifica?modifica[f.k]:undefined)});
  el("button",modifica?"Salva le modifiche":"Aggiungi","btn",c,()=>{
   const x=modifica||{};
   const v={};o.campi.forEach(f=>{let y=ing[f.k].value.trim();
    if(f.tipo==="num"&&y!==""){y=num(y);if(f.min!==undefined)y=Math.max(f.min,y);if(f.max!==undefined)y=Math.min(f.max,y)}
    v[f.k]=y});
   const vuoti=o.campi.filter(f=>f.serve&&v[f.k]==="");
   if(vuoti.length)return alert("Manca: "+vuoti.map(f=>f.t.toLowerCase()).join(", ")+".");
   Object.assign(x,v);if(!modifica){lista.unshift(x);if(o.punti)dati.obb++}
   if(o.data)lista.sort((a,b)=>String(b[o.data]).localeCompare(String(a[o.data])));
   modifica=null;salva();rifai(disegna)});
  if(modifica)el("button","Annulla","link",c,()=>{modifica=null;rifai(disegna)});
  const e=card(o.elenco||"Tutte le voci",lista.length?"":"Ancora vuoto.");
  let quante=20;
  const righe=el("div","","",e),altre=()=>{
   righe.replaceChildren();
   lista.slice(0,quante).forEach(x=>{
    const r=el("div","","dati-r",righe);o.riga(r,x,lista);
    if(o.azioni)o.azioni(r,x,()=>rifai(disegna));
    el("button","Modifica","link",r,()=>{modifica=x;disegna()});
    el("button","Elimina","link",r,()=>{if(!confirm("Eliminare questa voce?"))return;G()[o.k]=lista.filter(y=>y!==x);salva();rifai(disegna)})});
   if(lista.length>quante)el("button","Mostra altre "+(lista.length-quante),"vuoto",righe,()=>{quante+=50;altre()})};
  altre();
  if(o.sotto)o.sotto(lista,()=>rifai(disegna))};
 disegna()}

// ---------- Rito dei 30 giorni ----------
function rito(){
 const l=G().rito,g=Math.min(l.n,RITO.length-1),x=RITO[g],fatto=l.u===iso(),fine=l.n>=RITO.length;
 pagina("Il rito dei 30 giorni","Ritmo, immagini e una frase da fare tua.","cuore");
 const c=card(fine?"Rito completato":"Giorno "+g);linea(c,l.n/RITO.length);
 if(fine){
  el("p","Trenta giorni di devozione. Puoi ricominciare quando vuoi.","",c);
  el("button","Ricomincia","btn",c,()=>{l.n=0;l.u="";salva();rito()});return tabella()}
 const imm=RITO.slice(0,g+1).reduce((n,y)=>n+y.n,0),sec=x.c*60/x.b,min=Math.max(5,Math.min(20,Math.round(imm*sec/60)));
 numeri(c,[[x.b,"battiti al minuto"],[x.c,"colpi per immagine"],[min,"minuti circa"]]);
 el("p","«"+x.m+"»","mantra",c);
 const o=el("ol","","passi",c);
 ["Metti il telefono in silenzioso e togli le distrazioni","Ripeti la frase a voce alta o nella mente",x.g==="C"?"Accompagna il ritmo con carezze complete":"Solo sfregamenti leggeri, con il palmo o due dita",
  x.n?"Aggiungi "+x.n+(x.n===1?" immagine":" immagini")+" di donne adulte dalle forme che ami":"Oggi nessuna immagine nuova: usa quelle che hai","Se sei troppo vicina al limite, mani sulla testa e respira"].forEach(t=>el("li",t,"",o));
 const q=el("div","","compito",c);el("small","Il permesso di oggi","",q);el("p",x.f,"",q);
 el("p","Vai piano e fermati se senti dolore o fastidio. Usa il lubrificante.","avviso",c);
 const segna=()=>{l.n++;l.u=iso();abitudine("Rito quotidiano");dati.obb++;salva();petali();rito()};
 if(fatto)el("p","Per oggi hai finito. Il prossimo giorno si apre domani.","",c);
 else{
  if(window.RITMO)el("button","Inizia a "+x.b+" battiti","btn",c,()=>RITMO.avvia({modo:"cost",b:x.b,ogni:Math.max(2,sec),min,frasi:[x.m],verdetto:x.f,torna:rito,finito:segna}));
  el("button","L'ho fatto senza metronomo","vuoto",c,segna)}
 const p=el("div","","",c);el("button","Apri il registro dei rilasci","link",p,rilasci);
 if(l.n)el("button","Torna indietro di un giorno","link",p,()=>{l.n--;l.u="";salva();rito()});
 tabella();
 function tabella(){
  const t=card("I trenta giorni");
  RITO.forEach((y,i)=>{const r=el("div","","dati-r",t);el("strong",(i<l.n?"♥ ":"")+"Giorno "+i,"",r);el("p",y.b+" battiti, "+y.c+" colpi. «"+y.m+"»","",r);if(i<=l.n)el("small",y.f,"",r)})}}

// ---------- Abitudini ----------
let sett=0;
const voci=()=>ABITUDINI.flatMap(x=>x[1]).filter(vedi).map(pul);
function abitudine(n){const g=G(),k=iso(),l=g.ab[k]||[];if(!l.includes(n))g.ab[k]=[...l,n]}
const lunedi=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7+n*7);return d};
const giorniDi=n=>[0,1,2,3,4,5,6].map(i=>{const d=lunedi(n);d.setDate(d.getDate()+i);return iso(d)});
const perfetta=n=>giorniDi(n).filter(k=>(G().ab[k]||[]).length>=3).length>=5;
function griglia(padre,gruppi,store,dopo){
 const g=el("div","","sett",padre),gg=giorniDi(sett),oggi_=iso();
 gg.forEach((k,i)=>el("b","LMMGVSD"[i]+" "+daIso(k).getDate(),k===oggi_?"adesso":"",g));
 gruppi.forEach(([t,v])=>{
  const l=v.filter(vedi).map(pul);if(!l.length)return;
  el("h3",t,"",g);
  l.forEach(n=>{
   el("span",n,"",g);
   gg.forEach((k,q)=>{
    const on=(store[k]||[]).includes(n),b=el("button",on?"":"LMMGVSD"[q],on?"on":"",g,()=>{
     const l2=store[k]||[];store[k]=on?l2.filter(y=>y!==n):[...l2,n];if(!store[k].length)delete store[k];salva();dopo()});
    b.setAttribute("aria-pressed",on);b.setAttribute("aria-label",n+", "+breve(k));if(k>oggi_)b.disabled=true;if(on)icona("cuore",b)})})})}
function cambia(padre,f){
 const c=el("div","","cambia",padre);
 el("button","‹ Prima","link",c,()=>{sett--;rifai(f)});
 el("strong",sett===0?"Questa settimana":breve(giorniDi(sett)[0]),"",c);
 const d=el("button","Dopo ›","link",c,()=>{sett++;rifai(f)});if(sett>=0){d.disabled=true;d.style.opacity=.3}}
function abitudini(){
 pagina("Abitudini","Costanza, non perfezione.","fiocco");
 const c=card();cambia(c,abitudini);
 griglia(c,ABITUDINI,G().ab,()=>rifai(abitudini));
 const k=card("I tuoi progressi","Una settimana vale una stella con almeno cinque giorni da tre abitudini.");
 let stelle=0;for(let i=0;i>-16;i--)if(perfetta(i))stelle++;
 const tot=Object.keys(G().ab),mese=[...Array(28)].filter((_,i)=>{const d=new Date();d.setDate(d.getDate()-i);return(G().ab[iso(d)]||[]).length}).length;
 numeri(k,[[stelle,"stelle in sedici settimane"],[mese,"giorni attivi su 28"],[tot.length,"giorni registrati"]]);
 const storia=tot.sort()[0];
 if(storia&&diff(iso(),storia)>112)el("button","Vai alla prima settimana registrata","link",k,()=>{sett=-Math.ceil(diff(giorniDi(0)[0],storia)/7);rifai(abitudini)});
 if(sett)el("button","Torna a questa settimana","link",k,()=>{sett=0;rifai(abitudini)})}
function giornata(){
 pagina("La mia giornata","Un orario che si adatta a te.","opz");
 const l=G().gio;l.sort((a,b)=>a.o.localeCompare(b.o));
 const c=card("Programma");
 l.forEach(x=>{const r=el("div","","fase",c);r.style.cssText="display:grid;grid-template-columns:104px 1fr auto;gap:8px";
  const o=el("input","","",r),t=el("input","","",r);o.type="time";o.value=x.o;t.value=x.t;o.setAttribute("aria-label","Ora");t.setAttribute("aria-label","Attività");
  o.onchange=()=>{x.o=o.value;salva()};t.onchange=()=>{x.t=t.value.trim();salva()};
  el("button","Togli","link",r,()=>{G().gio=l.filter(y=>y!==x);salva();rifai(giornata)})});
 el("button","Aggiungi un momento","vuoto",c,()=>{l.push({o:"12:00",t:"Nuovo momento"});salva();rifai(giornata)})}

// ---------- Registri ----------
const STIMOLI=["","Solo carezze","Sfregamento","Strofinandosi su un cuscino","Solo vibratore","Anale e carezze","Solo anale","Anale con vibratore","Plug e sfregamento","Solo con la mente"];
const STATI=["","Duro","Morbido","Rilassato","In gabbia","Gabbia con punte"];
const ESITI=["","Abbondante","Leggero","Gocce","Rovinato","Nessuno"];
function grafico(padre,l){
 const p=l.filter(x=>x.a!==""&&x.p!==""&&x.p!==undefined).slice(0,30).reverse();if(p.length<2)return;
 const X=i=>10+i*300/(p.length-1),Y=v=>112-(num(v)+20)*100/120,ns="http://www.w3.org/2000/svg",s=document.createElementNS(ns,"svg");
 s.setAttribute("viewBox","0 0 320 124");s.setAttribute("class","graf");s.setAttribute("role","img");s.setAttribute("aria-label","Desiderio prima e dopo negli ultimi rilasci");
 [["p","var(--acc)",""],["a","var(--acc)","4 4"]].forEach(([k,col,tr])=>{
  const z=document.createElementNS(ns,"polyline");z.setAttribute("points",p.map((x,i)=>X(i)+","+Y(x[k])).join(" "));
  z.setAttribute("stroke",col);z.setAttribute("stroke-dasharray",tr);z.setAttribute("stroke-width","2");s.append(z)});
 padre.append(s);el("p","Linea continua: prima. Tratteggiata: dopo.","fonte",padre)}
function rilasci(){registro({k:"ril",n:"Registro dei rilasci",s:"Desiderio, attesa e sollievo.",ic:"cuore",nuovo:"Nuovo rilascio",data:"d",punti:true,
 campi:[{k:"d",t:"Data",tipo:"data",oggi:true,serve:true,largo:true},{k:"p",t:"Desiderio prima (-20/100)",tipo:"num",min:-20,max:100},{k:"a",t:"Desiderio dopo (-20/100)",tipo:"num",min:-20,max:100},{k:"st",t:"Stimolo",tipo:"select",op:STIMOLI},{k:"c",t:"Stato",tipo:"select",op:STATI},{k:"e",t:"Esito",tipo:"select",op:ESITI,largo:true},{k:"n",t:"Note",tipo:"area"}],
 sopra(l){
  const c=card("Attesa"),date=l.map(x=>x.d).filter(Boolean),int=date.slice(0,-1).map((d,i)=>diff(d,date[i+1]));
  const da=date.length?Math.max(0,diff(iso(),date[0])):-1;
  if(da>90)el("p","Il registro si ferma al "+breve(date[0])+". Aggiungi un rilascio per ripartire.","",c);
  numeri(c,[[da<0||da>90?"–":da,"giorni dall'ultimo"],[int.length?it(int.reduce((a,b)=>a+b,0)/int.length):"–","giorni di attesa in media"],[int.length?Math.max(...int):"–","attesa più lunga"]]);
  grafico(c,l);
  const conta={};l.forEach(x=>{if(x.st)conta[x.st]=(conta[x.st]||0)+1});
  Object.entries(conta).sort((a,b)=>b[1]-a[1]).forEach(([t,n])=>el("p",t+": "+n,"",c))},
 riga(r,x,l){const i=l.indexOf(x),prec=l[i+1];el("strong",breve(x.d),"",r);
  el("p",[prec&&x.d&&prec.d?diff(x.d,prec.d)+" giorni di attesa":"Primo registrato",x.p!==""&&x.p!==undefined?"prima "+x.p:"",x.a!==""&&x.a!==undefined?"dopo "+x.a:""].filter(Boolean).join(", "),"",r);
  el("p",[x.st,x.c,x.e].filter(Boolean).join(", "),"",r);if(x.n)el("p",x.n,"nota",r)},
 sotto(){const c=card("Scala del desiderio");PRESSIONE.forEach(t=>el("p",t,"",c))}})}
function sonno(){registro({k:"son",n:"Registro del sonno",s:"Le tue ore di bellezza.",ic:"fiocco",nuovo:"Stanotte",data:"d",
 campi:[{k:"d",t:"Data",tipo:"data",oggi:true,serve:true},{k:"h",t:"Ore dormite",tipo:"num",min:0,max:24,serve:true},{k:"n",t:"Note",tipo:"area"}],
 sopra(l){const u=l.slice(0,7),m=u.length?somma(u,"h")/u.length:0,c=card("Ultime sette notti registrate");
  numeri(c,[[u.length?it(m):"–","ore in media"],[u.length?it(Math.max(0,8*u.length-somma(u,"h"))):"–","ore da recuperare"],[l.length,"notti registrate"]]);
  if(u.length&&m<7)el("p","Stasera a letto prima. Il riposo viene prima di qualsiasi compito.","",c)},
 riga(r,x){el("strong",breve(x.d)+", "+it(x.h)+" ore","",r);if(x.n)el("p",x.n,"nota",r)}})}
function ipnosi(){registro({k:"ipn",n:"Registro dell'ipnosi",s:"Che cosa ascolti, e quanto.",ic:"fiocco",nuovo:"Nuovo ascolto",data:"d",aiuto:"Ascolta solo da comoda, mai alla guida, e scegli autori che indicano chiaramente il contenuto.",
 campi:[{k:"t",t:"Titolo",serve:true,largo:true},{k:"f",t:"Tema",tipo:"select",op:["","Amore per il rosa","Femminilizzazione","Anale","Attrazione per gli uomini","Assaggi","Bimbo","Rilassamento","Altro"]},{k:"w",t:"Autore"},{k:"d",t:"Data",tipo:"data",oggi:true},{k:"m",t:"Minuti",tipo:"num",min:0,max:600},{k:"l",t:"Link",tipo:"url",largo:true},{k:"n",t:"Note",tipo:"area"}],
 sopra(l){const gg=giorniDi(0),min=somma(l.filter(x=>gg.includes(x.d)),"m"),date=l.map(x=>x.d).filter(Boolean).sort(),w=date.length?Math.max(0,Math.floor(diff(iso(),date[0])/7)):0,ob=IPNOSI[Math.min(w,IPNOSI.length-1)],c=card("Questa settimana");
  numeri(c,[[it(min),"minuti ascoltati"],[ob,"obiettivo, facoltativo"],[w+1,"settimana di percorso"]]);if(ob)linea(c,min/ob)},
 riga(r,x){el("strong",x.t,"",r);el("p",[breve(x.d),x.m?it(x.m)+" minuti":"",x.w,x.f].filter(Boolean).join(", "),"",r);if(x.n)el("p",x.n,"nota",r)},azioni:apriLink})}
function apriLink(r,x){if(/^https?:\/\//i.test(x.l||"")){const a=el("a","Apri","link",r);a.href=x.l;a.target="_blank";a.rel="noopener noreferrer"}}
function compiti(){registro({k:"com",n:"Diario dei compiti",s:"Che cosa hai fatto, e com'è andata.",ic:"task",nuovo:"Nuovo compito",data:"d",
 campi:[{k:"t",t:"Compito",serve:true,largo:true},{k:"d",t:"Data",tipo:"data",oggi:true},{k:"m",t:"Minuti",tipo:"num",min:0,max:1440},{k:"n",t:"Note",tipo:"area"}],
 sopra(l){const c=card("In totale");numeri(c,[[l.length,"compiti"],[it(somma(l,"m")/60),"ore dedicate"]])},
 riga(r,x){el("strong",x.t,"",r);el("p",breve(x.d)+(x.m?", "+it(x.m)+" minuti":""),"",r);if(x.n)el("p",x.n,"nota",r)}})}
const FOCUS=["","Buone maniere","Sessualità","Moda e stile","Aspetto","Voce","Vita sociale","Casa","Occupazione","Personalità"];
function crediti(){registro({k:"cre",n:"Crediti",s:"Ogni corso finito lascia un segno.",ic:"scuola",nuovo:"Nuovo corso",
 campi:[{k:"t",t:"Corso",serve:true,largo:true},{k:"r",t:"Ruolo",tipo:"select",op:["",...RUOLI.filter(x=>intime()||!x.i).map(x=>x.n)]},{k:"f",t:"Tema",tipo:"select",op:FOCUS},{k:"s",t:"Stato",tipo:"select",op:["Da iniziare","In corso","In pausa","Completato"]},{k:"c",t:"Crediti",tipo:"num",min:0,max:100},{k:"n",t:"Note",tipo:"area"}],
 sopra(l){const f=l.filter(x=>x.s==="Completato"),c=card("Il tuo libretto"),p={};f.forEach(x=>{if(x.r)p[x.r]=(p[x.r]||0)+num(x.c)});
  numeri(c,[[it(somma(f,"c")),"crediti ottenuti"],[f.length,"corsi completati"]]);Object.entries(p).forEach(([k,v])=>el("p",k+": "+it(v),"",c))},
 riga(r,x){el("strong",x.t,"",r);el("p",[x.s,x.c?it(x.c)+" crediti":"",x.r,x.f].filter(Boolean).join(", "),"",r);if(x.n)el("p",x.n,"nota",r)}})}

// ---------- Ruoli ----------
function ruoli(){
 pagina("Ruoli","Giochi di ruolo da provare in privato.","madame");
 const miei=G().ruoli,l=RUOLI.filter(x=>intime()||!x.i);
 if(miei.some(n=>l.some(x=>x.n===n))){
  const c=card("I tuoi ruoli");cambia(c,ruoli);
  griglia(c,l.filter(x=>miei.includes(x.n)).map(x=>[x.n,x.a]),G().car,()=>rifai(ruoli))}
 const c=card("Scegli un ruolo","Puoi averne più di uno. Le abitudini compaiono qui sopra.");
 l.forEach(x=>{const on=miei.includes(x.n);
  riga(c,on,x.n+". "+x.d,()=>{G().ruoli=on?miei.filter(y=>y!==x.n):[...miei,x.n];salva();rifai(ruoli)})})}

// ---------- Competenze ----------
function competenze(){
 pagina("Competenze","Il tuo registro personale.","scuola");
 const m=G().comp,aree=AREE.filter(x=>intime()||!x.i);
 let fatti=0,tot=0;aree.forEach(a=>a.s.filter(s=>vedi(s.n)).forEach(s=>{tot+=s.l;fatti+=Math.min(s.l,m[a.n+"."+pul(s.n)]||0)}));
 const c=card("Livelli raggiunti",fatti+" su "+tot+". Tocca una voce per salire di livello, ancora per azzerarla.");linea(c,fatti/tot);
 el("button","Carattere: 26 qualità da 0 a 10","vuoto",c,carattere);
 aree.forEach(a=>{
  const k=card(a.n);if(a.a)el("p",a.a,"avviso",k);
  a.s.filter(s=>vedi(s.n)).forEach(s=>{
   const id=a.n+"."+pul(s.n),v=m[id]||0,b=el("button","","liv",k,()=>{const n=v>=s.l?0:v+1;if(n)m[id]=n;else delete m[id];salva();rifai(competenze)});
   el("span",pul(s.n),"",b);const i=el("i","","",b);for(let q=1;q<=s.l;q++)el("u","",q<=v?"on":"",i);b.setAttribute("aria-label",pul(s.n)+", livello "+v+" di "+s.l)})})}
function carattere(){
 pagina("Carattere","Come ti senti oggi, da zero a dieci.","cuore",competenze);
 const m=G().comp,c=card();
 CARATTERE.filter(vedi).map(pul).forEach(n=>{
  const id="c."+n,b=el("label","","campo",c);b.append(n);const v=el("b",String(m[id]||0),"",b),i=el("input","","",b);
  i.type="range";i.min=0;i.max=10;i.value=m[id]||0;i.oninput=()=>{m[id]=+i.value;v.textContent=i.value};i.onchange=salva})}
function obiettivi(){
 pagina("Obiettivi","Spuntali con calma, nell'ordine che vuoi.","task");
 const l=G(),tutti=[...OBIETTIVI.filter(vedi).map(pul),...l.obm],c=card("La lista",l.ob.filter(x=>tutti.includes(x)).length+" raggiunti su "+tutti.length);
 linea(c,l.ob.filter(x=>tutti.includes(x)).length/tutti.length);
 tutti.forEach(t=>{const f=l.ob.includes(t);riga(c,f,t,()=>{l.ob=f?l.ob.filter(x=>x!==t):[...l.ob,t];salva();if(!f)petali();rifai(obiettivi)})});
 const k=card("Aggiungi il tuo"),i=el("input","","",k);i.setAttribute("aria-label","Nuovo obiettivo");
 el("button","Aggiungi","btn",k,()=>{const t=i.value.trim();if(!t||tutti.includes(t))return;l.obm.push(t);salva();rifai(obiettivi)});
 l.obm.forEach(t=>el("button","Elimina «"+t+"»","link",k,()=>{l.obm=l.obm.filter(x=>x!==t);l.ob=l.ob.filter(x=>x!==t);salva();rifai(obiettivi)}))}
function regole(){
 pagina("Le regole","Le hai accettate tu. Puoi cambiarle tu.","madame");
 const l=G().reg;
 Object.keys(REGOLE_BASE).forEach(g=>{
  const c=card(g),v=l.filter(x=>x.g===g&&(intime()||!x.i));if(!v.length)el("p","Nessuna regola.","",c);
  v.forEach(x=>{const r=el("div","","dati-r",c);el("p",x.t,"",r);el("button","Elimina","link",r,()=>{G().reg=l.filter(y=>y!==x);salva();rifai(regole)})})});
 const c=card("Nuova regola"),t=el("input","","",c),s=el("select","","",c);t.setAttribute("aria-label","Testo");s.setAttribute("aria-label","Gruppo");
 Object.keys(REGOLE_BASE).forEach(g=>el("option",g,"",s));
 el("button","Aggiungi","btn",c,()=>{if(!t.value.trim())return;l.push({g:s.value,t:t.value.trim()});salva();rifai(regole)})}

// ---------- Misure e taglie ----------
const TAGLIE=[[38,80,88],[40,84,92],[42,88,96],[44,92,100],[46,96,104],[48,100,108],[50,104,112],[52,110,117],[54,116,122],[56,122,128],[58,128,134]];
function taglie(x){
 const r=[],t=num(x.t),f=num(x.f),b=num(x.b),p=num(x.p);
 if(t||f){const i=TAGLIE.findIndex(z=>t<=z[1]+1&&f<=z[2]+1);r.push([i<0?"58+":TAGLIE[i][0],"abiti (IT)"])}
 if(t&&b&&t>b){const band=Math.max(65,Math.round(b/5)*5),k=Math.floor((t-b-12)/2);r.push([(band-65)/5+" "+(k<0?"AA":"ABCDEFG"[Math.min(6,k)]),"reggiseno (IT)"])}
 if(p)r.push([Math.round((p+1.5)*1.5*2)/2,"scarpe (EU)"]);
 return r}
function misure(){registro({k:"mis",n:"Misure e taglie",s:"I numeri servono a comprare bene, non a giudicarti.",ic:"armadio",nuovo:"Nuove misure",data:"d",aiuto:"Tutto in centimetri. Compila solo ciò che ti serve.",
 campi:[{k:"d",t:"Data",tipo:"data",oggi:true,serve:true,largo:true},{k:"t",t:"Torace",tipo:"num"},{k:"b",t:"Sottoseno",tipo:"num"},{k:"v",t:"Vita",tipo:"num"},{k:"f",t:"Fianchi",tipo:"num"},{k:"g",t:"Glutei",tipo:"num"},{k:"s",t:"Spalle",tipo:"num"},{k:"h",t:"Altezza",tipo:"num"},{k:"p",t:"Lunghezza piede",tipo:"num"},...(intime()?[{k:"cl",t:"Clitty, lunghezza",tipo:"num"},{k:"cc",t:"Clitty, circonferenza",tipo:"num"}]:[])],
 sopra(l){if(!l.length)return;const u={};["t","b","v","f","p"].forEach(k=>{const x=l.find(y=>num(y[k]));if(x)u[k]=x[k]});const r=taglie(u);if(!r.length)return;
  const c=card("Taglie indicative","Controlla sempre la tabella del negozio.");numeri(c,r)},
 riga(r,x){el("strong",breve(x.d),"",r);const n={t:"torace",b:"sottoseno",v:"vita",f:"fianchi",g:"glutei",s:"spalle",h:"altezza",p:"piede",...(intime()?{cl:"clitty",cc:"circonferenza"}:{})};
  el("p",Object.entries(n).filter(([k])=>num(x[k])).map(([k,t])=>t+" "+it(x[k])).join(", ")||"Nessuna misura","",r)}})}
function raccolte(){registro({k:"rac",n:"Raccolte",s:"Siti, video, muse e amiche.",ic:"diario",nuovo:"Nuova voce",
 campi:[{k:"t",t:"Nome",serve:true,largo:true},{k:"g",t:"Tipo",tipo:"select",op:["Negozio","Comunità","Video","Ipnosi","Musa","Celebrità","Amica","Altro"],largo:true},{k:"l",t:"Link",tipo:"url",largo:true},{k:"n",t:"Note",tipo:"area"}],
 riga(r,x){el("strong",x.t,"",r);el("p",[x.g,x.n].filter(Boolean).join(". "),"nota",r)},azioni:apriLink})}

// ---------- Budget ----------
const VOCI=[["moda","Moda"],["gioc","Giocattoli"],["corso","Formazione"],["risp","Altri risparmi"]];
function budget(){
 const l=G(),e=somma(l.ent,"v"),u=somma(l.usc,"v"),r=e-u,tot=VOCI.reduce((n,[k])=>n+num(l.per[k]),0);
 pagina("Budget rosa","Prima l'essenziale, poi i desideri.","fiocco");
 let c=card("Questo mese");numeri(c,[[soldi(e),"entrate"],[soldi(u),"spese essenziali"],[soldi(r),"disponibile"]]);
 if(r<0)el("p","Le spese superano le entrate. Questo mese niente acquisti rosa.","avviso",c);
 [["ent","Entrate","Es. stipendio"],["usc","Spese essenziali","Es. casa, cibo, salute, trasporti, telefono"]].forEach(([k,t,es])=>{
  c=card(t);
  l[k].forEach(x=>{const d=el("div","","cambia",c);el("span",x.t,"",d);const z=el("span",soldi(num(x.v))+" ","",d);el("button","Togli","link",z,()=>{l[k]=l[k].filter(y=>y!==x);salva();rifai(budget)})});
  const g=el("div","","coppia",c),n=el("input","","",g),v=el("input","","",g);n.placeholder=es;v.placeholder="Importo";v.inputMode="decimal";n.setAttribute("aria-label","Voce");v.setAttribute("aria-label","Importo");
  el("button","Aggiungi","vuoto",c,()=>{if(!n.value.trim())return;l[k].push({t:n.value.trim(),v:num(v.value)});salva();rifai(budget)})});
 c=card("Come lo divido",tot===100?"":"Le percentuali sommano a "+tot+": portale a 100.");
 VOCI.forEach(([k,t])=>{
  const b=el("label","","campo",c);b.append(t);const v=el("b","","",b),i=el("input","","",b),m=()=>{v.textContent=l.per[k]+"%, "+soldi(Math.max(0,r)*l.per[k]/100)};
  m();i.type="range";i.min=0;i.max=100;i.step=5;i.value=l.per[k];i.oninput=()=>{l.per[k]=+i.value;m()};i.onchange=()=>{salva();rifai(budget)}});
 scelte(c,[["€","Euro"],["$","Dollari"],["CHF","Franchi"]],x=>x===l.val,x=>{l.val=x;salva();rifai(budget)});
 c=card("Vai a");
 [["Piano degli acquisti",acquisti],["Inventario",inventario],["Salvadanaio",salvadanaio]].forEach(([t,f])=>el("button",t,"vuoto",c,f))}
const MESI=["Gennaio","Febbraio","Marzo","Aprile","Maggio","Giugno","Luglio","Agosto","Settembre","Ottobre","Novembre","Dicembre"];
const QUANDO=["Questo mese","Prossimo mese","Desideri",...MESI];
const REP=["Moda","Giocattoli","Altro"];
function acquisti(){registro({k:"acq",n:"Piano degli acquisti",s:"Ciò che serve ora, ciò che può aspettare.",ic:"armadio",nuovo:"Nuovo acquisto",indietro:budget,
 campi:[{k:"t",t:"Che cosa",serve:true,largo:true},{k:"v",t:"Prezzo stimato",tipo:"num",min:0},{k:"q",t:"Quando",tipo:"select",op:QUANDO},{k:"r",t:"Reparto",tipo:"select",op:REP,largo:true}],
 sopra(l){const g=G(),r=Math.max(0,somma(g.ent,"v")-somma(g.usc,"v")),rosa=r*(num(g.per.moda)+num(g.per.gioc)+num(g.per.corso))/100,q=somma(l.filter(x=>x.q==="Questo mese"),"v"),c=card("Riepilogo");
  numeri(c,[[soldi(q),"questo mese"],[soldi(somma(l.filter(x=>x.q==="Prossimo mese"),"v")),"prossimo mese"],[soldi(somma(l,"v")),"in tutto"]]);
  if(g.ent.length)el("p",q>rosa?"Superi il tuo budget rosa di "+soldi(q-rosa)+". Sposta qualcosa nei desideri.":"Rientri nel tuo budget rosa: restano "+soldi(rosa-q)+".","avviso",c)},
 riga(r,x){el("strong",x.t,"",r);el("p",[soldi(num(x.v)),x.q,x.r].filter(Boolean).join(", "),"",r)},
 azioni(r,x,dopo){el("button","Comprato","link",r,()=>{const g=G();g.acq=g.acq.filter(y=>y!==x);g.inv.unshift({t:x.t,r:x.r||"Altro",v:x.v,d:iso()});salva();petali();dopo()})}})}
function inventario(){registro({k:"inv",n:"Inventario",s:"Tutto ciò che è già tuo.",ic:"armadio",nuovo:"Nuovo oggetto",indietro:budget,
 campi:[{k:"t",t:"Nome",serve:true,largo:true},{k:"r",t:"Reparto",tipo:"select",op:REP},{k:"y",t:"Tipo"},{k:"m",t:"Materiale"},{k:"c",t:"Colore"},{k:"v",t:"Prezzo",tipo:"num",min:0},{k:"w",t:"Comprato da"},{k:"l1",t:"Lunghezza cm",tipo:"num"},{k:"l2",t:"Larghezza cm",tipo:"num"},{k:"n",t:"Note",tipo:"area"}],
 sopra(l){const c=card("Valore");numeri(c,[[l.length,"oggetti"],...REP.map(r=>[soldi(somma(l.filter(x=>x.r===r),"v")),r.toLowerCase()])])},
 riga(r,x){el("strong",x.t,"",r);el("p",[x.y,x.m,x.c,num(x.l1)?it(x.l1)+" × "+it(num(x.l2))+" cm":"",num(x.v)?soldi(num(x.v)):"",x.w].filter(Boolean).join(", "),"",r);if(x.n)el("p",x.n,"nota",r)}})}
function salvadanaio(){registro({k:"sal",n:"Salvadanaio delle penitenze",s:"Pegni e cauzioni restano sempre tuoi.",ic:"cuore",nuovo:"Nuovo movimento",data:"d",indietro:budget,aiuto:"Se perdi una sfida, versi qui il tuo pegno e lo spendi per un desiderio. Non pagare mai penali a sconosciuti.",
 campi:[{k:"t",t:"Motivo",serve:true,largo:true},{k:"v",t:"Importo (negativo se spendi)",tipo:"num",serve:true},{k:"d",t:"Data",tipo:"data",oggi:true}],
 sopra(l){const c=card("Saldo");numeri(c,[[soldi(somma(l,"v")),"nel salvadanaio"]])},
 riga(r,x){el("strong",soldi(num(x.v)),"",r);el("p",x.t+", "+breve(x.d),"",r)}})}

// ---------- Album delle prove: foto e video solo su questo dispositivo ----------
let dbp=null;
const db=()=>dbp=dbp||new Promise((ok,no)=>{const r=indexedDB.open("rosahub-prove",1);r.onupgradeneeded=()=>r.result.createObjectStore("p",{keyPath:"id",autoIncrement:true});r.onsuccess=()=>ok(r.result);r.onerror=()=>{dbp=null;no(r.error)}});
async function usa(scrivi,f){const d=await db();return new Promise((ok,no)=>{const t=d.transaction("p",scrivi?"readwrite":"readonly"),q=f(t.objectStore("p"));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no(t.error)})}
const urls=new Set();
const pulisci0=pulisci;
pulisci=function(){urls.forEach(u=>URL.revokeObjectURL(u));urls.clear();pulisci0()};
async function elencoProve(z,chiave){
 let l=[];try{l=(await usa(false,s=>s.getAll())).filter(x=>!chiave||x.k===chiave).reverse()}catch(e){z.replaceChildren();el("p","Archivio non disponibile su questo browser.","",z);return}
 if(!z.isConnected)return;z.replaceChildren();
 if(!l.length)el("small","Nessuna prova salvata.","",z);
 l.forEach(x=>{const d=el("div","","prova",z),u=URL.createObjectURL(x.b),v=x.b.type.startsWith("video/");urls.add(u);
  const m=el(v?"video":"img","","",d);if(v){m.controls=true;m.playsInline=true;m.preload="metadata"}else m.alt="Prova: "+x.t;m.src=u;
  el("p",x.t+", "+breve(x.d),"",d);el("button","Elimina","link",d,async()=>{if(!confirm("Eliminare questa prova?"))return;await usa(true,s=>s.delete(x.id));elencoProve(z,chiave)})})}
function prove(padre,chiave,titolo){
 const c=el("section","","card",padre);el("h2","La tua prova","",c);
 el("p","Foto o video facoltativi. Restano su questo telefono e nessuno li riceve.","",c);
 const f=el("input","","",c);f.type="file";f.accept="image/*,video/*";f.multiple=true;f.setAttribute("aria-label","Aggiungi una prova");
 const z=el("div","","",c);
 f.onchange=async()=>{f.disabled=true;let ko=0;for(const b of f.files)try{await usa(true,s=>s.add({k:chiave,t:titolo,d:iso(),b}))}catch(e){ko++}
  f.disabled=false;f.value="";if(ko)alert(ko+" file non salvati: forse manca spazio.");elencoProve(z,chiave)};
 elencoProve(z,chiave)}
function album(){pagina("Album delle prove","Il tuo archivio segreto.","spilla");prove(app,"libero","Prova libera");
 const c=card("Tutte le prove","Non entrano nel backup testuale. Se cancelli i dati del browser, spariscono.");elencoProve(el("div","","",c),"")}

// ---------- Importa ----------
const LISTE=["ril","son","ipn","com","cre","mis","rac","inv","acq","ent","usc","sal"];
function unisci(x){
 if(!x||x.tipo!=="libro-hariel"||!x.dati||typeof x.dati!=="object")throw 0;
 const g=G(),d=x.dati;let n=0;
 LISTE.forEach(k=>{if(!Array.isArray(d[k]))return;const gia=new Set(g[k].map(y=>JSON.stringify(y)));
  d[k].forEach(y=>{if(y&&typeof y==="object"&&!gia.has(JSON.stringify(y))){g[k].push(y);n++}});
  if(["ril","son","ipn","com","mis","sal"].includes(k))g[k].sort((a,b)=>String(b.d).localeCompare(String(a.d)))});
 if(d.ab&&typeof d.ab==="object")Object.entries(d.ab).forEach(([k,v])=>{if(!Array.isArray(v))return;const p=g.ab[k]||[],q=[...new Set([...p,...v.map(String)])];n+=q.length-p.length;g.ab[k]=q});
 if(d.rito&&d.rito.n>g.rito.n)g.rito.n=Math.min(RITO.length,+d.rito.n||0);
 if(d.per&&!g.perI){g.per={...g.per,...d.per};g.perI=true}
 salva();return n}
function importa(){
 pagina("Importa i tuoi dati","Dal vecchio Training Book e dal Budget.","opz");
 const c=card("Scegli il file","Seleziona il file dati-libro.json. Se lo importi due volte, le voci uguali non si ripetono.");
 const f=el("input","","",c);f.type="file";f.accept=".json,application/json,text/plain";f.setAttribute("aria-label","File da importare");
 f.onchange=async()=>{if(!f.files[0])return;try{const n=unisci(JSON.parse(await f.files[0].text()));petali();alert("Fatto: "+n+" voci aggiunte.");mostra()}catch(e){alert("File non valido.");f.value=""}};
 el("p","Non caricare quel file su GitHub: il repository è pubblico.","avviso",c)}

// ---------- Indice ----------
function indice(padre){
 sett=0;
 const g=G(),ultimo=g.ril[0]&&g.ril[0].d,oggi_=(g.ab[iso()]||[]).length,box=el("div","","capitoli",padre),i=intime();
 [["Ogni giorno",[i&&["Il rito dei 30 giorni",g.rito.n>=RITO.length?"Completato":"Giorno "+g.rito.n,rito],["Abitudini",oggi_+" oggi",abitudini],["La mia giornata",g.gio.length+" momenti",giornata]]],
  ["Registri",[i&&["Rilasci",ultimo?(diff(iso(),ultimo)>90?"Fermo dal "+daIso(ultimo).getFullYear():Math.max(0,diff(iso(),ultimo))+" giorni di attesa"):"",rilasci],["Sonno",g.son.length?it(somma(g.son.slice(0,7),"h")/Math.min(7,g.son.length))+" ore in media":"",sonno],["Ipnosi",g.ipn.length||"",ipnosi],["Compiti svolti",g.com.length||"",compiti],["Album delle prove","",album]]],
  ["Crescita",[["Crediti",it(somma(g.cre.filter(x=>x.s==="Completato"),"c")),crediti],["Ruoli",g.ruoli.length?g.ruoli.length+" scelti":"",ruoli],["Competenze","",competenze],["Obiettivi",g.ob.length||"",obiettivi],["Le regole","",regole]]],
  ["Corpo e raccolte",[["Misure e taglie","",misure],["Raccolte",g.rac.length||"",raccolte]]],
  ["Budget",[["Budget rosa",g.ent.length?soldi(somma(g.ent,"v")-somma(g.usc,"v")):"",budget],["Piano degli acquisti",g.acq.length||"",acquisti],["Inventario",g.inv.length||"",inventario],["Salvadanaio",g.sal.length?soldi(somma(g.sal,"v")):"",salvadanaio]]]
 ].forEach(([t,v])=>{el("h2",t,"",box);v.filter(Boolean).forEach(([n,s,f])=>{const b=el("button","","voce",box,()=>f());el("span",n,"",b);el("small",String(s),"",b)})});
 const c=card("I vecchi dati","Porta qui quello che avevi scritto nei fogli Google.");el("button","Importa","vuoto",c,importa)}

window.LIBRO={indice,prove,rito,abitudini,iso,intime,
 torna(f){torna=f},
 oggi(){return{fatto:G().rito.u===iso(),n:G().rito.n,fine:G().rito.n>=RITO.length,ab:(G().ab[iso()]||[]).length}},
 pegno(t,v){G().sal.unshift({t,v,d:iso()})},
 valuta:()=>G().val};
})();
