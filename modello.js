(()=>{
const st=document.createElement("style");
st.textContent=`
.scena{position:sticky;top:0;z-index:4;margin:0 -20px 18px;height:62vh;min-height:380px;background:radial-gradient(circle at 50% 35%,#fdeef4,#dfa9c0 62%,#84335a);overflow:hidden;touch-action:none}
.scena canvas{display:block;width:100%;height:100%}
.scena .su{position:absolute;left:12px;top:calc(12px + env(safe-area-inset-top));border:0;border-radius:99px;background:#3b1626b3;color:#fff;padding:9px 16px}
.scena .viste{position:absolute;right:12px;bottom:12px;display:flex;flex-direction:column;gap:8px}
.scena .viste button{border:0;border-radius:99px;background:#3b1626b3;color:#fff;padding:8px 14px;font-size:13px}
.scena p{position:absolute;left:20px;right:20px;top:45%;text-align:center;color:#3b1626}
.provino .vetrina{display:grid;grid-template-columns:repeat(3,1fr);gap:14px 8px;margin:12px 0}
.provino .capo .link{display:none}.provino .capo .nome{font-size:13px;line-height:1.25;margin:6px 0 0}
.provino .foto{padding:6px}.provino .foto.mia{padding:0}
.toni{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px}
.toni button{width:38px;height:38px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px var(--filo)}
.toni .on{box-shadow:0 0 0 3px var(--acc)}`;
document.head.append(st);

const FONTE="https://raw.githubusercontent.com/kblood/CharacterCreator/master/output/";
const PELLI=["#f3d3c0","#e6b698","#cf9a74","#a06a48","#68422f"],CAPELLI=["#241814","#5d3826","#b97a42","#ead09a","#a52f1c","#f09cc2","#b195da"];
let T=null,Carica=null,corpoG=null;
const capelliG={};
function stato3(){
 const d=dati.modello=dati.modello||{},b={seno:1,vita:1,fianchi:1,sedere:1,spalle:1,pelle:PELLI[0],chioma:CAPELLI[1],v:{}};
 Object.keys(b).forEach(k=>{if(!(k in d))d[k]=b[k]});
 if(!PELLI.includes(d.pelle))d.pelle=PELLI[0];
 return d}
async function motore(){
 if(T)return;
 const v="three@0.180.0",vie=[["https://cdn.jsdelivr.net/npm/"+v+"/+esm","https://cdn.jsdelivr.net/npm/"+v+"/examples/jsm/loaders/GLTFLoader.js/+esm"],["https://esm.sh/"+v,"https://esm.sh/"+v+"/examples/jsm/loaders/GLTFLoader.js"]];
 let err;
 for(const [a,b] of vie)try{const t=await import(a),l=await import(b);Carica=new l.GLTFLoader();T=t;return}catch(e){err=e}
 throw err}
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
function pesi(m,P){
 // Nomi letti dal modello: sesso, taglia del seno e correzioni combinate
 const d=m.morphTargetDictionary||{},n=Object.keys(d),puri=n.filter(x=>!/^corr/i.test(x)),w={};
 const fem=puri.find(x=>/female/i.test(x))||puri.find(x=>/(gender|sex).*(min|neg|low|_f$)/i.test(x));
 if(fem)w[fem]=1;
 const su=puri.find(x=>/cup.*(max|pos)/i.test(x)),giu=puri.find(x=>/cup.*(min|neg)/i.test(x)),sodo=puri.find(x=>/firm.*(max|pos)/i.test(x));
 const s=P.seno-1;if(s>0&&su)w[su]=s;if(s<0&&giu)w[giu]=-s;if(sodo)w[sodo]=.6;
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
   const t=document.createElement("canvas");t.width=t.height=256;const q=i.naturalWidth/w;
   t.getContext("2d").drawImage(i,meglio.x*q,meglio.y*q,L*q,L*q,0,0,256,256);URL.revokeObjectURL(url);
   return{tela:t,lato:L/240*.9}}
  URL.revokeObjectURL(url);
  let r=0,v=0,a=0,n=0;for(let y=Math.round(h*zona[0]);y<h*zona[1];y+=2)for(let x=Math.round(w*.2);x<w*.8;x+=2){const q=y*w+x;if(tipo[q]===0){r+=d[q*4];v+=d[q*4+1];a+=d[q*4+2];n++}}
  return n>40?{colore:"rgb("+[r,v,a].map(x=>Math.round(x/n)).join()+")"}:null})().catch(()=>null);
 tessuti.set(k,p);return p}
