// Materiali realistici del Camerino: pelle, viso ad alta definizione, occhi, capelli a fili, geometria più fitta.
// Le texture vengono disegnate qui, nel browser: niente file pesanti da scaricare.
(()=>{
const cl=(x,a,b)=>Math.max(a,Math.min(b,x)),lis=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const caso=s=>()=>(s=(s*48271)%2147483647)/2147483647;
const tela=(w,h=w)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return[c,c.getContext("2d")]};

// Livelli: definizione del viso, geometria, capelli, effetti
const LIV={leggera:{viso:2048,fitta:1,fili:6000,stoffa:1024,post:0,nit:2,ombre:1024,foto:2400},alta:{viso:4096,fitta:1,fili:22000,stoffa:2048,post:1,nit:2,ombre:2048,foto:3840},massima:{viso:8192,fitta:1,fili:46000,stoffa:4096,post:1,nit:2,ombre:4096,foto:7680}};

// ---------- Il viso ----------
// Riquadro frontale di 20 cm attorno al volto: tutto ciò che segue è in metri dal suo centro.
const LATO=.2,CX=0,CY=.005;
const OCC={x:.0298,y:.0205},BOC=-.0408;
function viso(T,S,opz){
 const [ct,t]=tela(S),[cr,r]=tela(Math.min(S,4096)),[cb,b]=tela(1024),q=S/LATO,R=caso(opz.seme||11);
 const pre=(g,k)=>{g.setTransform(k,0,0,-k,k*(LATO/2-CX),k*(LATO/2+CY));g.lineCap=g.lineJoin="round"};
 pre(t,q);pre(r,cr.width/LATO);pre(b,1024/LATO);
 const sf=(g,x,y,rx,ry,col,ang=0)=>{g.save();g.translate(x,y);g.rotate(ang);g.scale(rx,ry);const z=g.createRadialGradient(0,0,0,0,0,1);z.addColorStop(0,col+"ff");z.addColorStop(.35,col+"b0");z.addColorStop(.7,col+"38");z.addColorStop(1,col+"00");g.fillStyle=z;g.fillRect(-1,-1,2,2);g.restore()},al=(g,a,f)=>{g.globalAlpha=a;f();g.globalAlpha=1};
 const due=f=>[1,-1].forEach(f);

 // Toni di base, moltiplicati sulla pelle: 0,5 lascia invariato
 b.setTransform(1,0,0,1,0,0);b.fillStyle="#808080";b.fillRect(0,0,1024,1024);pre(b,1024/LATO);
 al(b,.5,()=>{due(s=>{sf(b,s*.041,-.012,.03,.024,"#8f6a66");sf(b,s*.03,.008,.016,.007,"#75686c");sf(b,s*.0125,-.014,.008,.01,"#966460");sf(b,s*.07,.03,.022,.04,"#7a6e68");sf(b,s*.06,-.05,.03,.03,"#76706a")});
  sf(b,0,-.007,.0135,.014,"#97625c");sf(b,0,.045,.045,.02,"#8a8680");sf(b,0,-.064,.018,.012,"#8b6d67");sf(b,0,-.024,.012,.005,"#8c7470");sf(b,0,-.0585,.017,.004,"#70605c")});
 for(let i=0;i<900;i++)al(b,.028+R()*.03,()=>sf(b,(R()-.5)*.19,(R()-.5)*.19,.003+R()*.012,.003+R()*.011,R()<.5?"#a8605a":"#5f7a72",R()*3));

 // Rilievo (rosso) e lucentezza (verde): pori, pieghe, grana delle labbra
 r.setTransform(1,0,0,1,0,0);r.fillStyle="rgb(128,128,0)";r.fillRect(0,0,cr.width,cr.width);pre(r,cr.width/LATO);
 const lab=pathLabbra(),NP=S>2048?52000:26000;
 for(let i=0;i<NP;i++){
  const x=(R()-.5)*.17,y=-.09+R()*.17,g=Math.hypot(x/.02,(y+.008)/.022),c=Math.hypot((Math.abs(x)-.026)/.02,(y+.012)/.02),fr=Math.abs(x)<.05&&y>.036?.6:0,f=Math.max(1-g*.45,.9-c*.55,fr,.16);
  if(R()>f+.25)continue;if(Math.abs(x)<.0235&&y<-.029&&y>-.055)continue;
  const d=.00016+R()*.00024*f;r.fillStyle="rgba("+Math.round(62-30*f)+",150,0,"+(.3+.5*f)+")";r.beginPath();r.ellipse(x,y,d,d*(.7+R()*.5),R()*3,0,7);r.fill()}
 // Grana sottile della pelle
 r.lineWidth=.00007;for(let i=0;i<(S>2048?26000:12000);i++){const x=(R()-.5)*.18,y=(R()-.5)*.18,a=R()*6.28,l=.0004+R()*.0011;r.strokeStyle=R()<.5?"rgba(104,132,0,.36)":"rgba(150,124,0,.3)";r.beginPath();r.moveTo(x,y);r.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);r.stroke()}
 // Zone più lucide: fronte, naso, zigomi, mento (verde basso = più liscio)
 r.globalCompositeOperation="source-over";const luce=(x,y,rx,ry,a)=>{r.save();r.globalAlpha=a;r.translate(x,y);r.scale(rx,ry);const z=r.createRadialGradient(0,0,0,0,0,1);z.addColorStop(0,"rgba(128,70,0,1)");z.addColorStop(1,"rgba(128,70,0,0)");r.fillStyle=z;r.fillRect(-1,-1,2,2);r.restore()};
 luce(0,.0,.007,.026,.32);luce(0,-.009,.008,.008,.35);luce(0,.048,.032,.018,.22);luce(0,-.066,.011,.008,.22);due(s=>luce(s*.043,.002,.018,.009,.34));
 // Labbra: solchi verticali e superficie più liscia
 r.save();r.clip(lab.tutto);r.fillStyle="rgb(134,"+(opz.gloss?26:74)+",0)";r.fillRect(-.03,-.06,.06,.035);
 for(let i=0,M=S>4096?1900:S>2048?1200:700;i<M;i++){const x=-.0225+R()*.045,su=R()<.45,y0=su?-.0315:-.0415,y1=su?-.0405:-.053;r.lineWidth=.00004+R()*R()*.0002;r.strokeStyle=R()<.62?"rgba(52,104,0,"+(.12+R()*.3)+")":"rgba(190,56,0,.2)";r.beginPath();r.moveTo(x*.97,y0);r.quadraticCurveTo(x*1.02+(R()-.5)*.0009,(y0+y1)/2,x*(su?1:.86),y1);r.stroke()}r.restore();
 // Piega delle palpebre
 due(s=>{r.strokeStyle="rgba(70,140,0,.5)";r.lineWidth=.0006;r.beginPath();r.moveTo(s*.0165,.0235);r.bezierCurveTo(s*.022,.0302,s*.036,.0312,s*.047,.0238);r.stroke()});

 // Trucco, con trasparenza
 t.clearRect(-.1,-.1,.2,.21);
 const tr=opz.trucco===undefined?1:opz.trucco;
 due(s=>{
  al(t,.095*tr,()=>{sf(t,s*.045,-.007,.024,.015,"#d8506a",s*.5);sf(t,s*.052,-.002,.018,.01,"#d8506a",s*.5)});
  // Ombretto sfumato
  al(t,.42*tr,()=>{sf(t,s*.034,.0282,.0175,.0068,"#7a3f3c",s*-.05);sf(t,s*.0435,.0258,.0085,.006,"#4d2224",s*.35)});
  al(t,.3*tr,()=>sf(t,s*.026,.0262,.008,.0032,"#f3c9b4"));al(t,.22*tr,()=>sf(t,s*.036,.0143,.013,.0026,"#5b2b2c",s*.05));
  al(t,.16*tr,()=>{sf(t,s*.045,.0055,.016,.005,"#fff0e2",s*.35)});
  // Rima delle palpebre e matita
  const su=[[.0165,.0189],[.021,.0238],[.0295,.0262],[.038,.0245],[.0455,.0207]],giu=[[.0172,.0182],[.0225,.0162],[.030,.0152],[.038,.0162],[.045,.0198]];
  const curva=p=>{t.beginPath();t.moveTo(s*p[0][0],p[0][1]);for(let i=1;i<p.length-1;i++){const m=i===p.length-2?p[i+1]:[(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2];t.quadraticCurveTo(s*p[i][0],p[i][1],s*m[0],m[1])}};
  t.strokeStyle="#c98078";t.globalAlpha=.5;t.lineWidth=.0011;curva(giu);t.stroke();
  t.strokeStyle="#1b0f10";for(let i=0;i<4;i++){t.globalAlpha=(.2+.2*i)*Math.min(1,.35+tr*.65);t.lineWidth=.0025-.00055*i;curva(su);t.stroke()}
  if(tr>.3){t.globalAlpha=.85*tr;t.fillStyle="#1b0f10";t.beginPath();t.moveTo(s*.0405,.0238);t.quadraticCurveTo(s*.0465,.0216,s*.0515,.0262);t.quadraticCurveTo(s*.0462,.0238,s*.0425,.0248);t.fill()}
  t.globalAlpha=1;
  // Sopracciglia pelo per pelo
  const co=opz.ciglia||"#4a2c20",asse=u=>[.0132+.0395*u,.0352+.0044*Math.sin(Math.min(1,u/.64)*Math.PI/2)-.0078*Math.pow(Math.max(0,u-.6)/.4,1.5)],sp=u=>.0029*lis(-.06,.16,u)*(1-lis(.35,1.04,u)*.86);
  al(t,.34,()=>{for(let i=0;i<=22;i++){const u=i/22,[x,y]=asse(u);sf(t,s*x,y,.0031,sp(u)*.95+.0003,co)}});
  const n=S>2048?620:360;for(let i=0;i<n;i++){const u=Math.pow(R(),.86),[x,y]=asse(u),w=sp(u),o=(R()*2-1)*w*.92,l=.0032+R()*.0034*(1-u*.45),a=(1.42-1.42*lis(.0,.42,u)-.22*u)+(o<0?.32:-.34)+(R()-.5)*.24,x0=x+(R()-.5)*.0012,y0=y+o,x1=x0+Math.cos(a)*l,y1=y0+Math.sin(a)*l*.72;
   t.strokeStyle=R()<.25?scala(co,1.5):scala(co,.55+R()*.6);t.globalAlpha=.5+R()*.45;t.lineWidth=.00011+R()*.00013;t.beginPath();t.moveTo(s*x0,y0);t.quadraticCurveTo(s*(x0+(x1-x0)*.55),y0+(y1-y0)*.75,s*x1,y1);t.stroke()}
  t.globalAlpha=1;
  // Lentiggini appena accennate
  for(let i=0;i<54;i++){const x=.008+R()*.045,y=-.012+R()*.022;al(t,.05+R()*.12,()=>sf(t,s*x,y,.0004+R()*.0006,.0004+R()*.0005,"#8a4a30"))}});
 // Attaccatura dei capelli: peluria che sfuma sulla fronte
 if(opz.chioma){const ch=opz.chioma;for(let i=0;i<(S>2048?1700:900);i++){const u=R()*2-1,a=u*1.45,ex=Math.sin(a)*.0705,ey=.018+Math.cos(a)*.0625,k=R()*R()*.0085,x0=ex*(1-k*7),y0=ey-k*1.05,l=.006+R()*.009;t.strokeStyle=scala(ch,.7+R()*.7);t.globalAlpha=.1+R()*.4;t.lineWidth=.00009+R()*.0001;t.beginPath();t.moveTo(x0,y0);t.quadraticCurveTo(x0+u*l*.4,y0+l*.75,x0+u*l*1.15,y0+l);t.stroke()}t.globalAlpha=1}
 // Labbra
 const [c1,c2,c3,op]=opz.labbra||["#b4605c","#8e3f42","#d98a84",.55];
 t.save();t.filter=S>2048?"none":"none";t.globalAlpha=op;t.fillStyle=c1;t.fill(lab.tutto);t.restore();
 // Bordo morbido: più passate appena più larghe
 for(let i=1;i<6;i++){t.globalAlpha=op*.13;t.strokeStyle=c1;t.lineWidth=.00034*i;t.stroke(lab.tutto)}
 t.save();t.clip(lab.tutto);t.globalAlpha=op*.8;
 t.strokeStyle=c2;for(let i=0;i<7;i++){t.globalAlpha=op*.17;t.lineWidth=.0009*(i+1);t.stroke(lab.linea)}
 al(t,op*.55,()=>{sf(t,0,-.0475,.0125,.0036,c3);due(s=>sf(t,s*.0062,-.0352,.006,.0021,c3,s*-.25))});al(t,op*.4,()=>due(s=>sf(t,s*.0205,-.0412,.005,.006,c2)));
 for(let i=0;i<380;i++){const x=-.0225+R()*.045,y=-.0535+R()*.023;al(t,.05+R()*.09,()=>sf(t,x,y,.0008+R()*.0024,.0006+R()*.0014,R()<.55?c2:c3,R()*3))}
 for(let i=0,M=S>4096?4200:S>2048?2600:1500;i<M;i++){const x=-.0222+R()*.0444,su=R()<.42,cu=(R()-.5)*.0014,l=.35+R()*.65,y0=su?-.0315:-.0412,y1=su?-.0407:-.0528,a=y0+(y1-y0)*R()*(1-l),b=a+(y1-y0)*l;t.globalAlpha=.05+R()*.17;t.strokeStyle=R()<.68?c2:c3;t.lineWidth=.000025+R()*R()*.00013;t.beginPath();t.moveTo(x*(su?.97:1),a);t.quadraticCurveTo(x*(su?1:.95)+cu,(a+b)/2,x*(su?1.01:.87),b);t.stroke()}
 if(opz.labbraImg){const im=opz.labbraImg,w=.0465,h=.0225,k=Math.max(w/im.naturalWidth,h/im.naturalHeight),iw=im.naturalWidth*k,ih=im.naturalHeight*k;t.globalAlpha=.94;t.save();t.translate(0,-.042);t.scale(1,-1);t.drawImage(im,-iw/2,-ih/2,iw,ih);t.restore();t.globalAlpha=.35;t.strokeStyle="#3a0a14";t.lineWidth=.0007;t.stroke(lab.linea)}
 t.restore();t.globalAlpha=1;
 const tx=(c,srgb)=>{const x=new T.CanvasTexture(c);if(srgb)x.colorSpace=T.SRGBColorSpace;x.anisotropy=8;x.generateMipmaps=true;x.minFilter=T.LinearMipmapLinearFilter;return x};
 return{trucco:tx(ct,true),rilievo:tx(cr),tono:tx(cb)}}
function pathLabbra(){
 const p=new Path2D(),l=new Path2D();
 p.moveTo(-.0226,BOC);p.bezierCurveTo(-.0165,-.0372,-.0105,-.0321,-.0052,-.0311);p.bezierCurveTo(-.0032,-.0309,-.0014,-.0323,0,-.0326);p.bezierCurveTo(.0014,-.0323,.0032,-.0309,.0052,-.0311);p.bezierCurveTo(.0105,-.0321,.0165,-.0372,.0226,BOC);
 p.bezierCurveTo(.0175,-.0476,.0105,-.0529,0,-.0531);p.bezierCurveTo(-.0105,-.0529,-.0175,-.0476,-.0226,BOC);p.closePath();
 l.moveTo(-.0225,BOC);l.bezierCurveTo(-.012,-.0402,-.006,-.0398,0,-.0408);l.bezierCurveTo(.006,-.0398,.012,-.0402,.0225,BOC);return{tutto:p,linea:l}}
function scala(h,k){const n=parseInt(h.slice(1),16);return"#"+[n>>16,n>>8&255,n&255].map(v=>Math.round(cl(v*k,0,255)).toString(16).padStart(2,"0")).join("")}

// Grana ripetibile per il corpo: densità ben oltre gli 8K, perché si ripete decine di volte
let granaC=null,granaT=null;
function grana(){
 if(granaC)return granaC;const S=1024,[c,g]=tela(S),R=caso(5);g.fillStyle="rgb(128,128,128)";g.fillRect(0,0,S,S);g.lineCap="round";
 const gir=(x,y,f)=>{for(const a of[-S,0,S])for(const b of[-S,0,S])if(x+a>-40&&x+a<S+40&&y+b>-40&&y+b<S+40)f(x+a,y+b)};
 for(let i=0;i<5200;i++){const x=R()*S,y=R()*S,a=(R()<.5?.75:2.35)+(R()-.5)*.6,l=9+R()*26,w=.7+R()*1.3;g.strokeStyle="rgba("+(R()<.55?"92,92,92":"160,160,160")+","+(.2+R()*.3)+")";g.lineWidth=w;gir(x,y,(p,q)=>{g.beginPath();g.moveTo(p,q);g.lineTo(p+Math.cos(a)*l,q+Math.sin(a)*l);g.stroke()})}
 for(let i=0;i<2600;i++){const x=R()*S,y=R()*S,d=1.2+R()*2.3;g.fillStyle="rgba(58,58,58,"+(.2+R()*.4)+")";gir(x,y,(p,q)=>{g.beginPath();g.arc(p,q,d,0,7);g.fill()})}
 return granaC=c}

function tinteLabbra(col,gloss){return[col,scala(col,.52),scala(col,1.45),gloss?.62:.86]}

// Shader della pelle: diffusione rossa ai bordi dell'ombra, pori in rilievo, doppio riflesso
function pelle(T,mat0,tinta,V,chioma,mia){
 const m=new T.MeshPhysicalMaterial({map:mia?mia.t:mat0.map,color:new T.Color(tinta).multiplyScalar(1.17),roughness:.5,metalness:0,normalMap:mat0.normalMap||null,clearcoat:.12,clearcoatRoughness:.38,specularIntensity:.72,sheen:.22,sheenRoughness:.45,sheenColor:new T.Color("#ffb9a0"),ior:1.42});
 if(m.normalMap)m.normalScale.set(.35,.35);m.name="Skin";
 if(!granaT){granaT=new T.CanvasTexture(grana());granaT.wrapS=granaT.wrapT=T.RepeatWrapping;granaT.anisotropy=8}const gr=granaT;
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{uGr:{value:gr},uTr:{value:V.trucco},uRi:{value:V.rilievo},uTo:{value:V.tono},uLu:{value:mia&&mia.lucido||null},uLq:{value:mia&&mia.luce!=null?mia.luce:.6},uCh:{value:new T.Color(chioma||"#3a2418").multiplyScalar(.42)}});
  s.vertexShader="attribute vec3 aViso;attribute float aCute;varying float vCute;varying vec3 vViso;varying vec2 vPel;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvViso=aViso;vPel=uv;vCute=aCute;");
  s.fragmentShader="varying vec3 vViso;varying float vCute;uniform vec3 uCh;varying vec2 vPel;uniform sampler2D uGr,uTr,uRi,uTo;float gLiscio;\n#ifdef MIAL\nuniform sampler2D uLu;uniform float uLq;\n#endif\nfloat alto(vec2 p,vec2 q){return\n#ifdef MIAL\n(texture2D(uLu,p).r-.5)*.0011*(1.-vViso.z)+\n#endif\ntexture2D(uGr,p*46.).r*.0003+(texture2D(uRi,q).r-.5)*.0007*vViso.z;}\n"+s.fragmentShader
   .replace("#include <map_fragment>",`#include <map_fragment>
 { vec3 to=texture2D(uTo,vViso.xy).rgb*2.;float g=dot(diffuseColor.rgb,vec3(.33));
   // Il viso di partenza è troppo sbiancato: si riporta al tono del corpo
   diffuseColor.rgb=diffuse*mix(vec3(.8,.735,.7),sampledDiffuseColor.rgb*.94,.42);
#ifdef MIA
 vec3 miaC=texture2D(map,vPel*MIA).rgb;
#ifdef MIAT
 diffuseColor.rgb=diffuse*miaC*mix(vec3(1.),to,vViso.z);
#else
 diffuseColor.rgb=miaC;
#endif
#endif
#ifndef MIA
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*mix(vec3(.81,.755,.725),sampledDiffuseColor.rgb*.8,.42)*to,vViso.z);
#endif
   diffuseColor.rgb*=.93+.14*texture2D(uGr,vPel*5.3).r;
   vec4 tr=texture2D(uTr,vViso.xy);diffuseColor.rgb=mix(diffuseColor.rgb,tr.rgb,tr.a*vViso.z*step(.001,vViso.z));
   diffuseColor.rgb=mix(diffuseColor.rgb,uCh*(.7+.6*texture2D(uGr,vPel*14.).r),smoothstep(.1,.9,vCute+.5*(texture2D(uGr,vPel*21.).r-.5))*.94*step(.01,vCute)); }`)
   .replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor+.1*(texture2D(uGr,vPel*9.).r-.5),texture2D(uRi,vViso.xy).g*.98,vViso.z);\n#ifdef MIAL\n{float lu=texture2D(uLu,vPel).g-.353;roughnessFactor-=((.05+lu*1.15)*uLq*1.5+.04*uLq)*(1.-vViso.z)+.07*uLq*vViso.z;}\n#endif\nroughnessFactor=clamp(roughnessFactor,.12,.9);")
   .replace("#include <clearcoat_normal_fragment_maps>","#include <clearcoat_normal_fragment_maps>\n#ifdef MIAL\nclearcoatNormal=normalize(mix(clearcoatNormal,normal,.8));\n#endif")
   .replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 { vec3 p=-vViewPosition;vec3 sx=dFdx(p),sy=dFdy(p);float h=alto(vPel,vViso.xy);vec2 d=vec2(alto(vPel+dFdx(vPel),vViso.xy+dFdx(vViso.xy))-h,alto(vPel+dFdy(vPel),vViso.xy+dFdy(vViso.xy))-h);
   vec3 r1=cross(sy,normal),r2=cross(normal,sx);float de=dot(sx,r1);if(!gl_FrontFacing)de=-de;normal=normalize(abs(de)*normal-sign(de)*(d.x*r1+d.y*r2)); }`)
   .replace("#include <lights_physical_pars_fragment>",T.ShaderChunk.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );",`
 vec3 nLiscia=normalize(mix(geometryNormal,normalize(vNormal)*(gl_FrontFacing?1.:-1.),.6));float nl=dot(nLiscia,directLight.direction);
 vec3 wr=vec3(.44,.17,.09);vec3 sss=pow(clamp((vec3(nl)+wr)/(1.+wr),0.,1.),vec3(1.25))/(1.+wr*.45);
 reflectedLight.directDiffuse+=sss*directLight.color*BRDF_Lambert(material.diffuseColor);`))};
 if(mia){m.defines={...m.defines,MIA:(mia.motivo?mia.rip/10:1).toFixed(4)};if(mia.tinta)m.defines.MIAT=1;if(mia.lucido){m.defines.MIAL=1;m.clearcoat=.12+.5*(mia.luce==null?.6:mia.luce);m.clearcoatRoughness=.3}}
 m.customProgramCacheKey=()=>"pelle6"+(mia?1:0)+(mia&&mia.tinta?"t":"")+(mia&&mia.lucido?"l":"");return m}

// Coordinate del viso per ogni vertice, calcolate sulla forma neutra: restano giuste anche se cambi i lineamenti
function attributiViso(T,geo,F){
 const n=geo.attributes.position.count,a=new Float32Array(n*3),g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(F,3));g.setIndex(geo.index);g.computeVertexNormals();const N=g.attributes.normal;
 let top=-9;for(let i=1;i<F.length;i+=3)top=Math.max(top,F[i]);const cy=top-.125;
 let zf=-9;for(let i=0;i<n;i++)if(Math.abs(F[i*3]-0)<.01&&Math.abs(F[i*3+1]-cy)<.02)zf=Math.max(zf,F[i*3+2]);
 for(let i=0;i<n;i++){const x=F[i*3],y=F[i*3+1]-cy,z=F[i*3+2],nz=N.getZ(i);a[i*3]=cl((x-CX)/LATO+.5,0,1);a[i*3+1]=cl((y-CY)/LATO+.5,0,1);
  a[i*3+2]=lis(.02,.4,nz+.1)*lis(zf-.105,zf-.07,z)*lis(-.082,-.066,y-Math.max(0,.012-Math.abs(x))*.2)*(1-lis(.076,.094,y))*(1-lis(.066,.082,Math.abs(x)))}
 // Cuoio capelluto: si tinge come i capelli, così sotto alle acconciature raccolte non si vede pelle nuda
 const h=new Float32Array(n);for(let i=0;i<n;i++){const x=F[i*3],y=F[i*3+1]-cy,z=F[i*3+2],r=Math.hypot(x/.0705,(y-.018)/.0625),ax=Math.abs(x);
  h[i]=Math.max(lis(.97,1.09,r)*lis(.0,.014,y)*(1-lis(.064,.071,ax)*(1-lis(.034,.05,y))),lis(zf-.095,zf-.115,z)*lis(-.07,-.05,y)*(1-lis(.062,.069,ax)))}
 const o=new T.BufferAttribute(a,3);o.cute=new T.BufferAttribute(h,1);return o}

// ---------- Geometria più fitta: ogni triangolo diventa quattro, arrotondato sulle normali ----------
function fitta(T,geo){
 const ix=geo.index;if(!ix)return geo;const P=geo.attributes.position,N=geo.attributes.normal,n=P.count,I=ix.array,mp=new Map(),nuovi=[],o=new Uint32Array(I.length*4);
 const med=(a,b)=>{const k=a<b?a*n+b:b*n+a;let q=mp.get(k);if(q===undefined){q=n+nuovi.length/2;nuovi.push(a,b);mp.set(k,q)}return q};
 for(let t=0;t<I.length;t+=3){const [a,b,c]=[I[t],I[t+1],I[t+2]],x=med(a,b),y=med(b,c),z=med(c,a);o.set([a,x,z,x,b,y,z,y,c,x,y,z],t*4)}
 const g=new T.BufferGeometry(),tot=n+nuovi.length/2;g.setIndex(new T.BufferAttribute(o,1));
 for(const k in geo.attributes){const A=geo.attributes[k],s=A.itemSize;
  if(k==="skinIndex"||k==="skinWeight")continue;
  const v=new Float32Array(tot*s);for(let i=0;i<n;i++)for(let c=0;c<s;c++)v[i*s+c]=A.getComponent(i,c);
  for(let i=n;i<tot;i++){const a=nuovi[(i-n)*2],b=nuovi[(i-n)*2+1];for(let c=0;c<s;c++)v[i*s+c]=(v[a*s+c]+v[b*s+c])/2;
   if(k==="normal"){const l=Math.hypot(v[i*3],v[i*3+1],v[i*3+2])||1;v[i*3]/=l;v[i*3+1]/=l;v[i*3+2]/=l}
   if(k==="position"){const na=[N.getX(a),N.getY(a),N.getZ(a)],nb=[N.getX(b),N.getY(b),N.getZ(b)],m=[v[i*3],v[i*3+1],v[i*3+2]];let da=0,dq=0;for(let c=0;c<3;c++){da+=(m[c]-v[a*3+c])*na[c];dq+=(m[c]-v[b*3+c])*nb[c]}
    if(na[0]*nb[0]+na[1]*nb[1]+na[2]*nb[2]>.35)for(let c=0;c<3;c++)v[i*3+c]=m[c]-.36*(da*na[c]+dq*nb[c])}}
  g.setAttribute(k,new T.BufferAttribute(v,s))}
 const J=geo.attributes.skinIndex,W=geo.attributes.skinWeight;if(J){const j=new Uint16Array(tot*4),w=new Float32Array(tot*4);
  for(let i=0;i<n;i++)for(let c=0;c<4;c++){j[i*4+c]=J.getComponent(i,c);w[i*4+c]=W.getComponent(i,c)}
  const pi=new Int32Array(8),pw=new Float32Array(8);for(let i=n;i<tot;i++){let u=0;for(const q of[nuovi[(i-n)*2],nuovi[(i-n)*2+1]])for(let c=0;c<4;c++){const y=w[q*4+c];if(!y)continue;const x=j[q*4+c];let k=0;while(k<u&&pi[k]!==x)k++;if(k===u){pi[u]=x;pw[u++]=y/2}else pw[k]+=y/2}
   let s=0;for(let c=0;c<4&&c<u;c++){let b=c;for(let k=c+1;k<u;k++)if(pw[k]>pw[b])b=k;[pi[c],pi[b]]=[pi[b],pi[c]];[pw[c],pw[b]]=[pw[b],pw[c]];j[i*4+c]=pi[c];w[i*4+c]=pw[c];s+=pw[c]}for(let c=0;c<4;c++)w[i*4+c]/=s||1}
  g.setAttribute("skinIndex",new T.BufferAttribute(j,4));g.setAttribute("skinWeight",new T.BufferAttribute(w,4))}
 const mo=geo.morphAttributes.position;if(mo){g.morphAttributes.position=mo.map(A=>{const v=new Float32Array(tot*3);for(let i=0;i<n;i++)for(let c=0;c<3;c++)v[i*3+c]=A.getComponent(i,c);for(let i=n;i<tot;i++)for(let c=0;c<3;c++)v[i*3+c]=(v[nuovi[(i-n)*2]*3+c]+v[nuovi[(i-n)*2+1]*3+c])/2;return new T.BufferAttribute(v,3)});g.morphTargetsRelative=geo.morphTargetsRelative}
 return g}

// ---------- Materiali dei personaggi importati ----------
// Si parte dalle texture del file; qui la pelle diventa morbida, i capelli sfumano ai bordi, le calze velano
const SSS=T=>T.ShaderChunk.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );",`
 vec3 nLiscia=normalize(mix(geometryNormal,normalize(vNormal)*(gl_FrontFacing?1.:-1.),.6));float nl=dot(nLiscia,directLight.direction);
 vec3 wr=vec3(.44,.17,.09);vec3 sss=pow(clamp((vec3(nl)+wr)/(1.+wr),0.,1.),vec3(1.25))/(1.+wr*.45);
 reflectedLight.directDiffuse+=sss*directLight.color*BRDF_Lambert(material.diffuseColor);`);
function vesti3(T,ogg){
 const mesh=[];ogg.traverse(b=>{if(b.isMesh)mesh.push(b)});
 if(!granaT){granaT=new T.CanvasTexture(grana());granaT.wrapS=granaT.wrapT=T.RepeatWrapping;granaT.anisotropy=8}
 const base=(v,o)=>{const m=new T.MeshPhysicalMaterial({map:v.map,color:v.color,normalMap:v.normalMap||null,roughnessMap:v.roughnessMap||null,metalnessMap:null,roughness:v.roughness===undefined?.6:v.roughness,metalness:0,side:v.side,transparent:v.transparent,alphaTest:v.alphaTest,opacity:v.opacity,...o});if(v.normalScale)m.normalScale.copy(v.normalScale);m.name=v.name;return m};
 const cura=(b,v)=>{
  ["map","normalMap","roughnessMap"].forEach(k=>{if(v[k])v[k].anisotropy=16});const n=((v.name||"")+" "+(b.name||"")).toLowerCase(),nm=(v.name||b.name||"").toLowerCase();
  if(/body|skin|pelle|corpo|face|head(?!band)/.test(nm)&&v.map){
   const m=base(v,{clearcoat:.1,clearcoatRoughness:.4,specularIntensity:.75,sheen:.2,sheenRoughness:.45,sheenColor:new T.Color("#ffb9a0"),ior:1.42}),gr=granaT;
   m.onBeforeCompile=s=>{s.uniforms.uGr={value:gr};s.vertexShader="varying vec2 vPel;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvPel=uv;");
    s.fragmentShader="varying vec2 vPel;uniform sampler2D uGr;\n"+s.fragmentShader.replace("#include <normal_fragment_maps>","#include <normal_fragment_maps>\n{vec3 p=-vViewPosition;vec3 sx=dFdx(p),sy=dFdy(p);float h=texture2D(uGr,vPel*46.).r*.00026;vec2 d=vec2(texture2D(uGr,(vPel+dFdx(vPel))*46.).r*.00026-h,texture2D(uGr,(vPel+dFdy(vPel))*46.).r*.00026-h);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float de=dot(sx,r1);if(!gl_FrontFacing)de=-de;normal=normalize(abs(de)*normal-sign(de)*(d.x*r1+d.y*r2));}")
     .replace("#include <lights_physical_pars_fragment>",SSS(T))};
   m.customProgramCacheKey=()=>"pelleMia";return m}
  if(/stocking|tights|calz|collant|nylon/.test(n)&&(v.transparent||v.alphaTest)){
   const m=base(v,{transparent:true,alphaTest:.02,depthWrite:true,side:T.FrontSide,sheen:.25,sheenRoughness:.35,sheenColor:new T.Color("#ffffff").multiplyScalar(.35)});
   m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>","{float nv=abs(dot(normalize(normal),normalize(vViewPosition)));diffuseColor.a=min(1.,diffuseColor.a*(1.+.9*pow(1.-nv,2.)));}\n#include <opaque_fragment>")};m.customProgramCacheKey=()=>"calzaMia";return m}
  if(/hair|capell|\bcap\b|ponytail|bangs|fringe/.test(nm)){v.userData.doppio=true;return base(v,{transparent:false,alphaTest:.55,side:T.DoubleSide,roughness:.46,anisotropy:.75,anisotropyRotation:Math.PI/2,specularIntensity:.55,envMapIntensity:.5})}
  if(/lash|brow|ciglia/.test(nm)){v.transparent=true;v.depthWrite=false;v.alphaTest=.02;v.side=T.DoubleSide;b.castShadow=false;return v}
  if(/glass|cornea|eyewet|tear/.test(nm)){const m=new T.MeshPhysicalMaterial({color:"#000000",transparent:true,blending:T.AdditiveBlending,roughness:.07,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:2,depthWrite:false});m.name=v.name;b.castShadow=false;return m}
  if(/eye|occhi|iris|sclera/.test(nm)){b.castShadow=false;b.receiveShadow=false;v.roughness=Math.min(.35,v.roughness===undefined?1:v.roughness);v.roughnessMap=null;v.needsUpdate=true;return v}
  if(v.isMeshStandardMaterial&&!v.isMeshPhysicalMaterial&&v.map&&!v.metalnessMap&&!v.metalness)return base(v,{sheen:.3,sheenRoughness:.55,sheenColor:new T.Color("#ffffff").multiplyScalar(.4)});
  return v};
 mesh.forEach(b=>{if(Array.isArray(b.material)){b.material=b.material.map(v=>cura(b,v));return}const v=b.material;b.material=cura(b,v);
  // Capelli in due passate: ciocche piene davanti, punte sfumate dopo
  if(v.userData.doppio){const m2=b.material.clone();m2.transparent=true;m2.alphaTest=.03;m2.depthWrite=false;m2.specularIntensity=.12;m2.envMapIntensity=.15;m2.anisotropy=0;m2.roughness=.85;const c=b.isSkinnedMesh?new T.SkinnedMesh(b.geometry,m2):new T.Mesh(b.geometry,m2);c.name=b.name+"_punte";c.position.copy(b.position);c.quaternion.copy(b.quaternion);c.scale.copy(b.scale);if(b.isSkinnedMesh)c.bind(b.skeleton,b.bindMatrix);if(b.morphTargetInfluences)c.morphTargetInfluences=b.morphTargetInfluences;c.frustumCulled=false;c.renderOrder=3;c.receiveShadow=true;b.parent.add(c)}})}

// ---------- Capelli ----------
// Riflesso lungo il filo (Kajiya-Kay), con due lobi e radici più scure
const KK=`
 vec3 tg=normalize(vTan);float tl=dot(tg,directLight.direction),sl=sqrt(max(0.,1.-tl*tl));vec3 hh=normalize(directLight.direction+geometryViewDir);
 vec3 t1=normalize(tg+geometryNormal*(-.09+vCas*.1)),t2=normalize(tg+geometryNormal*(.13+vCas*.12));float h1=dot(t1,hh),h2=dot(t2,hh);
 float om=smoothstep(-.35,.55,dot(geometryNormal,directLight.direction));
 vec3 sp=vec3(.095)*pow(sqrt(max(0.,1.-h1*h1)),150.)+material.diffuseColor*.72*pow(sqrt(max(0.,1.-h2*h2)),34.);
 float fr=smoothstep(-.05,.55,dot(geometryNormal,directLight.direction));
 reflectedLight.directDiffuse+=directLight.color*om*(.35+.65*sl)*BRDF_Lambert(material.diffuseColor);
 reflectedLight.directSpecular+=directLight.color*fr*sp*(.35+.65*vLun);`;
function luceCapelli(T,s,f=1){s.fragmentShader=s.fragmentShader.replace("#include <lights_physical_pars_fragment>",T.ShaderChunk.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );",KK.replace("directSpecular+=","directSpecular+="+f.toFixed(2)+"*")).replace("reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );","").replace("reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );",""))}
function capelliBase(T,m0,col,mia){
 const m=new T.MeshStandardMaterial({map:m0.map,color:new T.Color(col).multiplyScalar(1.15),roughness:.62,metalness:0,side:T.DoubleSide,alphaTest:.62,envMapIntensity:.3});
 m.onBeforeCompile=s=>{if(mia)s.uniforms.uMia={value:mia};s.vertexShader="varying float vLun,vCas;varying vec3 vTan;\nattribute vec3 aFilo;\n"+s.vertexShader.replace("#include <defaultnormal_vertex>","#include <defaultnormal_vertex>\nvLun=uv.y;vCas=fract(sin(floor(uv.x*170.)*12.9)*43758.5)-.5;{vec3 f=aFilo;\n#ifdef USE_SKINNING\nf=vec4(skinMatrix*vec4(f,0.)).xyz;\n#endif\nvTan=normalize(normalMatrix*f+vec3(0.,1e-5,0.));}");
  s.fragmentShader=(mia?"uniform sampler2D uMia;\n":"")+"varying float vLun,vCas;varying vec3 vTan;\n"+s.fragmentShader.replace("#include <map_fragment>","#include <map_fragment>\n"+(mia?"diffuseColor.rgb=texture2D(uMia,vec2(fract(vCas+.5),1.-vLun)).rgb;":"")+"diffuseColor.rgb*=.34+.3*smoothstep(0.,.35,vLun);");luceCapelli(T,s,.18)};
 m.customProgramCacheKey=()=>"cap5"+(mia?1:0);return m}
// La calotta dei capelli segue la testa: niente spigoli sul profilo
function tonda(T,geo){
 const P=geo.attributes.position,n=P.count;let su=-9;for(let i=0;i<n;i++)su=Math.max(su,P.getY(i));const cy=su-.098,l=[];let cz=0,m=0;for(let i=0;i<n;i++)if(P.getY(i)>su-.06){cz+=P.getZ(i);m++}cz/=m||1;
 for(let i=0;i<n;i++){const x=P.getX(i),y=P.getY(i)-cy,z=P.getZ(i)-cz,r=Math.hypot(x,y,z);if(y>-.03)l.push([i,x/r,y/r,z/r,r])}if(l.length>6000)return;
 const nuovi=l.map(a=>{const p=lis(-.005,.05,a[2]*a[4]);if(p<.01)return a[4];let s=0,t=0;for(const b of l){const c=a[1]*b[1]+a[2]*b[2]+a[3]*b[3];if(c<.8)continue;const w=Math.exp((c-1)*42);s+=w*b[4];t+=w}return a[4]+(s/t+.0008-a[4])*p*.85});
 l.forEach((a,k)=>P.setXYZ(a[0],a[1]*nuovi[k],cy+a[2]*nuovi[k],cz+a[3]*nuovi[k]));P.needsUpdate=true;geo.computeVertexNormals()}
// Direzione delle ciocche sulla rete: verso le punte, dalla mappa
function direzione(T,geo){
 const P=geo.attributes.position,U=geo.attributes.uv,n=P.count,a=new Float32Array(n*3),I=geo.index.array;
 for(let t=0;t<I.length;t+=3){const [i,j,k]=[I[t],I[t+1],I[t+2]],u1=U.getX(j)-U.getX(i),v1=U.getY(j)-U.getY(i),u2=U.getX(k)-U.getX(i),v2=U.getY(k)-U.getY(i),d=u1*v2-u2*v1;if(Math.abs(d)<1e-12)continue;
  const f=c=>((P.getComponent(k,c)-P.getComponent(i,c))*u1-(P.getComponent(j,c)-P.getComponent(i,c))*u2)/d,x=[f(0),f(1),f(2)],l=Math.hypot(...x)||1;for(const q of[i,j,k])for(let c=0;c<3;c++)a[q*3+c]-=x[c]/l}
 return new T.BufferAttribute(a,3)}
// Migliaia di fili veri: ognuno parte dalla radice e segue la pettinatura punto per punto, come un nastro sottile rivolto a chi guarda
function fili(T,geo,mat,col,quanti,seme=3){
 const P=geo.attributes.position,U=geo.attributes.uv,N=geo.attributes.normal,D=geo.attributes.aFilo,J=geo.attributes.skinIndex,W=geo.attributes.skinWeight,I=geo.index.array,n=P.count,R=caso(seme),ma=new Map(),ge=new Int32Array(n);
 for(let i=0;i<n;i++){const k=[P.getX(i),P.getY(i),P.getZ(i)].map(x=>Math.round(x*4e3)).join();if(!ma.has(k))ma.set(k,ma.size);ge[i]=ma.get(k)}
 const G=ma.size,p=new Float32Array(G*3),d=new Float32Array(G*3),q=new Float32Array(G*3),pr=new Int32Array(G),op=new Float32Array(G),vi=[...Array(G)].map(()=>new Set());
 let al=null,S=512;try{const [c,g]=tela(S);g.drawImage(mat.map.image,0,0,S,S);al=g.getImageData(0,0,S,S).data}catch(e){}
 for(let i=0;i<n;i++){const g=ge[i];pr[g]=i;for(let c=0;c<3;c++){p[g*3+c]=P.getComponent(i,c);d[g*3+c]-=D.getComponent(i,c);q[g*3+c]+=N.getComponent(i,c)}const u=((U.getX(i)%1)+1)%1,v=((U.getY(i)%1)+1)%1;op[g]=Math.max(op[g],al?al[(Math.min(S-1,Math.floor((mat.map.flipY?1-v:v)*S))*S+Math.min(S-1,Math.floor(u*S)))*4+3]/255:1)}
 for(let k=0;k<G;k++)for(const a of[d,q]){const l=Math.hypot(a[k*3],a[k*3+1],a[k*3+2])||1;for(let c=0;c<3;c++)a[k*3+c]/=l}
 for(let t=0;t<I.length;t+=3){const a=ge[I[t]],b=ge[I[t+1]],c=ge[I[t+2]];if(a!==b){vi[a].add(b);vi[b].add(a)}if(b!==c){vi[b].add(c);vi[c].add(b)}if(a!==c){vi[a].add(c);vi[c].add(a)}}
 let alto0=-9;for(let k=0;k<G;k++)alto0=Math.max(alto0,p[k*3+1]);alto0-=.13;
 // Per ogni punto, i due vicini migliori verso le punte e verso le radici
 const giu=new Int32Array(G*2).fill(-1),su=new Int32Array(G*2).fill(-1);
 for(let k=0;k<G;k++){const l=[...vi[k]].map(e=>{const x=p[e*3]-p[k*3],y=p[e*3+1]-p[k*3+1],z=p[e*3+2]-p[k*3+2];return[(x*d[k*3]+y*d[k*3+1]+z*d[k*3+2])/(Math.hypot(x,y,z)||1),e]}).sort((a,b)=>b[0]-a[0]);l.slice(0,2).forEach((x,c)=>{if(x[0]>.62)giu[k*2+c]=x[1]});l.slice(-2).reverse().forEach((x,c)=>{if(x[0]<-.62)su[k*2+c]=x[1]})}
 const pos=[],tan=[],nor=[],inf=[],ji=[],jw=[],ind=[],SEG=22,via=(m,k)=>{const a=m[k*2],b=m[k*2+1];return b>=0&&R()<.35?b:a};
 let fatti=0,prove=0;while(fatti<quanti&&prove<quanti*4){prove++;
  let k=Math.floor(R()*G);if(op[k]<.45||Math.abs(p[k*3])<.0004)continue;const ls=p[k*3]>0?1:-1;const visti=new Set([k]),c=[k];let e=k;
  for(let s=0;s<160;s++){e=via(su,e);if(e<0||visti.has(e)||op[e]<.3||p[e*3]*ls<-.0005&&p[e*3+1]>alto0)break;visti.add(e);c.unshift(e)}e=k;
  for(let s=0;s<260;s++){e=via(giu,e);if(e<0||visti.has(e)||op[e]<.12)break;visti.add(e);c.push(e)}
  if(c.length<9)continue;
  // Percorso lisciato e ricampionato a passo costante
  const X=c.map(g=>[p[g*3],p[g*3+1],p[g*3+2]]);for(let s=0;s<3;s++)for(let i=1;i<X.length-1;i++)for(let z=0;z<3;z++)X[i][z]=(X[i-1][z]+2*X[i][z]+X[i+1][z])/4;
  const L=[0];for(let i=1;i<X.length;i++)L.push(L[i-1]+Math.hypot(X[i][0]-X[i-1][0],X[i][1]-X[i-1][1],X[i][2]-X[i-1][2]));const tot=L[L.length-1];if(tot<.05)continue;
  const fin=tot*(.8+R()*.2),fuori=.0004+Math.pow(R(),4)*.0042,lat=(R()-.5)*.009,on=(R()-.5)*.0046,fr=5+R()*9,fa=R()*6.28,larg=.00008+R()*.0001,cs=R()-.5,base=pos.length/3,pt=[];let h=0;
  for(let s=0;s<=SEG;s++){const f=s/SEG,l=fin*f;while(h<L.length-2&&L[h+1]<l)h++;const m=cl((l-L[h])/((L[h+1]-L[h])||1),0,1),g=c[h],b=c[h+1],nx=q[g*3]*(1-m)+q[b*3]*m,ny=q[g*3+1]*(1-m)+q[b*3+1]*m,nz=q[g*3+2]*(1-m)+q[b*3+2]*m,ex=d[g*3],ey=d[g*3+1],ez=d[g*3+2],lx=ny*ez-nz*ey,ly=nz*ex-nx*ez,lz=nx*ey-ny*ex,a=.0012+.0016*(1-lis(.12,.4,f))+.0016*lis(alto0+.05,alto0+.11,p[g*3+1])+fuori*lis(0,.25,f)+on*Math.sin(f*fr+fa)*f*.6,o=lat*(.35+.65*lis(0,.2,f))+on*Math.cos(f*fr*.7+fa)*f;
   pt.push([X[h][0]*(1-m)+X[h+1][0]*m+nx*a+lx*o,X[h][1]*(1-m)+X[h+1][1]*m+ny*a+ly*o,X[h][2]*(1-m)+X[h+1][2]*m+nz*a+lz*o,nx,ny,nz,pr[g],f])}
  for(let s=0;s<2;s++)for(let i=1;i<SEG;i++)for(let z=0;z<3;z++)pt[i][z]=(pt[i-1][z]+2*pt[i][z]+pt[i+1][z])/4;
  pt.forEach((x,s)=>{const A=pt[Math.max(0,s-1)],B=pt[Math.min(SEG,s+1)],t=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],l=Math.hypot(...t)||1;for(const lt of[-1,1]){pos.push(x[0],x[1],x[2]);tan.push(t[0]/l,t[1]/l,t[2]/l);nor.push(x[3],x[4],x[5]);inf.push(lt*larg*(1-.75*lis(.6,1,s/SEG)),x[7],cs);if(J)for(let z=0;z<4;z++){ji.push(J.getComponent(x[6],z));jw.push(W.getComponent(x[6],z))}}
   if(s<SEG){const z=base+s*2;ind.push(z,z+1,z+2,z+2,z+1,z+3)}});fatti++}
 const g=new T.BufferGeometry(),f=(k,a,s)=>g.setAttribute(k,new T.Float32BufferAttribute(a,s));f("position",pos,3);f("aFilo",tan,3);f("normal",nor,3);f("aInf",inf,3);if(J){g.setAttribute("skinIndex",new T.Uint16BufferAttribute(ji,4));f("skinWeight",jw,4)}g.setIndex(ind);
 return[g]}
function filoMat(T,col,mia){
 const m=new T.MeshStandardMaterial({color:new T.Color(col).multiplyScalar(1.05),roughness:.6,side:T.DoubleSide,envMapIntensity:.3});const px={value:.0005};m.userData.px=px;
 m.onBeforeCompile=s=>{s.uniforms.uPx=px;if(mia)s.uniforms.uMia={value:mia};s.vertexShader="uniform float uPx;attribute vec3 aFilo,aInf;varying float vLun,vCas,vBor,vPieno;varying vec3 vTan;\n"+s.vertexShader.replace("#include <defaultnormal_vertex>","#include <defaultnormal_vertex>\nvLun=aInf.y;vCas=aInf.z;vBor=sign(aInf.x);{vec3 f=aFilo;\n#ifdef USE_SKINNING\nf=vec4(skinMatrix*vec4(f,0.)).xyz;\n#endif\nvTan=normalize(normalMatrix*f);}")
   .replace("#include <project_vertex>","#include <project_vertex>\n{vec3 la=normalize(cross(vTan,normalize(mvPosition.xyz)));float mi=-mvPosition.z*uPx;vPieno=clamp(abs(aInf.x)/mi*1.7,.1,1.);mvPosition.xyz+=la*sign(aInf.x)*(fract(aInf.z*91.7+.5)<=vPieno?max(abs(aInf.x),mi):0.);gl_Position=projectionMatrix*mvPosition;}");
  s.fragmentShader=(mia?"uniform sampler2D uMia;\n":"")+"varying float vLun,vCas,vBor,vPieno;varying vec3 vTan;\n"+s.fragmentShader.replace("#include <map_fragment>",(mia?"diffuseColor.rgb=texture2D(uMia,vec2(fract(vCas*97.3+.5),1.-vLun)).rgb;":"")+"diffuseColor.rgb*="+(mia?".94+.2*vCas":"(.6+.45*smoothstep(0.,.25,vLun)+.22*smoothstep(.6,1.,vLun))*(1.+vCas*.8)")+";").replace("#include <alphatest_fragment>","if(diffuseColor.a<.03)discard;").replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection=1.;");
  s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;");luceCapelli(T,s)};
 m.customProgramCacheKey=()=>"filo6"+(mia?1:0);return m}

// Occhi umidi e profondi
// Iride tua: l'immagine si stende sul disco, un occhio alla volta
function uvIride(T,g){const p=g.attributes.position,b=[[9,-9,9,-9],[9,-9,9,-9]];for(let i=0;i<p.count;i++){const q=b[p.getX(i)>0?0:1],x=p.getX(i),y=p.getY(i);q[0]=Math.min(q[0],x);q[1]=Math.max(q[1],x);q[2]=Math.min(q[2],y);q[3]=Math.max(q[3],y)}const u=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){const q=b[p.getX(i)>0?0:1];u[i*2]=(p.getX(i)-q[0])/(q[1]-q[0]);u[i*2+1]=(p.getY(i)-q[2])/(q[3]-q[2])}g.setAttribute("uv",new T.BufferAttribute(u,2))}
function occhi(T,mat,irs,mia){
 const n=(mat.name||"").toLowerCase();
 if(n==="iris"&&mia){mat.map=mia;mat.color.set("#ffffff");mat.roughness=.25;mat.needsUpdate=true}
 else if(n==="iris"){mat.color.set(irs||"#7b5a3a").multiplyScalar(1.5);mat.roughness=.25}
 else if(n==="eye"){mat.color.set("#efe6e2").multiplyScalar(1.45);mat.roughness=.3}
 else if(n==="cornea"){const m=new T.MeshPhysicalMaterial({color:"#000000",transparent:true,blending:T.AdditiveBlending,roughness:.07,metalness:0,clearcoat:1,clearcoatRoughness:.09,envMapIntensity:2.2,depthWrite:false});m.name=mat.name;return m}
 else if(n==="eyelash"){mat.color.set("#0d0808");mat.alphaTest=.04;mat.transparent=true;mat.depthWrite=false;mat.side=T.DoubleSide}
 return mat}

// ---------- Effetti finali: luce diffusa, antialias ----------
let pezzi=null;
async function effetti(T,v="three@0.180.0"){
 if(pezzi)return pezzi;
 const nomi=["EffectComposer","RenderPass","UnrealBloomPass","OutputPass"];
 for(const b of["https://cdn.jsdelivr.net/npm/"+v+"/examples/jsm/postprocessing/","https://esm.sh/"+v+"/examples/jsm/postprocessing/"])try{const m=await Promise.all(nomi.map(n=>import(b+n+".js"+(b.includes("jsdelivr")?"/+esm":""))));pezzi=Object.assign({},...m.map((x,i)=>({[nomi[i]]:x[nomi[i]]})));return pezzi}catch(e){}
 return null}
function catena(T,E,r,scena,camera){
 const rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4}),c=new E.EffectComposer(r,rt),bl=new E.UnrealBloomPass(new T.Vector2(4,4),.16,.55,.86);
 // Un solo pixel non valido, nel bagliore, annerirebbe tutta l'immagine: si ripulisce prima
 const hp=bl.materialHighPassFilter;if(hp)hp.fragmentShader=hp.fragmentShader.replace("vec4 texel = texture2D( tDiffuse, vUv );","vec4 texel = texture2D( tDiffuse, vUv );if(!(texel.r>=0.&&texel.g>=0.&&texel.b>=0.))texel=vec4(0.,0.,0.,1.);texel.rgb=min(texel.rgb,vec3(6.));");
 c.addPass(new E.RenderPass(scena,camera));c.addPass(bl);c.addPass(new E.OutputPass());
 return{misura(w,h,p){c.setPixelRatio(p);c.setSize(w,h)},disegna(){c.render()},via(){c.passes.forEach(p=>p.dispose&&p.dispose());rt.dispose();c.dispose()}}}

window.MATERIA={LIV,tonda,vesti3,uvIride,viso,pelle,attributiViso,fitta,capelliBase,direzione,fili,filoMat,occhi,effetti,catena,tinteLabbra,scala};
})();
