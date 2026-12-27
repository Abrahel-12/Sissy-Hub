// Movimento e scenografie del Camerino 3D.
// Il corpo viene costruito in modello.js; qui riceve uno scheletro, le pose, lo sguardo e un palcoscenico.
(()=>{
const cl=(x,a,b)=>Math.max(a,Math.min(b,x)),lis=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)};

// ---------- Scheletro ----------
// Pesi della pelle: ammorbiditi su spalle, gomiti, anche e ginocchia, poi divisi fra osso e osso di torsione
function pesiBuoni(T,B,nomi,N){
 if(B.pesi)return B.pesi;
 const src=B.pelle.geometry,n=src.attributes.position.count,o=src.attributes.position,a=src.attributes.skinIndex,b=src.attributes.skinWeight,G=B.gruppi,ge=B.gemello,ix=x=>nomi.indexOf(x),NT=N+5;
 let w=new Float32Array(G*NT);const P=new Float32Array(G*3);
 for(let i=0;i<n;i++){const g=ge[i];P.set([o.getX(i),o.getY(i),o.getZ(i)],g*3);for(let k=0;k<NT;k++)w[g*NT+k]=0;for(let k=0;k<4;k++)w[g*NT+a.getComponent(i,k)]+=b.getComponent(i,k)}
 const I=src.index.array,vi=[...Array(G)].map(()=>new Set());for(let t=0;t<I.length;t+=3){const [x,y,z]=[ge[I[t]],ge[I[t+1]],ge[I[t+2]]];vi[x].add(y).add(z);vi[y].add(x).add(z);vi[z].add(x).add(y)}
 const v=new T.Vector3(),bo=B.pelle.skeleton.bones,pos=k=>{bo[ix(k)].getWorldPosition(v);return v.toArray()},zone=[];["l","r"].forEach(x=>[["upperarm_",.13,26],["lowerarm_",.06,8],["thigh_",.13,14],["calf_",.075,8]].forEach(([k,ra,q])=>zone.push([pos(k+x),ra,q])));
 const forza=new Float32Array(G),max=26;for(let g=0;g<G;g++)zone.forEach(([c,ra,q])=>{const d=Math.hypot(P[g*3]-c[0],P[g*3+1]-c[1],P[g*3+2]-c[2]);forza[g]=Math.max(forza[g],(1-lis(ra*.45,ra,d))*q/max)});
 const li=[];forza.forEach((f,g)=>f>.02&&li.push(g));
 for(let q=0;q<max;q++){const c=w.slice();li.forEach(g=>{const l=[...vi[g]],f=.55*forza[g];for(let k=0;k<NT;k++){let s=0;for(const e of l)s+=c[e*NT+k];w[g*NT+k]+=(s/l.length-c[g*NT+k])*f}})}
 // Divisione lungo l'osso
 ["l","r"].forEach((x,e)=>{const S=N+1+e*2,A=N+2+e*2,u=ix("upperarm_"+x),l=ix("lowerarm_"+x),pu=pos("upperarm_"+x),pl=pos("lowerarm_"+x),pm=pos("hand_"+x),quota=(g,a,b)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=d[0]**2+d[1]**2+d[2]**2;return((P[g*3]-a[0])*d[0]+(P[g*3+1]-a[1])*d[1]+(P[g*3+2]-a[2])*d[2])/L};
  for(let g=0;g<G;g++){const k=g*NT;if(w[k+u]>.001){const s=lis(.12,.95,quota(g,pu,pl));w[k+S]=w[k+u]*(1-s);w[k+u]*=s}if(w[k+l]>.001){const s=lis(.1,.95,quota(g,pl,pm));w[k+A]=w[k+l]*s;w[k+l]*=1-s}}});
 const i4=new Uint16Array(n*4),w4=new Float32Array(n*4),or=[...Array(NT).keys()];
 for(let i=0;i<n;i++){const k=ge[i]*NT,t=or.filter(q=>w[k+q]>.002).sort((x,y)=>w[k+y]-w[k+x]).slice(0,4);let s=0;t.forEach(q=>s+=w[k+q]);t.forEach((q,c)=>{i4[i*4+c]=q;w4[i*4+c]=w[k+q]/s})}
 return B.pesi={si:new T.BufferAttribute(i4,4),sw:new T.BufferAttribute(w4,4)}}
// Riparte dalla forma già modellata (misure, tacchi, braccia abbassate) e la usa come posizione di riposo.
function rig(T,B,g){
 const src=B.pelle.geometry,n=src.attributes.position.count,o=src.attributes.position,si0=src.attributes.skinIndex,sw0=src.attributes.skinWeight;
 const ossa=B.pelle.skeleton.bones,nomi=ossa.map(b=>b.name.toLowerCase()),pa=ossa.map(b=>ossa.indexOf(b.parent)),N=ossa.length;
 const corpo=g.userData.corpo,Q=corpo.geometry.attributes.position.array,v=new T.Vector3();
 const {si,sw}=pesiBuoni(T,B,nomi,N);
 const J=(i,k)=>k===0?si.getX(i):k===1?si.getY(i):k===2?si.getZ(i):si.getW(i),P=(i,k)=>k===0?sw.getX(i):k===1?sw.getY(i):k===2?sw.getZ(i):sw.getW(i);
 const J0=(i,k)=>si0.getComponent(i,k),P0=(i,k)=>sw0.getComponent(i,k);
 // Le articolazioni seguono lo spostamento medio della pelle che le circonda
 const som=new Float64Array(N*4);
 for(let i=0;i<n;i++)for(let a=0;a<4;a++){const ja=J0(i,a),wa=P0(i,a);if(wa<.02)continue;
  for(let b=0;b<4;b++){const jb=J0(i,b),wb=P0(i,b);if(wb<.02||pa[ja]!==jb&&!(ja===jb&&nomi[ja]==="pelvis"))continue;
   const w=wa*wb;som[ja*4]+=w*(Q[i*3]-o.getX(i));som[ja*4+1]+=w*(Q[i*3+1]-o.getY(i));som[ja*4+2]+=w*(Q[i*3+2]-o.getZ(i));som[ja*4+3]+=w}}
 const rest=[],del=[];
 ossa.forEach((b,i)=>{b.getWorldPosition(v);const p=v.toArray(),s=som[i*4+3];
  del[i]=s>.05?[som[i*4]/s,som[i*4+1]/s,som[i*4+2]/s]:pa[i]>=0?del[pa[i]]:[0,0,0];
  rest[i]=new T.Vector3(p[0]+del[i][0],p[1]+del[i][1],p[2]+del[i][2])});
 const ix=x=>nomi.indexOf(x),bacino=ix("pelvis");
 // Osso in più: la gonna, che oscilla in ritardo sul bacino
 const GN=N;pa.push(bacino);rest.push(rest[ix("thigh_l")].clone().add(rest[ix("thigh_r")]).multiplyScalar(.5));nomi.push("gonna");
 // Spalla e avambraccio si torcono poco alla volta: niente pelle strizzata
 const TOR={};["l","r"].forEach(x=>{TOR["s"+x]=pa.length;pa.push(ix("clavicle_"+x));rest.push(rest[ix("upperarm_"+x)].clone());nomi.push("torce_s_"+x);TOR["a"+x]=pa.length;pa.push(ix("lowerarm_"+x));rest.push(rest[ix("lowerarm_"+x)].clone());nomi.push("torce_a_"+x)});
 const bones=rest.map((r,i)=>{const b=new T.Bone();b.name=nomi[i];b.position.copy(r);if(pa[i]>=0)b.position.sub(rest[pa[i]]);return b});
 bones.forEach((b,i)=>{if(pa[i]>=0)bones[pa[i]].add(b)});
 const radice=bones[pa.indexOf(-1)],py=g.position.y;g.position.y=0;g.updateMatrixWorld(true);g.add(radice);radice.updateMatrixWorld(true);
 const sk=new T.Skeleton(bones),I=new T.Matrix4();

 // Pesi per gli oggetti che non nascono dalla pelle: si copia dal punto più vicino
 const cella=.035,mappa=new Map(),key=(x,y,z)=>Math.round(x/cella)+","+Math.round(y/cella)+","+Math.round(z/cella);
 for(let i=0;i<n;i++){const k=key(Q[i*3],Q[i*3+1],Q[i*3+2]);const l=mappa.get(k);l?l.push(i):mappa.set(k,[i])}
 const vicino=(x,y,z)=>{const a=Math.round(x/cella),b=Math.round(y/cella),c=Math.round(z/cella);
  for(let r=1;r<9;r+=2){let m=1e9,q=-1;for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++)for(let k=-r;k<=r;k++){const l=mappa.get((a+i)+","+(b+j)+","+(c+k));if(l)for(const t of l){const d=(Q[t*3]-x)**2+(Q[t*3+1]-y)**2+(Q[t*3+2]-z)**2;if(d<m){m=d;q=t}}}if(q>=0)return q}
  return 0};
 const cL=ix("thigh_l"),cR=ix("thigh_r"),pL=ix("calf_l"),pR=ix("calf_r"),yA=rest[cL].y,yG=rest[pL].y,lato=B.lato;
 function pesaGonna(geo){
  const p=geo.attributes.position,c=p.count,a=new Uint16Array(c*4),w=new Float32Array(c*4);
  for(let i=0;i<c;i++){
   const h=yA-p.getY(i),gambe=.72*lis(-.02,.24,h),sx=lis(-.13,.13,p.getX(i)*lato),st=.55*lis(.02,.28,yG-p.getY(i)+.05);
   // Quattro pesi: gonna, coscia sinistra, coscia destra e il polpaccio dal lato più vicino
   const L=gambe*sx,R=gambe*(1-sx),dx=sx>.5;
   a.set([h>-.02?GN:bacino,cL,cR,dx?pL:pR],i*4);const k=(dx?L:R)*st;w.set([1-gambe,L-(dx?k:0),R-(dx?0:k),k],i*4)}
  geo.setAttribute("skinIndex",new T.BufferAttribute(a,4));geo.setAttribute("skinWeight",new T.BufferAttribute(w,4))}
 // I capelli seguono la testa e, scendendo, la schiena: mai le braccia
 function pesaCapelli(geo){
  const p=geo.attributes.position,c=p.count,a=new Uint16Array(c*4),w=new Float32Array(c*4),te=ix("head"),co=ix("neck_01"),s3=ix("spine_03"),s2=ix("spine_02"),yT=rest[te].y,y3=rest[s3].y,y2=rest[s2].y;
  for(let i=0;i<c;i++){const y=p.getY(i),t=lis(yT+.02,y3+.02,y),u=lis(y3+.04,y2-.08,y),h=1-.72*t;a.set([te,co,s3,s2],i*4);w.set([h*.82,h*.18,(1-h)*(1-u*.6),(1-h)*u*.6],i*4)}
  geo.setAttribute("skinIndex",new T.BufferAttribute(a,4));geo.setAttribute("skinWeight",new T.BufferAttribute(w,4))}
 function copia(geo,rigido){
  const p=geo.attributes.position,c=p.count,a=new Uint16Array(c*4),w=new Float32Array(c*4);let f=-1;
  if(rigido==="morbido"){
   // Media dei punti vicini: il cuoio si piega in modo continuo, senza scalini
   for(let i=0;i<c;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),A=Math.round(x/cella),B=Math.round(y/cella),D=Math.round(z/cella),o={};let n0=0;
    for(let e=-1;e<=1;e++)for(let f=-1;f<=1;f++)for(let h=-1;h<=1;h++)for(const t of mappa.get((A+e)+","+(B+f)+","+(D+h))||[]){const d=(Q[t*3]-x)**2+(Q[t*3+1]-y)**2+(Q[t*3+2]-z)**2;if(d>.0014)continue;const w=(1-d/.0014)**2;n0+=w;for(let k=0;k<4;k++){const j=J(t,k);o[j]=(o[j]||0)+w*P(t,k)}}
    if(!n0){const q=vicino(x,y,z);for(let k=0;k<4;k++){a[i*4+k]=J(q,k);w[i*4+k]=P(q,k)}continue}
    const m=Object.entries(o).sort((q,r)=>r[1]-q[1]).slice(0,4),tot=m.reduce((q,r)=>q+r[1],0);m.forEach(([j,v],h)=>{a[i*4+h]=+j;w[i*4+h]=v/tot})}
   geo.setAttribute("skinIndex",new T.BufferAttribute(a,4));geo.setAttribute("skinWeight",new T.BufferAttribute(w,4));return}
  if(geo.type==="TubeGeometry"){
   // Un anello, un solo movimento: i nastri non si arricciano
   const rs=geo.parameters.radialSegments+1;for(let i=0;i<c;i+=rs){let x=0,y=0,z=0;for(let k=0;k<rs-1;k++){x+=p.getX(i+k);y+=p.getY(i+k);z+=p.getZ(i+k)}x/=rs-1;y/=rs-1;z/=rs-1;
    const l=[],A=Math.round(x/cella),B=Math.round(y/cella),D=Math.round(z/cella);for(let e=-1;e<=1;e++)for(let f=-1;f<=1;f++)for(let h=-1;h<=1;h++)(mappa.get((A+e)+","+(B+f)+","+(D+h))||[]).forEach(t=>l.push([(Q[t*3]-x)**2+(Q[t*3+1]-y)**2+(Q[t*3+2]-z)**2,t]));if(!l.length)l.push([1,vicino(x,y,z)]);
    l.sort((q,r)=>q[0]-r[0]);const o={};l.slice(0,8).forEach(([d,t])=>{const w=1/(d+4e-5);for(let k=0;k<4;k++){const j=J(t,k);o[j]=(o[j]||0)+w*P(t,k)*(/upperarm|torce/.test(nomi[j]||"")?.35:1)}});
    const m=Object.entries(o).sort((q,r)=>r[1]-q[1]).slice(0,4),tot=m.reduce((q,r)=>q+r[1],0);for(let k=0;k<rs;k++)m.forEach(([j,v],h)=>{a[(i+k)*4+h]=+j;w[(i+k)*4+h]=v/tot})}
   geo.setAttribute("skinIndex",new T.BufferAttribute(a,4));geo.setAttribute("skinWeight",new T.BufferAttribute(w,4));return}
  if(rigido){geo.computeBoundingSphere();const b=geo.boundingSphere.center;f=vicino(b.x,b.y,b.z)}
  for(let i=0;i<c;i++){const q=f>=0?f:vicino(p.getX(i),p.getY(i),p.getZ(i));for(let k=0;k<4;k++){a[i*4+k]=J(q,k);w[i*4+k]=P(q,k)}}
  geo.setAttribute("skinIndex",new T.BufferAttribute(a,4));geo.setAttribute("skinWeight",new T.BufferAttribute(w,4))}
 function daFonte(geo,m){
  const a0=m.geometry.attributes.skinIndex,w0=m.geometry.attributes.skinWeight;if(!a0||!m.skeleton)return copia(geo);
  const tr=m.skeleton.bones.map(b=>Math.max(0,nomi.indexOf(b.name.toLowerCase()))),a=new Uint16Array(a0.count*4),w=new Float32Array(a0.count*4);
  for(let i=0;i<a0.count;i++){a.set([tr[a0.getX(i)],tr[a0.getY(i)],tr[a0.getZ(i)],tr[a0.getW(i)]],i*4);w.set([w0.getX(i),w0.getY(i),w0.getZ(i),w0.getW(i)],i*4)}
  geo.setAttribute("skinIndex",new T.BufferAttribute(a,4));geo.setAttribute("skinWeight",new T.BufferAttribute(w,4))}
 const ESPR=["blink_left","blink_right","look_left","look_right","look_up","look_down"],volti=[];
 g.children.filter(m=>m.isMesh).forEach(m=>{
  const geo=m.geometry,fo=m.userData.fonte,solido=/Sphere|Cylinder/.test(geo.type);
  m.updateMatrix();if(!m.matrix.equals(I)){geo.applyMatrix4(m.matrix)}
  if(m.userData.gonna)pesaGonna(geo);
  else if(geo.attributes.position.count===n&&(m===corpo||geo.attributes.taglio)){geo.setAttribute("skinIndex",si);geo.setAttribute("skinWeight",sw)}
  else if(m.userData.chioma)pesaCapelli(geo);else if(fo)daFonte(geo,fo);else copia(geo,m.userData.morbido?"morbido":solido);
  if(m.userData.gonna){m.castShadow=m.receiveShadow=true;return}
  const s=new T.SkinnedMesh(geo,m.material);s.frustumCulled=false;s.castShadow=true;s.receiveShadow=m!==corpo||true;s.renderOrder=m.renderOrder;s.userData={...m.userData};
  if(fo){const d=fo.morphTargetDictionary||{},mp=fo.geometry.morphAttributes.position||[];
   if(ESPR.every(k=>mp[d[k]])&&/skin|eye|lash|iris|cornea/i.test((m.material.name||"")+fo.name)){
    geo.morphAttributes.position=ESPR.map(k=>mp[d[k]]);geo.morphTargetsRelative=fo.geometry.morphTargetsRelative;s.updateMorphTargets();volti.push(s)}}
  g.remove(m);g.add(s);s.updateMatrixWorld(true);s.bind(sk,I)});
 g.position.y=py;

 const R=catene({T,g,bones,rest,pa,nomi,lato,volti,skeleton:sk,suolo:-py,GN,TOR,panni:[]});
 R.riposo=R.lati.map(l=>rest[l.br.d].toArray().map((c,i)=>(i===0?c*l.s:c+(i===1?py:0))/R.K));
 R.capsule=capsule(T,R,Q,J,P,n);
 g.children.filter(m=>m.userData.gonna).forEach(m=>R.panni.push(panno(T,R,m)));
 R.applica=loc=>{bones.forEach((b,i)=>{b.position.copy(rest[i]);if(pa[i]>=0)b.position.sub(rest[pa[i]]);if(i===R.pel)b.position.add(R.dp);loc[i]?b.quaternion.copy(loc[i]):b.quaternion.identity()})};
 R.batti=(bl,sg)=>volti.forEach(m=>{const i=m.morphTargetInfluences;if(!i)return;i[0]=i[1]=bl;i[2]=Math.max(0,sg[0]);i[3]=Math.max(0,-sg[0]);i[4]=Math.max(0,sg[1])*.8;i[5]=Math.max(0,-sg[1])*.8});
 return R}