function stoffa(it,te,taglia){
 const n=it.n.toLowerCase(),o={color:COL[it.k[1]]||"#d98bb0",roughness:.72,side:T.DoubleSide};
 if(te&&te.tela){const t=new T.CanvasTexture(te.tela);t.wrapS=t.wrapT=T.MirroredRepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;o.map=t;o.color="#ffffff"}
 else if(te&&te.colore)o.color=te.colore;
 if(/raso|seta/.test(n))Object.assign(o,{roughness:.34,sheen:.8,sheenRoughness:.3});
 if(/pelle|vernice|lattice|lucid/.test(n)||it.c==="Scarpe"&&!/velluto|scamosc|raso/.test(n))Object.assign(o,{roughness:.3,clearcoat:.9,clearcoatRoughness:.15});
 if(/paillettes|strass|glitter|luccic/.test(n))Object.assign(o,{roughness:.28,metalness:.45});
 if(/velat|trasparen|tulle|chiffon|a rete/.test(n))Object.assign(o,{transparent:true,opacity:/a rete/.test(n)?.7:.62});
 const m=new T.MeshPhysicalMaterial(o);
 if(taglia){
  m.onBeforeCompile=s=>{
   s.vertexShader="attribute float taglio;varying float vTaglio;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvTaglio=taglio;");
   s.fragmentShader="varying float vTaglio;\n"+s.fragmentShader.replace("#include <clipping_planes_fragment>","#include <clipping_planes_fragment>\nif(vTaglio<0.0)discard;")};
  m.customProgramCacheKey=()=>"taglio"}
 return m}

// ---------- Dove va ogni capo ----------
function posto(it){
 const f=it.k[0],n=it.n;
 switch(it.c){
  case"Abiti":return"abito";case"Top":return"top";case"Gonne":case"Pantaloni":return"gonna";case"Completi":return"abito";
  case"Costumi":case"Lingerie":return/Vestaglia|Kimono/.test(n)?"giacca":"intimo";
  case"Calze":return"calze";case"Scarpe":return"scarpe";case"Parrucche":return"parrucca";case"Giacche":return"giacca";
  case"Beauty":return f==="rossetto"||/gloss|Rossetto/i.test(n)?"labbra":null;
  case"Accessori":return["collana","perle","choker"].includes(f)?"collo":f==="orecchini"?"orecchini":f==="guanti"?"mani":f==="cintura"?"vita":null}
 return null}
const NOMI_POSTI={abito:"Abito",top:"Top",gonna:"Sotto",intimo:"Intimo",calze:"Calze",scarpe:"Scarpe",parrucca:"Capelli",giacca:"Sopra",labbra:"Labbra",collo:"Collo",orecchini:"Orecchini",mani:"Mani",vita:"Vita"};
function indossa(x){
 const it={n:x.n,c:x.c,k:x.k||figura(x.n,x.c)},p=posto(it),d=stato3();
 if(!p)return false;
 if(d.v[p]&&d.v[p].n===it.n)delete d.v[p];
 else{if(p==="abito"){delete d.v.top;delete d.v.gonna}if(p==="top"||p==="gonna")delete d.v.abito;d.v[p]=it}
 salva();return true}
const tipoCapelli=n=>/Coda/.test(n)?"ponytail01":/caschetto/.test(n)?"bob01":/corta/.test(n)?"short02":/afro|ricci/i.test(n)?"afro01":/trecc/i.test(n)?"braid01":"long01";
async function caricaCapelli(id){return capelliG[id]=capelliG[id]||Carica.loadAsync(FONTE+"hair_"+id+".glb").then(g=>parti(g.scene)).catch(()=>null)}

// ---------- Costruzione ----------
function tinge(m,colore){
 const c=new T.Color(colore),t=m.userData&&m.userData.tint;
 if(m.color)m.color.copy(c).multiplyScalar(t&&t.gain?t.gain:1)}
