(()=>{
const st=document.createElement("style");
st.textContent=`
.scena{position:sticky;top:0;z-index:4;margin:0 -20px 18px;height:58vh;min-height:360px;background:radial-gradient(circle at 50% 35%,#fbe3ec,#e0a9c0 60%,#8e3a61);overflow:hidden;touch-action:none}
.scena canvas{display:block;width:100%;height:100%}
.scena .su{position:absolute;left:12px;top:calc(12px + env(safe-area-inset-top));border:0;border-radius:99px;background:#3b1626b3;color:#fff;padding:9px 16px}
.scena .viste{position:absolute;right:12px;bottom:12px;display:flex;flex-direction:column;gap:8px}
.scena .viste button{border:0;border-radius:99px;background:#3b1626b3;color:#fff;padding:8px 14px;font-size:13px}
.scena p{position:absolute;inset:45% 20px auto;text-align:center;color:#3b1626}
.provino .vetrina{display:grid;grid-template-columns:repeat(3,1fr);gap:14px 8px;margin:12px 0}
.provino .capo .link{display:none}.provino .capo .nome{font-size:13px;line-height:1.25;margin:6px 0 0}
.provino .foto{padding:6px}.provino .foto.mia{padding:0}
.toni{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px}
.toni button{width:38px;height:38px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px var(--filo)}
.toni .on{box-shadow:0 0 0 3px var(--acc)}`;
document.head.append(st);

let T=null;
const PELLI=["#f6dccb","#ecc3a6","#d6a07c","#a9714c","#6d4530"],CAPELLI=["#2a1c18","#6b3f28","#c98a4b","#f0d48a","#b5341f","#f3a0c4","#b99be0"];
function stato3(){
 const d=dati.modello=dati.modello||{},b={seno:1,vita:1,fianchi:1,spalle:1,pelle:PELLI[1],chioma:CAPELLI[1],v:{}};
 Object.keys(b).forEach(k=>{if(!(k in d))d[k]=b[k]});return d}

// Tabelle del corpo, interpolate in modo morbido
function inter(tab,y){
 const u=tab.length-1;
 if(y<=tab[0][0])return tab[0].slice(1);
 if(y>=tab[u][0])return tab[u].slice(1);
 let i=0;while(y>tab[i+1][0])i++;
 const a=tab[i-1]||tab[i],b=tab[i],c=tab[i+1],e=tab[i+2]||c,d=c[0]-b[0],t=(y-b[0])/d,t2=t*t,t3=t2*t;
 return b.slice(1).map((_,j)=>{
  const k=j+1,m1=(c[k]-a[k])/(c[0]-a[0])*d,m2=(e[k]-b[k])/(e[0]-b[0])*d;
  return(2*t3-3*t2+1)*b[k]+(t3-2*t2+t)*m1+(3*t2-2*t3)*c[k]+(t3-t2)*m2})}
const BUSTO=[[.757,.028,.045],[.775,.095,.083],[.8,.148,.105],[.87,.172,.116],[.95,.16,.106],[1.06,.116,.082],[1.16,.13,.089],[1.25,.146,.096],[1.33,.148,.088],[1.385,.13,.074],[1.425,.082,.058],[1.46,.05,.048],[1.57,.044,.046]];
const GAMBA=[[.09,.068,-.012],[.3,.072,-.008],[.48,.076,.012],[.66,.084,.008],[.86,.082,0]],GAMBA_R=[[.09,.027],[.22,.036],[.36,.053],[.48,.047],[.6,.066],[.72,.08],[.86,.084]];
const BRACCIO=[[.9,.214,.04],[1,.216,.012],[1.12,.208,-.012],[1.25,.188,-.008],[1.385,.15,0]],BRACCIO_R=[[.9,.019],[1,.029],[1.12,.03],[1.3,.043],[1.385,.04]];
const cam=(d,s)=>Math.exp(-d*d/(s*s));
function torso(y,th,off){
 const P=stato3();let [a,b]=inter(BUSTO,y);
 const k=(P.vita-1)*cam(y-1.06,.07)+(P.fianchi-1)*cam(y-.87,.1)+(P.spalle-1)*cam(y-1.35,.07);
 a*=1+k;b*=1+k*.6;
 const x=(a+off)*Math.cos(th);let z=(b+off)*Math.sin(th);
 if(z>0)z+=P.seno*.062*(cam(x-.068,.058)+cam(x+.068,.058))*cam(y-1.235,.062);
 else z-=P.fianchi*.03*(cam(x-.07,.07)+cam(x+.07,.07))*cam(y-.86,.07);
 return[x,y,z]}
function sup(f,nu,nv,chiusa){
 const pos=[],uv=[],idx=[];
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){pos.push(...f(i/nu,j/nv));uv.push(i/nu,1-j/nv)}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+nu+1;idx.push(a,b,a+1,b,b+1,a+1)}
 const g=new T.BufferGeometry();
 g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
 g.setIndex(idx);g.computeVertexNormals();
 if(chiusa){
  const n=g.attributes.normal;
  for(let j=0;j<=nv;j++){
   const a=j*(nu+1),b=a+nu,v=new T.Vector3(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();
   n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)}}
 return g}