const telaio=(T,f,p)=>{const x=f.clone().normalize(),y=p.clone().addScaledVector(x,-p.dot(x)).normalize(),z=new T.Vector3().crossVectors(x,y);return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))};
// Lunghezze, assi e orientamenti di riposo di braccia e gambe
function catene(R){
 const {T,rest,nomi,lato}=R,ix=x=>nomi.indexOf(x);
 const base=(y,x)=>{const q=x.clone().addScaledVector(y,-x.dot(y)).normalize(),z=new T.Vector3().crossVectors(q,y);return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(q,y,z))};
 const lati=["l","r"].map((x,k)=>{
  const s=(k?-1:1)*lato,c=(a,b,d,polo)=>{
   const A=rest[a],E=rest[b],F=rest[d],d1=E.clone().sub(A),d2=F.clone().sub(E),tot=F.clone().sub(A).normalize(),asse=new T.Vector3().crossVectors(tot,polo).normalize();
   return{a,b,d,l1:d1.length(),l2:d2.length(),q1:base(d1.clone().normalize(),asse).invert(),q2:base(d2.clone().normalize(),asse).invert()}};
  return{s,clav:ix("clavicle_"+x),br:c(ix("upperarm_"+x),ix("lowerarm_"+x),ix("hand_"+x),new T.Vector3(s*.25,0,-1).normalize()),ga:c(ix("thigh_"+x),ix("calf_"+x),ix("foot_"+x),new T.Vector3(0,0,1)),palla:ix("ball_"+x),
   dita:nomi.map((q,i)=>/^(index|middle|ring|pinky)_0[123]_/.test(q)&&q.endsWith("_"+x)?i:-1).filter(i=>i>=0),polli:nomi.map((q,i)=>/^thumb_0[123]_/.test(q)&&q.endsWith("_"+x)?i:-1).filter(i=>i>=0)}});
 // Mano a riposo: direzione delle dita e verso del palmo
 lati.forEach((l,k)=>{const x="_"+(k?"r":"l"),h=ix("hand"+x),m=ix("middle_01"+x),a=ix("index_01"+x),b=ix("pinky_01"+x);if(m<0||a<0||b<0)return;
  const f=rest[m].clone().sub(rest[h]).normalize(),tr=rest[a].clone().sub(rest[b]).normalize(),p=new T.Vector3().crossVectors(f,tr).multiplyScalar(l.s).normalize();
  l.mano={f,p,q:telaio(T,f,p).invert(),d:[]};
  ["index","middle","ring","pinky"].forEach((n,j)=>{let u=null;[1,2,3].forEach(c=>{const i=ix(n+"_0"+c+x);if(i<0)return;const z=ix(n+"_0"+(c+1)+x);if(z>=0)u=rest[z].clone().sub(rest[i]).normalize();if(!u)return;l.mano.d.push({i,c,j,u:u.clone(),asse:new T.Vector3().crossVectors(u,p).normalize(),tr:tr.clone()})})});
  const me=l.mano.d.find(q=>q.j===1&&q.c===1);l.mano.d.forEach(q=>{if(q.c===1&&me){const y=new T.Vector3().crossVectors(q.u,me.u);q.apre=y.lengthSq()>1e-6?[y.clone().normalize(),q.u.angleTo(me.u)*.55]:null}})});
 const spina=nomi.map((q,i)=>/^spine_0\d$/.test(q)?i:-1).filter(i=>i>=0),collo=nomi.map((q,i)=>/^neck_0\d$/.test(q)?i:-1).filter(i=>i>=0);
 return Object.assign(R,{ix,base,lati,spina,collo,testa:ix("head"),pel:ix("pelvis"),busto:lati[0].clav>=0?R.pa[lati[0].clav]:spina[spina.length-1],K:(rest[ix("upperarm_l")].y-R.suolo)/1.4,
  W:rest.map(()=>({p:new T.Vector3(),q:new T.Quaternion()})),molla:{x:0,z:0,vx:0,vz:0,px:0,pz:0,pvx:0,pvz:0},pal:2,sg:[0,0]})}

// ---------- Stoffa simulata ----------
// Profilo reale delle gambe: distanza della pelle dall'osso, per altezza e direzione
const NTB=16,NAB=24;
function capsule(T,R,Q,J,P,n){
 const o=[];R.lati.forEach(l=>[[l.ga.a,l.ga.b],[l.ga.b,l.ga.d]].forEach(([a,b])=>{
  const A=R.rest[a],d=R.rest[b].clone().sub(A),L=d.length();d.divideScalar(L);
  const u=new T.Vector3(1,0,0).addScaledVector(d,-d.x).normalize(),w=new T.Vector3().crossVectors(d,u),r=new Float32Array(NTB*NAB);
  for(let i=0;i<n;i++){let q=0;for(let k=0;k<4;k++){const j=J(i,k);if(j===a||j===b||R.pa[a]===j&&j!==R.pel)q+=P(i,k)}if(q<.5)continue;
   const x=Q[i*3]-A.x,y=Q[i*3+1]-A.y,z=Q[i*3+2]-A.z,t=(x*d.x+y*d.y+z*d.z)/L;if(t<.02||t>1.02)continue;
   const e=x*u.x+y*u.y+z*u.z,f=x*w.x+y*w.y+z*w.z,c=Math.min(NTB-1,Math.floor(t*NTB)),g=Math.floor((Math.atan2(f,e)/(2*Math.PI)+1)*NAB)%NAB,h=Math.hypot(e,f);
   for(let k=-1;k<=1;k++){const v=c*NAB+(g+k+NAB)%NAB;r[v]=Math.max(r[v],h*(k?.97:1))}}
  o.push({a,A,d,u,w,L,r})}));
 return o}