function costruisci(gruppo,te,capelli){
 const P=stato3(),V=P.v,B=corpoG,{W,G}=B,w=pesi(B.pelle,P);
 const aggiungi=(g,m)=>{const x=new T.Mesh(g,m);x.frustumCulled=false;gruppo.add(x);return x};
 const n=B.pelle.geometry.attributes.position.count,R=cuoci(B.pelle,w);
 const braccio=i=>W.bs[i]+W.bd[i],piedeW=i=>W.ps[i]+W.pd[i];
 const yA=G.anca[1],yN=G.collo[1],yG=G.ginocchio?G.ginocchio[1]:yA*.53,yC=G.caviglia[1],yS=G.spalla[1],H=yN-yA;
 let cz=0,nz=0;for(let i=0;i<n;i++)if(Math.abs(R[i*3+1]-yA)<.04&&braccio(i)<.2){cz+=R[i*3+2];nz++}cz/=nz||1;
 // Misure regolabili: vita, fianchi, spalle e sedere
 const yVita=yA+H*.42,forma=(o,tot,arm)=>{
  for(let i=0;i<tot;i++){
   const y=o[i*3+1],b=arm?arm(i):0,k=1-Math.min(1,b);
   const f=1+((P.vita-1)*cam(y-yVita,H*.2)+(P.fianchi-1)*cam(y-(yA-.01),H*.32))*k+(P.spalle-1)*cam(y-yS,H*.22);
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

 // Posa: braccia rilassate e piede sul tacco
 const Sc=V.scarpe,sn=Sc?Sc.n:"",plat=/plateau/i.test(sn)?.045:0,inclina=!Sc?0:/spillo/i.test(sn)?.74:plat?.78:/Mary|Stival/i.test(sn)?.5:.62;
 const pol=G.polso||[G.spalla[0]*2.6,yS-.35,0],al=Math.atan2(yS-pol[1],Math.abs(pol[0])-Math.abs(G.spalla[0])),gira=Math.max(0,Math.min(.62,1.28-al)),lungo=Math.hypot(pol[0]-G.spalla[0],pol[1]-yS,pol[2]-G.spalla[2]);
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
 // Normali unite sulle cuciture
 const idx=B.pelle.geometry.index.array,acc=new Float32Array(B.gruppi*3),N=new Float32Array(n*3);
 for(let t=0;t<idx.length;t+=3){
  const [a,b,c]=[idx[t]*3,idx[t+1]*3,idx[t+2]*3],ux=Q[b]-Q[a],uy=Q[b+1]-Q[a+1],uz=Q[b+2]-Q[a+2],vx=Q[c]-Q[a],vy=Q[c+1]-Q[a+1],vz=Q[c+2]-Q[a+2];
  const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;
  [idx[t],idx[t+1],idx[t+2]].forEach(i=>{const g=B.gemello[i]*3;acc[g]+=x;acc[g+1]+=y;acc[g+2]+=z})}
 for(let i=0;i<n;i++){const g=B.gemello[i]*3,l=Math.hypot(acc[g],acc[g+1],acc[g+2])||1;N[i*3]=acc[g]/l;N[i*3+1]=acc[g+1]/l;N[i*3+2]=acc[g+2]/l}
 const statico=(m,pos,nor)=>{
  const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(pos,3));
  ["uv","uv1","color"].forEach(k=>{if(m.geometry.attributes[k])g.setAttribute(k,m.geometry.attributes[k].clone())});
  if(m.geometry.index)g.setIndex(m.geometry.index.clone());
  if(nor)g.setAttribute("normal",new T.BufferAttribute(nor,3));else g.computeVertexNormals();
  return g};
 B.l.forEach(m=>{
  const mat=(Array.isArray(m.material)?m.material[0]:m.material).clone();
  if(m===B.pelle){tinge(mat,P.pelle);aggiungi(statico(m,Q,N),mat)}
  else{if(/brow|lash/i.test(mat.name+m.name))tinge(mat,"#2b1a14");aggiungi(statico(m,cuoci(m,pesi(m,P))),mat)}});
 if(capelli)capelli.forEach(m=>{
  const mat=(Array.isArray(m.material)?m.material[0]:m.material).clone(),cp=V.parrucca;
  tinge(mat,cp?(cp.k[1]==="n"?"#17110f":COL[cp.k[1]]||P.chioma):P.chioma);aggiungi(statico(m,cuoci(m,pesi(m,P))),mat)});

 // Capo aderente: segue la pelle e viene tagliato lungo i bordi
 const veste=(fn,off,it,mat)=>{
  const tag=new Float32Array(n),tt=it&&te[it.c+"|"+it.n],lato=tt&&tt.lato||.13;
  let c=0;for(let i=0;i<n;i++){tag[i]=fn(i,Math.abs(R[i*3]),R[i*3+1],R[i*3+2]);if(tag[i]>0)c++}
  if(!c)return;
  const pos=new Float32Array(n*3),uv=new Float32Array(n*2),nuovi=[];
  for(let i=0;i<n;i++){
   for(let k=0;k<3;k++)pos[i*3+k]=Q[i*3+k]+N[i*3+k]*off;
   const x=R[i*3],y=R[i*3+1],z=R[i*3+2];
   if(braccio(i)>.5){uv[i*2]=z/lato;uv[i*2+1]=aS[i]*lungo/lato}
   else{const g=y<yCav,xx=g?Math.abs(x)-Math.abs(G.anca[0]):x;uv[i*2]=Math.abs(Math.atan2(xx,z-cz))*(g?.075:.14)/lato;uv[i*2+1]=y/lato}}
  for(let t=0;t<idx.length;t+=3)if(tag[idx[t]]>0||tag[idx[t+1]]>0||tag[idx[t+2]]>0)nuovi.push(idx[t],idx[t+1],idx[t+2]);
  const g=new T.BufferGeometry();
  g.setAttribute("position",new T.BufferAttribute(pos,3));g.setAttribute("normal",new T.BufferAttribute(N.slice(),3));
  g.setAttribute("uv",new T.BufferAttribute(uv,2));g.setAttribute("taglio",new T.BufferAttribute(tag,1));g.setIndex(nuovi);
  return aggiungi(g,mat||stoffa(it,tt,true))};
 const tessutoDi=it=>te[it.c+"|"+it.n];
 const fuoriB=i=>(.45-braccio(i))*.25;
 // Zone del corpo: valori positivi dentro il capo
 const slip=(alto,sgambo)=>(i,x,y)=>Math.min(alto-y,y-(yCav-.012+sgambo*Math.max(0,x-.022)),fuoriB(i));
 const fascia=(giu,su)=>(i,x,y)=>Math.min(su-y,y-giu,fuoriB(i));
 const coppe=(i,x,y,z)=>{const av=z>cz;return Math.min(av?yB+.045+.03*cam(x-xB,.05)-y:yB-.035-y,y-(yB-.075),fuoriB(i))};
 const gambe=(giu,su)=>(i,x,y)=>Math.min(su-y,y-giu,fuoriB(i));
 const manica=fine=>i=>Math.min((braccio(i)-.12)*.25,(fine-aS[i])*lungo,(.5-W.ms[i]-W.md[i])*.2);
 const yMag=yN-.012,spallaCopre=i=>(.75-braccio(i))*.25;

 // Punto della pelle più vicino, per spalline e gioielli
 const sulla=(x,y,avanti,off)=>{let m=1e9,b=-1;for(let i=0;i<n;i++){if(braccio(i)>.35||(avanti?R[i*3+2]<cz:R[i*3+2]>cz))continue;const d=(R[i*3]-x)**2+(R[i*3+1]-y)**2;if(d<m){m=d;b=i}}return b<0?[x,y,cz]:[0,1,2].map(k=>Q[b*3+k]+N[b*3+k]*off)};
 const cima=x=>{let m=-1e9,b=-1;for(let i=0;i<n;i++)if(Math.abs(R[i*3]-x)<.012&&W.testa[i]+W.collo[i]<.35&&R[i*3+1]>m){m=R[i*3+1];b=i}return b<0?[x,yS,cz]:[Q[b*3],Q[b*3+1]+.004,Q[b*3+2]]};
 const filo=(p,r,m)=>aggiungi(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(a=>new T.Vector3(...a))),48,r,8),m);
 const palla=(p,a,b,c,m)=>{const s=aggiungi(new T.SphereGeometry(1,24,16),m);s.position.set(...p);s.scale.set(a,b,c);return s};
 const spalline=(it,su,off,mat)=>[1,-1].forEach(l=>{const x=l*Math.min(.095,xB+.012);filo([sulla(x*.94,su-.012,true,off),sulla(x,su+.05,true,off),cima(x),sulla(x*.96,su+.03,false,off),sulla(x*.85,yB-.045,false,off)],.0042,mat||stoffa(it,tessutoDi(it)))});

 // Gonna: anelli che avvolgono fianchi e gambe
 const NT=96;
 const sezioneCorpo=y=>{
  const r=new Float32Array(NT);
  for(let i=0;i<n;i++){if(Math.abs(R[i*3+1]-y)>.018||braccio(i)>.3)continue;const x=R[i*3],z=R[i*3+2]-cz,a=(Math.round((Math.atan2(z,x)/(2*Math.PI)+1)*NT))%NT;r[a]=Math.max(r[a],Math.hypot(x,z))}
  const o=new Float32Array(NT);
  for(let a=0;a<NT;a++)for(let k=-14;k<=14;k++)o[a]=Math.max(o[a],r[(a+k+NT)%NT]*Math.cos(k/NT*2*Math.PI));
  return o};
 const gonna=(it,su,orlo,o)=>{
  o=o||{};const NY=Math.max(10,Math.round((su-orlo)*42)),pos=[],uv=[],ind=[],tt=tessutoDi(it),lato=tt&&tt.lato||.13,yF=yA-.015,fi=sezioneCorpo(yF),off=o.off||.007;
  for(let j=0;j<=NY;j++){
   const y=su+(orlo-su)*j/NY,s=sezioneCorpo(y),h=Math.max(0,yF-y);
   for(let a=0;a<=NT;a++){
    const q=a%NT,an=a/NT*2*Math.PI;let r=s[q]+off;
    if(h>0){
     let ideale=fi[q]*(1+(o.flare||0)*h);if(o.sirena)ideale=h<.38?fi[q]*.94:fi[q]*(.94+(h-.38)*1.7);
     r=Math.max(r,ideale+off);if(o.pieghe)r*=1+o.pieghe*Math.sin(an*(o.n||16))*Math.min(1,h/.12)}
    pos.push(Math.cos(an)*r,y,cz+Math.sin(an)*r);uv.push(a/NT*.95/lato,y/lato)}}
  for(let j=0;j<NY;j++)for(let a=0;a<NT;a++){const p=j*(NT+1)+a,q=p+NT+1;ind.push(p,p+1,q,q,p+1,q+1)}
  const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setIndex(ind);g.computeVertexNormals();
  const no=g.attributes.normal;for(let j=0;j<=NY;j++){const p=j*(NT+1),q=p+NT,v=new T.Vector3(no.getX(p)+no.getX(q),no.getY(p)+no.getY(q),no.getZ(p)+no.getZ(q)).normalize();no.setXYZ(p,v.x,v.y,v.z);no.setXYZ(q,v.x,v.y,v.z)}
  return aggiungi(g,stoffa(it,tt))};
 const orloMini=yCav-.075,orloMidi=yG-.12,orloLungo=yC+.03;
 const chiudi=(it,su,off)=>{const m=it.n;if(/maniche lunghe/.test(m))veste(manica(.96),off,it);else if(/sbuffo/.test(m))veste(manica(.32),off+.012,it);else if(/spalle scoperte/.test(m))veste(i=>Math.min(manica(.3)(i),(aS[i]-.08)*lungo),off+.004,it);else if(!/senza spalline/.test(m))spalline(it,su,off+.002)};
 const bustoFn=(giu,su)=>(i,x,y,z)=>Math.min((z>cz?su+.028*cam(x-xB,.05):su-.03)-y,y-giu,fuoriB(i));

 // Intimo base, sempre presente quando non c'è altro intimo
 const base=()=>{const m=stoffa({n:"",c:"",k:["","s","-"]},null,true);m.color.set(P.pelle).multiplyScalar(.86);m.roughness=.8;return m};
 const I=V.intimo;
 const haSopra=I&&!/Slip|Perizoma/.test(I.n),haSotto=I&&!/Reggiseno|Bralette/.test(I.n);
