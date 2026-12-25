// L'Accademia: lezioni, esami, sfide, stagioni e diploma. I testi sono in scuola-testi.js
(()=>{
const st=document.createElement("style");
st.textContent=`
.indice{border-top:1px solid var(--filo);margin-bottom:34px}
.indice button{display:grid;grid-template-columns:52px 1fr auto;gap:4px 12px;align-items:center;width:100%;text-align:left;border:0;border-bottom:1px solid var(--filo);background:none;padding:20px 0}
.indice b{grid-row:span 2;font:400 38px/1 Didot,Georgia,serif;color:var(--acc)}
.indice strong{font:400 23px/1.15 Didot,Georgia,serif}
.indice small{grid-column:2;opacity:.75}
.indice em{font-style:normal;font-size:13px;color:var(--acc);white-space:nowrap}
.indice .fatto b{opacity:.45}
.oggi-l{background:linear-gradient(160deg,var(--h1),var(--h2));color:#fff;padding:30px 24px 26px;margin-bottom:34px}
.oggi-l small{letter-spacing:.04em}
.oggi-l h2{font-size:32px;margin:8px 0 10px}
.oggi-l .vuoto{border-color:#fff;color:#fff;margin:14px 0 0}
.oggi-l .linea{background:#ffffff40}.oggi-l .linea i{background:#fff}
.mantra{font:italic 25px/1.35 Didot,Georgia,serif;text-align:center;margin:0 0 30px;color:var(--acc)}
.passi{padding-left:24px;margin:0 0 8px}
.passi li{font-size:17px}
.compito{border-left:3px solid var(--acc);padding:4px 0 4px 18px;margin:26px 0}
.compito p{font:21px/1.4 Didot,Georgia,serif;margin:4px 0 0}
.avviso{background:color-mix(in srgb,var(--acc) 11%,transparent);padding:14px 16px;font-size:14px;margin-bottom:18px}
.giorni{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0 18px}
.giorni i{width:26px;height:26px;border-radius:50%;border:1px solid var(--filo);display:grid;place-items:center;font:normal 11px/1 "Avenir Next",sans-serif}
.giorni .si{background:var(--h2);border-color:var(--h2);color:#fff}
.giorni .ora{border:2px solid var(--acc);font-weight:700}
.diploma{display:block;width:100%;height:auto;margin-bottom:18px;box-shadow:0 18px 40px -26px #3b162699}
.voti{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:14px}
.voti button{padding:12px 0;border:1px solid var(--filo);background:none}
.voti .on{background:var(--h2);border-color:var(--h2);color:#fff}`;
document.head.append(st);
IC.spilla="M12 3a6 6 0 1 1 0 12a6 6 0 0 1 0-12zM8.500 14l-1.500 7 5-3 5 3-1.500-7";

const MOD=ACCADEMIA.map(x=>({...x,lez:x.l.split("\n").map(r=>{
 const p=r.split("|");return{t:p[0],i:p[1]==="i",d:p[2],p:p[3].split(";").map(y=>y.trim()),c:p[4]}})}));
const chiave=(k,j)=>k+"."+j;

// Stato: si salva insieme al resto, quindi entra anche nel backup
function acc(){
 const a=dati.acc=dati.acc&&typeof dati.acc==="object"?dati.acc:{};
 [["l",{}],["app",{}],["es",{}],["sf",{}],["st",{}]].forEach(([k,v])=>{if(!a[k]||typeof a[k]!=="object")a[k]=v});
 if(!("intime" in a))a.intime=true;
 return a}
const vedi=x=>acc().intime||!x.i;
const lezioni=k=>MOD[k].lez.map((x,j)=>({...x,j})).filter(vedi);
const fatte=k=>lezioni(k).filter(x=>acc().l[chiave(k,x.j)]).length;
const promossa=k=>{const e=acc().es[k];return!!(e&&e.d)};
const totale=()=>MOD.reduce((n,_,k)=>n+lezioni(k).length,0);
const totFatte=()=>MOD.reduce((n,_,k)=>n+fatte(k),0);
const esami=()=>MOD.filter((_,k)=>promossa(k)).length;
function prossima(){
 for(let k=0;k<MOD.length;k++){
  const x=lezioni(k).find(y=>!acc().l[chiave(k,y.j)]);if(x)return{k,j:x.j,x};
  if(!promossa(k))return{k,esame:true}}
 return null}
const premio=s=>{dati.obb=Math.max(0,dati.obb+s)};// 15 punti l'uno, come gli ordini

// Generatore: aggiunge le nuove categorie una sola volta, senza toccare le scelte già fatte
Object.entries(TASK_SCUOLA).forEach(([c,t])=>{
 TASK[c]=t;CATT.push(c);t.split("\n").forEach(r=>{if(r.trim())LISTA.push({c,t:r.trim()})})});
function nuoveCategorie(){
 if(!dati.gt||dati.gt.scuola)return;
 dati.gt.scuola=true;
 Object.keys(TASK_SCUOLA).forEach(c=>{if(c!=="Intimità"&&!dati.gt.cat.includes(c))dati.gt.cat.push(c)});salva()}
const task0=pagine.task;
pagine.task=function(){gt();nuoveCategorie();task0()};

let aula="lezioni";
const pagina=(titolo,sotto,ic,indietro)=>{
 pulisci();const t=testa(titolo,sotto,ic,true);
 if(indietro)t.querySelector("button").onclick=indietro};

function cartaOggi(padre,titolo){
 const p=prossima(),c=el("section","","oggi-l",padre);
 el("small",titolo,"",c);
 if(!p){
  el("h2","Hai finito tutto","",c);el("p","L'Accademia è tua. Il diploma ti aspetta.","",c);
  el("button","Vedi il diploma","vuoto",c,diploma);return c}
 const m=MOD[p.k];
 el("h2",p.esame?"Esame di "+m.n:p.x.t,"",c);
 el("p",p.esame?"Hai completato le lezioni. Mostrami che cosa sai fare.":p.x.d,"",c);
 linea(c,totFatte()/totale());
 el("small",totFatte()+" lezioni su "+totale()+", "+esami()+" esami su "+MOD.length,"",c);
 el("button",p.esame?"Vai all'esame":"Apri la lezione","vuoto",c,()=>{
  tab="scuola";p.esame?esame(p.k):lezione(p.k,p.j)});
 return c}

function modulo(k){
 const m=MOD[k];pagina(m.n,m.s,"scuola");
 el("p","«"+m.m+"»","mantra");
 const c=card("Lezioni",fatte(k)+" completate su "+lezioni(k).length);
 linea(c,fatte(k)/lezioni(k).length);
 lezioni(k).forEach(x=>riga(c,!!acc().l[chiave(k,x.j)],x.t,()=>lezione(k,x.j)));
 const e=card("Esame",promossa(k)?"Superato il "+new Date(acc().es[k].d).toLocaleDateString("it-IT")+", con voto "+acc().es[k].v+" su 10.":"Tre prove pratiche. Puoi darlo quando ti senti pronta.");
 el("button",promossa(k)?"Rivedi l'esame":"Vai all'esame",promossa(k)?"vuoto":"btn",e,()=>esame(k))}

function lezione(k,j){
 const x=MOD[k].lez[j],id=chiave(k,j),a=acc();
 pagina(x.t,MOD[k].n,"scuola",()=>modulo(k));
 const c=card("",x.d);
 if(x.i)el("p","Lezione intima. Vai piano e fermati quando vuoi.","avviso",c);
 const o=el("ol","","passi",c);x.p.forEach(p=>el("li",p,"",o));
 const q=el("div","","compito",c);el("small","Il tuo compito","",q);el("p",x.c,"",q);
 const n=el("textarea","","",c);n.rows=3;n.placeholder="Appunti, solo per te";n.value=a.app[id]||"";n.setAttribute("aria-label","Appunti della lezione");
 n.onchange=()=>{const v=n.value.trim();if(v)a.app[id]=v;else delete a.app[id];salva()};
 const lista=lezioni(k),pos=lista.findIndex(y=>y.j===j),dopo=lista[pos+1];
 const avanti=()=>dopo?lezione(k,dopo.j):promossa(k)?modulo(k):esame(k);
 if(!a.l[id])el("button","Compito fatto","btn",c,()=>{
  n.onchange();a.l[id]=Date.now();premio(1);salva();petali();avanti()});
 else{
  el("p","Completata il "+new Date(a.l[id]).toLocaleDateString("it-IT")+".","",c);
  el("button","Segna come da rifare","link",c,()=>{delete a.l[id];premio(-1);salva();lezione(k,j)})}
 el("button","Copia gli appunti nel Diario","link",c,()=>{
  n.onchange();if(!a.app[id])return alert("Scrivi prima qualche appunto.");
  dati.note.unshift({d:Date.now(),u:"🎀 Scuola",t:x.t+"\n"+a.app[id]});salva();alert("Aggiunto al Diario.")});
 el("button",dopo?"Prossima: "+dopo.t:"Vai all'esame","vuoto",app,avanti);
 LIBRO.prove(app,"l"+id,x.t)}

function esame(k){
 const m=MOD[k],a=acc(),e=a.es[k]=a.es[k]||{p:[],v:0};
 pagina("Esame",m.n,"spilla",()=>modulo(k));
 const c=card("Prove pratiche","Segna solo ciò che hai fatto davvero.");
 m.e.forEach((t,i)=>{
  const f=e.p.includes(i);
  riga(c,f,t,()=>{if(e.d)return;e.p=f?e.p.filter(x=>x!==i):[...e.p,i];salva();esame(k)})});
 if(e.d){
  el("p","Superato con "+e.v+" su 10. "+(e.v>8?"Impeccabile.":"Brava. La sincerità vale più del voto."),"",c);
  el("button","Rifai l'esame","link",c,()=>{premio(-3);a.es[k]={p:[],v:0};salva();esame(k)});
  if(esami()===MOD.length)el("button","Vedi il diploma","btn",c,diploma);
  return}
 const q=card("Il tuo voto","Quanto sei soddisfatta di te?");
 const g=el("div","","voti",q);
 [6,7,8,9,10].forEach(v=>{const b=el("button",String(v),e.v===v?"on":"",g,()=>{e.v=v;salva();esame(k)});b.setAttribute("aria-pressed",e.v===v)});
 el("button","Consegna a Madame","btn",q,()=>{
  if(e.p.length<m.e.length)return alert("Mancano ancora delle prove. Non c'è fretta.");
  if(!e.v)return alert("Datti un voto.");
  e.d=Date.now();premio(3);salva();petali();esami()===MOD.length?diploma():modulo(k)})}

// ---------- Sfide ----------
const chiaveOggi=()=>giorno(new Date());
function sfida(s){
 const a=acc(),x=a.sf[s.id],g=s.g.split("\n");
 pagina(s.n,s.s,"fiocco");
 let c=card("",g.length+" giorni, un compito al giorno. Se ne salti uno, riprendi da dove eri.");
 el("p",s.a,"avviso",c);
 if(!x){
  let modo=0;
  if(s.modi){
   const z=el("div","","",c),disegna=()=>{
    z.replaceChildren();scelte(z,s.modi.map((m,i)=>[i,m[0]]),i=>i===modo,i=>{modo=i;disegna()});
    el("p",s.modi[modo][1],"",z)};
   disegna()}
  const e=el("label","","etic",c);e.append("Pegno o cauzione, facoltativo ("+LIBRO.valuta()+")");
  const pg=el("input","","",e);pg.inputMode="decimal";pg.placeholder="0";
  el("p","Se abbandoni, l'importo va nel tuo Salvadanaio e lo spendi per un desiderio. Non lo paghi a nessuno.","",c);
  el("button","Accetto la sfida","btn",c,()=>{
   const v=Math.min(500,Math.max(0,parseFloat(pg.value.replace(",","."))||0));
   a.sf[s.id]={i:0,u:"",m:modo,p:v};salva();petali();sfida(s)});return}
 const fine=x.i>=g.length;
 const d=el("div","","giorni",c);d.setAttribute("aria-label",x.i+" giorni completati su "+g.length);
 g.forEach((_,i)=>el("i",String(i+1),i<x.i?"si":i===x.i?"ora":"",d));
 if(x.p)el("p","In palio: "+x.p.toLocaleString("it-IT")+" "+LIBRO.valuta()+".","",c);
 if(s.modi)el("p","Modalità "+s.modi[x.m||0][0]+". "+s.modi[x.m||0][1],"",c);
 if(fine){
  el("h2","Sfida completata","",c);el("p",LODI[numGiorno()%LODI.length],"",c);
  el("button","Ricomincia","vuoto",c,()=>{delete a.sf[s.id];salva();sfida(s)});return}
 const gia=x.u===chiaveOggi(),q=el("div","","compito",c);
 el("small",gia?"Domani":"Giorno "+(x.i+1),"",q);el("p",g[x.i],"",q);
 if(gia)el("p","Per oggi hai finito. Riposa.","",c);
 else el("button","Fatto per oggi","btn",c,()=>{x.i++;x.u=chiaveOggi();premio(1);if(x.i>=g.length){x.f=Date.now();premio(2)}salva();petali();sfida(s)});
 el("button","Safeword «"+dati.safe+"»: chiudo la sfida","vuoto",c,()=>{
  if(!confirm("Chiudere la sfida? I punti presi restano tuoi."))return;
  if(x.p&&confirm("Versi il pegno nel Salvadanaio? Se ti sei fermata per il tuo benessere, scegli Annulla: non devi nulla."))LIBRO.pegno("Sfida interrotta: "+s.n,x.p);
  delete a.sf[s.id];salva();coccole()});
 LIBRO.prove(app,"s"+s.id,s.n)}

// ---------- Stagioni ----------
function inStagione(s,d=new Date()){
 const o=String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
 return s[1]<=s[2]?o>=s[1]&&o<=s[2]:o>=s[1]||o<=s[2]}
// L'anno di riferimento è quello d'inizio, così Capodanno non si azzera a mezzanotte
function annoDi(s){const d=new Date();return d.getFullYear()-(s[1]>s[2]&&d.getMonth()<6?1:0)}
function stagione(padre,s){
 const a=acc(),k=s[0]+annoDi(s),f=a.st[k]||[],c=el("section","","card",padre);
 el("h2",s[0],"",c);el("p",s[3],"",c);
 s[4].forEach((t,i)=>{const ok=f.includes(i);
  riga(c,ok,t,()=>{
   const n=ok?f.filter(x=>x!==i):[...f,i];if(n.length)a.st[k]=n;else delete a.st[k];
   premio(ok?-1:1);salva();if(!ok&&n.length===s[4].length)petali();mostra(true)})})}

// ---------- Diploma ----------
function disegnaDiploma(){
 const k=document.createElement("canvas");k.width=1400;k.height=1000;
 const g=k.getContext("2d"),ok=esami()===MOD.length;
 const serif="Didot,Georgia,serif",cen=(t,y,f,col)=>{
  g.font=f;g.fillStyle=col;let px=parseInt(/(\d+)px/.exec(f)[1]);
  while(g.measureText(t).width>1120&&px>20){px-=2;g.font=f.replace(/\d+px/,px+"px")}
  g.fillText(t,700,y)};
 g.fillStyle="#fffaf5";g.fillRect(0,0,1400,1000);
 g.strokeStyle="#c79a57";g.lineWidth=3;g.strokeRect(36,36,1328,928);g.lineWidth=1;g.strokeRect(50,50,1300,900);
 g.textAlign="center";
 cen("Accademia",190,"92px "+serif,"#9c2154");
 cen("si certifica che",265,"italic 32px "+serif,"#4a1738");
 cen(dati.nome||"Una brava allieva",385,"88px "+serif,"#4a1738");
 g.strokeStyle="#d9b99a";g.beginPath();g.moveTo(360,425);g.lineTo(1040,425);g.stroke();
 cen("ha completato con grazia i dodici moduli",495,"34px "+serif,"#4a1738");
 cen(MOD.slice(0,6).map(m=>m.n).join(", ")+",",560,"italic 26px "+serif,"#7a4560");
 cen(MOD.slice(6).map(m=>m.n).join(", "),598,"italic 26px "+serif,"#7a4560");
 const voti=Object.values(acc().es).filter(e=>e.d).map(e=>e.v);
 if(ok)cen("Voto medio "+(voti.reduce((a,b)=>a+b,0)/voti.length).toFixed(1).replace(".",",")+" su 10",675,"34px "+serif,"#9c2154");
 const r=g.createRadialGradient(685,775,8,700,790,75);r.addColorStop(0,"#e8638f");r.addColorStop(.6,"#a01650");r.addColorStop(1,"#6f0f38");
 g.fillStyle=r;g.beginPath();g.arc(700,790,68,0,7);g.fill();
 g.save();g.translate(652,742);g.scale(4,4);g.strokeStyle="#ffd9e6";g.lineWidth=1.2;g.stroke(new Path2D(IC.fiocco));g.restore();
 g.textAlign="left";g.fillStyle="#4a1738";g.font="28px "+serif;
 const ultimo=Math.max(...Object.values(acc().es).map(e=>e.d||0));
 g.fillText(ok?new Date(ultimo).toLocaleDateString("it-IT",{day:"numeric",month:"long",year:"numeric"}):"Data",130,880);
 g.textAlign="right";g.font="italic 40px "+serif;g.fillText("Goddess Selene",1270,880);
 if(!ok){g.fillStyle="#fffaf5b8";g.fillRect(51,51,1298,898);g.textAlign="center";cen(esami()+" esami su "+MOD.length,520,"72px "+serif,"#9c2154")}
 return k}
function diploma(){
 pagina("Il diploma",esami()===MOD.length?"Te lo sei meritato, e non costa nulla.":"Si sblocca con tutti gli esami.","spilla");
 const k=disegnaDiploma();k.className="diploma";k.setAttribute("role","img");k.setAttribute("aria-label","Anteprima del diploma");app.append(k);
 if(esami()===MOD.length)el("button","Salva l'immagine","btn",app,()=>k.toBlob(async b=>{
  const f=new File([b],"diploma.png",{type:"image/png"});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==="AbortError")return}}
  const u=URL.createObjectURL(b),l=document.createElement("a");l.href=u;l.download="diploma.png";l.click();setTimeout(()=>URL.revokeObjectURL(u),5e3)}));
 const c=card("Pagella");
 MOD.forEach((m,i)=>riga(c,promossa(i),m.n+(promossa(i)?", "+acc().es[i].v+" su 10":""),()=>modulo(i)))}