function panno(T,R,m){
 const {nt,ny,tiene}=m.userData.gonna,geo=m.geometry,at=geo.attributes.position,O=at.array.slice(),n=(ny+1)*nt,X=new Float32Array(n*3),V=new Float32Array(n*3),G=new Float32Array(n*3),si=geo.attributes.skinIndex.array,sw=geo.attributes.skinWeight.array;
 const gi=(j,a)=>j*(nt+1)+a,lv=new Float32Array(n),lo=new Float32Array(n),h0=R.rest[R.lati[0].ga.a].y,k0=new Float32Array(ny+1),D=(a,b)=>Math.hypot(O[a*3]-O[b*3],O[a*3+1]-O[b*3+1],O[a*3+2]-O[b*3+2]);
 for(let j=0;j<=ny;j++){const h=h0-O[gi(j,0)*3+1];k0[j]=h<.015?1:Math.max(tiene,.5*(1-lis(.015,.16,h)));for(let a=0;a<nt;a++){const i=j*nt+a;if(j)lv[i]=D(gi(j,a),gi(j-1,a));lo[i]=D(gi(j,a),gi(j,(a+1)%nt))}}
 const M=[],tm=new T.Matrix4();let nuovo=true;m.frustumCulled=false;
 const davanti=new Uint8Array(n),cos0=R.capsule[0];if(cos0)for(let j=1;j<=ny;j++)for(let q=0;q<nt;q++){const g=gi(j,q)*3;davanti[j*nt+q]=O[g+2]>cos0.A.z+.02&&cos0.A.y-O[g+1]<cos0.L*1.02?1:0}
 const tubi=R.capsule.map(c=>({c,I:new T.Matrix4()}));let presa=null,tempo=Math.random()*9;
 // Si prende il lembo più vicino al puntatore; i punti attorno lo seguono sempre meno
 function prendi(o,d){let b=-1,m=1e9;for(let i=nt;i<n;i++){if(k0[Math.floor(i/nt)]>=.9)continue;const x=X[i*3]-o.x,y=X[i*3+1]-o.y,z=X[i*3+2]-o.z,t=x*d.x+y*d.y+z*d.z,q=Math.hypot(x-t*d.x,y-t*d.y,z-t*d.z);if(t>0&&q<.03){const v=t+q*2;if(v<m){m=v;b=i}}}
  return b<0?null:{i:b,t:m,p:new T.Vector3(X[b*3],X[b*3+1],X[b*3+2])}}
 function afferra(i,p){const l=[];for(let k=nt;k<n;k++){const q=Math.hypot(X[k*3]-X[i*3],X[k*3+1]-X[i*3+1],X[k*3+2]-X[i*3+2]);if(q<.085)l.push([k*3,(1-q/.085)**1.5,X[k*3]-X[i*3],X[k*3+1]-X[i*3+1],X[k*3+2]-X[i*3+2]])}presa={l,p:p.clone(),i:i*3}}
 function passo(dt,posto){
  m.matrixWorldAutoUpdate=false;m.matrixWorld.identity();
  const inv=R.skeleton.boneInverses;R.bones.forEach((b,i)=>{(M[i]=M[i]||new T.Matrix4()).multiplyMatrices(b.matrixWorld,inv[i])});
  for(let j=0;j<=ny;j++)for(let a=0;a<nt;a++){
   const g=gi(j,a),i=(j*nt+a)*3,x=O[g*3],y=O[g*3+1],z=O[g*3+2];let X0=0,Y0=0,Z0=0;
   for(let k=0;k<4;k++){const w=sw[g*4+k];if(!w)continue;const e=M[si[g*4+k]].elements;X0+=w*(e[0]*x+e[4]*y+e[8]*z+e[12]);Y0+=w*(e[1]*x+e[5]*y+e[9]*z+e[13]);Z0+=w*(e[2]*x+e[6]*y+e[10]*z+e[14])}
   G[i]=X0;G[i+1]=Y0;G[i+2]=Z0}
  if(nuovo||Math.abs(G[0]-X[0])+Math.abs(G[2]-X[2])>.6){X.set(G);V.set(G);nuovo=false}
  tubi.forEach(t=>{t.F=M[t.c.a].elements;t.E=t.I.copy(M[t.c.a]).invert().elements});
  const q=Math.min(3,Math.max(1,Math.round(dt/.017))),h=dt/q,ve=R.vento||0,mani=R.mani||[];tempo+=dt;
  // Il grembo: con le cosce in orizzontale la stoffa si appoggia anche fra una gamba e l'altra
  let gr3=null;if(tubi.length===4){const [a,b]=[0,2].map(k=>{const c=tubi[k].c;return[R.bones[c.a].getWorldPosition(new T.Vector3()),new T.Vector3().copy(c.d).transformDirection(M[c.a]),c.L]});if(a[1].y>-.55&&b[1].y>-.55){const o=a[0].clone().lerp(b[0],.5),e=a[0].clone().addScaledVector(a[1],a[2]).lerp(b[0].clone().addScaledVector(b[1],b[2]),.5),d=e.clone().sub(o),L=d.length();d.divideScalar(L);const u=b[0].clone().addScaledVector(b[1],b[2]*.6).sub(a[0].clone().addScaledVector(a[1],a[2]*.6)),w=u.length()/2;u.divideScalar(w*2||1);const s=new T.Vector3().crossVectors(u,d).normalize();if(s.y<0)s.negate();if(w<.2)gr3={o,d,L,u,w,s}}}
  if(presa){const d=Math.hypot(presa.p.x-G[presa.i],presa.p.y-G[presa.i+1],presa.p.z-G[presa.i+2]);if(d>.42)presa.p.set(G[presa.i]+(presa.p.x-G[presa.i])*.42/d,G[presa.i+1]+(presa.p.y-G[presa.i+1])*.42/d,G[presa.i+2]+(presa.p.z-G[presa.i+2])*.42/d)}
  for(let s=0;s<q;s++){
   const sm=Math.exp(-h*2.6),gr=-7.2*h*h;
   for(let j=0;j<=ny;j++){const k=k0[j]>=1?1:1-Math.pow(1-k0[j],h/.0167);
    for(let a=0;a<nt;a++){const i=(j*nt+a)*3;
     const f=ve&&k<1?ve*h*h*(3.4+3.8*S(tempo*2.1+j*.32+a*.09)*S(tempo*.73+a*.05)):0;
     for(let c=0;c<3;c++){const x=X[i+c],v=(x-V[i+c])*sm;V[i+c]=x;let y=x+v+(c===1?gr+f*.22:f*(c?-.45:1));X[i+c]=y+(G[i+c]-y)*k*(presa?.35:1)}}}
   for(let it=0;it<4;it++){
    for(let j=1;j<=ny;j++)for(let a=0;a<nt;a++){
     const i=j*nt+a,u=(i-nt)*3,w=i*3;let x=X[w]-X[u],y=X[w+1]-X[u+1],z=X[w+2]-X[u+2],d=Math.hypot(x,y,z)||1e-6,e=(d-lv[i])/d;if(e<0)e*=.35;
     const fis=k0[j-1]>=1,p=k0[j]>=1?0:fis?1:.6;X[w]-=x*e*p;X[w+1]-=y*e*p;X[w+2]-=z*e*p;if(!fis){X[u]+=x*e*(1-p);X[u+1]+=y*e*(1-p);X[u+2]+=z*e*(1-p)}
     // In orizzontale si tende ma può piegarsi
     if(k0[j]<1){const v=(j*nt+(a+1)%nt)*3;x=X[v]-X[w];y=X[v+1]-X[w+1];z=X[v+2]-X[w+2];d=Math.hypot(x,y,z)||1e-6;e=d>lo[i]*1.03?(d-lo[i]*1.03)/d:d<lo[i]*.55?(d-lo[i]*.55)/d:0;if(e){e*=.5;X[w]+=x*e;X[w+1]+=y*e;X[w+2]+=z*e;X[v]-=x*e;X[v+1]-=y*e;X[v+2]-=z*e}}}
    for(let i=nt*3;i<n*3;i+=3){
     if(k0[Math.floor(i/3/nt)]>=1)continue;
     if(it>1)for(const {c,E,F} of tubi){
      // Si torna alla posa di riposo dell'osso, si confronta con la pelle e si spinge fuori
      const x=X[i],y=X[i+1],z=X[i+2],ax=E[0]*x+E[4]*y+E[8]*z+E[12]-c.A.x,ay=E[1]*x+E[5]*y+E[9]*z+E[13]-c.A.y,az=E[2]*x+E[6]*y+E[10]*z+E[14]-c.A.z,t=(ax*c.d.x+ay*c.d.y+az*c.d.z)/c.L;if(t<.03||t>=1)continue;
      const e=ax*c.u.x+ay*c.u.y+az*c.u.z,f=ax*c.w.x+ay*c.w.y+az*c.w.z,h=Math.hypot(e,f)||1e-5;if(h>.2)continue;
      const tt=t*NTB-.5,t0=Math.max(0,Math.floor(tt)),t1=Math.min(NTB-1,t0+1),q0=cl(tt-t0,0,1),g=Math.floor((Math.atan2(f,e)/(2*Math.PI)+1)*NAB)%NAB,ra=c.r[t0*NAB+g]*(1-q0)+c.r[t1*NAB+g]*q0;if(!ra)continue;
      const m=ra+(.012+(R.g.userData.gambale||0))*lis(.03,.12,t);if(h<m){const k=(m-h)/h,px=(c.u.x*e+c.w.x*f)*k,py=(c.u.y*e+c.w.y*f)*k,pz=(c.u.z*e+c.w.z*f)*k;X[i]+=F[0]*px+F[4]*py+F[8]*pz;X[i+1]+=F[1]*px+F[5]*py+F[9]*pz;X[i+2]+=F[2]*px+F[6]*py+F[10]*pz}}
     if(posto){const x=X[i],z=X[i+2]-posto.z;if(X[i+1]<posto.y&&x*x+z*z<posto.r*posto.r)X[i+1]=posto.y}
     // Solo il davanti della gonna, e solo fin dove arriva la coscia: il resto pende libero
     if(gr3&&davanti[i/3]){const x=X[i]-gr3.o.x,y=X[i+1]-gr3.o.y,z=X[i+2]-gr3.o.z,t=x*gr3.d.x+y*gr3.d.y+z*gr3.d.z,u=x*gr3.u.x+y*gr3.u.y+z*gr3.u.z,h=x*gr3.s.x+y*gr3.s.y+z*gr3.s.z,q=.05-.012*(t/gr3.L);if(t>.03&&t<gr3.L+.02&&Math.abs(u)<gr3.w*.95&&h<q){const f=Math.min((q-h)*.45,.012);X[i]+=gr3.s.x*f;X[i+1]+=gr3.s.y*f;X[i+2]+=gr3.s.z*f}}
     // Le mani che muovi spingono la stoffa
     if(it>1)for(const s of mani){const x=X[i]-s.x,y=X[i+1]-s.y,z=X[i+2]-s.z,d=Math.hypot(x,y,z)||1e-5;if(d<s.r){const f=(s.r-d)/d*.7;X[i]+=x*f;X[i+1]+=y*f;X[i+2]+=z*f}}
     if(X[i+1]<.006)X[i+1]=.006}
    if(presa)for(const [k,w,x,y,z] of presa.l){const f=w*.75;X[k]+=(presa.p.x+x-X[k])*f;X[k+1]+=(presa.p.y+y-X[k+1])*f;X[k+2]+=(presa.p.z+z-X[k+2])*f}}}
  const p=at.array;for(let j=0;j<=ny;j++)for(let a=0;a<=nt;a++){const i=(j*nt+a%nt)*3,g=gi(j,a)*3;p[g]=X[i];p[g+1]=X[i+1];p[g+2]=X[i+2]}
  at.needsUpdate=true;geo.computeVertexNormals();const no=geo.attributes.normal,N=no.array;
  for(let j=0;j<=ny;j++){const a=gi(j,0)*3,b=gi(j,nt)*3;for(let c=0;c<3;c++)N[a+c]=N[b+c]=(N[a+c]+N[b+c])/2}no.needsUpdate=true}
 return{passo,prendi,afferra,tira(p){if(presa)presa.p.copy(p)},lascia(){presa=null}}}