// if(!haSotto)veste(slip(yA+.035,.95),.0016,null,base());
// if(!haSopra)veste(coppe,.0016,null,base());
 if(I){
  const m=I.n,f=I.k[0];
  if(/Babydoll|Sottoveste/.test(m)){veste(slip(yA+.03,1.1),.002,I);veste(bustoFn(yA+.06,yB+.05),.005,I);const g=gonna(I,yVita,orloMini,{flare:1.1,pieghe:.03,off:.01});g.material.transparent=true;g.material.opacity=.66;spalline(I,yB+.05,.005)}
  else if(/Corsetto/.test(m)){veste(bustoFn(yA+.075,yB+.045),.006,I);veste(slip(yA+.02,1.2),.002,I);const b=new T.MeshStandardMaterial({color:"#f7e9ee"});for(let k=0;k<6;k++){const y=yVita-.03+k*(yB-yVita)/7;filo([sulla(-.016,y,true,.009),sulla(.016,y+.018,true,.009)],.0014,b);filo([sulla(.016,y,true,.009),sulla(-.016,y+.018,true,.009)],.0014,b)}}
  else if(/Body|intero/.test(m)||f==="body"){veste((i,x,y,z)=>Math.min((z>cz?yB+.045+.03*cam(x-xB,.05):yB-.02)-y,y-(yCav-.012+1.25*Math.max(0,x-.022)),fuoriB(i)),.0025,I);if(!/senza spalline/.test(m))spalline(I,yB+.05,.003)}
  else{
   if(haSotto)veste(slip(/Reggicalze/.test(m)?yA+.02:yA+.03,/Perizoma/.test(m)?1.6:1.15),.0022,I);
   if(haSopra){veste(coppe,.003,I);if(!/senza spalline/.test(m))spalline(I,yB+.055,.003)}
   if(/Reggicalze/.test(m)){veste(fascia(yA+.055,yA+.105),.004,I);[1,-1].forEach(l=>[true,false].forEach(a=>filo([sulla(l*.1,yA+.06,a,.005),sulla(l*.115,yCav+.02,a,.006),sulla(l*.11,yCav-.1,a,.005)],.0026,stoffa(I,tessutoDi(I)))))}}}
 const C=V.calze;
 if(C){
  const m=C.n,co=/Collant|Bodystocking/.test(m)||C.k[0]==="collant",su=co?yA+.05:/Calzettoni/.test(m)?yG-.02:/Scaldam/.test(m)?yG-.03:/Calzini/.test(m)?yC+.06:yCav-.1;
  const mat=stoffa(C,tessutoDi(C),true);if(!/coprenti|Scaldam|Calzett|Calzini/.test(m)){mat.transparent=true;mat.opacity=Math.min(mat.opacity,.8)}
  veste(co?(i,x,y)=>Math.min(su-y,fuoriB(i)):gambe(/Scaldam/.test(m)?yC+.02:-9,su),/Scaldam/.test(m)?.008:.0018,C,mat);
  if(!co&&!/Calz|Scaldam/.test(m)||/Autoreggenti|reggicalze/.test(m)&&!co)veste(gambe(su-.055,su),.0028,C)}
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
  else if(!giu){veste((i,x,y,z)=>Math.min((z>cz?yB+.05:yB)-y,y-(yCav-.012+1.1*Math.max(0,x-.022)),fuoriB(i)),.004,O);chiudi(O,yB+.05,.004)}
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
  const stivale=Sc.k[0]==="stivale"||/Stival|Cuissardes/.test(sn),zC=G.caviglia[2],zP=pu[2];
  const mat=()=>stoffa(Sc,tessutoDi(Sc),true);
  if(stivale)veste((i,x,y)=>Math.min((/Cuissardes/.test(sn)?yCav-.09:/Stivaletti/.test(sn)?yC+.07:yG-.04)-y,fuoriB(i)),.0055,Sc,mat());
  else veste((i,x,y,z)=>{const h=y-yMin,lim=.032+.06*liscia(zP-.035,zP+.005,z)+.03*liscia(zC,zC-.045,z);return Math.min(lim-h,(piedeW(i)-.3)*.2)},.0045,Sc,mat());
  if(/Mary|cinturino|listini/i.test(sn))veste((i,x,y)=>Math.min(yC+.018-y,y-(yC+.004),.02),.004,Sc,mat());
  const soli=stoffa(Sc,tessutoDi(Sc)),lar=/largo/.test(sn)?.017:/spillo/i.test(sn)?.0045:.0085;suolo-=.006+plat;
  [1,-1].forEach(l=>{
   let hx=0,hy=1e9,hz=0,c=0,bx=0,bz=0,b2=0,by=1e9;
   for(let i=0;i<n;i++){if(piedeW(i)<.6||R[i*3]*l<0)continue;const h=R[i*3+1]-yMin;
    if(R[i*3+2]<zC-.012&&h<.02){hx+=Q[i*3];hz+=Q[i*3+2];hy=Math.min(hy,Q[i*3+1]);c++}
    if(Math.abs(R[i*3+2]-zP)<.03&&h<.02){bx+=Q[i*3];bz+=Q[i*3+2];by=Math.min(by,Q[i*3+1]);b2++}}
   if(c){hx/=c;hz/=c;const a=hy+.012-suolo,t=aggiungi(new T.CylinderGeometry(lar*2.1,lar,a,18),soli);t.position.set(hx,suolo+a/2,hz)}
   if(b2&&plat){bx/=b2;bz/=b2;const t=aggiungi(new T.CylinderGeometry(.043,.04,by-suolo+.004,32),soli);t.scale.z=1.65;t.position.set(bx,(by+suolo)/2,bz+.012)}})}

 // Trucco e gioielli
 const denti=B.l.find(m=>/teeth|tooth/i.test(m.name+(m.material.name||"")));
 if(V.labbra&&denti){
  const d=cuoci(denti,pesi(denti,P));let y=0,z=-1e9;for(let i=0;i<d.length;i+=3){y+=d[i+1];z=Math.max(z,d[i+2])}y/=d.length/3;
  const m=stoffa(V.labbra,null,true);m.color.set(COL[V.labbra.k[1]]||"#c02850");m.roughness=/gloss/i.test(V.labbra.n)?.15:.45;m.transparent=true;m.opacity=.72;
  veste((i,x,yy,zz)=>zz<z-.004||W.testa[i]<.5?-1:(1-(x/.025)**2-((yy-y)/.0095)**2)*.01,.0006,null,m)}
 const oro=()=>new T.MeshStandardMaterial({color:"#d9b06a",metalness:.9,roughness:.25});
 const Z=V.collo;
 if(Z){
  if(Z.k[0]==="choker")veste((i,x,y)=>Math.min(yN+.055-y,y-(yN+.034),(W.collo[i]+W.testa[i]-.3)*.2),.0025,Z);
  else{const p=[];for(let k=0;k<=10;k++){const a=-1+k/5;p.push(sulla(a*.072,yN-.005-.075*(1-a*a),true,.004))}const dietro=[.045,0,-.045].map(x=>sulla(x,yN+.012,false,.004)),giro=[...p,...dietro];
   if(Z.k[0]==="perle"){const cu=new T.CatmullRomCurve3(giro.map(a=>new T.Vector3(...a)),true),m=new T.MeshPhysicalMaterial({color:"#fbf3ea",roughness:.2,clearcoat:1});for(let k=0;k<54;k++){const q=cu.getPointAt(k/54);palla([q.x,q.y,q.z],.0045,.0045,.0045,m)}}
   else{aggiungi(new T.TubeGeometry(new T.CatmullRomCurve3(giro.map(a=>new T.Vector3(...a)),true),90,.0011,6,true),oro());const c=sulla(0,yN-.085,true,.007);palla(c,.006,.009,.004,new T.MeshPhysicalMaterial({color:COL[Z.k[1]]||"#f3a6c4",roughness:.1,clearcoat:1}))}}}
 if(V.orecchini){let m=[0,0,0];const yO=G.testa?G.testa[1]+.03:yTop-.13;for(let i=0;i<n;i++)if(W.testa[i]>.6&&Math.abs(R[i*3+1]-yO)<.02&&R[i*3]>m[0])m=[R[i*3],R[i*3+1],R[i*3+2]];
  if(m[0])[1,-1].forEach(l=>{palla([l*m[0],m[1]-.012,m[2]],.003,.003,.003,oro());palla([l*(m[0]+.001),m[1]-.034,m[2]],.0045,.014,.0035,new T.MeshPhysicalMaterial({color:COL[V.orecchini.k[1]]||"#d9b06a",metalness:.4,roughness:.2,clearcoat:1}))})}
 gruppo.position.y=-suolo;
 return{alta:yTop-suolo,busto:yB-suolo,viso:(G.testa?G.testa[1]+.07:yTop-.12)-suolo,gambe:yG-suolo}}