// ---------- Pagina Scuola ----------
pagine.scuola=function(){
 const a=acc();
 testa("L'Accademia","Per donne che si scelgono.","scuola");
 const s=el("div","","scorri");
 [["lezioni","Lezioni"],["libro","Libro"],["sfide","Sfide"],["stagioni","Stagioni"],["percorso","Percorso"],["guide","Guide"]].forEach(([id,t])=>{
  const b=el("button",t,id===aula?"on":"",s,()=>{aula=id;const p=s.scrollLeft;mostra(true);const n=app.querySelector(".scorri");if(n)n.scrollLeft=p});
  b.setAttribute("aria-pressed",id===aula)});
 if(aula==="lezioni"){
  cartaOggi(app,"La tua prossima lezione");
  const o=el("div","","indice");
  MOD.forEach((m,k)=>{
   const b=el("button","",promossa(k)?"fatto":"",o,()=>modulo(k));
   el("b",String(k+1),"",b);el("strong",m.n,"",b);
   el("em",promossa(k)?"Superato":fatte(k)+"/"+lezioni(k).length,"",b);el("small",m.s,"",b)});
  el("button","Diploma e pagella","vuoto",app,diploma);
  const c=card("Lezioni intime","Piacere, attesa e giocattoli. Puoi nasconderle, con le sfide dello stesso tipo.");
  scelte(c,[[true,"Mostra"],[false,"Nascondi"]],x=>x===a.intime,x=>{a.intime=x;salva();mostra(true)})
 }else if(aula==="libro"){
  LIBRO.torna(()=>{tab="scuola";aula="libro";mostra()});
  LIBRO.indice(app)
 }else if(aula==="sfide"){
  const mese=new Date().getMonth(),stato=x=>a.sf[x.id]&&!a.sf[x.id].f?0:x.mesi&&x.mesi.includes(mese)?1:2;
  SFIDE.filter(vedi).sort((x,y)=>stato(x)-stato(y)).forEach(x=>{
   const p=a.sf[x.id],n=x.g.split("\n").length,c=card(x.n,x.s+".");
   if(p){linea(c,p.i/n);el("p",p.f?"Completata.":"Giorno "+Math.min(n,p.i+1)+" di "+n+(p.u===chiaveOggi()?", fatto.":"."),"",c)}
   el("button",p?(p.f?"Rivedi":"Continua"):"Scopri la sfida",p&&!p.f?"btn":"vuoto",c,()=>sfida(x))})
 }else if(aula==="stagioni"){
  const ora=STAGIONI.filter(x=>inStagione(x));
  if(ora.length)ora.forEach(x=>stagione(app,x));
  else card("Nessuna festa in arrivo","Intanto puoi sbirciare le altre.");
  el("h2","Le altre stagioni");
  STAGIONI.filter(x=>!inStagione(x)).forEach(x=>stagione(app,x))
 }else if(aula==="percorso"){
  const c=card("21 tappe","Senza fretta, nell'ordine che preferisci.");
  linea(c,dati.perc.length/PERCORSO.length);
  PERCORSO.forEach((t,i)=>{const f=dati.perc.includes(i);
   riga(c,f,t,()=>{dati.perc=f?dati.perc.filter(x=>x!==i):[...dati.perc,i];salva();if(!f)petali();mostra(true)})})
 }else{
  const g=el("div","","griglia");
  GUIDE.forEach(x=>{const b=el("button","","card",g,()=>dettaglio(x));el("span",x[0],"",b);b.append(x[1])})}};