// ---------- Capelli con peso ----------
// Trentadue guide attorno alla testa: seguono la posa con ritardo, sentono il vento e non entrano nelle spalle.
const NS=8,NL=4;
function chioma(T,R,g){
 const mesh=g.children.filter(m=>m.isSkinnedMesh&&(m.userData.fili||m.userData.chioma)&&m.geometry.attributes.skinIndex);if(!mesh.length||R.testa<0)return;
 const te=R.rest[R.testa],yS=te.y-.03,fonte=mesh.find(m=>m.userData.fili)||mesh[0],P=fonte.geometry.attributes.position;let yM=9;for(let i=0;i<P.count;i+=3)yM=Math.min(yM,P.getY(i));if(yS-yM<.07)return;
 const zc=te.z-.005,pas=(yS-yM)/NL,N=NS*NL,C=new Float32Array(N*3),M=new Float32Array(N),vic=new Int32Array(N).fill(-1),dm=new Float32Array(N).fill(9);
 const set=(x,z)=>(Math.atan2(x,z-zc)/(2*Math.PI)+1)*NS%NS;
 for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i);if(y>yS)continue;const l=Math.min(NL-1,Math.max(0,Math.round((yS-y)/pas)-1)),k=l*NS+Math.round(set(x,z))%NS;C[k*3]+=x;C[k*3+1]+=y;C[k*3+2]+=z;M[k]++}
 for(let k=0;k<N;k++)if(M[k])for(let c=0;c<3;c++)C[k*3+c]/=M[k];
 for(let k=0;k<N;k++)if(!M[k]){const l=Math.floor(k/NS),a=k%NS;let t=-1;for(let q=1;q<NS&&t<0;q++)for(const s of[1,-1]){const j=l*NS+(a+s*q+NS*2)%NS;if(M[j]){t=j;break}}if(t<0){const u=k-NS;C[k*3]=u>=0?C[u*3]:0;C[k*3+1]=yS-(l+1)*pas;C[k*3+2]=u>=0?C[u*3+2]:zc-.06}else for(let c=0;c<3;c++)C[k*3+c]=C[t*3+c]}
 for(let i=0;i<P.count;i+=2)for(let k=0;k<N;k++){const d=(P.getX(i)-C[k*3])**2+(P.getY(i)-C[k*3+1])**2+(P.getZ(i)-C[k*3+2])**2;if(d<dm[k]){dm[k]=d;vic[k]=i}}
 const si=fonte.geometry.attributes.skinIndex,sw=fonte.geometry.attributes.skinWeight,U={value:[...Array(N)].map(()=>new T.Vector3())};
 mesh.forEach(m=>{const p=m.geometry.attributes.position,a=new Float32Array(p.count*4),w=new Float32Array(p.count*4);
  for(let i=0;i<p.count;i++){const y=p.getY(i),h=(yS-y)/pas-1,peso=lis(-1,.1,h);if(peso<=0)continue;const l0=cl(Math.floor(h),0,NL-1),l1=Math.min(NL-1,l0+1),fl=cl(h-l0,0,1),s=set(p.getX(i),p.getZ(i)),s0=Math.floor(s)%NS,s1=(s0+1)%NS,fs=s-Math.floor(s);
   a.set([l0*NS+s0,l0*NS+s1,l1*NS+s0,l1*NS+s1],i*4);w.set([(1-fl)*(1-fs)*peso,(1-fl)*fs*peso,fl*(1-fs)*peso,fl*fs*peso],i*4)}
  m.geometry.setAttribute("aCio",new T.BufferAttribute(a,4));m.geometry.setAttribute("aCiw",new T.BufferAttribute(w,4));
  const inietta=mt=>{const o=mt.onBeforeCompile,k=mt.customProgramCacheKey.bind(mt);mt.onBeforeCompile=(s,r)=>{o.call(mt,s,r);s.uniforms.uCio=U;s.vertexShader="attribute vec4 aCio,aCiw;uniform vec3 uCio["+N+"];\n"+s.vertexShader.replace("#include <skinning_vertex>","#include <skinning_vertex>\ntransformed+=uCio[int(aCio.x+.5)]*aCiw.x+uCio[int(aCio.y+.5)]*aCiw.y+uCio[int(aCio.z+.5)]*aCiw.z+uCio[int(aCio.w+.5)]*aCiw.w;")};mt.customProgramCacheKey=()=>k()+"cio"};
  inietta(m.material);if(m.castShadow&&!m.userData.fili){const d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});inietta(d);m.customDepthMaterial=d}});
 const X=new Float32Array(N*3),V=new Float32Array(N*3),G=new Float32Array(N*3),L=new Float32Array(N),A=new T.Matrix4(),iq=new T.Quaternion(),v=new T.Vector3(),u=new T.Vector3(),a1=new T.Vector3(),b1=new T.Vector3();let nuovo=true,t=0;
 for(let k=NS;k<N;k++)L[k]=Math.hypot(C[k*3]-C[(k-NS)*3],C[k*3+1]-C[(k-NS)*3+1],C[k*3+2]-C[(k-NS)*3+2]);
 const corpi=[[R.lati[0].br.a,R.lati[1].br.a,.062],[R.spina[0],R.busto,.105],[R.lati[0].br.a,R.lati[0].br.b,.05],[R.lati[1].br.a,R.lati[1].br.b,.05]].filter(c=>c[0]>=0&&c[1]>=0).map(([a,b,r])=>({a,b,r,d:[...Array(N)].map((_,k)=>{v.set(C[k*3],C[k*3+1],C[k*3+2]);return Math.min(r,dist(v,R.rest[a],R.rest[b],u)*.97)})}));
 function dist(p,a,b,o){o.copy(b).sub(a);const q=cl(p.clone().sub(a).dot(o)/(o.lengthSq()||1),0,1);o.multiplyScalar(q).add(a);return p.distanceTo(o)}
 R.chioma=dt=>{
  t+=dt;const inv=R.skeleton.boneInverses;
  for(let k=0;k<N;k++){const i=vic[k];let x=0,y=0,z=0;for(let q=0;q<4;q++){const w=sw.getComponent(i,q);if(!w)continue;const j=si.getComponent(i,q),e=A.multiplyMatrices(R.bones[j].matrixWorld,inv[j]).elements,a=C[k*3],b=C[k*3+1],c=C[k*3+2];x+=w*(e[0]*a+e[4]*b+e[8]*c+e[12]);y+=w*(e[1]*a+e[5]*b+e[9]*c+e[13]);z+=w*(e[2]*a+e[6]*b+e[10]*c+e[14])}G[k*3]=x;G[k*3+1]=y;G[k*3+2]=z}
  if(nuovo||Math.abs(G[0]-X[0])+Math.abs(G[2]-X[2])>.8){X.set(G);V.set(G);nuovo=false}
  const n=Math.min(3,Math.max(1,Math.round(dt/.017))),h=dt/n,ve=R.vento||0,capi=corpi.map(c=>[R.bones[c.a].getWorldPosition(new T.Vector3()),R.bones[c.b].getWorldPosition(new T.Vector3()),c.d]);
  for(let s=0;s<n;s++){const sm=Math.exp(-h*3.2);
   for(let k=0;k<N;k++){const l=Math.floor(k/NS),r=1-Math.pow(1-[.34,.15,.085,.055][l],h/.0167),f=ve*h*h*(2.6+3.4*S(t*1.9+k*.8)*S(t*.61+l));for(let c=0;c<3;c++){const i=k*3+c,x=X[i],q=(x-V[i])*sm;V[i]=x;const y=x+q+(c===1?-.6*h*h+f*.12:f*(c?-.4:1))*(l+1)*.4;X[i]=y+(G[i]-y)*r}}
   for(let it=0;it<2;it++){
    for(let k=NS;k<N;k++){const i=k*3,j=(k-NS)*3,x=X[i]-X[j],y=X[i+1]-X[j+1],z=X[i+2]-X[j+2],d=Math.hypot(x,y,z)||1e-5,e=(d-L[k])/d*(d>L[k]?.9:.25);X[i]-=x*e;X[i+1]-=y*e;X[i+2]-=z*e}
    capi.forEach(([a,b,d])=>{for(let k=0;k<N;k++){v.set(X[k*3],X[k*3+1],X[k*3+2]);const q=dist(v,a,b,u);if(q<d[k]){v.sub(u).multiplyScalar(d[k]/(q||1e-5)).add(u);X[k*3]=v.x;X[k*3+1]=v.y;X[k*3+2]=v.z}}})}}
  R.g.getWorldQuaternion(iq).invert();for(let k=0;k<N;k++)U.value[k].set(X[k*3]-G[k*3],X[k*3+1]-G[k*3+1],X[k*3+2]-G[k*3+2]).applyQuaternion(iq)}}

// ---------- Pose ----------
// Mani: posizione del polso [fuori, alto, avanti], gomito verso [fuori, alto, avanti], rotazione della mano, dita chiuse.
// Piedi: [fuori, alto, avanti, punta in giù, punta in fuori]. Tutto in metri, su un corpo alto circa 1,70.
const zero=R=>{const p={b:[0,0,0],br:[0,0,0],s:[0,0,0],t:[0,0,0]};
 [0,1].forEach(k=>{p["m"+k]=[.228,.872,.035];p["g"+k]=[.25,0,-1];p["q"+k]=[0,-1,.1,-1,0,.18,.75];p["d"+k]=[.3];p["f"+k]=[-.022,0,0,0,.1];p["n"+k]=[0,0,1];p["e"+k]=[0,0,0]});return p};
const S=Math.sin,C=Math.cos;
// q: dita verso [fuori, alto, avanti], palmo verso [fuori, alto, avanti], quanto la mano segue l'avambraccio
const FIANCO=(p,k)=>{p["m"+k]=[.196,1.012,-.045];p["g"+k]=[1,.1,-.55];p["q"+k]=[-.32,-.55,.78,-.95,-.05,-.3,0];p["d"+k]=[.32]};
const POSE={
eleganza:{n:"Elegante",f(p,t){
 const a=S(t*.45);p.b=[-.03+a*.008,-.006,0];p.br=[0,.1,.07];p.s=[.02,-.12,-.1];p.t=[.02,.1,.05];FIANCO(p,0);
 p.m1[2]+=.03+a*.008;p.q1=[.1,-1,.2,-1,0,.1,.55];p.f0=[-.05,0,.11,.06,.3];p.f1=[-.04,0,-.03,0,.1];p.n0=[-.1]}},
timida:{n:"Timida",f(p,t){
 const a=S(t*.7);p.b=[a*.01,-.012,0];p.br=[.02,a*.05,0];p.s=[.05,0,0];p.t=[.24,.12+a*.08,.12];
 p.m0=[.068,.905,.165];p.m1=[.055,.925,.195];[0,1].forEach(k=>{p["g"+k]=[1,-.1,-.45];p["d"+k]=[.42];p["n"+k]=[-.28]});p.q0=[-.72,-.68,.12,-.15,.1,-1,0];p.q1=[-.72,-.68,.12,-.15,.1,-1,0];
 p.f0=[-.055,0,.02,0,-.18];p.f1=[-.055,0,-.01,0,-.18]}},
diva:{n:"Diva",f(p,t){
 const a=S(t*.5);p.b=[.04,-.01,0];p.br=[0,-.18,-.09];p.s=[-.05,.12,.14];p.t=[-.06,.18+a*.05,-.1];
 p.m0=[.125,1.635,-.075];p.g0=[1,.35,.05];p.q0=[-.9,.42,-.1,-.15,-.2,1,0];p.d0=[.4];FIANCO(p,1);
 p.f1=[-.05,0,.12,.2,.24];p.f0=[-.045,0,0,0,.12];p.n1=[-.22]}},
pinup:{n:"Pin-up",f(p,t){
 const a=S(t*.8);p.b=[-.035,-.015,0];p.br=[.08,.28,.08];p.s=[-.11,-.18,-.09];p.t=[.05,-.12,.13+a*.04];
 p.m0=[.105,1.37,.165];p.g0=[.75,-1,.15];p.q0=[-.42,.88,-.05,-.55,-.1,-.8,0];p.d0=[.5];FIANCO(p,1);
 p.f0=[-.06,.02,.06,.6,.0];p.f1=[-.045,0,-.02,0,.1];p.n0=[-.42]}},
inchino:{n:"Inchino",f(p,t){
 const c=(t%6)/6,g=lis(.12,.36,c)*(1-lis(.6,.86,c));
 p.b=[0,-.015-.15*g,-.03*g];p.br=[.12*g,0,0];p.s=[.1*g,0,0];p.t=[.4*g,0,0];
 [0,1].forEach(k=>{p["m"+k]=[.27+.08*g,.88+.05*g,.05];p["g"+k]=[.6,.2,-1];p["q"+k]=[.25,-1,.25,-.9,-.2,.2,.2];p["d"+k]=[.75]});
 p.f0=[-.045,0,.06,0,.2];p.f1=[-.075-.05*g,.0,-.05-.22*g,.1+.75*g,.2];p.n0=[.1*g];p.n1=[.2*g]}},
danza:{n:"Danza",vivo:1,f(p,t){
 const w=t*2.2,a=S(w),b=C(w);p.b=[a*.055,-.03+.012*C(w*2),b*.03];p.br=[.04*b,.16*S(w*.5),-a*.12];p.s=[-.05*b,-.2*S(w*.5),a*.16];p.t=[.03,.15*S(w*.5),-a*.12];
 const u=.5+.5*S(t*.55),v=.5+.5*S(t*.55+2);
 [u,v].forEach((q,k)=>{p["m"+k]=[.37+.05*C(w*.5+k*2)-.13*q,1.12+.6*q,.17-.09*q];p["g"+k]=[1,-.4+.5*q,-.35];p["q"+k]=[.75-.95*q,-.1+.95*q,.35,-.35,-.75+.75*q,-.1+.75*q,.35];p["d"+k]=[.2]});
 p.f0=[-.02,.0,.03,.3*Math.max(0,-a),.18];p.f1=[-.02,.0,-.02,.3*Math.max(0,a),.18];p.n0=[.03];p.n1=[.03]}},
seduta:{n:"Seduta",pouf:1,f(p,t){
 const a=S(t*.5);p.sedere=.47;p.b=[0,0,-.3];p.br=[-.04,.12,0];p.s=[.03,-.07+a*.02,0];p.t=[.04,-.1+a*.08,.05];
 p.m0=[.075,1.0,.27];p.m1=[.06,1.02,.235];[0,1].forEach(k=>{p["g"+k]=[1,-.25,-.3];p["q"+k]=[-.62,-.12,.78,.1,-1,-.12,0];p["d"+k]=[.22];p["n"+k]=[-.12]});
 p.f0=[-.09,0,.14,.1,-.02];p.f1=[-.1,0,.06,.25,-.02]}},
devota:{n:"In ginocchio",cuscino:1,f(p,t){
 const a=S(t*.45);p.sedere=.0;p.gin=1;p.b=[0,.02,0];p.br=[.03,0,0];p.s=[.02,0,0];p.t=[.22+a*.04,.05*a,.04];
 p.m0=[.065,.92,.17];p.m1=[.052,.94,.2];[0,1].forEach(k=>{p["g"+k]=[1,-.2,-.4];p["q"+k]=[-.74,-.66,.12,-.15,.1,-1,0];p["d"+k]=[.4]});
 p.f0=[-.02,0,0,0,0];p.f1=[-.02,0,0,0,0]}}};