// Tessuto attorno al busto; sotto i fianchi diventa gonna
function guscio(y0,y1,o){
 o=o||{};const off=o.off||.006,da=o.apertura||0;
 return sup((u,v)=>{
  const y=y1+(y0-y1)*v,th=Math.PI/2+da+u*(2*Math.PI-2*da);
  if(o.flare===undefined||y>=.87)return torso(y,th,off);
  const h=.87-y,p=torso(.87,th,off);
  let m=Math.max(.9,1+h*o.flare);
  if(o.sirena)m=h<.4?.94:.94+(h-.4)*2.4;
  if(o.pieghe)m*=1+o.pieghe*Math.sin(th*(o.n||22))*Math.min(1,h/.08);
  return[p[0]*m,y,p[2]*m]},o.pieghe?176:64,Math.max(12,Math.round((y1-y0)*60)),!da)}
function arto(C,R,yA,yB,lato,off,largo){
 return sup((u,v)=>{
  const y=yA+(yB-yA)*v,[cx,cz]=inter(C,y),r=inter(R,y)[0]+off+(largo?largo*Math.sin(v*Math.PI):0),t=u*2*Math.PI;
  return[lato*cx+Math.cos(t)*r,y,cz+Math.sin(t)*r]},28,Math.max(8,Math.round(Math.abs(yA-yB)*50)),true)}
function piede(h,p){return[[-.045,h+.034,.022,.028],[-.01,h*.9+.045,.028,.038],[.04,h*.5+p*.5+.035,.03,.026],[.09,p+.022,.036,.02],[.135,p+.018,.028,.014],[.156,p+.014,.008,.007]]}
function calzata(tab,z0,z1,lato,off,t0,t1){
 return sup((u,v)=>{
  const z=z0+(z1-z0)*v,[cy,rx,ry]=inter(tab,z),t=t0+(t1-t0)*u;
  return[lato*.068+Math.cos(t)*(rx+off),cy+Math.sin(t)*(ry+off),z]},28,20,false)}

// Tessuti
const trame={};
function trama(tipo,colore){
 const k=tipo+colore;if(trame[k])return trame[k];
 const c=document.createElement("canvas");c.width=c.height=128;const g=c.getContext("2d");
 if(tipo!=="r"){g.fillStyle=colore;g.fillRect(0,0,128,128)}
 g.fillStyle=g.strokeStyle="#ffffffd9";
 const punto=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 if(tipo==="p"){punto(32,32,13);punto(96,96,13)}
 else if(tipo==="s"){g.fillRect(0,0,128,34);g.fillRect(0,64,128,34)}
 else if(tipo==="q"){g.globalAlpha=.45;g.fillRect(0,0,64,128);g.fillRect(0,0,128,64)}
 else if(tipo==="f"){[[36,36],[98,92]].forEach(([x,y])=>{g.fillStyle="#ffffffe6";for(let i=0;i<5;i++)punto(x+13*Math.cos(i*1.257),y+13*Math.sin(i*1.257),9);g.fillStyle="#e7a93c";punto(x,y,7)})}
 else if(tipo==="z"){g.lineWidth=3;g.globalAlpha=.55;[[32,32],[96,32],[32,96],[96,96]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,20,0,7);g.stroke();punto(x,y,6)})}
 else if(tipo==="l"){for(let i=0;i<130;i++){g.globalAlpha=.3+Math.random()*.7;punto(Math.random()*128,Math.random()*128,Math.random()*2.4)}}
 else if(tipo==="a"){g.fillStyle="#24140d";for(let i=0;i<16;i++){const x=(i%4)*32+16+(i%2)*6,y=Math.floor(i/4)*32+16;g.beginPath();g.ellipse(x,y,10,7,i,0,5);g.fill()}}
 else if(tipo==="r"){g.strokeStyle=colore;g.lineWidth=7;g.beginPath();g.moveTo(0,0);g.lineTo(128,128);g.moveTo(128,0);g.lineTo(0,128);g.stroke()}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;
 return trame[k]=t}