// ---------- Scena ----------
let vivo=null;
async function apriScena(box){
 const avviso=el("p","Preparo il modello, la prima volta ci vuole un po'…","",box);
 try{await motore();await caricaCorpo()}
 catch(e){avviso.textContent="Non riesco a caricare il modello 3D ("+(e&&e.message||"errore")+"). Controlla la connessione e riapri il Camerino.";return}
 if(!box.isConnected)return;
 let r;
 try{r=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){avviso.textContent="Il 3D non è disponibile su questo dispositivo.";return}
 r.setPixelRatio(Math.min(devicePixelRatio,2));r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;
 box.prepend(r.domElement);r.domElement.setAttribute("role","img");r.domElement.setAttribute("aria-label","Modella 3D con i capi scelti");
 const scena=new T.Scene(),camera=new T.PerspectiveCamera(27,1,.05,20);
 scena.add(new T.HemisphereLight("#fff6f2","#a9657f",1.25));
 [["#fff4ea",2.3,1.6,2.6,3],["#ffd0e0",1,-3,1.6,1.4],["#ffffff",1.8,-.6,2.6,-3]].forEach(([c,i,x,y,z])=>{const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);scena.add(l)});
 const ped=new T.Mesh(new T.CylinderGeometry(.4,.43,.035,64),new T.MeshStandardMaterial({color:"#f7e6ea",roughness:.35}));ped.position.y=-.0185;scena.add(ped);
 let gruppo=null,quote={alta:1.7,busto:1.25,viso:1.55,gambe:.5},turno=0,vista="Intera";
 let giro=.3,su=.03,y=.88,dist=4.1,vy=y,vd=dist,auto=true;
 const inquadra=n=>{vista=n;[vy,vd]=n==="Busto"?[quote.busto,1.75]:n==="Viso"?[quote.viso,.85]:n==="Gambe"?[quote.gambe,2.1]:[quote.alta*.52,quote.alta*2.4]};
 const libera=g=>{scena.remove(g);g.traverse(x=>{if(x.geometry)x.geometry.dispose();if(x.material){if(x.material.map&&x.material.map.isCanvasTexture)x.material.map.dispose();x.material.dispose()}})};
 async function aggiorna(){
  const t=++turno,P=stato3(),te={},capi=Object.values(P.v);
  const id=tipoCapelli(P.v.parrucca?P.v.parrucca.n:"lunga");
  const [hair]=await Promise.all([caricaCapelli(id),...capi.map(async it=>{if(!["Parrucche","Beauty"].includes(it.c))te[it.c+"|"+it.n]=await leggiTessuto(it)})]);
  if(t!==turno||!box.isConnected)return;
  const g=new T.Group();
  try{quote=costruisci(g,te,hair)}catch(e){avviso.textContent="Errore nel modello: "+e.message;if(!avviso.isConnected)box.append(avviso);return}
  if(gruppo)libera(gruppo);gruppo=g;scena.add(g);avviso.remove();inquadra(vista)}
 let attesaF=0;const presto=()=>{if(attesaF)return;attesaF=setTimeout(()=>{attesaF=0;aggiorna()},60)};
 const dita=new Map();let pinza=0;const c=r.domElement;
 c.addEventListener("pointerdown",e=>{dita.set(e.pointerId,[e.clientX,e.clientY]);auto=false;try{c.setPointerCapture(e.pointerId)}catch(x){}});
 c.addEventListener("pointermove",e=>{
  const p=dita.get(e.pointerId);if(!p)return;
  if(dita.size===1){giro-=(e.clientX-p[0])*.01;su=Math.max(-.3,Math.min(.8,su+(e.clientY-p[1])*.005))}
  dita.set(e.pointerId,[e.clientX,e.clientY]);
  if(dita.size===2){const [a,b]=[...dita.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinza)vd=Math.max(.5,Math.min(6,vd*pinza/d));pinza=d}});
 const via=e=>{dita.delete(e.pointerId);pinza=0};c.addEventListener("pointerup",via);c.addEventListener("pointercancel",via);
 let lw=0,lh=0;
 (function gira(){
  if(!box.isConnected){r.dispose();if(r.forceContextLoss)r.forceContextLoss();if(vivo&&vivo.box===box)vivo=null;return}
  requestAnimationFrame(gira);
  const w=box.clientWidth,h=box.clientHeight;
  if(w&&(w!==lw||h!==lh)){lw=w;lh=h;r.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
  if(auto)giro+=.0035;y+=(vy-y)*.12;dist+=(vd-dist)*.12;
  camera.position.set(Math.sin(giro)*Math.cos(su)*dist,y+Math.sin(su)*dist,Math.cos(giro)*Math.cos(su)*dist);camera.lookAt(0,y,0);r.render(scena,camera)})();
 vivo={box,aggiorna:presto,vista:inquadra};aggiorna()}