// Camminata da passerella: i piedi appoggiano davvero, quindi non scivolano
const PASSO={d:1.08,a:.25,st:.6};
const VEL=2*PASSO.a/(PASSO.d*PASSO.st);
function cammina(p,fase,q){
 const L=k=>{const c=((fase+k*.5)%1+1)%1,A=PASSO.a*q;
  if(c<PASSO.st){const u=c/PASSO.st;return[-.052*q,0,A-2*A*u,.55*q*lis(.66,1,u),.1,0]}
  const u=(c-PASSO.st)/(1-PASSO.st);return[-.045*q+.03*q*S(u*Math.PI),.055*q*S(u*Math.PI),-A+2*A*lis(0,1,u),.55*q*(1-lis(0,.7,u))-.1*q*lis(.6,1,u),.08,0]};
 [0,1].forEach(k=>{p["f"+k]=L(k).slice(0,5);p["n"+k]=[-.08]});
 const w=fase*2*Math.PI;
 p.b=[.034*q*S(w+.35),-.018*q+.011*q*C(w*2),0];p.br=[.02,-.17*q*C(w),.085*q*S(w+.2)];p.s=[-.03,.24*q*C(w),-.1*q*S(w+.2)];p.t=[.0,-.07*q*C(w),.02*q*S(w)];
 p.m0[2]+=-.15*q*C(w)-.02;p.m1[2]+=.15*q*C(w)-.02;p.m0[1]+=.02*q;p.m1[1]+=.02*q;p.d0=[.35];p.d1=[.35]}

function mischia(a,b,k){for(const c in b)if(Array.isArray(b[c]))for(let i=0;i<b[c].length;i++)a[c][i]+=(b[c][i]-a[c][i])*k;["sedere","gin"].forEach(c=>{a[c]=(a[c]||0)+((b[c]||0)-(a[c]||0))*k})}

// Posa a mano: ogni parte ha peso e inerzia, arriva, supera appena il punto e si ferma
function molleggia(A,b,dt){
 const a=A.cur,V=A.vel=A.vel||{},n=Math.max(1,Math.ceil(dt/.012)),h=dt/n,K=A.preso?420:190,D=A.preso?34:17;
 for(let s=0;s<n;s++)for(const c in b)if(Array.isArray(b[c])){const v=V[c]=V[c]||b[c].map(()=>0),x=a[c]=a[c]||b[c].slice();for(let i=0;i<b[c].length;i++){if(x[i]===undefined)x[i]=b[c][i];if(v[i]===undefined)v[i]=0;v[i]+=((b[c][i]-x[i])*K-v[i]*D)*h;x[i]+=v[i]*h}}
 ["sedere","gin"].forEach(c=>{a[c]=(a[c]||0)+((b[c]||0)-(a[c]||0))*(1-Math.exp(-dt*6))})}

// Applica una posa allo scheletro
function posa(R,p){
 const {T,rest,pa,W,lati,K,bones}=R,v=new T.Vector3();
 const loc=R.loc=bones.map(()=>null),rot=(i,x,y,z)=>{loc[i]=new T.Quaternion().setFromEuler(new T.Euler(x,y,z,"YXZ"))};
 const pel=R.pel,fk=i=>{const f=pa[i];if(f<0){W[i].p.copy(rest[i]);if(i===pel)W[i].p.add(R.dp);loc[i]?W[i].q.copy(loc[i]):W[i].q.identity();return}
  W[i].p.copy(rest[i]).sub(rest[f]).applyQuaternion(W[f].q).add(W[f].p);if(i===pel)W[i].p.add(R.dp);W[i].q.copy(W[f].q);if(loc[i])W[i].q.multiply(loc[i])};
 R.dp=new T.Vector3(p.b[0]*K,p.b[1]*K,p.b[2]*K);
 const an=lati[0].ga,altA=rest[an.d].y-(R.suolo),hip=rest[an.a].y-R.suolo;
 // Seduta e in ginocchio: abbassano il bacino all'altezza giusta
 const sed=cl((p.sedere||0)/.47,0,1),gin=cl(p.gin||0,0,1);
 R.dp.y+=sed*(.47+.085-hip)+gin*(an.l1*.985+.045-hip);
 rot(pel,...p.br);const ns=R.spina.length;R.spina.forEach(i=>rot(i,p.s[0]/ns,p.s[1]/ns,p.s[2]/ns));
 const nc=R.collo.length||1;R.collo.forEach(i=>rot(i,p.t[0]*.4/nc,p.t[1]*.4/nc,p.t[2]*.4/nc));rot(R.testa,p.t[0]*.6,p.t[1]*.6,p.t[2]*.6);
 lati.forEach((l,k)=>{const su=cl((p["m"+k][1]-1.35)/.4,0,1);if(l.clav>=0)rot(l.clav,0,0,l.s*.5*su)});
 const giri=()=>{for(let i=0;i<rest.length;i++)fk(i)};giri();

 const piede=lati.map((l,k)=>{
  const f=p["f"+k],A=rest[l.ga.d],B=l.palla>=0?rest[l.palla]:A,qf=new T.Quaternion().setFromEuler(new T.Euler(f[3],l.s*f[4],0,"YXZ"));
  const d=A.clone().sub(B),t=B.clone().add(d.applyQuaternion(qf));
  t.x+=l.s*f[0]*K;t.y+=f[1]*K;t.z+=f[2]*K;
  if(sed>.001)t.z+=sed*.06;
  if(gin>.001){const q2=new T.Quaternion().setFromEuler(new T.Euler(1.35,0,0)),g=new T.Vector3(rest[l.ga.a].x*1.05,R.suolo+.075,W[l.ga.a].p.z-l.ga.l2*.93);t.lerp(g,gin);qf.slerp(q2,gin)}
  // Spostamento a mano: il piede si stacca da terra e segue la gamba
  const e=p["e"+k]||[0,0,0],alza=lis(.02,.3,e[1]);t.x+=e[0]*K;t.y+=e[1]*K;t.z+=e[2]*K;t.y=Math.max(t.y,R.suolo+.05*K);
  return{t,qf,f,alza}});
 // Se una gamba non arriva a terra, il bacino scende
 let giu=0;lati.forEach((l,k)=>{if(piede[k].alza>.02)return;const h=W[l.ga.a].p,t=piede[k].t,o=Math.hypot(h.x-t.x,h.z-t.z),m=(l.ga.l1+l.ga.l2)*.9985,y=Math.sqrt(Math.max(.01,m*m-o*o));giu=Math.max(giu,h.y-t.y-y)});
 if(giu>0){R.dp.y-=giu;giri()}

 const due=(c,meta,polo,imposta)=>{
  const A=W[c.a].p,d=meta.clone().sub(A);let l=d.length();const m=(c.l1+c.l2)*.999,mi=Math.abs(c.l1-c.l2)*1.02+.02;l=cl(l,mi,m);d.normalize();
  const asse=new T.Vector3().crossVectors(d,polo);if(asse.lengthSq()<1e-6)asse.set(1,0,0);asse.normalize();
  const ang=Math.acos(cl((c.l1*c.l1+l*l-c.l2*c.l2)/(2*c.l1*l),-1,1)),perp=new T.Vector3().crossVectors(asse,d).normalize();
  // Il gomito o il ginocchio va dalla parte del polo
  if(perp.dot(polo)<0)perp.negate();
  const d1=d.clone().multiplyScalar(Math.cos(ang)).addScaledVector(perp,Math.sin(ang)),e=A.clone().addScaledVector(d1,c.l1),F=A.clone().addScaledVector(d,l),d2=F.clone().sub(e).normalize();
  W[c.a].q.copy(R.base(d1,asse)).multiply(c.q1);W[c.b].p.copy(e);W[c.b].q.copy(R.base(d2,asse)).multiply(c.q2);W[c.d].p.copy(F);
  loc[c.a]=W[pa[c.a]].q.clone().invert().multiply(W[c.a].q);loc[c.b]=W[c.a].q.clone().invert().multiply(W[c.b].q)};
 lati.forEach((l,k)=>{
  // Gambe
  const {t,qf,alza}=piede[k],nn=p["n"+k],n=nn[0],yaw=W[pel].q;
  due(l.ga,t,new T.Vector3(l.s*(n+.06),nn[1]||0,nn[2]===undefined?1:nn[2]).applyQuaternion(yaw).normalize());
  // Sollevato, il piede si allinea alla gamba con la punta morbida
  if(alza>.001)qf.slerp(W[l.ga.b].q.clone().multiply(new T.Quaternion().setFromEuler(new T.Euler(.42,0,0))),alza);
  loc[l.ga.d]=W[l.ga.b].q.clone().invert().multiply(qf);W[l.ga.d].q.copy(qf);
  if(l.palla>=0)loc[l.palla]=new T.Quaternion().setFromEuler(new T.Euler(-Math.max(0,p["f"+k][3])*(1-gin)*.95,0,0));
  // Braccia, agganciate al busto
  const m=p["m"+k].slice();if(R.esterno)m[0]+=.026*lis(.12,.18,m[0])*Math.exp(-(((m[1]-1.01)/.05)**2));const b3=R.busto,meta=v.set(l.s*m[0]*K,m[1]*K+R.suolo,m[2]*K).clone().sub(rest[b3]).applyQuaternion(W[b3].q).add(W[b3].p),g=p["g"+k];
  due(l.br,meta,new T.Vector3(l.s*g[0],g[1],g[2]).normalize().applyQuaternion(W[b3].q));
  // Spalla: la parte alta segue il braccio senza torcersi
  const Qb=W[b3].q,c=l.br;if(R.TOR&&l.clav>=0){const i=R.TOR["s"+(k?"r":"l")],qc=W[l.clav].q,a0=rest[c.b].clone().sub(rest[c.a]).normalize(),d1=W[c.b].p.clone().sub(W[c.a].p).normalize().applyQuaternion(qc.clone().invert());loc[i]=new T.Quaternion().setFromUnitVectors(a0,d1)}
  if(l.mano){
   const h=p["q"+k],d2=W[c.d].p.clone().sub(W[c.b].p).normalize(),f=new T.Vector3(l.s*h[0],h[1],h[2]);if(f.lengthSq()>1e-6)f.normalize();f.applyQuaternion(Qb).multiplyScalar(1-h[6]).addScaledVector(d2,h[6]).normalize();
   const pa3=new T.Vector3(l.s*h[3],h[4],h[5]).normalize().applyQuaternion(Qb),qm=telaio(T,f,pa3).multiply(l.mano.q),re=W[c.b].q.clone().invert().multiply(qm);
   // Il polso non si piega oltre il naturale
   const ax=rest[c.d].clone().sub(rest[c.b]).normalize(),pr=ax.dot(new T.Vector3(re.x,re.y,re.z)),tw=new T.Quaternion(ax.x*pr,ax.y*pr,ax.z*pr,re.w).normalize(),sw=re.clone().multiply(tw.clone().invert());if(sw.w<0)sw.set(-sw.x,-sw.y,-sw.z,-sw.w);const an2=2*Math.acos(cl(sw.w,-1,1)),lim=1.15;if(an2>lim)sw.slerp(new T.Quaternion(),1-lim/an2);re.copy(sw).multiply(tw);
   loc[c.d]=re;if(R.TOR)loc[R.TOR["a"+(k?"r":"l")]]=tw;
   const cu=p["d"+k][0];l.mano.d.forEach(q=>{const z=new T.Quaternion().setFromAxisAngle(q.asse,cu*[0,.62,1,.7][q.c]*(1+.16*q.j));if(q.apre)z.multiply(new T.Quaternion().setFromAxisAngle(q.apre[0],q.apre[1]));loc[q.i]=z});
   l.polli.forEach((i,j)=>{loc[i]=new T.Quaternion().setFromAxisAngle(l.mano.d[0].asse,cu*(j?.45:.12))})}
  });
 const mo=R.molla;if(R.GN!==undefined)loc[R.GN]=new T.Quaternion().setFromEuler(new T.Euler(mo.x,0,mo.z));
 R.applica(loc)}

// Regista: decide la posa a ogni fotogramma
function attore(){
 const A={nome:"eleganza",t:0,cur:null,fase:0,z:0,x:0,ang:0,stato:"fermo",ts:0,marcia:0,occhi:[0,0],mira:[0,0]};
 return A}