// ---------- Home: lezione del giorno, sfida in corso, stagione ----------
const home0=pagine.home;
pagine.home=function(){
 home0();
 const prima=app.querySelector(".modulo"),z=el("div");
 cartaOggi(z,"Dall'Accademia");
 const corso=SFIDE.filter(vedi).find(x=>{const p=acc().sf[x.id];return p&&!p.f&&p.u!==chiaveOggi()});
 if(corso){
  const p=acc().sf[corso.id],m=el("section","","modulo",z);
  el("h2",corso.n,"",m);el("p","Giorno "+(p.i+1)+": "+corso.g.split("\n")[p.i],"",m);
  el("button","Apri la sfida","btn",m,()=>{tab="scuola";aula="sfide";sfida(corso)})}
 const o=LIBRO.oggi(),b=el("section","","modulo",z);
 el("h2","Il Libro di oggi","",b);el("p",(LIBRO.intime()?(o.fine?"Rito completato. ":o.fatto?"Rito di oggi fatto. ":"Rito: giorno "+o.n+". "):"")+(o.ab===1?"Un'abitudine segnata.":o.ab+" abitudini segnate."),"",b);
 const d=el("div","","due",b),vai=f=>()=>{tab="scuola";aula="libro";LIBRO.torna(()=>{tab="scuola";aula="libro";mostra()});f()};
 if(LIBRO.intime())el("button","Rito","btn",d,vai(LIBRO.rito));el("button","Abitudini","vuoto",d,vai(LIBRO.abitudini));
 const s=STAGIONI.find(x=>inStagione(x));
 if(s){
  const n=(acc().st[s[0]+annoDi(s)]||[]).length,m=el("section","","modulo",z);
  if(n<s[4].length){el("h2",s[0],"",m);el("p",s[3],"",m);
   el("button","Vedi i compiti di stagione","vuoto",m,()=>{tab="scuola";aula="stagioni";mostra()})}else m.remove()}
 if(prima)prima.before(z)};
mostra();
})();