// ---------- Pagina ----------
let repartoP="Abiti",fonteP="lib",cercaP="",quanti=30;
const SEZ=["Abiti","Top","Gonne","Lingerie","Calze","Scarpe","Parrucche","Accessori","Completi","Beauty","Pantaloni","Giacche","Costumi"];
function camerino(){
 pulisci();
 const box=el("section","","scena");
 el("button","‹ Indietro","su",box,()=>mostra());
 const v=el("div","","viste",box);["Intera","Busto","Viso","Gambe"].forEach(n=>el("button",n,"",v,()=>vivo&&vivo.vista(n)));
 const D=stato3(),addosso=el("section"),scelta=el("section","","provino");
 const rifai=()=>{if(vivo)vivo.aggiorna();mostraAddosso()};
 function mostraAddosso(){
  addosso.replaceChildren();const l=Object.entries(D.v);
  el("h2",l.length?"Cosa indossa":"Tocca un capo per vestirla","",addosso);
  if(!l.length)return;
  const c=el("div","","chip",addosso);
  l.forEach(([p,x])=>el("button",(NOMI_POSTI[p]||p)+": "+x.n+" ✕","",c,()=>{delete D.v[p];salva();rifai()}));
  const d=el("div","","due",addosso);
  el("button","Togli tutto","vuoto",d,()=>{D.v={};salva();rifai()});
  el("button","Salva look","btn",d,()=>{dati.looks=dati.looks||[];dati.looks.unshift({nome:"Look dal Camerino",pezzi:l.map(([,x])=>({n:x.n,c:x.c})),d:Date.now()});salva();petali();alert("Salvato nel Lookbook.")})}
 function mostraScelta(){
  scelta.replaceChildren();
  scelte(scelta,[["lib","Libreria"],["miei","I miei capi"]],x=>x===fonteP,x=>{fonteP=x;quanti=30;mostraScelta()});
  const s=el("div","","scorri",scelta);
  SEZ.filter(x=>fonteP==="miei"||LIB[x]).forEach(x=>el("button",x,x===repartoP?"on":"",s,()=>{const q=s.scrollLeft;repartoP=x;cercaP="";quanti=30;mostraScelta();scelta.querySelector(".scorri").scrollLeft=q}));
  const q=el("input","","",scelta);q.type="search";q.placeholder="Cerca in "+repartoP;q.value=cercaP;q.setAttribute("aria-label","Cerca un capo");
  const zona=el("div","","",scelta);
  const riempi=()=>{
   zona.replaceChildren();
   const tutti=(fonteP==="miei"?dati.capi.filter(x=>x.c===repartoP).map(x=>({n:x.n,c:x.c})):(LIB[repartoP]||[]).map(x=>({n:x.n,c:repartoP,k:x.k})))
    .filter(x=>x.n.toLowerCase().includes(cercaP.toLowerCase())&&posto({n:x.n,c:x.c,k:x.k||figura(x.n,x.c)}));
   if(!tutti.length)return el("p","Nessun capo da provare qui.","",zona);
   const l=tutti.slice(0,quanti);vetrina(zona,l);
   [...zona.querySelectorAll(".capo")].forEach((a,i)=>{const b=a.querySelector(".foto");b.setAttribute("aria-label","Prova "+l[i].n);b.onclick=()=>{indossa(l[i]);rifai()}});
   if(tutti.length>quanti)el("button","Mostra altri","vuoto",zona,()=>{quanti+=30;riempi()})};
  q.oninput=()=>{cercaP=q.value;quanti=30;riempi()};riempi()}
 mostraAddosso();mostraScelta();
 const k=card("Le misure");
 [["Seno","seno",0,2],["Sedere","sedere",.4,2],["Fianchi","fianchi",.88,1.22],["Vita","vita",.82,1.15],["Spalle","spalle",.92,1.08]].forEach(([t,x,a,b])=>{
  D[x]=Math.max(a,Math.min(b,D[x]));
  const e=el("label",t,"campo",k),i=el("input","","",e);i.type="range";i.min=a;i.max=b;i.step=.01;i.value=D[x];
  i.oninput=()=>{D[x]=+i.value;if(vivo)vivo.aggiorna()};i.onchange=salva});
 [["Pelle","pelle",PELLI],["Capelli senza parrucca","chioma",CAPELLI]].forEach(([t,x,l])=>{
  el("p",t,"",k);const r=el("div","","toni",k);
  l.forEach((c,i)=>{const b=el("button","",D[x]===c?"on":"",r,()=>{D[x]=c;salva();[...r.children].forEach(z=>z.className="");b.className="on";if(vivo)vivo.aggiorna()});b.style.background=c;b.setAttribute("aria-label",t+" "+(i+1))})});
 el("p","Modello: MakeHuman e CharacterCreator, licenza CC0","fonte");
 apriScena(box)}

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
 if(t)t.textContent=Object.entries(r).filter(x=>x[1]).map(([k,x])=>k+" "+Math.round(x.l*100)).join(" · ")+" cm";
 if(stato3().metro===false)return;
 Object.values(r).filter(Boolean).forEach(({y,c})=>{
  const cx=c.reduce((s,p)=>s+p[0],0)/c.length,cz=c.reduce((s,p)=>s+p[1],0)/c.length;
  const punti=c.map(([x,z])=>{const d=Math.hypot(x-cx,z-cz)||1;return new T.Vector3(x+(x-cx)/d*.004,y,z+(z-cz)/d*.004)});
  const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(punti,true),120,.0022,6,true),new T.MeshStandardMaterial({color:"#ff2f86",roughness:.4}));
  m.frustumCulled=false;gruppo.add(m)})}
const costruisci0=costruisci;
costruisci=function(gruppo,te,capelli){const q=costruisci0(gruppo,te,capelli);try{misura(gruppo,q)}catch(e){}return q};
const camerino0=camerino;
camerino=function(){
 camerino0();
 const k=app.querySelector(".card");if(!k)return;
 const D=stato3(),t=el("p","Calcolo le misure…","",k);t.id="misure-cm";t.setAttribute("role","status");t.style.fontWeight="600";
 const riga=el("div","","",k);k.insertBefore(riga,k.children[1]);k.insertBefore(t,k.children[1]);
 const disegna=()=>{riga.replaceChildren();scelte(riga,[[true,"Metro visibile"],[false,"Nascosto"]],x=>x===(D.metro!==false),x=>{D.metro=x;salva();disegna();if(vivo)vivo.aggiorna()})};disegna()};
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