function passo(R,A,dt,opz){
 A.t+=dt;A.ts+=dt;const b=zero(R);let veloce=5;
 if(A.nome==="passerella"){
  // Avanti, posa, giro, ritorno, giro e si ricomincia
  const fr=1.5,dietro=-3.4;let q=1,dir=0;
  if(!A.via){A.via=1;A.stato="avanti";A.z=dietro;A.ang=0;A.ts=0}
  if(A.stato==="avanti"){dir=1;q=Math.min(1,A.ts*2,Math.max(.25,(fr-A.z)*2.4));if(A.z>=fr){A.stato="posa";A.ts=0;A.scelta=["eleganza","diva","pinup"][Math.floor(Math.random()*3)]}}
  else if(A.stato==="posa"){q=0;if(A.ts>2.6){A.stato="giro1";A.ts=0}}
  else if(A.stato==="giro1"){q=.35;A.ang=Math.PI*lis(0,1.15,A.ts);if(A.ts>1.15){A.stato="indietro";A.ts=0;A.ang=Math.PI}}
  else if(A.stato==="indietro"){dir=-1;q=Math.min(1,.35+A.ts*2);if(A.z<=dietro){A.stato="giro2";A.ts=0;if(opz.cambio)opz.cambio()}}
  else if(A.stato==="giro2"){q=.35;A.ang=Math.PI+Math.PI*lis(0,1.15,A.ts);if(A.ts>1.15){A.stato="avanti";A.ts=0;A.ang=0}}
  A.marcia+=(q-A.marcia)*Math.min(1,dt*9);
  A.fase+=dt/PASSO.d*(q>0?1:0);A.z+=dir*VEL*A.marcia*dt;
  if(A.stato==="posa"&&A.ts>.15)POSE[A.scelta].f(b,A.t);else cammina(b,A.fase,Math.max(.02,A.marcia));
  veloce=A.stato==="posa"?6:22}
 else if(A.nome==="mia"&&A.mia){A.via=0;A.z+=(0-A.z)*Math.min(1,dt*3);A.ang+=(Math.round(A.ang/(2*Math.PI))*2*Math.PI-A.ang)*Math.min(1,dt*4);for(const c in A.mia)if(Array.isArray(A.mia[c]))b[c]=A.mia[c].slice();b.sedere=A.mia.sedere||0;b.gin=A.mia.gin||0}
 else{A.via=0;A.z+=(0-A.z)*Math.min(1,dt*3);A.ang+=(Math.round(A.ang/(2*Math.PI))*2*Math.PI-A.ang)*Math.min(1,dt*4);(POSE[A.nome]||POSE.eleganza).f(b,A.t);veloce=POSE[A.nome]&&POSE[A.nome].vivo?9:4.5}
 [0,1].forEach(k=>{const n=b["n"+k];if(n.length<3)b["n"+k]=[n[0],0,1]});
 // Respiro
 const re=S(A.t*1.55);b.s[0]-=.012*re;b.m0[1]+=.0025*re;b.m1[1]+=.0025*re;
 // Testa e occhi seguono chi guarda
 if(opz.guarda&&A.nome!=="mia"){const g=opz.guarda;b.t[1]+=g[0]*.55;b.t[0]+=-g[1]*.35}
 if(!A.cur)A.cur=b;else if(A.nome==="mia"&&A.mia)molleggia(A,b,dt);else{A.vel=null;mischia(A.cur,b,1-Math.exp(-dt*veloce))}
 // Gonna: molla smorzata spinta dal movimento del bacino
 const mo=R.molla,px=A.cur.b[0]*C(A.ang)+0,pz=A.z*C(A.ang),vx=(px-mo.px)/Math.max(dt,.004),vz=(pz-mo.pz)/Math.max(dt,.004);
 const ax=cl((vx-mo.pvx)/Math.max(dt,.008),-6,6),az=cl((vz-mo.pvz)/Math.max(dt,.008),-6,6);mo.px=px;mo.pz=pz;mo.pvx=vx;mo.pvz=vz;
 mo.vz+=(-60*(mo.z+A.cur.br[2]*.6)-7*mo.vz+ax*1.2)*dt;mo.vx+=(-60*(mo.x+A.cur.br[0]*.6-cl(vz,-1,1)*.03)-7*mo.vx+az*.8)*dt;mo.z=cl(mo.z+mo.vz*dt,-.25,.25);mo.x=cl(mo.x+mo.vx*dt,-.25,.25);
 posa(R,A.cur);
 R.pal-=dt;if(R.pal<-.16)R.pal=1.6+Math.random()*3.6;
 const bl=R.pal<0&&!opz.aperti?S(-R.pal/.16*Math.PI):0,g=opz.guarda||[0,0];R.sg[0]+=(cl(g[0],-1,1)-R.sg[0])*Math.min(1,dt*9);R.sg[1]+=(cl(g[1],-1,1)-R.sg[1])*Math.min(1,dt*9);
 R.batti(bl,R.sg)}
// La stoffa si calcola dopo aver messo in scena il corpo
function panni(R,dt,posto){if(!R.panni.length&&!R.chioma)return;R.g.updateMatrixWorld(true);R.panni.forEach(p=>p.passo(dt,posto));if(R.chioma)R.chioma(dt)}

// ---------- Personaggi importati ----------
// Riconosce gli scheletri di Humanoit, Unreal, Mixamo e VRoid e li muove con le stesse pose.
const OSSA=[["pelvis",/^(pelvis|hips|j_?bip_?c_?hips)$/],["spine",/^(spine_?0?\d?|chest|upperchest|j_?bip_?c_?(spine|chest|upperchest))$/],["neck",/^(neck(_?0?\d)?|j_?bip_?c_?neck)$/],["head",/^(head|j_?bip_?c_?head)$/]];
const PARTI=[["clavicle",/^(clavicle|shoulder)$/],["upperarm",/^(upperarm|arm)$/],["lowerarm",/^(lowerarm|forearm)$/],["hand",/^hand$/],["thigh",/^(thigh|upleg|upperleg)$/],["calf",/^(calf|leg|lowerleg|shin)$/],["foot",/^foot$/],["ball",/^(ball|toebase|toes?)$/],["index",/^(index|handindex)$/],["middle",/^(middle|handmiddle)$/],["ring",/^(ring|handring)$/],["pinky",/^(pinky|handpinky|little)$/],["thumb",/^(thumb|handthumb)$/]];
// Rigify, lo scheletro standard di Blender: DEF-spine, DEF-upper_arm.L, DEF-f_index.01.L…
const RIGIFY={shoulder:"clavicle",upper_arm:"upperarm",forearm:"lowerarm",hand:"hand",thigh:"thigh",shin:"calf",foot:"foot",toe:"ball",f_index:"index",f_middle:"middle",f_ring:"ring",f_pinky:"pinky",thumb:"thumb"};
function rigify(n){
 let x=n.toLowerCase();if(/^(org|mch|wgt)[-_]/.test(x))return null;x=x.replace(/^def[-_]/,"");
 let m=/^spine[._]?(\d{3})?$/.exec(x);if(m){const k=+(m[1]||0);return k===0?"pelvis":k<4?"spine":k<6?"neck":k===6?"head":null}
 m=/^([a-z_]+?)(?:[._]?(\d\d))?[._]?([lr])(?:[._]?(\d{3}))?$/.exec(x);if(!m||m[4]||!RIGIFY[m[1]])return null;
 return RIGIFY[m[1]]+(m[2]?"_"+m[2]:"")+"_"+m[3]}
function riconosci(n){
 let x=n.toLowerCase().replace(/^.*[:|]/,"").replace(/^mixamorig\d*/,"").replace(/_end$|\.end$/,"#");
 for(const [k,re] of OSSA)if(re.test(x))return k;
 x=x.replace(/^j_?bip_?/,"");let l="",t=x;
 let m=/^(l|r|left|right)[_.\- ]?(.+)$/.exec(t);if(m&&!/^(ing|ight)/.test(m[2])&&(m[1].length>1||/^[lr][_.\- ]/.test(t))){l=m[1][0];t=m[2]}else if((m=/^(.+?)[_.\- ]?(left|right)$/.exec(t))||(m=/^(.+?)[_.\- ](l|r)$/.exec(t))){l=m[2][0];t=m[1]}
 if(!l)return null;let q="";if(m=/^([a-z]+?)[_\- ]?0?([123])$/.exec(t)){t=m[1];q=m[2]}t=t.replace(/[_\- ]/g,"");
 for(const [k,re] of PARTI)if(re.test(t)){const dito=/index|middle|ring|pinky|thumb/.test(k);return dito?(q?k+"_0"+q+"_"+l:null):q?null:k+"_"+l}
 return null}
function adotta(T,gltf){
 const ogg=gltf.scene,g=new T.Group(),est=gltf.parser&&gltf.parser.json&&gltf.parser.json.extensions||{};fisici(T,ogg);if(est.VRM)ogg.rotation.y=Math.PI;
 g.add(ogg);g.updateMatrixWorld(true);const trov=new Map(),conta={};let vert=0;
 const vero=b=>b.userData&&b.userData.name||b.name||"",occhi=[];let rf=false;ogg.traverse(b=>{if(b.isBone&&/^def[-_](spine|upper_arm)/i.test(vero(b)))rf=true});
 ogg.traverse(b=>{if(b.isMesh){vert+=b.geometry.attributes.position.count;b.frustumCulled=false;b.castShadow=b.receiveShadow=true}
  if(b.isBone||b.type==="Object3D"&&b.children.length){const nm=vero(b),oc=/^(?:def[-_])?(?:eye[._]?([lr])|(left|right)[._]?eye|j_adj_([lr])_faceeye|eye[._]?(left|right))$/i.exec(nm.replace(/^mixamorig\d*:?/i,""));if(oc)occhi.push(b);
   const k=(rf?rigify:riconosci)(nm);if(!k||k!=="spine"&&k!=="neck"&&trov.has(k))return;
   if(k==="spine"||k==="neck"){conta[k]=(conta[k]||0)+1;trov.set(k+"_0"+conta[k],b)}else trov.set(k,b)}});
 const serve=["pelvis","spine_01","head","upperarm_l","lowerarm_l","hand_l","upperarm_r","lowerarm_r","hand_r","thigh_l","calf_l","foot_l","thigh_r","calf_r","foot_r"].filter(k=>!trov.has(k));
 if(serve.length)throw new Error("mancano le ossa: "+serve.slice(0,4).join(", "));
 // Altezza plausibile e piedi a terra
 const bx=new T.Box3().setFromObject(ogg,true),al=bx.max.y-bx.min.y;if(al<1.2||al>2.3)ogg.scale.multiplyScalar(1.7/al);g.updateMatrixWorld(true);bx.setFromObject(ogg,true);ogg.position.y-=bx.min.y;g.updateMatrixWorld(true);bx.setFromObject(ogg,true);
 const nomi=[...trov.keys()],bones=[...trov.values()],rest=bones.map(b=>b.getWorldPosition(new T.Vector3())),Q0=bones.map(b=>b.getWorldQuaternion(new T.Quaternion()));
 const pa=bones.map(b=>{let p=b.parent;while(p&&!bones.includes(p))p=p.parent;return p?bones.indexOf(p):-1});
 // Prima i genitori: l'ordine di visita lo garantisce già
 const R=catene({T,g,bones,rest,pa,nomi,lato:rest[nomi.indexOf("upperarm_l")].x>0?1:-1,volti:[],suolo:0,panni:[]});
 R.esterno=true;const larg=Math.abs(rest[R.ix("upperarm_l")].x)/R.K,lun=(R.lati[0].br.l1+R.lati[0].br.l2)/R.K;R.riposo=[0,1].map(()=>[larg+.1,1.4-lun*.965,.03]);
 const pq=new T.Quaternion(),gq=new T.Quaternion(),pv=new T.Vector3(),Wq=bones.map(()=>new T.Quaternion());
 R.applica=()=>{g.getWorldQuaternion(gq).invert();
  bones.forEach((b,i)=>{Wq[i].copy(R.W[i].q);if(R.loc[i]&&pa[i]>=0)Wq[i].copy(Wq[pa[i]]).multiply(R.loc[i]);else if(R.loc[i])Wq[i].copy(R.loc[i]);else if(pa[i]>=0)Wq[i].copy(Wq[pa[i]]);
   b.parent.updateWorldMatrix(true,false);b.parent.getWorldQuaternion(pq).premultiply(gq).invert();
   if(i===R.pel){pv.copy(rest[i]).add(R.dp);g.localToWorld(pv);b.parent.worldToLocal(pv);b.position.copy(pv)}
   b.quaternion.copy(pq).multiply(Wq[i]).multiply(Q0[i])})};
 const pal=[];ogg.traverse(m=>{const d=m.morphTargetDictionary;if(!d)return;const k=Object.keys(d).filter(x=>/^(blink_?(left|right)?|eyeblink_?(left|right|l|r)|eyesclosed|.*eye_close|ctrl_expressions_eyeblink[lr])$/i.test(x));const due=k.some(x=>/left|_?l$/i.test(x))?k.filter(x=>/left|right|_?[lr]$/i.test(x)):k.slice(0,1);if(due.length)pal.push([m,due.map(x=>d[x])])});
 // Gli occhi del personaggio seguono lo sguardo, se hanno le loro ossa
 const oc=occhi.map(b=>({b,q:b.quaternion.clone(),w:b.getWorldQuaternion(new T.Quaternion())})),dq=new T.Quaternion(),eu=new T.Euler();oc.forEach(o=>o.wi=o.w.clone().invert());
 R.batti=(b,sg)=>{pal.forEach(([m,i])=>i.forEach(k=>m.morphTargetInfluences[k]=b));if(sg)oc.forEach(o=>{eu.set(-.22*sg[1],.34*sg[0],0);dq.setFromEuler(eu);o.b.quaternion.copy(o.q).multiply(dq.premultiply(o.wi).multiply(o.w))})};
 // Il personaggio esterno conserva i materiali del file.
 return{R,g,vert,alta:bx.max.y,viso:rest[R.testa].y+.07*R.K,busto:rest[R.busto].y+.02,gambe:rest[R.lati[0].ga.b].y,clip:gltf.animations||[]}}

