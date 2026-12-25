// Il corpo si muove con il puntatore: si prende una parte, la si trascina, il resto la segue.
// Anche gonne e abiti morbidi si possono tirare.
(()=>{
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const CHIAVI=["b","br","s","t","m0","m1","g0","g1","q0","q1","d0","d1","f0","f1","n0","n1","e0","e1"];
const copiaPosa=c=>{const p={sedere:+(c.sedere||0).toFixed(3),gin:+(c.gin||0).toFixed(3)};CHIAVI.forEach(k=>{if(Array.isArray(c[k]))p[k]=c[k].map(x=>+(+x||0).toFixed(4))});p.e0=p.e0||[0,0,0];p.e1=p.e1||[0,0,0];return p};
const buona=p=>!!p&&CHIAVI.every(k=>Array.isArray(p[k])&&p[k].length&&p[k].every(Number.isFinite));
const NOMI={mano:"mano",braccio:"braccio",piede:"piede",coscia:"gamba",testa:"testa",busto:"busto",bacino:"bacino",stoffa:"stoffa"};

function crea({T,camera,A,ossa,gruppo,stato,cambiata}){
 const rag=new T.Raycaster(),inv=new T.Matrix4(),o=new T.Vector3(),d=new T.Vector3(),piano=new T.Plane(),X=new T.Vector3(),storia=[];
 let pr=null;
 // Anello che mostra dove hai preso
 const an=new T.Group();[[.018,.0225,"#ffffff",.95],[.0225,.0245,"#b8286a",.9]].forEach(([a,b,c,op])=>{const m=new T.Mesh(new T.RingGeometry(a,b,40),new T.MeshBasicMaterial({color:c,transparent:true,opacity:op,depthTest:false,depthWrite:false,side:T.DoubleSide,toneMapped:false}));m.renderOrder=999;m.raycast=()=>{};an.add(m)});an.visible=false;
 const mostra=(p,k)=>{an.visible=!!p;if(p){an.position.copy(p);an.quaternion.copy(camera.quaternion);const s=camera.position.distanceTo(p)*.34*(k||1);an.scale.setScalar(s)}};
 const raggio=n=>{camera.updateMatrixWorld();rag.setFromCamera({x:n[0],y:n[1]},camera);return rag.ray};
 // Distanza fra raggio e osso, con lo spessore della parte
 const tocca=(a,b,r)=>{const u=b.clone().sub(a),w=o.clone().sub(a),uu=u.dot(u)||1e-9,ud=u.dot(d),uw=u.dot(w),dw=d.dot(w),D=uu-ud*ud;let s=D>1e-9?cl((uw-ud*dw)/D,0,1):0;const p=a.clone().addScaledVector(u,s),t=p.clone().sub(o).dot(d),q=o.clone().addScaledVector(d,t).distanceTo(p);return q<r&&t>0?t-Math.sqrt(r*r-q*q):null};
 function parti(R){
  const W=R.W,K=R.K,l=[],dir=(i,x,y,z,k)=>new T.Vector3(x,y,z).applyQuaternion(W[i].q).multiplyScalar(k).add(W[i].p);
  R.lati.forEach((s,k)=>{const b=s.br,g=s.ga,h=s.mano?s.mano.f:R.rest[b.d].clone().sub(R.rest[b.b]).normalize();
   l.push(["braccio",k,W[b.a].p,W[b.b].p,.052],["mano",k,W[b.b].p,W[b.d].p,.044],["mano",k,W[b.d].p,W[b.d].p.clone().add(h.clone().applyQuaternion(W[b.d].q).multiplyScalar(.15*K)),.05],
    ["coscia",k,W[g.a].p,W[g.b].p,.082],["piede",k,W[g.b].p,W[g.d].p,.06],["piede",k,W[g.d].p,s.palla>=0?W[s.palla].p:W[g.d].p,.055])});
  l.push(["testa",0,W[R.testa].p,dir(R.testa,0,1,.15,.12*K),.095],["busto",0,W[R.spina[R.spina.length-1]||R.busto].p,W[R.busto].p.clone().lerp(W[R.testa].p,.45),.13],["busto",0,W[R.lati[0].br.a].p,W[R.lati[1].br.a].p,.055],["bacino",0,W[R.pel].p,W[R.spina[0]].p,.145]);
  return l.map(x=>{x[4]*=K;return x})}
 function cerca(n){
  const R=ossa(),g=gruppo();if(!R||!R.W||!g)return null;const r=raggio(n);let m=null;
  g.updateMatrixWorld();inv.copy(g.matrixWorld).invert();o.copy(r.origin).applyMatrix4(inv);d.copy(r.direction).transformDirection(inv);
  parti(R).forEach(([tipo,k,a,b,q])=>{const t=tocca(a,b,q);if(t!==null&&(!m||t<m.t))m={tipo,k,t}});
  (R.panni||[]).forEach(p=>{const c=p.prendi&&p.prendi(r.origin,r.direction);if(c&&(!m||c.t<m.t+.03))m={tipo:"stoffa",t:c.t,panno:p,i:c.i,w:c.p}});
  if(m){m.w=m.w||r.origin.clone().addScaledVector(r.direction,m.t)}
  return m}
 // Dalla posa che sta facendo alla posa tua: si parte da dov'è in questo momento
 function mia(){const D=stato();if(D.posa!=="mia"||!buona(D.mia)){D.mia=copiaPosa(A.cur);D.posa="mia";A.mia=D.mia;storia.length=0;return true}A.mia=D.mia;return false}
 const segna=()=>{storia.push(JSON.stringify(stato().mia));if(storia.length>30)storia.shift()};
 function prendi(n){
  const m=cerca(n),R=ossa();if(!m||!A.cur)return null;pr=m;A.preso=true;
  piano.setFromNormalAndCoplanarPoint(camera.getWorldDirection(new T.Vector3()),m.w);pr.su=0;mostra(m.w);
  if(m.tipo==="stoffa"){m.panno.afferra(m.i,m.w);return m}
  const nuova=mia();if(!nuova)segna();else storia.push(JSON.stringify(stato().mia));
  const W=R.W,p=stato().mia;m.p0=m.w.clone().applyMatrix4(inv);m.da=JSON.parse(JSON.stringify(p));
  m.W0=W.map(w=>({p:w.p.clone(),q:w.q.clone()}));if(cambiata)cambiata(nuova);return m}
 // Rotazione che porta il punto preso verso il puntatore, attorno a un perno
 const giro=(c,a,b)=>new T.Quaternion().setFromUnitVectors(a.clone().sub(c).normalize(),b.clone().sub(c).normalize());
 const euler=q=>{const e=new T.Euler().setFromQuaternion(q,"YXZ");return[e.x,e.y,e.z]};
 function muovi(n){
  if(!pr)return;const r=raggio(n),R=ossa();if(!r.intersectPlane(piano,X))return;X.addScaledVector(piano.normal,pr.su);mostra(X);
  if(pr.tipo==="stoffa"){pr.panno.tira(X);return}
  if(!R)return;const g=gruppo();inv.copy(g.matrixWorld).invert();const x=X.clone().applyMatrix4(inv),p=stato().mia,a=pr.da,W0=pr.W0,K=R.K,k=pr.k,dl=x.clone().sub(pr.p0),b3=R.busto;
  const inBusto=(v,W)=>v.clone().sub(W[b3].p).applyQuaternion(W[b3].q.clone().invert()).add(R.rest[b3]);
  const polso=(v,l)=>{const S=W0[l.br.a].p,m=(l.br.l1+l.br.l2)*.998,q=v.clone().sub(S),n=q.length();if(n>m)v.copy(S).addScaledVector(q,m/n);const z=inBusto(v,W0);p["m"+k]=[l.s*z.x/K,(z.y-R.suolo)/K,z.z/K];const h=a["q"+k].slice();h[6]=Math.max(h[6]||0,.92);p["q"+k]=h};
  if(pr.tipo==="mano"){const l=R.lati[k],v=W0[l.br.d].p.clone().add(dl);polso(v,l);
   // Il gomito resta basso e un po' in fuori, a meno che non l'abbia messo tu altrove
   if(!(p.gomito||[])[k])p["g"+k]=[.55,-.7,-.5]}
  else if(pr.tipo==="braccio"){const l=R.lati[k],S=W0[l.br.a].p,q=giro(S,pr.p0,x),v=W0[l.br.d].p.clone().sub(S).applyQuaternion(q).add(S);
   const Q=W0[b3].q,E=W0[l.br.b].p.clone().sub(S),H=W0[l.br.d].p.clone().sub(S).normalize();let po=E.clone().addScaledVector(H,-E.dot(H));if(po.length()<.012)po=new T.Vector3(l.s*a["g"+k][0],a["g"+k][1],a["g"+k][2]).applyQuaternion(Q);po.applyQuaternion(q).applyQuaternion(Q.clone().invert()).normalize();
   polso(v,l);p["g"+k]=[l.s*po.x,po.y,po.z];p.gomito=(a.gomito||[0,0]).slice();p.gomito[k]=1}
  else if(pr.tipo==="piede"||pr.tipo==="coscia"){const l=R.lati[k],H=W0[l.ga.a].p,C=W0[l.ga.d].p;let v;
   if(pr.tipo==="piede")v=C.clone().add(dl);else{const q=giro(H,pr.p0,x);v=C.clone().sub(H).applyQuaternion(q).add(H);const Q=W0[R.pel].q.clone().invert(),gi=W0[l.ga.b].p.clone().sub(H),as=C.clone().sub(H).normalize();let po=gi.clone().addScaledVector(as,-gi.dot(as));po=po.length()<.02?new T.Vector3(l.s*(a["n"+k][0]+.06),a["n"+k][1]||0,a["n"+k][2]===undefined?1:a["n"+k][2]):po.applyQuaternion(Q).normalize();const z=po.applyQuaternion(q);p["n"+k]=[l.s*z.x-.06,z.y,z.z]}
   const m=(l.ga.l1+l.ga.l2)*.999,q=v.clone().sub(H),n=q.length();if(n>m&&v.y>R.suolo+.12*K)v.copy(H).addScaledVector(q,m/n);
   const e=a["e"+k];p["e"+k]=[e[0]+(v.x-C.x)/K,Math.max(-.02,e[1]+(v.y-C.y)/K),e[2]+(v.z-C.z)/K];
   // Con la gamba dietro il ginocchio guarda in basso, davanti guarda avanti
   if(pr.tipo==="piede"){const av=cl((v.z-H.z)/(.5*K),-1,1),lt=cl(l.s*(v.x-H.x)/(.6*K),-.2,1);p["n"+k]=[lt*.9,av<0?av*.5:0,1]}}
  else if(pr.tipo==="testa"){const i=R.testa,C=W0[R.collo[0]>=0?R.collo[0]:i].p,q=giro(C,pr.p0,x),e=euler(W0[b3].q.clone().invert().multiply(q).multiply(W0[i].q));p.t=[cl(e[0],-.75,.75),cl(e[1],-1.25,1.25),cl(e[2],-.6,.6)]}
  else if(pr.tipo==="busto"){const C=W0[R.spina[0]].p,q=giro(C,pr.p0,x),e=euler(W0[R.pel].q.clone().invert().multiply(q).multiply(W0[b3].q));p.s=[cl(e[0],-.7,1.15),cl(e[1],-.9,.9),cl(e[2],-.7,.7)]}
  else if(pr.tipo==="bacino"){p.b=[a.b[0]+dl.x/K,cl(a.b[1]+dl.y/K,-.8,.12),a.b[2]+dl.z/K]}
  A.mia=p}
 return{oggetto:an,cerca,prendi,muovi,presa:()=>pr,nomi:NOMI,
  // La rotella, mentre tieni una parte, la porta avanti o indietro
  spingi(v){if(pr)pr.su=cl(pr.su+v,-1,1)},
  lascia(){if(!pr)return false;const t=pr.tipo;if(t==="stoffa")pr.panno.lascia();pr=null;A.preso=false;an.visible=false;return t},
  punta(n){if(pr)return pr;const m=n&&cerca(n);if(m)mostra(m.w,.6);else an.visible=false;return m},
  annulla(){const x=storia.pop();if(!x)return false;const D=stato();D.mia=A.mia=JSON.parse(x);return true},puoAnnullare:()=>storia.length>0,
  // Sfere per la stoffa: solo la mano che stai muovendo
  mani(R){if(!pr||pr.tipo!=="mano"&&pr.tipo!=="braccio")return[];const l=R.lati[pr.k],a=R.bones[l.br.d].getWorldPosition(new T.Vector3()),b=R.bones[l.br.b].getWorldPosition(new T.Vector3()),v=a.clone().sub(b).normalize();return[.0,.06,.12].map(k=>{const q=a.clone().addScaledVector(v,k);return{x:q.x,y:q.y,z:q.z,r:.05}})}}}
window.TOCCO={crea,copiaPosa,buona};
})();
