(()=>{
let standard,atelier;
function setMode(D,isV6){
 D.freya6=isV6;D.revisione53=true;D.vetrina=false;D.atelierFreya=isV6;D.freyaLocale=false;D.clip=false;D.idFile=Date.now();
 if(isV6){D.coordinato="A";D.atGonna=true;D.atCalze=true;D.atScarpe=false;D.gia=1;
 D.primaFreya6=D.v;D.v=D.lookFreya6||{}}
 else if(D.primaFreya6){D.lookFreya6=D.v;D.v=D.primaFreya6;delete D.primaFreya6}
 salva();window.CAMERINO()
}
async function matchV6(f){
 if(!f||!f.slice)return false;
 try{const h=new DataView(await f.slice(0,20).arrayBuffer());if(h.getUint32(0,true)!==0x46546c67)return false;
 const n=h.getUint32(12,true);if(n>16777216)return false;
 const g=JSON.parse(await f.slice(20,20+n).text());
 return g.nodes.some(o=>o.extras?.atelier_id==='atelier_freya_8k')&&g.nodes.some(o=>o.extras?.atelier_slot==='Body'&&g.meshes[o.mesh]?.primitives.length===1)&&([6,7].includes(g.asset?.extras?.version)||g.nodes.some(o=>[6,7].includes(o.extras?.atelier_version)))
 }catch{return false}
}
(()=>{
const st=document.createElement("style");
st.textContent=`
.scena{position:sticky;top:0;z-index:4;margin:0 -20px 18px;height:62vh;min-height:380px;background:radial-gradient(circle at 50% 35%,#fdeef4,#dfa9c0 62%,#84335a);overflow:hidden;touch-action:none}
.scena canvas{display:block;width:100%;height:100%}
.scena .su{position:absolute;left:12px;top:calc(12px + env(safe-area-inset-top));border:0;border-radius:99px;background:#3b1626b3;color:#fff;padding:9px 16px}
.scena .viste{position:absolute;right:12px;bottom:12px;display:flex;flex-direction:column;gap:8px}
.scena .viste button{border:0;border-radius:99px;background:#3b1626b3;color:#fff;padding:8px 14px;font-size:13px}
.scena .arnesi{position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top));display:flex;gap:8px}
.scena .arnesi button{border:0;border-radius:99px;background:#3b1626b3;color:#fff;padding:9px 14px;font-size:13px}
.scena canvas{cursor:grab;outline-offset:-4px}.scena canvas:active{cursor:grabbing}
.scena:fullscreen{height:100vh;margin:0}
.voce-tx{display:flex;align-items:center;gap:14px;padding:12px 0;border-top:1px solid color-mix(in srgb,var(--acc) 16%,transparent)}.testo-tx{flex:1;min-width:0}.testo-tx strong{display:block;font-weight:600;line-height:1.3}.testo-tx span{font-size:13px;opacity:.75}.carica-tx{position:relative;border:1px solid var(--acc);color:var(--acc);border-radius:3px;padding:10px 16px;font-size:14px;cursor:pointer;flex:none}.carica-tx input{position:absolute;inset:0;opacity:0;margin:0;padding:0;cursor:pointer}.carica-tx:focus-within{outline:2px solid var(--acc);outline-offset:2px}.opzioni-tx{padding:0 0 12px}
.scena p{position:absolute;left:20px;right:20px;top:45%;text-align:center;color:#3b1626}
.provino .vetrina{display:grid;grid-template-columns:repeat(3,1fr);gap:14px 8px;margin:12px 0}
.provino .capo .link{display:none}.provino .capo .nome{font-size:13px;line-height:1.25;margin:6px 0 0}
.provino .foto{padding:6px}.provino .foto.mia{padding:0}
.toni{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px}
.toni button{width:38px;height:38px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px var(--filo)}
.toni .on{box-shadow:0 0 0 3px var(--acc)}
.scena .arnesi{left:auto}.scena .posa-mia{position:absolute;left:12px;bottom:12px;display:flex;gap:8px;flex-wrap:wrap;max-width:calc(100% - 120px)}
.scena .posa-mia button{border:0;border-radius:99px;background:#3b1626b3;color:#fff;padding:8px 14px;font-size:13px}.scena .posa-mia .on{background:#fff;color:#3b1626}
.scena .carico{position:absolute;left:50%;top:auto;right:auto;bottom:16px;transform:translateX(-50%);margin:0;padding:7px 14px;border-radius:99px;background:#3b1626cc;color:#fff;font-size:13px;white-space:nowrap}
.pannello{--pa:18px}
.pannello .capo-pan{position:sticky;top:var(--hs,56vh);z-index:3;background:var(--a);margin:0 -18px;padding:0 18px;border-bottom:1px solid color-mix(in srgb,var(--acc) 20%,transparent)}
.schede{display:grid;grid-template-columns:repeat(5,1fr)}
.schede button{border:0;background:none;padding:14px 2px 12px;font-size:15px;border-bottom:3px solid transparent;color:var(--ink)}
.schede [aria-selected=true]{border-color:var(--acc);color:var(--acc);font-weight:650}
.indosso{display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:9px 0 10px;min-height:52px}
@media(max-width:699px){.capo-pan .indosso{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}}
.indosso .capino{display:flex;flex:none;align-items:stretch;border:1px solid color-mix(in srgb,var(--acc) 38%,transparent);border-radius:4px;background:var(--campo);font-size:13px;overflow:hidden}
.indosso .capino button{border:0;background:none;padding:7px 4px 7px 10px;max-width:142px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.indosso .capino .via{padding:7px 11px 7px 7px;color:var(--acc);font-size:15px;line-height:1}.indosso .capino .via:hover{background:var(--acc);color:#fff}
.indosso .azione{flex:none;border:0;background:none;color:var(--acc);font-size:13px;padding:8px 6px;white-space:nowrap}.foglio small{display:block;margin:4px 0 0}.indosso em{font-style:normal;font-size:14px;opacity:.75}
.foglio{padding:18px 0 40px}.foglio h2{margin:0 0 12px;font-size:22px}.foglio section{margin:0 0 30px}.foglio section>p{font-size:15px}
.foglio .chip{gap:7px;margin-bottom:14px}.foglio .chip button{padding:8px 13px;font-size:14px;border-radius:4px;border-color:color-mix(in srgb,var(--acc) 34%,transparent)}
.cerca{display:flex;gap:8px;margin-bottom:12px}.cerca input,.cerca select{margin:0;padding:10px 12px;font-size:15px;border-radius:4px}.cerca select{flex:none;width:auto}
.reparti{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px}.reparti button{border:1px solid transparent;border-radius:4px;background:color-mix(in srgb,var(--acc) 7%,transparent);padding:7px 11px;font-size:14px}
.reparti .on{background:var(--h2);color:#fff}.reparti .pieno:after{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;background:currentColor;margin-left:7px;vertical-align:middle;opacity:.8}
.addosso{border:1px solid color-mix(in srgb,var(--acc) 34%,transparent);border-radius:6px;background:var(--campo);margin-bottom:18px}
.addosso>div{display:flex;align-items:center;gap:10px;padding:10px 14px}.addosso strong{flex:1;font-weight:600;font-size:15px;line-height:1.3}
.addosso .link{padding:6px 0}.addosso details{border-top:1px solid color-mix(in srgb,var(--acc) 16%,transparent);padding:0 14px}.addosso summary{padding:11px 0;cursor:pointer;color:var(--acc);font-size:15px}
.addosso details p{font-size:14px;margin:4px 0 8px}.addosso .toni{gap:8px;margin-bottom:12px}.addosso .toni button,.addosso .toni label{width:30px;height:30px}
.toni .libero{position:relative;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px var(--filo);background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red);cursor:pointer;overflow:hidden}.toni .libero input{position:absolute;inset:0;opacity:0;padding:0;margin:0;cursor:pointer}
.foglio select{padding:10px 12px;border-radius:4px;font-size:15px}
.pannello .vetrina{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px 8px;margin:0 0 14px}
.pannello .capo .link{display:none}.pannello .capo .nome{font-size:13px;line-height:1.25;margin:6px 0 0}.pannello .foto{padding:6px}.pannello .foto.mia{padding:0}
.pannello .capo.indossato .foto{outline:3px solid var(--acc);outline-offset:-3px}.pannello .capo.indossato .nome{color:var(--acc);font-weight:600}.pannello .capo.indossato .nome:after{content:" ✕ togli";font-weight:400;white-space:nowrap}
.cursore{display:grid;grid-template-columns:1fr auto;gap:2px 10px;align-items:baseline;margin:0 0 14px;font-size:15px}.cursore output{font-size:14px;opacity:.8;font-variant-numeric:tabular-nums}
.cursore input[type=range]{grid-column:1/-1;width:100%;height:28px;margin:0;padding:0;border:0;background:none;accent-color:var(--acc);cursor:pointer}
#misure-cm{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:0 0 18px}#misure-cm div{padding:10px 4px 8px;text-align:center;background:color-mix(in srgb,var(--acc) 7%,transparent);border-radius:4px}#misure-cm strong{display:block;font:400 26px/1 Didot,Georgia,serif;font-variant-numeric:lining-nums}#misure-cm span{font-size:12.5px;opacity:.8}
@media(max-width:999px){.scena{height:var(--hs,56vh);min-height:0;margin-bottom:0}}
@media(max-width:400px){.schede button{font-size:14px}}
@media(min-width:1000px){
main:has(>.scena)>.pannello.pannello{grid-column:2;grid-row:1;margin:0;height:100vh;overflow-y:auto;position:sticky;top:0;padding:0 24px;scrollbar-gutter:stable}
.pannello .capo-pan{top:0;margin:0 -24px;padding:6px 24px 0}.pannello .foglio{padding-bottom:60px}
.scena .posa-mia{left:20px;bottom:20px}}
@media(min-width:1500px){.pannello .vetrina{grid-template-columns:repeat(4,minmax(0,1fr))}}
`;
document.head.append(st);

const FONTE="https://raw.githubusercontent.com/kblood/CharacterCreator/master/output/";
const PELLI=["#f3d3c0","#e6b698","#cf9a74","#a06a48","#68422f"],CAPELLI=["#241814","#5d3826","#b97a42","#ead09a","#a52f1c","#f09cc2","#b195da"];
const IRIDI=["#7a5230","#4f7f9e","#5e7f4c","#8f8f98","#3a2416","#8a5fb0"];
const MT=window.MATERIA;
let T=null,Carica=null,corpoG=null;
const capelliG={};
function stato3(){
 const d=dati.modello=dati.modello||{},b={seno:1,vita:1,fianchi:1,sedere:1,spalle:1,pelle:PELLI[0],chioma:CAPELLI[1],posa:"eleganza",...Object.fromEntries(VISO.map(x=>[x[1],x[4]])),vsorriso:.55,scena:"atelier",guarda:true,qualita:"auto",corpo:"donna",rilievo:.8,trucco:1,iride:IRIDI[0],v:{}};
 Object.keys(b).forEach(k=>{if(!(k in d))d[k]=b[k]});
 if(!d.revisione53){
  if(d.vetrina&&d.ultimoLookFreya?.v&&!Object.keys(d.v).length)d.v=d.ultimoLookFreya.v;
  if(d.freyaLocale||d.atelierFreya){d.mio=false;d.clip=false}
  if(d.v.intimo){const key=posto(d.v.intimo);if(key&&key!=="intimo"){d.v[key]??=d.v.intimo;delete d.v.intimo}}
  d.revisione53=true
 }
 if(!PELLI.includes(d.pelle))d.pelle=PELLI[0];
 return d}
async function motore(){
 if(window.FreyaLocale?.T){T=window.FreyaLocale.T;Carica=new window.FreyaLocale.GLTFLoader();return}
 if(T)return;
 const v="three@0.180.0",vie=[["https://cdn.jsdelivr.net/npm/"+v+"/+esm","https://cdn.jsdelivr.net/npm/"+v+"/examples/jsm/loaders/GLTFLoader.js/+esm"],["https://esm.sh/"+v,"https://esm.sh/"+v+"/examples/jsm/loaders/GLTFLoader.js"]];
 let err;
 for(const [a,b] of vie)try{const t=await import(a),l=await import(b);Carica=new l.GLTFLoader();T=t;return}catch(e){err=e}
 throw err}
let FBX=null;
async function caricaFBX(){if(FBX)return FBX;const v="three@0.180.0";let err;for(const u of["https://cdn.jsdelivr.net/npm/"+v+"/examples/jsm/loaders/FBXLoader.js/+esm","https://esm.sh/"+v+"/examples/jsm/loaders/FBXLoader.js"])try{return FBX=new(await import(u)).FBXLoader()}catch(e){err=e}throw err}
const cam=(d,s)=>Math.exp(-d*d/(s*s)),liscia=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};

// ---------- Corpo: lettura del modello e misure ----------
function parti(scena){const l=[];scena.updateMatrixWorld(true);scena.traverse(o=>{if(o.isMesh)l.push(o)});return l}
const eMat=(m,re)=>re.test((Array.isArray(m.material)?m.material[0]:m.material).name||"")||re.test(m.name||"");
async function caricaCorpo(){
 if(corpoG)return corpoG;
 const g=await Carica.loadAsync(FONTE+"base_body.glb"),l=parti(g.scene);
 const pelle=l.find(m=>eMat(m,/skin/i))||l.slice().sort((a,b)=>b.geometry.attributes.position.count-a.geometry.attributes.position.count)[0];
 const ossa={},v=new T.Vector3();
 if(pelle.skeleton)pelle.skeleton.bones.forEach(b=>{b.getWorldPosition(v);ossa[b.name.toLowerCase()]={b,p:v.toArray()}});
 const osso=re=>Object.entries(ossa).find(([n])=>re.test(n));
 // Peso di un ramo dello scheletro su ogni punto della pelle
 const n=pelle.geometry.attributes.position.count,si=pelle.geometry.attributes.skinIndex,sw=pelle.geometry.attributes.skinWeight;
 const ramo=re=>{
  const w=new Float32Array(n),o=osso(re);if(!o||!si)return w;
  const s=new Set();o[1].b.traverse(x=>{const i=pelle.skeleton.bones.indexOf(x);if(i>=0)s.add(i)});
  for(let i=0;i<n;i++){let t=0;["getX","getY","getZ","getW"].forEach(k=>{if(s.has(si[k](i)))t+=sw[k](i)});w[i]=t}
  return w};
 const L="[._-]?(l|left)$|(l|left)[._-]?";
 const nomi={bs:/^(upperarm|upper_arm|leftarm)[._-]?(l|left)?$/,bd:/^(upperarm|upper_arm|rightarm)[._-]?(r|right)?$/};
 const cerca3=(base,lato)=>new RegExp("^"+base+"[._-]?"+lato+"$");
 const W={};
 [["s","l"],["d","r"]].forEach(([k,x])=>{W["b"+k]=ramo(cerca3("upperarm",x));W["m"+k]=ramo(cerca3("hand",x));W["p"+k]=ramo(cerca3("foot",x));W["t"+k]=ramo(cerca3("ball",x))});
 W.testa=ramo(/^head$/);W.collo=ramo(/^neck/);
 const J=re=>{const o=osso(re);return o?o[1].p:null};
 const G={spalla:J(/^upperarm[._-]?l$/),polso:J(/^hand[._-]?l$/),anca:J(/^thigh[._-]?l$/),ginocchio:J(/^calf[._-]?l$/),caviglia:J(/^foot[._-]?l$/),punta:J(/^ball[._-]?l$/),collo:J(/^neck/),testa:J(/^head$/)};
 if(!G.spalla||!G.anca||!G.caviglia||!G.collo)throw new Error("scheletro non riconosciuto");
 const lato=G.spalla[0]>0?1:-1;
 // Punti doppi sulle cuciture: stessa posizione, stessa normale
 const p=pelle.geometry.attributes.position,mappa=new Map(),gemello=new Int32Array(n);
 for(let i=0;i<n;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(x=>Math.round(x*2e4)).join();if(!mappa.has(k))mappa.set(k,mappa.size);gemello[i]=mappa.get(k)}
 return corpoG={l,pelle,W,G,lato,gemello,gruppi:mappa.size}}
const VISO=[["Labbra","vlabbra","face_lips_decr","face_lips_incr",.45],["Occhi","vocchi","face_eye_size_decr","face_eye_size_incr",.4],["Taglio degli occhi","vtaglio","face_eye_tilt_decr","face_eye_tilt_incr",.2],["Zigomi","vzigomi","face_cheekbones_decr","face_cheekbones_incr",.3],["Mascella","vmasc","face_jaw_width_decr","face_jaw_width_incr",-.5],["Mento","vmento","face_chin_decr","face_chin_incr",-.25],["Naso","vnaso","face_nose_width_decr","face_nose_width_incr",-.5]];
function pesi(m,P){
 // Nomi letti dal modello: sesso, taglia del seno e correzioni combinate
 const d=m.morphTargetDictionary||{},n=Object.keys(d),puri=n.filter(x=>!/^corr/i.test(x)),w={};
 const fem=puri.find(x=>/female/i.test(x))||puri.find(x=>/(gender|sex).*(min|neg|low|_f$)/i.test(x));
 if(fem)w[fem]=1;
 const su=puri.find(x=>/cup.*(max|pos)/i.test(x)),giu=puri.find(x=>/cup.*(min|neg)/i.test(x)),sodo=puri.find(x=>/firm.*(max|pos)/i.test(x));
 const s=P.seno-1;if(s>0&&su)w[su]=s;if(s<0&&giu)w[giu]=-s;if(sodo)w[sodo]=.6;if(d.proportions_ideal!==undefined)w.proportions_ideal=.8;["weight_min",.35,"muscle_min",.45].forEach((k,i,a)=>{if(i%2===0&&d[k]!==undefined)w[k]=a[i+1]});const pun=n.find(x=>/breast_point_decr/i.test(x));if(pun)w[pun]=.75;
 VISO.forEach(([,k,a,b])=>{const v=P[k]||0;if(v>0&&d[b]!==undefined)w[b]=v;if(v<0&&d[a]!==undefined)w[a]=-v});
 n.forEach(x=>{const c=/^corr_(.+)__(.+)$/i.exec(x);if(c&&w[c[1]]&&w[c[2]])w[x]=Math.min(1.3,w[c[1]]*w[c[2]])});
 return w}
function cuoci(m,w){
 const g=m.geometry,p=g.attributes.position,n=p.count,o=new Float32Array(n*3);
 for(let i=0;i<n;i++){o[i*3]=p.getX(i);o[i*3+1]=p.getY(i);o[i*3+2]=p.getZ(i)}
 const mp=g.morphAttributes.position||[],rel=g.morphTargetsRelative;
 Object.entries(w).forEach(([k,v])=>{
  const a=mp[(m.morphTargetDictionary||{})[k]];if(!a||!v)return;
  for(let i=0;i<n;i++){
   o[i*3]+=v*(a.getX(i)-(rel?0:p.getX(i)));o[i*3+1]+=v*(a.getY(i)-(rel?0:p.getY(i)));o[i*3+2]+=v*(a.getZ(i)-(rel?0:p.getZ(i)))}});
 return o}

// ---------- Tessuto preso dalla foto del capo ----------
const tessuti=new Map();
function fotoDi(it){
 const x=(LIB[it.c]||[]).find(y=>y.n===it.n),m=dati.capi.find(y=>y.n===it.n&&y.c===it.c);
 const f=x&&x.u?x:m&&m.f&&m.f.u?m.f:null;return f}
function leggiTessuto(it){
 const k=it.c+"|"+it.n;if(tessuti.has(k))return tessuti.get(k);
 const p=(async()=>{
  const f=fotoDi(it);if(!f)return null;
  let b=null;
  for(const u of [f.u.replace("width=700","width=500"),new URL("foto-cat/"+encodeURIComponent(f.id),location.href).href])try{const r=await fetch(u);if(r.ok){b=await r.blob();if(b.size)break}}catch(e){}
  if(!b||!b.size)return null;
  const url=URL.createObjectURL(b),i=new Image();
  await new Promise((ok,no)=>{i.onload=ok;i.onerror=no;i.src=url});
  const w=240,h=Math.round(240*i.naturalHeight/i.naturalWidth),c=document.createElement("canvas");c.width=w;c.height=h;
  const g=c.getContext("2d");g.drawImage(i,0,0,w,h);
  const d=g.getImageData(0,0,w,h).data;
  // Sfondo: colori lungo i bordi alti e laterali
  const bordi=[];for(let y=2;y<h*.8;y+=9)[2,w-3].forEach(x=>{const q=(y*w+x)*4;bordi.push([d[q],d[q+1],d[q+2]])});
  const chiaro="skp".includes(it.k[1]);
  const tipo=new Uint8Array(w*h);// 0 stoffa, 1 sfondo, 2 pelle
  for(let q=0;q<w*h;q++){
   const r=d[q*4],v=d[q*4+1],a=d[q*4+2];
   if(bordi.some(z=>Math.abs(z[0]-r)+Math.abs(z[1]-v)+Math.abs(z[2]-a)<30)){tipo[q]=1;continue}
   const M=Math.max(r,v,a),m=Math.min(r,v,a),s=M?(M-m)/M:0;
   if(r>90&&r>v&&v>a&&r-v>12&&r-v<85&&s>.13&&s<.62)tipo[q]=2}
  const zona={Scarpe:[.45,.98],Calze:[.3,.95],Gonne:[.35,.8],Parrucche:[.05,.5],Top:[.2,.65],Lingerie:[.2,.75]}[it.c]||[.2,.8];
  const L=it.c==="Lingerie"||it.c==="Scarpe"||it.c==="Accessori"?18:34,fantasia=it.k[2]!=="-";
  let meglio=null;
  for(let y=Math.round(h*zona[0]);y<h*zona[1]-L;y+=5)for(let x=Math.round(w*.16);x<w*.84-L;x+=5){
   let ok=0,pe=0,n=0,s1=0,s2=0;
   for(let yy=0;yy<L;yy+=2)for(let xx=0;xx<L;xx+=2){
    const q=(y+yy)*w+x+xx,l=(d[q*4]*3+d[q*4+1]*6+d[q*4+2])/10;n++;s1+=l;s2+=l*l;
    if(tipo[q]===0)ok++;else if(tipo[q]===2)pe++}
   const va=Math.sqrt(Math.max(0,s2/n-(s1/n)**2));
   // Una fantasia animalier contiene toni simili alla pelle, ma con forte contrasto
   const buona=(ok+((chiaro||va>24)?pe*.9:0))/n,centro=1-Math.abs((x+L/2)/w-.5);
   const voto=buona*3+centro*.6+(fantasia?Math.min(va,50)/50*.9:-Math.min(va,60)/60*.5);
   if(buona>.8&&(!meglio||voto>meglio.voto))meglio={voto,x,y}}
  if(meglio){
   let r=0,v=0,a=0,n=0;for(let yy=0;yy<L;yy++)for(let xx=0;xx<L;xx++){const q=((meglio.y+yy)*w+meglio.x+xx)*4;if(tipo[q/4]===0||chiaro){r+=d[q];v+=d[q+1];a+=d[q+2];n++}}
   URL.revokeObjectURL(url);if(n)return{colore:"rgb("+[r,v,a].map(x=>Math.round(x/n)).join()+")"}}
  URL.revokeObjectURL(url);
  let r=0,v=0,a=0,n=0;for(let y=Math.round(h*zona[0]);y<h*zona[1];y+=2)for(let x=Math.round(w*.2);x<w*.8;x+=2){const q=y*w+x;if(tipo[q]===0){r+=d[q*4];v+=d[q*4+1];a+=d[q*4+2];n++}}
  return n>40?{colore:"rgb("+[r,v,a].map(x=>Math.round(x/n)).join()+")"}:null})().catch(()=>null);
 tessuti.set(k,p);return p}
const TS=window.TESSUTI,RL=window.REALI;
// Stoffa e colore che hai scelto tu per un capo
const BASE_TIPO={microfibra:"raso",sartoria:"tela",crepe:"tela",camoscio:"velluto",lana:"tela",broccato:"tela"},capoMio=it=>{const c=stato3().capiMiei;return c&&c[chiaveCapo(it)]||{}};
function taglioSolo(m,taglia){m.onBeforeCompile=s=>{s.vertexShader="attribute float taglio,aT2;varying float vTaglio,vTag2;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvTaglio=taglio;vTag2=1.-aT2;");
 s.fragmentShader="varying float vTaglio,vTag2;\n"+s.fragmentShader.replace("#include <clipping_planes_fragment>","#include <clipping_planes_fragment>\nfloat tg=min(vTaglio,vTag2);"+(taglia>0&&taglia!==true?"tg=min(tg,"+taglia.toFixed(5)+"-tg);":"")+"if(tg<0.0)discard;")};m.customProgramCacheKey=()=>"mio"+(taglia||0)}
// La foto dà la tinta, il tessuto viene disegnato: così resta nitido anche da vicinissimo
function tinta(it,te){
 const mio=it.n&&capoMio(it.da||it).colore;if(mio)return mio;const b="#"+new T.Color(COL[it.k[1]]||"#d98bb0").getHexString();if(!te||!te.colore)return b;
 const f=new T.Color(te.colore),c=new T.Color(b),h={},k={};f.getHSL(h);c.getHSL(k);let d=Math.abs(h.h-k.h);d=Math.min(d,1-d);
 return"#"+c.lerp(f,k.s>.25&&(d>.09||h.s<.15)?.12:.5).getHexString()}
function finituraAtelier(m,it){
 if(!it?.n||!m?.isMeshStandardMaterial)return m;
 const type=(it.tf||'')+' '+it.n+' '+TS.tipo(it),nylon=it.c==="Calze";
 m.userData.atelierNome=it.n;
 if(m.map)m.map.anisotropy=16;
 const nap=/velluto|velour|camoscio/i.test(type),gloss=/vernice|latex|vinile/i.test(type),leather=/pelle|nappa|cuoio/i.test(type),silk=/raso|seta|satin/i.test(type);
 if(m.isMeshPhysicalMaterial){
   m.sheen=gloss?.015:nylon?.22:nap?.46:silk?.24:leather?.028:.112;
   m.sheenColor.copy(m.color).lerp(new T.Color(.55,.45,.45),.23);m.sheenRoughness=nap?.66:nylon?.37:silk?.32:.54;
   m.clearcoat=gloss?.83:leather?.19:silk?.064:0;m.clearcoatRoughness=gloss?.133:leather?.285:.32;
   m.specularIntensity=nylon?.56:nap?.34:silk?.62:gloss?.85:.43;
   if(silk||nylon){m.anisotropy=silk?.38:.23;m.anisotropyRotation=nylon?Math.PI/2:0}
 }
 m.roughness=gloss?.215:leather?.45:silk?.352:nylon?.438:nap?.69:Math.max(.4,m.roughness);
 m.metalness=gloss?.017:0;
 const prior=m.onBeforeCompile,key=m.customProgramCacheKey();
 m.onBeforeCompile=(s,r)=>{
   prior.call(m,s,r);
   s.vertexShader='varying vec2 vAtelierUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvAtelierUV=uv;');
   const fx=nylon?'vec2 fil=vAtelierUV*vec2(253.,324.);':'vec2 fil=vAtelierUV*vec2(170.,211.);';
   s.fragmentShader='varying vec2 vAtelierUV;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n{'+fx+'float fadeF=1.-smoothstep(.16,.67,max(fwidth(fil.x),fwidth(fil.y))); float filo=(cos(6.283185*fil.x+.68*sin(6.283185*fil.y))+.5*cos(6.283185*fil.y))*fadeF; roughnessFactor=clamp(roughnessFactor+.038*filo,.105,.94);diffuseColor.rgb*=1.+.046*filo;}')
 };
 m.customProgramCacheKey=()=>key+'_atelier_8_'+nylon;
 return m
}




function stoffa(it,te,taglia){
 const lv=livello3(),L=MT.LIV[lv],col=tinta(it,te),S=L.stoffa,liscia0=!it.n,sc=it.n?capoMio(it).stoffa:null;
 if(sc&&sc!=="auto")it={...it,tf:BASE_TIPO[sc]||sc};
 const vera=liscia0||it.c==="Calze"?null:RL.STOFFE[sc]?sc:sc&&sc!=="auto"?null:RL.scegli(it,TS.tipo(it)),veste3=m=>vera?RL.tessi(T,m,it,vera,lv):m;
 const mia=it.n&&miaTx(chiaveCapo(it));
 if(mia){
  // La tua immagine diventa la stoffa: resta il rilievo del tessuto, il disegno è il tuo
  const o=TS.fai(T,{n:/raso|seta|vernice|pelle|velluto|maglia|lana/i.test(it.n)?it.n.replace(/pizzo|a rete|velat\w*|tulle|paillettes|strass|glitter|animalier|a pois|a righe|a fiori/gi,""):"tela",c:it.c==="Calze"?"":it.c,k:[it.k[0],it.k[1],"-"]},"#ffffff",S);delete o.userData;
  const cm=txAttiva(chiaveCapo(it)).cm||20,t=mia.t.clone();t.repeat.setScalar(13/cm);t.needsUpdate=true;t.userData={};o.map=t;o.color="#ffffff";o.alphaTest=.08;o.transparent=true;
  const m=new T.MeshPhysicalMaterial(o);if(taglia)taglioSolo(m,taglia);return veste3(finituraAtelier(m,it))}
 let m,U={},prima="",mappa=null,fine="";
 if(it.c==="Calze"){m=TS.calza(T,it,col,S);m.userData.gamba=true;prima=TS.CALZA.gamba;if(m.userData.velo){U=m.userData.velo;prima+=TS.CALZA.testa;mappa=TS.CALZA.mappa;fine=TS.CALZA.alfa}}
 else{const o=TS.fai(T,liscia0?{n:"microfibra raso",c:"",k:it.k}:it,col,S),ex=o.userData;delete o.userData;m=new T.MeshPhysicalMaterial(o);
  if(ex&&ex.fodera){U={uFod:{value:new T.Color(ex.fodera)}};prima="uniform vec3 uFod;\n";mappa="{vec4 pz=texture2D(map,vMapUv);diffuseColor.rgb=mix(uFod,diffuseColor.rgb*pz.rgb,pz.a);}"}}
 const vel=!!m.userData.gamba;
 if(taglia||mappa){
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
   if(taglia)s.vertexShader="attribute float taglio,aT2;varying float vTaglio,vTag2;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvTaglio=taglio;vTag2=1.-aT2;");
   if(vel)s.vertexShader="attribute vec4 aGam;varying vec4 vGam;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvGam=aGam;");
   let f=s.fragmentShader;if(vel)f=f.replace("#include <uv_pars_fragment>","#include <uv_pars_fragment>\n"+TS.uvGamba(m)).replace("#include <clipping_planes_fragment>","#include <clipping_planes_fragment>\ngUv=vec2(atan(vGam.x,vGam.y)*.63662,vGam.w/.13);");if(mappa)f=f.replace("#include <map_fragment>",mappa+"\n#include <color_fragment>");
   if(fine)f=f.replace("#include <opaque_fragment>",fine+"\n#include <opaque_fragment>");
   // Bordo: cucitura e un'ombra sottile dello spessore
   if(taglia)f="varying float vTaglio,vTag2;\n"+f.replace("#include <clipping_planes_fragment>","#include <clipping_planes_fragment>\nfloat tg=min(vTaglio,vTag2);"+(taglia>0&&taglia!==true?"tg=min(tg,"+taglia.toFixed(5)+"-tg);":"")+"if(tg<0.0)discard;").replace("#include <roughnessmap_fragment>",""+(liscia0?"":"diffuseColor.rgb*=1.-.3*(1.-smoothstep(.0,.0007,abs(tg-.0052)))-.25*(1.-smoothstep(0.,.0011,tg));")+"\n#include <roughnessmap_fragment>");
   s.fragmentShader=prima+f};
  m.customProgramCacheKey=()=>"st"+(taglia||0)+(vel?"v":"")+(mappa?"m":"")+prima.length+(liscia0?"b":"")+(vel?TS.uvGamba(m):"")}
 return veste3(finituraAtelier(m,it))}

// ---------- Dove va ogni capo ----------
function posto(it){
 const f=it.k[0],n=it.n;
 switch(it.c){
  case"Abiti":return"abito";case"Top":return"top";case"Gonne":case"Pantaloni":return"gonna";case"Completi":return"abito";
  case"Costumi":case"Lingerie":
    if(/Vestaglia|Kimono|Accappatoio/i.test(n))return "giacca";
    if(f==="regg"||/^(Reggiseno|Bralette|Push-up|Balconcino)/i.test(n))return "reggiseno";
    if(f==="culotte"||/^(Slip |Perizoma|Culotte|Brasiliana|Mutandine)/i.test(n))return "slip";
    return "intimo";
  case"Calze":return"calze";case"Scarpe":return"scarpe";case"Parrucche":return"parrucca";case"Giacche":return"giacca";
  case"Beauty":return f==="rossetto"||/gloss|Rossetto/i.test(n)?"labbra":null;
  case"Accessori":return["collana","perle","choker"].includes(f)?"collo":f==="orecchini"?"orecchini":f==="guanti"?"mani":f==="cintura"?"vita":null}
 return null}
const NOMI_POSTI={reggiseno:"Reggiseno",slip:"Slip",abito:"Abito",top:"Top",gonna:"Sotto",intimo:"Intimo",calze:"Calze",scarpe:"Scarpe",parrucca:"Capelli",giacca:"Sopra",labbra:"Labbra",collo:"Collo",orecchini:"Orecchini",mani:"Mani",vita:"Vita"};
function indossa(x){
 const it={n:x.n,c:x.c,k:x.k||figura(x.n,x.c)},p=posto(it),d=stato3();
 if(!p)return false;
 if(d.v[p]&&d.v[p].n===it.n)delete d.v[p];
 else{if(p==="intimo"){delete d.v.reggiseno;delete d.v.slip}if(p==="reggiseno"||p==="slip")delete d.v.intimo;if(p==="abito"){delete d.v.top;delete d.v.gonna}if(p==="top"||p==="gonna")delete d.v.abito;d.v[p]=it}
 salva();return true}
const tipoCapelli=n=>/Coda/.test(n)?"ponytail01":/caschetto/.test(n)?"bob01":/corta/.test(n)?"short02":/afro|ricci/i.test(n)?"afro01":/trecc/i.test(n)?"braid01":"long01";
async function caricaCapelli(id){return capelliG[id]=capelliG[id]||Carica.loadAsync(FONTE+"hair_"+id+".glb").then(g=>parti(g.scene)).catch(()=>null)}

// ---------- Costruzione ----------
// Coordinate del viso, sulla forma neutra: valgono anche dopo aver cambiato i lineamenti
let visoA=null;
const coordViso=()=>visoA=visoA||MT.attributiViso(T,corpoG.pelle.geometry,cuoci(corpoG.pelle,pesi(corpoG.pelle,{seno:1})));
function sorridi(R,q){
 if(!q)return;const a=coordViso().array;
 for(let i=0;i<a.length;i+=3){if(a[i+2]<.3)continue;const x=(a[i]-.5)*.2,y=(a[i+1]-.5)*.2+.005,s=Math.sign(x),d=Math.hypot((Math.abs(x)-.023)/.0085,(y+.0408)/.0085),g=Math.hypot((Math.abs(x)-.036)/.016,(y+.022)/.016),k=Math.exp(-d*d)*q,z=Math.exp(-g*g)*q;
  R[i]+=s*.0016*k;R[i+1]+=.0026*k+.0012*z;R[i+2]+=-.0012*k+.0014*z}}
function tinge(m,colore){
 const c=new T.Color(colore),t=m.userData&&m.userData.tint;
 if(m.color)m.color.copy(c).multiplyScalar(t&&t.gain?t.gain:1)}
function costruisci(gruppo,te,capelli){
 const P=stato3(),V=P.v,B=corpoG,{W,G}=B,w=pesi(B.pelle,P);
 const aggiungi=(g,m)=>{const x=new T.Mesh(g,m);x.frustumCulled=false;gruppo.add(x);return x};
 const n=B.pelle.geometry.attributes.position.count,R=cuoci(B.pelle,w);sorridi(R,P.vsorriso);
 const braccio=i=>W.bs[i]+W.bd[i],piedeW=i=>W.ps[i]+W.pd[i];
 const yA=G.anca[1],yN=G.collo[1],yG=G.ginocchio?G.ginocchio[1]:yA*.53,yC=G.caviglia[1],yS=G.spalla[1],H=yN-yA;
 let cz=0,nz=0;for(let i=0;i<n;i++)if(Math.abs(R[i*3+1]-yA)<.04&&braccio(i)<.2){cz+=R[i*3+2];nz++}cz/=nz||1;
 // Misure regolabili: vita, fianchi, spalle e sedere
 const yVita=yA+H*.42,forma=(o,tot,arm)=>{
  for(let i=0;i<tot;i++){
   const y=o[i*3+1],b=arm?arm(i):0,k=1-Math.min(1,b);
   const f=1+((P.vita-1)*cam(y-yVita,H*.2)+(P.fianchi-1)*cam(y-(yA-.01),H*.32))*k+(P.spalle*.94-1)*cam(y-yS,H*.24);
   o[i*3]*=f;o[i*3+2]=cz+(o[i*3+2]-cz)*(1+(f-1)*.6);
   const z=o[i*3+2];
   if(z<cz&&P.sedere!==1){const x=Math.abs(o[i*3]);o[i*3+2]-=(P.sedere-1)*.085*cam(x-.075,.075)*cam(y-(yA-.015),.095)*liscia(0,.05,cz-z)*k}}};
 forma(R,n,braccio);

 // Punti di riferimento sul corpo già modellato
 let yCav=1e9,yTop=0,yMin=1e9,apice=[0,0,-1e9];
 for(let i=0;i<n;i++){
  const x=R[i*3],y=R[i*3+1],z=R[i*3+2];yTop=Math.max(yTop,y);yMin=Math.min(yMin,y);
  if(braccio(i)<.2){if(Math.abs(x)<.012&&y>yG+.1&&y<yA+.05)yCav=Math.min(yCav,y);if(y>yA+H*.45&&y<yA+H*.9&&z>apice[2])apice=[Math.abs(x),y,z]}}
 if(yCav>1e8)yCav=yA-.09;
 const yB=apice[1],xB=Math.max(.05,apice[0]);
 // Zone tonde (seno, inguine): la pelle si legge come distanza da un centro interno, mediata per area.
 // Così i dettagli fitti della rete spariscono e resta una curva sola, senza pieghe.
 const idx0=B.pelle.geometry.index.array,sfera=(C,sg,peso)=>{
  const G=B.gruppi,ge=B.gemello,W0=new Float32Array(G),ar=new Float32Array(G),Pg=new Float32Array(G*3);for(let i=0;i<n;i++){const w=braccio(i)>.25?0:peso(R[i*3],R[i*3+1],R[i*3+2]);W0[ge[i]]=w;Pg.set([R[i*3],R[i*3+1],R[i*3+2]],ge[i]*3)}
  for(let t=0;t<idx0.length;t+=3){const a=ge[idx0[t]],b=ge[idx0[t+1]],c=ge[idx0[t+2]];if(!W0[a]&&!W0[b]&&!W0[c])continue;const u=[0,1,2].map(k=>Pg[b*3+k]-Pg[a*3+k]),v=[0,1,2].map(k=>Pg[c*3+k]-Pg[a*3+k]),A=Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]);ar[a]+=A;ar[b]+=A;ar[c]+=A}
  const l=[];for(let g=0;g<G;g++)if(ar[g]){const x=Pg[g*3]-C[0],y=Pg[g*3+1]-C[1],z=Pg[g*3+2]-C[2],q=Math.hypot(x,y,z);l.push([g,x/q,y/q,z/q,q,ar[g]])}
  const nu=new Map(),k2=1/(sg*sg);l.forEach(a=>{if(W0[a[0]]<.01)return;let s=0,t=0;for(const b of l){const c=a[1]*b[1]+a[2]*b[2]+a[3]*b[3];if(c<.6)continue;const w=Math.exp((c-1)*k2)*b[5];s+=w*b[4];t+=w}const q=a[4]+(s/t-a[4])*W0[a[0]];nu.set(a[0],[C[0]+a[1]*q,C[1]+a[2]*q,C[2]+a[3]*q])});
  for(let i=0;i<n;i++){const v=nu.get(ge[i]);if(v)R.set(v,i*3)}};
 [.3245,.436].forEach(u=>{const U=B.pelle.geometry.attributes.uv;let m=9,b=0;for(let i=0;i<n;i++){const d=Math.hypot(U.getX(i)-u,U.getY(i)-.2985);if(d<m){m=d;b=i}}
  const c=[R[b*3],R[b*3+1],R[b*3+2]],C=[c[0]*.9,c[1]+.004,c[2]-.058];for(let q=0;q<2;q++)sfera(C,.3,(x,y,z)=>1-liscia(.05,.085,Math.hypot(x-c[0],y-c[1],(z-c[2])*.8)))});
 for(let q=0;q<2;q++)sfera([0,yCav+.062,cz+.004],.27,(x,y,z)=>(1-liscia(.024,.05,Math.abs(x)))*(1-liscia(.045,.085,y-yCav))*liscia(-.035,-.012,y-yCav)*liscia(-.085,-.05,z-cz));
 const trans=P.corpo==="trans",yR=yCav+.03,rilievoIn=trans?P.rilievo:0;
 // Corpo trans: un rilievo morbido sul davanti, che ogni capo aderente segue
 const spingi=new Float32Array(rilievoIn?n:0);
 if(rilievoIn)for(let i=0;i<n;i++){const x=R[i*3],y=R[i*3+1],z=R[i*3+2];if(braccio(i)>.2||z<cz-.03)continue;
  const dy=y-yR,k=Math.exp(-Math.pow(Math.abs(x)/.034,2.8))*Math.exp(-Math.pow(Math.abs(dy)/(dy>0?.052:.036),2.6))*liscia(-.03,.03,z-cz);spingi[i]=k*rilievoIn;R[i*3+2]+=.05*spingi[i];R[i*3+1]-=.014*spingi[i]}

 // Posa: braccia rilassate e piede sul tacco
 const Sc=V.scarpe,sn=Sc?Sc.n:"",plat=/plateau/i.test(sn)?.045:0,bassa=/Baller|Sneak|Mocass|Ciabatt|Pantof|Scarpette/i.test(sn),inclina=!Sc||bassa?0:/spillo/i.test(sn)?.74:plat?.78:/Mary|Stival/i.test(sn)?.5:.62;
 const pol=G.polso||[G.spalla[0]*2.6,yS-.35,0],al=Math.atan2(yS-pol[1],Math.abs(pol[0])-Math.abs(G.spalla[0])),gira=P.posa==="ferma"?Math.max(0,Math.min(.62,1.28-al)):.3,lungo=Math.hypot(pol[0]-G.spalla[0],pol[1]-yS,pol[2]-G.spalla[2]);
 const Q=R.slice(),aS=new Float32Array(n),pu=G.punta||[G.caviglia[0],yMin+.02,G.caviglia[2]+.12];
 for(let i=0;i<n;i++){
  [[W.bs[i],1],[W.bd[i],-1]].forEach(([k,l])=>{
   if(k<.001)return;
   const l2=l*B.lato,sx=Math.abs(G.spalla[0])*l2,dx=R[i*3]-sx,dy=R[i*3+1]-yS,dz=R[i*3+2]-G.spalla[2];
   aS[i]=(dx*(Math.abs(pol[0])-Math.abs(G.spalla[0]))*l2+dy*(pol[1]-yS)+dz*(pol[2]-G.spalla[2]))/(lungo*lungo);
   const a=-gira*l2,c=Math.cos(a),s=Math.sin(a),m=liscia(0,1,k);
   Q[i*3]+=(sx+dx*c-dy*s-R[i*3])*m;Q[i*3+1]+=(yS+dx*s+dy*c-R[i*3+1])*m});
  const k=piedeW(i);
  if(inclina&&k>.001){
   const ruota=(y,z,cy,cz2,a)=>[cy+(y-cy)*Math.cos(a)-(z-cz2)*Math.sin(a),cz2+(y-cy)*Math.sin(a)+(z-cz2)*Math.cos(a)];
   let [y,z]=ruota(R[i*3+1],R[i*3+2],yC,G.caviglia[2],inclina);
   const t=W.ts[i]+W.td[i];
   if(t>.001){const [py,pz]=ruota(pu[1],pu[2],yC,G.caviglia[2],inclina),q=ruota(y,z,py,pz,-inclina*.92);y+=(q[0]-y)*t;z+=(q[1]-z)*t}
   const m=liscia(0,1,k);Q[i*3+1]+=(y-R[i*3+1])*m;Q[i*3+2]+=(z-R[i*3+2])*m}}
 const piega=(x,y,z)=>{if(!inclina)return[x,y,z];const ruota=(y,z,cy,c2,a)=>[cy+(y-cy)*Math.cos(a)-(z-c2)*Math.sin(a),c2+(y-cy)*Math.sin(a)+(z-c2)*Math.cos(a)];let q=ruota(y,z,yC,G.caviglia[2],inclina);const t=liscia(pu[2]-.03,pu[2]+.02,z),c=ruota(pu[1],pu[2],yC,G.caviglia[2],inclina),w=ruota(q[0],q[1],c[0],c[1],-inclina*.92);return[x,q[0]+(w[0]-q[0])*t,q[1]+(w[1]-q[1])*t]};
 if(Sc&&!(Sc.k[0]==="sandalo"||/Sandal/i.test(sn))){const zP=pu[2],c=[0,0,0,0];for(let i=0;i<n;i++)if(piedeW(i)>.5&&Math.abs(R[i*3+2]-zP)<.012){const k=R[i*3]>0?0:2;c[k]+=R[i*3];c[k+1]++}
  for(let i=0;i<n;i++)if(piedeW(i)>.5&&R[i*3+2]>zP-.07&&R[i*3+1]-yMin<.09){const z=R[i*3]>0?0:2,cA=c[z]/(c[z+1]||1),k=liscia(zP-.06,zP+.01,R[i*3+2]),q=piega(cA+(R[i*3]-cA)*(1-.3*k),yMin+(R[i*3+1]-yMin)*(1-.27*k)+.004*k,R[i*3+2]-.014*k);for(let c=0;c<3;c++)Q[i*3+c]=q[c]}}
 // Sotto la stoffa il seno è una curva unica
 const vicini=B.vicini||(B.vicini=(()=>{const I=B.pelle.geometry.index.array,v=[...Array(B.gruppi)].map(()=>new Set());for(let t=0;t<I.length;t+=3){const a=B.gemello[I[t]],b=B.gemello[I[t+1]],c=B.gemello[I[t+2]];v[a].add(b).add(c);v[b].add(a).add(c);v[c].add(a).add(b)}return v.map(x=>[...x])})());
 const liscio=(pesoDi,giri)=>{const S=new Float32Array(B.gruppi*3),M=new Float32Array(B.gruppi);for(let i=0;i<n;i++){const g=B.gemello[i];S.set(Q.subarray(i*3,i*3+3),g*3);M[g]=pesoDi(i)}
  const l=[];M.forEach((m,g)=>m>.01&&l.push(g));for(let q=0;q<giri;q++){const C=l.map(g=>{let x=0,y=0,z=0;vicini[g].forEach(k=>{x+=S[k*3];y+=S[k*3+1];z+=S[k*3+2]});const c=vicini[g].length;return[x/c,y/c,z/c]});l.forEach((g,k)=>{for(let c=0;c<3;c++)S[g*3+c]+=(C[k][c]-S[g*3+c])*.6*M[g]})}
  for(let i=0;i<n;i++)if(M[B.gemello[i]]>.01)Q.set(S.subarray(B.gemello[i]*3,B.gemello[i]*3+3),i*3)};
 // Normali unite sulle cuciture
 const idx=B.pelle.geometry.index.array,acc=new Float32Array(B.gruppi*3),N=new Float32Array(n*3);
 for(let t=0;t<idx.length;t+=3){
  const [a,b,c]=[idx[t]*3,idx[t+1]*3,idx[t+2]*3],ux=Q[b]-Q[a],uy=Q[b+1]-Q[a+1],uz=Q[b+2]-Q[a+2],vx=Q[c]-Q[a],vy=Q[c+1]-Q[a+1],vz=Q[c+2]-Q[a+2];
  const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;
  [idx[t],idx[t+1],idx[t+2]].forEach(i=>{const g=B.gemello[i]*3;acc[g]+=x;acc[g+1]+=y;acc[g+2]+=z})}
 for(let i=0;i<n;i++){const g=B.gemello[i]*3,l=Math.hypot(acc[g],acc[g+1],acc[g+2])||1;N[i*3]=acc[g]/l;N[i*3+1]=acc[g+1]/l;N[i*3+2]=acc[g+2]/l}
 // Dentro agli stivali la gamba si ritira appena: pelle e calze non bucano il cuoio
 if(Sc&&(Sc.k[0]==="stivale"||/Stival|Cuissardes/.test(sn))){const al=(/Cuissardes/i.test(sn)?yCav-.07:/Stivaletti|caviglia/i.test(sn)?yC+.095:yG-.075)-.02;for(let i=0;i<n;i++){if(braccio(i)>.2)continue;const k=liscia(al,al-.03,R[i*3+1])*(.004+.006*liscia(yC+.05,yC,R[i*3+1]));if(k)for(let c=0;c<3;c++)Q[i*3+c]-=N[i*3+c]*k}}
 const statico=(m,pos,nor)=>{
  const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(pos,3));
  ["uv","uv1","color"].forEach(k=>{if(m.geometry.attributes[k])g.setAttribute(k,m.geometry.attributes[k].clone())});
  if(m.geometry.index)g.setIndex(m.geometry.index.clone());
  if(nor)g.setAttribute("normal",new T.BufferAttribute(nor,3));else g.computeVertexNormals();
  return g};
 B.l.forEach(m=>{
  const mat=(Array.isArray(m.material)?m.material[0]:m.material).clone();
  if(m===B.pelle){tinge(mat,P.pelle);const c=aggiungi(statico(m,Q.slice(),N),mat);c.userData.fonte=m;gruppo.userData.corpo=c}
  else{if(/brow|lash/i.test(mat.name+m.name))tinge(mat,"#2b1a14");aggiungi(statico(m,cuoci(m,pesi(m,P))),mat).userData.fonte=m}});
 if(capelli)capelli.forEach(m=>{
  const mat=(Array.isArray(m.material)?m.material[0]:m.material).clone(),cp=V.parrucca;
  tinge(mat,cp?(cp.k[1]==="n"?"#17110f":COL[cp.k[1]]||P.chioma):P.chioma);const x=aggiungi(statico(m,cuoci(m,pesi(m,P))),mat);x.userData.fonte=m;x.userData.chioma=1});

 // Capo aderente: segue la pelle e viene tagliato lungo i bordi
 const veste=(fn,off,it,mat,H)=>{
  const tag=new Float32Array(n),tag2=new Float32Array(n).fill(1),tt=it&&te[it.c+"|"+it.n],lato=.13;
  let c=0;for(let i=0;i<n;i++){const v=fn(i,Math.abs(R[i*3]),R[i*3+1],R[i*3+2]);if(v.length){tag[i]=v[0];tag2[i]=v[1]}else tag[i]=v;if(tag[i]>0)c++}
  if(!c)return;
  const pos=new Float32Array(n*3),uv=new Float32Array(n*2),nuovi=[];
  for(let i=0;i<n;i++){
   for(let k=0;k<3;k++)pos[i*3+k]=Q[i*3+k]+N[i*3+k]*off;
   const x=R[i*3],y=R[i*3+1],z=R[i*3+2];
   if(braccio(i)>.5){uv[i*2]=z/lato;uv[i*2+1]=aS[i]*lungo/lato}
   else{const g=y<yCav&&it&&/Pantaloni|Completi/.test(it.c),xx=g?Math.abs(x)-Math.abs(G.anca[0]):x,u=Math.abs(Math.atan2(xx,z-cz))*(g?.075:.14),k=g?0:liscia(yA+.01,yA-.05,y);
    // In basso il disegno passa piatto, davanti e dietro: attorno all'asse si schiaccerebbe
    uv[i*2]=(u+((z>cz?Math.abs(x):Math.PI*.14-Math.abs(x))-u)*k)/lato;uv[i*2+1]=(y-(g?0:liscia(yCav+.05,yCav+.012,y)*Math.max(0,Math.min(.07,cz+.035-z))))/lato}}
  for(let t=0;t<idx.length;t+=3)if((tag[idx[t]]>0||tag[idx[t+1]]>0||tag[idx[t+2]]>0)&&(tag2[idx[t]]>0||tag2[idx[t+1]]>0||tag2[idx[t+2]]>0)&&!(H&&tag[idx[t]]>H&&tag[idx[t+1]]>H&&tag[idx[t+2]]>H))nuovi.push(idx[t],idx[t+1],idx[t+2]);
  const g=new T.BufferGeometry();
  g.setAttribute("position",new T.BufferAttribute(pos,3));g.setAttribute("normal",new T.BufferAttribute(N.slice(),3));
  g.setAttribute("uv",new T.BufferAttribute(uv,2));g.setAttribute("taglio",new T.BufferAttribute(tag,1));g.setAttribute("aT2",new T.BufferAttribute(tag2.map(x=>1-x),1));g.setIndex(nuovi);
  // Pieghe della stoffa: più marcate in vita, sotto al seno e ai gomiti, quasi assenti dove è tesa
  if(it&&it.c&&!["Calze","Scarpe"].includes(it.c)){const pi=new Float32Array(n*3),in3=["Lingerie","Costumi"].includes(it.c)?.25:1;for(let i=0;i<n;i++){const x=R[i*3],y=R[i*3+1],z=R[i*3+2],b=braccio(i);if(b>.5)pi.set([(z*2+x)/.2,aS[i]*lungo/.17+.3,(.35+1.1*cam(aS[i]-.52,.12)+.5*cam(aS[i]-.05,.1))*in3],i*3);else pi.set([Math.atan2(x,z-cz)*.13/.3+.27,y/.27,(.16+.75*cam(y-yVita,.055)+.55*cam(y-(yB-.085),.022)+.45*cam(y-(yA+.01),.05)*(1-cam(x,.05)))*in3],i*3)}g.setAttribute("aPie",new T.BufferAttribute(pi,3))}
  const mm=mat||stoffa(it,tt,true);
  if(mm.userData.gamba){
   // Per la riga dietro e i rinforzi: distanza dall'asse della gamba
   const a=new Float32Array(n*4),K=G.ginocchio||[(G.anca[0]+G.caviglia[0])/2,yG,G.caviglia[2]],asse=(y,k)=>y>K[1]?K[k]+(G.anca[k]-K[k])*Math.min(1,(y-K[1])/(yA-K[1])):G.caviglia[k]+(K[k]-G.caviglia[k])*Math.max(0,(y-yC)/(K[1]-yC));
   for(let i=0;i<n;i++){const x=R[i*3],y=R[i*3+1],z=R[i*3+2],h=y-yMin,f=piedeW(i)>.4;const w2=f?liscia(G.caviglia[2]+.005,G.caviglia[2]+.05,z):0,z1=z-asse(y,2)+.004;
    a[i*4]=Math.abs(x)-Math.abs(asse(y,0));a[i*4+1]=z1+(h-.026-z1)*w2;a[i*4+2]=f?Math.max(liscia(pu[2]+.018,pu[2]+.034,z),liscia(G.caviglia[2]-.004,G.caviglia[2]-.02,z)*(1-liscia(.04,.055,h))):0;a[i*4+3]=y-.85*Math.max(0,z-G.caviglia[2]-.02)*(f?1:0)}
   g.setAttribute("aGam",new T.BufferAttribute(a,4))}
  return aggiungi(g,mm)};
 const tessutoDi=it=>te[it.c+"|"+it.n];
 const fuoriB=i=>(.45-braccio(i))*.25;
 // Zone del corpo: valori positivi dentro il capo
 // Sul fianco resta sempre una fascia: prima il taglio della gamba superava la vita e lì il capo si apriva
 // Cavallo: la pelle qui scende più in basso della riga della gamba, quindi il tassello si misura in larghezza
 const cavallo=(x,y,sg)=>Math.max(y-(yCav-.03+sg*Math.max(0,x-.012)),Math.min((sg>1.5?.019:.0215)-.12*Math.max(0,yCav-.03-y)-x,y-(yCav-.07)));
 const slip=(alto,sgambo)=>(i,x,y)=>[Math.min(alto-y,fuoriB(i)),Math.max(cavallo(x,y,sgambo),y-(alto-(sgambo>1.5?.016:.03)))];
 const fascia=(giu,su)=>(i,x,y)=>Math.min(su-y,y-giu,fuoriB(i));
 const lato3=z=>liscia(cz-.03,cz+.05,z);
 const coppe=(i,x,y,z)=>{const k=lato3(z);return[Math.min(yB-.035+(.08+.03*cam(x-xB,.05))*k-y,fuoriB(i)),y-(yB-.075)]};
 const gambe=(giu,su)=>(i,x,y)=>Math.min(su-y,y-giu,fuoriB(i));
 const manica=fine=>i=>Math.min((braccio(i)-.12)*.25,(fine-aS[i])*lungo,(.5-W.ms[i]-W.md[i])*.2);
 const yMag=yN-.012,spallaCopre=i=>(.75-braccio(i))*.25;

 // Punto della pelle più vicino, per spalline e gioielli
 const sulla=(x,y,avanti,off)=>{let m=1e9,b=-1;for(let i=0;i<n;i++){if(braccio(i)>.35||(avanti?R[i*3+2]<cz:R[i*3+2]>cz))continue;const d=(R[i*3]-x)**2+(R[i*3+1]-y)**2;if(d<m){m=d;b=i}}return b<0?[x,y,cz]:[0,1,2].map(k=>Q[b*3+k]+N[b*3+k]*off)};
 const cima=x=>{let m=-1e9,b=-1;for(let i=0;i<n;i++)if(Math.abs(R[i*3]-x)<.012&&W.testa[i]+W.collo[i]<.35&&R[i*3+1]>m){m=R[i*3+1];b=i}return b<0?[x,yS,cz]:[Q[b*3],Q[b*3+1]+.004,Q[b*3+2]]};
 const filo=(p,r,m)=>aggiungi(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(a=>new T.Vector3(...a))),48,r,8),m);
 const palla=(p,a,b,c,m)=>{const s=aggiungi(new T.SphereGeometry(1,24,16),m);s.position.set(...p);s.scale.set(a,b,c);return s};
 const raggio=new T.Raycaster(),tronco=new T.Mesh(new T.BufferGeometry(),new T.MeshBasicMaterial({side:T.DoubleSide}));
 {const g=tronco.geometry,q=[];for(let t=0;t<idx.length;t+=3)if(braccio(idx[t])<.6&&R[idx[t]*3+1]>yB-.12&&W.testa[idx[t]]<.8)q.push(idx[t],idx[t+1],idx[t+2]);g.setAttribute("position",new T.BufferAttribute(Q,3));g.setIndex(q)}
 // Dall'esterno verso il centro: il primo punto toccato è la pelle
 const tocca=(o,d,off)=>{const v=new T.Vector3(...d).normalize();raggio.set(new T.Vector3(...o).addScaledVector(v,.5),v.clone().negate());const h=raggio.intersectObject(tronco)[0];return h?h.point.addScaledVector(v,off).toArray():null};
 const spalline=(it,su,off,mat)=>[1,-1].forEach(l=>{const x=l*Math.min(.088,xB+.008),c=[x,yB+.02,cz],p=[];const a0=Math.asin(Math.max(-1,Math.min(1,(su-.007-c[1])/.1))),a1=Math.PI-Math.asin(Math.max(-1,Math.min(1,(su-.04-c[1])/.1)));for(let k=0;k<=22;k++){const a=a0+k/22*(a1-a0),h=tocca([x*(1-.1*Math.sin(Math.max(0,a))),c[1],c[2]],[0,Math.sin(a),Math.cos(a)],off+.0005);if(h)p.push(h)}
  if(p.length<8)return;for(let q=0;q<2;q++)for(let k=1;k<p.length-1;k++)for(let z=0;z<3;z++)p[k][z]=(p[k-1][z]+2*p[k][z]+p[k+1][z])/4+(z===1&&k>4&&k<p.length-6?.0002:0);
  const g=new T.TubeGeometry(new T.CatmullRomCurve3(p.map(a=>new T.Vector3(...a))),70,.0034,8);const ms=mat||stoffa({n:'microfibra raso',c:'',k:it.k,da:it},tessutoDi(it));ms.anisotropy=0;aggiungi(g,ms)});

 // Gonna: anelli che avvolgono fianchi e gambe
 const NT=96;
 const sezioneCorpo=(y,L=14)=>{
  const r=new Float32Array(NT),segna=(x,z)=>{z-=cz;const a=Math.round((Math.atan2(z,x)/(2*Math.PI)+1)*NT)%NT;r[a]=Math.max(r[a],Math.hypot(x,z))};
  for(let t=0;t<idx.length;t+=3){const v=[idx[t],idx[t+1],idx[t+2]],h=v.map(i=>R[i*3+1]-y);if(h[0]>0&&h[1]>0&&h[2]>0||h[0]<0&&h[1]<0&&h[2]<0||braccio(v[0])>.3)continue;
   const c=[];for(let e=0;e<3;e++){const f=(e+1)%3;if(h[e]*h[f]<0){const k=h[e]/(h[e]-h[f]);c.push([R[v[e]*3]+(R[v[f]*3]-R[v[e]*3])*k,R[v[e]*3+2]+(R[v[f]*3+2]-R[v[e]*3+2])*k])}}
   if(c.length===2)for(let k=0;k<=4;k++)segna(c[0][0]+(c[1][0]-c[0][0])*k/4,c[0][1]+(c[1][1]-c[0][1])*k/4)}
  const o=new Float32Array(NT);
  for(let a=0;a<NT;a++)for(let k=-L;k<=L;k++)o[a]=Math.max(o[a],r[(a+k+NT)%NT]*Math.cos(k/NT*2*Math.PI));
  return o};
 const gonna=(it,su,orlo,o)=>{
  o=o||{};const NY=Math.max(10,Math.round((su-orlo)*42)),pos=[],uv=[],ind=[],tt=tessutoDi(it),lato=.13,yF=yA-.015,fi=sezioneCorpo(yF),off=o.off||.007;
  for(let j=0;j<=NY;j++){
   const y=su+(orlo-su)*j/NY,s=sezioneCorpo(y),h=Math.max(0,yF-y),at=liscia(.004,.055,su-y),s0=at<1?sezioneCorpo(y,2):s;
   for(let a=0;a<=NT;a++){
    const q=a%NT,an=a/NT*2*Math.PI;let r=s[q]*at+s0[q]*(1-at)+off*at+Math.max(it===V.gonna?.0112:0,Math.min(off,.0058))*(1-at)+(it===V.gonna?.004*at:0);
    if(h>0){
     let ideale=fi[q]*(1+(o.flare||0)*h);if(o.sirena)ideale=h<.38?fi[q]*.94:fi[q]*(.94+(h-.38)*1.7);
     r=Math.max(r,ideale+off);if(o.pieghe)r*=1+o.pieghe*Math.sin(an*(o.n||16))*Math.min(1,h/.12)}
    pos.push(Math.cos(an)*r,y,cz+Math.sin(an)*r);uv.push(a/NT*.95/lato,y/lato)}}
  for(let j=0;j<NY;j++)for(let a=0;a<NT;a++){const p=j*(NT+1)+a,q=p+NT+1;ind.push(p,p+1,q,q,p+1,q+1)}
  const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setIndex(ind);g.computeVertexNormals();
  {const pi=[];for(let j=0;j<=NY;j++)for(let a=0;a<=NT;a++){const y=su+(orlo-su)*j/NY;pi.push(a/NT*3,y/.3,(o.flare?.5:.32)*(.45+.55*cam(su-y-.07,.09)))}g.setAttribute("aPie",new T.Float32BufferAttribute(pi,3))}
  const no=g.attributes.normal;for(let j=0;j<=NY;j++){const p=j*(NT+1),q=p+NT,v=new T.Vector3(no.getX(p)+no.getX(q),no.getY(p)+no.getY(q),no.getZ(p)+no.getZ(q)).normalize();no.setXYZ(p,v.x,v.y,v.z);no.setXYZ(q,v.x,v.y,v.z)}
  const x=aggiungi(g,stoffa(it,tt));x.userData.gonna={nt:NT,ny:NY,tiene:o.sirena?.09:!o.flare?.14:o.flare<.4?.05:.012};return x};
 const orloMini=yCav-.075,orloMidi=yG-.12,orloLungo=yC+.03;
 const chiudi=(it,su,off)=>{const m=it.n;if(/maniche lunghe/.test(m))veste(manica(.96),off,it);else if(/sbuffo/.test(m))veste(manica(.32),off+.012,it);else if(/spalle scoperte/.test(m))veste(i=>Math.min(manica(.3)(i),(aS[i]-.08)*lungo),off+.004,it);else if(!/senza spalline/.test(m))spalline(it,su,off+.002)};
 const bustoFn=(giu,su)=>(i,x,y,z)=>Math.min(su-.03+(.03+.028*cam(x-xB,.05))*lato3(z)-y,y-giu,fuoriB(i));

 // La Libreria gestisce separatamente i due pezzi o il completo.
 const base=(fn,capo,nome)=>{
  const colore=capo?tinta(capo,tessutoDi(capo)):"#d6c1ac";
  const ma=new T.MeshPhysicalMaterial({color:colore,side:T.DoubleSide,roughness:.58});
  ma.name=nome;taglioSolo(ma,true);veste(fn,.00125,null,ma)
 };
 const sopra=V.reggiseno||V.intimo, sotto=V.slip||V.intimo;
 const velato=it=>!it||/pizzo|rete|trasparent|velat|tulle|organza|chiffon/i.test(it.n)||['r','z'].includes(it.k[2])||!!miaTx(chiaveCapo(it));
 if(velato(V.abito||V.top))base(coppe,sopra,"Fodera superiore");
 if(velato(V.abito||V.gonna))base(slip(yA+.026,1.05),sotto,"Fodera inferiore");
 for(const I of (V.intimo?[V.intimo]:[V.reggiseno,V.slip].filter(Boolean))){
  const haSopra=I!==V.slip,haSotto=I!==V.reggiseno;
  if(I){
  const m=I.n,f=I.k[0];
  if(/Babydoll|Sottoveste/.test(m)){veste(slip(yA+.03,1.1),.002,I);veste(bustoFn(yA+.06,yB+.05),.005,I);const g=gonna(I,yVita,orloMini,{flare:1.1,pieghe:.03,off:.01});g.material.transparent=true;g.material.opacity=.66;spalline(I,yB+.05,.005)}
  else if(/Corsetto/.test(m)){veste(bustoFn(yA+.075,yB+.045),.006,I);veste(slip(yA+.02,1.2),.002,I);const b=new T.MeshStandardMaterial({color:"#f7e9ee"});for(let k=0;k<6;k++){const y=yVita-.03+k*(yB-yVita)/7;filo([sulla(-.016,y,true,.009),sulla(.016,y+.018,true,.009)],.0014,b);filo([sulla(.016,y,true,.009),sulla(-.016,y+.018,true,.009)],.0014,b)}}
  else if(/Body|intero/.test(m)||f==="body"){veste((i,x,y,z)=>Math.min(yB-.02+(.065+.03*cam(x-xB,.05))*lato3(z)-y,cavallo(x,y,1.25),fuoriB(i)),.0025,I);if(!/senza spalline/.test(m))spalline(I,yB+.05,.003)}
  else{
   if(haSotto)veste(slip(/Reggicalze/.test(m)?yA+.02:yA+.03,/Perizoma/.test(m)?1.6:1.15),.0022,I);
   if(haSopra){veste(coppe,.003,I);if(!/senza spalline/.test(m))spalline(I,yB+.055,.003)}
   if(/Reggicalze/.test(m)){veste(fascia(yA+.055,yA+.105),.004,I);[1,-1].forEach(l=>[true,false].forEach(a=>filo([sulla(l*.1,yA+.06,a,.005),sulla(l*.115,yCav+.02,a,.006),sulla(l*.11,yCav-.1,a,.005)],.0026,stoffa(I,tessutoDi(I)))))}}}
  }
 const C=V.calze;
 if(C){
  const m=C.n,co=/Collant|Bodystocking/.test(m)||C.k[0]==="collant",su=co?yA+.05:/Calzettoni/.test(m)?yG-.02:/Scaldam/.test(m)?yG-.03:/Calzini/.test(m)?yC+.06:yCav-.1;
  const mat=stoffa(C,tessutoDi(C),true);
  veste(co?(i,x,y)=>Math.min(su-y,fuoriB(i)):gambe(/Scaldam/.test(m)?yC+.02:-9,su),/Scaldam/.test(m)?.008:.0018,C,mat);
  if(!co&&!TS.opaca(C)&&!/Calzini/.test(m)){const z={n:"Balza in pizzo",c:"Calze",k:[C.k[0],C.k[1],"z"],da:C};if(TS.tipo(C)!=="rete")veste(gambe(su-.075,su),.0026,z,stoffa(z,tessutoDi(C),true));veste((i,x,y)=>y-(su-.0075),.0044,C,stoffa({n:"microfibra raso",c:"",k:C.k,da:C},tessutoDi(C),.0085),.0085)}
  else if(!co&&!/Scaldam/.test(m))veste(gambe(su-.028,su),.0036,C)}
 const D=V.gonna;
 if(D){
  const m=D.n,f=D.k[0];
  if(D.c==="Pantaloni")veste(gambe(/Shorts/i.test(m)?yCav-.05:yC+.01,yA+.09),/ampi|palazzo/i.test(m)?.016:.005,D);
  else if(f==="tutu"||/tulle|Tutù/i.test(m)){[0,1,2].forEach(k=>{const g=gonna(D,yA+.09-k*.008,orloMini-.03+k*.025,{flare:3.4+k*.7,pieghe:.07,n:22+k*3,off:.008+k*.004});g.material.transparent=true;g.material.opacity=.6;g.material.depthWrite=false})}
  else{const or=/lunga/i.test(m)||f==="lunga"?orloLungo:/midi/i.test(m)?orloMidi:f==="matita"?orloMidi+.06:orloMini;gonna(D,yA+.1,or,{flare:f==="matita"?0:or<yG?.45:/pieghe/.test(m)||f==="pieghe"?2.2:f==="ruota"?1.9:.7,pieghe:/pieghe/.test(m)||f==="pieghe"?.05:f==="ruota"?.03:0,n:/pieghe/.test(m)||f==="pieghe"?28:12})}}
 const O=V.top;
 if(O){
  const m=O.n,f=O.k[0],alto=["camicia","maglia","tee"].includes(f)&&!/senza spalline|spalle scoperte/.test(m),giu=/Body/.test(m)?0:/Crop/.test(m)||f==="bardot"?yB-.115:yA+.085;
  if(alto){veste((i,x,y)=>Math.min(yMag-y,y-giu,spallaCopre(i)),.008,O);veste(manica(f==="tee"?.3:.95),.008,O)}
  else if(!giu){veste((i,x,y,z)=>Math.min(yB+.05*lato3(z)-y,cavallo(x,y,1.1),fuoriB(i)),.004,O);chiudi(O,yB+.05,.004)}
  else{veste(bustoFn(giu,yB+.05),f==="corset"?.007:.0045,O);chiudi(O,yB+.05,.0045)}}
 const A=V.abito;
 if(A){
  const m=A.n,f=A.k[0];
  if(A.c==="Completi"){
   if(/Tuta aderente/.test(m)){veste((i,x,y)=>Math.min(yMag-y,y-yC,spallaCopre(i)),.004,A);veste(manica(.96),.004,A)}
   else if(/gonna|Tutina/.test(m)||!/Tuta|pantaloni|shorts|Salopette/i.test(m)){veste(bustoFn(yB-.11,yB+.05),.0045,A);chiudi(A,yB+.05,.0045);gonna(A,yA+.1,orloMini,{flare:.6})}
   else{veste(bustoFn(yCav-.03,yB+.05),.005,A);chiudi(A,yB+.05,.005);veste(gambe(/shorts/i.test(m)?yCav-.05:yC+.01,yA),.0055,A)}
  }else{
   const stretto=/aderente|maglia/i.test(m)||f==="tubino",or=/lungo|da sera|da ballo|da sposa/i.test(m)||f==="gala"||f==="sirena"?orloLungo:/midi/i.test(m)?orloMidi:/Slip/.test(m)?orloMini-.05:orloMini;
   veste(bustoFn(yA+.02,yB+.05),.005,A);chiudi(A,yB+.05,.005);
   gonna(A,yA+.06,or,{off:.0065,flare:stretto?0:f==="slip"?.25:or===orloLungo?.55:or===orloMidi?.5:1.5,sirena:f==="sirena",pieghe:stretto||f==="slip"?0:.02,n:13})}}
 const K=V.giacca;
 if(K){const ap=(x,z)=>z>cz?(x-.035)*1:1;const lunga=/Vestaglia|Kimono|Cappotto|Trench/.test(K.n);
  veste((i,x,y,z)=>Math.min(yMag-y,y-(lunga?yA-.02:yVita-.02),spallaCopre(i),ap(x,z)),.014,K);if(!/Gilet/.test(K.n))veste(manica(.95),.013,K)}
 if(V.vita)veste(fascia(yVita-.02,yVita+.018),.01,V.vita);
 if(V.mani)veste(i=>Math.min((braccio(i)-.5)*.3,(aS[i]-.52)*lungo),.0022,V.mani);

 // Scarpe
 let suolo=1e9;for(let i=0;i<n;i++)if(piedeW(i)>.3)suolo=Math.min(suolo,Q[i*3+1]);
 if(Sc){
  const stivale=Sc.k[0]==="stivale"||/Stival|Cuissardes/.test(sn),sandalo=Sc.k[0]==="sandalo"||/Sandal/i.test(sn),snk=/Sneak/i.test(sn),zC=G.caviglia[2],zP=pu[2],aPunta=/spillo|D.collet|Scarpe a/i.test(sn)&&!plat||stivale;
  const mat=()=>stoffa(Sc,tessutoDi(Sc),true),spess=snk?.02:.004;
  suolo-=spess+plat;
  if(/Mary|cinturino|listini/i.test(sn)||sandalo)veste((i,x,y)=>y-(yC+.004),.0036,Sc,stoffa(Sc,tessutoDi(Sc),.011),.011);
  [1,-1].forEach(l=>{
   const tr=[];let z0=1e9,z1=-1e9;for(let t=0;t<idx.length;t+=3)if([0,1,2].every(k=>piedeW(idx[t+k])>.25&&R[idx[t+k]*3]*l>0)){tr.push(t);for(let k=0;k<3;k++){const i=idx[t+k]*3;if(R[i+1]-yMin<.05){z0=Math.min(z0,R[i+2]);z1=Math.max(z1,R[i+2])}}}
   if(!tr.length)return;
   const KK=88,NA=60,CH=.018,est=sandalo?.008:aPunta?.03:.012,zA=zP+.004,zz0=z0-(stivale?.002:.0085),zz1=z1+est,cen=[],rag=[],spo=[],zeta=[];
   const taglioZ=z=>{const p=[];tr.forEach(t=>{const v=[idx[t]*3,idx[t+1]*3,idx[t+2]*3],h=v.map(i=>R[i+2]-z);for(let e=0;e<3;e++){const f=(e+1)%3;if(h[e]*h[f]<0){const k=h[e]/(h[e]-h[f]);p.push([R[v[e]]+(R[v[f]]-R[v[e]])*k,R[v[e]+1]+(R[v[f]+1]-R[v[e]+1])*k-yMin])}}});return p.filter(q=>q[1]<.115)};
   const giroR=(p,c)=>{const r=new Float32Array(NA),o=new Float32Array(NA);p.forEach(([x,y])=>{const a=Math.round((Math.atan2(y-CH,x-c)/(2*Math.PI)+1)*NA)%NA;r[a]=Math.max(r[a],Math.hypot(x-c,y-CH))});for(let a=0;a<NA;a++)for(let k=-15;k<=15;k++)o[a]=Math.max(o[a],r[(a+k+NA)%NA]*Math.cos(k/NA*2*Math.PI));return o};
   const mezzo=p=>{let a=1e9,b=-1e9;p.forEach(([x,y])=>{if(y<.045){a=Math.min(a,x);b=Math.max(b,x)}});return a>b?null:(a+b)/2};
   const pA=taglioZ(zA),cA=mezzo(pA),rA=giroR(pA,cA),cT=mezzo(taglioZ(z1-.022))??cA;
   for(let k=0;k<=KK;k++){const z=zz0+(zz1-zz0)*(.5-.5*Math.cos(Math.PI*k/KK)),s=liscia(0,1,0)+Math.max(0,(z-zA)/(zz1-zA));zeta.push(z);
    if(s>0){const w=aPunta?Math.pow(Math.max(0,1-Math.pow(s,1.75)),.82):Math.pow(Math.max(0,1-Math.pow(s,2.7)),.55),h=1-(aPunta?.62:.45)*s;cen.push(cA+(cT-cA)*Math.min(1,s*1.25));const o=[];rA.forEach((q,a)=>{const an=a/NA*2*Math.PI,c=Math.sin(an);o.push(Math.cos(an)*q*w,c>0?c*q*h*Math.pow(w,.42):c*q*Math.pow(w,.3))});rag.push(o);spo.push(Math.min(1,w*2.2))}
    else{const zc=Math.max(z0+.012,z),p=taglioZ(zc),c=mezzo(p)??cA,o=giroR(p,c),f=z<zc?Math.sqrt(Math.max(0,1-((zc-z)/(zc-zz0))**2)):1;cen.push(c);const u=[];o.forEach((q,a)=>{const an=a/NA*2*Math.PI;u.push(Math.cos(an)*q*f,Math.sin(an)*q)});rag.push(u);spo.push(Math.max(.15,f))}}
   for(let q=0;q<11;q++)for(let k=1;k<KK;k++){cen[k]=(cen[k-1]+2*cen[k]+cen[k+1])/4;for(let a=0;a<NA*2;a++)rag[k][a]=(rag[k-1][a]+2*rag[k][a]+rag[k+1][a])/4;const o=rag[k].slice(),M=NA*2;for(let a=0;a<M;a++)rag[k][a]=(o[(a+M-2)%M]+2*o[a]+o[(a+2)%M])/4}
   const forma=(off,giu,ext)=>{const pos=[],uv=[],tg=[],ind=[];for(let k=0;k<=KK;k++)for(let a=0;a<=NA;a++){const q=a%NA,X=rag[k][q*2],Y=rag[k][q*2+1],an=a/NA*2*Math.PI,e=off*spo[k],x=cen[k]+X+Math.cos(an)*e;let h=Math.max(-spess,CH+Y+Math.sin(an)*e);const z=zeta[k];
     pos.push(...piega(x,yMin+h,z));uv.push(a/NA*.24/.13,z/.13);
     let t;if(ext)t=giu-h;else if(sandalo)t=h<.0?.01:Math.max(.0095-Math.abs(z-(zP+.006)-.16*(x-cA)*l)*.9,/listini/i.test(sn)?.005-Math.abs(z-(zP-.03)+.3*(x-cA)*l)*.8:-1,z<zC+.02?Math.min(.052-h,.01):-1);
     else{const lim=stivale?.075:(snk?.062:.03)+.02*liscia(zC+.01,zC-.045,z)+.1*liscia(zP-(aPunta?.02:.036),zP+(aPunta?.05:.034),z);t=lim-h}tg.push(t)}
    for(let k=0;k<KK;k++)for(let a=0;a<NA;a++){const p=k*(NA+1)+a,q=p+NA+1;ind.push(p,p+1,q,q,p+1,q+1)}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setAttribute("taglio",new T.Float32BufferAttribute(tg,1));g.setIndex(ind);g.computeVertexNormals();
    const no=g.attributes.normal;for(let k=0;k<=KK;k++){const p=k*(NA+1),q=p+NA,v=new T.Vector3(no.getX(p)+no.getX(q),no.getY(p)+no.getY(q),no.getZ(p)+no.getZ(q)).normalize();no.setXYZ(p,v.x,v.y,v.z);no.setXYZ(q,v.x,v.y,v.z)}return g};
   if(!stivale)aggiungi(forma(.0044,0,false),mat());
   else{
    // Piani di taglio che ruotano dal collo del piede al polpaccio: tomaia e gambale sono un pezzo unico
    const alto=/Cuissardes/i.test(sn)?yCav-.07:/Stivaletti|caviglia/i.test(sn)?yC+.095:yG-.075,tl=[];for(let t=0;t<idx.length;t+=3)if([0,1,2].every(k=>R[idx[t+k]*3]*l>0&&braccio(idx[t+k])<.2)&&R[idx[t]*3+1]<alto+.06)tl.push(t);
    const taglia3=(oy,oz,ny,nz)=>{const p=[];tl.forEach(t=>{const v=[idx[t]*3,idx[t+1]*3,idx[t+2]*3],h=v.map(i=>(R[i+1]-oy)*ny+(R[i+2]-oz)*nz);for(let e=0;e<3;e++){const f=(e+1)%3;if(h[e]*h[f]<0){const k=h[e]/(h[e]-h[f]),c=[0,1,2].map(q=>R[v[e]+q]+(R[v[f]+q]-R[v[e]+q])*k);p.push(c)}}});return p};
    const yp=yMin+.098;let zp=-9;taglia3(yp,0,1,0).forEach(c=>{if(Math.abs(c[2]-zC)<.09)zp=Math.max(zp,c[2])});zp+=.027;
    const NB=44,AN=[],agg=(p,vy,vz,c0)=>{// p: punti 3D del taglio; asse v nel piano
     if(p.length<6)return;let a=1e9,b=-1e9,u=1e9,w=-1e9;p.forEach(c=>{const v=c[1]*vy+c[2]*vz;a=Math.min(a,c[0]);b=Math.max(b,c[0]);u=Math.min(u,v);w=Math.max(w,v)});const mx=(a+b)/2,mv=(u+w)/2,r=new Float32Array(NB);
     p.forEach(c=>{const x=c[0]-mx,v=c[1]*vy+c[2]*vz-mv,q=Math.round((Math.atan2(v,x)/(2*Math.PI)+1)*NB)%NB;r[q]=Math.max(r[q],Math.hypot(x,v))});
     const o=[];for(let q=0;q<NB;q++){let m=0;for(let k=-9;k<=9;k++)m=Math.max(m,r[(q+k+NB)%NB]*Math.cos(k/NB*2*Math.PI));const an=q/NB*2*Math.PI;o.push(Math.cos(an)*m,Math.sin(an)*m)}
     AN.push({mx,mv,vy,vz,o,...c0})};
    // Davanti: si riusano le sezioni della forma, dalla punta fino al collo del piede
    for(let k=KK;k>=0;k--){if(zeta[k]<zp-.004)break;const o=[];for(let q=0;q<NB;q++){const f=q/NB*NA,a=Math.floor(f)%NA,b=(a+1)%NA,m=f-Math.floor(f);o.push(rag[k][a*2]*(1-m)+rag[k][b*2]*m,rag[k][a*2+1]*(1-m)+rag[k][b*2+1]*m)}AN.push({mx:cen[k],mv:yMin+CH,vy:1,vz:0,o,n0:zeta[k],s:spo[k],pie:1})}
    for(let k=0;k<=22;k++){const f=k/22*Math.PI/2,vy=Math.cos(f),vz=Math.sin(f),p=taglia3(yp,zp,-vz,vy).filter(c=>{const t=(c[1]-yp)*vy+(c[2]-zp)*vz;return t<-.006&&t>-.19});agg(p,vy,vz,{n0:-yp*vz+zp*vy,s:1,pie:1})}
    const NV=Math.round((alto-yp)/.012);for(let k=1;k<=NV;k++){const y=yp+(alto-yp)*k/NV;agg(taglia3(y,0,1,0),0,1,{n0:-y,s:1,pie:0,y})}
    for(let q=0;q<4;q++)for(let k=1;k<AN.length-1;k++){const A=AN[k-1],B1=AN[k],C=AN[k+1];if(A.vy===C.vy){B1.mx=(A.mx+2*B1.mx+C.mx)/4;B1.mv=(A.mv+2*B1.mv+C.mv)/4}for(let e=0;e<NB*2;e++)B1.o[e]=(A.o[e]+2*B1.o[e]+C.o[e])/4}
    AN.forEach(a=>{for(let q=0;q<2;q++){const o=a.o.slice(),M=NB*2;for(let e=0;e<M;e++)a.o[e]=(o[(e+M-2)%M]+2*o[e]+o[(e+2)%M])/4}});
    // Orlo con spessore: il cuoio risvolta verso l'interno
    {const u=AN[AN.length-1];AN.push({...u,ex:.0004},{...u,ex:-.0016},{...u,ex:-.003,n0:u.n0+.012,y:u.y-.012})}
    // Quanto pesa il piede a ogni altezza: il cuoio si piega come la caviglia
    const pf=y=>1-liscia(yC-.012,yC+.052,y),pos=[],uv=[],tg=[],ind=[];let lun=0,pre=null;
    AN.forEach((a,k)=>{const largo=a.pie?.0044:.0084+.0036*liscia(yp+.05,alto,a.y),y0=a.pie?0:a.y,c=[a.mx,a.mv*a.vy-a.n0*a.vz,a.mv*a.vz+a.n0*a.vy];if(pre)lun+=Math.hypot(c[1]-pre[1],c[2]-pre[2]);pre=c;
     for(let q=0;q<=NB;q++){const e=(q%NB)*2,an=q/NB*2*Math.PI;let of=largo*a.s+(a.ex||0)+(a.pie?.0035*liscia(.05,.6,a.vz)*liscia(.2,-.8,Math.sin(an)):0);
      // Pieghe morbide sul collo del piede e alla caviglia
      const h0=a.pie?0:a.y-yp;if(!a.pie||a.vz>.35)of+=.0016*Math.sin((lun*150)+1.6*Math.cos(an))*(1-liscia(.02,.12,h0))*liscia(-.9,.4,Math.sin(an));
      const x=a.mx+a.o[e]+Math.cos(an)*of,v=a.mv+a.o[e+1]+Math.sin(an)*of;let y=v*a.vy-a.n0*a.vz,z=v*a.vz+a.n0*a.vy;if(a.pie)y=Math.max(y,yMin-spess);
      const w=pf(y),b=piega(x,y,z);pos.push(x,y+(b[1]-y)*w,z+(b[2]-z)*w);uv.push(q/NB*.32/.13,lun/.13);tg.push(a.pie?.05:alto-a.y+.006)}});
    const LR=NB+1;
    // Attorno alla caviglia, dopo la piega del tacco, si distende la superficie: niente grinze che si bucano
    {const nF=AN.findIndex(a=>!a.pie||a.vz>.001),M=AN.map((a,k)=>k<nF?liscia(nF-10,nF,k):a.pie?1:1-liscia(.05,.1,a.y-yp));for(let q=0;q<14;q++){const c=pos.slice();for(let k=1;k<AN.length-1;k++)if(M[k]>.01)for(let e=0;e<LR;e++){const i=(k*LR+e)*3,f=liscia(-.15,.65,Math.sin(e/NB*2*Math.PI));for(let z=0;z<3;z++)pos[i+z]+=((c[i-LR*3+z]+c[i+LR*3+z])/2-c[i+z])*.6*M[k]*f*liscia(AN.length-4,AN.length-10,k)}}}
    for(let k=0;k<AN.length-1;k++)for(let q=0;q<NB;q++){const p=k*LR+q,u=p+LR;ind.push(p,p+1,u,u,p+1,u+1)}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setAttribute("taglio",new T.Float32BufferAttribute(tg,1));g.setIndex(ind);g.computeVertexNormals();
    const no=g.attributes.normal;for(let k=0;k<AN.length;k++){const p=k*LR,q=p+NB,v=new T.Vector3(no.getX(p)+no.getX(q),no.getY(p)+no.getY(q),no.getZ(p)+no.getZ(q)).normalize();no.setXYZ(p,v.x,v.y,v.z);no.setXYZ(q,v.x,v.y,v.z)}
    if(alto>yG)gruppo.userData.gambale=.0125;aggiungi(g,mat()).userData.morbido=true;}
   const ms=stoffa({n:"",c:"",k:["","n","-"]},null,true);ms.color.set(snk?"#f7f3ee":"#2b1a16");ms.roughness=.45;aggiungi(forma(.0054,snk?.012:.0,true),ms);
   {const pos=[],uv=[],ind=[];if(!stivale)for(let k=1;k<=KK;k++){const m=k-1;for(let a=0;a<=4;a++){const x=cen[k]+(rag[k][0]*(1-a/4)+rag[k][NA]*a/4)*(sandalo?.985:.9);pos.push(...piega(x,yMin-(sandalo?.0012:-.0006),zeta[k]));uv.push(x/.13,zeta[k]/.13)}if(k<KK)for(let a=0;a<4;a++){const p=m*5+a,q=p+5;ind.push(p,q,p+1,p+1,q,q+1)}}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));if(!stivale){g.setIndex(ind);g.computeVertexNormals();aggiungi(g,stoffa({n:"in pelle",c:"Scarpe",k:["","s","-"]},null))}}
   // Tacco
   if(inclina&&!/Zepp/i.test(sn)){const k=zeta.findIndex(z=>z>z0+.026),lar=/largo/.test(sn)?.016:/spillo/i.test(sn)||aPunta&&!stivale?.0045:plat?.0085:.011,q=piega(cen[k],yMin-.002,zeta[k]),a=q[1]-suolo,larT=Math.min(.024,Math.max(lar*1.25,.021)),g=new T.CylinderGeometry(1,1,a,28,18),p=g.attributes.position,in0=Math.tan(inclina)*.5;
    for(let i=0;i<p.count;i++){const t=.5-p.getY(i)/a,ra=lar+(larT-lar)*Math.pow(Math.max(0,1-t),2.3),x=p.getX(i)*ra,z=p.getZ(i)*ra;p.setXYZ(i,x,p.getY(i)+(t<.08?-z*in0*(1-t/.08)*1.6+.004:0),z-.012*Math.sin(t*Math.PI*.5)+.004)}
    g.computeVertexNormals();const h=aggiungi(g,stoffa(Sc,tessutoDi(Sc)));h.position.set(q[0],suolo+a/2,q[2])}
   // Plateau: una zeppa piena sotto l'avampiede
   if(plat||/Zepp/i.test(sn)){const da=plat?zP-.062:z0-.002,D=[],S=[],LV=9,pos=[],ind=[];
    for(let k=0;k<=KK;k++){if(zeta[k]<da)continue;const u=(zeta[k]-da)/.05,w=u<1?Math.sqrt(1-(1-u)**2):1;D.push([cen[k]+(rag[k][0]+.004*spo[k])*w,zeta[k]]);S.unshift([cen[k]+(rag[k][NA]-.004*spo[k])*w,zeta[k]])}
    const gi=new T.CatmullRomCurve3([...D,...S].filter((q,i,l)=>!i||Math.hypot(q[0]-l[i-1][0],q[1]-l[i-1][1])>.0025).map(q=>new T.Vector3(q[0],0,q[1])),true,"centripetal").getSpacedPoints(110).slice(0,110),an=gi.map(q=>[q.x,q.z]),M=an.length,mx=an.reduce((q,x)=>q+x[0],0)/M,mz=(da+zz1)/2;
    for(let v=0;v<=LV;v++)an.concat([an[0]]).forEach(([x,z])=>{const t=v/LV,q=piega(x,yMin-.002,z),r=1-.05*Math.pow(t,3)-.012*Math.sin(t*Math.PI),su=suolo+(plat?.016:.005)*liscia(zP+.02,zz1,z);pos.push(mx+(q[0]-mx)*r,q[1]+.003+(su-q[1]-.003)*t,q[2]+(mz-z)*(1-r))});
    for(let v=0;v<LV;v++)for(let a=0;a<M;a++){const p=v*(M+1)+a,q=p+M+1;ind.push(p,q,p+1,p+1,q,q+1)}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(pos.flatMap((_,i)=>i%3===0?[pos[i+2]/.13,pos[i+1]/.13]:[]),2));g.setIndex(ind);g.computeVertexNormals();aggiungi(g,stoffa(Sc,tessutoDi(Sc)))}
  })}

 // Trucco e gioielli
 const oro=x=>RL.metallo(T,x&&"gz".includes(x.k[1])||x&&/argent/i.test(x.n)),gemma=(p,a,b,c,col)=>{const s=aggiungi(RL.brillante(T),RL.pietra(T,col));s.position.set(...p);s.rotation.x=Math.PI/2;s.scale.set(a,c,b);return s};
 const Z=V.collo;
 if(Z){
  if(Z.k[0]==="choker"){
   // Nastro alla base della gola, più basso davanti: si appoggia tutto attorno al collo
   const M=72,pos=[],uv=[],ind=[],zN=G.collo[2],giro=[[],[]];for(let k=0;k<M;k++){const a=k/M*2*Math.PI,f=.5+.5*Math.cos(a);[0,1].forEach(t=>giro[t].push(tocca([0,yN+.006-.06*Math.pow(f,1.2)+t*.018,zN+.008],[Math.sin(a),0,Math.cos(a)],.0022)||[0,yN,zN]))}
   giro.forEach(l=>{for(let q=0;q<4;q++)for(let k=0;k<M;k++){const a=l[(k+M-1)%M],b=l[(k+1)%M];for(let z=0;z<3;z+=2)l[k][z]=(a[z]+2*l[k][z]+b[z])/4}});
   for(let k=0;k<=M;k++)[0,1].forEach(t=>{pos.push(...giro[t][k%M]);uv.push(k/M*.3/.13,t*.019/.13)});for(let k=0;k<M;k++){const p=k*2;ind.push(p,p+2,p+1,p+1,p+2,p+3)}
   const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setIndex(ind);g.computeVertexNormals();aggiungi(g,stoffa(Z,tessutoDi(Z))).userData.morbido=true;
   const cd=giro[0][0];gemma([cd[0],cd[1]-.006,cd[2]+.003],.0038,.0055,.0032,"#eef4fa");palla([cd[0],cd[1]+.0012,cd[2]+.0022],.0016,.0016,.0016,oro(Z))}
  else{const giro=[],zN=G.collo[2];for(let k=0;k<44;k++){const a=k/44*2*Math.PI,f=.5+.5*Math.cos(a),h=tocca([0,yN+.022-.075*Math.pow(f,1.5),zN+.008],[Math.sin(a),0,Math.cos(a)],Z.k[0]==="perle"?.0042:.0014);if(h)giro.push(h)}
   for(let q=0;q<3;q++)giro.forEach((x,k)=>{const a=giro[(k+giro.length-1)%giro.length],b=giro[(k+1)%giro.length];for(let z=0;z<3;z++)x[z]=(a[z]+2*x[z]+b[z])/4});
   if(Z.k[0]==="perle"){const cu=new T.CatmullRomCurve3(giro.map(a=>new T.Vector3(...a)),true),m=RL.perla(T),np=Math.floor(cu.getLength()/.0088);for(let k=0;k<np;k++){const q=cu.getPointAt(k/np),g=.0043+.0006*Math.cos(k/np*2*Math.PI);palla([q.x,q.y,q.z],g,g*.97,g,m)}}
   else{aggiungi(RL.catena(T,giro),oro(Z)).userData.morbido=true;const c=giro[0].slice();c[1]-=.0105;c[2]+=.0035;
    // Pendente: brillante nel castone, con quattro griffe
    gemma(c,.0052,.0052,.0044,COL[Z.k[1]]||"#f3a6c4");const m=oro(Z),an=aggiungi(new T.TorusGeometry(.0054,.0007,10,36),m);an.position.set(c[0],c[1],c[2]-.0006);an.geometry.type="SphereGeometry";[0,1,2,3].forEach(k=>{const a=k*Math.PI/2+.785;palla([c[0]+Math.cos(a)*.0051,c[1]+Math.sin(a)*.0051,c[2]+.0008],.0008,.0008,.0012,m)});const an2=aggiungi(new T.TorusGeometry(.0017,.0005,8,20),m);an2.position.set(c[0],c[1]+.0074,c[2]-.0008);an2.rotation.y=1.2;an2.geometry.type="SphereGeometry"}}}
 if(V.orecchini){let m=[0,0,0];const yO=G.testa?G.testa[1]+.03:yTop-.13;for(let i=0;i<n;i++)if(W.testa[i]>.6&&Math.abs(R[i*3+1]-yO)<.02&&R[i*3]>m[0])m=[R[i*3],R[i*3+1],R[i*3+2]];
  if(m[0])[1,-1].forEach(l=>{
   const E=V.orecchini,o=oro(E),x=l*(m[0]+.0022),y=m[1]-.012,z=m[2],soli=(g,p,ry)=>{const s=aggiungi(g,o);s.position.set(...p);if(ry)s.rotation.y=ry;g.type="SphereGeometry";return s},col=COL[E.k[1]]||"#d9b06a",lat=(p,a,c)=>{const s=gemma(p,a,a,a*.85,c);s.rotation.set(0,0,-l*Math.PI/2);return s};
   if(/cerch|hoop|anell/i.test(E.n))soli(new T.TorusGeometry(.017,.0011,12,64),[x+l*.001,y-.017,z],Math.PI/2);
   else if(/perl/i.test(E.n)){palla([x,y,z],.0045,.0045,.0045,RL.perla(T));if(!/punt|bottone/i.test(E.n)){soli(new T.CylinderGeometry(.00035,.00035,.012,8),[x,y-.01,z]);palla([x,y-.021,z],.0052,.0058,.0052,RL.perla(T))}}
   else{lat([x+l*.0008,y,z],.0028,"#eef4fa");soli(new T.CylinderGeometry(.0004,.0004,.013,8),[x,y-.0095,z]);const s=gemma([x,y-.0245,z],.0042,.0072,.0032,col);s.rotation.set(Math.PI/2,0,l*Math.PI/2);soli(new T.TorusGeometry(.0046,.0005,8,30),[x,y-.0245,z],Math.PI/2).scale.y=1.65;palla([x,y-.0335,z],.0011,.0011,.0011,o)}})}
 gruppo.position.y=-suolo;
 return{alta:yTop-suolo,busto:yB-suolo,viso:(G.testa?G.testa[1]+.07:yTop-.12)-suolo,gambe:yG-suolo}}

// ---------- Le texture caricate da te ----------
// Le immagini restano in questo browser (IndexedDB); qui sotto diventano texture della scena
const mieTx=new Map(),chiaveCapo=it=>"capo:"+it.c+"|"+it.n,txAttiva=k=>{const d=stato3().tx;return d&&d[k]&&!d[k].spenta?d[k]:null};
async function preparaTx(){
 const d=stato3().tx||{};
 for(const k of Object.keys(d)){if(d[k].spenta)continue;const v=d[k].v,g=mieTx.get(k);if(g&&g.v===v)continue;if(g){g.t.dispose();mieTx.delete(k)}
  try{const b=await usaM(false,x=>x.get("tx:"+k));if(!b)continue;const u=URL.createObjectURL(b),i=new Image();await new Promise((ok,no)=>{i.onload=ok;i.onerror=no;i.src=u});URL.revokeObjectURL(u);
   const t=new T.Texture(i);t.colorSpace=k==="pelle-lucido"?T.NoColorSpace:T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=16;t.flipY=!k.startsWith("pelle")||d[k].modo==="motivo";t.needsUpdate=true;t.userData={tieni:true};mieTx.set(k,{t,v,i})}catch(e){}}
 [...mieTx.keys()].forEach(k=>{if(!d[k]){mieTx.get(k).t.dispose();mieTx.delete(k)}})}
const miaTx=k=>txAttiva(k)&&mieTx.get(k)||null;
// ---------- Materiali realistici ----------
const fine=()=>matchMedia("(pointer:fine)").matches;
const livello3=()=>{const q=stato3().qualita;return MT.LIV[q]?q:fine()&&(navigator.hardwareConcurrency||4)>=6?"alta":"leggera"};
window.CAMERINO_OMBRE=()=>MT.LIV[livello3()].ombre;
let filiK="",filiG=null;const volti3=new Map();
function voltoDi(P,L){
 const lbx=miaTx("labbra"),lb=P.v.labbra,gl=lb&&/gloss/i.test(lb.n),cp=P.v.parrucca,ch=cp?(cp.k[1]==="n"?"#17110f":COL[cp.k[1]]||P.chioma):P.chioma,hx="#"+new T.Color(ch).getHexString();
 const ci="#"+new T.Color(P.chioma).lerp(new T.Color("#2a1812"),.62).getHexString(),k=[L.viso,lb?lb.n:"",hx,ci,P.trucco,lbx?lbx.v:""].join();
 if(!volti3.has(k)){
  volti3.set(k,MT.viso(T,L.viso,{trucco:P.trucco,ciglia:ci,chioma:hx,gloss:gl,labbraImg:lbx&&lbx.i,labbra:lb?MT.tinteLabbra("#"+new T.Color(COL[lb.k[1]]||"#c02850").getHexString(),gl):null}));
  if(volti3.size>2){const v=volti3.keys().next().value;Object.values(volti3.get(v)).forEach(t=>t.dispose());volti3.delete(v)}}
 return[volti3.get(k),hx]}
function rifinisci(g,vivi){
 const P=stato3(),L=MT.LIV[livello3()],[V,ch]=voltoDi(P,L),B=corpoG,n=B.pelle.geometry.attributes.position.count;
 coordViso();
 g.children.slice().forEach(m=>{
  if(!m.isMesh||m.userData.gonna)return;const nome=(m.material.name||"").toLowerCase(),capello=m.userData.chioma;
  if(/brow/.test(nome)){m.visible=false;return}
  const corpo=m.geometry.attributes.position.count===n&&(nome==="skin"||m.geometry.attributes.taglio);
  if(nome==="skin"){m.geometry.setAttribute("aViso",visoA);m.geometry.setAttribute("aCute",visoA.cute);const v=m.material;m.material=MT.pelle(T,v,P.pelle,V,ch,miaTx("pelle")&&{t:miaTx("pelle").t,motivo:txAttiva("pelle").modo==="motivo",rip:100/(txAttiva("pelle").cm||20),tinta:!!txAttiva("pelle").tinta,lucido:txAttiva("pelle").modo!=="motivo"&&miaTx("pelle-lucido")?miaTx("pelle-lucido").t:null,luce:txAttiva("pelle").luce});v.dispose()}
  else if(capello){
   const v=m.material;{MT.tonda(T,m.geometry);const o=m.geometry;m.geometry=MT.fitta(T,o);o.dispose()}m.geometry.setAttribute("aFilo",MT.direzione(T,m.geometry));
   // I fili dipendono solo da acconciatura e forma della testa: si riusano finché quelle non cambiano
   const kf=[m.userData.fonte.uuid,L.fili,vivi,VISO.map(x=>P[x[1]]).join(),P.seno].join();if(kf!==filiK){filiK=kf;const g2=MT.fitta(T,m.geometry);g2.setAttribute("aFilo",MT.direzione(T,g2));filiG=MT.fili(T,g2,v,ch,L.fili,7)[0];g2.dispose()}
   const fg=filiG,cx=miaTx("capelli")||{t:RL.capelli(T,ch,livello3())},fm=MT.filoMat(T,ch,cx.t),f=vivi?new T.SkinnedMesh(fg,fm):new T.Mesh(fg,fm);f.frustumCulled=false;f.receiveShadow=!!L.post;f.userData.fili=true;g.userData.px=fm.userData.px;
   if(vivi){f.bind(m.skeleton,m.bindMatrix)}g.add(f);
   // Il fondo resta appena sotto ai fili
   {const p=m.geometry.attributes.position,q=m.geometry.attributes.normal;let su=-9;for(let i=0;i<p.count;i++)su=Math.max(su,p.getY(i));for(let i=0;i<p.count;i++){const e=.0022+.002*liscia(su-.12,su-.05,p.getY(i));p.setXYZ(i,p.getX(i)-q.getX(i)*e,p.getY(i)-q.getY(i)*e,p.getZ(i)-q.getZ(i)*e)}}
   m.material=MT.capelliBase(T,v,ch,cx&&cx.t);v.dispose();return}
  else if(/iris|eye|cornea/.test(nome)){const ox=nome==="iris"&&(miaTx("occhi")||{t:RL.iride(T,P.iride,livello3())});if(ox)MT.uvIride(T,m.geometry);const x=MT.occhi(T,m.material,P.iride,ox&&ox.t);if(x!==m.material){m.material.dispose();m.material=x}m.castShadow=false;if(nome!=="eyelash")m.receiveShadow=false;return}
  if(corpo&&L.fitta){const o=m.geometry,q=MT.fitta(T,o);if(q!==o){m.geometry=q;o.dispose();if(m.morphTargetInfluences&&m.updateMorphTargets){const i=m.morphTargetInfluences.slice();m.updateMorphTargets();i.forEach((x,k)=>m.morphTargetInfluences[k]=x)}}}})}

// ---------- Scena ----------
let vivo=null,sfilata=null;
const M3=window.MOVIMENTO;
async function apriScena(box,disegnaStatoImport=()=>{}){
 const avviso=el("p","Preparo il modello, la prima volta ci vuole un po'…","",box);
 try{await motore()}
 catch(e){avviso.textContent="Non riesco a caricare il modello 3D ("+(e&&e.message||"errore")+"). Controlla la connessione e riapri il Camerino.";return}
 if(!box.isConnected)return;
 let r;
 try{r=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:"high-performance"})}catch(e){avviso.textContent="Il 3D non è disponibile su questo dispositivo.";return}
 const LV=MT.LIV[livello3()];let nit=Math.min(Math.max(devicePixelRatio,livello3()==="massima"?1.5:1),LV.nit),filtro=null;r.setPixelRatio(nit);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
 const c=r.domElement;box.prepend(c);c.tabIndex=0;c.setAttribute("role","img");c.setAttribute("aria-label","Modella 3D con i capi scelti. Trascina una parte del corpo per muoverla, lo sfondo per girare attorno. Frecce per girare, più e meno per lo zoom.");
 if(LV.post)MT.effetti(T).then(E=>{if(E&&box.isConnected){filtro=MT.catena(T,E,r,scena,camera);lw=0}}).catch(()=>{});
 const scena=new T.Scene(),bella=new T.DirectionalLight("#fff1e8",.5),camera=new T.PerspectiveCamera(27,1,.05,40);
 let lw=0,lh=0,pxH=800;const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
 let gruppo=null,ossa=null,vecchio=null,firma="",mix=null,palco=null,palcoN="",quote={alta:1.7,busto:1.25,viso:1.55,gambe:.5},turno=0,vista="Intera";
 let giro=.22,su=.05,y=.9,dist=4.6,vy=y,vd=dist,cx=0,cz=0,ferma=0,sciolta=false;const pan=new T.Vector3(),mirino=new T.Vector3();
 scena.add(bella,bella.target);
 // Ombra morbida dove il piede tocca terra
 const om=(()=>{const c=document.createElement("canvas");c.width=c.height=128;const x=c.getContext("2d"),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"rgba(40,8,22,.62)");g.addColorStop(.45,"rgba(40,8,22,.26)");g.addColorStop(1,"rgba(40,8,22,0)");x.fillStyle=g;x.fillRect(0,0,128,128);const t=new T.CanvasTexture(c);return[0,1].map(()=>{const m=new T.Mesh(new T.PlaneGeometry(.2,.4),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));m.rotation.order="YXZ";m.rotation.x=-Math.PI/2;m.position.y=.0035;m.visible=false;m.renderOrder=-1;scena.add(m);return m})})();
 const A=M3.attore(),mira=[0,0];let ultimoTocco=-9;
 // Corpo e stoffe da muovere con il puntatore
 const TC=window.TOCCO.crea({T,camera,A,ossa:()=>ossa,gruppo:()=>gruppo,stato:stato3,cambiata:n=>{if(n){ferma=1;if(vivo&&vivo.suPosa)vivo.suPosa()}}});scena.add(TC.oggetto);
 const muoviCorpo=()=>{const m=stato3().mani;return m===undefined?matchMedia("(pointer:fine)").matches:m};
 const statica=()=>stato3().posa==="ferma";
 const inquadra=n=>{vista=n;sciolta=false;pan.set(0,0,0);su=Math.atan2(Math.sin(su),Math.cos(su));if(Math.abs(su)>.6)su=.05;const st=box.clientWidth<box.clientHeight*.7?1.12:1;[vy,vd]=n==="Busto"?[quote.busto,1.9]:n==="Viso"?[quote.viso,.95]:n==="Gambe"?[quote.gambe-.06,2.55]:[quote.alta*.52,quote.alta*2.45*st]};
 const libera=g=>{scena.remove(g);g.traverse(x=>{if(x.skeleton&&x.skeleton.boneTexture)x.skeleton.dispose();if(x.geometry)x.geometry.dispose();if(x.material&&!x.userData.tieni){if(x.material.map?.userData.fodera)x.material.map.dispose();if(x.material.map&&x.material.map.isCanvasTexture&&!x.material.map.userData.tieni)x.material.map.dispose();x.material.dispose()}})};
 function cambiaPalco(){const n=stato3().scena;if(n===palcoN)return;if(palco)palco.via();palcoN=n;palco=M3.scenario(T,scena,r,n,livello3())}
 // Trasformazione: un anello di luce sale e lascia dietro di sé il nuovo abito
 r.localClippingEnabled=true;const magia=creaMagia(scena);
 const taglia=(g,su)=>{const p=new T.Plane(new T.Vector3(0,su?1:-1,0),99);g.traverse(x=>{if(x.material)x.material.clippingPlanes=[p]});g.userData.piano=p};
 const chiudiMagia=()=>{if(vecchio){libera(vecchio.g);vecchio=null}magia.ferma();if(gruppo&&gruppo.userData.piano)gruppo.userData.piano.constant=99};
 async function importato(t){
  tessutiFreya=null;
  const f=await modelloMio();if(t!==turno||!box.isConnected)return true;if(!f)return false;
  const u=URL.createObjectURL(f);let m;try{const fbx=/\.fbx$/i.test(f.name||"");let dato;if(fbx){const g=await(await caricaFBX()).loadAsync(u);dato={scene:g,animations:g.animations||[]}}else dato=await Carica.loadAsync(u);
   try{m=M3.adotta(T,dato)}catch(e){m=M3.statua(T,dato);m.nota=" Non ha uno scheletro riconoscibile, quindi resta fermo ("+e.message+")."}}finally{URL.revokeObjectURL(u)}
  if(t!==turno||!box.isConnected)return true;
  const fodere=await vesteFodera(T,m.g);
  if(t!==turno||!box.isConnected)return true;
  tessutiFreya=fodere;
  chiudiMagia();if(gruppo)libera(gruppo);gruppo=m.g;ossa=m.R;quote=m;scena.add(gruppo);A.cur=null;mix=m.clip.length?{m:new T.AnimationMixer(gruppo),c:m.clip}:null;
  if(mix)mix.m.clipAction(m.clip[0]).play();
  avviso.remove();inquadra(vista);const e=document.getElementById("mio-info");if(e)e.textContent="In scena il tuo personaggio: "+m.vert.toLocaleString("it-IT")+" vertici"+(m.nota?"."+m.nota:mix?", con "+m.clip.length+" animazioni del file.":".");return true}
 async function aggiorna(){
  const t=++turno,P=stato3(),te={},capi=Object.values(P.v);
  if(P.mio){cambiaPalco();try{if(await importato(t))return;if(t!==turno||!box.isConnected)return;P.mio=false;salva();disegnaStatoImport()}catch(e){if(t!==turno||!box.isConnected)return;P.mio=false;salva();disegnaStatoImport();const x=document.getElementById("mio-info");if(x)x.textContent="Non riesco a usare questo file: "+(e&&e.message||"formato non riconosciuto")+"."}}
  mix=null;
  try{await caricaCorpo()}catch(e){avviso.textContent="Modella del sito non disponibile. Controlla la rete o importa il tuo modello in Texture.";if(!avviso.isConnected)box.append(avviso);return}
  if(t!==turno||!box.isConnected)return;
  await preparaTx();const id=tipoCapelli(P.v.parrucca?P.v.parrucca.n:"lunga");
  const [hair]=await Promise.all([caricaCapelli(id),...capi.map(async it=>{if(!["Parrucche","Beauty"].includes(it.c))te[it.c+"|"+it.n]=await leggiTessuto(it)})]);
  if(t!==turno||!box.isConnected)return;
  const g=new T.Group();let o=null;
  try{cambiaPalco();quote=costruisci(g,te,hair);o=statica()?null:M3.rig(T,corpoG,g);rifinisci(g,!!o);if(o)M3.chioma(T,o,g)}catch(e){avviso.textContent="Errore nel modello: "+e.message;if(!avviso.isConnected)box.append(avviso);return}
  const nf=JSON.stringify(Object.entries(P.v).map(([k,x])=>[k,x.n])),spet=gruppo&&ossa&&ossa.capsule&&nf!==firma&&!calmo&&!statica()&&!document.hidden;firma=nf;
  chiudiMagia();if(gruppo){if(spet){vecchio={g:gruppo,R:ossa};taglia(gruppo,true)}else libera(gruppo)}
  gruppo=g;ossa=o;taglia(g,false);scena.add(g);if(spet)magia.parti();avviso.remove();if(vista==="Intera"||!ferma)inquadra(vista);ferma=1}
 let attesaF=0;const presto=()=>{if(attesaF)return;attesaF=setTimeout(()=>{attesaF=0;aggiorna()},60)};
 const dita=new Map();let pinza=0,medio=null,mosso=0;
 const tocco=()=>{ultimoTocco=performance.now()/1000},ndc=e=>{const q=c.getBoundingClientRect();return[(e.clientX-q.left)/q.width*2-1,1-(e.clientY-q.top)/q.height*2]};
 const verso=()=>Math.cos(su)>=0?1:-1;
 // La telecamera gira senza limiti: anche sopra la testa, sotto i piedi e a testa in giù
 const gira3=(x,y2)=>{giro-=x*verso();su+=y2;sciolta=true};
 const sposta=(x,y2)=>{const h=Math.max(1,c.clientHeight),k=2*Math.tan(camera.fov*Math.PI/360)*vd/h,e=camera.matrixWorld.elements;pan.x-=(e[0]*x-e[4]*y2)*k;pan.y-=(e[1]*x-e[5]*y2)*k;pan.z-=(e[2]*x-e[6]*y2)*k;sciolta=true};
 const zoom=k=>{vd=Math.max(.14,Math.min(16,vd*k))};
 c.addEventListener("pointerdown",e=>{dita.set(e.pointerId,[e.clientX,e.clientY]);mosso=0;tocco();try{c.setPointerCapture(e.pointerId)}catch(x){}
  if(dita.size===1&&e.button===0&&!e.altKey&&!e.shiftKey&&muoviCorpo()&&!sfilata){if(statica()&&gruppo){return}if(TC.prendi(ndc(e))){c.style.cursor="grabbing"}}
  else if(dita.size>1&&TC.presa()){TC.lascia();salva()}});
 c.addEventListener("pointermove",e=>{
  [mira[0],mira[1]]=ndc(e);
  const p=dita.get(e.pointerId);if(!p){if(e.pointerType==="mouse")c.style.cursor=muoviCorpo()&&!sfilata&&!statica()&&TC.punta(mira)?"grab":"move";return}tocco();
  const dx=e.clientX-p[0],dy=e.clientY-p[1];mosso+=Math.abs(dx)+Math.abs(dy);
  if(TC.presa())TC.muovi(ndc(e));
  else if(dita.size===1){if(e.shiftKey||e.buttons===2||e.buttons===4)sposta(dx,dy);else gira3(dx*.0085,dy*.0085)}
  dita.set(e.pointerId,[e.clientX,e.clientY]);
  if(dita.size===2&&!TC.presa()){const [a,b]=[...dita.values()],l=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(pinza)zoom(pinza/l);if(medio)sposta(m[0]-medio[0],m[1]-medio[1]);pinza=l;medio=m}});
 const via=e=>{dita.delete(e.pointerId);pinza=0;medio=null;if(TC.presa()){const t=TC.lascia();c.style.cursor="grab";if(t!=="stoffa"){salva();if(vivo&&vivo.suPosa)vivo.suPosa()}}};
 c.addEventListener("pointerup",via);c.addEventListener("pointercancel",via);c.addEventListener("contextmenu",e=>e.preventDefault());c.addEventListener("pointerleave",()=>{if(!TC.presa())TC.punta(null)});
 c.addEventListener("dblclick",e=>{if(!TC.cerca(ndc(e)))inquadra(vista)});
 c.addEventListener("wheel",e=>{e.preventDefault();tocco();const k=e.deltaY*(e.deltaMode?.03:.0011);if(TC.presa()){TC.spingi(-k*.35);TC.muovi(ndc(e))}else zoom(Math.exp(k))},{passive:false});
 c.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"){if(TC.annulla()){salva();if(vivo.suPosa)vivo.suPosa()}e.preventDefault();return}const k={ArrowLeft:()=>gira3(12*.01,0),ArrowRight:()=>gira3(-.12,0),ArrowUp:()=>gira3(0,.08),ArrowDown:()=>gira3(0,-.08),"+":()=>zoom(.9),"-":()=>zoom(1.1)}[e.key];if(k){k();tocco();e.preventDefault()}});
 let prima=performance.now(),lenti=0,scatta=null;
 (function gira(){
  if(!box.isConnected){if(palco)palco.via();if(gruppo)libera(gruppo);if(filtro)filtro.via();r.dispose();if(r.forceContextLoss)r.forceContextLoss();if(vivo&&vivo.box===box){vivo=null;finisci()}return}
  requestAnimationFrame(gira);
  if(document.hidden){prima=performance.now();return}
  const ora=performance.now(),gr=(ora-prima)/1000,dt=Math.min(.05,gr);prima=ora;
  // Se il telefono fatica, abbassa la definizione invece dei fotogrammi
  if(gruppo&&nit>1){lenti=gr>.034?lenti+1:Math.max(0,lenti-1);if(lenti>50){nit=Math.max(1,nit-.35);r.setPixelRatio(nit);lw=0;lenti=0}}
  const w=box.clientWidth,h=box.clientHeight;
  if(w&&(w!==lw||h!==lh)){lw=w;lh=h;r.setSize(w,h,false);if(filtro)filtro.misura(w,h,nit);pxH=h;camera.aspect=w/h;camera.updateProjectionMatrix();if(!sciolta)inquadra(vista)}
  const D=stato3();if(D.posa==="mia"&&!window.TOCCO.buona(D.mia))D.posa="eleganza";const P=D.posa,fermo=ora/1000-ultimoTocco>5&&!sciolta;A.mia=D.mia;const info=P==="mia"?{pouf:D.mia.sedere>.2,cuscino:D.mia.gin>.4}:M3.info[P];
  if(ossa&&!statica()){
   if(P==="passerella"&&A.nome!==P)giro=0;A.nome=P;ossa.vento=(D.vento||0)*(D.vento||0);ossa.mani=TC.mani(ossa);const rel=Math.atan2(Math.sin(giro-A.ang),Math.cos(giro-A.ang)),lontano=Math.abs(rel)>1.25,u=matchMedia("(pointer:fine)").matches?mira:[0,0];
   const g=D.guarda&&!lontano?[Math.max(-1,Math.min(1,rel*1.05+u[0]*.35)),Math.max(-1,Math.min(1,u[1]*.4+Math.max(-1,Math.min(1,Math.sin(su)*.6))))]:null;
   if(!calmo||!A.cur||P!==A.pr){A.pr=P;for(let i=0,q=calmo?40:1;i<q;i++){if(mix&&D.clip){mix.m.update(dt);A.z=A.ang=0}else M3.passo(ossa,A,calmo?.05:dt,{guarda:g,cambio:prossimoLook,aperti:!!scatta})}
    const po=info&&info.pouf?{y:.478,z:-.34,r:.3}:null;
    gruppo.position.z=A.z;gruppo.rotation.y=A.ang;if(calmo)for(let i=0;i<30;i++)M3.panni(ossa,.017,po);else M3.panni(ossa,dt,po);
    if(vecchio){M3.posa(vecchio.R,A.cur);vecchio.g.position.z=A.z;vecchio.g.rotation.y=A.ang;M3.panni(vecchio.R,dt,po);
     const h=magia.passo(dt,A.z,quote.alta);if(h===null)chiudiMagia();else{vecchio.g.userData.piano.constant=-h;gruppo.userData.piano.constant=h}}
   }}
  else if(gruppo){if(vecchio)chiudiMagia();gruppo.position.z=0;gruppo.rotation.y=0;if(!calmo&&fermo)giro+=dt*.21}
  if(ossa&&!statica()&&P!=="passerella"&&!calmo&&fermo&&vista==="Intera"){const o=.26*Math.sin(ora/1000*.16);giro+=(o-Math.atan2(Math.sin(giro),Math.cos(giro)))*dt*.55}
  if(palco){const i=info;palco.pouf.visible=!!(i&&i.pouf);palco.cus.visible=!!(i&&i.cuscino);palco.anima(ora/1000,calmo?0:dt);palco.luce.position.z=3.9+A.z*.8;palco.luce.target.position.z=A.z}
  om.forEach((m,k)=>{const l=ossa&&ossa.capsule&&!statica()&&P!=="devota"&&ossa.lati[k];m.visible=!!l;if(!l)return;const a=new T.Vector3(),b=new T.Vector3();ossa.bones[l.ga.d].getWorldPosition(a);ossa.bones[l.palla].getWorldPosition(b);m.position.x=(a.x+b.x)/2;m.position.z=(a.z+b.z)/2;m.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);m.material.opacity=Math.max(0,1-Math.max(0,b.y-.045)*9)});
  // Viso e busto: la camera segue davvero la testa e le spalle
  let sg=0,sy=null,sz=0;if(ossa&&!statica()&&(vista==="Viso"||vista==="Busto")&&ossa.bones){const b=ossa.bones[vista==="Viso"?ossa.testa:ossa.busto],v=new T.Vector3();b.getWorldPosition(v);sy=v.y+(vista==="Viso"?.022:.02);sg=v.x;sz=v.z-A.z}
  cx+=(sg-cx)*Math.min(1,dt*6);
  const ab=P==="devota"?-.32:P==="seduta"?-.17:0,tz=gruppo&&!statica()?A.z:0;cz+=(tz+sz-cz)*Math.min(1,dt*(P==="passerella"?3.2:6));
  const k=Math.min(1,dt*7);y+=((sy===null?Math.max(.12,vy+(vista==="Gambe"?0:ab)):sy+vy-(vista==="Viso"?quote.viso:quote.busto))-y)*k;dist+=(vd-dist)*k;
  mirino.set(cx+pan.x,y+pan.y,cz+pan.z);{const cs=Math.abs(Math.cos(su))<.002?.002*verso():Math.cos(su);camera.position.set(mirino.x+Math.sin(giro)*cs*dist,mirino.y+Math.sin(su)*dist,mirino.z+Math.cos(giro)*cs*dist);camera.up.set(0,cs>0?1:-1,0)}
  camera.near=Math.max(.01,Math.min(.05,dist*.05));camera.updateProjectionMatrix();camera.lookAt(mirino);bella.position.set(camera.position.x*.8+mirino.x*.2,camera.position.y+.35,camera.position.z);bella.target.position.copy(mirino);if(palco&&palco.sgombra)palco.sgombra(camera.position,mirino);TC.oggetto.quaternion.copy(camera.quaternion);if(!window.__muto||scatta){
   // La foto si scatta molto più definita dello schermo
   const f=scatta;if(f)TC.oggetto.visible=false;const k=f?Math.max(nit,Math.min(r.capabilities.maxTextureSize,LV.foto)/Math.max(w,h)):nit;scatta=null;if(f&&k>nit){r.setPixelRatio(k);if(filtro)filtro.misura(w,h,k)}
   [gruppo,vecchio&&vecchio.g].forEach(g=>{if(g&&g.userData.px)g.userData.px.value=.6/(pxH*k)});
   filtro?filtro.disegna():r.render(scena,camera);
   if(f){c.toBlob(f,"image/png");if(k>nit){r.setPixelRatio(nit);lw=0}}}})();
 vivo={box,aggiorna:presto,vista:inquadra,palco(){try{cambiaPalco()}catch(e){alert("Scena non disponibile: "+e.message)}},foto:f=>{scatta=f},annulla:()=>TC.annulla(),puoAnnullare:()=>TC.puoAnnullare(),gira(a){giro=a;sciolta=true}};aggiorna()}

function creaMagia(scena){
 const N=150,g=new T.BufferGeometry(),p=new Float32Array(N*3).fill(-9),c=new Float32Array(N*3),v=[...Array(N)].map(()=>({x:0,y:0,z:0,t:9}));g.setAttribute("position",new T.BufferAttribute(p,3));g.setAttribute("color",new T.BufferAttribute(c,3));
 const k=document.createElement("canvas");k.width=k.height=64;const x=k.getContext("2d"),s=x.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"#fff");s.addColorStop(.25,"#ffd9ea");s.addColorStop(1,"#0000");x.fillStyle=s;x.fillRect(0,0,64,64);
 const po=new T.Points(g,new T.PointsMaterial({map:new T.CanvasTexture(k),size:.05,transparent:true,blending:T.AdditiveBlending,depthWrite:false,vertexColors:true,fog:false}));po.frustumCulled=false;
 const an=new T.Mesh(new T.TorusGeometry(.4,.006,10,90),new T.MeshBasicMaterial({color:"#ffd0e6",fog:false})),al=new T.Mesh(new T.TorusGeometry(.4,.034,10,90),new T.MeshBasicMaterial({color:"#ff5fa2",transparent:true,opacity:.32,blending:T.AdditiveBlending,depthWrite:false,fog:false}));an.rotation.x=al.rotation.x=Math.PI/2;
 const q=new T.Group();q.add(an,al);q.visible=po.visible=false;scena.add(q,po);let t=9;
 return{parti(){t=0;q.visible=po.visible=true},ferma(){t=9;q.visible=po.visible=false},
  passo(dt,z,alta){t+=dt;const f=t/1.35,e=f<.5?2*f*f:1-(2-2*f)**2/2,h=e*(alta+.1);if(f>=1)return null;
   q.position.set(0,h,z);q.scale.setScalar(.8+.28*Math.sin(f*Math.PI)+.03*Math.sin(t*30));
   v.forEach((w,i)=>{w.t+=dt;if(w.t>.7){const a=Math.random()*6.283,r=.4*q.scale.x;w.x=Math.cos(a)*.35;w.z=Math.sin(a)*.35;w.y=.3+Math.random()*.7;w.t=Math.random()*.25;p[i*3]=Math.cos(a)*r;p[i*3+1]=h;p[i*3+2]=z+Math.sin(a)*r}
    p[i*3]+=w.x*dt;p[i*3+1]+=w.y*dt;p[i*3+2]+=w.z*dt;const l=Math.max(0,1-w.t/.7);c[i*3]=l;c[i*3+1]=l*.72;c[i*3+2]=l*.86});
   g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true;return h}}}

// ---------- Il tuo personaggio: resta solo in questo browser ----------
const dbM=()=>new Promise((ok,no)=>{const q=indexedDB.open("rosahub-modello",1);q.onupgradeneeded=()=>q.result.createObjectStore("m");q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
async function usaM(sc,f){const d=await dbM();return new Promise((ok,no)=>{const t=d.transaction("m",sc?"readwrite":"readonly"),q=f(t.objectStore("m"));t.oncomplete=()=>{d.close();ok(q.result)};t.onerror=t.onabort=()=>{d.close();no(t.error)}})}
const modelloMio=()=>usaM(false,s=>s.get("mio")).catch(()=>null);
const partiFodera=["Torace","Bacino"];
let tessutiFreya=null;
async function vesteFodera(T,g){
 const found={};
 g.traverse(o=>{for(const m of [].concat(o.material||[]))for(const p of partiFodera)if(m.name==="Fodera_"+p)found[p]=m});
 if(!partiFodera.every(p=>found[p]))return null;
 const api={};
 for(const p of partiFodera){
  const m=found[p],original=m.color.clone();
  api[p]=async value=>{
   let map=null;
   if(value?.image){
    const url=URL.createObjectURL(value.image);
    try{map=await new T.TextureLoader().loadAsync(url)}finally{URL.revokeObjectURL(url)}
    map.flipY=false;map.colorSpace=T.SRGBColorSpace;map.wrapS=T.RepeatWrapping;map.userData.fodera=true;
   }
   if(m.map?.userData.fodera)m.map.dispose();
   m.map=map;
   if(value?.color)m.color.set(value.color);else m.color.copy(original);
   m.needsUpdate=true;
  };
  try{await api[p](await usaM(false,s=>s.get("fodera5-"+p)))}catch(err){console.warn("Fodera",err)}
 }
 return api;
}
function pannelloFodera(c){
 const details=el("details","","",c);el("summary","Fodere di Freya V5","",details);
 el("p","Puoi colorare ogni fascia o caricare un tessuto. I capi indossati possono coprirla. Le scelte restano in questo browser.","",details);
 for(const p of partiFodera){
  const box=el("fieldset","","",details);el("legend",p,"",box);
  const key="fodera5-"+p;
  const color=el("input","","",box);color.type="color";color.value="#481d2d";color.setAttribute("aria-label","Colore "+p);
  const file=el("input","","",box);file.type="file";file.accept="image/png,image/jpeg,image/webp";file.setAttribute("aria-label","Tessuto "+p);file.style.maxWidth="100%";
  const info=el("p","","",box);info.setAttribute("role","status");
  let value=null;
  function show(){color.value=value?.color||"#481d2d";info.textContent=value?.image?.name|| (value?.color||"Colore originale")}
  const reset=el("button","Ripristina "+p.toLowerCase(),"link",box);reset.type="button";
  box.disabled=true;
  usaM(false,s=>s.get(key)).then(v=>{value=v;show();box.disabled=false}).catch(()=>{info.textContent="Archivio del browser non disponibile."});
  async function change(next){
   const apply=tessutiFreya?.[p];
   if(!apply){info.textContent="Attendi il caricamento di Freya V5 o importa il GLB V5.";return}
   box.disabled=true;
   try{
    await apply(next);
    await usaM(true,s=>next?s.put(next,key):s.delete(key));
    value=next;show();
   }catch(err){await apply(value).catch(()=>{});info.textContent="Impossibile applicare il tessuto. Controlla immagine e spazio libero."}
   finally{file.value="";box.disabled=false}
  }
  file.onchange=()=>{if(file.files[0])change({image:file.files[0],color:"#ffffff"})};
  color.onchange=()=>change({...value,color:color.value});
  reset.onclick=()=>change(null);
 }
}


function cartaMio(padre,rifai){
 const D=stato3(),c=el("section","","card",padre);el("h2","Il tuo personaggio","",c);
 el("p","Formati: GLB (il migliore), VRM o FBX, con lo scheletro. Da Blender: File, Esporta, glTF 2.0, formato GLB; gli scheletri Rigify vanno bene. Da Maya: esporta in FBX con le texture incorporate. I file .blend e .ma non si aprono nel browser. Solo personaggi adulti.","",c);
 const a=el("a","Apri Humanoit","link",c);a.href="https://humanoit.dev/";a.target="_blank";a.rel="noopener noreferrer";a.style.display="inline-block";
 const f=el("input","","",c);f.type="file";f.accept=".glb,.vrm,.fbx,model/gltf-binary";f.setAttribute("aria-label","Carica un personaggio");
 const e=el("p","","",c);e.id="mio-info";e.setAttribute("role","status");
 f.onchange=async()=>{const x=f.files[0];if(!x)return;e.textContent="Carico…";try{await usaM(true,s=>s.put(x,"mio"));D.mio=true;if(await matchV6(x))return setMode(D,true);D.freyaLocale=false;D.atelierFreya=false;D.clip=false;if(D.posa==="ferma")D.posa="eleganza";salva();rifai()}catch(z){e.textContent="Non riesco a salvarlo: forse manca spazio."}f.value=""};
 modelloMio().then(m=>{if(!m||!c.isConnected)return;
  scelte(c,[[false,"Modella del sito"],[true,"Il mio personaggio"]],x=>x===!!D.mio,async x=>{D.mio=x;if(x&&await matchV6(m))return setMode(D,true);D.freyaLocale=false;D.atelierFreya=false;salva();rifai()});
  scelte(c,[[false,"Pose dell'hub"],[true,"Animazione del file"]],x=>x===!!D.clip,x=>{D.clip=x;salva();rifai()});
  if(D.mio)pannelloFodera(c);
  el("button","Elimina il mio personaggio","link",c,async()=>{if(!confirm("Eliminare il personaggio da questo browser?"))return;await usaM(true,s=>s.delete("mio"));D.mio=false;salva();rifai()})});
 el("small","Il file resta in questo browser. Non caricarlo su GitHub: i modelli di Humanoit hanno termini propri. Gli abiti della Libreria e la pelle Skyrim si applicano alla modella del sito. Il GLB mantiene i propri oggetti e materiali.","",c)}

// Modello UV: la pelle stesa su un foglio, da colorare con un programma di grafica
function foglioUV(){
 const g=corpoG&&corpoG.pelle.geometry;if(!g)return alert("Aspetta che il modello sia caricato.");const S=4096,c=document.createElement("canvas");c.width=c.height=S;const x=c.getContext("2d"),im=corpoG.pelle.material.map&&corpoG.pelle.material.map.image,U=g.attributes.uv,I=g.index.array;x.fillStyle="#fff";x.fillRect(0,0,S,S);if(im)x.drawImage(im,0,0,S,S);
 x.strokeStyle="rgba(180,30,90,.45)";x.lineWidth=1;x.beginPath();for(let t=0;t<I.length;t+=3){x.moveTo(U.getX(I[t])*S,U.getY(I[t])*S);x.lineTo(U.getX(I[t+1])*S,U.getY(I[t+1])*S);x.lineTo(U.getX(I[t+2])*S,U.getY(I[t+2])*S);x.closePath()}x.stroke();
 c.toBlob(b=>{const u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download="foglio-pelle-uv.png";a.click();setTimeout(()=>URL.revokeObjectURL(u),5e3)},"image/png")}
async function riduciTx(f){const u=URL.createObjectURL(f),i=new Image();await new Promise((ok,no)=>{i.onload=ok;i.onerror=()=>no(new Error("non è un'immagine leggibile"));i.src=u});const M=fine()?8192:2048,k=Math.min(1,M/Math.max(i.naturalWidth,i.naturalHeight));if(k===1){URL.revokeObjectURL(u);return f}const c=document.createElement("canvas");c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);c.getContext("2d").drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);return new Promise(k=>c.toBlob(k,"image/png"))}
const cursore=(padre,nome,min,max,passo,val,scrivi,su,fine2)=>{const e=el("label","","cursore",padre),t=el("span",nome,"",e),v=el("output",scrivi(val),"",e),i=el("input","","",e);i.type="range";i.min=min;i.max=max;i.step=passo;i.value=val;i.oninput=()=>{v.textContent=scrivi(+i.value);su(+i.value)};i.onchange=()=>{salva();if(fine2)fine2(+i.value)};i.setAttribute("aria-label",nome);return i};
const perc=x=>Math.round(x*100)+"%";
// Una parte da rivestire con un'immagine tua: pelle, capelli, occhi, labbra o un capo
function voceTexture(c,k,nome,nota){
 const D=stato3();D.tx=D.tx||{};const box=el("div","","",c),ridisegna=()=>{box.replaceChildren();fai();if(vivo)vivo.aggiorna()};
 const fai=()=>{
  const z=D.tx[k],b=el("div","","voce-tx",box),t=el("div","","testo-tx",b);el("strong",nome,"",t);const st=el("span",z?(z.nome||"Texture tua")+(z.spenta?", non indossata":""):nota,"",t);st.setAttribute("role","status");
  const l=el("label",z?"Cambia":"Carica","carica-tx",b),f=el("input","","",l);f.type="file";f.accept="image/*";f.setAttribute("aria-label","Texture per "+nome);
  if(k==="pelle")f.multiple=true;
  f.onchange=async()=>{const l=[...f.files];if(!l.length)return;st.textContent="Carico…";
   try{const lu=k==="pelle"?l.find(x=>/lucid|gloss|spec/i.test(x.name)):null,x=l.find(y=>y!==lu);
    // Un pacchetto di pelle ha due immagini: il colore e la mappa della lucentezza
    if(lu){const y=await riduciTx(lu);await usaM(true,s=>s.put(y,"tx:pelle-lucido"));D.tx["pelle-lucido"]={v:Date.now()};if(z){z.v=Date.now();z.luce=z.luce==null?.6:z.luce}}
    if(x){const y=await riduciTx(x);await usaM(true,s=>s.put(y,"tx:"+k));D.tx[k]={cm:20,modo:"mappa",...(z||{}),v:Date.now()};const e=D.tx[k];e.nome=x.name.replace(/\.\w+$/,"").replace(/[_-]+/g," ");
     if(k==="pelle"){e.tinta=/neutr/i.test(x.name);delete e.spenta;if(lu)e.luce=.6;else{delete D.tx["pelle-lucido"];usaM(true,s=>s.delete("tx:pelle-lucido")).catch(()=>{})}}}
    else if(!z)throw new Error("serve anche l'immagine con il colore");
    salva();ridisegna()}catch(e){st.textContent="Non riesco a usare questa immagine: "+(e&&e.message||"formato non riconosciuto")+"."}f.value=""};
  if(!z)return;
  const o=el("div","","opzioni-tx",box);
  if(k==="pelle"){scelte(o,[[true,"Indossa"],[false,"Pelle del sito"]],x=>x===!z.spenta,x=>{if(x)delete z.spenta;else z.spenta=true;salva();ridisegna()});
   if(!z.spenta){scelte(o,[[true,"Segue il tono scelto"],[false,"Colore originale"]],x=>x===!!z.tinta,x=>{z.tinta=x;salva();ridisegna()});
    scelte(o,[["mappa","Mappa completa"],["motivo","Motivo ripetuto"]],x=>x===z.modo,x=>{z.modo=x;z.v=Date.now();salva();ridisegna()});
    if(D.tx["pelle-lucido"])cursore(o,"Lucentezza",0,1,.05,z.luce==null?.6:z.luce,perc,x=>{z.luce=x},()=>vivo&&vivo.aggiorna())}}
  if(k.startsWith("capo:")||k==="pelle"&&z.modo==="motivo"&&!z.spenta)cursore(o,"Grandezza del disegno",2,80,1,z.cm,x=>x+" cm",x=>{z.cm=x;if(vivo)vivo.aggiorna()});
  el("button","Togli la mia texture","link",o,async()=>{delete D.tx[k];usaM(true,s=>s.delete("tx:"+k)).catch(()=>{});if(k==="pelle"){delete D.tx["pelle-lucido"];usaM(true,s=>s.delete("tx:pelle-lucido")).catch(()=>{})}salva();ridisegna()})};
 fai()}

// Texture del corpo di Skyrim: skyrim.js la ridisegna sul foglio della pelle del sito
function vocePelleSkyrim(c,poi){
 const b=el("div","","voce-tx",c),t=el("div","","testo-tx",b);el("strong","Pelle di Skyrim","",t);const nota="Il corpo femminile del gioco, in .dds, PNG o JPG. Le zone intime restano lisce",st=el("span",nota,"",t);st.setAttribute("role","status");
 const l=el("label","Carica","carica-tx",b),f=el("input","","",l);f.type="file";f.accept=".dds,image/*";f.multiple=true;f.setAttribute("aria-label","Pelle di Skyrim");
 f.onchange=async()=>{const q=[...f.files];if(!q.length)return;f.disabled=true;
  try{const x=window.SKYRIM.scegli(q),r=await window.SKYRIM.converti(x.colore,x.lucido,fine()?8192:2048,m=>{st.textContent=m}),D=stato3();D.tx=D.tx||{};
   await usaM(true,s=>{s.put(r.pelle,"tx:pelle");return s.put(r.lucido,"tx:pelle-lucido")});const v=Date.now();D.tx.pelle={cm:20,modo:"mappa",v,tinta:true,luce:.6,nome:"Skyrim, "+x.colore.name.replace(/\.\w+$/,"").replace(/[_-]+/g," ")};D.tx["pelle-lucido"]={v};
   salva();poi();if(vivo)vivo.aggiorna();st.textContent=r.conLucido?"Pelle "+r.versione+" e lucido pronti. Ora li indossa.":"Pelle "+r.versione+" pronta. Per i riflessi scegli insieme anche il file che finisce in _s."}
  catch(e){st.textContent="Non riesco a usarla: "+(e&&e.message||"errore sconosciuto")+"."}f.disabled=false;f.value=""}}

// ---------- Look automatici e sfilata ----------
const unoDi=l=>l[Math.floor(Math.random()*l.length)];
function vesti(pezzi){const v={};pezzi.forEach(x=>{const it={n:x.n,c:x.c,k:x.k||figura(x.n,x.c)},p=posto(it);if(p&&!v[p]){if(p==="intimo"&&(v.slip||v.reggiseno)||v.intimo&&(p==="slip"||p==="reggiseno"))return;v[p]=it}});if(v.abito){delete v.top;delete v.gonna}return v}
function lookCasuale(){
 const l=[],m=c=>(LIB[c]||[]).filter(x=>posto({n:x.n,c,k:x.k})),metti=(c,f)=>{const q=m(c).filter(f||(()=>true));if(q.length){const x=unoDi(q);l.push({n:x.n,c,k:x.k})}};
 if(Math.random()<.65)metti("Abiti");else{metti("Top");metti("Gonne")}
 metti("Scarpe");if(Math.random()<.6)metti("Calze",x=>/Autoregg|Collant|Calze/.test(x.n));
 metti("Accessori",x=>["collana","perle","choker"].includes(x.k[0]));if(Math.random()<.5)metti("Accessori",x=>x.k[0]==="orecchini");metti("Beauty",x=>x.k[0]==="rossetto");
 return vesti(l)}
function prossimoLook(){
 if(!sfilata)return;const l=(dati.looks||[]).map(x=>vesti(x.pezzi)).filter(v=>Object.keys(v).length);
 sfilata.i++;stato3().v=l.length?l[sfilata.i%l.length]:lookCasuale();if(vivo)vivo.aggiorna();if(sfilata.dopo)sfilata.dopo()}
function finisci(){if(!sfilata)return;const s=sfilata,d=stato3();sfilata=null;d.v=s.v;d.posa=s.posa;d.scena=s.scena;salva();if(s.fine)s.fine()}

// ---------- Pagina ----------
let repartoP="Abiti",fonteP="lib",cercaP="",quanti=30,schedaP="vestiti",apertoP=false;
const SEZ=["Abiti","Top","Gonne","Pantaloni","Completi","Giacche","Lingerie","Calze","Costumi","Scarpe","Accessori","Parrucche","Beauty"];
const SEZN={Parrucche:"Capelli",Beauty:"Trucco"};
const SCHEDE=[["vestiti","Vestiti"],["corpo","Corpo"],["posa","Posa"],["texture","Texture"],["scena","Scena"]];
function camerino(){
 pulisci();
 const D=stato3();D.gia=1;salva()
 const box=el("section","","scena");
 el("button","‹ Indietro","su",box,()=>mostra());
 const v=el("div","","viste",box);["Intera","Busto","Viso","Gambe"].forEach(n=>el("button",n,"",v,()=>vivo&&vivo.vista(n)));
 const ar=el("div","","arnesi",box);
 el("button","Foto","",ar,()=>vivo&&vivo.foto(async b=>{
  if(!b)return alert("Foto non riuscita.");const f=new File([b],"camerino.png",{type:"image/png"});
  if(matchMedia("(pointer:coarse)").matches&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==="AbortError")return}}
  const u=URL.createObjectURL(b),l=document.createElement("a");l.href=u;l.download="camerino.png";l.click();setTimeout(()=>URL.revokeObjectURL(u),5e3)}));
 if(box.requestFullscreen)el("button","Schermo intero","",ar,()=>document.fullscreenElement?document.exitFullscreen():box.requestFullscreen().catch(()=>{}));
 const pm=el("div","","posa-mia",box),car=el("p","","carico",box);car.hidden=true;car.setAttribute("role","status");
 RL.stato.dopo=(n,err)=>{if(!car.isConnected)return;car.hidden=!n;car.textContent=n?"Carico texture e luci"+(livello3()==="massima"?" 8K":"")+": "+n+(n===1?" file":" file"):""};
 const mani=()=>D.mani===undefined?fine():D.mani;
 function comandiPosa(){
  pm.replaceChildren();const m=el("button",mani()?"Muovi il corpo: sì":"Muovi il corpo: no",mani()?"on":"",pm,()=>{D.mani=!mani();if(D.mani&&D.posa==="ferma"){D.posa="eleganza";if(vivo)vivo.aggiorna()}salva();comandiPosa()});m.setAttribute("aria-pressed",mani());
  if(D.posa==="mia"){if(vivo&&vivo.puoAnnullare())el("button","Annulla","",pm,()=>{vivo.annulla();salva();comandiPosa()});el("button","Rimetti in posa","",pm,()=>{D.posa=D.prima&&D.prima!=="mia"?D.prima:"eleganza";salva();comandiPosa();if(schedaP==="posa")disegna()})}}

 const pan=el("section","","pannello"),testa3=el("div","","capo-pan",pan),sch=el("div","","schede",testa3),ind=el("div","","indosso",testa3),fo=el("div","","foglio",pan);
 sch.setAttribute("role","tablist");ind.setAttribute("aria-label","Capi indossati");
 const inCima=()=>{if(getComputedStyle(pan).overflowY==="auto")pan.scrollTop=0;else{const y=pan.getBoundingClientRect().top+scrollY-box.offsetHeight;if(scrollY>y)scrollTo(0,y)}};
 const vai=(s,su)=>{schedaP=s;disegna();if(su!==false)inCima()};
 const rifai=()=>{if(vivo)vivo.aggiorna();disegnaIndosso()};
 function disegnaSchede(){sch.replaceChildren();SCHEDE.forEach(([k,n])=>{const b=el("button",n,"",sch,()=>vai(k));b.setAttribute("role","tab");b.setAttribute("aria-selected",k===schedaP)})}
 // Ciò che indossa resta sempre in vista: il nome porta al suo reparto, la croce lo toglie
 function disegnaIndosso(){
  if(D.mio){ind.replaceChildren();el("em","Modello importato · capi inclusi nel file","",ind);
   el("button","Modella del sito","azione",ind,()=>{D.mio=false;D.clip=false;salva();camerino()});return}
  const x0=ind.scrollLeft;ind.replaceChildren();const l=Object.entries(D.v);
  if(!l.length){el("em","Nessun capo selezionato.","",ind);return}
  l.forEach(([p,x])=>{const c=el("div","","capino",ind),a=el("button",NOMI_POSTI[p]||p,"",c,()=>{repartoP=SEZ.includes(x.c)?x.c:"Abiti";fonteP="lib";cercaP="";quanti=30;apertoP=true;vai("vestiti")});a.title=x.n;a.setAttribute("aria-label",(NOMI_POSTI[p]||p)+": "+x.n);
   const t=el("button","✕","via",c,()=>{delete D.v[p];salva();rifai();if(schedaP==="vestiti")disegna()});t.setAttribute("aria-label","Togli "+x.n)});
  el("button","Salva look","azione",ind,()=>{dati.looks=dati.looks||[];dati.looks.unshift({nome:"Look dal Camerino",pezzi:l.map(([,x])=>({n:x.n,c:x.c})),d:Date.now()});salva();petali();alert("Salvato nel Lookbook.")});
  el("button","Togli tutto","azione",ind,()=>{D.v={};salva();rifai();if(schedaP==="vestiti")disegna()});ind.scrollLeft=x0}

 const FOGLI={
 vestiti(){
  if(D.mio){el("p","Il modello importato conserva i suoi oggetti. La Libreria richiede la modella del sito.","",fo);el("button","Cambia file","vuoto",fo,()=>vai("texture"));return}
  const barre=el("div","","chip",fo);
  el("button","Carica il mio modello","",barre,()=>vai("texture"));
  el("button","Solo intimo","",barre,()=>{D.v=Object.fromEntries(Object.entries(D.v).filter(([p])=>["reggiseno","slip","intimo"].includes(p)));repartoP="Lingerie";cercaP="";salva();rifai();disegna(true)});
  el("small","I due pezzi si scelgono separatamente. Una fodera copre le zone scoperte.","",fo);
  const s=el("section","","",fo),ce=el("div","","cerca",s),q=el("input","","",ce);q.type="search";q.placeholder="Cerca un capo";q.value=cercaP;q.setAttribute("aria-label","Cerca un capo");
  const fs=el("select","","",ce);fs.setAttribute("aria-label","Da dove");[["lib","Libreria"],["miei","I miei capi"]].forEach(([k,n])=>{const o=el("option",n,"",fs);o.value=k;o.selected=k===fonteP});fs.onchange=()=>{fonteP=fs.value;quanti=30;disegna()};
  const re=el("div","","reparti",s),usati=new Set(Object.values(D.v).map(x=>x.c));
  SEZ.filter(x=>fonteP==="miei"||LIB[x]).forEach(x=>{const b=el("button",SEZN[x]||x,(x===repartoP?"on ":"")+(usati.has(x)?"pieno":""),re,()=>{repartoP=x;cercaP="";quanti=30;disegna()});if(x===repartoP)b.setAttribute("aria-current","true")});
  // I capi di questo reparto che indossa adesso, con stoffa e colore a portata di mano
  Object.entries(D.v).filter(([,x])=>x.c===repartoP).forEach(([p,x])=>{
   const a=el("div","","addosso",s),r=el("div","","",a);el("strong",x.n,"",r);el("button","Togli","link",r,()=>{delete D.v[p];salva();rifai();disegna()});
   if(["Parrucche","Beauty"].includes(x.c))return;
   const k=chiaveCapo(x),M=D.capiMiei=D.capiMiei||{},de=el("details","","",a);de.open=apertoP;el("summary","Colore, stoffa e texture","",de);de.ontoggle=()=>{apertoP=de.open};
   const cambia=(c,v)=>{M[k]={...(M[k]||{})};if(v===null)delete M[k][c];else M[k][c]=v;if(!Object.keys(M[k]).length)delete M[k];salva();if(vivo)vivo.aggiorna()};
   el("p","Colore","",de);const t=el("div","","toni",de),scelto=()=>(M[k]||{}).colore||null,segna=()=>[...t.children].forEach(b=>b.classList.toggle("on",(b.dataset.c||null)===scelto()));
   const o=el("button","","",t,()=>{cambia("colore",null);segna()});o.style.background="linear-gradient(135deg,transparent 46%,var(--acc) 47% 53%,transparent 54%),"+(COL[x.k[1]]||"#d98bb0");o.setAttribute("aria-label","Colore originale");o.title="Originale";
   [...new Set(Object.values(COL))].forEach(c=>{const b=el("button","","",t,()=>{cambia("colore",c);segna()});b.dataset.c=c;b.style.background=c;b.setAttribute("aria-label","Colore "+c)});
   const lb=el("label","","libero",t),ci=el("input","","",lb);lb.title="Un altro colore";ci.type="color";ci.value=scelto()||"#b8286a";ci.setAttribute("aria-label","Scegli un colore qualsiasi");ci.onchange=()=>{lb.dataset.c=ci.value;cambia("colore",ci.value);segna()};if(scelto()&&!Object.values(COL).includes(scelto()))lb.dataset.c=scelto();segna();
   if(x.c!=="Calze"){el("p","Stoffa","",de);const se=el("select","","",de);se.setAttribute("aria-label","Stoffa di "+x.n);Object.entries(RL.NOMI).forEach(([c,n])=>{const z=el("option",n,"",se);z.value=c;z.selected=c===((M[k]||{}).stoffa||"auto")});se.onchange=()=>cambia("stoffa",se.value==="auto"?null:se.value)}
   voceTexture(de,k,"La tua texture","Una foto del tessuto vista da sopra")});
  const zona=el("div","","",s);
  const riempi=()=>{
   zona.replaceChildren();
   const c=cercaP.trim().toLowerCase(),da=x=>(fonteP==="miei"?dati.capi.filter(y=>y.c===x).map(y=>({n:y.n,c:y.c})):(LIB[x]||[]).map(y=>({n:y.n,c:x,k:y.k})));
   // La ricerca guarda in tutti i reparti, partendo da quello aperto
   const tutti=(c?[repartoP,...SEZ.filter(x=>x!==repartoP)].flatMap(da).filter(x=>x.n.toLowerCase().includes(c)):da(repartoP)).filter(x=>posto({n:x.n,c:x.c,k:x.k||figura(x.n,x.c)}));
   if(!tutti.length)return el("p",c?"Nessun capo con questo nome.":"Nessun capo da provare qui.","",zona);
   const l=tutti.slice(0,quanti);vetrina(zona,l);
   const segna=()=>[...zona.querySelectorAll(".capo")].forEach((a,i)=>{const p=posto({...l[i],k:l[i].k||figura(l[i].n,l[i].c)}),su=D.v[p]&&D.v[p].n===l[i].n;a.classList.toggle("indossato",!!su);const b=a.querySelector(".foto");b.setAttribute("aria-label",(su?"Togli ":"Prova ")+l[i].n);b.setAttribute("aria-pressed",!!su)});
   [...zona.querySelectorAll(".capo")].forEach((a,i)=>{const f=()=>{const y=pan.scrollTop,w=scrollY;indossa(l[i]);rifai();if(cercaP){segna()}else{disegna();pan.scrollTop=y;scrollTo(0,w)}};a.querySelector(".foto").onclick=f;a.querySelector(".nome").onclick=f});segna();
   if(tutti.length>quanti)el("button","Mostra altri","vuoto",zona,()=>{quanti+=30;riempi()})};
  q.oninput=()=>{cercaP=q.value;quanti=30;riempi()};riempi()},

 corpo(){
  const k=el("section","","",fo);el("h2","Le misure","",k);const t=el("div","","",k);t.id="misure-cm";t.setAttribute("role","status");scriviMisure(t);
  const BASE={seno:1,vita:1,fianchi:1,sedere:1,spalle:1},ri=el("div","","",k);
  const cursori=()=>{ri.replaceChildren();[["Seno","seno",0,2],["Vita","vita",.82,1.15],["Fianchi","fianchi",.88,1.22],["Sedere","sedere",.4,2],["Spalle","spalle",.92,1.08]].forEach(([n,x,a,b])=>{D[x]=Math.max(a,Math.min(b,D[x]));cursore(ri,n,a,b,.01,D[x],perc,z=>{D[x]=z;if(vivo)vivo.aggiorna()})})};cursori();
  scelte(k,[[false,"Senza metro"],[true,"Mostra il metro sul corpo"]],x=>x===metroSu(),x=>{D.metro=x;salva();disegna(true);if(vivo)vivo.aggiorna()});
  el("button","Riporta le misure all'inizio","link",k,()=>{Object.assign(D,BASE);salva();cursori();if(vivo)vivo.aggiorna()});
  const c=el("section","","",fo);el("h2","Corpo","",c);scelte(c,[["donna","Donna"],["trans","Trans"]],x=>x===D.corpo,x=>{D.corpo=x;salva();disegna(true);if(vivo)vivo.aggiorna()});
  if(D.corpo==="trans")cursore(c,"Rilievo sotto l'intimo",.15,1,.05,D.rilievo,perc,x=>{D.rilievo=x;if(vivo)vivo.aggiorna()});
  const toni=(pd,n,x,l)=>{el("p",n,"",pd);const r=el("div","","toni",pd);l.forEach((q,i)=>{const b=el("button","",D[x]===q?"on":"",r,()=>{D[x]=q;salva();[...r.children].forEach(z=>z.className="");b.className="on";if(vivo)vivo.aggiorna()});b.style.background=q;b.setAttribute("aria-label",n+" "+(i+1))})};
  toni(c,"Tono della pelle","pelle",PELLI);toni(c,"Capelli, senza parrucca","chioma",CAPELLI);
  const f=el("section","","",fo);el("h2","Viso","",f);el("p","Trucco","",f);scelte(f,[[.12,"Acqua e sapone"],[.6,"Leggero"],[1,"Da sera"]],x=>x===D.trucco,x=>{D.trucco=x;salva();disegna(true);if(vivo)vivo.aggiorna()});
  toni(f,"Occhi","iride",IRIDI);const seg=x=>(x>0?"+":"")+Math.round(x*100);[...VISO,["Sorriso","vsorriso"]].forEach(([n,x])=>cursore(f,n,-1,1,.05,D[x],seg,z=>{D[x]=z;if(vivo)vivo.aggiorna()}))},

 posa(){
  const s=el("section","","",fo);el("h2","Posa","",s);
  const metti=x=>{if(sfilata)finisci();const c=(x==="ferma")!==(D.posa==="ferma");if(D.posa!=="mia")D.prima=D.posa;D.posa=x;salva();if(c&&vivo)vivo.aggiorna();comandiPosa();disegna(true)};
  scelte(s,[...M3.POSE,...(window.TOCCO.buona(D.mia)?[["mia","La mia posa"]]:[])],x=>x===D.posa,metti);
  el("p",mani()?"Trascina una parte del corpo: mano, braccio, piede, gamba, testa, busto o bacino. Mentre la tieni, la rotella la porta avanti o indietro. Gonne e abiti morbidi si tirano allo stesso modo.":"Accendi «Muovi il corpo» sulla scena per trascinare braccia, gambe, testa e busto.","",s);
  const p=D.pose=D.pose||[];
  if(D.posa==="mia")el("button","Salva questa posa","vuoto",s,()=>{const n=prompt("Che nome diamo a questa posa?","Posa "+(p.length+1));if(!n)return;p.push({n:n.trim()||"Posa",p:window.TOCCO.copiaPosa(D.mia)});salva();disegna(true)});
  if(p.length){el("p","Le tue pose","",s);const c=el("div","","indosso",s);c.style.flexWrap="wrap";p.forEach((x,i)=>{const b=el("div","","capino",c);el("button",x.n,"",b,()=>{D.mia=JSON.parse(JSON.stringify(x.p));metti("mia")});const t=el("button","✕","via",b,()=>{if(confirm("Eliminare «"+x.n+"»?")){p.splice(i,1);salva();disegna(true)}});t.setAttribute("aria-label","Elimina "+x.n)})}
  const g=el("section","","",fo);el("h2","Movimento","",g);cursore(g,"Vento su capelli e gonne",0,1,.05,D.vento||0,x=>x?perc(x):"fermo",x=>{D.vento=x});
  if(D.posa!=="ferma"&&D.posa!=="mia")scelte(g,[[true,"Ti guarda"],[false,"Sguardo libero"]],x=>x===D.guarda,x=>{D.guarda=x;salva();disegna(true)})},

 texture(){
  const c=el("section","","",fo);el("h2","Pelle, capelli e viso","",c);
  const vp=el("div","","",c),rp=()=>{vp.replaceChildren();voceTexture(vp,"pelle","Pelle","Una mappa, o un pacchetto con colore e lucido insieme")};rp();vocePelleSkyrim(c,rp);voceTexture(c,"capelli","Capelli","In alto le radici, in basso le punte");voceTexture(c,"occhi","Occhi","Un'iride quadrata, vista di fronte");voceTexture(c,"labbra","Labbra","Copre le labbra");
  el("button","Scarica il foglio della pelle da colorare","link",c,foglioUV);el("small","Le immagini restano in questo browser e non entrano nel backup.","",c);
  const l=Object.values(D.v).filter(x=>!["Parrucche","Beauty"].includes(x.c));
  if(l.length){const s=el("section","","",fo);el("h2","Capi che indossa","",s);l.forEach(x=>voceTexture(s,chiaveCapo(x),x.n,"Stoffa del sito"))}
  const m=el("section","","",fo),rm=()=>{m.replaceChildren();cartaMio(m,rm);rifai()};cartaMio(m,rm)},

 scena(){
  const s=el("section","","",fo);el("h2","Ambiente","",s);scelte(s,M3.SCENE,x=>x===D.scena,x=>{D.scena=x;if(sfilata)sfilata.scena=x;salva();if(vivo)vivo.palco();disegna(true)});
  const q=el("section","","",fo);el("h2","Qualità","",q);scelte(q,[["auto","Automatica"],["leggera","Leggera"],["alta","Alta"],["massima","Massima 8K"]],x=>x===D.qualita,x=>{D.qualita=x;salva();camerino()});
  el("p","Massima 8K scarica circa 110 MB per ogni stoffa la prima volta, poi resta nella memoria del browser. Serve una buona scheda grafica.","",q);
  const p=el("section","","",fo);el("h2","Look e sfilata","",p);const d=el("div","","due",p);
  el("button","Sorprendimi","vuoto",d,()=>{if(sfilata)finisci();D.v=lookCasuale();salva();rifai()});
  el("button",sfilata?"Ferma la sfilata":"Avvia la sfilata","btn",d,()=>{
   if(sfilata)return finisci();
   sfilata={i:-1,v:D.v,posa:D.posa,scena:D.scena,dopo:disegnaIndosso,fine(){if(box.isConnected){if(vivo){vivo.palco();vivo.aggiorna()}disegna(true);disegnaIndosso();comandiPosa()}}};
   D.posa="passerella";D.scena="passerella";if(vivo){vivo.palco();vivo.aggiorna()}disegna(true);disegnaIndosso();comandiPosa()});
  if(sfilata)el("small",(dati.looks||[]).length?"Sfilano i look del tuo Lookbook. Cambiano in fondo alla passerella.":"Il Lookbook è vuoto: sfilano look a sorpresa. Salvane qualcuno per vederli qui.","",p);
  el("p","Modello: MakeHuman e CharacterCreator. Stoffe e luci: Poly Haven. Licenza CC0.","fonte",fo)}};
 function disegna(resta){const y=pan.scrollTop,w=scrollY;disegnaSchede();disegnaIndosso();fo.replaceChildren();FOGLI[schedaP]();if(resta){pan.scrollTop=y;scrollTo(0,w)}}
 disegna();comandiPosa();
 apriScena(box,()=>disegna(true)).then(()=>{if(vivo)vivo.suPosa=()=>{comandiPosa();if(schedaP==="posa")disegna(true)}})}

// Gli aggiornamenti in sottofondo (foto dei negozi) non devono chiudere il Camerino aperto
const mostra0=mostra;mostra=function(r){if(r===true&&app.querySelector(".scena"))return;return mostra0(r)};
standard=camerinoApri;function camerinoApri(){camerino()}
const armadio0=pagine.armadio;
pagine.armadio=function(){armadio0();const b=el("button","Camerino 3D","btn",app,camerino);app.insertBefore(b,app.children[1])};
const scheda0=scheda;
scheda=function(n,c){
 scheda0(n,c);
 const y=(LIB[c]||[]).find(x=>x.n===n),it={n,c,k:y?y.k:figura(n,c)};
 if(!posto(it))return;
 const b=el("button","Prova sul modello 3D","btn",app,()=>{
  const v=stato3().v,p=posto(it);if(!v[p]||v[p].n!==n)indossa(it);
  if(SEZ.includes(c))repartoP=c;camerino()});
 app.insertBefore(b,app.querySelector(".card")||null)};
 // Metro da sarta: circonferenze in centimetri
function contorno(p){
 // Il nastro teso segue il contorno più esterno
 p.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const giro=l=>{const o=[];l.forEach(c=>{while(o.length>1){const a=o[o.length-2],b=o[o.length-1];if((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])>0)break;o.pop()}o.push(c)});o.pop();return o};
 return[...giro(p),...giro(p.slice().reverse())]}
let ultimeMisure=null;function scriviMisure(t){if(!ultimeMisure)return;t.replaceChildren();Object.entries(ultimeMisure).filter(x=>x[1]).forEach(([k,x])=>{const b=el("div","","",t);el("strong",String(Math.round(x.l*100)),"",b);el("span",k,"",b)})}
const metroSu=()=>{const d=stato3();return!!d.metro};
function misura(gruppo,q){
 const {W,G,pelle}=corpoG,n=pelle.geometry.attributes.position.count;
 const corpo=gruppo.children.find(m=>m.geometry.attributes.position.count===n&&!m.geometry.attributes.taglio);if(!corpo)return;
 const a=corpo.geometry.attributes.position.array,yA=G.anca[1],yB=q.busto-gruppo.position.y,yV=yA+(G.collo[1]-yA)*.42;
 const livello=y=>{
  const p=[];for(let i=0;i<n;i++)if(Math.abs(a[i*3+1]-y)<.009&&W.bs[i]+W.bd[i]<.3)p.push([a[i*3],a[i*3+2]]);
  if(p.length<8)return null;
  const c=contorno(p);let l=0;c.forEach((x,i)=>{const z=c[(i+1)%c.length];l+=Math.hypot(x[0]-z[0],x[1]-z[1])});
  return{y,c,l}};
 const scegli=(da,fino,meglio)=>{let m=null;for(let y=da;y<=fino;y+=.008){const x=livello(y);if(x&&(!m||meglio(x.l,m.l)))m=x}return m};
 const r={Seno:livello(yB),Sottoseno:livello(yB-.08),Vita:scegli(yV-.06,yV+.07,(x,y)=>x<y),Fianchi:scegli(yA-.09,yA+.04,(x,y)=>x>y)};
 const t=document.getElementById("misure-cm");
 ultimeMisure=r;if(t)scriviMisure(t);
 if(!metroSu())return;
 Object.values(r).filter(Boolean).forEach(({y,c})=>{
  const cx=c.reduce((s,p)=>s+p[0],0)/c.length,cz=c.reduce((s,p)=>s+p[1],0)/c.length;
  const punti=c.map(([x,z])=>{const d=Math.hypot(x-cx,z-cz)||1;return new T.Vector3(x+(x-cx)/d*.004,y,z+(z-cz)/d*.004)});
  const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(punti,true),120,.0022,6,true),new T.MeshStandardMaterial({color:"#ff2f86",roughness:.4}));
  m.frustumCulled=false;gruppo.add(m)})}
const costruisci0=costruisci;
costruisci=function(gruppo,te,capelli){const q=costruisci0(gruppo,te,capelli);try{misura(gruppo,q)}catch(e){}return q};
 // Ignora le regolazioni danneggiate, così il corpo non si deforma mai
const cuoci0=cuoci;
cuoci=function(m,w){
 const mp=m.geometry.morphAttributes.position||[],d=m.morphTargetDictionary||{},buoni={};
 Object.entries(w).forEach(([k,v])=>{
  const a=mp[d[k]];if(!a)return;
  if(a.sano===undefined){
   let x=0;for(let i=0;i<a.count;i++)x=Math.max(x,Math.abs(a.getX(i)),Math.abs(a.getY(i)),Math.abs(a.getZ(i)));
   a.sano=x<.45}
  if(a.sano)buoni[k]=v});
 return cuoci0(m,buoni)};
})();

;(()=>{
const st=document.createElement("style");
st.textContent=`
.scena{position:sticky;top:0;z-index:4;margin:0 -20px 18px;height:62vh;min-height:380px;background:radial-gradient(circle at 50% 35%,#fdeef4,#dfa9c0 62%,#84335a);overflow:hidden;touch-action:none}
.scena canvas{display:block;width:100%;height:100%}
.scena .su{position:absolute;left:12px;top:calc(12px + env(safe-area-inset-top));border:0;border-radius:99px;background:#3b1626b3;color:#fff;padding:9px 16px}
.scena .viste{position:absolute;right:12px;bottom:12px;display:flex;flex-direction:column;gap:8px}
.scena .viste button{border:0;border-radius:99px;background:#3b1626b3;color:#fff;padding:8px 14px;font-size:13px}
.scena .arnesi{position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top));display:flex;gap:8px}
.scena .arnesi button{border:0;border-radius:99px;background:#3b1626b3;color:#fff;padding:9px 14px;font-size:13px}
.scena canvas{cursor:grab;outline-offset:-4px}.scena canvas:active{cursor:grabbing}
.scena:fullscreen{height:100vh;margin:0}
.voce-tx{display:flex;align-items:center;gap:14px;padding:12px 0;border-top:1px solid color-mix(in srgb,var(--acc) 16%,transparent)}.testo-tx{flex:1;min-width:0}.testo-tx strong{display:block;font-weight:600;line-height:1.3}.testo-tx span{font-size:13px;opacity:.75}.carica-tx{position:relative;border:1px solid var(--acc);color:var(--acc);border-radius:3px;padding:10px 16px;font-size:14px;cursor:pointer;flex:none}.carica-tx input{position:absolute;inset:0;opacity:0;margin:0;padding:0;cursor:pointer}.carica-tx:focus-within{outline:2px solid var(--acc);outline-offset:2px}.opzioni-tx{padding:0 0 12px}
.scena p{position:absolute;left:20px;right:20px;top:45%;text-align:center;color:#3b1626}
.provino .vetrina{display:grid;grid-template-columns:repeat(3,1fr);gap:14px 8px;margin:12px 0}
.provino .capo .link{display:none}.provino .capo .nome{font-size:13px;line-height:1.25;margin:6px 0 0}
.provino .foto{padding:6px}.provino .foto.mia{padding:0}
.toni{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px}
.toni button{width:38px;height:38px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px var(--filo)}
.toni .on{box-shadow:0 0 0 3px var(--acc)}
.scena .arnesi{left:auto}.scena .posa-mia{position:absolute;left:12px;bottom:12px;display:flex;gap:8px;flex-wrap:wrap;max-width:calc(100% - 120px)}
.scena .posa-mia button{border:0;border-radius:99px;background:#3b1626b3;color:#fff;padding:8px 14px;font-size:13px}.scena .posa-mia .on{background:#fff;color:#3b1626}
.scena .carico{position:absolute;left:50%;top:auto;right:auto;bottom:16px;transform:translateX(-50%);margin:0;padding:7px 14px;border-radius:99px;background:#3b1626cc;color:#fff;font-size:13px;white-space:nowrap}
.pannello{--pa:18px}
.pannello .capo-pan{position:sticky;top:var(--hs,56vh);z-index:3;background:var(--a);margin:0 -18px;padding:0 18px;border-bottom:1px solid color-mix(in srgb,var(--acc) 20%,transparent)}
.schede{display:grid;grid-template-columns:repeat(5,1fr)}
.schede button{border:0;background:none;padding:14px 2px 12px;font-size:15px;border-bottom:3px solid transparent;color:var(--ink)}
.schede [aria-selected=true]{border-color:var(--acc);color:var(--acc);font-weight:650}
.indosso{display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:9px 0 10px;min-height:52px}
@media(max-width:699px){.capo-pan .indosso{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}}
.indosso .capino{display:flex;flex:none;align-items:stretch;border:1px solid color-mix(in srgb,var(--acc) 38%,transparent);border-radius:4px;background:var(--campo);font-size:13px;overflow:hidden}
.indosso .capino button{border:0;background:none;padding:7px 4px 7px 10px;max-width:142px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.indosso .capino .via{padding:7px 11px 7px 7px;color:var(--acc);font-size:15px;line-height:1}.indosso .capino .via:hover{background:var(--acc);color:#fff}
.indosso .azione{flex:none;border:0;background:none;color:var(--acc);font-size:13px;padding:8px 6px;white-space:nowrap}.foglio small{display:block;margin:4px 0 0}.indosso em{font-style:normal;font-size:14px;opacity:.75}
.foglio{padding:18px 0 40px}.foglio h2{margin:0 0 12px;font-size:22px}.foglio section{margin:0 0 30px}.foglio section>p{font-size:15px}
.foglio .chip{gap:7px;margin-bottom:14px}.foglio .chip button{padding:8px 13px;font-size:14px;border-radius:4px;border-color:color-mix(in srgb,var(--acc) 34%,transparent)}
.cerca{display:flex;gap:8px;margin-bottom:12px}.cerca input,.cerca select{margin:0;padding:10px 12px;font-size:15px;border-radius:4px}.cerca select{flex:none;width:auto}
.reparti{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px}.reparti button{border:1px solid transparent;border-radius:4px;background:color-mix(in srgb,var(--acc) 7%,transparent);padding:7px 11px;font-size:14px}
.reparti .on{background:var(--h2);color:#fff}.reparti .pieno:after{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;background:currentColor;margin-left:7px;vertical-align:middle;opacity:.8}
.addosso{border:1px solid color-mix(in srgb,var(--acc) 34%,transparent);border-radius:6px;background:var(--campo);margin-bottom:18px}
.addosso>div{display:flex;align-items:center;gap:10px;padding:10px 14px}.addosso strong{flex:1;font-weight:600;font-size:15px;line-height:1.3}
.addosso .link{padding:6px 0}.addosso details{border-top:1px solid color-mix(in srgb,var(--acc) 16%,transparent);padding:0 14px}.addosso summary{padding:11px 0;cursor:pointer;color:var(--acc);font-size:15px}
.addosso details p{font-size:14px;margin:4px 0 8px}.addosso .toni{gap:8px;margin-bottom:12px}.addosso .toni button,.addosso .toni label{width:30px;height:30px}
.toni .libero{position:relative;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px var(--filo);background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red);cursor:pointer;overflow:hidden}.toni .libero input{position:absolute;inset:0;opacity:0;padding:0;margin:0;cursor:pointer}
.foglio select{padding:10px 12px;border-radius:4px;font-size:15px}
.pannello .vetrina{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px 8px;margin:0 0 14px}
.pannello .capo .link{display:none}.pannello .capo .nome{font-size:13px;line-height:1.25;margin:6px 0 0}.pannello .foto{padding:6px}.pannello .foto.mia{padding:0}
.pannello .capo.indossato .foto{outline:3px solid var(--acc);outline-offset:-3px}.pannello .capo.indossato .nome{color:var(--acc);font-weight:600}.pannello .capo.indossato .nome:after{content:" ✕ togli";font-weight:400;white-space:nowrap}
.cursore{display:grid;grid-template-columns:1fr auto;gap:2px 10px;align-items:baseline;margin:0 0 14px;font-size:15px}.cursore output{font-size:14px;opacity:.8;font-variant-numeric:tabular-nums}
.cursore input[type=range]{grid-column:1/-1;width:100%;height:28px;margin:0;padding:0;border:0;background:none;accent-color:var(--acc);cursor:pointer}
#misure-cm{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:0 0 18px}#misure-cm div{padding:10px 4px 8px;text-align:center;background:color-mix(in srgb,var(--acc) 7%,transparent);border-radius:4px}#misure-cm strong{display:block;font:400 26px/1 Didot,Georgia,serif;font-variant-numeric:lining-nums}#misure-cm span{font-size:12.5px;opacity:.8}
@media(max-width:999px){.scena{height:var(--hs,56vh);min-height:0;margin-bottom:0}}
@media(max-width:400px){.schede button{font-size:14px}}
@media(min-width:1000px){
main:has(>.scena)>.pannello.pannello{grid-column:2;grid-row:1;margin:0;height:100vh;overflow-y:auto;position:sticky;top:0;padding:0 24px;scrollbar-gutter:stable}
.pannello .capo-pan{top:0;margin:0 -24px;padding:6px 24px 0}.pannello .foglio{padding-bottom:60px}
.scena .posa-mia{left:20px;bottom:20px}}
@media(min-width:1500px){.pannello .vetrina{grid-template-columns:repeat(4,minmax(0,1fr))}}
`;
document.head.append(st);

const FONTE="https://raw.githubusercontent.com/kblood/CharacterCreator/master/output/";
const PELLI=["#f3d3c0","#e6b698","#cf9a74","#a06a48","#68422f"],CAPELLI=["#241814","#5d3826","#b97a42","#ead09a","#a52f1c","#f09cc2","#b195da"];
const IRIDI=["#7a5230","#4f7f9e","#5e7f4c","#8f8f98","#3a2416","#8a5fb0"];
const MT=window.MATERIA;
let T=null,Carica=null,corpoG=null;
const capelliG={};
function stato3(){
 const d=dati.modello=dati.modello||{},b={seno:1,vita:1,fianchi:1,sedere:1,spalle:1,pelle:PELLI[0],chioma:CAPELLI[1],posa:"eleganza",...Object.fromEntries(VISO.map(x=>[x[1],x[4]])),vsorriso:.55,scena:"atelier",guarda:true,qualita:"auto",corpo:"donna",rilievo:.8,trucco:1,iride:IRIDI[0],v:{}};
 Object.keys(b).forEach(k=>{if(!(k in d))d[k]=b[k]});
 if(!PELLI.includes(d.pelle))d.pelle=PELLI[0];
 return d}
async function motore(){
 if(window.FreyaLocale){T=window.FreyaLocale.T;Carica=new window.FreyaLocale.GLTFLoader();return}
 if(T)return;
 const v="three@0.180.0",vie=[["https://cdn.jsdelivr.net/npm/"+v+"/+esm","https://cdn.jsdelivr.net/npm/"+v+"/examples/jsm/loaders/GLTFLoader.js/+esm"],["https://esm.sh/"+v,"https://esm.sh/"+v+"/examples/jsm/loaders/GLTFLoader.js"]];
 let err;
 for(const [a,b] of vie)try{const t=await import(a),l=await import(b);Carica=new l.GLTFLoader();T=t;return}catch(e){err=e}
 throw err}
let FBX=null;
async function caricaFBX(){if(FBX)return FBX;const v="three@0.180.0";let err;for(const u of["https://cdn.jsdelivr.net/npm/"+v+"/examples/jsm/loaders/FBXLoader.js/+esm","https://esm.sh/"+v+"/examples/jsm/loaders/FBXLoader.js"])try{return FBX=new(await import(u)).FBXLoader()}catch(e){err=e}throw err}
const cam=(d,s)=>Math.exp(-d*d/(s*s)),liscia=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};

// ---------- Corpo: lettura del modello e misure ----------
function parti(scena){const l=[];scena.updateMatrixWorld(true);scena.traverse(o=>{if(o.isMesh)l.push(o)});return l}
const eMat=(m,re)=>re.test((Array.isArray(m.material)?m.material[0]:m.material).name||"")||re.test(m.name||"");
async function caricaCorpo(){
 if(corpoG)return corpoG;
 const g=await Carica.loadAsync(FONTE+"base_body.glb"),l=parti(g.scene);
 const pelle=l.find(m=>eMat(m,/skin/i))||l.slice().sort((a,b)=>b.geometry.attributes.position.count-a.geometry.attributes.position.count)[0];
 const ossa={},v=new T.Vector3();
 if(pelle.skeleton)pelle.skeleton.bones.forEach(b=>{b.getWorldPosition(v);ossa[b.name.toLowerCase()]={b,p:v.toArray()}});
 const osso=re=>Object.entries(ossa).find(([n])=>re.test(n));
 // Peso di un ramo dello scheletro su ogni punto della pelle
 const n=pelle.geometry.attributes.position.count,si=pelle.geometry.attributes.skinIndex,sw=pelle.geometry.attributes.skinWeight;
 const ramo=re=>{
  const w=new Float32Array(n),o=osso(re);if(!o||!si)return w;
  const s=new Set();o[1].b.traverse(x=>{const i=pelle.skeleton.bones.indexOf(x);if(i>=0)s.add(i)});
  for(let i=0;i<n;i++){let t=0;["getX","getY","getZ","getW"].forEach(k=>{if(s.has(si[k](i)))t+=sw[k](i)});w[i]=t}
  return w};
 const L="[._-]?(l|left)$|(l|left)[._-]?";
 const nomi={bs:/^(upperarm|upper_arm|leftarm)[._-]?(l|left)?$/,bd:/^(upperarm|upper_arm|rightarm)[._-]?(r|right)?$/};
 const cerca3=(base,lato)=>new RegExp("^"+base+"[._-]?"+lato+"$");
 const W={};
 [["s","l"],["d","r"]].forEach(([k,x])=>{W["b"+k]=ramo(cerca3("upperarm",x));W["m"+k]=ramo(cerca3("hand",x));W["p"+k]=ramo(cerca3("foot",x));W["t"+k]=ramo(cerca3("ball",x))});
 W.testa=ramo(/^head$/);W.collo=ramo(/^neck/);
 const J=re=>{const o=osso(re);return o?o[1].p:null};
 const G={spalla:J(/^upperarm[._-]?l$/),polso:J(/^hand[._-]?l$/),anca:J(/^thigh[._-]?l$/),ginocchio:J(/^calf[._-]?l$/),caviglia:J(/^foot[._-]?l$/),punta:J(/^ball[._-]?l$/),collo:J(/^neck/),testa:J(/^head$/)};
 if(!G.spalla||!G.anca||!G.caviglia||!G.collo)throw new Error("scheletro non riconosciuto");
 const lato=G.spalla[0]>0?1:-1;
 // Punti doppi sulle cuciture: stessa posizione, stessa normale
 const p=pelle.geometry.attributes.position,mappa=new Map(),gemello=new Int32Array(n);
 for(let i=0;i<n;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(x=>Math.round(x*2e4)).join();if(!mappa.has(k))mappa.set(k,mappa.size);gemello[i]=mappa.get(k)}
 return corpoG={l,pelle,W,G,lato,gemello,gruppi:mappa.size}}
const VISO=[["Labbra","vlabbra","face_lips_decr","face_lips_incr",.45],["Occhi","vocchi","face_eye_size_decr","face_eye_size_incr",.4],["Taglio degli occhi","vtaglio","face_eye_tilt_decr","face_eye_tilt_incr",.2],["Zigomi","vzigomi","face_cheekbones_decr","face_cheekbones_incr",.3],["Mascella","vmasc","face_jaw_width_decr","face_jaw_width_incr",-.5],["Mento","vmento","face_chin_decr","face_chin_incr",-.25],["Naso","vnaso","face_nose_width_decr","face_nose_width_incr",-.5]];
function pesi(m,P){
 // Nomi letti dal modello: sesso, taglia del seno e correzioni combinate
 const d=m.morphTargetDictionary||{},n=Object.keys(d),puri=n.filter(x=>!/^corr/i.test(x)),w={};
 const fem=puri.find(x=>/female/i.test(x))||puri.find(x=>/(gender|sex).*(min|neg|low|_f$)/i.test(x));
 if(fem)w[fem]=1;
 const su=puri.find(x=>/cup.*(max|pos)/i.test(x)),giu=puri.find(x=>/cup.*(min|neg)/i.test(x)),sodo=puri.find(x=>/firm.*(max|pos)/i.test(x));
 const s=P.seno-1;if(s>0&&su)w[su]=s;if(s<0&&giu)w[giu]=-s;if(sodo)w[sodo]=.6;if(d.proportions_ideal!==undefined)w.proportions_ideal=.8;["weight_min",.35,"muscle_min",.45].forEach((k,i,a)=>{if(i%2===0&&d[k]!==undefined)w[k]=a[i+1]});const pun=n.find(x=>/breast_point_decr/i.test(x));if(pun)w[pun]=.75;
 VISO.forEach(([,k,a,b])=>{const v=P[k]||0;if(v>0&&d[b]!==undefined)w[b]=v;if(v<0&&d[a]!==undefined)w[a]=-v});
 n.forEach(x=>{const c=/^corr_(.+)__(.+)$/i.exec(x);if(c&&w[c[1]]&&w[c[2]])w[x]=Math.min(1.3,w[c[1]]*w[c[2]])});
 return w}
function cuoci(m,w){
 const g=m.geometry,p=g.attributes.position,n=p.count,o=new Float32Array(n*3);
 for(let i=0;i<n;i++){o[i*3]=p.getX(i);o[i*3+1]=p.getY(i);o[i*3+2]=p.getZ(i)}
 const mp=g.morphAttributes.position||[],rel=g.morphTargetsRelative;
 Object.entries(w).forEach(([k,v])=>{
  const a=mp[(m.morphTargetDictionary||{})[k]];if(!a||!v)return;
  for(let i=0;i<n;i++){
   o[i*3]+=v*(a.getX(i)-(rel?0:p.getX(i)));o[i*3+1]+=v*(a.getY(i)-(rel?0:p.getY(i)));o[i*3+2]+=v*(a.getZ(i)-(rel?0:p.getZ(i)))}});
 return o}

// ---------- Tessuto preso dalla foto del capo ----------
const tessuti=new Map();
function fotoDi(it){
 const x=(LIB[it.c]||[]).find(y=>y.n===it.n),m=dati.capi.find(y=>y.n===it.n&&y.c===it.c);
 const f=x&&x.u?x:m&&m.f&&m.f.u?m.f:null;return f}
function leggiTessuto(it){
 const k=it.c+"|"+it.n;if(tessuti.has(k))return tessuti.get(k);
 const p=(async()=>{
  const f=fotoDi(it);if(!f)return null;
  let b=null;
  for(const u of [f.u.replace("width=700","width=500"),new URL("foto-cat/"+encodeURIComponent(f.id),location.href).href])try{const r=await fetch(u);if(r.ok){b=await r.blob();if(b.size)break}}catch(e){}
  if(!b||!b.size)return null;
  const url=URL.createObjectURL(b),i=new Image();
  await new Promise((ok,no)=>{i.onload=ok;i.onerror=no;i.src=url});
  const w=240,h=Math.round(240*i.naturalHeight/i.naturalWidth),c=document.createElement("canvas");c.width=w;c.height=h;
  const g=c.getContext("2d");g.drawImage(i,0,0,w,h);
  const d=g.getImageData(0,0,w,h).data;
  // Sfondo: colori lungo i bordi alti e laterali
  const bordi=[];for(let y=2;y<h*.8;y+=9)[2,w-3].forEach(x=>{const q=(y*w+x)*4;bordi.push([d[q],d[q+1],d[q+2]])});
  const chiaro="skp".includes(it.k[1]);
  const tipo=new Uint8Array(w*h);// 0 stoffa, 1 sfondo, 2 pelle
  for(let q=0;q<w*h;q++){
   const r=d[q*4],v=d[q*4+1],a=d[q*4+2];
   if(bordi.some(z=>Math.abs(z[0]-r)+Math.abs(z[1]-v)+Math.abs(z[2]-a)<30)){tipo[q]=1;continue}
   const M=Math.max(r,v,a),m=Math.min(r,v,a),s=M?(M-m)/M:0;
   if(r>90&&r>v&&v>a&&r-v>12&&r-v<85&&s>.13&&s<.62)tipo[q]=2}
  const zona={Scarpe:[.45,.98],Calze:[.3,.95],Gonne:[.35,.8],Parrucche:[.05,.5],Top:[.2,.65],Lingerie:[.2,.75]}[it.c]||[.2,.8];
  const L=it.c==="Lingerie"||it.c==="Scarpe"||it.c==="Accessori"?18:34,fantasia=it.k[2]!=="-";
  let meglio=null;
  for(let y=Math.round(h*zona[0]);y<h*zona[1]-L;y+=5)for(let x=Math.round(w*.16);x<w*.84-L;x+=5){
   let ok=0,pe=0,n=0,s1=0,s2=0;
   for(let yy=0;yy<L;yy+=2)for(let xx=0;xx<L;xx+=2){
    const q=(y+yy)*w+x+xx,l=(d[q*4]*3+d[q*4+1]*6+d[q*4+2])/10;n++;s1+=l;s2+=l*l;
    if(tipo[q]===0)ok++;else if(tipo[q]===2)pe++}
   const va=Math.sqrt(Math.max(0,s2/n-(s1/n)**2));
   // Una fantasia animalier contiene toni simili alla pelle, ma con forte contrasto
   const buona=(ok+((chiaro||va>24)?pe*.9:0))/n,centro=1-Math.abs((x+L/2)/w-.5);
   const voto=buona*3+centro*.6+(fantasia?Math.min(va,50)/50*.9:-Math.min(va,60)/60*.5);
   if(buona>.8&&(!meglio||voto>meglio.voto))meglio={voto,x,y}}
  if(meglio){
   let r=0,v=0,a=0,n=0;for(let yy=0;yy<L;yy++)for(let xx=0;xx<L;xx++){const q=((meglio.y+yy)*w+meglio.x+xx)*4;if(tipo[q/4]===0||chiaro){r+=d[q];v+=d[q+1];a+=d[q+2];n++}}
   URL.revokeObjectURL(url);if(n)return{colore:"rgb("+[r,v,a].map(x=>Math.round(x/n)).join()+")"}}
  URL.revokeObjectURL(url);
  let r=0,v=0,a=0,n=0;for(let y=Math.round(h*zona[0]);y<h*zona[1];y+=2)for(let x=Math.round(w*.2);x<w*.8;x+=2){const q=y*w+x;if(tipo[q]===0){r+=d[q*4];v+=d[q*4+1];a+=d[q*4+2];n++}}
  return n>40?{colore:"rgb("+[r,v,a].map(x=>Math.round(x/n)).join()+")"}:null})().catch(()=>null);
 tessuti.set(k,p);return p}
const TS=window.TESSUTI,RL=window.REALI;
// Stoffa e colore che hai scelto tu per un capo
const BASE_TIPO={microfibra:"raso",sartoria:"tela",crepe:"tela",camoscio:"velluto",lana:"tela",broccato:"tela"},capoMio=it=>{const c=stato3().capiMiei;return c&&c[chiaveCapo(it)]||{}};
function taglioSolo(m,taglia){m.onBeforeCompile=s=>{s.vertexShader="attribute float taglio,aT2;varying float vTaglio,vTag2;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvTaglio=taglio;vTag2=1.-aT2;");
 s.fragmentShader="varying float vTaglio,vTag2;\n"+s.fragmentShader.replace("#include <clipping_planes_fragment>","#include <clipping_planes_fragment>\nfloat tg=min(vTaglio,vTag2);"+(taglia>0&&taglia!==true?"tg=min(tg,"+taglia.toFixed(5)+"-tg);":"")+"if(tg<0.0)discard;")};m.customProgramCacheKey=()=>"mio"+(taglia||0)}
// La foto dà la tinta, il tessuto viene disegnato: così resta nitido anche da vicinissimo
function tinta(it,te){
 const mio=it.n&&capoMio(it.da||it).colore;if(mio)return mio;const b="#"+new T.Color(COL[it.k[1]]||"#d98bb0").getHexString();if(!te||!te.colore)return b;
 const f=new T.Color(te.colore),c=new T.Color(b),h={},k={};f.getHSL(h);c.getHSL(k);let d=Math.abs(h.h-k.h);d=Math.min(d,1-d);
 return"#"+c.lerp(f,k.s>.25&&(d>.09||h.s<.15)?.12:.5).getHexString()}
let swatches={};
function tessutoFreya(it,te,taglia){
 const kind=TS.tipo(it),hose=it.c==="Calze",vel=kind==="velluto",f=it.k[2]||'-',lace=kind==='pizzo',net=kind==='rete',sheer=hose&&!TS.opaca(it)&&!/coprent|opach/i.test(it.n);
 const col=tinta(it,te),m=new T.MeshPhysicalMaterial({color:col,side:hose?T.FrontSide:T.DoubleSide,roughness:.48,transparent:!!(sheer||net||lace),opacity:sheer?.66:1});
 if(swatches.raso){m.map=vel?swatches.velvet:swatches.raso;m.bumpMap=m.map;m.bumpScale=vel?.00036:.000085}
 if(hose)m.userData.gamba=true;
 if(taglia)taglioSolo(m,taglia);
 const band=it.n==='Balza in pizzo',line=hose&&/con riga/i.test(it.n),large=net&&/larga/i.test(it.n);
 const knit=kind==='maglia'||(hose&&TS.opaca(it)),spark=kind==='paillettes'||kind==='glitter',sequins=kind==='paillettes';
 if(spark){m.metalness=.22;m.clearcoat=.32;m.clearcoatRoughness=.19}
 if(hose&&m.transparent)m.depthWrite=false;
 const pre=m.onBeforeCompile,prior=m.customProgramCacheKey(),dec=net?'net':band?'band':lace?'lace':f;
 m.onBeforeCompile=(sh,r)=>{
   pre.call(m,sh,r);
   sh.vertexShader='varying vec2 vWeave;'+(hose?'attribute vec4 aGam; varying vec4 vHose;':'')+'\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWeave=uv;'+(hose?'vHose=aGam;':''));
   let code='vec2 uvp=vWeave;';
   if(hose)code='vec2 uvp=vec2(atan(vHose.x,vHose.y)/6.283185+.5,vHose.w*2.7);';
   code+='vec2 sub=uvp*vec2(23.,18.); vec2 pt=fract(sub)-.5; float pr=0.;';
   if(large)code+='sub=uvp*vec2(12.,9.);pt=fract(sub)-.5;';
   if(dec==='net')code+='float th=abs(cos(3.141592*sub.x))-abs(cos(3.141592*sub.y));float dd=abs(th);float aa=clamp(fwidth(th),.01,.135);diffuseColor.a*=1.-smoothstep(.097,.10+aa,dd);if(diffuseColor.a<.02)discard;';
   if(dec==='p')code+='pr=1.-smoothstep(.095,.137,length(pt));';
   if(dec==='s')code+='pr=smoothstep(-.02,.02,sin(uvp.y*40.));';
   if(dec==='q')code+='vec2 pla=abs(fract(sub*.33)-.5);vec2 woven=1.-smoothstep(vec2(.115),vec2(.145),pla);pr=.38*(woven.x+woven.y)+.24*(1.-smoothstep(.007,.032,abs(min(pla.x,pla.y)-.24)));';
   if(dec==='a')code+='vec2 spots=uvp*vec2(17.,14.);vec2 seedA=floor(spots);vec2 rndW=fract(sin(vec2(dot(seedA,vec2(17.37,48.21)),dot(seedA,vec2(1.37,98.31))))*1367.71);vec2 cc=fract(spots)-.5+(rndW-.5)*.24;float rd=length(cc)+.052*sin(atan(cc.y,cc.x)*3.+rndW.x*4.);float rosette=1.-smoothstep(.05,.101,abs(rd-.20));diffuseColor.rgb*=1.-.77*rosette;pr=.09*(1.-smoothstep(.11,.18,rd));';
   if(dec==='l')code+='pr=pow(max(0.,sin(sub.x*9.)*sin(sub.y*14.)),20.);';
   if(dec==='f'||dec==='lace')code+='float angleF=atan(pt.y,pt.x);float lp=abs(length(pt)-.192-.077*cos(6.*angleF));pr=1.-smoothstep(.033,.06,lp);';
   if(dec==='band')code+='vec2 pp=fract(uvp*vec2(13.,6.5))-.5;float da=atan(pp.y,pp.x);float bloom=abs(length(pp)-.224-.088*cos(5.*da));float vine=abs(pp.y-.29*sin(pp.x*6.283));float threadW=clamp(fwidth(bloom),.007,.08);pr=1.-smoothstep(.012,.036+threadW,min(bloom,vine));pr=max(pr,1.-smoothstep(.028,.052,length(pp)));';
   if(lace)code+='float laceNet=abs(sin(3.141593*(sub.x+sub.y)*3.)*sin(3.141593*(sub.x-sub.y)*3.));float laceMask=1.-smoothstep(.043,.185,laceNet);diffuseColor.a=clamp(.17+.37*laceMask+.58*pr,0.,1.);diffuseColor.rgb*=1.+.42*pr;pr*=.23;';
   if(knit)code+='vec2 loops=uvp*vec2(75.,86.);float fa=1.-smoothstep(.22,.84,fwidth(loops.x)+fwidth(loops.y));float rib=cos(loops.x*6.28318);float kord=cos(loops.y*6.28318-4.*abs(fract(loops.x)-.5));diffuseColor.rgb*=1.+(.122*rib+.102*kord)*fa;';
   if(spark)code+='vec2 shineCell=floor(sub*2.7);float facet=fract(sin(dot(shineCell,vec2(57.31,13.3)))*15327.52);float faceLight=max(0.,cos(facet*6.28318+dot(normalize(vViewPosition),vec3(3.4,1.3,1.2))));float sparkle=pow(faceLight,36.)*(1.-smoothstep(.28,.44,length(fract(sub*2.7)-.5)));diffuseColor.rgb+=vec3(.69,.58,.47)*sparkle;';
   if(vel)code+='diffuseColor.rgb=vec3(dot(diffuseColor.rgb,vec3(1.,.52,.36)))*diffuse;'; 
   code+='diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.61,.54),pr*.59);';
   if(hose)code+='diffuseColor.a=clamp(diffuseColor.a+.21*vHose.z,0.,1.);diffuseColor.rgb*=1.-.155*vHose.z;';
   if(line)code+='float wBack=max(.0002,fwidth(vHose.x)*.5);float backStitch=(1.-smoothstep(.0008-wBack,.00115+wBack,abs(vHose.x)))*step(vHose.y,0.);diffuseColor.a=mix(diffuseColor.a,.99,backStitch);diffuseColor.rgb*=1.-.67*backStitch;';
   if(taglia)code+='float piping=(1.-smoothstep(.00042,.0012,abs(vTaglio-.0014)))*.23;diffuseColor.rgb*=1.-piping;';
   sh.fragmentShader='varying vec2 vWeave;'+(hose?'varying vec4 vHose;':'')+'\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n{'+code+'}')
 };
 m.customProgramCacheKey=()=>prior+dec+hose+vel+line+large+knit+spark+sequins+lace+kind;
 return finituraAtelier(m,it)
}


function stoffa(it,te,taglia){
 const d=stato3(),item=it.da||it;
 if(d.mio&&d.atelierFreya&&it&&swatches.raso&&!miaTx(chiaveCapo(item))&&(!capoMio(item).stoffa||capoMio(item).stoffa==="auto"))return tessutoFreya(it,te,taglia);
 const lv=livello3(),L=MT.LIV[lv],col=tinta(it,te),S=L.stoffa,liscia0=!it.n,sc=it.n?capoMio(it).stoffa:null;
 if(sc&&sc!=="auto")it={...it,tf:BASE_TIPO[sc]||sc};
 const vera=liscia0||it.c==="Calze"?null:RL.STOFFE[sc]?sc:sc&&sc!=="auto"?null:RL.scegli(it,TS.tipo(it)),veste3=m=>vera?RL.tessi(T,m,it,vera,lv):m;
 const mia=it.n&&miaTx(chiaveCapo(it));
 if(mia){
  // La tua immagine diventa la stoffa: resta il rilievo del tessuto, il disegno è il tuo
  const o=TS.fai(T,{n:/raso|seta|vernice|pelle|velluto|maglia|lana/i.test(it.n)?it.n.replace(/pizzo|a rete|velat\w*|tulle|paillettes|strass|glitter|animalier|a pois|a righe|a fiori/gi,""):"tela",c:it.c==="Calze"?"":it.c,k:[it.k[0],it.k[1],"-"]},"#ffffff",S);delete o.userData;
  const cm=txAttiva(chiaveCapo(it)).cm||20,t=mia.t.clone();t.repeat.setScalar(13/cm);t.needsUpdate=true;t.userData={};o.map=t;o.color="#ffffff";o.alphaTest=.08;o.transparent=true;
  const m=new T.MeshPhysicalMaterial(o);if(taglia)taglioSolo(m,taglia);return veste3(finituraAtelier(m,it))}
 let m,U={},prima="",mappa=null,fine="";
 if(it.c==="Calze"){m=TS.calza(T,it,col,S);m.userData.gamba=true;prima=TS.CALZA.gamba;if(m.userData.velo){U=m.userData.velo;prima+=TS.CALZA.testa;mappa=TS.CALZA.mappa;fine=TS.CALZA.alfa}}
 else{const o=TS.fai(T,liscia0?{n:"microfibra raso",c:"",k:it.k}:it,col,S),ex=o.userData;delete o.userData;m=new T.MeshPhysicalMaterial(o);
  if(ex&&ex.fodera){U={uFod:{value:new T.Color(ex.fodera)}};prima="uniform vec3 uFod;\n";mappa="{vec4 pz=texture2D(map,vMapUv);diffuseColor.rgb=mix(uFod,diffuseColor.rgb*pz.rgb,pz.a);}"}}
 const vel=!!m.userData.gamba;
 if(taglia||mappa){
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
   if(taglia)s.vertexShader="attribute float taglio,aT2;varying float vTaglio,vTag2;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvTaglio=taglio;vTag2=1.-aT2;");
   if(vel)s.vertexShader="attribute vec4 aGam;varying vec4 vGam;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvGam=aGam;");
   let f=s.fragmentShader;if(vel)f=f.replace("#include <uv_pars_fragment>","#include <uv_pars_fragment>\n"+TS.uvGamba(m)).replace("#include <clipping_planes_fragment>","#include <clipping_planes_fragment>\ngUv=vec2(atan(vGam.x,vGam.y)*.63662,vGam.w/.13);");if(mappa)f=f.replace("#include <map_fragment>",mappa+"\n#include <color_fragment>");
   if(fine)f=f.replace("#include <opaque_fragment>",fine+"\n#include <opaque_fragment>");
   // Bordo: cucitura e un'ombra sottile dello spessore
   if(taglia)f="varying float vTaglio,vTag2;\n"+f.replace("#include <clipping_planes_fragment>","#include <clipping_planes_fragment>\nfloat tg=min(vTaglio,vTag2);"+(taglia>0&&taglia!==true?"tg=min(tg,"+taglia.toFixed(5)+"-tg);":"")+"if(tg<0.0)discard;").replace("#include <roughnessmap_fragment>",""+(liscia0?"":"diffuseColor.rgb*=1.-.3*(1.-smoothstep(.0,.0007,abs(tg-.0052)))-.25*(1.-smoothstep(0.,.0011,tg));")+"\n#include <roughnessmap_fragment>");
   s.fragmentShader=prima+f};
  m.customProgramCacheKey=()=>"st"+(taglia||0)+(vel?"v":"")+(mappa?"m":"")+prima.length+(liscia0?"b":"")+(vel?TS.uvGamba(m):"")}
 return veste3(finituraAtelier(m,it))}

// ---------- Dove va ogni capo ----------
function posto(it){
 const f=it.k[0],n=it.n;
 switch(it.c){
  case"Abiti":return"abito";case"Top":return"top";case"Gonne":case"Pantaloni":return"gonna";case"Completi":return"abito";
  case"Costumi":case"Lingerie":return/Vestaglia|Kimono/.test(n)?"giacca":"intimo";
  case"Calze":return"calze";case"Scarpe":return"scarpe";case"Parrucche":return"parrucca";case"Giacche":return"giacca";
  case"Beauty":return f==="rossetto"||/gloss|Rossetto|Tinta labbra/i.test(n)?"labbra":null;
  case"Accessori":if(stato3().mio&&stato3().atelierFreya){const slot={borsa:"portatoFreya",clutch:"portatoFreya",ventaglio:"portatoFreya",fiocco:"cabezaFreya",cappello:"cabezaFreya",cerchietto:"cabezaFreya",anello:"anelloFreya",occhiali:"occhialeFreya",foulard:"foulardFreya",parrucca:"coloreFreya"}[f];if(slot)return slot}return["collana","perle","choker"].includes(f)?"collo":f==="orecchini"?"orecchini":f==="guanti"?"mani":f==="cintura"?"vita":null}
 return null}
const NOMI_POSTI={portatoFreya:"A mano",cabezaFreya:"Testa",anelloFreya:"Anello",occhialeFreya:"Occhiali",foulardFreya:"Foulard",coloreFreya:"Parrucca",abito:"Abito",top:"Top",gonna:"Sotto",intimo:"Intimo",calze:"Calze",scarpe:"Scarpe",parrucca:"Capelli",giacca:"Sopra",labbra:"Labbra",collo:"Collo",orecchini:"Orecchini",mani:"Mani",vita:"Vita"};
function indossa(x){
 const it={n:x.n,c:x.c,k:x.k||figura(x.n,x.c)},p=posto(it),d=stato3();
 if(!p)return false;
 d.vetrina=false;
 if(d.v[p]&&d.v[p].n===it.n)delete d.v[p];
 else{if(p==="abito"){delete d.v.top;delete d.v.gonna}if(p==="top"||p==="gonna")delete d.v.abito;d.v[p]=it}
 salva();return true}
const tipoCapelli=n=>/Coda/.test(n)?"ponytail01":/caschetto/.test(n)?"bob01":/corta/.test(n)?"short02":/afro|ricci/i.test(n)?"afro01":/trecc/i.test(n)?"braid01":"long01";
async function caricaCapelli(id){return capelliG[id]=capelliG[id]||Carica.loadAsync(FONTE+"hair_"+id+".glb").then(g=>parti(g.scene)).catch(()=>null)}

// ---------- Costruzione ----------
// Coordinate del viso, sulla forma neutra: valgono anche dopo aver cambiato i lineamenti
let visoA=null;
const coordViso=()=>visoA=visoA||MT.attributiViso(T,corpoG.pelle.geometry,cuoci(corpoG.pelle,pesi(corpoG.pelle,{seno:1})));
function sorridi(R,q){
 if(!q)return;const a=coordViso().array;
 for(let i=0;i<a.length;i+=3){if(a[i+2]<.3)continue;const x=(a[i]-.5)*.2,y=(a[i+1]-.5)*.2+.005,s=Math.sign(x),d=Math.hypot((Math.abs(x)-.023)/.0085,(y+.0408)/.0085),g=Math.hypot((Math.abs(x)-.036)/.016,(y+.022)/.016),k=Math.exp(-d*d)*q,z=Math.exp(-g*g)*q;
  R[i]+=s*.0016*k;R[i+1]+=.0026*k+.0012*z;R[i+2]+=-.0012*k+.0014*z}}
function tinge(m,colore){
 const c=new T.Color(colore),t=m.userData&&m.userData.tint;
 if(m.color)m.color.copy(c).multiplyScalar(t&&t.gain?t.gain:1)}
// Atelier. Only the edition carrying this rig id is fitted to the new pattern.
function isAtelier(root){
 let yes=false;root.traverse(x=>{if(x.userData.atelier_id==="atelier_freya_8k")yes=true});return yes
}
// Sezioni di riferimento in millimetri sulla posa di riposo di questa versione di Freya.
// I vestiti non possono ricavare le loro sezioni solo dalle facce residue sotto i capi di serie.
const taglieFreya=[
[670,189,-99,91],[750,199,-102,100],[795,201,-105,100],[840,201,-143,96],
[884,195,-153,89],[910,189,-151,89],[941,180,-142,95],[965,170,-128,104],
[992,158,-108,113],[1021,147,-89,113],[1050,137,-73,111],[1081,122,-64,111],
[1110,114,-63,114],[1140,114,-66,114],[1160,116,-69,114],[1180,124,-75,127],
[1200,137,-80,144],[1230,146,-90,156],[1250,147,-97,155],[1270,144,-105,145],
[1300,136,-115,123],[1340,130,-118,82],[1380,143,-111,48]
];
function sezFreya(y){
 const t=y*1000,l=taglieFreya;let i=1;
 while(i<l.length-1&&t>l[i][0])i++;
 const a=l[i-1],b=l[i],u=Math.max(0,Math.min(1,(t-a[0])/(b[0]-a[0])));
 return [1,2,3].map(j=>(a[j]+u*(b[j]-a[j]))*.001)
}
function sartoFreya(B,P,V,te,gruppo){
 const pi=Math.PI,sin=Math.sin,cos=Math.cos,cl=x=>Math.max(0,Math.min(1,x)),sm=x=>cl(x)**2*(3-2*cl(x));
 const tintaDi=i=>i?tinta(i,te[i.c+'|'+i.n]):P.coordinato==='B'?'#d8b792':'#41182b';
 const strato=(it,alto,basso,delta,nome,op={})=>{
   const nt=144,ny=Math.max(12,Math.ceil((alto-basso)*115)),pos=[],uv=[],idx=[],g=new T.BufferGeometry(),f=op.flare||0;
   const prof=[],sez=[],anello=nt+1;
   for(let j=0;j<=ny;j++){
    const y=alto+(basso-alto)*j/ny;
    let [rx,re,fr]=sezFreya(y),h=Math.max(0,.866-y),a=sm(h/.102);
    let centro=(fr+re)*.5,rz=(fr-re)*.5;
    if(op.gonna){
      const ext=op.sirena?Math.max(0,.54-y)*.34:f*Math.max(0,.89-y)*.19;
      rx=Math.max(rx,.199+.003*a)+ext;rz=Math.max(rz,.116)+ext;centro=centro*(1-a)-.016*a;
      if(y>.863){const blend=sm((y-.863)/.062);let [w,m,n]=sezFreya(y);rx+=blend*(w-rx);rz+=blend*((n-m)*.5-rz);centro+=blend*((m+n)*.5-centro)}
    }
    prof.push([rx,rz,centro]);
   }
   for(let j=0;j<=ny;j++){
    const row=prof[j].map((x,k)=>.25*(prof[Math.max(0,j-1)][k]+2*x+prof[Math.min(ny,j+1)][k]));
    const [rx,rz,centro]=row,y0=alto+(basso-alto)*j/ny,amp=sm((.908-y0)/.2);
    for(let i=0;i<=nt;i++){
      const a=2*pi*(i%nt)/nt-pi*.5,ca=cos(a),sa=sin(a),top=op.scollo?(.013*ca*ca-.009*Math.exp(-ca*ca*17)*Math.max(0,sa))*(1-sm(j/7)):0;
      const alza=op.slip?.058*Math.pow(Math.abs(ca),1.25)*sm((1.015-y0)/.158):0;
      const bordo=op.bra?(.019*Math.max(0,sa)*Math.sin(Math.PI*Math.abs(ca))-.011*Math.pow(Math.abs(ca),2))*(1-sm(j/7)):0;
      const y=y0+top+alza+bordo,round=2.28+.5*sm((.95-y)/.12)+.19*sm((y-1.16)/.06);
      const k=Math.pow(Math.abs(ca)**round+Math.abs(sa)**round,-1/round);
      const rip=amp*(.0023+.0019*f)*(1+.62*cos(13*a+5*y)+.36*cos(8*a-7*y))+.0015*(1+sin(y*147+2.7*sin(5*a)))*Math.exp(-(((y-1.03)/.069)**2));
      const torace=sm((y-1.144)/.061),bacino=sm((1.063-y)/.217);
      const agio=(.0158*torace+.0138*bacino)*Math.pow(Math.abs(2*ca*sa),1.52);
      const d=delta+rip+agio;
      let x=(rx*k+d)*ca,z=centro+(rz*k+d)*sa;
      if(op.slip){const [w,b,f]=sezFreya(y);x=(w*k+d)*ca;z=(f+b)*.5+((f-b)*.5*k+d)*sa}
      if(y>1.16&&sa>.1)z+=.0045*Math.exp(-(((Math.abs(x)-.073)/.039)**2)-(((y-1.236)/.055)**2));
      pos.push(x,y,z);uv.push(i/nt*7,(y-basso)/.13);
      if(i&&j){const q=j*anello+i;idx.push(q-anello-1,q-anello,q-1,q-1,q-anello,q)}
    }
   }
   g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
   const normals=g.attributes.normal;
   for(let j=0;j<=ny;j++){
    const a=anello*j,b=a+nt,n=new T.Vector3().fromBufferAttribute(normals,a).add(new T.Vector3().fromBufferAttribute(normals,b)).normalize();
    normals.setXYZ(a,n.x,n.y,n.z);normals.setXYZ(b,n.x,n.y,n.z)
   }
   let mat;
   if(op.fodera){
    mat=new T.MeshPhysicalMaterial({color:tintaDi(it),roughness:.52,side:T.DoubleSide});
    mat.color.multiplyScalar(.71);mat.sheen=.16;mat.sheenColor.copy(mat.color)
   }else{
    mat=stoffa(it,te[it.c+'|'+it.n],false);
    mat.side=T.DoubleSide;
   }
   mat.userData.atelierNome=nome;
   const o=new T.Mesh(g,mat);o.userData.taglioFreya={nt,ny,abito:!!op.abito};gruppo.add(o);
   return o
 };
 if(V.calze&&/fiocco/i.test(V.calze.n)){
 const it=V.calze,col=tintaDi(it),satin=new T.MeshPhysicalMaterial({color:new T.Color(col).multiplyScalar(.77),side:T.DoubleSide,roughness:.36,sheen:.43,sheenColor:new T.Color(col),anisotropy:.25});
 satin.userData.atelierNome="Fiocco di raso";
 for(const l of [-1,1]){
  const y=.715;let z=-1,x=0;
  for(let i=0;i<B.orig.length;i+=3){
    if(B.orig[i]*l<.06||B.orig[i]*l>.16||Math.abs(B.orig[i+1]-y)>.014||B.orig[i+2]<z)continue;
    z=B.orig[i+2];x=B.orig[i];
  }
  if(z<0)continue;
  const mesh=(g)=>{const a=new T.Mesh(g,satin);a.position.set(x,y,z+.0047);gruppo.add(a)};
  for(let d of [-1,1]){
   const g=new T.PlaneGeometry(1,1,25,14),p=g.attributes.position;
   for(let j=0;j<p.count;j++){
     let u=p.getX(j)+.5,v=p.getY(j);
     p.setXYZ(j,.019*d*u,.003*u+v*(.004+.012*u),.005*sin(u*pi)+.001*cos(v*9))
   }g.computeVertexNormals();mesh(g);
   const h=new T.PlaneGeometry(1,1,6,16),q=h.attributes.position;
   for(let j=0;j<q.count;j++){
    const u=q.getX(j),v=.5-q.getY(j);
    q.setXYZ(j,d*(v*.011+.006*u),-.026*v-.006*v*Math.abs(u),.001+.0018*sin(5*v))
   }h.computeVertexNormals();mesh(h)
  }
  mesh(new T.SphereGeometry(.0036,18,14))
 }
}

 const A=V.abito,I=V.intimo,D=V.gonna,completo=A&&A.c!=='Abiti';
 if(A&&!completo){
   const f=A.k[0],n=A.n,lungo=/lungo|da sera|da ballo|da sposa/i.test(n)||f==='gala'||f==='sirena';
   const orlo=lungo?.133:/midi/i.test(n)?.407:/slip dress|sottoveste/i.test(n)?.676:.738;
   const top=/senza spalline/i.test(n)?1.277:1.291;
   const opt={gonna:true,abito:true,scollo:true,flare:/aderente|maglia/i.test(n)||f==='tubino'?.035:f==='slip'?.27:lungo?.66:1.22,sirena:f==='sirena'};
   strato(A,top,orlo,.008,'Fodera continua',{...opt,fodera:true});
   strato(A,top,orlo,.011,A.n,opt);
 }else{
   // Sostegno tessile indipendente dalle coordinate UV e dalle aperture del GLB.
   if((!D&&!P.atGonna)||D||completo||I){
    const it=D||A||I;
    strato(it,1.032,.851,.0048,'Fascia del coordinato',{fodera:true,slip:!D&&!A});
   }
   if(V.top||completo||I&&!/Slip|Perizoma/i.test(I.n)){
    if(I?.n==="Completo avorio in raso"&&!V.top&&!A)strato(I,1.282,1.148,.008,"Corpetto in raso",{bra:true});
    else strato(V.top||A||I,1.271,1.138,.0042,'Fodera del corpetto',{fodera:true});
   }
 }
}
function adattaMisureFreya(B,P,V,group){
 const exp=Math.exp,ga=(x,w)=>exp(-((x/w)**2)),lim=(x,a,b)=>Math.max(a,Math.min(b,x));
 const delta=(key,def=1)=>Number.isFinite(P[key])?P[key]-def:0;
 const waist=delta('vita'),hip=delta('fianchi'),shoulder=delta('spalle'),bust=delta('seno'),seat=delta('sedere');
 const face=[['vlabbra',.45],['vocchi',.4],['vtaglio',.2],['vzigomi',.3],['vmasc',-.5],['vmento',-.25],['vnaso',-.5],['vsorriso',.55]].map(([k,v])=>lim(delta(k,v),-1.55,1.55));
 const body=B.pelle;
 function curva(ar,viso,clothing){
   if(!waist&&!hip&&!shoulder&&!bust&&!seat&&!face.some(Boolean)&&P.corpo!=='trans')return;
   for(let i=0;i<ar.length;i+=3){
    let x=ar[i],y=ar[i+1],z=ar[i+2],a=Math.abs(x);
    if(y<1.484&&y>.55&&a<.32){
      const blend=lim((.309-a)/.085,0,1),v=waist*ga(y-1.107,.104)+hip*ga(y-.91,.148),sp=shoulder*ga(y-1.39,.086);
      ar[i]+=x*blend*(v+sp);ar[i+2]+=(z-.006)*blend*(v*.68+sp*.37);
      if(z<0)ar[i+2]-=seat*.045*ga(a-.083,.108)*ga(y-.897,.09)*lim(-z/.079,0,1);
      if(z>.01)ar[i+2]+=bust*.035*ga(a-.066,.08)*ga(y-1.226,.075)*lim((z-.01)/.081,0,1);
      if(clothing&&P.corpo==='trans'&&z>.022)ar[i+2]+=.021*(P.rilievo||.8)*ga(x,.043)*ga(y-.876,.052)
    }else if(viso&&y>=1.48&&y<1.68&&z>.025){
     const mw=ga(y-1.539,.014)*ga(x,.032),ew=ga(a-.03,.021)*ga(y-1.599,.015),side=Math.sign(x);
     ar[i]+=x*(.085*face[0]*mw+.075*face[3]*ga(y-1.572,.019)+.092*face[4]*ga(y-1.529,.024)+.15*face[6]*ga(x,.014)*ga(y-1.569,.019))+(x-side*.03)*.106*face[1]*ew;
     ar[i+1]+=.008*face[7]*ga(a-.022,.011)*ga(y-1.539,.011)-.006*face[5]*ga(y-1.508,.017)*ga(x,.032)+(.1*face[1]*(y-1.599)+.14*face[2]*(a-.03))*ew;
     ar[i+2]+=.0025*face[0]*mw
    }
   }
 }
 curva(B.Q,true,false);
 for(const o of group.children){o.updateMatrix();o.geometry.applyMatrix4(o.matrix);o.position.set(0,0,0);o.scale.set(1,1,1);o.quaternion.identity();curva(o.geometry.attributes.position.array,false,true);o.geometry.computeBoundingSphere()}
 for(const slot of ['A','B','Gonna','Calze','Eyes','Eyelashes','Mouth','Hair','Eyebrows']){
  for(const node of B.parts[slot]||[])node.traverse(o=>{
   if(!o.isMesh)return;
   const geom=o.geometry,p=geom.attributes.position,ma=o.material;
   o.userData.f0??=p.array.slice();p.array.set(o.userData.f0);
   curva(p.array,['Eyes','Eyelashes','Mouth','Eyebrows'].includes(slot),['A','B','Gonna'].includes(slot));
   p.needsUpdate=true;
   if(slot==='Hair'||slot==='Eyes'){
     const key=slot==='Hair'?'chioma':'iride',c=P[key];ma.userData.f0??=ma.color.clone();ma.color.copy(ma.userData.f0);
     if(c&&c!==(slot==='Hair'?'#5d3826':'#7a5230')&&(!/^03  /.test(ma.name)))ma.color.copy(new T.Color(c)).multiplyScalar(slot==='Hair'?3.5:2.1).addScalar(.16)
   }
  })
 }
 const m=body.material;m.userData.tonoBase??=m.color.clone();m.color.copy(m.userData.tonoBase);
 if(P.pelle&&P.pelle!=='#f3d3c0')m.color.multiply(new T.Color(P.pelle).multiplyScalar(1.25))
}


function sfumaPesiFreya(geo,ring){
 const {nt,ny}=ring,att=geo.attributes,si=att.skinIndex,sw=att.skinWeight;
 const inds=si.array.slice(),ws=sw.array.slice(),sum=new Float64Array(256);
 for(let j=0;j<=ny;j++)for(let a=0;a<=nt;a++){
  const index=(j*(nt+1)+a)*4;sum.fill(0);
  const x=att.position.getX(index/4),y=att.position.getY(index/4);
  const rad=y<.88&&Math.abs(x)<.1?6:3;
  const list=[];
  for(let r=-2;r<=2;r++)for(let d=-rad;d<=rad;d++){
    const q=(Math.min(ny,Math.max(0,j+r))*(nt+1)+(a+nt+d)%nt)*4;
    const k=(3-Math.abs(r))*(rad+1-Math.abs(d));
    for(let n=q;n<q+4;n++){if(ws[n]===0)continue;const ix=inds[n];if(!sum[ix])list.push(ix);sum[ix]+=ws[n]*k}
  }
  list.sort((a,b)=>sum[b]-sum[a]);let den=0;
  for(let t=0;t<4;t++)den+=sum[list[t]]||0;
  for(let t=0;t<4;t++){si.array[index+t]=list[t]||0;sw.array[index+t]=(sum[list[t]]||0)/(den||1)}
 }
}

function atelierBase(root){
 const parts={};root.updateMatrixWorld(true);
 root.traverse(o=>{const slot=o.userData.atelier_slot;if(slot)(parts[slot]??=[]).push(o)});
 const body=parts.Body[0],g=body.geometry,p=g.attributes.position,n=p.count,sk=body.skeleton;
 const names=sk.bones.map(b=>(b.userData.name||b.name).toLowerCase().replace(/^def[-_]/,'').replace(/[^a-z0-9]/g,''));
 const bone=name=>sk.bones[names.indexOf(name)];
 const world=name=>root.worldToLocal(bone(name).getWorldPosition(new T.Vector3())).toArray();
 const G={spalla:world("upperarml"),polso:world("handl"),anca:world("thighl"),ginocchio:world("shinl"),caviglia:world("footl"),punta:world("toel"),collo:world("spine004"),testa:world("spine006")};
 const W={},id=g.attributes.skinIndex,wt=g.attributes.skinWeight;
 for(let [k,name] of Object.entries({bs:"upperarml",bd:"upperarmr",ms:"handl",md:"handr",ps:"footl",pd:"footr",ts:"toel",td:"toer",testa:"spine006",collo:"spine004"})){
  let set=new Set();bone(name).traverse(x=>{if(x.isBone)set.add(sk.bones.indexOf(x))});
  let a=W[k]=new Float32Array(n);for(let i=0;i<n;i++)for(let j=0;j<4;j++)if(set.has(id.getComponent(i,j)))a[i]+=wt.getComponent(i,j)
 }
 const pts=new Map(),gemello=new Int32Array(n),orig=cuoci(body,{});

 for(let i=0;i<n;i++){
   const a=p.getX(i),b=p.getY(i),c=p.getZ(i),k=[a,b,c].map(x=>Math.round(x*2e4)).join();
   if(!pts.has(k))pts.set(k,pts.size);gemello[i]=pts.get(k)
 }
 function fitGrid(R){
  const tree=(ids,j=0)=>{
    if(!ids.length)return null;
    ids.sort((a,b)=>R[3*a+j]-R[3*b+j]);const m=ids.length>>1,k=(j+1)%3;
    return {i:ids[m],j,left:tree(ids.slice(0,m),k),right:tree(ids.slice(m+1),k)}
  }
  if(!this.tree)this.tree=tree(Array.from({length:n},(_,i)=>i));
  let best,hit;const pt=new Float64Array(3);
  const rec=o=>{
    if(!o)return;const i=3*o.i;
    const d=(pt[0]-orig[i])**2+(pt[1]-orig[i+1])**2+(pt[2]-orig[i+2])**2;
    if(d<best){best=d;hit=o.i}
    const dif=pt[o.j]-orig[i+o.j];
    rec(dif<0?o.left:o.right);if(dif*dif<best)rec(dif<0?o.right:o.left)
  };
  return (x,y,z)=>{pt[0]=x;pt[1]=y;pt[2]=z;best=Infinity;hit=0;rec(this.tree);return hit}
 }


 for(const group of Object.values(parts))for(const o of group)o.traverse(x=>{
  if(!x.isMesh)return;
  const m=x.material;if(m.map)m.map.anisotropy=16;
  if(m.userData.alternativa||m.name.endsWith('· B')){m.opacity=1;m.transparent=false;m.depthWrite=true;m.needsUpdate=true}
  if(/^07  /.test(m.name)){m.side=T.DoubleSide;m.alphaTest=.39;m.roughness=.64;m.metalness=0;m.alphaToCoverage=true;m.transparent=false;m.depthWrite=true}
  if(/^03  /.test(m.name)){m.depthWrite=false;x.castShadow=false}
  if(/^10  /.test(m.name)){m.side=T.FrontSide;m.depthWrite=false;x.castShadow=false;x.renderOrder=2}
 });
 const boneId=key=>names.indexOf(key);
 const layer=new T.Group();layer.name='Atelier_Armadio';body.parent.add(layer);
 const geo=body.geometry;geo.setAttribute("position",new T.BufferAttribute(orig.slice(),3));
 return {parts,layer,root,orig,fitGrid,boneId,pelle:body,l:[],W,G,lato:1,gemello,gruppi:pts.size,atelier:true}
}
function atelierDress(B,P,te,wig){
 const V={...P.v},parts=B.parts,body=B.pelle,layer=B.layer,src=body.geometry.attributes,n=src.position.count;
 if(P.coordinato==='C'&&!V.intimo)V.intimo={n:'Completo avorio in raso',k:['regg','b','-'],c:'Lingerie'};
 const under=P.coordinato==='B'&&parts.B?'B':'A';
 const set=(s,v)=>{for(const x of parts[s]||[])x.visible=v};
 // Keep underwear separate. On a selection from the wardrobe, retain an opaque lining beneath the garment.
 for(const s of ['A','B'])for(const x of parts[s]||[]){
    const top=/Top/i.test(x.name);const replaced=top?(V.top||V.abito||V.intimo&&!/Slip|Perizoma/i.test(V.intimo.n)):(V.gonna?.c==='Pantaloni'||V.abito||V.intimo&&!/Reggiseno|Bralette/i.test(V.intimo.n));x.visible=s===under&&!replaced;
    x.traverse(o=>{if(!o.isMesh)return;
      const ma=o.material;ma.userData.atelierTint??=ma.color.clone();
      ma.color.copy(ma.userData.atelierTint);
      if(V.intimo&&ma.metalness<.4&&!(top&&/slip|perizoma/i.test(V.intimo.n))&&!(!top&&/reggiseno|bralette/i.test(V.intimo.n)))
       ma.color.set(tinta(V.intimo,te[V.intimo.c+'|'+V.intimo.n])).multiplyScalar(.73)
    })
 }
 set('Gonna',!!P.atGonna&&!V.gonna&&!V.abito);set('Calze',!!P.atCalze&&!V.calze);set('Scarpe',!!P.atScarpe&&!V.scarpe);
 set('Hair',!wig?.length&&!V.coloreFreya);
 const g=new T.Group();B.Q=null;
 const quoteTaglio=costruisci0(g,te,wig,B,V);sartoFreya(B,P,V,te,g);accessoriFreya(B,V,g,te);
 const Q=B.Q||B.orig;
 const near=B.fitGrid(Q),next=[];
 for(const a of g.children){
    const geom=a.geometry,atts=geom.attributes,material=a.material;
    if(!atts.position||!atts.position.count||geom.index&&geom.index.count===0)continue;
    a.updateMatrix();geom.applyMatrix4(a.matrix);
    let pos=atts.position,count=pos.count;
    if(a.userData.chioma){
      for(let j=0;j<count;j++)pos.setXYZ(j,pos.getX(j)*1.025,pos.getY(j)+.05,pos.getZ(j)-.064)
    }
    if(a.userData.propria){/* The original strand rig and UV layout are preserved. */}else if(a.userData.fisso){
      const ix=B.boneId(a.userData.fisso);
      if(ix<0)throw Error('Osso mancante '+a.userData.fisso);
      const inds=new Uint16Array(count*4),weights=new Float32Array(count*4);
      for(let j=0;j<count;j++){inds[4*j]=ix;weights[4*j]=1}
      geom.setAttribute('skinIndex',new T.BufferAttribute(inds,4));geom.setAttribute('skinWeight',new T.BufferAttribute(weights,4))
    }else if(atts.taglio&&count===n){
      geom.setAttribute('skinIndex',src.skinIndex);geom.setAttribute('skinWeight',src.skinWeight)
    }else{
      const inds=new Uint16Array(count*4),weights=new Float32Array(count*4);
      for(let j=0;j<count;j++){
       const x=pos.getX(j),y=pos.getY(j),z=pos.getZ(j);
       if(!Number.isFinite(x+y+z))throw new Error('Geometria non valida');
       const ix=near(x,a.userData.chioma?Math.max(y,1.595):y,z);
       for(let u=0;u<4;u++){inds[4*j+u]=src.skinIndex.getComponent(ix,u);weights[4*j+u]=src.skinWeight.getComponent(ix,u)}
      }
      geom.setAttribute('skinIndex',new T.BufferAttribute(inds,4));geom.setAttribute('skinWeight',new T.BufferAttribute(weights,4))
    }
    if(a.userData.taglioFreya||a.userData.gonna)sfumaPesiFreya(geom,a.userData.taglioFreya||a.userData.gonna);const mesh=new T.SkinnedMesh(geom,material);if(a.userData.taglioFreya)mesh.userData.taglioFreya=a.userData.taglioFreya;if(a.userData.gonna)mesh.userData.gonna=a.userData.gonna;mesh.bind(body.skeleton,body.bindMatrix);mesh.castShadow=!material.transparent;mesh.receiveShadow=true;mesh.frustumCulled=false;
    mesh.userData.fyHair=!!(a.userData.chioma||a.userData.propria);mesh.name='Armadio_'+(material.userData.atelierNome||'dettaglio');mesh.renderOrder=material.transparent?3:0;next.push(mesh)
 }
 for(const o of layer.children.slice()){
   layer.remove(o);o.geometry.dispose();if(!o.userData.tieni)o.material.dispose()
 }
 for(const o of next)layer.add(o);
 adattaMisureFreya(B,P,V,{children:next});
 if(typeof misura==='function'){const metric=new T.Group();misura(metric,quoteTaglio,B,Q);
  for(const band of metric.children.slice()){band.name='Metro';layer.add(band)}
 }
 src.position.array.set(Q);src.position.needsUpdate=true;
 body.geometry.computeBoundingSphere();body.geometry.computeVertexNormals();
 B.root.position.y=V.scarpe?g.position.y:(0);
 let lip=body.material;
 if(!lip.userData.atelierLips){
   const before=lip.onBeforeCompile,tail=lip.customProgramCacheKey();
   const detail=lip.__freyaDetail={map:{value:null},amount:{value:0}};
   const prev=function(sh,r){
    before.call(this,sh,r);
    Object.assign(sh.uniforms,{freyaDetail:detail.map,freyaAmount:detail.amount});
    sh.vertexShader="varying float freyaY;\n"+sh.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nfreyaY=position.y;");
    sh.fragmentShader="varying float freyaY; uniform sampler2D freyaDetail; uniform float freyaAmount;\n"+sh.fragmentShader.replace("#include <map_fragment>","#include <map_fragment>\n"+`{
     if(freyaAmount>0.0 && freyaY<1.46) {
      vec3 lum=vec3(.2126,.7152,.0722);
      vec2 uvDetail=vec2(.32,.43)+.089*sin(vMapUv*vec2(16.0,12.0));
      float lightD=dot(texture2D(freyaDetail,uvDetail).rgb,lum);
      float avgD=dot(textureLod(freyaDetail,uvDetail,4.0).rgb,lum);
      float highD=clamp((lightD-avgD)/max(.08,avgD),-.095,.095);
      diffuseColor.rgb*=1.0+highD*freyaAmount*(1.0-smoothstep(1.34,1.46,freyaY));
     }
    }`);
   };let uni={value:new T.Color()},level={value:0};lip.userData.atelierLips={uni,level};
   lip.onBeforeCompile=(sh,r)=>{prev.call(lip,sh,r);Object.assign(sh.uniforms,{colorLip:uni,mixLip:level});sh.fragmentShader="uniform vec3 colorLip; uniform float mixLip;\n"+sh.fragmentShader.replace("#include <map_fragment>","#include <map_fragment>\n{vec2 dl=(vMapUv-vec2(.30737,.208))/vec2(.035,.017);float ml=(1.-smoothstep(.76,1.04,length(dl)))*smoothstep(.187,.32,diffuseColor.r-diffuseColor.g);diffuseColor.rgb=mix(diffuseColor.rgb,colorLip*(.6+diffuseColor.r),ml*mixLip);}")};
   lip.customProgramCacheKey=()=>tail+"_atelier_lips";lip.needsUpdate=true
 }
 let {uni,level}=lip.userData.atelierLips;level.value=V.labbra?.68:.16*(P.trucco??0);uni.value.set(V.labbra?(COL[V.labbra.k[1]]||"#9a2940"):"#b64455");
 return next.length
}
function finituraAtelier(m,it){
 if(!it?.n||!m?.isMeshStandardMaterial)return m;
 const type=(it.tf||'')+' '+it.n+' '+TS.tipo(it),nylon=it.c==="Calze";
 m.userData.atelierNome=it.n;
 if(m.map)m.map.anisotropy=16;
 const nap=/velluto|velour|camoscio/i.test(type),gloss=/vernice|latex|vinile/i.test(type),leather=/pelle|nappa|cuoio/i.test(type),silk=/raso|seta|satin/i.test(type);
 if(m.isMeshPhysicalMaterial){
   m.sheen=gloss?.015:nylon?.22:nap?.46:silk?.24:leather?.028:.112;
   m.sheenColor.copy(m.color).lerp(new T.Color(.55,.45,.45),.23);m.sheenRoughness=nap?.66:nylon?.37:silk?.32:.54;
   m.clearcoat=gloss?.83:leather?.19:silk?.064:0;m.clearcoatRoughness=gloss?.133:leather?.285:.32;
   m.specularIntensity=nylon?.56:nap?.34:silk?.62:gloss?.85:.43;
   if(silk||nylon){m.anisotropy=silk?.38:.23;m.anisotropyRotation=nylon?Math.PI/2:0}
 }
 m.roughness=gloss?.215:leather?.45:silk?.352:nylon?.438:nap?.69:Math.max(.4,m.roughness);
 m.metalness=gloss?.017:0;
 const prior=m.onBeforeCompile,key=m.customProgramCacheKey();
 m.onBeforeCompile=(s,r)=>{
   prior.call(m,s,r);
   s.vertexShader='varying vec2 vAtelierUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvAtelierUV=uv;');
   const fx=nylon?'vec2 fil=vAtelierUV*vec2(253.,324.);':'vec2 fil=vAtelierUV*vec2(170.,211.);';
   s.fragmentShader='varying vec2 vAtelierUV;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n{'+fx+'float fadeF=1.-smoothstep(.16,.67,max(fwidth(fil.x),fwidth(fil.y))); float filo=(cos(6.283185*fil.x+.68*sin(6.283185*fil.y))+.5*cos(6.283185*fil.y))*fadeF; roughnessFactor=clamp(roughnessFactor+.038*filo,.105,.94);diffuseColor.rgb*=1.+.046*filo;}')
 };
 m.customProgramCacheKey=()=>key+'_atelier_8_'+nylon;
 return m
}




function accessoriFreya(B,V,group,te){
 const pi=Math.PI,s=Math.sin,c=Math.cos,vec=p=>new T.Vector3(...p);
 const satin=it=>stoffa(it,te[it.c+'|'+it.n],false);
 const mat=(color,r=.29,m=.1)=>new T.MeshPhysicalMaterial({color,roughness:r,metalness:m,side:T.DoubleSide});
 let bone='spine006',attach=new T.Matrix4(),label='';
 const gold=mat('#d7aa69',.205,.93),pearl=mat('#ffefdf',.17,.19);
 function at(item,k,t=[0,0,0],z=0,y=0,x=0){
  bone=k;label=item.n;
  attach=new T.Matrix4().compose(vec(t),new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'ZYX')),new T.Vector3(1,1,1))
 }
 function put(geo,ma,pos=[0,0,0],scale=[1,1,1],rot=[0,0,0]){
   geo.scale(...scale);geo.rotateX(rot[0]);geo.rotateY(rot[1]);geo.rotateZ(rot[2]);geo.translate(...pos);geo.applyMatrix4(attach);
   const item=new T.Mesh(geo,ma);item.userData.fisso=bone;ma.userData.atelierNome=label;group.add(item);return item
 }
 const bead=(p,a,m=pearl)=>put(new T.SphereGeometry(1,24,16),m,p,Array.isArray(a)?a:[a,a,a]);
 const tube=(p,r,ma,loop=false)=>put(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(vec),loop),Math.max(32,p.length*3),r,10,loop),ma);
 const row=(n,fn)=>Array.from({length:n},(_,i)=>fn(i/n,i));
 const grid=(n,m,fn,ma,rep=1)=>{
  const pos=[],uv=[],idx=[];
  for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
    const u=i/n,v=j/m,l=pos.length/3;pos.push(...fn(u,v));uv.push(u*rep,v*rep);
    if(i&&j)idx.push(l-m-2,l-1,l,l-m-2,l,l-m-1)
  }
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();put(g,ma)
 };
 const head=V.cabezaFreya;
 const arc=(a,y,z,rad)=>[rad*c(a),y+rad*s(a)*1.23,z+.019*s(a)];
 if(head){
  let k=head.k[0],ma=satin(head),hat=k==='cappello',band=k==='cerchietto';
  at(head,'spine006');
  if(hat){
   const event=/cerimonia/i.test(head.n),wide=/larga/i.test(head.n),r=event?.124:wide?.211:.17;
   at(head,'spine006',[0,1.654,-.009],event?-.19:-.035,0,.068);
   const brim=(u,v)=>{let a=u*2*pi,d=.088+(r-.088)*v;return [d*c(a),-.014*v+.013*v*v*c(2*a+.4)+.007*s(a)*v,1.105*d*s(a)]};
   grid(160,28,brim,ma,2);tube(row(96,u=>brim(u,1)),.0018,ma,true);
   const crown=(u,v)=>{let a=u*2*pi,d=.093*(1-.103*v)*Math.sqrt(Math.max(.00002,1-Math.pow(v,12)));return[d*c(a),-.002+.096*v,1.14*d*s(a)]};
   grid(128,36,crown,ma,2);
   let ribbon=mat(wide?'#493344':'#773f41',.38,0);
   grid(128,9,(u,v)=>{let [x,y,z]=crown(u,.04+.217*v);return[1.012*x,y,1.012*z]},ribbon);
   tube(row(96,u=>{const [x,y,z]=crown(u,.252);return [x*1.013,y,z*1.013]}),.00065,gold,true);
   bead([.065,.014,.072],[.009,.008,.01],gold);bead([.069,.014,.077],.0068);
  }
  if(band){
   const path=row(49,u=>arc((-.12+1.24*u)*pi,1.607,.001,.094));tube(path,/imbottito/i.test(head.n)?.008:.005,ma);
   if(/perline/i.test(head.n))for(let i=0;i<27;i++)bead(arc((.1+.8*i/26)*pi,1.606,.002,.099),.0041)
  }
  if(k==='fiocco'||/fiocco/i.test(head.n)){
   at(head,'spine006',[-.063,1.686,.057],.48,-.41);
   const a=/maxi/i.test(head.n)?.085:band?.035:.051;
   for(let d of [-1,1]){
    grid(40,24,(u,v)=>{const w=2*v-1;return[d*a*u,a*(.13+.39*u)*w,a*(.05+.28*s(u*pi)+.055*s(w*9)*(1-u)-.09*w*w)]},ma);
    grid(28,16,(u,v)=>[d*a*(.08+.43*u+(v-.5)*.32),-a*(u+.17*u*u*Math.abs(2*v-1)),a*(.06*s(u*pi*2)-.07*v)],ma)
   }
   bead([0,0,.003],[a*.155,a*.215,a*.16],ma);bead([0,0,a*.218],a*.067)
  }
 }
 if(V.occhialeFreya){
  const it=V.occhialeFreya,cat=/cat-eye/.test(it.n),rim=mat(tinta(it,te[it.c+'|'+it.n]),.148,.06),lens=mat(cat?'#170f19':'#9e5a69',.084,.12);
  rim.clearcoat=.8;lens.transparent=true;lens.opacity=cat?.77:.51;lens.depthWrite=false;lens.clearcoat=1;
  at(it,'spine006',[0,1.598,.096]);
  for(let d of [-1,1]){
   const cut=(u,r)=>{let a=u*2*pi,h=c(a)*r,v=s(a)*r;return[d*(.036+.028*h+.004*h*v),.020*v+(cat?.011:.003)*Math.pow(Math.max(0,h),2),-.006*h-.004*r*r]};
   grid(96,14,(u,v)=>cut(u,v),lens);tube(row(64,u=>cut(u,1)),cat?.0025:.0018,rim,true);
   tube([[.064*d,.004,-.009],[.074*d,.005,-.023],[.081*d,.007,-.082],[.082*d,-.006,-.119]],.00195,rim);
   bead([d*.064,.006,-.006],.00145,gold)
  }
  tube([[-.009,0,.002],[0,.004,.004],[.009,0,.002]],.00155,rim)
 }
 if(V.foulardFreya){
  let it=V.foulardFreya,ma=satin(it);
  at(it,'spine005',[0,1.462,-.03]);
  grid(108,20,(u,v)=>{let a=2*pi*u,r=.059+.005*s(v*9+2*a)+.008*(1-v);return [r*c(a),.037*(v-.5)-.007*s(a),r*s(a)]},ma,1.7);
  bead([-.036,-.006,.052],[.018,.016,.018],ma);
  for(let d of [-1,1])grid(54,16,(u,v)=>[-.036+d*(.046*u+.051*(v-.5)),-.009-u*(d>0?.136:.096)-.026*Math.abs(2*v-1)*u,.054+.068*u+.009*s(6*v+u*5)+.013*s(6*u)],ma)
 }
 if(V.anelloFreya){
  const it=V.anelloFreya;
  at(it,'fring01l',[.557,.944,.018],-.725,pi/2);
  put(new T.TorusGeometry(.0098,.00135,14,54),gold);
  bead([0,.0098,0],[.0052,.0038,.0041],gold);
  put(new T.OctahedronGeometry(.0048,1),mat('#6cd7da',.078,.41),[0,.0124,0],[.96,1,.85]);
 }
 if(V.portatoFreya){
  const it=V.portatoFreya,k=it.k[0],ma=satin(it);
  at(it,'handl',[.549,.949,.03],.719,.27);
  if(k==='ventaglio'){
   const fan=(u,v)=>{const a=-.52+1.71*u,r=.026+v*.214;return [r*s(a)+.008,r*c(a),.042+.004*c(36*pi*u)]};
   grid(216,18,fan,ma,2);tube(row(55,u=>fan(u,1)),.0016,gold);
   for(let i=0;i<=18;i++)tube([[.008,0,.042],fan(i/18,.52),fan(i/18,.98)],.00098,gold);
   bead([.008,0,.045],.0048)
  }else{
   const clutch=k==='clutch',box=/bauletto/i.test(it.n),w=clutch?.101:box?.118:.135,h=clutch?.056:.089,d=clutch?.028:.051;
   at(it,'handl',[.549,.949,.03],.719,1.27);
   const mid=clutch?-.025:-.219,ds=clutch?.049:.058;
   const absP=(x,k)=>Math.sign(x)*Math.pow(Math.abs(x),k);
   const edge=(u,v)=>{let a=2*pi*u,p=pi*(v-.5),f=absP(c(p),.29),z=absP(s(p),.36);return[w*absP(c(a),.315)*f*(1-(box||clutch?0:.08)*z),mid+h*z,ds+d*absP(s(a),.315)*f]};
   grid(120,60,edge,ma,2.1);
   for(let v of [.175,.828])tube(row(96,u=>edge(u,v)),.00135,ma,true);
   tube([[-w*.92,mid+h*.46,ds+d*.91],[-w*.48,mid+h*.21,ds+d*1.01],[0,mid+.001,ds+d*1.028],[w*.48,mid+h*.21,ds+d*1.01],[w*.92,mid+h*.46,ds+d*.91]],.00121,gold);
   bead([0,mid+.002,ds+d+.0015],[.014,.011,.0039],gold);
   bead([0,mid+.002,ds+d+.0052],[.008,.006,.0025],pearl);
   if(!clutch){
    for(let side of [-1,1]){
     const z=ds+side*d*.67;
     for(let q of [-1,1])put(new T.TorusGeometry(.009,.0018,10,36),gold,[q*w*.54,mid+h+.003,z]);
     tube([[-w*.54,mid+h+.012,z],[-.059,-.041,z],[-.03,-.013,.028*side+.026],[.001,-.009,.027*side+.023],[.042,-.018,.026*side+.027],[.061,-.053,z],[w*.54,mid+h+.012,z]],.0048,ma);
    }
   }else for(let a of [-1,1])bead([a*.005,mid+h+.004,ds],.005,gold)
  }
 }
 const wig=V.coloreFreya;
 if(wig){
  const pink=/rosa/i.test(wig.n);
  for(let node of B.parts.Hair||[])node.traverse(o=>{
   if(!o.isMesh)return;
   const ma=o.material.clone(),geo=o.geometry.clone(),p=geo.attributes.position;
   ma.userData.atelierNome=wig.n;
   ma.color.multiply(pink?new T.Color(1.63,.71,2.38):new T.Color(1.94,2.38,1.96));
   ma.roughness=.384;
   const afterMap=pink?'vec3(1.,.181,.415)':'vec3(1.,.709,.361)';
   ma.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n{float strandL=max(.0,dot(diffuseColor.rgb,vec3(.39,.5,.11)));diffuseColor.rgb=mix(diffuseColor.rgb,'+afterMap+'*(.037+1.32*pow(strandL,.73)),.83);}')};
   ma.customProgramCacheKey=()=>'atelier_fibres_'+pink;
   for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i),w=Math.min(1,Math.max(0,(1.477-y)/.438)),a=w*w*(3-2*w);
    p.setXYZ(i,x*(1+.043*a)+.007*a*Math.sin(y*31+z*13),y+(pink?.067:-.047)*a,z+(z>0?1:-1)*.008*a)
   }
   geo.computeBoundingSphere();
   const item=new T.Mesh(geo,ma);item.userData.propria=!!geo.attributes.skinIndex;group.add(item)
  })
 }
}

function costruisci(gruppo,te,capelli,freya,look){
 const P=stato3(),V=look||P.v,B=freya||corpoG,{W,G}=B,w=freya?{}:pesi(B.pelle,P);
 const aggiungi=(g,m)=>{const x=new T.Mesh(g,m);x.frustumCulled=false;gruppo.add(x);return x};
 const n=B.pelle.geometry.attributes.position.count,R=freya?B.orig.slice():cuoci(B.pelle,w);if(!freya)sorridi(R,P.vsorriso);
 const braccio=i=>W.bs[i]+W.bd[i],piedeW=i=>W.ps[i]+W.pd[i];
 const yA=G.anca[1],yN=G.collo[1],yG=G.ginocchio?G.ginocchio[1]:yA*.53,yC=G.caviglia[1],yS=G.spalla[1],H=yN-yA;
 let cz=0,nz=0;for(let i=0;i<n;i++)if(Math.abs(R[i*3+1]-yA)<.04&&braccio(i)<.2){cz+=R[i*3+2];nz++}cz/=nz||1;
 // Misure regolabili: vita, fianchi, spalle e sedere
 const yVita=yA+H*.42,forma=(o,tot,arm)=>{
  for(let i=0;i<tot;i++){
   const y=o[i*3+1],b=arm?arm(i):0,k=1-Math.min(1,b);
   const f=1+((P.vita-1)*cam(y-yVita,H*.2)+(P.fianchi-1)*cam(y-(yA-.01),H*.32))*k+(P.spalle*.94-1)*cam(y-yS,H*.24);
   o[i*3]*=f;o[i*3+2]=cz+(o[i*3+2]-cz)*(1+(f-1)*.6);
   const z=o[i*3+2];
   if(z<cz&&P.sedere!==1){const x=Math.abs(o[i*3]);o[i*3+2]-=(P.sedere-1)*.085*cam(x-.075,.075)*cam(y-(yA-.015),.095)*liscia(0,.05,cz-z)*k}}};
 if(!freya)forma(R,n,braccio);

 // Punti di riferimento sul corpo già modellato
 let yCav=1e9,yTop=0,yMin=1e9,apice=[0,0,-1e9];
 for(let i=0;i<n;i++){
  const x=R[i*3],y=R[i*3+1],z=R[i*3+2];yTop=Math.max(yTop,y);yMin=Math.min(yMin,y);
  if(braccio(i)<.2){if(Math.abs(x)<.012&&y>yG+.1&&y<yA+.05)yCav=Math.min(yCav,y);if(y>yA+H*.45&&y<yA+H*.9&&z>apice[2])apice=[Math.abs(x),y,z]}}
 if(freya)yCav=.837;else if(yCav>1e8)yCav=yA-.09;
 const yB=apice[1],xB=Math.max(.05,apice[0]);
 // Zone tonde (seno, inguine): la pelle si legge come distanza da un centro interno, mediata per area.
 // Così i dettagli fitti della rete spariscono e resta una curva sola, senza pieghe.
 const idx0=B.pelle.geometry.index.array,sfera=(C,sg,peso)=>{
  const G=B.gruppi,ge=B.gemello,W0=new Float32Array(G),ar=new Float32Array(G),Pg=new Float32Array(G*3);for(let i=0;i<n;i++){const w=braccio(i)>.25?0:peso(R[i*3],R[i*3+1],R[i*3+2]);W0[ge[i]]=w;Pg.set([R[i*3],R[i*3+1],R[i*3+2]],ge[i]*3)}
  for(let t=0;t<idx0.length;t+=3){const a=ge[idx0[t]],b=ge[idx0[t+1]],c=ge[idx0[t+2]];if(!W0[a]&&!W0[b]&&!W0[c])continue;const u=[0,1,2].map(k=>Pg[b*3+k]-Pg[a*3+k]),v=[0,1,2].map(k=>Pg[c*3+k]-Pg[a*3+k]),A=Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]);ar[a]+=A;ar[b]+=A;ar[c]+=A}
  const l=[];for(let g=0;g<G;g++)if(ar[g]){const x=Pg[g*3]-C[0],y=Pg[g*3+1]-C[1],z=Pg[g*3+2]-C[2],q=Math.hypot(x,y,z);l.push([g,x/q,y/q,z/q,q,ar[g]])}
  const nu=new Map(),k2=1/(sg*sg);l.forEach(a=>{if(W0[a[0]]<.01)return;let s=0,t=0;for(const b of l){const c=a[1]*b[1]+a[2]*b[2]+a[3]*b[3];if(c<.6)continue;const w=Math.exp((c-1)*k2)*b[5];s+=w*b[4];t+=w}const q=a[4]+(s/t-a[4])*W0[a[0]];nu.set(a[0],[C[0]+a[1]*q,C[1]+a[2]*q,C[2]+a[3]*q])});
  for(let i=0;i<n;i++){const v=nu.get(ge[i]);if(v)R.set(v,i*3)}};
 if(!freya)[.3245,.436].forEach(u=>{const U=B.pelle.geometry.attributes.uv;let m=9,b=0;for(let i=0;i<n;i++){const d=Math.hypot(U.getX(i)-u,U.getY(i)-.2985);if(d<m){m=d;b=i}}
  const c=[R[b*3],R[b*3+1],R[b*3+2]],C=[c[0]*.9,c[1]+.004,c[2]-.058];for(let q=0;q<2;q++)sfera(C,.3,(x,y,z)=>1-liscia(.05,.085,Math.hypot(x-c[0],y-c[1],(z-c[2])*.8)))});
 if(!freya)for(let q=0;q<2;q++)sfera([0,yCav+.062,cz+.004],.27,(x,y,z)=>(1-liscia(.024,.05,Math.abs(x)))*(1-liscia(.045,.085,y-yCav))*liscia(-.035,-.012,y-yCav)*liscia(-.085,-.05,z-cz));
 const trans=!freya&&P.corpo==="trans",yR=yCav+.03,rilievoIn=trans?P.rilievo:0;
 // Corpo trans: un rilievo morbido sul davanti, che ogni capo aderente segue
 const spingi=new Float32Array(rilievoIn?n:0);
 if(rilievoIn)for(let i=0;i<n;i++){const x=R[i*3],y=R[i*3+1],z=R[i*3+2];if(braccio(i)>.2||z<cz-.03)continue;
  const dy=y-yR,k=Math.exp(-Math.pow(Math.abs(x)/.034,2.8))*Math.exp(-Math.pow(Math.abs(dy)/(dy>0?.052:.036),2.6))*liscia(-.03,.03,z-cz);spingi[i]=k*rilievoIn;R[i*3+2]+=.05*spingi[i];R[i*3+1]-=.014*spingi[i]}

 // Posa: braccia rilassate e piede sul tacco
 const Sc=V.scarpe,sn=Sc?Sc.n:"",plat=/plateau/i.test(sn)?.045:0,bassa=/Baller|Sneak|Mocass|Ciabatt|Pantof|Scarpette/i.test(sn),inclina=!Sc||bassa?0:/spillo/i.test(sn)?.74:plat?.78:/Mary|Stival/i.test(sn)?.5:.62;
 const pol=G.polso||[G.spalla[0]*2.6,yS-.35,0],al=Math.atan2(yS-pol[1],Math.abs(pol[0])-Math.abs(G.spalla[0])),gira=freya?0:P.posa==="ferma"?Math.max(0,Math.min(.62,1.28-al)):.3,lungo=Math.hypot(pol[0]-G.spalla[0],pol[1]-yS,pol[2]-G.spalla[2]);
 const Q=R.slice(),aS=new Float32Array(n),pu=G.punta||[G.caviglia[0],yMin+.02,G.caviglia[2]+.12];
 for(let i=0;i<n;i++){
  [[W.bs[i],1],[W.bd[i],-1]].forEach(([k,l])=>{
   if(k<.001)return;
   const l2=l*B.lato,sx=Math.abs(G.spalla[0])*l2,dx=R[i*3]-sx,dy=R[i*3+1]-yS,dz=R[i*3+2]-G.spalla[2];
   aS[i]=(dx*(Math.abs(pol[0])-Math.abs(G.spalla[0]))*l2+dy*(pol[1]-yS)+dz*(pol[2]-G.spalla[2]))/(lungo*lungo);
   const a=-gira*l2,c=Math.cos(a),s=Math.sin(a),m=liscia(0,1,k);
   Q[i*3]+=(sx+dx*c-dy*s-R[i*3])*m;Q[i*3+1]+=(yS+dx*s+dy*c-R[i*3+1])*m});
  const k=piedeW(i);
  if(inclina&&k>.001){
   const ruota=(y,z,cy,cz2,a)=>[cy+(y-cy)*Math.cos(a)-(z-cz2)*Math.sin(a),cz2+(y-cy)*Math.sin(a)+(z-cz2)*Math.cos(a)];
   let [y,z]=ruota(R[i*3+1],R[i*3+2],yC,G.caviglia[2],inclina);
   const t=W.ts[i]+W.td[i];
   if(t>.001){const [py,pz]=ruota(pu[1],pu[2],yC,G.caviglia[2],inclina),q=ruota(y,z,py,pz,-inclina*.92);y+=(q[0]-y)*t;z+=(q[1]-z)*t}
   const m=liscia(0,1,k);Q[i*3+1]+=(y-R[i*3+1])*m;Q[i*3+2]+=(z-R[i*3+2])*m}}
 const piega=(x,y,z)=>{if(!inclina)return[x,y,z];const ruota=(y,z,cy,c2,a)=>[cy+(y-cy)*Math.cos(a)-(z-c2)*Math.sin(a),c2+(y-cy)*Math.sin(a)+(z-c2)*Math.cos(a)];let q=ruota(y,z,yC,G.caviglia[2],inclina);const t=liscia(pu[2]-.03,pu[2]+.02,z),c=ruota(pu[1],pu[2],yC,G.caviglia[2],inclina),w=ruota(q[0],q[1],c[0],c[1],-inclina*.92);return[x,q[0]+(w[0]-q[0])*t,q[1]+(w[1]-q[1])*t]};
 if(Sc&&!(Sc.k[0]==="sandalo"||/Sandal/i.test(sn))){const zP=pu[2],c=[0,0,0,0];for(let i=0;i<n;i++)if(piedeW(i)>.5&&Math.abs(R[i*3+2]-zP)<.012){const k=R[i*3]>0?0:2;c[k]+=R[i*3];c[k+1]++}
  for(let i=0;i<n;i++)if(piedeW(i)>.5&&R[i*3+2]>zP-.07&&R[i*3+1]-yMin<.09){const z=R[i*3]>0?0:2,cA=c[z]/(c[z+1]||1),k=liscia(zP-.06,zP+.01,R[i*3+2]),q=piega(cA+(R[i*3]-cA)*(1-.3*k),yMin+(R[i*3+1]-yMin)*(1-.27*k)+.004*k,R[i*3+2]-.014*k);for(let c=0;c<3;c++)Q[i*3+c]=q[c]}}
 // Sotto la stoffa il seno è una curva unica
 const vicini=B.vicini||(B.vicini=(()=>{const I=B.pelle.geometry.index.array,v=[...Array(B.gruppi)].map(()=>new Set());for(let t=0;t<I.length;t+=3){const a=B.gemello[I[t]],b=B.gemello[I[t+1]],c=B.gemello[I[t+2]];v[a].add(b).add(c);v[b].add(a).add(c);v[c].add(a).add(b)}return v.map(x=>[...x])})());
 const liscio=(pesoDi,giri)=>{const S=new Float32Array(B.gruppi*3),M=new Float32Array(B.gruppi);for(let i=0;i<n;i++){const g=B.gemello[i];S.set(Q.subarray(i*3,i*3+3),g*3);M[g]=pesoDi(i)}
  const l=[];M.forEach((m,g)=>m>.01&&l.push(g));for(let q=0;q<giri;q++){const C=l.map(g=>{let x=0,y=0,z=0;vicini[g].forEach(k=>{x+=S[k*3];y+=S[k*3+1];z+=S[k*3+2]});const c=vicini[g].length;return[x/c,y/c,z/c]});l.forEach((g,k)=>{for(let c=0;c<3;c++)S[g*3+c]+=(C[k][c]-S[g*3+c])*.6*M[g]})}
  for(let i=0;i<n;i++)if(M[B.gemello[i]]>.01)Q.set(S.subarray(B.gemello[i]*3,B.gemello[i]*3+3),i*3)};
 // Normali unite sulle cuciture
 const idx=B.pelle.geometry.index.array,acc=new Float32Array(B.gruppi*3),N=new Float32Array(n*3);
 for(let t=0;t<idx.length;t+=3){
  const [a,b,c]=[idx[t]*3,idx[t+1]*3,idx[t+2]*3],ux=Q[b]-Q[a],uy=Q[b+1]-Q[a+1],uz=Q[b+2]-Q[a+2],vx=Q[c]-Q[a],vy=Q[c+1]-Q[a+1],vz=Q[c+2]-Q[a+2];
  const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;
  [idx[t],idx[t+1],idx[t+2]].forEach(i=>{const g=B.gemello[i]*3;acc[g]+=x;acc[g+1]+=y;acc[g+2]+=z})}
 for(let i=0;i<n;i++){const g=B.gemello[i]*3,l=Math.hypot(acc[g],acc[g+1],acc[g+2])||1;N[i*3]=acc[g]/l;N[i*3+1]=acc[g+1]/l;N[i*3+2]=acc[g+2]/l}
 // Dentro agli stivali la gamba si ritira appena: pelle e calze non bucano il cuoio
 if(Sc&&(Sc.k[0]==="stivale"||/Stival|Cuissardes/.test(sn))){const al=(/Cuissardes/i.test(sn)?yCav-.07:/Stivaletti|caviglia/i.test(sn)?yC+.095:yG-.075)-.02;for(let i=0;i<n;i++){if(braccio(i)>.2)continue;const k=liscia(al,al-.03,R[i*3+1])*(.004+.006*liscia(yC+.05,yC,R[i*3+1]));if(k)for(let c=0;c<3;c++)Q[i*3+c]-=N[i*3+c]*k}}
 const statico=(m,pos,nor)=>{
  const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(pos,3));
  ["uv","uv1","color"].forEach(k=>{if(m.geometry.attributes[k])g.setAttribute(k,m.geometry.attributes[k].clone())});
  if(m.geometry.index)g.setIndex(m.geometry.index.clone());
  if(nor)g.setAttribute("normal",new T.BufferAttribute(nor,3));else g.computeVertexNormals();
  return g};
 B.l.forEach(m=>{
  const mat=(Array.isArray(m.material)?m.material[0]:m.material).clone();
  if(m===B.pelle){tinge(mat,P.pelle);const c=aggiungi(statico(m,Q.slice(),N),mat);c.userData.fonte=m;gruppo.userData.corpo=c}
  else{if(/brow|lash/i.test(mat.name+m.name))tinge(mat,"#2b1a14");aggiungi(statico(m,cuoci(m,pesi(m,P))),mat).userData.fonte=m}});
 if(capelli)capelli.forEach(m=>{
  const mat=(Array.isArray(m.material)?m.material[0]:m.material).clone(),cp=V.parrucca;
  tinge(mat,cp?(cp.k[1]==="n"?"#17110f":COL[cp.k[1]]||P.chioma):P.chioma);const x=aggiungi(statico(m,cuoci(m,pesi(m,P))),mat);x.userData.fonte=m;x.userData.chioma=1});

 // Capo aderente: segue la pelle e viene tagliato lungo i bordi
 const veste=(fn,off,it,mat,H)=>{
  if(freya&&it&&!["Scarpe","Calze","Accessori"].includes(it.c))off+=it.c==="Lingerie"||it.c==="Costumi"?.003:.0055;
  const tag=new Float32Array(n),tag2=new Float32Array(n).fill(1),tt=it&&te[it.c+"|"+it.n],lato=.13;
  let c=0;for(let i=0;i<n;i++){const v=fn(i,Math.abs(R[i*3]),R[i*3+1],R[i*3+2]);if(v.length){tag[i]=v[0];tag2[i]=v[1]}else tag[i]=v;if(tag[i]>0)c++}
  if(!c)return;
  const pos=new Float32Array(n*3),uv=new Float32Array(n*2),nuovi=[];
  for(let i=0;i<n;i++){
   for(let k=0;k<3;k++)pos[i*3+k]=Q[i*3+k]+N[i*3+k]*off;
   const x=R[i*3],y=R[i*3+1],z=R[i*3+2];
   if(braccio(i)>.5){uv[i*2]=z/lato;uv[i*2+1]=aS[i]*lungo/lato}
   else{const g=y<yCav&&it&&/Pantaloni|Completi/.test(it.c),xx=g?Math.abs(x)-Math.abs(G.anca[0]):x,u=Math.abs(Math.atan2(xx,z-cz))*(g?.075:.14),k=g?0:liscia(yA+.01,yA-.05,y);
    // In basso il disegno passa piatto, davanti e dietro: attorno all'asse si schiaccerebbe
    uv[i*2]=(u+((z>cz?Math.abs(x):Math.PI*.14-Math.abs(x))-u)*k)/lato;uv[i*2+1]=(y-(g?0:liscia(yCav+.05,yCav+.012,y)*Math.max(0,Math.min(.07,cz+.035-z))))/lato}}
  for(let t=0;t<idx.length;t+=3)if((tag[idx[t]]>0||tag[idx[t+1]]>0||tag[idx[t+2]]>0)&&(tag2[idx[t]]>0||tag2[idx[t+1]]>0||tag2[idx[t+2]]>0)&&!(H&&tag[idx[t]]>H&&tag[idx[t+1]]>H&&tag[idx[t+2]]>H))nuovi.push(idx[t],idx[t+1],idx[t+2]);
  const g=new T.BufferGeometry();
  if(freya&&it&&/Top|Abiti|Giacche|Pantaloni|Completi/.test(it.c)){
    for(let i=0;i<n;i++){
      const j=3*i,x=Q[j],y=Q[j+1],z=Q[j+2],k=cam(y-yVita,.069)+.46*cam(y-yA,.054);
      const delta=.0019*k*(1+Math.sin(164*y+11*x+1.6*Math.sin(x*28+z*13)))+.00065*(1+Math.cos(46*x-15*z))*cam(y-yB,.19);
      for(let t=0;t<3;t++)pos[j+t]+=N[j+t]*delta;
    }
  }
  g.setAttribute("position",new T.BufferAttribute(pos,3));g.setAttribute("normal",new T.BufferAttribute(N.slice(),3));
  g.setAttribute("uv",new T.BufferAttribute(uv,2));g.setAttribute("taglio",new T.BufferAttribute(tag,1));g.setAttribute("aT2",new T.BufferAttribute(tag2.map(x=>1-x),1));g.setIndex(nuovi);
  // Pieghe della stoffa: più marcate in vita, sotto al seno e ai gomiti, quasi assenti dove è tesa
  if(it&&it.c&&!["Calze","Scarpe"].includes(it.c)){const pi=new Float32Array(n*3),in3=["Lingerie","Costumi"].includes(it.c)?.25:1;for(let i=0;i<n;i++){const x=R[i*3],y=R[i*3+1],z=R[i*3+2],b=braccio(i);if(b>.5)pi.set([(z*2+x)/.2,aS[i]*lungo/.17+.3,(.35+1.1*cam(aS[i]-.52,.12)+.5*cam(aS[i]-.05,.1))*in3],i*3);else pi.set([Math.atan2(x,z-cz)*.13/.3+.27,y/.27,(.16+.75*cam(y-yVita,.055)+.55*cam(y-(yB-.085),.022)+.45*cam(y-(yA+.01),.05)*(1-cam(x,.05)))*in3],i*3)}g.setAttribute("aPie",new T.BufferAttribute(pi,3))}
  const mm=mat||stoffa(it,tt,true);
  if(mm.userData.gamba){
   // Per la riga dietro e i rinforzi: distanza dall'asse della gamba
   const a=new Float32Array(n*4),K=G.ginocchio||[(G.anca[0]+G.caviglia[0])/2,yG,G.caviglia[2]],asse=(y,k)=>y>K[1]?K[k]+(G.anca[k]-K[k])*Math.min(1,(y-K[1])/(yA-K[1])):G.caviglia[k]+(K[k]-G.caviglia[k])*Math.max(0,(y-yC)/(K[1]-yC));
   for(let i=0;i<n;i++){const x=R[i*3],y=R[i*3+1],z=R[i*3+2],h=y-yMin,f=piedeW(i)>.4;const w2=f?liscia(G.caviglia[2]+.005,G.caviglia[2]+.05,z):0,z1=z-asse(y,2)+.004;
    a[i*4]=Math.abs(x)-Math.abs(asse(y,0));a[i*4+1]=z1+(h-.026-z1)*w2;a[i*4+2]=f?Math.max(liscia(pu[2]+.018,pu[2]+.034,z),liscia(G.caviglia[2]-.004,G.caviglia[2]-.02,z)*(1-liscia(.04,.055,h))):0;a[i*4+3]=y-.85*Math.max(0,z-G.caviglia[2]-.02)*(f?1:0)}
   g.setAttribute("aGam",new T.BufferAttribute(a,4))}
  return aggiungi(g,mm)};
 const tessutoDi=it=>te[it.c+"|"+it.n];
 const fuoriB=i=>(.45-braccio(i))*.25;
 // Zone del corpo: valori positivi dentro il capo
 // Sul fianco resta sempre una fascia: prima il taglio della gamba superava la vita e lì il capo si apriva
 // Cavallo: la pelle qui scende più in basso della riga della gamba, quindi il tassello si misura in larghezza
 const cavallo=(x,y,sg)=>Math.max(y-(yCav-.03+sg*Math.max(0,x-.012)),Math.min((sg>1.5?.019:.0215)-.12*Math.max(0,yCav-.03-y)-x,y-(yCav-.07)));
 const slip=(alto,sgambo)=>(i,x,y)=>[Math.min(alto-y,fuoriB(i)),Math.max(cavallo(x,y,sgambo),y-(alto-(sgambo>1.5?.016:.03)))];
 const fascia=(giu,su)=>(i,x,y)=>Math.min(su-y,y-giu,fuoriB(i));
 const lato3=z=>liscia(cz-.03,cz+.05,z);
 const coppe=(i,x,y,z)=>{const k=lato3(z);return[Math.min(yB-.035+(.08+.03*cam(x-xB,.05))*k-y,fuoriB(i)),y-(yB-.075)]};
 const gambe=(giu,su)=>(i,x,y)=>Math.min(su-y,y-giu,fuoriB(i));
 const manica=fine=>i=>Math.min((braccio(i)-.12)*.25,(fine-aS[i])*lungo,(.5-W.ms[i]-W.md[i])*.2);
 const yMag=yN-.012,spallaCopre=i=>(.75-braccio(i))*.25;

 // Punto della pelle più vicino, per spalline e gioielli
 const sulla=(x,y,avanti,off)=>{let m=1e9,b=-1;for(let i=0;i<n;i++){if(braccio(i)>.35||(avanti?R[i*3+2]<cz:R[i*3+2]>cz))continue;const d=(R[i*3]-x)**2+(R[i*3+1]-y)**2;if(d<m){m=d;b=i}}return b<0?[x,y,cz]:[0,1,2].map(k=>Q[b*3+k]+N[b*3+k]*off)};
 const cima=x=>{let m=-1e9,b=-1;for(let i=0;i<n;i++)if(Math.abs(R[i*3]-x)<.012&&W.testa[i]+W.collo[i]<.35&&R[i*3+1]>m){m=R[i*3+1];b=i}return b<0?[x,yS,cz]:[Q[b*3],Q[b*3+1]+.004,Q[b*3+2]]};
 const filo=(p,r,m)=>aggiungi(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(a=>new T.Vector3(...a))),48,r,8),m);
 const palla=(p,a,b,c,m)=>{const s=aggiungi(new T.SphereGeometry(1,24,16),m);s.position.set(...p);s.scale.set(a,b,c);return s};
 const raggio=new T.Raycaster(),tronco=new T.Mesh(new T.BufferGeometry(),new T.MeshBasicMaterial({side:T.DoubleSide}));
 {const g=tronco.geometry,q=[];for(let t=0;t<idx.length;t+=3)if(braccio(idx[t])<.6&&R[idx[t]*3+1]>yB-.12&&W.testa[idx[t]]<.8)q.push(idx[t],idx[t+1],idx[t+2]);g.setAttribute("position",new T.BufferAttribute(Q,3));g.setIndex(q)}
 // Dall'esterno verso il centro: il primo punto toccato è la pelle
 const tocca=(o,d,off)=>{const v=new T.Vector3(...d).normalize();raggio.set(new T.Vector3(...o).addScaledVector(v,.5),v.clone().negate());const h=raggio.intersectObject(tronco)[0];return h?h.point.addScaledVector(v,off).toArray():null};
 const spalline=(it,su,off,mat)=>[1,-1].forEach(l=>{const x=l*Math.min(.088,xB+.008),c=[x,yB+.02,cz],p=[];const a0=Math.asin(Math.max(-1,Math.min(1,(su-.007-c[1])/.1))),a1=Math.PI-Math.asin(Math.max(-1,Math.min(1,(su-.04-c[1])/.1)));for(let k=0;k<=22;k++){const a=a0+k/22*(a1-a0),h=tocca([x*(1-.1*Math.sin(Math.max(0,a))),c[1],c[2]],[0,Math.sin(a),Math.cos(a)],off+.0005);if(h)p.push(h)}
  if(p.length<8)return;for(let q=0;q<2;q++)for(let k=1;k<p.length-1;k++)for(let z=0;z<3;z++)p[k][z]=(p[k-1][z]+2*p[k][z]+p[k+1][z])/4+(z===1&&k>4&&k<p.length-6?.0002:0);
  const g=new T.TubeGeometry(new T.CatmullRomCurve3(p.map(a=>new T.Vector3(...a))),70,.0034,8);const ms=mat||stoffa({n:'microfibra raso',c:'',k:it.k,da:it},tessutoDi(it));ms.anisotropy=0;aggiungi(g,ms)});

 // Gonna: anelli che avvolgono fianchi e gambe
 const NT=freya?144:96;
 const sezioneCorpo=(y,L=14)=>{
  const r=new Float32Array(NT),segna=(x,z)=>{z-=cz;const a=Math.round((Math.atan2(z,x)/(2*Math.PI)+1)*NT)%NT;r[a]=Math.max(r[a],Math.hypot(x,z))};
  for(let t=0;t<idx.length;t+=3){const v=[idx[t],idx[t+1],idx[t+2]],h=v.map(i=>R[i*3+1]-y);if(h[0]>0&&h[1]>0&&h[2]>0||h[0]<0&&h[1]<0&&h[2]<0||braccio(v[0])>.3)continue;
   const c=[];for(let e=0;e<3;e++){const f=(e+1)%3;if(h[e]*h[f]<0){const k=h[e]/(h[e]-h[f]);c.push([R[v[e]*3]+(R[v[f]*3]-R[v[e]*3])*k,R[v[e]*3+2]+(R[v[f]*3+2]-R[v[e]*3+2])*k])}}
   if(c.length===2)for(let k=0;k<=4;k++)segna(c[0][0]+(c[1][0]-c[0][0])*k/4,c[0][1]+(c[1][1]-c[0][1])*k/4)}
  const o=new Float32Array(NT);
  for(let a=0;a<NT;a++)for(let k=-L;k<=L;k++)o[a]=Math.max(o[a],r[(a+k+NT)%NT]*Math.cos(k/NT*2*Math.PI));
  return o};
 const gonna=(it,su,orlo,o)=>{
  o=o||{};const NY=Math.max(10,Math.round((su-orlo)*(freya?81:42))),pos=[],uv=[],ind=[],tt=tessutoDi(it),lato=.13,yF=yA-.015,fi=sezioneCorpo(yF),off=o.off||.007;
  for(let j=0;j<=NY;j++){
   const y=su+(orlo-su)*j/NY,s=sezioneCorpo(y),h=Math.max(0,yF-y),at=liscia(.004,.055,su-y),s0=at<1?sezioneCorpo(y,2):s;
   for(let a=0;a<=NT;a++){
    const q=a%NT,an=a/NT*2*Math.PI;let r=s[q]*at+s0[q]*(1-at)+off*at+Math.max(it===V.gonna?.0112:0,Math.min(off,.0058))*(1-at)+(it===V.gonna?.004*at:0);
    if(freya&&y>.68&&y<1.17){
      const [rx,back,front]=sezFreya(y),zc=(front+back)*.5,b=(front-back)*.5,cs=Math.cos(an),sn=Math.sin(an);
      let lo=0,hi=.34;
      for(let k=0;k<11;k++){const mid=(lo+hi)*.5;if(Math.abs(mid*cs/rx)**2.4+Math.abs((cz+mid*sn-zc)/b)**2.4<1)lo=mid;else hi=mid}
      r=Math.max(r,hi+off+.006+.012*Math.abs(2*cs*sn));
     }
     if(freya)r+=.003+.0014*Math.cos(8*an+.77*Math.sin(19*y))*liscia(.003,.084,su-y);if(h>0){
     let ideale=fi[q]*(1+(o.flare||0)*h);if(o.sirena)ideale=h<.38?fi[q]*.94:fi[q]*(.94+(h-.38)*1.7);
     r=Math.max(r,ideale+off);if(o.pieghe)r*=1+o.pieghe*Math.sin(an*(o.n||16))*Math.min(1,h/.12)}
    pos.push(Math.cos(an)*r,y,cz+Math.sin(an)*r);uv.push(a/NT*.95/lato,y/lato)}}
  for(let j=0;j<NY;j++)for(let a=0;a<NT;a++){const p=j*(NT+1)+a,q=p+NT+1;ind.push(p,p+1,q,q,p+1,q+1)}
  const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setIndex(ind);g.computeVertexNormals();
  {const pi=[];for(let j=0;j<=NY;j++)for(let a=0;a<=NT;a++){const y=su+(orlo-su)*j/NY;pi.push(a/NT*3,y/.3,(o.flare?.5:.32)*(.45+.55*cam(su-y-.07,.09)))}g.setAttribute("aPie",new T.Float32BufferAttribute(pi,3))}
  const no=g.attributes.normal;for(let j=0;j<=NY;j++){const p=j*(NT+1),q=p+NT,v=new T.Vector3(no.getX(p)+no.getX(q),no.getY(p)+no.getY(q),no.getZ(p)+no.getZ(q)).normalize();no.setXYZ(p,v.x,v.y,v.z);no.setXYZ(q,v.x,v.y,v.z)}
  const x=aggiungi(g,stoffa(it,tt));x.userData.gonna={nt:NT,ny:NY,tiene:o.sirena?.09:!o.flare?.14:o.flare<.4?.05:.012};return x};
 const orloMini=yCav-.075,orloMidi=yG-.12,orloLungo=yC+.03;
 const chiudi=(it,su,off)=>{const m=it.n;if(/maniche lunghe/.test(m))veste(manica(.96),off,it);else if(/sbuffo/.test(m))veste(manica(.32),off+.012,it);else if(/spalle scoperte/.test(m))veste(i=>Math.min(manica(.3)(i),(aS[i]-.08)*lungo),off+.004,it);else if(!/senza spalline/.test(m))spalline(it,su,off+.002)};
 const bustoFn=(giu,su)=>(i,x,y,z)=>Math.min(su-.03+(.03+.028*cam(x-xB,.05))*lato3(z)-y,y-giu,fuoriB(i));

 // Intimo base, sempre presente quando non c'è altro intimo
// Intimo facoltativo
 if(freya){
  const inner=(fn,item)=>{
    const col=item?tinta(item,te[item.c+'|'+item.n]):P.coordinato==='B'?'#d8b792':'#41182b';
    const ma=new T.MeshPhysicalMaterial({color:col,roughness:.5,side:T.DoubleSide});
    ma.color.multiplyScalar(.84);ma.userData.atelierNome='Fodera';taglioSolo(ma,true);
    veste(fn,.0016,null,ma)
  };
  if(V.top||V.abito?.c==="Completi"||V.intimo&&!/Slip|Perizoma/i.test(V.intimo.n)){
    inner((i,x,y,z)=>Math.min(yB+.058-y,y-yB+.078,fuoriB(i)),V.intimo||V.top||V.abito)
  }
  if(V.gonna?.c==='Pantaloni'||V.abito||V.intimo&&!/Reggiseno|Bralette/i.test(V.intimo.n)){
    inner((i,x,y)=>Math.min(yA+.058-y,y-yCav+.016-Math.min(.073,Math.max(0,x-.026)*.75),fuoriB(i)),V.intimo||V.gonna||V.abito)
  }
 }


const I=V.intimo;
const haSopra=I&&!/Slip|Perizoma/.test(I.n),
      haSotto=I&&!/Reggiseno|Bralette/.test(I.n);
 if(I){
  const m=I.n,f=I.k[0];
  if(/Babydoll|Sottoveste/.test(m)){veste(slip(yA+.03,1.1),.002,I);veste(bustoFn(yA+.06,yB+.05),.005,I);const g=gonna(I,yVita,orloMini,{flare:1.1,pieghe:.03,off:.01});g.material.transparent=true;g.material.opacity=.66;spalline(I,yB+.05,.005)}
  else if(/Corsetto/.test(m)){veste(bustoFn(yA+.075,yB+.045),.006,I);veste(slip(yA+.02,1.2),.002,I);const b=new T.MeshStandardMaterial({color:"#f7e9ee"});for(let k=0;k<6;k++){const y=yVita-.03+k*(yB-yVita)/7;filo([sulla(-.016,y,true,.009),sulla(.016,y+.018,true,.009)],.0014,b);filo([sulla(.016,y,true,.009),sulla(-.016,y+.018,true,.009)],.0014,b)}}
  else if(/Body|intero/.test(m)||f==="body"){veste((i,x,y,z)=>Math.min(yB-.02+(.065+.03*cam(x-xB,.05))*lato3(z)-y,cavallo(x,y,1.25),fuoriB(i)),.0025,I);if(!/senza spalline/.test(m))spalline(I,yB+.05,.003)}
  else{
   if(haSotto)veste(slip(/Reggicalze/.test(m)?yA+.02:yA+.03,/Perizoma/.test(m)?1.6:1.15),.0022,I);
   if(haSopra){if(m!=="Completo avorio in raso")veste(coppe,.003,I);if(!/senza spalline/.test(m))spalline(I,yB+.055,.003)}
   if(/Reggicalze/.test(m)){veste(fascia(yA+.055,yA+.105),.004,I);[1,-1].forEach(l=>[true,false].forEach(a=>filo([sulla(l*.1,yA+.06,a,.005),sulla(l*.115,yCav+.02,a,.006),sulla(l*.11,yCav-.1,a,.005)],.0026,stoffa(I,tessutoDi(I)))))}}}
 const C=V.calze;
 if(C){
  const m=C.n,co=/Collant|Bodystocking/.test(m)||C.k[0]==="collant",su=co?yA+.05:/Calzettoni/.test(m)?yG-.02:/Scaldam/.test(m)?yG-.03:/Calzini/.test(m)?yC+.06:yCav-.1;
  const mat=stoffa(C,tessutoDi(C),true);
  veste(co?(i,x,y)=>Math.min(su-y,fuoriB(i)):gambe(/Scaldam/.test(m)?yC+.02:-9,su),/Scaldam/.test(m)?.008:.0018,C,mat);
  if(!co&&!TS.opaca(C)&&!/Calzini/.test(m)){const z={n:"Balza in pizzo",c:"Calze",k:[C.k[0],C.k[1],"z"],da:C};if(TS.tipo(C)!=="rete")veste(gambe(su-.075,su),.0026,z,stoffa(z,tessutoDi(C),true));veste((i,x,y)=>y-(su-.0075),.0044,C,stoffa({n:"microfibra raso",c:"",k:C.k,da:C},tessutoDi(C),.0085),.0085)}
  else if(!co&&!/Scaldam/.test(m))veste(gambe(su-.028,su),.0036,C)}
 const D=V.gonna;
 if(D){
  const m=D.n,f=D.k[0];
  if(D.c==="Pantaloni")veste(gambe(/Shorts/i.test(m)?yCav-.05:yC+.01,yA+.09),/ampi|palazzo/i.test(m)?.016:.005,D);
  else if(f==="tutu"||/tulle|Tutù/i.test(m)){[0,1,2].forEach(k=>{const g=gonna(D,yA+.09-k*.008,orloMini-.03+k*.025,{flare:3.4+k*.7,pieghe:.07,n:22+k*3,off:.008+k*.004});g.material.transparent=true;g.material.opacity=.6;g.material.depthWrite=false})}
  else{const or=/lunga/i.test(m)||f==="lunga"?orloLungo:/midi/i.test(m)?orloMidi:f==="matita"?orloMidi+.06:orloMini;gonna(D,yA+.1,or,{flare:f==="matita"?0:or<yG?.45:/pieghe/.test(m)||f==="pieghe"?2.2:f==="ruota"?1.9:.7,pieghe:/pieghe/.test(m)||f==="pieghe"?.05:f==="ruota"?.03:0,n:/pieghe/.test(m)||f==="pieghe"?28:12})}}
 const O=V.top;
 if(O){
  const m=O.n,f=O.k[0],alto=["camicia","maglia","tee"].includes(f)&&!/senza spalline|spalle scoperte/.test(m),giu=/Body/.test(m)?0:/Crop/.test(m)||f==="bardot"?yB-.115:yA+.085;
  if(alto){veste((i,x,y)=>Math.min(yMag-y,y-giu,spallaCopre(i)),.008,O);veste(manica(f==="tee"?.3:.95),.008,O)}
  else if(!giu){veste((i,x,y,z)=>Math.min(yB+.05*lato3(z)-y,cavallo(x,y,1.1),fuoriB(i)),.004,O);chiudi(O,yB+.05,.004)}
  else{veste(bustoFn(giu,yB+.05),f==="corset"?.007:.0045,O);chiudi(O,yB+.05,.0045)}}
 const A=V.abito;
 if(A){
  const m=A.n,f=A.k[0];
  if(A.c==="Completi"){
   if(/Tuta aderente/.test(m)){veste((i,x,y)=>Math.min(yMag-y,y-yC,spallaCopre(i)),.004,A);veste(manica(.96),.004,A)}
   else if(/gonna|Tutina/.test(m)||!/Tuta|pantaloni|shorts|Salopette/i.test(m)){veste(bustoFn(yB-.11,yB+.05),.0045,A);chiudi(A,yB+.05,.0045);gonna(A,yA+.1,orloMini,{flare:.6})}
   else{veste(bustoFn(yCav-.03,yB+.05),.005,A);chiudi(A,yB+.05,.005);veste(gambe(/shorts/i.test(m)?yCav-.05:yC+.01,yA),.0055,A)}
  }else{
   const stretto=/aderente|maglia/i.test(m)||f==="tubino",or=/lungo|da sera|da ballo|da sposa/i.test(m)||f==="gala"||f==="sirena"?orloLungo:/midi/i.test(m)?orloMidi:/Slip/.test(m)?orloMini-.05:orloMini;
   if(!freya)veste(bustoFn(yA+.02,yB+.05),.005,A);chiudi(A,freya?1.289:yB+.05,.005);
   if(!freya)gonna(A,yA+.06,or,{off:.0065,flare:stretto?0:f==="slip"?.25:or===orloLungo?.55:or===orloMidi?.5:1.5,sirena:f==="sirena",pieghe:stretto||f==="slip"?0:.02,n:13})}}
 const K=V.giacca;
 if(K){const ap=(x,z)=>z>cz?(x-.035)*1:1;const lunga=/Vestaglia|Kimono|Cappotto|Trench/.test(K.n);
  veste((i,x,y,z)=>Math.min(yMag-y,y-(lunga?yA-.02:yVita-.02),spallaCopre(i),ap(x,z)),.014,K);if(!/Gilet/.test(K.n))veste(manica(.95),.013,K)}
 if(V.vita)veste(fascia(yVita-.02,yVita+.018),.01,V.vita);
 if(V.mani)veste(i=>Math.min((braccio(i)-.5)*.3,(aS[i]-.52)*lungo),.0022,V.mani);

 // Scarpe
 let suolo=1e9;for(let i=0;i<n;i++)if(piedeW(i)>.3)suolo=Math.min(suolo,Q[i*3+1]);
 if(Sc){
  const stivale=Sc.k[0]==="stivale"||/Stival|Cuissardes/.test(sn),sandalo=Sc.k[0]==="sandalo"||/Sandal/i.test(sn),snk=/Sneak/i.test(sn),zC=G.caviglia[2],zP=pu[2],aPunta=/spillo|D.collet|Scarpe a/i.test(sn)&&!plat||stivale;
  const mat=()=>stoffa(Sc,tessutoDi(Sc),true),spess=snk?.02:.004;
  suolo-=spess+plat;
  if(/Mary|cinturino|listini/i.test(sn)||sandalo)veste((i,x,y)=>y-(yC+.004),.0036,Sc,stoffa(Sc,tessutoDi(Sc),.011),.011);
  [1,-1].forEach(l=>{
   const tr=[];let z0=1e9,z1=-1e9;for(let t=0;t<idx.length;t+=3)if([0,1,2].every(k=>piedeW(idx[t+k])>.25&&R[idx[t+k]*3]*l>0)){tr.push(t);for(let k=0;k<3;k++){const i=idx[t+k]*3;if(R[i+1]-yMin<.05){z0=Math.min(z0,R[i+2]);z1=Math.max(z1,R[i+2])}}}
   if(!tr.length)return;
   const KK=88,NA=60,CH=.018,est=sandalo?.008:aPunta?.03:.012,zA=zP+.004,zz0=z0-(stivale?.002:.0085),zz1=z1+est,cen=[],rag=[],spo=[],zeta=[];
   const taglioZ=z=>{const p=[];tr.forEach(t=>{const v=[idx[t]*3,idx[t+1]*3,idx[t+2]*3],h=v.map(i=>R[i+2]-z);for(let e=0;e<3;e++){const f=(e+1)%3;if(h[e]*h[f]<0){const k=h[e]/(h[e]-h[f]);p.push([R[v[e]]+(R[v[f]]-R[v[e]])*k,R[v[e]+1]+(R[v[f]+1]-R[v[e]+1])*k-yMin])}}});return p.filter(q=>q[1]<.115)};
   const giroR=(p,c)=>{const r=new Float32Array(NA),o=new Float32Array(NA);p.forEach(([x,y])=>{const a=Math.round((Math.atan2(y-CH,x-c)/(2*Math.PI)+1)*NA)%NA;r[a]=Math.max(r[a],Math.hypot(x-c,y-CH))});for(let a=0;a<NA;a++)for(let k=-15;k<=15;k++)o[a]=Math.max(o[a],r[(a+k+NA)%NA]*Math.cos(k/NA*2*Math.PI));return o};
   const mezzo=p=>{let a=1e9,b=-1e9;p.forEach(([x,y])=>{if(y<.045){a=Math.min(a,x);b=Math.max(b,x)}});return a>b?null:(a+b)/2};
   const pA=taglioZ(zA),cA=mezzo(pA),rA=giroR(pA,cA),cT=mezzo(taglioZ(z1-.022))??cA;
   for(let k=0;k<=KK;k++){const z=zz0+(zz1-zz0)*(.5-.5*Math.cos(Math.PI*k/KK)),s=liscia(0,1,0)+Math.max(0,(z-zA)/(zz1-zA));zeta.push(z);
    if(s>0){const w=aPunta?Math.pow(Math.max(0,1-Math.pow(s,1.75)),.82):Math.pow(Math.max(0,1-Math.pow(s,2.7)),.55),h=1-(aPunta?.62:.45)*s;cen.push(cA+(cT-cA)*Math.min(1,s*1.25));const o=[];rA.forEach((q,a)=>{const an=a/NA*2*Math.PI,c=Math.sin(an);o.push(Math.cos(an)*q*w,c>0?c*q*h*Math.pow(w,.42):c*q*Math.pow(w,.3))});rag.push(o);spo.push(Math.min(1,w*2.2))}
    else{const zc=Math.max(z0+.012,z),p=taglioZ(zc),c=mezzo(p)??cA,o=giroR(p,c),f=z<zc?Math.sqrt(Math.max(0,1-((zc-z)/(zc-zz0))**2)):1;cen.push(c);const u=[];o.forEach((q,a)=>{const an=a/NA*2*Math.PI;u.push(Math.cos(an)*q*f,Math.sin(an)*q)});rag.push(u);spo.push(Math.max(.15,f))}}
   for(let q=0;q<11;q++)for(let k=1;k<KK;k++){cen[k]=(cen[k-1]+2*cen[k]+cen[k+1])/4;for(let a=0;a<NA*2;a++)rag[k][a]=(rag[k-1][a]+2*rag[k][a]+rag[k+1][a])/4;const o=rag[k].slice(),M=NA*2;for(let a=0;a<M;a++)rag[k][a]=(o[(a+M-2)%M]+2*o[a]+o[(a+2)%M])/4}
   const forma=(off,giu,ext)=>{const pos=[],uv=[],tg=[],ind=[];for(let k=0;k<=KK;k++)for(let a=0;a<=NA;a++){const q=a%NA,X=rag[k][q*2],Y=rag[k][q*2+1],an=a/NA*2*Math.PI,e=off*spo[k],x=cen[k]+X+Math.cos(an)*e;let h=Math.max(-spess,CH+Y+Math.sin(an)*e);const z=zeta[k];
     pos.push(...piega(x,yMin+h,z));uv.push(a/NA*.24/.13,z/.13);
     let t;if(ext)t=giu-h;else if(sandalo)t=h<.0?.01:Math.max(.0095-Math.abs(z-(zP+.006)-.16*(x-cA)*l)*.9,/listini/i.test(sn)?.005-Math.abs(z-(zP-.03)+.3*(x-cA)*l)*.8:-1,z<zC+.02?Math.min(.052-h,.01):-1);
     else{const lim=stivale?.075:(snk?.062:.03)+.02*liscia(zC+.01,zC-.045,z)+.1*liscia(zP-(aPunta?.02:.036),zP+(aPunta?.05:.034),z);t=lim-h}tg.push(t)}
    for(let k=0;k<KK;k++)for(let a=0;a<NA;a++){const p=k*(NA+1)+a,q=p+NA+1;ind.push(p,p+1,q,q,p+1,q+1)}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setAttribute("taglio",new T.Float32BufferAttribute(tg,1));g.setIndex(ind);g.computeVertexNormals();
    const no=g.attributes.normal;for(let k=0;k<=KK;k++){const p=k*(NA+1),q=p+NA,v=new T.Vector3(no.getX(p)+no.getX(q),no.getY(p)+no.getY(q),no.getZ(p)+no.getZ(q)).normalize();no.setXYZ(p,v.x,v.y,v.z);no.setXYZ(q,v.x,v.y,v.z)}return g};
   if(!stivale)aggiungi(forma(.0044,0,false),mat());
   else{
    // Piani di taglio che ruotano dal collo del piede al polpaccio: tomaia e gambale sono un pezzo unico
    const alto=/Cuissardes/i.test(sn)?yCav-.07:/Stivaletti|caviglia/i.test(sn)?yC+.095:yG-.075,tl=[];for(let t=0;t<idx.length;t+=3)if([0,1,2].every(k=>R[idx[t+k]*3]*l>0&&braccio(idx[t+k])<.2)&&R[idx[t]*3+1]<alto+.06)tl.push(t);
    const taglia3=(oy,oz,ny,nz)=>{const p=[];tl.forEach(t=>{const v=[idx[t]*3,idx[t+1]*3,idx[t+2]*3],h=v.map(i=>(R[i+1]-oy)*ny+(R[i+2]-oz)*nz);for(let e=0;e<3;e++){const f=(e+1)%3;if(h[e]*h[f]<0){const k=h[e]/(h[e]-h[f]),c=[0,1,2].map(q=>R[v[e]+q]+(R[v[f]+q]-R[v[e]+q])*k);p.push(c)}}});return p};
    const yp=yMin+.098;let zp=-9;taglia3(yp,0,1,0).forEach(c=>{if(Math.abs(c[2]-zC)<.09)zp=Math.max(zp,c[2])});zp+=.027;
    const NB=44,AN=[],agg=(p,vy,vz,c0)=>{// p: punti 3D del taglio; asse v nel piano
     if(p.length<6)return;let a=1e9,b=-1e9,u=1e9,w=-1e9;p.forEach(c=>{const v=c[1]*vy+c[2]*vz;a=Math.min(a,c[0]);b=Math.max(b,c[0]);u=Math.min(u,v);w=Math.max(w,v)});const mx=(a+b)/2,mv=(u+w)/2,r=new Float32Array(NB);
     p.forEach(c=>{const x=c[0]-mx,v=c[1]*vy+c[2]*vz-mv,q=Math.round((Math.atan2(v,x)/(2*Math.PI)+1)*NB)%NB;r[q]=Math.max(r[q],Math.hypot(x,v))});
     const o=[];for(let q=0;q<NB;q++){let m=0;for(let k=-9;k<=9;k++)m=Math.max(m,r[(q+k+NB)%NB]*Math.cos(k/NB*2*Math.PI));const an=q/NB*2*Math.PI;o.push(Math.cos(an)*m,Math.sin(an)*m)}
     AN.push({mx,mv,vy,vz,o,...c0})};
    // Davanti: si riusano le sezioni della forma, dalla punta fino al collo del piede
    for(let k=KK;k>=0;k--){if(zeta[k]<zp-.004)break;const o=[];for(let q=0;q<NB;q++){const f=q/NB*NA,a=Math.floor(f)%NA,b=(a+1)%NA,m=f-Math.floor(f);o.push(rag[k][a*2]*(1-m)+rag[k][b*2]*m,rag[k][a*2+1]*(1-m)+rag[k][b*2+1]*m)}AN.push({mx:cen[k],mv:yMin+CH,vy:1,vz:0,o,n0:zeta[k],s:spo[k],pie:1})}
    for(let k=0;k<=22;k++){const f=k/22*Math.PI/2,vy=Math.cos(f),vz=Math.sin(f),p=taglia3(yp,zp,-vz,vy).filter(c=>{const t=(c[1]-yp)*vy+(c[2]-zp)*vz;return t<-.006&&t>-.19});agg(p,vy,vz,{n0:-yp*vz+zp*vy,s:1,pie:1})}
    const NV=Math.round((alto-yp)/.012);for(let k=1;k<=NV;k++){const y=yp+(alto-yp)*k/NV;agg(taglia3(y,0,1,0),0,1,{n0:-y,s:1,pie:0,y})}
    for(let q=0;q<4;q++)for(let k=1;k<AN.length-1;k++){const A=AN[k-1],B1=AN[k],C=AN[k+1];if(A.vy===C.vy){B1.mx=(A.mx+2*B1.mx+C.mx)/4;B1.mv=(A.mv+2*B1.mv+C.mv)/4}for(let e=0;e<NB*2;e++)B1.o[e]=(A.o[e]+2*B1.o[e]+C.o[e])/4}
    AN.forEach(a=>{for(let q=0;q<2;q++){const o=a.o.slice(),M=NB*2;for(let e=0;e<M;e++)a.o[e]=(o[(e+M-2)%M]+2*o[e]+o[(e+2)%M])/4}});
    // Orlo con spessore: il cuoio risvolta verso l'interno
    {const u=AN[AN.length-1];AN.push({...u,ex:.0004},{...u,ex:-.0016},{...u,ex:-.003,n0:u.n0+.012,y:u.y-.012})}
    // Quanto pesa il piede a ogni altezza: il cuoio si piega come la caviglia
    const pf=y=>1-liscia(yC-.012,yC+.052,y),pos=[],uv=[],tg=[],ind=[];let lun=0,pre=null;
    AN.forEach((a,k)=>{const largo=a.pie?.0044:.0084+.0036*liscia(yp+.05,alto,a.y),y0=a.pie?0:a.y,c=[a.mx,a.mv*a.vy-a.n0*a.vz,a.mv*a.vz+a.n0*a.vy];if(pre)lun+=Math.hypot(c[1]-pre[1],c[2]-pre[2]);pre=c;
     for(let q=0;q<=NB;q++){const e=(q%NB)*2,an=q/NB*2*Math.PI;let of=largo*a.s+(a.ex||0)+(a.pie?.0035*liscia(.05,.6,a.vz)*liscia(.2,-.8,Math.sin(an)):0);
      // Pieghe morbide sul collo del piede e alla caviglia
      const h0=a.pie?0:a.y-yp;if(!a.pie||a.vz>.35)of+=.0016*Math.sin((lun*150)+1.6*Math.cos(an))*(1-liscia(.02,.12,h0))*liscia(-.9,.4,Math.sin(an));
      const x=a.mx+a.o[e]+Math.cos(an)*of,v=a.mv+a.o[e+1]+Math.sin(an)*of;let y=v*a.vy-a.n0*a.vz,z=v*a.vz+a.n0*a.vy;if(a.pie)y=Math.max(y,yMin-spess);
      const w=pf(y),b=piega(x,y,z);pos.push(x,y+(b[1]-y)*w,z+(b[2]-z)*w);uv.push(q/NB*.32/.13,lun/.13);tg.push(a.pie?.05:alto-a.y+.006)}});
    const LR=NB+1;
    // Attorno alla caviglia, dopo la piega del tacco, si distende la superficie: niente grinze che si bucano
    {const nF=AN.findIndex(a=>!a.pie||a.vz>.001),M=AN.map((a,k)=>k<nF?liscia(nF-10,nF,k):a.pie?1:1-liscia(.05,.1,a.y-yp));for(let q=0;q<14;q++){const c=pos.slice();for(let k=1;k<AN.length-1;k++)if(M[k]>.01)for(let e=0;e<LR;e++){const i=(k*LR+e)*3,f=liscia(-.15,.65,Math.sin(e/NB*2*Math.PI));for(let z=0;z<3;z++)pos[i+z]+=((c[i-LR*3+z]+c[i+LR*3+z])/2-c[i+z])*.6*M[k]*f*liscia(AN.length-4,AN.length-10,k)}}}
    for(let k=0;k<AN.length-1;k++)for(let q=0;q<NB;q++){const p=k*LR+q,u=p+LR;ind.push(p,p+1,u,u,p+1,u+1)}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setAttribute("taglio",new T.Float32BufferAttribute(tg,1));g.setIndex(ind);g.computeVertexNormals();
    const no=g.attributes.normal;for(let k=0;k<AN.length;k++){const p=k*LR,q=p+NB,v=new T.Vector3(no.getX(p)+no.getX(q),no.getY(p)+no.getY(q),no.getZ(p)+no.getZ(q)).normalize();no.setXYZ(p,v.x,v.y,v.z);no.setXYZ(q,v.x,v.y,v.z)}
    if(alto>yG)gruppo.userData.gambale=.0125;aggiungi(g,mat()).userData.morbido=true;}
   const ms=stoffa({n:"",c:"",k:["","n","-"]},null,true);ms.color.set(snk?"#f7f3ee":"#2b1a16");ms.roughness=.45;aggiungi(forma(.0054,snk?.012:.0,true),ms);
   {const pos=[],uv=[],ind=[];if(!stivale)for(let k=1;k<=KK;k++){const m=k-1;for(let a=0;a<=4;a++){const x=cen[k]+(rag[k][0]*(1-a/4)+rag[k][NA]*a/4)*(sandalo?.985:.9);pos.push(...piega(x,yMin-(sandalo?.0012:-.0006),zeta[k]));uv.push(x/.13,zeta[k]/.13)}if(k<KK)for(let a=0;a<4;a++){const p=m*5+a,q=p+5;ind.push(p,q,p+1,p+1,q,q+1)}}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));if(!stivale){g.setIndex(ind);g.computeVertexNormals();aggiungi(g,stoffa({n:"in pelle",c:"Scarpe",k:["","s","-"]},null))}}
   // Tacco
   if(inclina&&!/Zepp/i.test(sn)){const k=zeta.findIndex(z=>z>z0+.026),lar=/largo/.test(sn)?.016:/spillo/i.test(sn)||aPunta&&!stivale?.0045:plat?.0085:.011,q=piega(cen[k],yMin-.002,zeta[k]),a=q[1]-suolo,larT=Math.min(.024,Math.max(lar*1.25,.021)),g=new T.CylinderGeometry(1,1,a,28,18),p=g.attributes.position,in0=Math.tan(inclina)*.5;
    for(let i=0;i<p.count;i++){const t=.5-p.getY(i)/a,ra=lar+(larT-lar)*Math.pow(Math.max(0,1-t),2.3),x=p.getX(i)*ra,z=p.getZ(i)*ra;p.setXYZ(i,x,p.getY(i)+(t<.08?-z*in0*(1-t/.08)*1.6+.004:0),z-.012*Math.sin(t*Math.PI*.5)+.004)}
    g.computeVertexNormals();const h=aggiungi(g,stoffa(Sc,tessutoDi(Sc)));h.position.set(q[0],suolo+a/2,q[2])}
   // Plateau: una zeppa piena sotto l'avampiede
   if(plat||/Zepp/i.test(sn)){const da=plat?zP-.062:z0-.002,D=[],S=[],LV=9,pos=[],ind=[];
    for(let k=0;k<=KK;k++){if(zeta[k]<da)continue;const u=(zeta[k]-da)/.05,w=u<1?Math.sqrt(1-(1-u)**2):1;D.push([cen[k]+(rag[k][0]+.004*spo[k])*w,zeta[k]]);S.unshift([cen[k]+(rag[k][NA]-.004*spo[k])*w,zeta[k]])}
    const gi=new T.CatmullRomCurve3([...D,...S].filter((q,i,l)=>!i||Math.hypot(q[0]-l[i-1][0],q[1]-l[i-1][1])>.0025).map(q=>new T.Vector3(q[0],0,q[1])),true,"centripetal").getSpacedPoints(110).slice(0,110),an=gi.map(q=>[q.x,q.z]),M=an.length,mx=an.reduce((q,x)=>q+x[0],0)/M,mz=(da+zz1)/2;
    for(let v=0;v<=LV;v++)an.concat([an[0]]).forEach(([x,z])=>{const t=v/LV,q=piega(x,yMin-.002,z),r=1-.05*Math.pow(t,3)-.012*Math.sin(t*Math.PI),su=suolo+(plat?.016:.005)*liscia(zP+.02,zz1,z);pos.push(mx+(q[0]-mx)*r,q[1]+.003+(su-q[1]-.003)*t,q[2]+(mz-z)*(1-r))});
    for(let v=0;v<LV;v++)for(let a=0;a<M;a++){const p=v*(M+1)+a,q=p+M+1;ind.push(p,q,p+1,p+1,q,q+1)}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(pos.flatMap((_,i)=>i%3===0?[pos[i+2]/.13,pos[i+1]/.13]:[]),2));g.setIndex(ind);g.computeVertexNormals();aggiungi(g,stoffa(Sc,tessutoDi(Sc)))}
  })}

 // Trucco e gioielli
 const oro=x=>RL.metallo(T,x&&"gz".includes(x.k[1])||x&&/argent/i.test(x.n)),gemma=(p,a,b,c,col)=>{const s=aggiungi(RL.brillante(T),RL.pietra(T,col));s.position.set(...p);s.rotation.x=Math.PI/2;s.scale.set(a,c,b);return s};
 const Z=V.collo;
 if(Z){
  if(Z.k[0]==="choker"){
   // Nastro alla base della gola, più basso davanti: si appoggia tutto attorno al collo
   const M=72,pos=[],uv=[],ind=[],zN=G.collo[2],giro=[[],[]];for(let k=0;k<M;k++){const a=k/M*2*Math.PI,f=.5+.5*Math.cos(a);[0,1].forEach(t=>giro[t].push(tocca([0,yN+.006-.06*Math.pow(f,1.2)+t*.018,zN+.008],[Math.sin(a),0,Math.cos(a)],.0022)||[0,yN,zN]))}
   giro.forEach(l=>{for(let q=0;q<4;q++)for(let k=0;k<M;k++){const a=l[(k+M-1)%M],b=l[(k+1)%M];for(let z=0;z<3;z+=2)l[k][z]=(a[z]+2*l[k][z]+b[z])/4}});
   for(let k=0;k<=M;k++)[0,1].forEach(t=>{pos.push(...giro[t][k%M]);uv.push(k/M*.3/.13,t*.019/.13)});for(let k=0;k<M;k++){const p=k*2;ind.push(p,p+2,p+1,p+1,p+2,p+3)}
   const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setIndex(ind);g.computeVertexNormals();aggiungi(g,stoffa(Z,tessutoDi(Z))).userData.morbido=true;
   const cd=giro[0][0];gemma([cd[0],cd[1]-.006,cd[2]+.003],.0038,.0055,.0032,"#eef4fa");palla([cd[0],cd[1]+.0012,cd[2]+.0022],.0016,.0016,.0016,oro(Z))}
  else{const giro=[],zN=G.collo[2];for(let k=0;k<44;k++){const a=k/44*2*Math.PI,f=.5+.5*Math.cos(a),h=tocca([0,yN+.022-.075*Math.pow(f,1.5),zN+.008],[Math.sin(a),0,Math.cos(a)],Z.k[0]==="perle"?.0042:.0014);if(h)giro.push(h)}
   for(let q=0;q<3;q++)giro.forEach((x,k)=>{const a=giro[(k+giro.length-1)%giro.length],b=giro[(k+1)%giro.length];for(let z=0;z<3;z++)x[z]=(a[z]+2*x[z]+b[z])/4});
   if(Z.k[0]==="perle"){const cu=new T.CatmullRomCurve3(giro.map(a=>new T.Vector3(...a)),true),m=RL.perla(T),np=Math.floor(cu.getLength()/.0088);for(let k=0;k<np;k++){const q=cu.getPointAt(k/np),g=.0043+.0006*Math.cos(k/np*2*Math.PI);palla([q.x,q.y,q.z],g,g*.97,g,m)}}
   else{aggiungi(RL.catena(T,giro),oro(Z)).userData.morbido=true;const c=giro[0].slice();c[1]-=.0105;c[2]+=.0035;
    // Pendente: brillante nel castone, con quattro griffe
    gemma(c,.0052,.0052,.0044,COL[Z.k[1]]||"#f3a6c4");const m=oro(Z),an=aggiungi(new T.TorusGeometry(.0054,.0007,10,36),m);an.position.set(c[0],c[1],c[2]-.0006);an.geometry.type="SphereGeometry";[0,1,2,3].forEach(k=>{const a=k*Math.PI/2+.785;palla([c[0]+Math.cos(a)*.0051,c[1]+Math.sin(a)*.0051,c[2]+.0008],.0008,.0008,.0012,m)});const an2=aggiungi(new T.TorusGeometry(.0017,.0005,8,20),m);an2.position.set(c[0],c[1]+.0074,c[2]-.0008);an2.rotation.y=1.2;an2.geometry.type="SphereGeometry"}}}
 if(V.orecchini){let m=[0,0,0];const yO=G.testa?G.testa[1]+.03:yTop-.13;for(let i=0;i<n;i++)if(W.testa[i]>.6&&Math.abs(R[i*3+1]-yO)<.02&&R[i*3]>m[0])m=[R[i*3],R[i*3+1],R[i*3+2]];
  if(m[0])[1,-1].forEach(l=>{
   const E=V.orecchini,o=oro(E),x=l*(m[0]+.0022),y=m[1]-.012,z=m[2],soli=(g,p,ry)=>{const s=aggiungi(g,o);s.position.set(...p);if(ry)s.rotation.y=ry;g.type="SphereGeometry";return s},col=COL[E.k[1]]||"#d9b06a",lat=(p,a,c)=>{const s=gemma(p,a,a,a*.85,c);s.rotation.set(0,0,-l*Math.PI/2);return s};
   if(/cerch|hoop|anell/i.test(E.n))soli(new T.TorusGeometry(.017,.0011,12,64),[x+l*.001,y-.017,z],Math.PI/2);
   else if(/perl/i.test(E.n)){palla([x,y,z],.0045,.0045,.0045,RL.perla(T));if(!/punt|bottone/i.test(E.n)){soli(new T.CylinderGeometry(.00035,.00035,.012,8),[x,y-.01,z]);palla([x,y-.021,z],.0052,.0058,.0052,RL.perla(T))}}
   else{lat([x+l*.0008,y,z],.0028,"#eef4fa");soli(new T.CylinderGeometry(.0004,.0004,.013,8),[x,y-.0095,z]);const s=gemma([x,y-.0245,z],.0042,.0072,.0032,col);s.rotation.set(Math.PI/2,0,l*Math.PI/2);soli(new T.TorusGeometry(.0046,.0005,8,30),[x,y-.0245,z],Math.PI/2).scale.y=1.65;palla([x,y-.0335,z],.0011,.0011,.0011,o)}})}
 if(freya)B.Q=Q;gruppo.position.y=-suolo;
 return{alta:yTop-suolo,busto:yB-suolo,viso:(G.testa?G.testa[1]+.07:yTop-.12)-suolo,gambe:yG-suolo}}

// ---------- Le texture caricate da te ----------
// Le immagini restano in questo browser (IndexedDB); qui sotto diventano texture della scena
const mieTx=new Map(),chiaveCapo=it=>"capo:"+it.c+"|"+it.n,txAttiva=k=>{const d=stato3().tx;return d&&d[k]&&!d[k].spenta?d[k]:null};
async function preparaTx(){
 const d=stato3().tx||{};
 for(const k of Object.keys(d)){if(d[k].spenta)continue;const v=d[k].v,g=mieTx.get(k);if(g&&g.v===v)continue;if(g){g.t.dispose();mieTx.delete(k)}
  try{const b=await usaM(false,x=>x.get("tx:"+k));if(!b)continue;const u=URL.createObjectURL(b),i=new Image();await new Promise((ok,no)=>{i.onload=ok;i.onerror=no;i.src=u});URL.revokeObjectURL(u);
   const t=new T.Texture(i);t.colorSpace=k==="pelle-lucido"?T.NoColorSpace:T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=16;t.flipY=!k.startsWith("pelle")||d[k].modo==="motivo";t.needsUpdate=true;t.userData={tieni:true};mieTx.set(k,{t,v,i})}catch(e){}}
 [...mieTx.keys()].forEach(k=>{if(!d[k]){mieTx.get(k).t.dispose();mieTx.delete(k)}})}
const miaTx=k=>txAttiva(k)&&mieTx.get(k)||null;
// ---------- Materiali realistici ----------
const fine=()=>matchMedia("(pointer:fine)").matches;
const livello3=()=>{const q=stato3().qualita;return MT.LIV[q]?q:fine()&&(navigator.hardwareConcurrency||4)>=6?"alta":"leggera"};
window.CAMERINO_OMBRE=()=>MT.LIV[livello3()].ombre;
let filiK="",filiG=null;const volti3=new Map();
function voltoDi(P,L){
 const lbx=miaTx("labbra"),lb=P.v.labbra,gl=lb&&/gloss/i.test(lb.n),cp=P.v.parrucca,ch=cp?(cp.k[1]==="n"?"#17110f":COL[cp.k[1]]||P.chioma):P.chioma,hx="#"+new T.Color(ch).getHexString();
 const ci="#"+new T.Color(P.chioma).lerp(new T.Color("#2a1812"),.62).getHexString(),k=[L.viso,lb?lb.n:"",hx,ci,P.trucco,lbx?lbx.v:""].join();
 if(!volti3.has(k)){
  volti3.set(k,MT.viso(T,L.viso,{trucco:P.trucco,ciglia:ci,chioma:hx,gloss:gl,labbraImg:lbx&&lbx.i,labbra:lb?MT.tinteLabbra("#"+new T.Color(COL[lb.k[1]]||"#c02850").getHexString(),gl):null}));
  if(volti3.size>2){const v=volti3.keys().next().value;Object.values(volti3.get(v)).forEach(t=>t.dispose());volti3.delete(v)}}
 return[volti3.get(k),hx]}
function rifinisci(g,vivi){
 const P=stato3(),L=MT.LIV[livello3()],[V,ch]=voltoDi(P,L),B=corpoG,n=B.pelle.geometry.attributes.position.count;
 coordViso();
 g.children.slice().forEach(m=>{
  if(!m.isMesh||m.userData.gonna)return;const nome=(m.material.name||"").toLowerCase(),capello=m.userData.chioma;
  if(/brow/.test(nome)){m.visible=false;return}
  const corpo=m.geometry.attributes.position.count===n&&(nome==="skin"||m.geometry.attributes.taglio);
  if(nome==="skin"){m.geometry.setAttribute("aViso",visoA);m.geometry.setAttribute("aCute",visoA.cute);const v=m.material;m.material=MT.pelle(T,v,P.pelle,V,ch,miaTx("pelle")&&{t:miaTx("pelle").t,motivo:txAttiva("pelle").modo==="motivo",rip:100/(txAttiva("pelle").cm||20),tinta:!!txAttiva("pelle").tinta,lucido:txAttiva("pelle").modo!=="motivo"&&miaTx("pelle-lucido")?miaTx("pelle-lucido").t:null,luce:txAttiva("pelle").luce});v.dispose()}
  else if(capello){
   const v=m.material;{MT.tonda(T,m.geometry);const o=m.geometry;m.geometry=MT.fitta(T,o);o.dispose()}m.geometry.setAttribute("aFilo",MT.direzione(T,m.geometry));
   // I fili dipendono solo da acconciatura e forma della testa: si riusano finché quelle non cambiano
   const kf=[m.userData.fonte.uuid,L.fili,vivi,VISO.map(x=>P[x[1]]).join(),P.seno].join();if(kf!==filiK){filiK=kf;const g2=MT.fitta(T,m.geometry);g2.setAttribute("aFilo",MT.direzione(T,g2));filiG=MT.fili(T,g2,v,ch,L.fili,7)[0];g2.dispose()}
   const fg=filiG,cx=miaTx("capelli")||{t:RL.capelli(T,ch,livello3())},fm=MT.filoMat(T,ch,cx.t),f=vivi?new T.SkinnedMesh(fg,fm):new T.Mesh(fg,fm);f.frustumCulled=false;f.receiveShadow=!!L.post;f.userData.fili=true;g.userData.px=fm.userData.px;
   if(vivi){f.bind(m.skeleton,m.bindMatrix)}g.add(f);
   // Il fondo resta appena sotto ai fili
   {const p=m.geometry.attributes.position,q=m.geometry.attributes.normal;let su=-9;for(let i=0;i<p.count;i++)su=Math.max(su,p.getY(i));for(let i=0;i<p.count;i++){const e=.0022+.002*liscia(su-.12,su-.05,p.getY(i));p.setXYZ(i,p.getX(i)-q.getX(i)*e,p.getY(i)-q.getY(i)*e,p.getZ(i)-q.getZ(i)*e)}}
   m.material=MT.capelliBase(T,v,ch,cx&&cx.t);v.dispose();return}
  else if(/iris|eye|cornea/.test(nome)){const ox=nome==="iris"&&(miaTx("occhi")||{t:RL.iride(T,P.iride,livello3())});if(ox)MT.uvIride(T,m.geometry);const x=MT.occhi(T,m.material,P.iride,ox&&ox.t);if(x!==m.material){m.material.dispose();m.material=x}m.castShadow=false;if(nome!=="eyelash")m.receiveShadow=false;return}
  if(corpo&&L.fitta){const o=m.geometry,q=MT.fitta(T,o);if(q!==o){m.geometry=q;o.dispose();if(m.morphTargetInfluences&&m.updateMorphTargets){const i=m.morphTargetInfluences.slice();m.updateMorphTargets();i.forEach((x,k)=>m.morphTargetInfluences[k]=x)}}}})}

// ---------- Scena ----------
let vivo=null,sfilata=null;
const M3=window.MOVIMENTO;
function trascino(B){
 const capi=B.layer.children.filter(o=>o.userData.gonna||o.userData.taglioFreya?.abito);
 if(!capi.length)return [];
 const via=capi.map(o=>({o,p:o.geometry.attributes.position,f:o.geometry.attributes.position.array.slice(),k:o.userData.gonna||o.userData.taglioFreya}));
 const gruppo=via[via.length-1],v=new T.Vector3(),a=new T.Vector3(),mov=new T.Vector3(),vel=new T.Vector3(),zero=new T.Vector3(),spinta=new T.Vector3();
 let presa=null,vincolo=null,attiva=false;
 function prendi(origine,dir){
  const {o,p,f,k}=gruppo;o.updateWorldMatrix(true,false);let hit=null;
  for(let i=0;i<p.count;i+=2){
    if(f[3*i+1]>.9||i%(k.nt+1)===k.nt)continue;
    v.fromBufferAttribute(p,i);o.applyBoneTransform(i,v);v.applyMatrix4(o.matrixWorld);
    a.copy(v).sub(origine);let t=a.dot(dir);if(t<0)continue;
    let d=a.addScaledVector(dir,-t).length();if(d<.02&&(!hit||hit.t>t+d*2))hit={t:t+d*2,i,p:v.clone()}
  }
  return hit
 }
 function afferra(i,p){
   const {f}=gruppo;vincolo=new T.Vector3().fromArray(f,i*3);presa=p.clone();spinta.copy(mov);attiva=true;
 }
 function tira(p){
  if(!presa)return;
  const inv=gruppo.o.matrixWorld.clone().invert();
  spinta.copy(p).applyMatrix4(inv).sub(a.copy(presa).applyMatrix4(inv)).clampLength(0,.085)
 }
 function passo(dt){
  if(!attiva)return;const d=Math.min(.028,dt);
  vel.addScaledVector(a.copy(presa?spinta:zero).sub(mov),260*d).multiplyScalar(Math.exp(-17*d));mov.addScaledVector(vel,d);
  if(!presa&&mov.lengthSq()+vel.lengthSq()<1e-8){mov.set(0,0,0);vel.set(0,0,0);attiva=false}
  for(const {o,p,f} of via){
   for(let i=0;i<p.count;i++){a.fromArray(f,3*i);let w=Math.exp(-a.distanceToSquared(vincolo)/.012)*Math.min(1,Math.max(0,(.94-a.y)/.075));a.addScaledVector(mov,w);p.setXYZ(i,a.x,a.y,a.z)}
   p.needsUpdate=true;o.geometry.computeVertexNormals()
  }
 }
 return [{prendi,afferra,tira,passo,lascia(){presa=null}}]
}

async function apriScena(box){
 const avviso=el("p","Preparo il modello, la prima volta ci vuole un po'…","",box);
 try{await motore();if(!stato3().mio)await caricaCorpo()}
 catch(e){avviso.textContent="Non riesco a caricare il modello 3D ("+(e&&e.message||"errore")+"). Controlla la connessione e riapri il Camerino.";return}
 if(!box.isConnected)return;
 let r;
 try{r=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:"high-performance"})}catch(e){avviso.textContent="Il 3D non è disponibile su questo dispositivo.";return}
 const LV=MT.LIV[livello3()];let nit=Math.min(Math.max(devicePixelRatio,livello3()==="massima"?1.5:1),LV.nit),filtro=null;r.setPixelRatio(nit);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
 const c=r.domElement;box.prepend(c);c.tabIndex=0;c.setAttribute("role","img");c.setAttribute("aria-label","Modella 3D con i capi scelti. Trascina una parte del corpo per muoverla, lo sfondo per girare attorno. Frecce per girare, più e meno per lo zoom.");
 if(LV.post)MT.effetti(T).then(E=>{if(E&&box.isConnected){filtro=MT.catena(T,E,r,scena,camera);lw=0}}).catch(()=>{});
 const scena=new T.Scene(),bella=new T.DirectionalLight("#fff1e8",.5),camera=new T.PerspectiveCamera(27,1,.05,40);
 let lw=0,lh=0,pxH=800;const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
 let gruppo=null,ossa=null,vecchio=null,firma="",mix=null,palco=null,palcoN="",quote={alta:1.7,busto:1.25,viso:1.55,gambe:.5},turno=0,vista="Intera";
 let giro=.22,su=.05,y=.9,dist=4.6,vy=y,vd=dist,cx=0,cz=0,ferma=0,sciolta=false;const pan=new T.Vector3(),mirino=new T.Vector3();
 scena.add(bella,bella.target);
 // Ombra morbida dove il piede tocca terra
 const om=(()=>{const c=document.createElement("canvas");c.width=c.height=128;const x=c.getContext("2d"),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"rgba(40,8,22,.62)");g.addColorStop(.45,"rgba(40,8,22,.26)");g.addColorStop(1,"rgba(40,8,22,0)");x.fillStyle=g;x.fillRect(0,0,128,128);const t=new T.CanvasTexture(c);return[0,1].map(()=>{const m=new T.Mesh(new T.PlaneGeometry(.2,.4),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));m.rotation.order="YXZ";m.rotation.x=-Math.PI/2;m.position.y=.0035;m.visible=false;m.renderOrder=-1;scena.add(m);return m})})();
 const A=M3.attore(),mira=[0,0];let ultimoTocco=-9;
 // Corpo e stoffe da muovere con il puntatore
 const TC=window.TOCCO.crea({T,camera,A,ossa:()=>ossa,gruppo:()=>gruppo,stato:stato3,cambiata:n=>{if(n){ferma=1;if(vivo&&vivo.suPosa)vivo.suPosa()}}});scena.add(TC.oggetto);
 const muoviCorpo=()=>{const m=stato3().mani;return m===undefined?matchMedia("(pointer:fine)").matches:m};
 const statica=()=>stato3().posa==="ferma"||!!(stato3().mio&&stato3().atelierFreya&&stato3().vetrina);
 const inquadra=n=>{vista=n;sciolta=false;pan.set(0,0,0);su=Math.atan2(Math.sin(su),Math.cos(su));if(Math.abs(su)>.6)su=.05;const st=box.clientWidth<box.clientHeight*.7?1.12:1;[vy,vd]=n==="Busto"?[quote.busto,1.9]:n==="Viso"?[quote.viso,.95]:n==="Gambe"?[quote.gambe-.06,2.55]:[quote.alta*.52,quote.alta*2.45*st]};
 const libera=g=>{scena.remove(g);g.traverse(x=>{if(x.skeleton&&x.skeleton.boneTexture)x.skeleton.dispose();if(x.geometry)x.geometry.dispose();if(x.material&&!x.userData.tieni){if(x.material.map&&x.material.map.isCanvasTexture&&!x.material.map.userData.tieni)x.material.map.dispose();x.material.dispose()}})};
 function cambiaPalco(){const n=stato3().scena;if(n===palcoN)return;if(palco)palco.via();palcoN=n;palco=M3.scenario(T,scena,r,n,livello3())}
 // Trasformazione: un anello di luce sale e lascia dietro di sé il nuovo abito
 r.localClippingEnabled=true;const magia=creaMagia(scena);
 const taglia=(g,su)=>{const p=new T.Plane(new T.Vector3(0,su?1:-1,0),99);g.traverse(x=>{if(x.material)x.material.clippingPlanes=[p]});g.userData.piano=p};
 const chiudiMagia=()=>{if(vecchio){libera(vecchio.g);vecchio=null}magia.ferma();if(gruppo&&gruppo.userData.piano)gruppo.userData.piano.constant=99};
 // Freya: secondary motion in world metres, shared by the garment and its lining.
function dinamicaFreya(B,cam){
 const V=()=>new T.Vector3(),cl=(x,a,b)=>Math.max(a,Math.min(x,b)),smooth=x=>{x=cl(x,0,1);return x*x*(3-2*x)};
 const sk=B.pelle.skeleton,bone=k=>sk.bones[B.boneId(k)],head=bone('spine006'),chest=bone('spine003'),hip=bone('thighl');
 if(!head||!chest||!hip)return null;
 const U={},hair=[],surface=[],covered=new WeakSet();
 const pendulum=(name,b,offset)=>{
  const x=V(),v=V(),last=V(),vel=V(),pivot=new T.Vector3(...offset),a=V();
  let ready=false;
  U[name]={value:x};
  return {x,v,step(dt,k,damping,gravity,limit,extra,gain){
   const p=pivot.clone().applyMatrix4(b.matrixWorld);
   if(!ready||p.distanceTo(last)>.2){last.copy(p);vel.setScalar(0);ready=true}
   const speed=p.clone().sub(last).multiplyScalar(1/dt).clampLength(0,2.4);
   a.copy(speed).sub(vel).multiplyScalar(-gain/dt).clampLength(0,12);
   last.copy(p);vel.copy(speed);a.y-=gravity*9.81;a.add(extra);
   const count=Math.ceil(dt*120),h=dt/count;
   for(let j=0;j<count;j++){
    v.addScaledVector(a,h).addScaledVector(x,-k*h).multiplyScalar(Math.exp(-damping*h));
    x.addScaledVector(v,h).clampLength(0,limit)
   }
  },zero(){v.setScalar(0);x.setScalar(0);ready=false}}
 };
 const upper=pendulum('fyUpper',chest,[0,.02,.08]),lower=pendulum('fyLower',hip,[0,0,0]);
 const locks=[-1,0,1].map((s,i)=>pendulum('fyLock'+i,head,[s*.09,0,-.08]));
 U.fySelect={value:-1};
 const css='uniform vec3 fyLock0,fyLock1,fyLock2,fyUpper,fyLower;\nuniform float fySelect;\n';
 const bend=`
  float fyT=smoothstep(0.,.52,1.59-position.y);
  float fyA=smoothstep(-.105,-.012,position.x);
  float fyB=smoothstep(.012,.105,position.x);
  vec3 fyDelta=mix(mix(fyLock0,fyLock1,fyA),fyLock2,fyB)*fyT;
  fyDelta.y+=min(.055,dot(fyDelta.xz,fyDelta.xz)*1.3);
  fyLight=fyT*(fySelect<-.5?0.:(fySelect<.5?1.-fyA:(fySelect<1.5?fyA-fyB:fyB)));
 `;
 const soft=`
  float fySide=1.-smoothstep(.135,.20,abs(position.x));
  float fyChest=fySide*smoothstep(1.075,1.23,position.y)*(1.-smoothstep(1.245,1.39,position.y))*smoothstep(-.025,.095,position.z);
  float fyPelvis=(1.-smoothstep(.165,.23,abs(position.x)))*smoothstep(.68,.87,position.y)*(1.-smoothstep(.89,1.10,position.y));
  vec3 fyDelta=fyUpper*fyChest+fyLower*fyPelvis;
 `;
 const move=`
  mat3 fyM=mat3(modelMatrix);
  transformed+=(fyDelta*fyM)/max(vec3(.000001),vec3(dot(fyM[0],fyM[0]),dot(fyM[1],fyM[1]),dot(fyM[2],fyM[2])));
  #include <project_vertex>`;
 function patch(m,isHair,depth=false){
  if(covered.has(m))return;covered.add(m);
  const old=m.onBeforeCompile,key=m.customProgramCacheKey();
  m.customProgramCacheKey=()=>key+'-fy57-'+isHair+'-'+depth;
  m.onBeforeCompile=function(sh,r){
   old.call(this,sh,r);Object.assign(sh.uniforms,U);
   const vary=isHair?'varying float fyLight;\n':'';
   sh.vertexShader=css+vary+sh.vertexShader.replace('#include <project_vertex>',(isHair?bend:soft)+move);
   if(isHair&&!depth)sh.fragmentShader=vary+sh.fragmentShader.replace('#include <opaque_fragment>','outgoingLight+=vec3(.30,.135,.055)*fyLight;\n#include <opaque_fragment>');
  };m.needsUpdate=true
 }
 function apply(o,isHair){
  if(!o.isSkinnedMesh)return;
  if(isHair)hair.push(o);
  patch(o.material,isHair);
  if(o.castShadow&&!o.customDepthMaterial){
   const m=o.material,depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:m.map,alphaTest:m.alphaTest,alphaMap:m.alphaMap});
   patch(depth,isHair,true);o.customDepthMaterial=depth;
   o.geometry.addEventListener('dispose',()=>depth.dispose())
  }
 }
 function dress(){
  hair.length=0;
  for(const slot of ['Body','A','B','Gonna','Calze','Hair'])for(const part of B.parts[slot]||[])part.traverse(o=>apply(o,slot==='Hair'));
  B.layer.traverse(o=>apply(o,!!o.userData.fyHair));
  surface.length=0;
  for(const o of hair){
   const p=o.geometry.attributes.position;
   for(let i=0;i<p.count;i+=Math.max(1,Math.floor(p.count/460)))if(p.getY(i)<1.53)surface.push([o,i])
  }
 }
 const ray=new T.Raycaster(),plane=new T.Plane(),anchor=V(),goal=V(),sq=V(),tip=V(),base=V(),zero=V();
 let grab=null,clock=0,rev=-1;
 const visible=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};
 function pick(uv){
  cam.updateMatrixWorld();B.root.updateWorldMatrix(true,true);
  ray.setFromCamera(new T.Vector2(...uv),cam);
  let min=Infinity,hit=null;
  for(const [o,i] of surface){
   if(!visible(o))continue;
   const a=o.geometry.attributes.position,x=a.getX(i),t=smooth((1.59-a.getY(i))/.52);
   if(t<.095)continue;
   const l=smooth((x+.105)/.093),r=smooth((x-.012)/.093);
   tip.copy(locks[0].x).lerp(locks[1].x,l).lerp(locks[2].x,r).multiplyScalar(t);
   tip.y+=Math.min(.055,1.3*(tip.x**2+tip.z**2));
   o.getVertexPosition(i,sq).applyMatrix4(o.matrixWorld).add(tip);
   const d=ray.ray.distanceToPoint(sq),z=sq.distanceTo(cam.position),score=d+.022*z;
   if(d<cl(z*.013,.012,.038)&&score<min){min=score;hit={p:sq.clone(),k:x<-.058?0:x>.058?2:1,t}}
  }
  if(!hit)return null;
  const body=B.pelle,dist=hit.p.distanceTo(cam.position);
  for(let i=0;i<body.geometry.attributes.position.count;i+=37){
   body.getVertexPosition(i,sq).applyMatrix4(body.matrixWorld);
   if(sq.distanceTo(cam.position)<dist-.035&&ray.ray.distanceToPoint(sq)<.024)return null
  }
  return hit
 }
 function start(id,uv,D){
  const h=pick(uv);if(!h)return false;
  plane.setFromNormalAndCoplanarPoint(cam.getWorldDirection(V()),h.p);
  if(!ray.ray.intersectPlane(plane,anchor))return false;
  grab={id,k:h.k,t:Math.max(.35,h.t),depth:0};base.copy(locks[h.k].x);goal.copy(base);U.fySelect.value=h.k;
  return true
 }
 function drag(uv,dz=0){
  if(!grab)return;
  ray.setFromCamera(new T.Vector2(...uv),cam);
  grab.depth=cl(grab.depth+dz,-.18,.18);
  if(ray.ray.intersectPlane(plane,sq))goal.copy(sq).sub(anchor).addScaledVector(plane.normal,grab.depth).multiplyScalar(1/grab.t).add(base).clampLength(0,.27)
 }
 function release(D,cancel=false){
  if(grab&&!cancel){
   const pins=D.fyPins??={};
   if(D.fyHold)pins[grab.k]=goal.clone().applyQuaternion(B.root.getWorldQuaternion(new T.Quaternion()).invert()).toArray();
   else delete pins[grab.k];
   salva()
  }
  grab=null;U.fySelect.value=-1
 }
 function step(dt,D){
  if(!Number.isFinite(dt)||dt<=0)return;dt=cl(dt,.001,.05);clock+=dt;
  if(grab&&(!D.fyEdit||D.vetrina||rev!==(D.fyReset||0)))release(D,true);
  rev=D.fyReset||0;
  B.root.updateWorldMatrix(true,true);
  const q=B.root.getWorldQuaternion(new T.Quaternion()),front=new T.Vector3(0,0,1).applyQuaternion(q);
  const g=cl(D.fyGravity??1,0,1.5),wind=D.vento||0;
  if(D.fyBody!==false){
   upper.step(dt,370,23,g*.24,.013,zero,.4);lower.step(dt,440,27,g*.18,.01,zero,.32)
  }else{upper.zero();lower.zero()}
  locks.forEach((s,i)=>{
   const pin=D.fyPins?.[i],held=grab?.k===i,free=!held&&!pin;
   const extra=held?goal.clone():pin?V().fromArray(pin).applyQuaternion(q):V();
   if(free)extra.set(wind*(2.6+1.6*Math.sin(clock*3+i)),0,-wind*(1+Math.cos(clock*2))).applyQuaternion(q);
   else extra.multiplyScalar(280);
   s.step(dt,free?68:280,free?9:30,free?g*.32:0,.27,extra,free?.75:0);
   const forward=s.x.dot(front);
   if(forward>.012){s.x.addScaledVector(front,.012-forward);s.v.addScaledVector(front,-Math.max(0,s.v.dot(front)))}
   s.x.y=cl(s.x.y,-.086,.20)
  })
 }
 return {dress,start,drag,release,step,get id(){return grab?.id}}
}

 let atelierCorrente=null;const fy=()=>atelierCorrente?.dyn;
 async function adatta(m,t){
  const P=stato3(),te={},capi=Object.values(P.v);await preparaTx();
  const [wig]=await Promise.all([P.v.parrucca&&!P.v.coloreFreya?caricaCapelli(tipoCapelli(P.v.parrucca.n)):null,...capi.map(async it=>{if(!window.FreyaLocale&&!["Parrucche","Beauty"].includes(it.c))te[it.c+"|"+it.n]=await leggiTessuto(it)})]);
  if(t!==turno||!box.isConnected)return;
  
  swatches={};
  m.atelier.root.traverse(o=>{if(!o.isMesh||!o.material.map)return;
   if(/^11  /.test(o.material.name))swatches.raso=o.material.map;
   if(/^15  /.test(o.material.name))swatches.velvet=o.material.map
  });
  corpoCorrente=m.atelier;atelierDress(m.atelier,P,te,wig);
  const codice=ma=>/^01  /.test(ma.name)?'pelle':/^02  /.test(ma.name)?'occhi':/^07  /.test(ma.name)?'capelli':null;
  m.atelier.root.traverse(o=>{if(!o.isMesh)return;const ma=o.material,k=codice(ma);if(!k)return;
   if(!ma.__baseFreya)ma.__baseFreya=ma.map;
   const tx=miaTx(k),cfg=txAttiva(k);
   const skyrim=k==='pelle'&&!!tx&&(/^Skyrim[, ]/i.test(cfg?.nome||"")||cfg?.fonte==="skyrim");
   const neutra=k==='pelle'&&!!tx&&(skyrim||cfg?.tinta);
   const img=neutra?ma.__baseFreya:(tx?.t||ma.__baseFreya);
   if(k==='pelle'&&ma.__freyaDetail){
    ma.__freyaDetail.map.value=neutra?tx.t:ma.__baseFreya;
    ma.__freyaDetail.amount.value=neutra?(cfg.dettaglioFreya??.75):0;
    if(neutra&&cfg.tinta===false)ma.color.copy(ma.userData.tonoBase);
   }
   if(img&&ma.map!==img){ma.map=img;ma.map.needsUpdate=true;ma.needsUpdate=true}
  });
  if(P.posa==='ferma'&&m.R){
   if(mix)mix.m.stopAllAction();
   m.atelier.pelle.skeleton.pose();m.g.rotation.y=0;m.g.position.z=0;A.cur=null;
  }
  if(P.vetrina&&Object.keys(P.v).length)P.vetrina=false;
  if(P.vetrina&&!m.vetrina){m.vetrina=creaEspositore();m.g.add(m.vetrina)}
  m.atelier.root.visible=!P.vetrina;
  if(m.vetrina)m.vetrina.visible=!!P.vetrina;
  if(P.vetrina){m.g.position.z=0;m.g.rotation.y=0;A.z=A.ang=0}
  if(m.R){m.R.panni=P.vetrina?[]:trascino(m.atelier);m.R.freya=true}
  m.dyn??=dinamicaFreya(m.atelier,camera);m.dyn?.dress();
  const el=document.getElementById("mio-info");if(el)el.textContent="Atelier Freya · Armadio attivo. Completo "+(P.coordinato||'A')+".";
 }
 async function importato(t){
  if(atelierCorrente&&atelierCorrente.g===gruppo&&atelierCorrente.idFile===stato3().idFile){
   await adatta(atelierCorrente,t);return true
  }
  const f=stato3().freyaLocale&&window.FreyaLocale?await window.FreyaLocale.file():await modelloMio();if(!f||t!==turno||!box.isConnected)return false;
  const u=URL.createObjectURL(f);let m;try{const fbx=/\.fbx$/i.test(f.name||"");let dato;if(fbx){const g=await(await caricaFBX()).loadAsync(u);dato={scene:g,animations:g.animations||[]}}else dato=await Carica.loadAsync(u);
   const at=isAtelier(dato.scene)?atelierBase(dato.scene):null;
   try{m=M3.adotta(T,dato);if(at){m.atelier=at;m.idFile=stato3().idFile}}catch(e){m=M3.statua(T,dato);m.nota=" Non ha uno scheletro riconoscibile, quindi resta fermo ("+e.message+")."}}finally{URL.revokeObjectURL(u)}
  if(t!==turno||!box.isConnected)return true;
  stato3().atelierFreya=!!m.atelier;if(m.atelier){await adatta(m,t);if(t!==turno||!box.isConnected)return true}
  atelierCorrente=m.atelier?m:null;chiudiMagia();if(gruppo)libera(gruppo);gruppo=m.g;ossa=m.R;quote=m;scena.add(gruppo);A.cur=null;mix=m.clip.length?{m:new T.AnimationMixer(gruppo),c:m.clip}:null;
  if(mix&&stato3().clip){mix.m.clipAction(m.clip[0]).play();mix.en=true}
  avviso.remove();inquadra(vista);const e=document.getElementById("mio-info");if(e)e.textContent="In scena il tuo personaggio: "+m.vert.toLocaleString("it-IT")+" vertici"+(m.nota?"."+m.nota:mix?", con "+m.clip.length+" animazioni del file.":".");return true}
 async function aggiorna(){
  const t=++turno,P=stato3(),te={},capi=Object.values(P.v);
  if(P.mio){cambiaPalco();try{if(await importato(t))return;P.mio=false}catch(e){
   if(P.freyaLocale&&window.FreyaLocale){avviso.textContent="Freya non disponibile. "+e.message;if(!avviso.isConnected)box.append(avviso);console.error(e);return}P.mio=false;salva();const x=document.getElementById("mio-info");if(x)x.textContent="Non riesco a usare questo file: "+(e&&e.message||"formato non riconosciuto")+"."}}
  atelierCorrente=null;mix=null;
  try{await caricaCorpo()}catch(err){
   avviso.textContent="Modella originale non disponibile. Serve la connessione per il caricamento. Puoi scegliere Freya in Texture.";if(!avviso.isConnected)box.append(avviso);return
  }if(t!==turno||!box.isConnected)return;
  await preparaTx();const id=tipoCapelli(P.v.parrucca?P.v.parrucca.n:"lunga");
  const [hair]=await Promise.all([caricaCapelli(id),...capi.map(async it=>{if(!["Parrucche","Beauty"].includes(it.c))te[it.c+"|"+it.n]=await leggiTessuto(it)})]);
  if(t!==turno||!box.isConnected)return;
  const g=new T.Group();let o=null;
  try{cambiaPalco();quote=costruisci(g,te,hair);o=statica()?null:M3.rig(T,corpoG,g);rifinisci(g,!!o);if(o)M3.chioma(T,o,g)}catch(e){avviso.textContent="Errore nel modello: "+e.message;if(!avviso.isConnected)box.append(avviso);return}
  const nf=JSON.stringify(Object.entries(P.v).map(([k,x])=>[k,x.n])),spet=gruppo&&ossa&&ossa.capsule&&nf!==firma&&!calmo&&!statica()&&!document.hidden;firma=nf;
  chiudiMagia();if(gruppo){if(spet){vecchio={g:gruppo,R:ossa};taglia(gruppo,true)}else libera(gruppo)}
  gruppo=g;ossa=o;taglia(g,false);scena.add(g);if(spet)magia.parti();avviso.remove();if(vista==="Intera"||!ferma)inquadra(vista);ferma=1}
 let attesaF=0;const presto=()=>{if(attesaF)return;attesaF=setTimeout(()=>{attesaF=0;aggiorna()},60)};
 const dita=new Map();let pinza=0,medio=null,mosso=0;
 const tocco=()=>{ultimoTocco=performance.now()/1000},ndc=e=>{const q=c.getBoundingClientRect();return[(e.clientX-q.left)/q.width*2-1,1-(e.clientY-q.top)/q.height*2]};
 const verso=()=>Math.cos(su)>=0?1:-1;
 // La telecamera gira senza limiti: anche sopra la testa, sotto i piedi e a testa in giù
 const gira3=(x,y2)=>{giro-=x*verso();su+=y2;sciolta=true};
 const sposta=(x,y2)=>{const h=Math.max(1,c.clientHeight),k=2*Math.tan(camera.fov*Math.PI/360)*vd/h,e=camera.matrixWorld.elements;pan.x-=(e[0]*x-e[4]*y2)*k;pan.y-=(e[1]*x-e[5]*y2)*k;pan.z-=(e[2]*x-e[6]*y2)*k;sciolta=true};
 const zoom=k=>{vd=Math.max(.14,Math.min(16,vd*k))};
 c.addEventListener("pointerdown",e=>{dita.set(e.pointerId,[e.clientX,e.clientY]);mosso=0;tocco();try{c.setPointerCapture(e.pointerId)}catch(x){}
  if(dita.size>1&&fy()?.id!=null)fy().release(stato3(),true);
  if(dita.size===1&&e.button===0&&!e.altKey&&!e.shiftKey&&!sfilata&&stato3().fyEdit&&!stato3().vetrina&&fy()?.start(e.pointerId,ndc(e),stato3())){c.style.cursor='grabbing';return}
  if(dita.size===1&&e.button===0&&!e.altKey&&!e.shiftKey&&muoviCorpo()&&!sfilata){if(statica()&&gruppo){return}if(TC.prendi(ndc(e))){c.style.cursor="grabbing"}}
  else if(dita.size>1&&TC.presa()){TC.lascia();salva()}});
 c.addEventListener("pointermove",e=>{
  [mira[0],mira[1]]=ndc(e);
  const p=dita.get(e.pointerId);if(!p){if(e.pointerType==="mouse")c.style.cursor=muoviCorpo()&&!sfilata&&!statica()&&TC.punta(mira)?"grab":"move";return}tocco();
  const dx=e.clientX-p[0],dy=e.clientY-p[1];mosso+=Math.abs(dx)+Math.abs(dy);
  if(fy()?.id===e.pointerId)fy().drag(ndc(e));else if(TC.presa())TC.muovi(ndc(e));
  else if(dita.size===1){if(e.shiftKey||e.buttons===2||e.buttons===4)sposta(dx,dy);else gira3(dx*.0085,dy*.0085)}
  dita.set(e.pointerId,[e.clientX,e.clientY]);
  if(dita.size===2&&!TC.presa()){const [a,b]=[...dita.values()],l=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(pinza)zoom(pinza/l);if(medio)sposta(m[0]-medio[0],m[1]-medio[1]);pinza=l;medio=m}});
 const via=e=>{if(fy()?.id===e.pointerId){fy().release(stato3(),e.type==='pointercancel');c.style.cursor='move'}dita.delete(e.pointerId);pinza=0;medio=null;if(TC.presa()){const t=TC.lascia();c.style.cursor="grab";if(t!=="stoffa"){salva();if(vivo&&vivo.suPosa)vivo.suPosa()}}};
 c.addEventListener("lostpointercapture",via);c.addEventListener("pointerup",via);c.addEventListener("pointercancel",via);c.addEventListener("contextmenu",e=>e.preventDefault());c.addEventListener("pointerleave",()=>{if(!TC.presa())TC.punta(null)});
 c.addEventListener("dblclick",e=>{if(!stato3().fyEdit&&!TC.cerca(ndc(e)))inquadra(vista)});
 c.addEventListener("wheel",e=>{e.preventDefault();tocco();const k=e.deltaY*(e.deltaMode?.03:.0011);if(fy()?.id!=null)fy().drag(ndc(e),-k*.25);else if(TC.presa()){TC.spingi(-k*.35);TC.muovi(ndc(e))}else zoom(Math.exp(k))},{passive:false});
 c.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"){if(TC.annulla()){salva();if(vivo.suPosa)vivo.suPosa()}e.preventDefault();return}const k={ArrowLeft:()=>gira3(12*.01,0),ArrowRight:()=>gira3(-.12,0),ArrowUp:()=>gira3(0,.08),ArrowDown:()=>gira3(0,-.08),"+":()=>zoom(.9),"-":()=>zoom(1.1)}[e.key];if(k){k();tocco();e.preventDefault()}});
 let prima=performance.now(),lenti=0,scatta=null;
 (function gira(){
  if(!box.isConnected){if(palco)palco.via();if(gruppo)libera(gruppo);if(filtro)filtro.via();r.dispose();if(r.forceContextLoss)r.forceContextLoss();if(vivo&&vivo.box===box){vivo=null;finisci()}return}
  requestAnimationFrame(gira);
  if(document.hidden){prima=performance.now();return}
  const ora=performance.now(),gr=(ora-prima)/1000,dt=Math.min(.05,gr);prima=ora;
  // Se il telefono fatica, abbassa la definizione invece dei fotogrammi
  if(gruppo&&nit>1){lenti=gr>.034?lenti+1:Math.max(0,lenti-1);if(lenti>50){nit=Math.max(1,nit-.35);r.setPixelRatio(nit);lw=0;lenti=0}}
  const w=box.clientWidth,h=box.clientHeight;
  if(w&&(w!==lw||h!==lh)){lw=w;lh=h;r.setSize(w,h,false);if(filtro)filtro.misura(w,h,nit);pxH=h;camera.aspect=w/h;camera.updateProjectionMatrix();if(!sciolta)inquadra(vista)}
  const D=stato3();if(D.posa==="mia"&&!window.TOCCO.buona(D.mia))D.posa="eleganza";const P=D.posa,fermo=ora/1000-ultimoTocco>5&&!sciolta&&!D.fyEdit;A.mia=D.mia;const info=P==="mia"?{pouf:D.mia.sedere>.2,cuscino:D.mia.gin>.4}:M3.info[P];
  if(ossa&&!statica()){
   if(P==="passerella"&&A.nome!==P)giro=0;A.nome=P;ossa.vento=(D.vento||0)*(D.vento||0);ossa.mani=TC.mani(ossa);const rel=Math.atan2(Math.sin(giro-A.ang),Math.cos(giro-A.ang)),lontano=Math.abs(rel)>1.25,u=matchMedia("(pointer:fine)").matches?mira:[0,0];
   const g=D.guarda&&!D.fyEdit&&!lontano?[Math.max(-1,Math.min(1,rel*1.05+u[0]*.35)),Math.max(-1,Math.min(1,u[1]*.4+Math.max(-1,Math.min(1,Math.sin(su)*.6))))]:null;
   if(!calmo||!A.cur||P!==A.pr){A.pr=P;for(let i=0,q=calmo?40:1;i<q;i++){if(mix&&D.clip){if(!mix.en){mix.m.clipAction(mix.c[0]).reset().play();mix.en=true}mix.m.update(dt);A.z=A.ang=0}else {if(mix&&mix.en){mix.m.stopAllAction();mix.en=false;A.cur=null}M3.passo(ossa,A,calmo?.05:dt,{guarda:g,cambio:prossimoLook,aperti:!!scatta})}}
    const po=info&&info.pouf?{y:.478,z:-.34,r:.3}:null;
    gruppo.position.z=A.z;gruppo.rotation.y=A.ang;if(calmo)for(let i=0;i<30;i++)M3.panni(ossa,.017,po);else M3.panni(ossa,dt,po);
    if(vecchio){M3.posa(vecchio.R,A.cur);vecchio.g.position.z=A.z;vecchio.g.rotation.y=A.ang;M3.panni(vecchio.R,dt,po);
     const h=magia.passo(dt,A.z,quote.alta);if(h===null)chiudiMagia();else{vecchio.g.userData.piano.constant=-h;gruppo.userData.piano.constant=h}}
   }}
  else if(gruppo){if(vecchio)chiudiMagia();gruppo.position.z=0;gruppo.rotation.y=0;if(!calmo&&fermo)giro+=dt*.21}
  if(ossa&&!statica()&&P!=="passerella"&&!calmo&&fermo&&vista==="Intera"){const o=.26*Math.sin(ora/1000*.16);giro+=(o-Math.atan2(Math.sin(giro),Math.cos(giro)))*dt*.55}
  fy()?.step(dt,D);
  if(palco){const i=info;palco.pouf.visible=!!(i&&i.pouf);palco.cus.visible=!!(i&&i.cuscino);palco.anima(ora/1000,calmo?0:dt);palco.luce.position.z=3.9+A.z*.8;palco.luce.target.position.z=A.z}
  om.forEach((m,k)=>{const l=ossa&&ossa.capsule&&!statica()&&P!=="devota"&&ossa.lati[k];m.visible=!!l;if(!l)return;const a=new T.Vector3(),b=new T.Vector3();ossa.bones[l.ga.d].getWorldPosition(a);ossa.bones[l.palla].getWorldPosition(b);m.position.x=(a.x+b.x)/2;m.position.z=(a.z+b.z)/2;m.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);m.material.opacity=Math.max(0,1-Math.max(0,b.y-.045)*9)});
  // Viso e busto: la camera segue davvero la testa e le spalle
  let sg=0,sy=null,sz=0;if(ossa&&!statica()&&(vista==="Viso"||vista==="Busto")&&ossa.bones){const b=ossa.bones[vista==="Viso"?ossa.testa:ossa.busto],v=new T.Vector3();b.getWorldPosition(v);sy=v.y+(vista==="Viso"?.022:.02);sg=v.x;sz=v.z-A.z}
  cx+=(sg-cx)*Math.min(1,dt*6);
  const ab=P==="devota"?-.32:P==="seduta"?-.17:0,tz=gruppo&&!statica()?A.z:0;cz+=(tz+sz-cz)*Math.min(1,dt*(P==="passerella"?3.2:6));
  const k=Math.min(1,dt*7);y+=((sy===null?Math.max(.12,vy+(vista==="Gambe"?0:ab)):sy+vy-(vista==="Viso"?quote.viso:quote.busto))-y)*k;dist+=(vd-dist)*k;
  mirino.set(cx+pan.x,y+pan.y,cz+pan.z);{const cs=Math.abs(Math.cos(su))<.002?.002*verso():Math.cos(su);camera.position.set(mirino.x+Math.sin(giro)*cs*dist,mirino.y+Math.sin(su)*dist,mirino.z+Math.cos(giro)*cs*dist);camera.up.set(0,cs>0?1:-1,0)}
  camera.near=Math.max(.01,Math.min(.05,dist*.05));camera.updateProjectionMatrix();camera.lookAt(mirino);bella.position.set(camera.position.x*.8+mirino.x*.2,camera.position.y+.35,camera.position.z);bella.target.position.copy(mirino);if(palco&&palco.sgombra)palco.sgombra(camera.position,mirino);TC.oggetto.quaternion.copy(camera.quaternion);if(!window.__muto||scatta){
   // La foto si scatta molto più definita dello schermo
   const f=scatta;if(f)TC.oggetto.visible=false;const k=f?Math.max(nit,Math.min(r.capabilities.maxTextureSize,LV.foto)/Math.max(w,h)):nit;scatta=null;if(f&&k>nit){r.setPixelRatio(k);if(filtro)filtro.misura(w,h,k)}
   [gruppo,vecchio&&vecchio.g].forEach(g=>{if(g&&g.userData.px)g.userData.px.value=.6/(pxH*k)});
   filtro?filtro.disegna():r.render(scena,camera);
   if(f){c.toBlob(f,"image/png");if(k>nit){r.setPixelRatio(nit);lw=0}}}})();
 vivo={box,aggiorna:presto,vista:inquadra,palco(){try{cambiaPalco()}catch(e){alert("Scena non disponibile: "+e.message)}},foto:f=>{scatta=f},annulla:()=>TC.annulla(),puoAnnullare:()=>TC.puoAnnullare(),gira(a){giro=a;sciolta=true}};aggiorna()}

function creaMagia(scena){
 const N=150,g=new T.BufferGeometry(),p=new Float32Array(N*3).fill(-9),c=new Float32Array(N*3),v=[...Array(N)].map(()=>({x:0,y:0,z:0,t:9}));g.setAttribute("position",new T.BufferAttribute(p,3));g.setAttribute("color",new T.BufferAttribute(c,3));
 const k=document.createElement("canvas");k.width=k.height=64;const x=k.getContext("2d"),s=x.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"#fff");s.addColorStop(.25,"#ffd9ea");s.addColorStop(1,"#0000");x.fillStyle=s;x.fillRect(0,0,64,64);
 const po=new T.Points(g,new T.PointsMaterial({map:new T.CanvasTexture(k),size:.05,transparent:true,blending:T.AdditiveBlending,depthWrite:false,vertexColors:true,fog:false}));po.frustumCulled=false;
 const an=new T.Mesh(new T.TorusGeometry(.4,.006,10,90),new T.MeshBasicMaterial({color:"#ffd0e6",fog:false})),al=new T.Mesh(new T.TorusGeometry(.4,.034,10,90),new T.MeshBasicMaterial({color:"#ff5fa2",transparent:true,opacity:.32,blending:T.AdditiveBlending,depthWrite:false,fog:false}));an.rotation.x=al.rotation.x=Math.PI/2;
 const q=new T.Group();q.add(an,al);q.visible=po.visible=false;scena.add(q,po);let t=9;
 return{parti(){t=0;q.visible=po.visible=true},ferma(){t=9;q.visible=po.visible=false},
  passo(dt,z,alta){t+=dt;const f=t/1.35,e=f<.5?2*f*f:1-(2-2*f)**2/2,h=e*(alta+.1);if(f>=1)return null;
   q.position.set(0,h,z);q.scale.setScalar(.8+.28*Math.sin(f*Math.PI)+.03*Math.sin(t*30));
   v.forEach((w,i)=>{w.t+=dt;if(w.t>.7){const a=Math.random()*6.283,r=.4*q.scale.x;w.x=Math.cos(a)*.35;w.z=Math.sin(a)*.35;w.y=.3+Math.random()*.7;w.t=Math.random()*.25;p[i*3]=Math.cos(a)*r;p[i*3+1]=h;p[i*3+2]=z+Math.sin(a)*r}
    p[i*3]+=w.x*dt;p[i*3+1]+=w.y*dt;p[i*3+2]+=w.z*dt;const l=Math.max(0,1-w.t/.7);c[i*3]=l;c[i*3+1]=l*.72;c[i*3+2]=l*.86});
   g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true;return h}}}

// ---------- Il tuo personaggio: resta solo in questo browser ----------
const dbM=()=>new Promise((ok,no)=>{const q=indexedDB.open("rosahub-modello",1);q.onupgradeneeded=()=>q.result.createObjectStore("m");q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
async function usaM(sc,f){const d=await dbM();return new Promise((ok,no)=>{const t=d.transaction("m",sc?"readwrite":"readonly"),q=f(t.objectStore("m"));t.oncomplete=()=>{d.close();ok(q.result)};t.onerror=t.onabort=()=>{d.close();no(t.error)}})}
const modelloMio=()=>usaM(false,s=>s.get("mio")).catch(()=>null);
function cartaMio(padre,rifai){
 const D=stato3(),c=el("section","","card",padre);el("h2","Il tuo personaggio","",c);
 el("p","Formati: GLB (il migliore), VRM o FBX, con lo scheletro. Da Blender: File, Esporta, glTF 2.0, formato GLB; gli scheletri Rigify vanno bene. Da Maya: esporta in FBX con le texture incorporate. I file .blend e .ma non si aprono nel browser. Solo personaggi adulti.","",c);
 const a=el("a","Apri Humanoit","link",c);a.href="https://humanoit.dev/";a.target="_blank";a.rel="noopener noreferrer";a.style.display="inline-block";
 const f=el("input","","",c);f.type="file";f.accept=".glb,.vrm,.fbx,model/gltf-binary";f.setAttribute("aria-label","Carica un personaggio");
 const e=el("p","","",c);e.id="mio-info";e.setAttribute("role","status");
 f.onchange=async()=>{const x=f.files[0];if(!x)return;e.textContent="Carico…";try{await usaM(true,s=>s.put(x,"mio"));D.vetrina=false;D.mio=true;D.freyaLocale=false;D.idFile=Date.now();D.clip=false;if(!await matchV6(x))return setMode(D,false);D.atelierFreya=true;if(D.atelierFreya){D.coordinato='A';D.atCalze=D.atGonna=true;D.atScarpe=false}if(D.posa==="ferma")D.posa="eleganza";salva();rifai()}catch(z){e.textContent="Non riesco a salvarlo: forse manca spazio."}f.value=""};
 modelloMio().then(m=>{if(!c.isConnected)return;
  const opzioni=[["base","Modella del sito"]];
  if(window.FreyaLocale)opzioni.push(["freya","Freya 8K"]);
  if(m)opzioni.push(["mio","Il mio personaggio"]);
  const attiva=()=>!D.mio?"base":D.freyaLocale&&window.FreyaLocale?"freya":"mio";
  scelte(c,opzioni,x=>x===attiva(),x=>{
   if(x==="base"){D.mio=false;return setMode(D,false)}D.vetrina=false;D.mio=x!=="base";D.freyaLocale=x==="freya";D.idFile=D.freyaLocale?'freya-locale':Date.now();
   D.atelierFreya=true;
   D.clip=false;
   if(D.atelierFreya){D.coordinato??="A";D.atCalze??=true;D.atGonna??=true;D.atScarpe??=true}
   salva();rifai()
  });
  if(!D.mio)return;
  scelte(c,[[false,"Pose dell'hub"],[true,"Animazione del file"]],x=>x===!!D.clip,x=>{D.clip=x;salva();rifai()});
  if(!D.freyaLocale&&m)el("button","Elimina il mio personaggio","link",c,async()=>{if(!confirm("Eliminare il personaggio da questo browser?"))return;await usaM(true,s=>s.delete("mio"));D.mio=false;setMode(D,false)})});
 el("small","Il file resta in questo browser. Non caricarlo su GitHub: i modelli di Humanoit hanno termini propri. La Libreria è collegata anche a Freya Atelier. Per gli altri GLB restano i capi inclusi nel file.","",c)}

// Modello UV: la pelle stesa su un foglio, da colorare con un programma di grafica
const corpoOriginale=()=>corpoG;let corpoCorrente=null;
function foglioUV(){
 const corpoG=stato3().mio?corpoCorrente:corpoOriginale();
 const g=corpoG&&corpoG.pelle.geometry;if(!g)return alert("Aspetta che il modello sia caricato.");const S=4096,c=document.createElement("canvas");c.width=c.height=S;const x=c.getContext("2d"),im=corpoG.pelle.material.map&&corpoG.pelle.material.map.image,U=g.attributes.uv,I=g.index.array;x.fillStyle="#fff";x.fillRect(0,0,S,S);if(im)x.drawImage(im,0,0,S,S);
 x.strokeStyle="rgba(180,30,90,.45)";x.lineWidth=1;x.beginPath();for(let t=0;t<I.length;t+=3){x.moveTo(U.getX(I[t])*S,U.getY(I[t])*S);x.lineTo(U.getX(I[t+1])*S,U.getY(I[t+1])*S);x.lineTo(U.getX(I[t+2])*S,U.getY(I[t+2])*S);x.closePath()}x.stroke();
 c.toBlob(b=>{const u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download="foglio-pelle-uv.png";a.click();setTimeout(()=>URL.revokeObjectURL(u),5e3)},"image/png")}
async function riduciTx(f){const u=URL.createObjectURL(f),i=new Image();await new Promise((ok,no)=>{i.onload=ok;i.onerror=()=>no(new Error("non è un'immagine leggibile"));i.src=u});const M=fine()?8192:2048,k=Math.min(1,M/Math.max(i.naturalWidth,i.naturalHeight));if(k===1){URL.revokeObjectURL(u);return f}const c=document.createElement("canvas");c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);c.getContext("2d").drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);return new Promise(k=>c.toBlob(k,"image/png"))}
const cursore=(padre,nome,min,max,passo,val,scrivi,su,fine2)=>{const e=el("label","","cursore",padre),t=el("span",nome,"",e),v=el("output",scrivi(val),"",e),i=el("input","","",e);i.type="range";i.min=min;i.max=max;i.step=passo;i.value=val;i.oninput=()=>{v.textContent=scrivi(+i.value);su(+i.value)};i.onchange=()=>{salva();if(fine2)fine2(+i.value)};i.setAttribute("aria-label",nome);return i};
const perc=x=>Math.round(x*100)+"%";
// Una parte da rivestire con un'immagine tua: pelle, capelli, occhi, labbra o un capo
function voceTexture(c,k,nome,nota){
 const D=stato3();D.tx=D.tx||{};const box=el("div","","",c),ridisegna=()=>{box.replaceChildren();fai();if(vivo)vivo.aggiorna()};
 const fai=()=>{
  const z=D.tx[k],b=el("div","","voce-tx",box),t=el("div","","testo-tx",b);el("strong",nome,"",t);const st=el("span",z?(z.nome||"Texture tua")+(z.spenta?", non indossata":""):nota,"",t);st.setAttribute("role","status");
  const l=el("label",z?"Cambia":"Carica","carica-tx",b),f=el("input","","",l);f.type="file";f.accept="image/*";f.setAttribute("aria-label","Texture per "+nome);
  if(k==="pelle")f.multiple=true;
  f.onchange=async()=>{const l=[...f.files];if(!l.length)return;st.textContent="Carico…";
   try{const lu=k==="pelle"?l.find(x=>/lucid|gloss|spec/i.test(x.name)):null,x=l.find(y=>y!==lu);
    // Un pacchetto di pelle ha due immagini: il colore e la mappa della lucentezza
    if(lu){const y=await riduciTx(lu);await usaM(true,s=>s.put(y,"tx:pelle-lucido"));D.tx["pelle-lucido"]={v:Date.now()};if(z){z.v=Date.now();z.luce=z.luce==null?.6:z.luce}}
    if(x){const y=await riduciTx(x);await usaM(true,s=>s.put(y,"tx:"+k));D.tx[k]={cm:20,modo:"mappa",...(z||{}),v:Date.now()};const e=D.tx[k];e.nome=x.name.replace(/\.\w+$/,"").replace(/[_-]+/g," ");
     if(k==="pelle"){delete e.fonte;e.tinta=/neutr/i.test(x.name);delete e.spenta;if(lu)e.luce=.6;else{delete D.tx["pelle-lucido"];usaM(true,s=>s.delete("tx:pelle-lucido")).catch(()=>{})}}}
    else if(!z)throw new Error("serve anche l'immagine con il colore");
    salva();ridisegna()}catch(e){st.textContent="Non riesco a usare questa immagine: "+(e&&e.message||"formato non riconosciuto")+"."}f.value=""};
  if(!z)return;
  const o=el("div","","opzioni-tx",box);
  if(k==="pelle"&&D.mio&&D.atelierFreya&&(z.fonte==="skyrim"||/^Skyrim[, ]/i.test(z.nome||"")||z.tinta)){
    el("small",z.spenta?"Pelle originale di Freya. La mappa è conservata.":"Freya usa la propria pelle a colori e ricava soltanto la grana dalla mappa neutra. Il tono si regola in Corpo.","",o);
    if(!z.spenta)cursore(o,"Grana su Freya",0,1,.05,z.dettaglioFreya??.75,perc,x=>{z.dettaglioFreya=x;salva();if(vivo)vivo.aggiorna()})
  }
  if(k==="pelle"){scelte(o,[[true,"Indossa"],[false,D.mio&&D.atelierFreya?"Pelle originale di Freya":"Pelle del sito"]],x=>x===!z.spenta,x=>{if(x)delete z.spenta;else z.spenta=true;salva();ridisegna()});
   if(!z.spenta){scelte(o,[[true,"Segue il tono scelto"],[false,"Colore originale"]],x=>x===!!z.tinta,x=>{z.tinta=x;salva();ridisegna()});
    scelte(o,[["mappa","Mappa completa"],["motivo","Motivo ripetuto"]],x=>x===z.modo,x=>{z.modo=x;z.v=Date.now();salva();ridisegna()});
    if(D.tx["pelle-lucido"])cursore(o,"Lucentezza",0,1,.05,z.luce==null?.6:z.luce,perc,x=>{z.luce=x},()=>vivo&&vivo.aggiorna())}}
  if(k.startsWith("capo:")||k==="pelle"&&z.modo==="motivo"&&!z.spenta)cursore(o,"Grandezza del disegno",2,80,1,z.cm,x=>x+" cm",x=>{z.cm=x;if(vivo)vivo.aggiorna()});
  el("button","Togli la mia texture","link",o,async()=>{delete D.tx[k];usaM(true,s=>s.delete("tx:"+k)).catch(()=>{});if(k==="pelle"){delete D.tx["pelle-lucido"];usaM(true,s=>s.delete("tx:pelle-lucido")).catch(()=>{})}salva();ridisegna()})};
 fai()}

// Texture del corpo di Skyrim: skyrim.js la ridisegna sul foglio della pelle del sito
function vocePelleSkyrim(c,poi){
 const b=el("div","","voce-tx",c),t=el("div","","testo-tx",b);el("strong","Pelle di Skyrim","",t);const nota=stato3().mio&&stato3().atelierFreya?"Su Freya la mappa di Skyrim fornisce la grana. Il colore resta quello di Freya.":"Il corpo femminile del gioco, in .dds, PNG o JPG. Le zone intime restano lisce",st=el("span",nota,"",t);st.setAttribute("role","status");
 const l=el("label","Carica","carica-tx",b),f=el("input","","",l);f.type="file";f.accept=".dds,image/*";f.multiple=true;f.setAttribute("aria-label","Pelle di Skyrim");
 f.onchange=async()=>{const q=[...f.files];if(!q.length)return;f.disabled=true;
  try{const x=window.SKYRIM.scegli(q),r=await window.SKYRIM.converti(x.colore,x.lucido,fine()?8192:2048,m=>{st.textContent=m}),D=stato3();D.tx=D.tx||{};
   await usaM(true,s=>{s.put(r.pelle,"tx:pelle");return s.put(r.lucido,"tx:pelle-lucido")});const v=Date.now();D.tx.pelle={cm:20,modo:"mappa",v,tinta:true,fonte:"skyrim",luce:.6,nome:"Skyrim, "+x.colore.name.replace(/\.\w+$/,"").replace(/[_-]+/g," ")};D.tx["pelle-lucido"]={v};
   salva();poi();if(vivo)vivo.aggiorna();st.textContent=r.conLucido?"Pelle "+r.versione+" e lucido pronti. Ora li indossa.":"Pelle "+r.versione+" pronta. Per i riflessi scegli insieme anche il file che finisce in _s."}
  catch(e){st.textContent="Non riesco a usarla: "+(e&&e.message||"errore sconosciuto")+"."}f.disabled=false;f.value=""}}

// ---------- Look automatici e sfilata ----------
const unoDi=l=>l[Math.floor(Math.random()*l.length)];
function vesti(pezzi){const v={};pezzi.forEach(x=>{const it={n:x.n,c:x.c,k:x.k||figura(x.n,x.c)},p=posto(it);if(p&&!v[p])v[p]=it});if(v.abito){delete v.top;delete v.gonna}return v}
function lookCasuale(){
 const l=[],m=c=>(LIB[c]||[]).filter(x=>posto({n:x.n,c,k:x.k})),metti=(c,f)=>{const q=m(c).filter(f||(()=>true));if(q.length){const x=unoDi(q);l.push({n:x.n,c,k:x.k})}};
 if(Math.random()<.65)metti("Abiti");else{metti("Top");metti("Gonne")}
 metti("Scarpe");if(Math.random()<.6)metti("Calze",x=>/Autoregg|Collant|Calze/.test(x.n));
 metti("Accessori",x=>["collana","perle","choker"].includes(x.k[0]));if(Math.random()<.5)metti("Accessori",x=>x.k[0]==="orecchini");metti("Beauty",x=>x.k[0]==="rossetto");
 return vesti(l)}
function prossimoLook(){
 if(!sfilata)return;const l=(dati.looks||[]).map(x=>vesti(x.pezzi)).filter(v=>Object.keys(v).length);
 sfilata.i++;stato3().v=l.length?l[sfilata.i%l.length]:lookCasuale();if(vivo)vivo.aggiorna();if(sfilata.dopo)sfilata.dopo()}
function finisci(){if(!sfilata)return;const s=sfilata,d=stato3();sfilata=null;d.v=s.v;d.posa=s.posa;d.scena=s.scena;salva();if(s.fine)s.fine()}

// ---------- Pagina ----------
let repartoP="Abiti",fonteP="lib",cercaP="",quanti=30,schedaP="vestiti",apertoP=false;
const SEZ=["Abiti","Top","Gonne","Pantaloni","Completi","Giacche","Lingerie","Calze","Costumi","Scarpe","Accessori","Parrucche","Beauty"];
const SEZN={Parrucche:"Capelli",Beauty:"Trucco"};
const SCHEDE=[["vestiti","Vestiti"],["corpo","Corpo"],["posa","Posa"],["texture","Texture"],["scena","Scena"]];
// Espositore geometrico indipendente, senza texture umane.
function creaEspositore(){
 const g=new T.Group();g.name='Espositore_vetrina';
 const smalto=new T.MeshPhysicalMaterial({color:0x84a8ac,roughness:.38,metalness:.18,clearcoat:.32,clearcoatRoughness:.29});
 const nodo=new T.MeshStandardMaterial({color:0x254655,roughness:.4,metalness:.56});
 const bordo=new T.MeshStandardMaterial({color:0xc9a37a,metalness:.77,roughness:.26});
 function pezzo(geo,mat,x,y,z){
  const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o
 }
 function sfera(x,y,z,a,b,c,mat=smalto){const o=pezzo(new T.SphereGeometry(1,48,32),mat,x,y,z);o.scale.set(a,b,c);return o}
 function forma(rows,off=[0,0,0],mat=smalto){
  const linea=new T.CatmullRomCurve3(rows.map(p=>new T.Vector3(...p))),pos=[],uv=[],ix=[],N=64,H=rows.length*6;
  for(let j=0;j<=H;j++){
   const q=linea.getPoint(j/H);
   for(let i=0;i<=N;i++){const a=i/N*2*Math.PI,k=pos.length/3;pos.push(q.x*Math.cos(a),q.y,q.z*Math.sin(a));uv.push(i/N,j/H);if(i&&j)ix.push(k-N-2,k-1,k-N-1,k-1,k,k-N-1)}
  }
  const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));geo.setAttribute("uv",new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();return pezzo(geo,mat,...off)
 }
 function segmento(a,b,w,r){
  const u=new T.Vector3(...a),v=new T.Vector3(...b),dir=v.clone().sub(u),h=dir.length();
  const o=forma([[0,0,0],[r*.71,.025,r*.68],[r,.24*h,r*.94],[w,.69*h,w*.97],[w*.83,h-.02,w*.81],[0,h,0]],a);
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize())
 }
 forma([[0,.831,0],[.142,.846,.1],[.183,.91,.117],[.169,.976,.11],[.125,1.103,.091],[.142,1.236,.107],[.163,1.335,.098],[.176,1.392,.075],[.063,1.445,.058],[.046,1.473,.044],[0,1.481,0]]);
 pezzo(new T.CylinderGeometry(.042,.044,.058,56),bordo,0,1.478,0);
 forma([[0,1.497,0],[.052,1.518,.057],[.081,1.606,.085],[.075,1.677,.078],[.041,1.717,.045],[0,1.726,0]],[0,0,.009]);
 for(const s of [-1,1]){
  const sp=[s*.172,1.373,0],go=[s*.239,1.089,-.023],po=[s*.258,.848,.032],an=[s*.098,.864,0],gi=[s*.114,.503,.013],ca=[s*.129,.085,-.021];
  for(const [p,w] of [[sp,.05],[go,.032],[po,.023],[an,.068],[gi,.048],[ca,.031]])sfera(...p,w,w,w,nodo);
  segmento(go,sp,.052,.04);segmento(po,go,.039,.025);
  segmento(gi,an,.081,.055);segmento(ca,gi,.06,.03);
  sfera(s*.26,.78,.044,.024,.073,.035).rotation.x=-.19;
  sfera(s*.13,.047,.03,.046,.039,.106);
 }
 pezzo(new T.CylinderGeometry(.263,.267,.015,96),nodo,0,.003,0);
 pezzo(new T.CylinderGeometry(.267,.267,.003,96),bordo,0,.004,0);
 return g
}
function vetrinaFreya(D){
 D.ultimoLookFreya={v:D.v,atGonna:D.atGonna,atCalze:D.atCalze,atScarpe:D.atScarpe,coordinato:D.coordinato};
 soloIntimoFreya(D,false);D.vetrina=true
}
function ritornaFreya(D){
 if(D.ultimoLookFreya)Object.assign(D,D.ultimoLookFreya);
 D.vetrina=false;delete D.ultimoLookFreya
}

function soloIntimoFreya(D,tieni){
 D.vetrina=false;
 const i=tieni&&D.v.intimo;
 D.v=i?{intimo:i}:{};
 D.atGonna=D.atCalze=D.atScarpe=false;
}
function camerino(){
 pulisci();
 const D=stato3();
 if(window.FreyaLocale&&!D.inizializzataFreya){
  D.inizializzataFreya=true;
  if(!D.mio){Object.assign(D,{freyaLocale:true,atelierFreya:true,mio:true,clip:false,idFile:'freya-locale',atCalze:true,atScarpe:true,atGonna:true,coordinato:"A",gia:1})}
  salva()
 }
 if(!Object.keys(D.v).length&&!D.gia){D.v=lookCasuale();D.gia=1;salva()}
 const box=el("section","","scena");
 el("button","‹ Indietro","su",box,()=>mostra());
 const v=el("div","","viste",box);["Intera","Busto","Viso","Gambe"].forEach(n=>el("button",n,"",v,()=>vivo&&vivo.vista(n)));
 const ar=el("div","","arnesi",box);
 el("button","Foto","",ar,()=>vivo&&vivo.foto(async b=>{
  if(!b)return alert("Foto non riuscita.");const f=new File([b],"camerino.png",{type:"image/png"});
  if(matchMedia("(pointer:coarse)").matches&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==="AbortError")return}}
  const u=URL.createObjectURL(b),l=document.createElement("a");l.href=u;l.download="camerino.png";l.click();setTimeout(()=>URL.revokeObjectURL(u),5e3)}));
 if(box.requestFullscreen)el("button","Schermo intero","",ar,()=>document.fullscreenElement?document.exitFullscreen():box.requestFullscreen().catch(()=>{}));
 const pm=el("div","","posa-mia",box),car=el("p","","carico",box);car.hidden=true;car.setAttribute("role","status");
 RL.stato.dopo=(n,err)=>{if(!car.isConnected)return;car.hidden=!n;car.textContent=n?"Carico texture e luci"+(livello3()==="massima"?" 8K":"")+": "+n+(n===1?" file":" file"):""};
 const mani=()=>D.mani===undefined?fine():D.mani;
 function comandiPosa(){
  pm.replaceChildren();const m=el("button",mani()?"Muovi il corpo: sì":"Muovi il corpo: no",mani()?"on":"",pm,()=>{D.mani=!mani();if(D.mani)D.clip=false;if(D.mani&&D.posa==="ferma"){D.posa="eleganza";if(vivo)vivo.aggiorna()}salva();comandiPosa()});m.setAttribute("aria-pressed",mani());
  if(D.posa==="mia"){if(vivo&&vivo.puoAnnullare())el("button","Annulla","",pm,()=>{vivo.annulla();salva();comandiPosa()});el("button","Rimetti in posa","",pm,()=>{D.posa=D.prima&&D.prima!=="mia"?D.prima:"eleganza";salva();comandiPosa();if(schedaP==="posa")disegna()})}}

 const pan=el("section","","pannello"),testa3=el("div","","capo-pan",pan),sch=el("div","","schede",testa3),ind=el("div","","indosso",testa3),fo=el("div","","foglio",pan);
 sch.setAttribute("role","tablist");ind.setAttribute("aria-label","Capi indossati");
 const inCima=()=>{if(getComputedStyle(pan).overflowY==="auto")pan.scrollTop=0;else{const y=pan.getBoundingClientRect().top+scrollY-box.offsetHeight;if(scrollY>y)scrollTo(0,y)}};
 const vai=(s,su)=>{schedaP=s;disegna();if(su!==false)inCima()};
 const rifai=()=>{if(vivo)vivo.aggiorna();disegnaIndosso()};
 function disegnaSchede(){sch.replaceChildren();SCHEDE.forEach(([k,n])=>{const b=el("button",n,"",sch,()=>vai(k));b.setAttribute("role","tab");b.setAttribute("aria-selected",k===schedaP)})}
 // Ciò che indossa resta sempre in vista: il nome porta al suo reparto, la croce lo toglie
 function disegnaIndosso(){
  const x0=ind.scrollLeft;ind.replaceChildren();const l=Object.entries(D.v);
  const usaFreya=D.mio&&D.atelierFreya;
  if(usaFreya&&D.vetrina){
   el("em","Manichino da vetrina","",ind);
   el("button","Torna al look","azione",ind,()=>{ritornaFreya(D);salva();rifai();disegna(true)});
   return
  }
  if(usaFreya)el("button","Solo intimo","azione",ind,()=>{soloIntimoFreya(D,true);salva();rifai();disegna(true)});
  if(!l.length){el("em",usaFreya?(D.atGonna?"Gonna bordeaux":"Freya 8K"):"Scegli un capo qui sotto.","",ind);
   if(usaFreya)el("button","Togli tutto","azione",ind,()=>{vetrinaFreya(D);salva();rifai();disegna(true)});
   return}
  l.forEach(([p,x])=>{const c=el("div","","capino",ind),a=el("button",NOMI_POSTI[p]||p,"",c,()=>{repartoP=SEZ.includes(x.c)?x.c:"Abiti";fonteP="lib";cercaP="";quanti=30;apertoP=true;vai("vestiti")});a.title=x.n;a.setAttribute("aria-label",(NOMI_POSTI[p]||p)+": "+x.n);
   const t=el("button","✕","via",c,()=>{delete D.v[p];salva();rifai();if(schedaP==="vestiti")disegna()});t.setAttribute("aria-label","Togli "+x.n)});
  el("button","Salva look","azione",ind,()=>{dati.looks=dati.looks||[];dati.looks.unshift({nome:"Look dal Camerino",pezzi:l.map(([,x])=>({n:x.n,c:x.c})),d:Date.now()});salva();petali();alert("Salvato nel Lookbook.")});
  el("button","Togli tutto","azione",ind,()=>{if(usaFreya)vetrinaFreya(D);else D.v={};salva();rifai();if(schedaP==="vestiti")disegna()});ind.scrollLeft=x0}

 const FOGLI={
 vestiti(){
  if(D.mio&&D.atelierFreya){
   const pa=el("section","","card",fo);el("h2","Atelier Freya", "", pa);el("p",D.vetrina?"Espositore statico senza indumenti. Scegli un capo per tornare a Freya.":"Togli tutto passa al manichino da vetrina senza indumenti.","",pa);
   el("button","Sottoveste nera e parigine rosa","vuoto",pa,()=>{
     const scegli=(c,n)=>{const it=LIB[c]?.find(x=>x.n===n);return it?{n,c,k:it.k}:null};
     const a=scegli("Abiti","Sottoveste nera in pizzo"),k=scegli("Calze","Parigine rosa con fiocco");
     if(!a||!k)return;
     D.vetrina=false;D.v={abito:a,calze:k};D.coordinato="A";D.atScarpe=false;D.atCalze=false;D.atGonna=false;
     salva();rifai();disegna(true)
   });
   el("p","Intimo di base. Per vedere il coordinato senza vestiti premi Solo intimo.","",pa);
   scelte(pa,[["A","Bustier granata"],["C","Reggiseno e slip avorio"]],x=>(D.coordinato||"A")===x,x=>{D.vetrina=false;D.coordinato=x;delete D.v.intimo;salva();rifai();disegna(true)});
   const toggles=el("div","","chip",pa);
   for(const [k,n,p] of [["atGonna","Gonna bordeaux","gonna"],["atCalze","Plumetis","calze"]]){
    const attiva=!!D[k]&&!D.v[p]&&!(p==="gonna"&&D.v.abito);
    const bt=el("button",(attiva?"Togli ":"Indossa ")+n.toLowerCase(),attiva?"on":"",toggles,()=>{D.vetrina=false;D[k]=!attiva;delete D.v[p];if(p==="gonna")delete D.v.abito;salva();rifai();disegna(true)});bt.setAttribute("aria-pressed",String(attiva));
   }
  }
  const s=el("section","","",fo),ce=el("div","","cerca",s),q=el("input","","",ce);q.type="search";q.placeholder="Cerca un capo";q.value=cercaP;q.setAttribute("aria-label","Cerca un capo");
  const fs=el("select","","",ce);fs.setAttribute("aria-label","Da dove");[["lib","Libreria"],["miei","I miei capi"]].forEach(([k,n])=>{const o=el("option",n,"",fs);o.value=k;o.selected=k===fonteP});fs.onchange=()=>{fonteP=fs.value;quanti=30;disegna()};
  const re=el("div","","reparti",s),usati=new Set(Object.values(D.v).map(x=>x.c));
  SEZ.filter(x=>fonteP==="miei"||LIB[x]).forEach(x=>{const b=el("button",SEZN[x]||x,(x===repartoP?"on ":"")+(usati.has(x)?"pieno":""),re,()=>{repartoP=x;cercaP="";quanti=30;disegna()});if(x===repartoP)b.setAttribute("aria-current","true")});
  // I capi di questo reparto che indossa adesso, con stoffa e colore a portata di mano
  Object.entries(D.v).filter(([,x])=>x.c===repartoP).forEach(([p,x])=>{
   const a=el("div","","addosso",s),r=el("div","","",a);el("strong",x.n,"",r);el("button","Togli","link",r,()=>{delete D.v[p];salva();rifai();disegna()});
   if(["Parrucche","Beauty"].includes(x.c))return;
   const k=chiaveCapo(x),M=D.capiMiei=D.capiMiei||{},de=el("details","","",a);de.open=apertoP;el("summary","Colore, stoffa e texture","",de);de.ontoggle=()=>{apertoP=de.open};
   const cambia=(c,v)=>{M[k]={...(M[k]||{})};if(v===null)delete M[k][c];else M[k][c]=v;if(!Object.keys(M[k]).length)delete M[k];salva();if(vivo)vivo.aggiorna()};
   el("p","Colore","",de);const t=el("div","","toni",de),scelto=()=>(M[k]||{}).colore||null,segna=()=>[...t.children].forEach(b=>b.classList.toggle("on",(b.dataset.c||null)===scelto()));
   const o=el("button","","",t,()=>{cambia("colore",null);segna()});o.style.background="linear-gradient(135deg,transparent 46%,var(--acc) 47% 53%,transparent 54%),"+(COL[x.k[1]]||"#d98bb0");o.setAttribute("aria-label","Colore originale");o.title="Originale";
   [...new Set(Object.values(COL))].forEach(c=>{const b=el("button","","",t,()=>{cambia("colore",c);segna()});b.dataset.c=c;b.style.background=c;b.setAttribute("aria-label","Colore "+c)});
   const lb=el("label","","libero",t),ci=el("input","","",lb);lb.title="Un altro colore";ci.type="color";ci.value=scelto()||"#b8286a";ci.setAttribute("aria-label","Scegli un colore qualsiasi");ci.onchange=()=>{lb.dataset.c=ci.value;cambia("colore",ci.value);segna()};if(scelto()&&!Object.values(COL).includes(scelto()))lb.dataset.c=scelto();segna();
   if(x.c!=="Calze"){el("p","Stoffa","",de);const se=el("select","","",de);se.setAttribute("aria-label","Stoffa di "+x.n);Object.entries(RL.NOMI).forEach(([c,n])=>{const z=el("option",n,"",se);z.value=c;z.selected=c===((M[k]||{}).stoffa||"auto")});se.onchange=()=>cambia("stoffa",se.value==="auto"?null:se.value)}
   voceTexture(de,k,"La tua texture","Una foto del tessuto vista da sopra")});
  const zona=el("div","","",s);
  const riempi=()=>{
   zona.replaceChildren();
   const c=cercaP.trim().toLowerCase(),da=x=>(fonteP==="miei"?dati.capi.filter(y=>y.c===x).map(y=>({n:y.n,c:y.c})):(LIB[x]||[]).map(y=>({n:y.n,c:x,k:y.k})));
   // La ricerca guarda in tutti i reparti, partendo da quello aperto
   const tutti=(c?[repartoP,...SEZ.filter(x=>x!==repartoP)].flatMap(da).filter(x=>x.n.toLowerCase().includes(c)):da(repartoP)).filter(x=>posto({n:x.n,c:x.c,k:x.k||figura(x.n,x.c)}));
   if(!tutti.length)return el("p",c?"Nessun capo con questo nome.":"Nessun capo da provare qui.","",zona);
   const l=tutti.slice(0,quanti);vetrina(zona,l);
   const segna=()=>[...zona.querySelectorAll(".capo")].forEach((a,i)=>{const p=posto({...l[i],k:l[i].k||figura(l[i].n,l[i].c)}),su=D.v[p]&&D.v[p].n===l[i].n;a.classList.toggle("indossato",!!su);const b=a.querySelector(".foto");b.setAttribute("aria-label",(su?"Togli ":"Prova ")+l[i].n);b.setAttribute("aria-pressed",!!su)});
   [...zona.querySelectorAll(".capo")].forEach((a,i)=>{const f=()=>{const y=pan.scrollTop,w=scrollY;indossa(l[i]);rifai();if(cercaP){segna()}else{disegna();pan.scrollTop=y;scrollTo(0,w)}};a.querySelector(".foto").onclick=f;a.querySelector(".nome").onclick=f});segna();
   if(tutti.length>quanti)el("button","Mostra altri","vuoto",zona,()=>{quanti+=30;riempi()})};
  q.oninput=()=>{cercaP=q.value;quanti=30;riempi()};riempi()},

 corpo(){
  const k=el("section","","",fo);el("h2","Le misure","",k);const t=el("div","","",k);t.id="misure-cm";t.setAttribute("role","status");scriviMisure(t);
  const BASE={seno:1,vita:1,fianchi:1,sedere:1,spalle:1},ri=el("div","","",k);
  const cursori=()=>{ri.replaceChildren();[["Seno","seno",0,2],["Vita","vita",.82,1.15],["Fianchi","fianchi",.88,1.22],["Sedere","sedere",.4,2],["Spalle","spalle",.92,1.08]].forEach(([n,x,a,b])=>{D[x]=Math.max(a,Math.min(b,D[x]));cursore(ri,n,a,b,.01,D[x],perc,z=>{D[x]=z;if(vivo)vivo.aggiorna()})})};cursori();
  scelte(k,[[false,"Senza metro"],[true,"Mostra il metro sul corpo"]],x=>x===metroSu(),x=>{D.metro=x;salva();disegna(true);if(vivo)vivo.aggiorna()});
  el("button","Riporta le misure all'inizio","link",k,()=>{Object.assign(D,BASE);salva();cursori();if(vivo)vivo.aggiorna()});
  const c=el("section","","",fo);el("h2","Corpo","",c);scelte(c,[["donna","Donna"],["trans","Trans"]],x=>x===D.corpo,x=>{D.corpo=x;salva();disegna(true);if(vivo)vivo.aggiorna()});
  if(D.corpo==="trans")cursore(c,"Rilievo sotto l'intimo",.15,1,.05,D.rilievo,perc,x=>{D.rilievo=x;if(vivo)vivo.aggiorna()});
  const toni=(pd,n,x,l)=>{el("p",n,"",pd);const r=el("div","","toni",pd);l.forEach((q,i)=>{const b=el("button","",D[x]===q?"on":"",r,()=>{D[x]=q;salva();[...r.children].forEach(z=>z.className="");b.className="on";if(vivo)vivo.aggiorna()});b.style.background=q;b.setAttribute("aria-label",n+" "+(i+1))})};
  toni(c,"Tono della pelle","pelle",PELLI);toni(c,"Capelli, senza parrucca","chioma",CAPELLI);
  const f=el("section","","",fo);el("h2","Viso","",f);el("p","Trucco","",f);scelte(f,[[.12,"Acqua e sapone"],[.6,"Leggero"],[1,"Da sera"]],x=>x===D.trucco,x=>{D.trucco=x;salva();disegna(true);if(vivo)vivo.aggiorna()});
  toni(f,"Occhi","iride",IRIDI);const seg=x=>(x>0?"+":"")+Math.round(x*100);[...VISO,["Sorriso","vsorriso"]].forEach(([n,x])=>cursore(f,n,-1,1,.05,D[x],seg,z=>{D[x]=z;if(vivo)vivo.aggiorna()}))},

 posa(){
  const s=el("section","","",fo);el("h2","Posa","",s);
  const metti=x=>{if(sfilata)finisci();D.clip=false;const c=(x==="ferma")!==(D.posa==="ferma");if(D.posa!=="mia")D.prima=D.posa;D.posa=x;salva();if(c&&vivo)vivo.aggiorna();comandiPosa();disegna(true)};
  scelte(s,[...M3.POSE,...(window.TOCCO.buona(D.mia)?[["mia","La mia posa"]]:[])],x=>x===D.posa,metti);
  el("p",mani()?"Trascina una parte del corpo: mano, braccio, piede, gamba, testa, busto o bacino. Mentre la tieni, la rotella la porta avanti o indietro. Gonne e abiti morbidi si tirano allo stesso modo.":"Accendi «Muovi il corpo» sulla scena per trascinare braccia, gambe, testa e busto.","",s);
  const p=D.pose=D.pose||[];
  if(D.posa==="mia")el("button","Salva questa posa","vuoto",s,()=>{const n=prompt("Che nome diamo a questa posa?","Posa "+(p.length+1));if(!n)return;p.push({n:n.trim()||"Posa",p:window.TOCCO.copiaPosa(D.mia)});salva();disegna(true)});
  if(p.length){el("p","Le tue pose","",s);const c=el("div","","indosso",s);c.style.flexWrap="wrap";p.forEach((x,i)=>{const b=el("div","","capino",c);el("button",x.n,"",b,()=>{D.mia=JSON.parse(JSON.stringify(x.p));metti("mia")});const t=el("button","✕","via",b,()=>{if(confirm("Eliminare «"+x.n+"»?")){p.splice(i,1);salva();disegna(true)}});t.setAttribute("aria-label","Elimina "+x.n)})}
  if(D.atelierFreya){
   const f=el("section","","",fo);el("h2","Fisica e capelli","",f);
   const toggle=(key,on,off,defaultOn=false)=>scelte(f,[[true,on],[false,off]],x=>x===(D[key]??defaultOn),x=>{D[key]=x;salva();disegna(true)});
   toggle('fyBody','Corpo dinamico','Corpo stabile',true);
   cursore(f,"Gravità",0,1.5,.05,D.fyGravity??1,perc,x=>{D.fyGravity=x});
   toggle('fyEdit','Muovi capelli','Ruota normalmente');
   if(D.fyEdit){
    toggle('fyHold','Mantieni posizione','Lascia ricadere');
    el('p','Ruota la modella di spalle trascinando lo sfondo. Afferra i ricci sotto la nuca e trascina a sinistra, al centro o a destra. Usa la rotella per la profondità. Le radici restano ferme.','',f)
   }
   el("button","Ripristina capelli","vuoto",f,()=>{D.fyPins={};D.fyReset=Date.now();salva()})
  }
  const g=el("section","","",fo);el("h2","Movimento","",g);cursore(g,"Vento su capelli e gonne",0,1,.05,D.vento||0,x=>x?perc(x):"fermo",x=>{D.vento=x});
  if(D.posa!=="ferma"&&D.posa!=="mia")scelte(g,[[true,"Ti guarda"],[false,"Sguardo libero"]],x=>x===D.guarda,x=>{D.guarda=x;salva();disegna(true)})},

 texture(){
  const c=el("section","","",fo);el("h2","Pelle, capelli e viso","",c);
  const vp=el("div","","",c),rp=()=>{vp.replaceChildren();voceTexture(vp,"pelle","Pelle","Una mappa, o un pacchetto con colore e lucido insieme")};rp();vocePelleSkyrim(c,rp);voceTexture(c,"capelli","Capelli","In alto le radici, in basso le punte");voceTexture(c,"occhi","Occhi","Un'iride quadrata, vista di fronte");voceTexture(c,"labbra","Labbra","Copre le labbra");
  el("button","Scarica il foglio della pelle da colorare","link",c,foglioUV);el("small","Le immagini restano in questo browser e non entrano nel backup.","",c);
  const l=Object.values(D.v).filter(x=>!["Parrucche","Beauty"].includes(x.c));
  if(l.length){const s=el("section","","",fo);el("h2","Capi che indossa","",s);l.forEach(x=>voceTexture(s,chiaveCapo(x),x.n,"Stoffa del sito"))}
  const m=el("section","","",fo),rm=()=>{m.replaceChildren();cartaMio(m,rm);if(vivo)vivo.aggiorna()};cartaMio(m,rm)},

 scena(){
  const s=el("section","","",fo);el("h2","Ambiente","",s);scelte(s,M3.SCENE,x=>x===D.scena,x=>{D.scena=x;if(sfilata)sfilata.scena=x;salva();if(vivo)vivo.palco();disegna(true)});
  const q=el("section","","",fo);el("h2","Qualità","",q);scelte(q,[["auto","Automatica"],["leggera","Leggera"],["alta","Alta"],["massima","Massima 8K"]],x=>x===D.qualita,x=>{D.qualita=x;salva();camerino()});
  el("p","Massima 8K scarica circa 110 MB per ogni stoffa la prima volta, poi resta nella memoria del browser. Serve una buona scheda grafica.","",q);
  const p=el("section","","",fo);el("h2","Look e sfilata","",p);const d=el("div","","due",p);
  el("button","Sorprendimi","vuoto",d,()=>{if(sfilata)finisci();D.v=lookCasuale();salva();rifai()});
  el("button",sfilata?"Ferma la sfilata":"Avvia la sfilata","btn",d,()=>{
   if(sfilata)return finisci();
   sfilata={i:-1,v:D.v,posa:D.posa,scena:D.scena,dopo:disegnaIndosso,fine(){if(box.isConnected){if(vivo){vivo.palco();vivo.aggiorna()}disegna(true);disegnaIndosso();comandiPosa()}}};
   D.vetrina=false;D.clip=false;D.posa="passerella";D.scena="passerella";if(vivo){vivo.palco();vivo.aggiorna()}disegna(true);disegnaIndosso();comandiPosa()});
  if(sfilata)el("small",(dati.looks||[]).length?"Sfilano i look del tuo Lookbook. Cambiano in fondo alla passerella.":"Il Lookbook è vuoto: sfilano look a sorpresa. Salvane qualcuno per vederli qui.","",p);
  el("p","Modello: MakeHuman e CharacterCreator. Stoffe e luci: Poly Haven. Licenza CC0.","fonte",fo)}};
 function disegna(resta){const y=pan.scrollTop,w=scrollY;disegnaSchede();disegnaIndosso();fo.replaceChildren();FOGLI[schedaP]();if(resta){pan.scrollTop=y;scrollTo(0,w)}}
 disegna();comandiPosa();
 apriScena(box).then(()=>{if(vivo)vivo.suPosa=()=>{comandiPosa();if(schedaP==="posa")disegna(true)}})}

// Gli aggiornamenti in sottofondo (foto dei negozi) non devono chiudere il Camerino aperto
const mostra0=mostra;mostra=function(r){if(r===true&&app.querySelector(".scena"))return;return mostra0(r)};
atelier=camerinoApri;function camerinoApri(){camerino()}
const armadio0=pagine.armadio;
pagine.armadio=function(){armadio0();const b=el("button","Camerino 3D","btn",app,camerino);app.insertBefore(b,app.children[1])};
const scheda0=scheda;
scheda=function(n,c){
 scheda0(n,c);
 const y=(LIB[c]||[]).find(x=>x.n===n),it={n,c,k:y?y.k:figura(n,c)};
 if(!posto(it))return;
 const b=el("button","Prova sul modello 3D","btn",app,()=>{
  const v=stato3().v,p=posto(it);if(!v[p]||v[p].n!==n)indossa(it);
  if(SEZ.includes(c))repartoP=c;camerino()});
 app.insertBefore(b,app.querySelector(".card")||null)};
 // Metro da sarta: circonferenze in centimetri
function contorno(p){
 // Il nastro teso segue il contorno più esterno
 p.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const giro=l=>{const o=[];l.forEach(c=>{while(o.length>1){const a=o[o.length-2],b=o[o.length-1];if((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])>0)break;o.pop()}o.push(c)});o.pop();return o};
 return[...giro(p),...giro(p.slice().reverse())]}
let ultimeMisure=null;function scriviMisure(t){if(!ultimeMisure)return;t.replaceChildren();Object.entries(ultimeMisure).filter(x=>x[1]).forEach(([k,x])=>{const b=el("div","","",t);el("strong",String(Math.round(x.l*100)),"",b);el("span",k,"",b)})}
const metroSu=()=>{const d=stato3();return!!d.metro};
function misura(gruppo,q,freya,coord){
 const {W,G,pelle}=freya||corpoG,n=pelle.geometry.attributes.position.count;
 const corpo=freya?pelle:gruppo.children.find(m=>m.geometry.attributes.position.count===n&&!m.geometry.attributes.taglio);if(!corpo)return;
 const a=coord||corpo.geometry.attributes.position.array,yA=G.anca[1],yB=q.busto-gruppo.position.y,yV=yA+(G.collo[1]-yA)*.42;
 const livello=y=>{
  const p=[];for(let i=0;i<n;i++)if(Math.abs(a[i*3+1]-y)<.009&&W.bs[i]+W.bd[i]<.3)p.push([a[i*3],a[i*3+2]]);
  if(p.length<8)return null;
  const c=contorno(p);let l=0;c.forEach((x,i)=>{const z=c[(i+1)%c.length];l+=Math.hypot(x[0]-z[0],x[1]-z[1])});
  return{y,c,l}};
 const scegli=(da,fino,meglio)=>{let m=null;for(let y=da;y<=fino;y+=.008){const x=livello(y);if(x&&(!m||meglio(x.l,m.l)))m=x}return m};
 const r={Seno:livello(yB),Sottoseno:livello(yB-.08),Vita:scegli(yV-.06,yV+.07,(x,y)=>x<y),Fianchi:scegli(yA-.09,yA+.04,(x,y)=>x>y)};
 const t=document.getElementById("misure-cm");
 ultimeMisure=r;if(t)scriviMisure(t);
 if(!metroSu())return;
 Object.values(r).filter(Boolean).forEach(({y,c})=>{
  const cx=c.reduce((s,p)=>s+p[0],0)/c.length,cz=c.reduce((s,p)=>s+p[1],0)/c.length;
  const punti=c.map(([x,z])=>{const d=Math.hypot(x-cx,z-cz)||1;return new T.Vector3(x+(x-cx)/d*.004,y,z+(z-cz)/d*.004)});
  const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(punti,true),120,.0022,6,true),new T.MeshStandardMaterial({color:"#ff2f86",roughness:.4}));
  m.frustumCulled=false;gruppo.add(m)})}
const costruisci0=costruisci;
costruisci=function(gruppo,te,capelli){const q=costruisci0(gruppo,te,capelli);try{misura(gruppo,q)}catch(e){}return q};
 // Ignora le regolazioni danneggiate, così il corpo non si deforma mai
const cuoci0=cuoci;
cuoci=function(m,w){
 const mp=m.geometry.morphAttributes.position||[],d=m.morphTargetDictionary||{},buoni={};
 Object.entries(w).forEach(([k,v])=>{
  const a=mp[d[k]];if(!a)return;
  if(a.sano===undefined){
   let x=0;for(let i=0;i<a.count;i++)x=Math.max(x,Math.abs(a.getX(i)),Math.abs(a.getY(i)),Math.abs(a.getZ(i)));
   a.sano=x<.45}
  if(a.sano)buoni[k]=v});
 return cuoci0(m,buoni)};
})();

window.CAMERINO=function(){return dati.modello?.freya6&&dati.modello?.mio?atelier():standard()}
})();