// I materiali semplici dei file FBX diventano fisici, così prendono luci e riflessi della scena
function fisici(T,ogg){ogg.traverse(b=>{if(!b.isMesh)return;if(!b.geometry.attributes.normal)b.geometry.computeVertexNormals();const f=m=>{if(!m||m.isMeshStandardMaterial||m.isShaderMaterial||m.isMeshBasicMaterial)return m;const n=new T.MeshStandardMaterial({map:m.map||null,color:m.color||new T.Color("#fff"),normalMap:m.normalMap||null,bumpMap:m.bumpMap||null,alphaMap:m.alphaMap||null,transparent:m.transparent,opacity:m.opacity,alphaTest:m.alphaTest||(m.transparent?.05:0),side:T.DoubleSide,roughness:.62});n.name=m.name;return n};b.material=Array.isArray(b.material)?b.material.map(f):f(b.material)})}
// Senza scheletro: si mette in scena com'è, all'altezza giusta
function statua(T,gltf){
 const ogg=gltf.scene,g=new T.Group();let vert=0;fisici(T,ogg);g.add(ogg);ogg.traverse(b=>{if(b.isMesh){vert+=b.geometry.attributes.position.count;b.frustumCulled=false;b.castShadow=b.receiveShadow=true}});if(!vert)throw new Error("il file non contiene forme");
 g.updateMatrixWorld(true);const bx=new T.Box3().setFromObject(ogg,true),al=bx.max.y-bx.min.y;if(al<1.2||al>2.3)ogg.scale.multiplyScalar(1.7/al);g.updateMatrixWorld(true);bx.setFromObject(ogg,true);const c=bx.getCenter(new T.Vector3());ogg.position.x-=c.x;ogg.position.z-=c.z;ogg.position.y-=bx.min.y;const h=bx.max.y-bx.min.y;
 return{R:null,g,vert,alta:h,viso:h*.92,busto:h*.72,gambe:h*.28,clip:gltf.animations||[]}}

// ---------- Scenografie ----------
function sfumo(T,col,w=4,h=512){const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d"),g=x.createLinearGradient(0,0,0,h);col.forEach((k,i)=>g.addColorStop(i/(col.length-1),k));x.fillStyle=g;x.fillRect(0,0,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
// Pubblico: sagome sedute in controluce, disegnate una per una
function spettatrice(T,k){
 const c=document.createElement("canvas");c.width=340;c.height=512;const x=c.getContext("2d");let s=k*97+13;const r=()=>(s=(s*16807)%2147483647)/2147483647;r();r();
 const X=170+(r()-.5)*20,hy=120+r()*14,rx=37+r()*4,ry=49+r()*4,lun=k%3,sp=96+r()*18,sy=hy+104;
 const corpo=new Path2D();corpo.moveTo(X-17,hy+36);corpo.bezierCurveTo(X-18,hy+76,X-30,sy-22,X-sp*.72,sy-6);corpo.bezierCurveTo(X-sp,sy+4,X-sp-8,sy+50,X-sp-14,sy+130);corpo.bezierCurveTo(X-sp-20,sy+210,X-sp+6,420,X-sp+10,512);corpo.lineTo(X+sp-10,512);corpo.bezierCurveTo(X+sp-6,420,X+sp+20,sy+210,X+sp+14,sy+130);corpo.bezierCurveTo(X+sp+8,sy+50,X+sp,sy+4,X+sp*.72,sy-6);corpo.bezierCurveTo(X+30,sy-22,X+18,hy+76,X+17,hy+36);corpo.closePath();
 const testa=new Path2D();testa.ellipse(X,hy,rx,ry,0,0,7);const ch=new Path2D();if(lun===0){ch.moveTo(X-rx-9,hy+10);ch.bezierCurveTo(X-rx-20,hy-76,X+rx+20,hy-76,X+rx+9,hy+10);ch.bezierCurveTo(X+rx+24,hy+80,X+rx+20,sy+40,X+rx+6,sy+66);ch.lineTo(X-rx-6,sy+66);ch.bezierCurveTo(X-rx-20,sy+40,X-rx-24,hy+80,X-rx-9,hy+10)}else if(lun===1){ch.ellipse(X,hy-10,rx+8,ry+4,0,0,7);ch.ellipse(X+(r()<.5?-1:1)*8,hy-ry-12,21,18,0,0,7)}else{ch.moveTo(X-rx-12,hy+30);ch.bezierCurveTo(X-rx-24,hy-80,X+rx+24,hy-80,X+rx+12,hy+30);ch.quadraticCurveTo(X+rx+4,hy+52,X+rx-12,hy+48);ch.lineTo(X-rx+12,hy+48);ch.quadraticCurveTo(X-rx-4,hy+52,X-rx-12,hy+30)}
 x.filter="blur(1.6px)";const g=x.createLinearGradient(0,60,0,512);g.addColorStop(0,"#57223f");g.addColorStop(.5,"#36142a");g.addColorStop(1,"#170811");x.fillStyle=g;[corpo,testa,ch].forEach(p=>x.fill(p));
 // Filo di luce rosa sul bordo rivolto alla passerella
 x.globalCompositeOperation="source-atop";x.filter="blur(5px)";x.lineWidth=16;const o=x.createLinearGradient(60,0,330,0);o.addColorStop(0,"#ff6fa8");o.addColorStop(.38,"#ff6fa800");x.strokeStyle=o;x.globalAlpha=.85;[corpo,testa,ch].forEach(p=>x.stroke(p));x.globalAlpha=1;
 x.globalCompositeOperation="destination-in";x.filter="none";const f=x.createLinearGradient(0,360,0,512);f.addColorStop(0,"#000");f.addColorStop(1,"#0000");x.fillStyle=f;x.fillRect(0,0,340,512);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
function alone(T,col){const c=document.createElement("canvas");c.width=c.height=128;const x=c.getContext("2d"),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,col);g.addColorStop(1,"#0000");x.fillStyle=g;x.fillRect(0,0,128,128);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
function legno(T){const c=document.createElement("canvas");c.width=c.height=512;const x=c.getContext("2d");let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let i=0;i<8;i++)for(let j=0;j<3;j++){const l=24+r()*13;x.fillStyle="hsl("+(14+r()*8)+",42%,"+l+"%)";const y=(j*171+(i%2)*85)%512;x.fillRect(i*64,y,63,170);x.fillRect(i*64,y-512,63,170);x.strokeStyle="#0003";for(let k=0;k<5;k++){x.beginPath();const a=i*64+r()*62;x.moveTo(a,y);x.bezierCurveTo(a+6*r(),y+60,a-6*r(),y+110,a,y+170);x.stroke()}}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.repeat.set(7,7);t.anisotropy=8;return t}
function sipario(T,w,h,col,pieghe){const g=new T.PlaneGeometry(w,h,Math.round(pieghe*14),1),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,.13*S(x/w*pieghe*2*Math.PI)+.05*S(x*7.3))}g.computeVertexNormals();
 return new T.Mesh(g,new T.MeshPhysicalMaterial({color:col,roughness:.62,sheen:1,sheenRoughness:.4,sheenColor:new T.Color("#ff9dbd"),side:T.DoubleSide}))}
const SCENE={
atelier:["Atelier",{cielo:["#fff4f5","#f7d3df","#e6a9bf"],amb:["#fff6f4","#d9a0b4",.5],luce:["#fff1e4",2.3],contro:["#ffd3e2",1.7],env:["#ffffff","#f4c6d5"]},(T,s)=>{
 const pav=new T.Mesh(new T.CircleGeometry(9,64),new T.MeshStandardMaterial({color:"#f3cbd8",roughness:.5}));pav.rotation.x=-Math.PI/2;s.add(pav);pav.receiveShadow=true;
 const bi=new T.MeshStandardMaterial({color:"#fbe6ec",roughness:.7});
 const arco=(w,h,z,c)=>{const f=new T.Shape();f.moveTo(-w,0);f.lineTo(-w,h);f.absarc(0,h,w,Math.PI,0,true);f.lineTo(w,0);const b=new T.Path();const k=w*.86;b.moveTo(-k,0);b.lineTo(-k,h);b.absarc(0,h,k,Math.PI,0,true);b.lineTo(k,0);f.holes.push(b);
  const m=new T.Mesh(new T.ExtrudeGeometry(f,{depth:.18,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,curveSegments:48}),new T.MeshStandardMaterial({color:c,roughness:.6}));m.position.z=z;m.castShadow=m.receiveShadow=true;s.add(m)};
 arco(1.05,1.7,-1.25,"#f8d9e2");arco(1.42,1.85,-1.75,"#efb9cb");arco(1.85,2,-2.3,"#e49bb3");
 const mu=new T.Mesh(new T.PlaneGeometry(26,12),new T.MeshStandardMaterial({color:"#f2c3d2",roughness:.9}));mu.position.set(0,5,-3.6);s.add(mu);mu.receiveShadow=true;
 [[.62,.07,0],[.8,.07,-.07]].forEach(([r,h,y])=>{const p=new T.Mesh(new T.CylinderGeometry(r,r+.015,h,72),bi);p.position.y=y-h/2;p.receiveShadow=true;s.add(p)});pav.position.y=-.14;
 return{}}],
boudoir:["Boudoir",{cielo:["#3a0f22","#5b1733","#2a0a18"],amb:["#ffe9e0","#6b2440",.85],luce:["#ffe9d6",3],contro:["#ff6f9f",1.9],env:["#ffcf9f","#5b1733"],nebbia:["#2c0b19",5,13]},(T,s)=>{
 const pav=new T.Mesh(new T.PlaneGeometry(14,14),new T.MeshStandardMaterial({map:legno(T),roughness:.6,metalness:0,envMapIntensity:.55}));pav.rotation.x=-Math.PI/2;pav.receiveShadow=true;s.add(pav);
 const t=new T.Mesh(new T.CircleGeometry(1.25,72),new T.MeshPhysicalMaterial({color:"#d98aa4",roughness:1,sheen:1,sheenColor:new T.Color("#ffd2df")}));t.rotation.x=-Math.PI/2;t.position.y=.004;t.receiveShadow=true;s.add(t);
 const si=sipario(T,11,5,"#7d1238",24);si.position.set(0,2.3,-2.5);si.receiveShadow=true;s.add(si);
 const oro=new T.MeshStandardMaterial({color:"#d5a65c",metalness:1,roughness:.24});
 const an=new T.Mesh(new T.TorusGeometry(.62,.045,20,90),oro);an.scale.y=1.65;an.position.set(-1.55,1.25,-1.75);an.rotation.y=.42;an.castShadow=true;s.add(an);
 const sp=new T.Mesh(new T.CircleGeometry(.6,72),new T.MeshStandardMaterial({color:"#f7dfe6",metalness:1,roughness:.06}));sp.scale.y=1.65;sp.position.copy(an.position);sp.rotation.y=.42;s.add(sp);
 const st=new T.Mesh(new T.CylinderGeometry(.012,.012,1.45,12),oro);st.position.set(1.5,.72,-1.4);s.add(st);
 const pa=new T.Mesh(new T.CylinderGeometry(.13,.24,.27,40,1,true),new T.MeshStandardMaterial({color:"#ffd9c0",emissive:"#ff9a5c",emissiveIntensity:1.5,side:T.DoubleSide}));pa.position.set(1.5,1.5,-1.4);s.add(pa);
 const lu=new T.PointLight("#ff9f63",3.4,4.5);lu.position.set(1.5,1.5,-1.15);s.add(lu);return{}}],
passerella:["Passerella",{cielo:["#0d060c","#2a0c1e","#0a0408"],amb:["#ffe6ef","#4a1a34",.62],luce:["#ffffff",3.1],contro:["#ff4f93",3],env:["#ffffff","#2a0c1e"],nebbia:["#0d060c",5,15]},(T,s)=>{
 const pav=new T.Mesh(new T.PlaneGeometry(24,24),new T.MeshStandardMaterial({color:"#120910",roughness:.6}));pav.rotation.x=-Math.PI/2;pav.position.y=-.24;s.add(pav);
 const pa=new T.Mesh(new T.BoxGeometry(1.8,.24,8.4),new T.MeshPhysicalMaterial({color:"#2a1a24",roughness:.16,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:.3}));pa.position.set(0,-.12,-1.6);pa.receiveShadow=true;s.add(pa);
 [-1,1].forEach(l=>{const st=new T.Mesh(new T.BoxGeometry(.035,.02,8.4),new T.MeshBasicMaterial({color:"#ff8fbb"}));st.position.set(l*.9,.0,-1.6);s.add(st)});
 // Fondale: parete scura con lame di luce e un arco luminoso al centro
 const wa=new T.Mesh(new T.PlaneGeometry(26,9),new T.MeshBasicMaterial({map:sfumo(T,["#12050c","#3a0d26","#1a0711"])}));wa.position.set(0,3.4,-6.4);s.add(wa);
 const af=new T.Shape();af.moveTo(-1.6,-1.7);af.lineTo(-1.6,.9);af.absarc(0,.9,1.6,Math.PI,0,true);af.lineTo(1.6,-1.7);const ag=new T.ShapeGeometry(af,64),ap=ag.attributes.position,au=new Float32Array(ap.count*2);for(let i=0;i<ap.count;i++){au[i*2]=.5;au[i*2+1]=(ap.getY(i)+1.7)/4.2}ag.setAttribute("uv",new T.BufferAttribute(au,2));
 const f=new T.Mesh(ag,new T.MeshBasicMaterial({map:sfumo(T,["#ffc6dc","#e8508f","#7a1645","#3a0a22"])}));f.position.set(0,1.6,-5.75);s.add(f);
 const bor=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(af.getSpacedPoints(90).map(p=>new T.Vector3(p.x,p.y,0))),180,.018,8),new T.MeshBasicMaterial({color:"#ffe3ee"}));bor.position.set(0,1.6,-5.7);s.add(bor);
 for(let i=0;i<7;i++)[-1,1].forEach(l=>{const h=4.6-i*.28,b=new T.Mesh(new T.PlaneGeometry(.05,h),new T.MeshBasicMaterial({color:new T.Color("#ff6fa6").multiplyScalar(.95-i*.11)}));b.position.set(l*(2.35+i*.72),h/2-.2,-6.2);s.add(b)});
 const te=document.createElement("canvas");te.width=1024;te.height=256;const x=te.getContext("2d");x.font="190px Didot,Georgia,serif";x.textAlign="center";x.fillStyle="#fff5f8";x.fillText("Hariel",512,185);const tx=new T.CanvasTexture(te);tx.colorSpace=T.SRGBColorSpace;
 const sc=new T.Mesh(new T.PlaneGeometry(3,.75),new T.MeshBasicMaterial({map:tx,transparent:true}));sc.position.set(0,3.05,-5.66);s.add(sc);
 // Pubblico in ombra e flash
 const sag=[0,1,2,3,4,5].map(k=>spettatrice(T,k));
 for(let r=0;r<2;r++)for(let i=0;i<9;i++)[-1,1].forEach(l=>{const z=1.7-i*.62-r*.3,x=l*(1.5+r*.62+((i*7+r*3)%3)*.05),q=new T.Sprite(new T.SpriteMaterial({map:sag[(i*5+r*2+(l>0?3:0))%6],transparent:true,depthWrite:false,color:new T.Color(r?"#8a8a8a":"#ffffff")}));q.scale.set(l*.74,1.12,1);q.position.set(x,.36+r*.12+((i*3)%4)*.015,z);q.renderOrder=Math.round((z+9)*10);s.add(q)});
 const fl=[...Array(6)].map((_,i)=>{const a=new T.Sprite(new T.SpriteMaterial({map:alone(T,"#ffffff"),blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:0}));a.position.set((i%2?1:-1)*(1.4+Math.random()*.3),.8,1.4-i*.9);a.scale.setScalar(.8);s.add(a);return a});
 return{anima(t,dt){fl.forEach(a=>{a.material.opacity*=Math.exp(-dt*11);if(Math.random()<dt*.35)a.material.opacity=1})}}}],