function stoffa(it,ru,rv){
 const n=it.n.toLowerCase(),c=COL[it.k[1]]||"#d98bb0",f=it.k[2];
 const o={color:c,roughness:.75,metalness:0,side:T.DoubleSide};
 if(/raso|seta/.test(n))Object.assign(o,{roughness:.32,sheen:1,sheenRoughness:.3,sheenColor:new T.Color("#ffffff")});
 if(/pelle|vernice|lattice/.test(n))Object.assign(o,{roughness:.28,clearcoat:1,clearcoatRoughness:.12});
 if(/velluto/.test(n))Object.assign(o,{roughness:1,sheen:1,sheenColor:new T.Color(c)});
 if(/paillettes|strass|glitter|luccicante|metallo/.test(n))Object.assign(o,{roughness:.25,metalness:.55});
 if(/velat|trasparen|tulle|chiffon/.test(n))Object.assign(o,{transparent:true,opacity:.55,depthWrite:false});
 if(f&&f!=="-"&&"psqfzlar".includes(f)){
  const t=trama(f,c).clone();t.needsUpdate=true;t.repeat.set(ru||12,rv||8);
  o.map=t;o.color="#ffffff";if(f==="r"){o.transparent=true;o.alphaTest=.35}}
 return new T.MeshPhysicalMaterial(o)}

// Dove va ogni capo
function posto(it){
 const f=it.k[0],n=it.n;
 switch(it.c){
  case"Abiti":return"abito";case"Top":return"top";case"Gonne":case"Pantaloni":return"gonna";
  case"Completi":return"abito";case"Costumi":case"Lingerie":return/Vestaglia|Kimono/.test(n)?"giacca":"intimo";
  case"Calze":return"calze";case"Scarpe":return"scarpe";case"Parrucche":return"parrucca";case"Giacche":return"giacca";
  case"Beauty":return f==="rossetto"||/gloss|Rossetto/i.test(n)?"labbra":f==="palette"?"occhi":null;
  case"Accessori":return["collana","perle","choker"].includes(f)?"collo":f==="orecchini"?"orecchini":f==="guanti"?"mani":["fiocco","cerchietto","cappello"].includes(f)?"testa":f==="cintura"?"vita":["borsa","clutch"].includes(f)?"borsa":f==="parrucca"?"parrucca":null}
 return null}
const NOMI_POSTI={abito:"Abito",top:"Top",gonna:"Sotto",intimo:"Intimo",calze:"Calze",scarpe:"Scarpe",parrucca:"Capelli",giacca:"Sopra",labbra:"Labbra",occhi:"Occhi",collo:"Collo",orecchini:"Orecchini",mani:"Mani",testa:"Testa",vita:"Vita",borsa:"Borsa"};
function indossa(x){
 const it={n:x.n,c:x.c,k:x.k||figura(x.n,x.c)},p=posto(it),d=stato3();
 if(!p)return false;
 if(d.v[p]&&d.v[p].n===it.n)delete d.v[p];
 else{
  if(p==="abito"){delete d.v.top;delete d.v.gonna}
  if(p==="top"||p==="gonna")delete d.v.abito;
  d.v[p]=it}
 salva();return true}

