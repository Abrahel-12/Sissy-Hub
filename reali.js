// Materiali fotografati e luci reali del Camerino.
// Stoffe, pelli e luci: Poly Haven (polyhaven.com), licenza CC0, caricate dal loro archivio fino a 8192 pixel.
// Capelli, iridi, gioielli: disegnati qui, alla definizione scelta in «Qualità».
(()=>{
const FONTE="https://dl.polyhaven.org/file/ph-assets/",cl=(x,a,b)=>Math.max(a,Math.min(b,x)),caso=s=>()=>(s=(s*48271)%2147483647)/2147483647;
const tela=(w,h=w)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return[c,c.getContext("2d",{willReadFrequently:false})]};
const MIS={leggera:{c:"1k",n:"1k",r:"1k"},alta:{c:"2k",n:"2k",r:"2k"},massima:{c:"8k",n:"8k",r:"8k"}};
// nome del file, lato in cm, forza del rilievo, forza del disegno, pieghe
const STOFFE={raso:["crepe_satin",26.3,.75,.75,.3],microfibra:["bi_stretch",26.4,.6,.7,.12],tela:["stretch_poplin",29,.9,.85,.24],sartoria:["terlenka",26.6,.9,.9,.2],crepe:["crepe_georgette",26.2,.9,.8,.26],maglia:["knitted_fleece",26.8,1.15,.85,.16],velluto:["velour_velvet",28,1,.9,.3],saia:["denim_fabric_06",25.4,1,.75,.26],pelle:["leather_white",30,.75,.55,.2],vernice:["leather_white",30,.12,.0,.22],camoscio:["scuba_suede",28,1,.9,.16],lana:["caban",27.4,1,.9,.24],broccato:["floral_jacquard",25.3,1,.85,.3]};
const NOMI={auto:"Automatica",raso:"Raso",microfibra:"Microfibra",tela:"Cotone",sartoria:"Tessuto sartoriale",crepe:"Crêpe",maglia:"Maglia",velluto:"Velluto",saia:"Denim",pelle:"Pelle",vernice:"Vernice",camoscio:"Camoscio",lana:"Lana",broccato:"Broccato",pizzo:"Pizzo",tulle:"Tulle",paillettes:"Paillettes"};
const stato={attive:0,dopo:null,errori:0};
const segnala=()=>{if(stato.dopo)stato.dopo(stato.attive,stato.errori)};
async function immagine(u){
 stato.attive++;segnala();
 try{const r=await fetch(u,{mode:"cors",cache:"force-cache"});if(!r.ok)throw new Error(r.status);const b=await r.blob();
  if(window.createImageBitmap)try{return await createImageBitmap(b,{colorSpaceConversion:"none"})}catch(e){}
  const l=URL.createObjectURL(b),i=new Image();await new Promise((ok,no)=>{i.onload=ok;i.onerror=no;i.src=l});URL.revokeObjectURL(l);return i}
 catch(e){stato.errori++;throw e}
 finally{stato.attive--;segnala()}}
// Valore medio: serve a tingere la stoffa con il colore del capo senza cambiarne la luminosità
function media(i,lin){const [c,g]=tela(48);g.drawImage(i,0,0,48,48);const d=g.getImageData(0,0,48,48).data,f=v=>lin?Math.pow(v/255,2.2):v/255;let s=0;for(let k=0;k<d.length;k+=4)s+=.2126*f(d[k])+.7152*f(d[k+1])+.0722*f(d[k+2]);return s/(d.length/4)}
const mag=new Map();
function vuota(T,v,srgb){const [c,g]=tela(4);g.fillStyle=v;g.fillRect(0,0,4,4);const t=new T.Texture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=16;t.needsUpdate=true;t.userData={tieni:true};return t}
function prendi(T,tp,liv,giri){
 const [n]=STOFFE[tp],k=n+"|"+liv;let g=mag.get(k);if(g){mag.delete(k);mag.set(k,g);return g}
 g={nor:vuota(T,"rgb(128,128,255)"),rug:vuota(T,"#ffffff"),det:vuota(T,"#bcbcbc",true),med:.5,medR:1,pronto:false,chi:[]};mag.set(k,g);
 const L=MIS[liv]||MIS.alta,u=(m,q)=>FONTE+"Textures/jpg/"+q+"/"+n+"/"+n+"_"+m+"_"+q+".jpg",metti=(t,i)=>{t.dispose();t.image=i;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.needsUpdate=true};
 const tris=async(c,no,ro)=>{const [a,b,d]=await Promise.all([immagine(u("diff",c)),immagine(u("nor_gl",no)),immagine(u("rough",ro))]);if(!mag.has(k))return;g.med=media(a,true)||.5;g.medR=media(d,false)||.5;metti(g.det,a);metti(g.nor,b);metti(g.rug,d);g.pronto=true;g.chi.splice(0).forEach(f=>f());if(g.dopo)g.dopo()};
 // Prima una versione leggera, subito; poi quella definitiva
 (async()=>{try{await tris(L.c,L.n,L.r)}catch(e){if(!g.pronto)g.chi.length=0}})();
 const max=liv==="massima"?4:14;while(mag.size>max){const p=mag.keys().next().value,q=mag.get(p);[q.nor,q.rug,q.det].forEach(t=>t.dispose());mag.delete(p)}
 return g}
// Pieghe larghe della stoffa addosso: tensioni e morbidezze, comuni a tutti i capi
let pieT=null;
function pieghe(T){
 if(pieT)return pieT;const S=1024,[c,g]=tela(S),R=caso(77);g.fillStyle="rgb(128,128,128)";g.fillRect(0,0,S,S);g.lineCap="round";
 const gira=(x,y,f)=>{for(const a of[-S,0,S])for(const b of[-S,0,S])f(x+a,y+b)};
 for(let i=0;i<70;i++){const x=R()*S,y=R()*S,a=(R()-.5)*1.5+(R()<.35?1.35:.12),l=90+R()*260,w=16+R()*44,cu=(R()-.5)*90,su=R()<.55;
  for(let q=0;q<9;q++){const e=w*(1-q/9);g.strokeStyle=su?"rgba(255,255,255,.028)":"rgba(0,0,0,.032)";g.lineWidth=e;gira(x,y,(p,o)=>{if(p<-400||p>S+400||o<-400||o>S+400)return;g.beginPath();g.moveTo(p-Math.cos(a)*l/2,o-Math.sin(a)*l/2);g.quadraticCurveTo(p-Math.sin(a)*cu,o+Math.cos(a)*cu,p+Math.cos(a)*l/2,o+Math.sin(a)*l/2);g.stroke()})}}
 const d=g.getImageData(0,0,S,S).data,h=new Float32Array(S*S);for(let i=0;i<h.length;i++)h[i]=d[i*4];
 // Sfocatura e normali
 const M=S-1,t=new Float32Array(S*S);for(let q=0;q<3;q++){for(let y=0;y<S;y++)for(let x=0;x<S;x++){let s=0;for(let k=-5;k<=5;k++)s+=h[y*S+((x+k)&M)];t[y*S+x]=s/11}for(let y=0;y<S;y++)for(let x=0;x<S;x++){let s=0;for(let k=-5;k<=5;k++)s+=t[((y+k)&M)*S+x];h[y*S+x]=s/11}}
 const im=g.createImageData(S,S),o=im.data;for(let y=0;y<S;y++)for(let x=0;x<S;x++){const dx=(h[y*S+((x-1)&M)]-h[y*S+((x+1)&M)])*.42,dy=(h[((y+1)&M)*S+x]-h[((y-1)&M)*S+x])*.42,z=1/Math.sqrt(dx*dx+dy*dy+1),i=(y*S+x)*4;o[i]=127.5+127.5*dx*z;o[i+1]=127.5+127.5*dy*z;o[i+2]=127.5+127.5*z;o[i+3]=255}
 g.putImageData(im,0,0);pieT=new T.CanvasTexture(c);pieT.wrapS=pieT.wrapT=T.RepeatWrapping;pieT.anisotropy=8;pieT.userData={tieni:true};return pieT}
// Quale stoffa vera per questo capo
function scegli(it,tp){
 const n=(it.n||"").toLowerCase();
 if(/broccato|jacquard|damasc|kimono/.test(n))return"broccato";
 if(tp==="velluto")return/scamosc|camosc/.test(n)?"camoscio":"velluto";
 if(tp==="raso")return!it.c||/microfibra|sport|costume|bikini/.test(n)||it.c==="Costumi"?"microfibra":"raso";
 if(tp==="maglia"||tp==="saia"||tp==="pelle"||tp==="vernice")return tp;
 if(tp==="tela"){if(/cappotto|trench|lana/.test(n))return"lana";if(/tailleur|tubino|blazer|giacca|matita|pantaloni|completo|ufficio/.test(n)||it.k&&["tubino","matita"].includes(it.k[0]))return"sartoria";if(/chiffon|crêpe|crepe|midi|lung|cocktail|skater|pliss/.test(n))return"crepe";return"tela"}
 return null}
function tessi(T,m,it,tp,liv){
 const s=STOFFE[tp];if(!s)return m;
 const g=prendi(T,tp,liv),rep=13/s[1],R=m.roughness,U={uDet:{value:g.det},uPie:{value:pieghe(T)},uMed:{value:.5},uDf:{value:0},uPk:{value:s[4]}};
 // I colori delle stoffe vere non arrivano mai al massimo
 if(!m.map){const h={};m.color.getHSL(h);m.color.setHSL(h.h,h.s*.9,Math.min(h.l,.84))}
 if(!m.normalMap){m.normalMap=vuota(T,"rgb(128,128,255)");m.normalScale.set(s[2],s[2])}
 m.roughnessMap=g.rug;
 const metti=()=>{[g.nor,g.rug,g.det].forEach(t=>t.repeat.setScalar(rep));m.normalMap=g.nor;m.normalScale.set(s[2],s[2]);m.roughness=cl(R/Math.max(.2,g.medR),.05,2.4);U.uMed.value=g.med;U.uDf.value=s[3];};
 if(g.pronto)metti();else g.chi.push(metti);
 const o=m.onBeforeCompile,k=m.customProgramCacheKey.bind(m);
 m.onBeforeCompile=(sh,r)=>{o.call(m,sh,r);Object.assign(sh.uniforms,U);
  sh.vertexShader="attribute vec3 aPie;varying vec3 vPie;\n"+sh.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvPie=aPie;");
  sh.fragmentShader="varying vec3 vPie;uniform sampler2D uDet,uPie;uniform float uMed,uDf,uPk;\n"+sh.fragmentShader
   .replace("#include <roughnessmap_fragment>","{float dl=dot(texture2D(uDet,vNormalMapUv).rgb,vec3(.2126,.7152,.0722));diffuseColor.rgb*=mix(1.,clamp(dl/uMed,.3,1.8),uDf);}\n#include <roughnessmap_fragment>")
   .replace("#include <normal_fragment_maps>","#include <normal_fragment_maps>\n#ifdef USE_NORMALMAP_TANGENTSPACE\nif(vPie.z>.01){vec3 pw=texture2D(uPie,vPie.xy).xyz*2.-1.;normal=normalize(normal+tbn*vec3(pw.xy*uPk*vPie.z,0.));diffuseColor.rgb*=1.-uPk*vPie.z*(1.-pw.z)*.5;}\n#endif")};
 m.customProgramCacheKey=()=>k()+"ph2";return m}

// ---------- Luce vera ----------
const LUCI={atelier:["studio_small_09",.42,.4],boudoir:["brown_photostudio_02",.4,1.9],passerella:["studio_small_08",.26,.6],teatro:["theater_01",.42,0],notte:["brown_photostudio_02",.22,2.6]};
let HDR=null;const luci=new Map();
async function ambiente(T,r,scena,nome,liv,vivo){
 const [n,forza,rot]=LUCI[nome]||LUCI.atelier,q=liv==="massima"?"4k":liv==="alta"?"2k":"1k";
 try{
  if(!HDR){const v="three@0.180.0";let e;for(const u of["https://cdn.jsdelivr.net/npm/"+v+"/examples/jsm/loaders/RGBELoader.js/+esm","https://esm.sh/"+v+"/examples/jsm/loaders/RGBELoader.js"])try{HDR=(await import(u)).RGBELoader;break}catch(x){e=x}if(!HDR)throw e}
  const k=n+q;if(!luci.has(k))luci.set(k,new HDR().loadAsync(FONTE+"HDRIs/hdr/"+q+"/"+n+"_"+q+".hdr"));
  const t=await luci.get(k);if(!vivo())return null;t.mapping=T.EquirectangularReflectionMapping;
  const p=new T.PMREMGenerator(r),e=p.fromEquirectangular(t);p.dispose();scena.environment=e.texture;scena.environmentIntensity=forza;if(scena.environmentRotation)scena.environmentRotation.set(0,rot,0);return e}
 catch(e){luci.delete(n+q);return null}}

// ---------- Capelli: una mappa con migliaia di fili diversi ----------
const rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
const capT=new Map();
function capelli(T,col,liv){
 const W=liv==="massima"?8192:liv==="alta"?4096:2048,k=col+W;if(capT.has(k))return capT.get(k);
 const H=512,[c,g]=tela(W,H),R=caso(19),b=rgb(col),lu=(b[0]*3+b[1]*6+b[2])/2550,im=g.createImageData(W,1),d=im.data;
 // Ogni colonna è un filo: chiari, scuri, qualche riflesso caldo
 for(let x=0;x<W;x++){const f=R(),v=(f<.16?.5:f<.8?.72+R()*.36:1.12+R()*.4*(1-lu*.5)),ca=(R()-.45)*.07,gr=.9+R()*.08;const m=(b[0]+b[1]+b[2])/3;[0,1,2].forEach(i=>{const s=m+(b[i]-m)*gr;d[x*4+i]=cl(s*v*(1+(i===0?ca:i===2?-ca:0)),2,250)});d[x*4+3]=255}
 g.putImageData(im,0,0);g.drawImage(c,0,0,W,1,0,0,W,H);
 // Radici più scure, lunghezze che schiariscono, punte consumate
 const s=g.createLinearGradient(0,0,0,H);s.addColorStop(0,"rgba(12,5,3,.4)");s.addColorStop(.1,"rgba(12,5,3,.24)");s.addColorStop(.38,"rgba(12,5,3,.06)");s.addColorStop(.75,"rgba(255,226,190,"+(.05+.05*lu)+")");s.addColorStop(1,"rgba(255,226,190,"+(.05+.06*lu)+")");g.fillStyle=s;g.fillRect(0,0,W,H);
 for(let i=0;i<W*.8;i++){g.fillStyle=R()<.5?"rgba(0,0,0,.1)":"rgba(255,240,220,.07)";g.fillRect(R()*W,R()*H,1,20+R()*120)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.generateMipmaps=false;t.minFilter=T.LinearFilter;t.userData={tieni:true};capT.set(k,t);if(capT.size>4){const p=capT.keys().next().value;capT.get(p).dispose();capT.delete(p)}return t}

// ---------- Iride: fibre, cripte, anello scuro ----------
const iriT=new Map();
function iride(T,col,liv){
 const S=liv==="massima"?4096:liv==="alta"?2048:1024,k=col+S;if(iriT.has(k))return iriT.get(k);
 const [c,g]=tela(S),R=caso(53),b=rgb(col),C=S/2,ra=S*.485,pu=S*.165,hx=(v,a,t=0)=>"rgba("+b.map((x,i)=>Math.round(cl(x*v+t*[26,14,-6][i],0,255))).join()+","+a+")";
 g.fillStyle="#0b0606";g.fillRect(0,0,S,S);let z=g.createRadialGradient(C,C,pu,C,C,ra);z.addColorStop(0,hx(.75,1,1.6));z.addColorStop(.28,hx(1.05,1,.9));z.addColorStop(.7,hx(.82,1));z.addColorStop(.9,hx(.42,1));z.addColorStop(1,hx(.12,1));g.fillStyle=z;g.beginPath();g.arc(C,C,ra,0,7);g.fill();g.save();g.beginPath();g.arc(C,C,ra,0,7);g.clip();g.lineCap="round";
 const N=S>2000?5200:2600;for(let i=0;i<N;i++){const a=R()*6.283,r0=pu*(.96+R()*.5),r1=pu+(ra-pu)*(.35+R()*.66),on=(R()-.5)*.1,ch=R();g.strokeStyle=ch<.45?hx(1.5+R()*.7,.1+R()*.26,.8*R()):hx(.3+R()*.3,.12+R()*.22);g.lineWidth=S*(.0006+R()*.0019);g.beginPath();g.moveTo(C+Math.cos(a)*r0,C+Math.sin(a)*r0);const m=(r0+r1)/2;g.quadraticCurveTo(C+Math.cos(a+on)*m,C+Math.sin(a+on)*m,C+Math.cos(a+on*.4)*r1,C+Math.sin(a+on*.4)*r1);g.stroke()}
 // Collaretto e cripte
 for(let i=0;i<150;i++){const a=i/150*6.283+R()*.03,r=pu*(1.5+Math.sin(i*1.7)*.09+R()*.12);g.fillStyle=hx(1.7,.16,1.4);g.beginPath();g.ellipse(C+Math.cos(a)*r,C+Math.sin(a)*r,S*.011*(.6+R()),S*.0036,a,0,7);g.fill()}
 for(let i=0;i<34;i++){const a=R()*6.283,r=pu*(1.7+R()*.9);g.fillStyle=hx(.22,.4);g.beginPath();g.ellipse(C+Math.cos(a)*r,C+Math.sin(a)*r,S*(.008+R()*.016),S*(.003+R()*.005),a,0,7);g.fill()}
 z=g.createRadialGradient(C,C,ra*.78,C,C,ra);z.addColorStop(0,"rgba(8,4,6,0)");z.addColorStop(.7,"rgba(8,4,6,.55)");z.addColorStop(1,"rgba(8,4,6,.95)");g.fillStyle=z;g.fillRect(0,0,S,S);
 // Ombra della palpebra
 z=g.createLinearGradient(0,C-ra,0,C+ra);z.addColorStop(0,"rgba(0,0,0,.6)");z.addColorStop(.4,"rgba(0,0,0,.05)");z.addColorStop(1,"rgba(255,240,220,.1)");g.fillStyle=z;g.fillRect(0,0,S,S);
 z=g.createRadialGradient(C,C,pu*.82,C,C,pu*1.06);z.addColorStop(0,"#050304");z.addColorStop(.8,"rgba(5,3,4,.96)");z.addColorStop(1,"rgba(5,3,4,0)");g.fillStyle=z;g.beginPath();g.arc(C,C,pu*1.06,0,7);g.fill();g.restore();
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.userData={tieni:true};iriT.set(k,t);if(iriT.size>4){const p=iriT.keys().next().value;iriT.get(p).dispose();iriT.delete(p)}return t}

// ---------- Gioielli ----------
let graT=null;
function graffi(T){if(graT)return graT;const S=1024,[c,g]=tela(S),R=caso(91);g.fillStyle="#8c8c8c";g.fillRect(0,0,S,S);for(let i=0;i<2600;i++){const x=R()*S,y=R()*S,a=R()*6.28,l=10+R()*90;g.strokeStyle=R()<.6?"rgba(255,255,255,.12)":"rgba(0,0,0,.12)";g.lineWidth=.5+R()*.9;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}graT=new T.CanvasTexture(c);graT.wrapS=graT.wrapT=T.RepeatWrapping;graT.repeat.set(2,2);graT.userData={tieni:true};return graT}
const metallo=(T,arg)=>new T.MeshPhysicalMaterial({color:arg?"#e9e8ea":"#f0c272",metalness:1,roughness:.34,roughnessMap:null,envMapIntensity:2.1,clearcoat:.25,clearcoatRoughness:.1});
const perla=T=>new T.MeshPhysicalMaterial({color:"#f3e8dc",roughness:.24,clearcoat:1,clearcoatRoughness:.12,iridescence:.85,iridescenceIOR:1.35,iridescenceThicknessRange:[180,420],sheen:.5,sheenColor:new T.Color("#ffd9e4"),sheenRoughness:.3,envMapIntensity:1.4});
const pietra=(T,col)=>{const c=new T.Color(col),h={};c.getHSL(h);if(h.l>.82||h.s<.12)c.set("#dfe9f2");else c.setHSL(h.h,Math.min(1,h.s*1.25),Math.min(.36,h.l*.62));return new T.MeshPhysicalMaterial({color:c,roughness:.03,metalness:.15,ior:2.2,specularIntensity:1,clearcoat:1,clearcoatRoughness:.01,iridescence:.35,iridescenceIOR:1.8,envMapIntensity:4,flatShading:true,emissive:c.clone().multiplyScalar(.12)})};
// Taglio a brillante: tavola, corona, padiglione
function brillante(T,lati=8){const g=new T.LatheGeometry([[0,.34],[.56,.34],[.86,.17],[1,.02],[1,-.02],[.52,-.5],[0,-.92]].map(p=>new T.Vector2(p[0],p[1])),lati*2).toNonIndexed();g.computeVertexNormals();g.type="SphereGeometry";return g}
// Catena con maglie vere, una di taglio e una di piatto
function catena(T,giro,mag=.0023,filo=.00048){
 const cu=new T.CatmullRomCurve3(giro.map(a=>new T.Vector3(...a)),true),L=cu.getLength(),n=Math.round(L/(mag*1.42)),t=new T.TorusGeometry(mag,filo,7,14),P=t.attributes.position,N=t.attributes.normal,U=t.attributes.uv,I=t.index.array,pos=new Float32Array(n*P.count*3),nor=new Float32Array(n*P.count*3),uv=new Float32Array(n*P.count*2),ind=new Uint32Array(n*I.length),M=new T.Matrix4(),x=new T.Vector3(),y=new T.Vector3(),z=new T.Vector3(),v=new T.Vector3(),c=new T.Vector3(),me=new T.Vector3();
 giro.forEach(a=>c.add(v.set(...a)));c.divideScalar(giro.length);
 for(let k=0;k<n;k++){const p=cu.getPointAt(k/n);x.copy(cu.getTangentAt(k/n));y.copy(p).sub(c).normalize();z.crossVectors(x,y).normalize();y.crossVectors(z,x);const a=k%2?.95:-.62,cy=y.clone().multiplyScalar(Math.cos(a)).addScaledVector(z,Math.sin(a)),cz=new T.Vector3().crossVectors(x,cy);M.makeBasis(x.clone().multiplyScalar(1.22),cy.multiplyScalar(.82),cz);
  for(let i=0;i<P.count;i++){v.set(P.getX(i),P.getY(i),P.getZ(i)).applyMatrix4(M).add(p);pos.set([v.x,v.y,v.z],(k*P.count+i)*3);me.set(N.getX(i),N.getY(i),N.getZ(i)).transformDirection(M);nor.set([me.x,me.y,me.z],(k*P.count+i)*3);uv.set([U.getX(i),U.getY(i)],(k*P.count+i)*2)}for(let i=0;i<I.length;i++)ind[k*I.length+i]=I[i]+k*P.count}
 const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(pos,3));g.setAttribute("normal",new T.BufferAttribute(nor,3));g.setAttribute("uv",new T.BufferAttribute(uv,2));g.setIndex(new T.BufferAttribute(ind,1));return g}

window.REALI={STOFFE,NOMI,stato,tessi,scegli,ambiente,capelli,iride,metallo,perla,pietra,brillante,catena,LUCI};
})();