teatro:["Teatro",{cielo:["#16040b","#380a1b","#120309"],amb:["#ffe6d8","#5a1a30",.6],luce:["#fff0d8",3.6],contro:["#ff5f8f",2],env:["#ffe0b8","#380a1b"],nebbia:["#14040a",5,14],polvere:"#ffdca8"},(T,s)=>{
 const m=legno(T);m.repeat.set(5,5);const pav=new T.Mesh(new T.PlaneGeometry(14,9),new T.MeshStandardMaterial({map:m,roughness:.6,envMapIntensity:.55}));pav.rotation.x=-Math.PI/2;pav.position.z=-1.6;pav.receiveShadow=true;s.add(pav);
 const si=sipario(T,13,6,"#9d0f2c",22);si.position.set(0,2.8,-2.8);si.receiveShadow=true;s.add(si);
 [-1,1].forEach(l=>{const q=sipario(T,2.4,6,"#7a0a22",6);q.position.set(l*2.75,2.8,-1.3);q.rotation.y=-l*.5;s.add(q)});
 const oro=new T.MeshStandardMaterial({color:"#d5a65c",metalness:1,roughness:.3});
 for(let i=0;i<9;i++){const a=new T.Mesh(new T.SphereGeometry(.05,20,14),new T.MeshBasicMaterial({color:"#ffe9bf"})),b=new T.Mesh(new T.CylinderGeometry(.075,.085,.05,24),oro);const x=-1.8+i*.45;a.position.set(x,.03,1.75);b.position.set(x,0,1.75);s.add(a,b)}
 const co=new T.Mesh(new T.ConeGeometry(1.25,5.4,48,1,true),new T.MeshBasicMaterial({map:sfumo(T,["#fff0d066","#fff0d010","#fff0d000"]),transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,opacity:.45}));co.position.y=2.7;s.add(co);return{}}],
notte:["Luna piena",{cielo:["#12071c","#4a1234","#1a0a18"],amb:["#e6dcff","#5a2446",.7],luce:["#ffe9cf",2.3],contro:["#c9a4ff",2.6],env:["#ffe6c4","#3a1130"],nebbia:["#1c0b1c",7,18],petali:1},(T,s)=>{
 const pav=new T.Mesh(new T.CircleGeometry(11,64),new T.MeshPhysicalMaterial({color:"#2c1226",roughness:.14,metalness:.25,clearcoat:1,envMapIntensity:.4}));pav.rotation.x=-Math.PI/2;pav.receiveShadow=true;s.add(pav);
 const lu=new T.Mesh(new T.CircleGeometry(1.75,96),new T.MeshBasicMaterial({map:sfumo(T,["#fff4e0","#f3d6ad","#d9a878"]),fog:false}));lu.position.set(0,2.05,-5);s.add(lu);
 const al=new T.Sprite(new T.SpriteMaterial({map:alone(T,"#ffdcb0aa"),blending:T.AdditiveBlending,depthWrite:false,fog:false}));al.position.set(0,2.05,-6.4);al.renderOrder=-2;al.scale.setScalar(7.5);s.add(al);
 const g=new T.BufferGeometry(),p=[];for(let i=0;i<260;i++){const a=Math.random()*Math.PI*2,h=.4+Math.random()*7;p.push(C(a)*9,h,S(a)*9)}g.setAttribute("position",new T.Float32BufferAttribute(p,3));
 s.add(new T.Points(g,new T.PointsMaterial({color:"#fff1dc",size:.045,fog:false})));return{}}]};

function scenario(T,scena,r,nome,liv){
 const [,o,fa]=SCENE[nome]||SCENE.atelier,s=new T.Group(),ombre=(window.CAMERINO_OMBRE||(()=>1024))();
 const ci=sfumo(T,o.cielo);scena.background=ci;scena.fog=o.nebbia?new T.Fog(...o.nebbia):null;
 // Riflessi: una piccola stanza con pannelli luminosi
 const am=new T.Scene(),pan=(x,y,z,w,h,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(o.env[0]).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,1,0);am.add(m)};
 am.add(new T.Mesh(new T.SphereGeometry(8,24,16),new T.MeshBasicMaterial({color:o.env[1],side:T.BackSide})));pan(3,4,4,3,2,6);pan(-5,2,1,1.2,4,3.5);pan(0,3,-6,5,1,3);pan(0,7,0,3,3,4);
 const pm=new T.PMREMGenerator(r),en=pm.fromScene(am,.03);scena.environment=en.texture;scena.environmentIntensity=.3;let vera=null,vivo=true;am.traverse(x=>{if(x.geometry){x.geometry.dispose();x.material.dispose()}});
 const he=new T.HemisphereLight(o.amb[0],o.amb[1],o.amb[2]*1.25);s.add(he);
 // Riflessi e luce di uno studio vero: arrivano dopo, senza fermare la scena
 if(window.REALI)REALI.ambiente(T,r,scena,nome,liv,()=>vivo).then(e=>{if(!e)return;if(!vivo){e.dispose();return}vera=e;he.intensity=o.amb[2]*.42});
 const k=new T.SpotLight(o.luce[0],o.luce[1]*11.5,0,.46,.7,2);k.position.set(1.7,4.3,3.9);k.target.position.set(0,.85,0);k.castShadow=true;k.shadow.mapSize.set(ombre,ombre);k.shadow.bias=-.0006;k.shadow.normalBias=.018;k.shadow.radius=5;k.shadow.camera.near=1;k.shadow.camera.far=12;s.add(k,k.target);
 const c1=new T.DirectionalLight(o.contro[0],o.contro[1]);c1.position.set(-2.4,2.8,-3);s.add(c1);
 const c2=new T.DirectionalLight(o.luce[0],o.luce[1]*.34);c2.position.set(-3,1.6,2.4);s.add(c2);
 const x=fa(T,s)||{};let parti=null;
 if(o.petali||o.polvere){
  const n=o.petali?70:150,ge=o.petali?new T.PlaneGeometry(.045,.06,2,2):new T.PlaneGeometry(.009,.009);
  if(o.petali){const p=ge.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,-(p.getX(i)**2)*14)}
  const m=new T.InstancedMesh(ge,new T.MeshStandardMaterial({color:o.petali?"#ff9dbd":o.polvere,side:T.DoubleSide,roughness:.6,emissive:o.petali?"#5a1230":o.polvere,emissiveIntensity:o.petali?.4:.9}),n),d=[...Array(n)].map(()=>({x:(Math.random()-.5)*5,y:Math.random()*3.2,z:(Math.random()-.5)*4-.5,v:o.petali?.16+Math.random()*.2:.03+Math.random()*.05,f:Math.random()*9})),O=new T.Object3D();
  m.frustumCulled=false;s.add(m);parti=(t,dt)=>{d.forEach((q,i)=>{q.y-=q.v*dt;if(q.y<0)q.y=3.2;O.position.set(q.x+.18*S(t*.8+q.f),q.y,q.z+.12*C(t*.6+q.f));O.rotation.set(t*.9+q.f,t*.6+q.f*2,q.f);O.updateMatrix();m.setMatrixAt(i,O.matrix)});m.instanceMatrix.needsUpdate=true}}
 // Arredi richiesti da alcune pose
 const ve=new T.MeshPhysicalMaterial({color:"#a31d4d",roughness:.6,sheen:1,sheenColor:new T.Color("#ff9dbd")}),or=new T.MeshStandardMaterial({color:"#d5a65c",metalness:1,roughness:.28});
 const pouf=new T.Group(),se=new T.Mesh(new T.CylinderGeometry(.3,.3,.13,56),ve),co=new T.Mesh(new T.CylinderGeometry(.285,.26,.32,56),ve),bo=new T.Mesh(new T.TorusGeometry(.29,.013,12,72),or);se.position.y=.405;co.position.y=.18;bo.position.y=.335;bo.rotation.x=Math.PI/2;pouf.add(se,co,bo);pouf.position.z=-.34;
 const cus=new T.Group(),cu=new T.Mesh(new T.SphereGeometry(.4,40,24),ve);cu.scale.set(1,.085,.95);cu.position.set(0,.012,-.12);cus.add(cu);
 [pouf,cus].forEach(q=>{q.traverse(z=>{z.castShadow=z.receiveShadow=true});q.visible=false;s.add(q)});
 scena.add(s);
 // Girando attorno, pareti e pavimenti che si mettono in mezzo spariscono
 s.updateMatrixWorld(true);const quinte=[],bs=new T.Box3(),ce=new T.Vector3();s.children.forEach(z=>{if(z.isLight||z===pouf||z===cus||z.isInstancedMesh||z.isPoints||!z.isMesh)return;bs.setFromObject(z);const sz=bs.getSize(new T.Vector3()).length();if(sz>1.1)quinte.push({z,c:bs.getCenter(new T.Vector3()),b:bs.clone()})});
 const dq=new T.Vector3(),pq=new T.Vector3(),rq=new T.Ray();
 return{pouf,cus,luce:k,
  sgombra(cam,mira){dq.copy(mira).sub(cam);const L=dq.length();rq.set(cam,dq.clone().normalize());quinte.forEach(({z,b,c})=>{const h=rq.intersectBox(b,pq),t=h?pq.distanceTo(cam):1e9;
   // Il pavimento copre solo se guardi da sotto, una parete solo se è fra te e lei
   const sotto=cam.y<b.max.y-.02&&b.max.y<.05,dietro=t<L-.35||b.containsPoint(cam);z.visible=!(sotto||dietro)})},anima(t,dt){if(parti)parti(t,dt);if(x.anima)x.anima(t,dt)},
  via(){vivo=false;if(vera)vera.dispose();scena.remove(s);s.traverse(z=>{if(z.geometry)z.geometry.dispose();if(z.material){if(z.material.map)z.material.map.dispose();z.material.dispose()}if(z.shadow&&z.shadow.map)z.shadow.map.dispose()});ci.dispose();en.dispose();pm.dispose()}}}

window.MOVIMENTO={rig,chioma,zero,attore,passo,posa,panni,adotta,statua,scenario,POSE:[["ferma","Manichino"],...Object.entries(POSE).map(([k,x])=>[k,x.n]),["passerella","Passerella"]],SCENE:Object.entries(SCENE).map(([k,x])=>[k,x[0]]),info:POSE};
})();