function costruisci(mondo){
 while(mondo.children.length){const c=mondo.children[0];mondo.remove(c);c.traverse(x=>{if(x.geometry)x.geometry.dispose();if(x.material){if(x.material.map)x.material.map.dispose();x.material.dispose()}})}
 const P=stato3(),V=P.v,corpo=new T.Group(),terra=new T.Group();mondo.add(corpo,terra);
 const pelle=()=>new T.MeshPhysicalMaterial({color:P.pelle,roughness:.55,sheen:.4,sheenColor:new T.Color("#ffd9cf"),side:T.DoubleSide});
 const tinta=(c,o)=>new T.MeshPhysicalMaterial({color:c,roughness:.45,side:T.DoubleSide,...o});
 const oro=()=>tinta("#d9b06a",{metalness:.9,roughness:.25});
 const metti3=(g,m,dove)=>{const x=new T.Mesh(g,m);(dove||corpo).add(x);return x};
 const palla=(x,y,z,a,b,c,m,dove)=>{const s=metti3(new T.SphereGeometry(1,28,20),m,dove);s.position.set(x,y,z);s.scale.set(a,b,c);return s};
 const filo=(punti,r,m)=>metti3(new T.TubeGeometry(new T.CatmullRomCurve3(punti.map(p=>new T.Vector3(...p))),40,r,8),m);
 const lati=f=>[1,-1].forEach(f);
 const sulBusto=(x,y,avanti,off)=>{const a=inter(BUSTO,y)[0]+off,c=Math.max(-1,Math.min(1,x/a));return torso(y,(avanti?1:-1)*Math.acos(c),off)};

 // Tacco e plateau dalla scarpa scelta
 const S=V.scarpe;let h=0,p=0;
 if(S){h=/spillo/i.test(S.n)?.115:/plateau/i.test(S.n)?.14:/Mary|Stival/i.test(S.n)?.08:.095;p=/plateau/i.test(S.n)?.045:0}
 corpo.position.y=h;

 // Manichino
 metti3(sup((u,v)=>torso(1.57+(.757-1.57)*v,Math.PI/2+u*2*Math.PI,0),72,90,true),pelle());
 lati(l=>{
  metti3(arto(GAMBA,GAMBA_R,.86,.085,l,0),pelle());
  metti3(arto(BRACCIO,BRACCIO_R,1.385,.895,l,0),pelle());
  palla(l*.15,1.383,0,.041,.036,.04,pelle());
  palla(l*.214,.862,.047,.019,.044,.013,pelle());
  const t=piede(h,p);
  metti3(calzata(t,-.045,.156,l,0,0,2*Math.PI),pelle(),terra);
  palla(l*.068,h+.034,-.045,.022,.028,.014,pelle(),terra)});
 palla(0,1.635,.008,.074,.1,.086,pelle());
 const viso=(x,y)=>.008+.086*Math.sqrt(Math.max(0,1-(x/.074)**2-((y-1.635)/.1)**2));
 palla(0,1.612,viso(0,1.612)+.002,.007,.016,.011,pelle());
 const labbra=()=>V.labbra?tinta(COL[V.labbra.k[1]]||"#c4264f",{roughness:/gloss/i.test(V.labbra.n)?.12:.4,clearcoat:.6}):tinta("#c97a78");
 palla(0,1.5855,viso(0,1.585),.0165,.0055,.006,labbra());palla(0,1.579,viso(0,1.579),.0135,.006,.007,labbra());
 lati(l=>{
  const o=metti3(new T.TorusGeometry(.0125,.0017,8,20,Math.PI),tinta("#24120f"));o.position.set(l*.029,1.647,viso(.029,1.644)+.001);o.rotation.set(0,l*.3,Math.PI);
  const c=metti3(new T.TorusGeometry(.017,.0014,8,20,Math.PI*.7),tinta("#5a3a2c"));c.position.set(l*.029,1.656,viso(.029,1.665)+.001);c.rotation.set(-.2,l*.3,Math.PI*.15);
  if(V.occhi)palla(l*.029,1.647,viso(.029,1.647)-.001,.014,.008,.003,tinta(COL[V.occhi.k[1]]||"#c98aa8",{transparent:true,opacity:.75}))});

 // Capelli o parrucca
 const W=V.parrucca,wn=W?W.n:"",cm=()=>tinta(W?COL[W.k[1]]||P.chioma:P.chioma,{roughness:.42,sheen:1,sheenColor:new T.Color("#ffffff"),sheenRoughness:.4});
 const coda=/Coda/.test(wn),fine=coda?1.6:/caschetto/.test(wn)?1.51:/corta/.test(wn)?1.57:W?1.06:1.38,onda=/mossa/.test(wn)?.012:.003;
 metti3(sup((u,v)=>{
  const y=1.752+(fine-1.752)*v;
  const apre=y>1.695?0:y>1.67?(1.695-y)/.025*.85:y>1.47?.85+(1.67-y)*1.6:1.55;
  const a=apre+u*(2*Math.PI-2*apre),q=Math.max(0,1-((y-1.635)/.118)**2),testa=Math.sqrt(q);
  let rx=.09*testa,rz=.104*testa,z0=0;
  if(y<1.635){const g=Math.min(1,(1.635-y)/.2);rx=.09+.045*g;rz=.104+.01*g;z0=-.028*g}
  const w=1+onda/.1*Math.sin(y*70+a*3)*(y<1.6?1:0);
  return[Math.sin(a)*rx*w,y,.004+z0+Math.cos(a)*rz*w]},72,70,false),cm());
 if(coda)metti3(new T.TubeGeometry(new T.CatmullRomCurve3([[0,1.715,-.07],[0,1.74,-.13],[0,1.62,-.175],[0,1.4,-.16],[.01,1.15,-.15]].map(q=>new T.Vector3(...q))),50,.03,14),cm());
 if(/Frangia/.test(wn)||V.testa&&V.testa.k[0]==="cerchietto")metti3(sup((u,v)=>{const a=-.8+1.6*u,y=1.715-.045*v,q=Math.sqrt(Math.max(0,1-((y-1.635)/.118)**2));return[Math.sin(a)*.09*q,y,.008+Math.cos(a)*.104*q+.004]},24,6,false),cm());

 const G=(it,y0,y1,o)=>metti3(guscio(y0,y1,o),stoffa(it,14,Math.max(3,Math.round((y1-y0)*22))));
 const maniche=(it,fine2,off,largo)=>lati(l=>{metti3(arto(BRACCIO,BRACCIO_R,1.395,fine2,l,off,largo),stoffa(it,4,8));palla(l*.15,1.383,0,.043+off,.037+off,.042+off,stoffa(it,3,3))});
 const spalline=(it,off)=>lati(l=>filo([sulBusto(l*.078,1.275,true,off),sulBusto(l*.085,1.36,true,off),[l*.086,1.425+off,0],sulBusto(l*.085,1.36,false,off),sulBusto(l*.075,1.275,false,off)],.0042,stoffa(it,1,1)));
 const senza=n=>/senza spalline|spalle scoperte/.test(n);
 const chiudi=(it,off)=>{
  const n=it.n;
  if(/maniche lunghe/.test(n))maniche(it,.92,off+.003);
  else if(/sbuffo/.test(n))maniche(it,1.24,off+.004,.03);
  else if(/spalle scoperte/.test(n))G(it,1.285,1.335,{off:.022});
  else if(!senza(n))spalline(it,off)};
 const slip=(it,off)=>G(it,.757,.925,{off});
 const reggiseno=(it,off)=>{G(it,1.17,1.285,{off});if(!senza(it.n))spalline(it,off)};

 // Base neutra, così il manichino non è mai spoglio
 const neutro={n:"base",k:["","","-"]},base2=()=>tinta("#f3e3dc",{roughness:.8});
 if(!V.intimo){metti3(guscio(.757,.92,{off:.0025}),base2());metti3(guscio(1.175,1.285,{off:.0025}),base2())}

 const I=V.intimo;
 if(I){
  const n=I.n,f=I.k[0];
  if(/Babydoll|Sottoveste/.test(n)){slip(I,.003);const m=metti3(guscio(.7,1.285,{off:.008,flare:1.7,pieghe:.03}),stoffa(I,14,10));m.material.transparent=true;m.material.opacity=.7;spalline(I,.008)}
  else if(/Corsetto/.test(n)){G(I,.95,1.29,{off:.006});slip(I,.003);[.0,.04,.08,.12].forEach(d=>filo([sulBusto(-.018,1.02+d*1.8,true,.009),sulBusto(.018,1.045+d*1.8,true,.009)],.0016,tinta("#fff")))}
  else if(/Reggicalze/.test(n)){slip(I,.003);reggiseno(I,.003);G(I,.945,1.0,{off:.006});lati(l=>[true,false].forEach(a=>filo([sulBusto(l*.1,.95,a,.007),[l*.1,.85,a?.1:-.1],[l*.095,.72,a?.085:-.08]],.0028,stoffa(I,1,1))))}
  else if(/Body|intero/.test(n)||f==="body"){G(I,.757,1.285,{off:.004});if(!senza(n))spalline(I,.004)}
  else if(/Reggiseno|Bralette/.test(n))reggiseno(I,.004);
  else if(/Slip|Perizoma/.test(n))slip(I,.004);
  else{slip(I,.004);reggiseno(I,.004)}}

 const C=V.calze;
 if(C){
  const n=C.n,su=/Collant/.test(n)||C.k[0]==="collant"?.86:/Calzettoni|Scaldam/.test(n)?.47:/Calzini/.test(n)?.17:.7,giu=/Scaldam/.test(n)?.13:.085,off=/Scaldam/.test(n)?.01:.0022;
  lati(l=>{
   const m=stoffa(C,10,Math.round((su-giu)*46));
   if(!/rete|pizzo|Calzett|Calzini|Scaldam/.test(n)&&C.k[2]!=="r"){m.transparent=true;m.opacity=.82}
   metti3(arto(GAMBA,GAMBA_R,su,giu,l,off),m);
   if(su===.7)metti3(arto(GAMBA,GAMBA_R,.71,.665,l,.004),tinta(COL[C.k[1]]||"#222"));
   if(!/Scaldam/.test(n))metti3(calzata(piede(h,p),-.045,.156,l,.0018,0,2*Math.PI),stoffa(C,6,6),terra)});
  if(su===.86)G(C,.757,.98,{off:.0045})}

 const N=V.gonna;
 if(N){
  const n=N.n,f=N.k[0];
  if(N.c==="Pantaloni"){
   const corti=/Shorts/i.test(n),largo=/ampi|palazzo/i.test(n);
   G(N,.757,1,{off:.007});lati(l=>metti3(arto(GAMBA,GAMBA_R,.86,corti?.74:.1,l,largo?.035:.007),stoffa(N,6,14)))
  }else if(f==="tutu"||/tulle|Tutù/i.test(n)){[1,.985,.97].forEach((k,i)=>{const m=G(N,.72-i*.02,k,{off:.008+i*.004,flare:5.2-i*.8,pieghe:.09,n:30+i*4});m.material.transparent=true;m.material.opacity=.6;m.material.depthWrite=false});G(N,.985,1.02,{off:.01})}
  else{
   const orlo=/lunga/i.test(n)||f==="lunga"?.12:/midi/i.test(n)?.45:f==="matita"?.5:.7;
   G(N,orlo,1.01,{off:.008,flare:f==="matita"?-.12:orlo<.2?.75:orlo<.5?1.2:/pieghe/.test(n)?3:f==="mini"?1.1:2.6,pieghe:/pieghe/.test(n)||f==="pieghe"?.06:f==="ruota"?.03:0,n:/pieghe/.test(n)?26:12})}}
 const O=V.top;
 if(O){
  const n=O.n,f=O.k[0],orlo=/Crop/.test(n)||f==="bardot"?1.13:f==="corset"?.96:.95,alto=["camicia","maglia","tee"].includes(f);
  G(O,/Body/.test(n)?.757:orlo,alto&&!senza(n)?1.418:1.29,{off:alto?.011:.007});
  if(alto&&!senza(n))maniche(O,f==="tee"?1.24:.92,.007);else chiudi(O,.007)}
 const A=V.abito;
 if(A){
  const n=A.n,f=A.k[0];
  if(A.c==="Completi"){
   if(/Tuta aderente/.test(n)){G(A,.757,1.42,{off:.006});lati(l=>metti3(arto(GAMBA,GAMBA_R,.86,.09,l,.005),stoffa(A,6,16)));maniche(A,.92,.005)}
   else if(/gonna|Tutina|Completo$/.test(n)||/^Completo ·/.test(n)){G(A,1.13,1.29,{off:.007});chiudi(A,.007);G(A,.7,1,{off:.008,flare:1.8})}
   else{G(A,.757,1.29,{off:.007});chiudi(A,.007);lati(l=>metti3(arto(GAMBA,GAMBA_R,.86,/shorts/.test(n)?.74:.1,l,.01),stoffa(A,6,14)))}
  }else{
   const orlo=/lungo|da sera|da ballo|da sposa/i.test(n)||f==="gala"||f==="sirena"?.1:/midi/i.test(n)?.45:/Slip/.test(n)?.66:.7;
   const stretto=/aderente|maglia/i.test(n)||f==="tubino";
   G(A,orlo,1.29,{off:.007,flare:stretto?-.1:f==="slip"?.45:orlo<.2?.95:orlo<.5?.8:2.7,sirena:f==="sirena",pieghe:stretto||f==="slip"?0:.03,n:14});
   chiudi(A,.007)}}
 const J=V.giacca;
 if(J){const lunga=/Vestaglia|Kimono|Cappotto|Trench/.test(J.n);G(J,lunga?.55:.92,1.42,{off:.02,flare:.35,apertura:.32});if(!/Gilet/.test(J.n))maniche(J,.915,.014)}
 if(V.vita)G(V.vita,1.04,1.075,{off:.013});

 if(S){
  const stivale=S.k[0]==="stivale"||/Stival|Cuissardes/.test(S.n),t=piede(h,p),largo=/largo/.test(S.n)?.016:/spillo/i.test(S.n)?.0045:.008;
  lati(l=>{
   const m=()=>{const x=stoffa(S,5,4);if(!/raso|velluto|scamosc/.test(S.n)){x.clearcoat=.8;x.roughness=.3}return x};
   if(stivale){
    metti3(calzata(t,-.05,.158,l,.006,0,2*Math.PI),m(),terra);
    metti3(arto(GAMBA,GAMBA_R,/Cuissardes/.test(S.n)?.7:/Stivaletti/.test(S.n)?.2:.44,.075,l,.007),m())
   }else{
    metti3(calzata(t,-.05,.09,l,.005,Math.PI-.25,2*Math.PI+.25),m(),terra);
    metti3(calzata(t,.088,.159,l,.005,0,2*Math.PI),m(),terra);
    if(/Mary|cinturino|listini/i.test(S.n)){const k=metti3(new T.TorusGeometry(.031,.004,8,28),m());k.position.set(l*.068,.095,-.012);k.rotation.x=Math.PI/2}}
   palla(l*.068,h+.034,-.045,.027,.033,.018,m(),terra);
   const tacco=metti3(new T.CylinderGeometry(largo*1.7,largo,h+.012,16),m(),terra);tacco.position.set(l*.068,(h+.012)/2,-.046);
   if(p){const b=metti3(new T.CylinderGeometry(.04,.038,p,28),m(),terra);b.position.set(l*.068,p/2,.1);b.scale.z=1.55}})}

 const K=V.collo;
 if(K){
  const giro=(y,r,n2)=>Array.from({length:n2},(_,i)=>{const a=i/n2*2*Math.PI;return[Math.cos(a)*r,y,Math.sin(a)*r*.98]});
  if(K.k[0]==="choker"){metti3(sup((u,v)=>{const a=u*2*Math.PI,y=1.515-.022*v,[x,z]=inter(BUSTO,y);return[Math.cos(a)*(x+.003),y,Math.sin(a)*(z+.003)]},40,3,true),stoffa(K,8,1));palla(0,1.496,.055,.006,.008,.004,oro())}
  else if(K.k[0]==="perle")for(let i=0;i<34;i++){const a=i/34*2*Math.PI,s=Math.sin(a),b=sulBusto(Math.cos(a)*.075,1.415-(s>0?s*.05:0),s>=0,.008);palla(...b,.0065,.0065,.0065,tinta("#fbf3ea",{roughness:.18,clearcoat:1}))}
  else{const d=[-1,-.6,0,.6,1].map(x=>x===0?sulBusto(0,1.33,true,.006):sulBusto(x*.07,Math.abs(x)===1?1.425:1.37,true,.006));filo(d,.0016,oro());palla(...sulBusto(0,1.322,true,.01),.007,.01,.005,tinta(COL[K.k[1]]||"#f3a6c4",{roughness:.1,clearcoat:1}))}}
 if(V.orecchini)lati(l=>{palla(l*.0765,1.605,.004,.003,.003,.003,oro());palla(l*.078,1.58,.004,.005,.016,.004,tinta(COL[V.orecchini.k[1]]||"#d9b06a",{metalness:.5,roughness:.2}))});
 if(V.mani)lati(l=>{metti3(arto(BRACCIO,BRACCIO_R,1.17,.895,l,.003),stoffa(V.mani,3,6));palla(l*.214,.862,.047,.0215,.0465,.0155,stoffa(V.mani,2,2))});
 const H=V.testa;
 if(H){
  if(H.k[0]==="cappello"){const a=metti3(new T.CylinderGeometry(.185,.185,.006,48),stoffa(H,6,1));a.position.set(0,1.708,0);a.rotation.z=.08;palla(0,1.715,0,.1,.085,.112,stoffa(H,4,3))}
  else{
   if(H.k[0]==="cerchietto"){const a=metti3(new T.TorusGeometry(.098,.006,10,40,Math.PI),stoffa(H,6,1));a.position.set(0,1.655,-.004)}
   const x=H.k[0]==="cerchietto"?0:.055;lati(l=>{const f=palla(x+l*.026,1.752,.01,.026,.018,.01,stoffa(H,2,2));f.rotation.z=l*.35});palla(x,1.752,.014,.009,.01,.01,stoffa(H,1,1))}}
 if(V.borsa){const b=metti3(new T.BoxGeometry(.13,.095,.045),stoffa(V.borsa,2,2));b.position.set(.225,.745,.05);const m=metti3(new T.TorusGeometry(.036,.004,8,28,Math.PI),oro());m.position.set(.225,.79,.05)}}

const VISTE={Intera:[.93,3.5],Busto:[1.3,1.6],Viso:[1.62,.85],Gambe:[.45,1.9]};
let vivo=null;
async function apriScena(box){
 const avviso=el("p","Preparo il camerino…","",box);
 try{if(!T)T=await import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js")}
 catch(e){avviso.textContent="Non riesco a caricare il modello 3D: serve internet la prima volta.";return}
 if(!box.isConnected)return;
 let r;
 try{r=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){avviso.textContent="Il 3D non è disponibile su questo dispositivo.";return}
 avviso.remove();
 r.setPixelRatio(Math.min(devicePixelRatio,2));r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.15;
 box.prepend(r.domElement);r.domElement.setAttribute("role","img");r.domElement.setAttribute("aria-label","Manichino 3D con i capi scelti");
 const scena=new T.Scene(),camera=new T.PerspectiveCamera(30,1,.05,20),mondo=new T.Group();scena.add(mondo);
 scena.add(new T.HemisphereLight("#fff4f0","#b06a86",1.5));
 [["#ffffff",2.4,2,3,3],["#ffc2da",1.5,-3,2,1],["#ffe6c9",1.7,0,3,-3]].forEach(([c,i,x,y,z])=>{const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);scena.add(l)});
 const base=new T.Mesh(new T.CylinderGeometry(.42,.45,.04,64),new T.MeshStandardMaterial({color:"#f7e6ea",roughness:.35}));base.position.y=-.021;scena.add(base);
 let giro=.35,su=.04,y=VISTE.Intera[0],dist=VISTE.Intera[1],vy=y,vd=dist,auto=true;
 const dita=new Map();let pinza=0;
 const c=r.domElement;
 c.addEventListener("pointerdown",e=>{dita.set(e.pointerId,[e.clientX,e.clientY]);auto=false;try{c.setPointerCapture(e.pointerId)}catch(x){}});
 c.addEventListener("pointermove",e=>{
  const p=dita.get(e.pointerId);if(!p)return;
  if(dita.size===1){giro-=(e.clientX-p[0])*.01;su=Math.max(-.3,Math.min(.8,su+(e.clientY-p[1])*.005))}
  dita.set(e.pointerId,[e.clientX,e.clientY]);
  if(dita.size===2){const [a,b]=[...dita.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinza)vd=Math.max(.6,Math.min(5,vd*pinza/d));pinza=d}});
 const via=e=>{dita.delete(e.pointerId);pinza=0};c.addEventListener("pointerup",via);c.addEventListener("pointercancel",via);
 let lw=0,lh=0;
 (function giraScena(){
  if(!box.isConnected){r.dispose();if(r.forceContextLoss)r.forceContextLoss();if(vivo&&vivo.mondo===mondo)vivo=null;return}
  requestAnimationFrame(giraScena);
  const w=box.clientWidth,h=box.clientHeight;
  if(w&&(w!==lw||h!==lh)){lw=w;lh=h;r.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
  if(auto)giro+=.004;
  y+=(vy-y)*.12;dist+=(vd-dist)*.12;
  camera.position.set(Math.sin(giro)*Math.cos(su)*dist,y+Math.sin(su)*dist,Math.cos(giro)*Math.cos(su)*dist);camera.lookAt(0,y,0);
  r.render(scena,camera)})();
 vivo={mondo,aggiorna:()=>costruisci(mondo),vista:n=>{[vy,vd]=VISTE[n]}};
 vivo.aggiorna()}

let repartoP="Abiti",fonteP="lib",cercaP="",quanti=30;
const SEZ=["Abiti","Top","Gonne","Lingerie","Calze","Scarpe","Parrucche","Accessori","Completi","Beauty","Pantaloni","Giacche","Costumi"];
function camerino(){
 pulisci();
 const box=el("section","","scena");
 el("button","‹ Indietro","su",box,()=>mostra());
 const v=el("div","","viste",box);Object.keys(VISTE).forEach(n=>el("button",n,"",v,()=>vivo&&vivo.vista(n)));
 const D=stato3(),addosso=el("section"),scelta=el("section","","provino");
 const rifai=()=>{if(vivo)vivo.aggiorna();mostraAddosso()};
 function mostraAddosso(){
  addosso.replaceChildren();
  const l=Object.entries(D.v);
  el("h2",l.length?"Cosa indossa":"Tocca un capo per vestirla","",addosso);
  if(!l.length)return;
  const c=el("div","","chip",addosso);
  l.forEach(([p,x])=>el("button",NOMI_POSTI[p]+": "+x.n+" ✕","",c,()=>{delete D.v[p];salva();rifai()}));
  const d=el("div","","due",addosso);
  el("button","Spoglia","vuoto",d,()=>{D.v={};salva();rifai()});
  el("button","Salva look","btn",d,()=>{
   dati.looks=dati.looks||[];dati.looks.unshift({nome:"Look dal Camerino",pezzi:l.map(([,x])=>({n:x.n,c:x.c})),d:Date.now()});salva();petali();alert("Salvato nel Lookbook.")})}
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
 app.append(addosso,scelta);
 const k=card("Il corpo");
 [["Seno","seno",.3,1.6],["Vita","vita",.8,1.2],["Fianchi","fianchi",.85,1.25],["Spalle","spalle",.88,1.15]].forEach(([t,x,a,b])=>{
  const e=el("label",t,"campo",k),i=el("input","","",e);i.type="range";i.min=a;i.max=b;i.step=.01;i.value=D[x];
  i.oninput=()=>{D[x]=+i.value;if(vivo)vivo.aggiorna()};i.onchange=salva});
 [["Pelle","pelle",PELLI],["Capelli senza parrucca","chioma",CAPELLI]].forEach(([t,x,l])=>{
  el("p",t,"",k);const r=el("div","","toni",k);
  l.forEach((c,i)=>{const b=el("button","",D[x]===c?"on":"",r,()=>{D[x]=c;salva();[...r.children].forEach(z=>z.className="");b.className="on";if(vivo)vivo.aggiorna()});b.style.background=c;b.setAttribute("aria-label",t+" "+(i+1))})});
 apriScena(box)}

const armadio0=pagine.armadio;
pagine.armadio=function(){
 armadio0();
 const b=el("button","Camerino 3D","btn",app,camerino);app.insertBefore(b,app.children[1])};
const scheda0=scheda;
scheda=function(n,c){
 scheda0(n,c);
 const y=(LIB[c]||[]).find(x=>x.n===n),it={n,c,k:y?y.k:figura(n,c)};
 if(!posto(it))return;
 const b=el("button","Prova sul modello 3D","btn",app,()=>{
  const v=stato3().v,p=posto(it);if(!v[p]||v[p].n!==n)indossa(it);
  if(SEZ.includes(c))repartoP=c;
  camerino()});
 app.insertBefore(b,app.querySelector(".card")||null)};
})();
