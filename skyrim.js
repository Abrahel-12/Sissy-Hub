/* Pelle di Skyrim: prende la texture del corpo femminile del gioco e la ridisegna sul foglio della pelle del sito.
   Tutto avviene nel browser. skyrim-mappa.bin contiene solo coordinate: dove leggere, sul foglio di Skyrim, ogni punto del corpo del sito. */
(()=>{
const U=900,M=1024,GLB="https://raw.githubusercontent.com/kblood/CharacterCreator/master/output/base_body.glb";
// Zone rese uniformi, in novecentesimi del foglio
// Il foglio esiste in due versioni, UNP e CBBE: stessi contorni, ma seno, ombelico, caviglie e un ritaglio in basso cambiano posto
const SENO=[[[384,611,28],[515,611,28]],[[382,631,34],[517,631,34]]],OMB=[738,753];
const ZONE=t=>[...SENO[t].map(z=>["c",...z]),["r",0,536,72,28],["r",828,536,72,28],["r",242,4,24,50],["r",634,4,24,50],["p",391,842,509,842,484,900,416,900],["p",411,0,489,0,504,87,464,169,436,169,396,87]];
const GR=[400,655,74],GT=[362.5,285.6,175.8,142.8];

// ---------- Lettura dei file ----------
const leggi=async f=>new DataView(await f.arrayBuffer());
function dds(d){
 if(d.byteLength<128||d.getUint32(0,true)!==0x20534444)return null;
 const u=o=>d.getUint32(o,true),h=u(12),w=u(16),mip=Math.max(1,u(28)),cc=String.fromCharCode(d.getUint8(84),d.getUint8(85),d.getUint8(86),d.getUint8(87));let tipo=null,off=128,x=0;
 if(!w||!h||w>16384||h>16384)throw new Error("il file .dds non è leggibile");
 if(cc==="DX10"){x=u(128);off=148;tipo={70:"dxt1",71:"dxt1",72:"dxt1",73:"dxt3",74:"dxt3",75:"dxt3",76:"dxt5",77:"dxt5",78:"dxt5",97:"bc7",98:"bc7",99:"bc7",27:"rgba",28:"rgba",29:"rgba",87:"bgra",88:"bgra",90:"bgra",91:"bgra",93:"bgra"}[x]}
 else tipo={DXT1:"dxt1",DXT3:"dxt3",DXT5:"dxt5"}[cc]||(u(80)&0x40&&u(88)===32?(u(92)===0xff0000?"bgra":u(92)===0xff?"rgba":null):null);
 if(!tipo)throw new Error("questo tipo di .dds non è supportato: esportalo in PNG");
 const lv=[];let a=w,b=h,o=off;for(let i=0;i<mip;i++){const n=tipo==="rgba"||tipo==="bgra"?a*b*4:Math.max(1,a+3>>2)*Math.max(1,b+3>>2)*(tipo==="dxt1"?8:16);if(o+n>d.byteLength)break;lv.push({w:a,h:b,o,n});o+=n;if(a===1&&b===1)break;a=Math.max(1,a>>1);b=Math.max(1,b>>1)}
 if(!lv.length)throw new Error("il file .dds è incompleto");
 return{tipo,w,h,lv,d}}
const immagine=f=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{URL.revokeObjectURL(u);ok(i)};i.onerror=()=>{URL.revokeObjectURL(u);no(new Error("non è un'immagine leggibile"))};i.src=u});
let mappaP;
async function mappa(){
 const r=await fetch("skyrim-mappa.bin?v=1");if(!r.ok)throw new Error("la mappa del corpo non si scarica");
 if(typeof DecompressionStream==="undefined")throw new Error("serve un browser più recente");
 const b=new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),N=M*M;let o=0;
 if(b.length!==N*29)throw new Error("la mappa del corpo è incompleta");
 const due=()=>{const a=new Float32Array(N);for(let y=0;y<M;y++){let v=0;for(let x=0;x<M;x++){const i=y*M+x,z=b[o+i]<<8|b[o+N+i];v=v+(z&1?-(z+1>>1):z>>1)&65535;a[i]=v/64}}o+=2*N;return a},uno=()=>{const a=b.subarray(o,o+N);o+=N;return a};
 const xy=new Float32Array(N*2*5),w=new Uint8Array(N*4*5);
 for(let k=0;k<5;k++){const X=due(),Y=due(),W=uno();for(let i=0;i<N;i++){const j=(k*N+i)*2;xy[j]=X[i];xy[j+1]=Y[i];w[(k*N+i)*4]=W[i]}}
 const al=new Uint8Array(N*4);for(let c=0;c<4;c++){const a=uno();for(let i=0;i<N;i++)al[i*4+c]=a[i]} // pelle del sito, grana, testa, dentro il foglio
 return{xy,w,al}}
// La pelle neutra di base (MakeHuman, CC0) per mani, piedi e testa
let baseP;
async function base(){
 const b=await(await fetch(GLB)).arrayBuffer(),d=new DataView(b),n=d.getUint32(12,true),J=JSON.parse(new TextDecoder().decode(new Uint8Array(b,20,n))),m=J.materials.find(x=>/skin/i.test(x.name)&&x.pbrMetallicRoughness&&x.pbrMetallicRoughness.baseColorTexture);
 const im=J.images[J.textures[m.pbrMetallicRoughness.baseColorTexture.index].source],v=J.bufferViews[im.bufferView];return immagine(new Blob([new Uint8Array(b,28+n+(v.byteOffset||0),v.byteLength)],{type:im.mimeType}))}

// ---------- Conti in piccolo ----------
function sfoca(a,W,H,s){ // tre medie mobili valgono una sfocatura gaussiana
 const r=Math.max(1,Math.round((Math.sqrt(4*s*s+1)-1)/2)),q=1/(2*r+1);let A=a,B=new Float32Array(a.length);
 for(let g=0;g<3;g++){const C=new Float32Array(a.length);
  for(let y=0;y<H;y++){let t=0;const o=y*W;for(let i=-r;i<=r;i++)t+=A[o+Math.min(W-1,Math.max(0,i))];for(let x=0;x<W;x++){B[o+x]=t*q;t+=A[o+Math.min(W-1,x+r+1)]-A[o+Math.max(0,x-r)]}}
  for(let x=0;x<W;x++){let t=0;for(let i=-r;i<=r;i++)t+=B[Math.min(H-1,Math.max(0,i))*W+x];for(let y=0;y<H;y++){C[y*W+x]=t*q;t+=B[Math.min(H-1,y+r+1)*W+x]-B[Math.max(0,y-r)*W+x]}}
  A=C}
 return A}
function maschera(tipo){const c=document.createElement("canvas");c.width=c.height=U;const g=c.getContext("2d",{willReadFrequently:true});g.fillStyle="#fff";
 for(const z of ZONE(tipo)){g.beginPath();if(z[0]==="r")g.rect(z[1],z[2],z[3],z[4]);else if(z[0]==="c")g.arc(z[1],z[2],z[3],0,7);else for(let i=1;i<z.length;i+=2)g.lineTo(z[i],z[i+1]);g.fill()}
 const d=g.getImageData(0,0,U,U).data,m=new Uint8Array(U*U);for(let i=0;i<m.length;i++)m[i]=d[i*4+3]>0?1:0;return m}
function riempi(p,m){ // la pelle attorno si distende dentro le zone coperte
 const idx=[];for(let i=0;i<m.length;i++)if(m[i])idx.push(i);
 for(let c=0;c<3;c++){const a=p[c];let s=0,n=0;for(const i of idx)for(const j of[i-1,i+1,i-U,i+U])if(j>=0&&j<m.length&&!m[j]){s+=a[j];n++}s/=n||1;for(const i of idx)a[i]=s;
  for(let g=0;g<500;g++)for(const i of idx){const x=i%U,y=i/U|0,t=(x?a[i-1]:a[i+1])+(x<U-1?a[i+1]:a[i-1])+(y?a[i-U]:a[i+U])+(y<U-1?a[i+U]:a[i-U]);a[i]+=1.85*(t/4-a[i])}}}
// Riconosce la versione: cerca il punto più scuro della pelle attorno nelle due posizioni possibili
function versione(p){const L=(x,y)=>{const i=Math.round(y)*U+Math.round(x);return .3*p[0][i]+.4*p[1][i]+.3*p[2][i]+.5*(p[1][i]-p[0][i])},disco=(x,y,a,b)=>{let s=0,n=0;for(let j=-b;j<=b;j++)for(let i=-b;i<=b;i++){const d=Math.hypot(i,j);if(d>=a&&d<=b){s+=L(x+i,y+j);n++}}return s/n};
 const v=[0,1].map(t=>SENO[t].reduce((s,z)=>s+disco(z[0],z[1],44,48)-disco(z[0],z[1],0,6),0)+.5*(disco(450,OMB[t],12,15)-disco(450,OMB[t],0,3)));return v[0]>v[1]+.01?0:1}
const quantile=(v,q)=>v[Math.min(v.length-1,Math.floor(v.length*q))];

// ---------- Scheda grafica ----------
const TESTA=`#version 300 es
precision highp float;precision highp sampler2D;precision highp sampler2DArray;out vec4 O;
uniform vec2 uOff;uniform float uS,uFlip,uLod,uH;uniform sampler2D uSrc,uBas,uPic,uK,uAl,uRap,uLo,uMh,uA,uB;uniform sampler2DArray uXY,uW;uniform vec3 uMean;uniform vec4 uSt;uniform int uBGR,uTipo;
vec2 pos(){return vec2(gl_FragCoord.x,uFlip>.5?uH-gl_FragCoord.y:gl_FragCoord.y)+uOff;}
vec3 src(vec2 p,float l){vec3 c=textureLod(uSrc,p/900.,l).rgb;
 if(uTipo==1){float m=smoothstep(58.,49.,distance(p,vec2(348.,864.)));if(m>0.)c=mix(c,textureLod(uSrc,vec2(900.-p.x,p.y)/900.,l).rgb,m);}
 return uBGR==1?c.bgr:c;}
float tratto(float a,float b,float x){return clamp((x-a)/(b-a),0.,1.);}
vec2 sposta(vec2 p,int k){if(uTipo==0)return p;
 if(k==1){float v=p.y,h=v<740.?mix(163.,113.,smoothstep(600.,740.,v)):mix(113.,140.,smoothstep(740.,830.,v)),s=mix(0.,6.,tratto(500.,560.,v));s=mix(s,20.,tratto(560.,611.,v));s=mix(s,19.,tratto(611.,665.,v));s=mix(s,14.5,tratto(665.,738.,v));s=mix(s,8.,tratto(738.,800.,v));s=mix(s,0.,tratto(800.,870.,v));p.y+=s*(1.-smoothstep(.6,1.,abs(p.x-450.)/h));}
 else if(k==3)p.y=540.+(p.y-540.)*.984;else if(k==4)p.y=18.+(p.y-8.)*.91;
 return p;}
vec2 spec(vec2 p,vec2 w){p=mod(p,2.*w);return mix(p,2.*w-p,step(w,p));}
// il foglio di Skyrim con le zone intime già uniformi
vec3 pulita(vec2 p,float l){vec3 c=src(p,l);float k=clamp(texture(uK,p/900.).r*1.6,0.,1.);if(k<=0.)return c;vec2 g=vec2(400.,655.)+spec(p,vec2(74.));return mix(c,texture(uBas,p/900.).rgb+src(g,l)-texture(uPic,g/900.).rgb,k);}
vec3 comp(vec2 q,float l){
 vec2 t=q*1024.-.5,f=fract(t);ivec2 i=ivec2(floor(t));vec4 b=vec4((1.-f.x)*(1.-f.y),f.x*(1.-f.y),(1.-f.x)*f.y,f.x*f.y);ivec2 z=ivec2(0),h=ivec2(1023);
 ivec2 a0=clamp(i,z,h),a1=clamp(i+ivec2(1,0),z,h),a2=clamp(i+ivec2(0,1),z,h),a3=clamp(i+1,z,h);vec3 s=vec3(0);float n=0.;
 for(int k=0;k<5;k++){float w=texture(uW,vec3(q,float(k))).r;if(w<.004)continue;
  vec2 p0=texelFetch(uXY,ivec3(a0,k),0).rg,p1=texelFetch(uXY,ivec3(a1,k),0).rg,p2=texelFetch(uXY,ivec3(a2,k),0).rg,p3=texelFetch(uXY,ivec3(a3,k),0).rg,mi=min(min(p0,p1),min(p2,p3)),ma=max(max(p0,p1),max(p2,p3)),p;
  if(max(ma.x-mi.x,ma.y-mi.y)>40.){float m=max(max(b.x,b.y),max(b.z,b.w));p=m==b.x?p0:m==b.y?p1:m==b.z?p2:p3;}else p=p0*b.x+p1*b.y+p2*b.z+p3*b.w;
  s+=pulita(sposta(p,k),l)*w;n+=w;}
 return n>0.?s/n:vec3(-1.);}
vec3 lin(vec3 c){return mix(c/12.92,pow((max(c,0.)+.055)/1.055,vec3(2.4)),step(.04045,c));}
vec3 srgb(vec3 c){c=clamp(c,0.,1.);return clamp(1.055*pow(c,vec3(1./2.4))-.055,0.,1.);}
const vec3 L=vec3(.2126,.7152,.0722);
`;
const PASSI={
 media:`uniform float uN;void main(){vec2 p=pos();vec3 s=vec3(0);for(float y=.5;y<uN;y++)for(float x=.5;x<uN;x++)s+=src(p-.5+vec2(x,y)/uN,uLod);O=vec4(s/(uN*uN),1.);}`,
 piccolo:`void main(){vec3 c=comp(pos()/uS,uLod);O=c.x<0.?vec4(0):vec4(c,1.);}`,
 colore:`void main(){vec2 q=pos()/uS;vec4 al=texture(uAl,q);vec3 tar=vec3(.765,.705,.672),a=comp(q,uLod);if(a.x<0.)a=srgb(uMean);
  float rap=texture(uRap,q).r;vec3 d=lin(a)/uMean;float dl=dot(d,L);d=dl*(1.+(d/max(dl,1e-3)-1.)*.62)*tar*rap;
  vec2 g=vec2(362.5,285.6)+spec(q*900.,vec2(175.8,142.8));vec3 gc=pulita(g,uLod)/max(texture(uPic,g/900.).rgb,.03);float tg=clamp(dot(gc,vec3(1./3.)),.92,1.07);
  vec3 dm=texture(uLo,q).rgb/uMean;float ll=dot(dm,L);dm=ll*(1.+(dm/max(ll,1e-3)-1.)*.62)*tar*rap*pow(tg,1.15);d=mix(d,dm,al.g);
  vec3 m=lin(texture(uMh,q).rgb),h=mix(vec3(.8,.735,.7)*.58+m*.94*.42,vec3(.81,.755,.725)*.58+m*.8*.42,al.b)*(1.+(tg-1.)*.7);
  O=comp(q,uLod).x<0.0?vec4(1.,0.,0.,1.):vec4(0.,1.,0.,1.);}`,
 // rilievo nel rosso, lucido nel verde. uA: colore finito, uB: lucido copiato, uSt: mediana, scala, presenza
 lucido:`float m3(vec4 c){return dot(c.rgb,vec3(1./3.));}
 float gr(vec3 c){return dot(c,vec3(.299,.587,.114));}
 void main(){vec2 q=pos()/uS;vec4 al=texture(uAl,q);float e=1./uS,s=0.,n=0.;
  for(float y=-3.;y<=3.;y++)for(float x=-3.;x<=3.;x++){float w=exp(-(x*x+y*y)*9./50.);s+=w*gr(textureLod(uA,q+vec2(x,y)*3.*e,1.5).rgb);n+=w;}
  float R=128.+(gr(textureLod(uA,q,0.).rgb)-s/n)*255.*3.2,G=90.;
  vec4 l0=texture(uB,q);if(uSt.z>.5&&l0.a>.9){float g=m3(l0)*255.,b=0.;for(int i=0;i<8;i++){float t=float(i)*.7854;vec2 v=vec2(cos(t),sin(t));b+=m3(textureLod(uB,q+v*5.*e,1.))+m3(textureLod(uB,q+v*11.*e,2.));}
   g-=texture(uRap,q).r*.85;b=b/16.*255.-texture(uRap,q).r*.85;float w=(1.-al.r)*(1.-al.g);R+=clamp(g-b,-40.,120.)*w*.9;G+=clamp((g-uSt.x)/uSt.y,-.35,1.)*w*165.;}
  O=vec4(R/255.,G/255.,0.,1.);}`};
const respira=()=>new Promise(r=>setTimeout(r,0));

async function converti(file,lucidoF,S,dico){
 dico("Leggo la texture…");
 const[ma,mh]=await Promise.all([mappaP=mappaP||mappa(),baseP=baseP||base()].map(p=>p.catch(e=>{mappaP=baseP=null;throw e instanceof TypeError?new Error("manca la connessione"):e})));
 const cv=document.createElement("canvas"),gl=cv.getContext("webgl2",{alpha:false,antialias:false,depth:false,preserveDrawingBuffer:true,powerPreference:"high-performance"});
 if(!gl)throw new Error("la scheda grafica non risponde");
 try{
 const MAX=gl.getParameter(gl.MAX_TEXTURE_SIZE),prog={},vs=gl.createShader(gl.VERTEX_SHADER);gl.shaderSource(vs,"#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}");gl.compileShader(vs);
 const pr=n=>{if(prog[n])return prog[n];const f=gl.createShader(gl.FRAGMENT_SHADER);gl.shaderSource(f,TESTA+PASSI[n]);gl.compileShader(f);const p=gl.createProgram();gl.attachShader(p,vs);gl.attachShader(p,f);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error("la scheda grafica non è compatibile"+(console.warn(gl.getShaderInfoLog(f)),""));return prog[n]=p};
 gl.bindVertexArray(gl.createVertexArray());gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
 const par=(t,mi,filtro=gl.LINEAR,giro=gl.CLAMP_TO_EDGE)=>{gl.texParameteri(t,gl.TEXTURE_MIN_FILTER,mi);gl.texParameteri(t,gl.TEXTURE_MAG_FILTER,filtro);gl.texParameteri(t,gl.TEXTURE_WRAP_S,giro);gl.texParameteri(t,gl.TEXTURE_WRAP_T,giro)};
 const T=(d=gl.TEXTURE_2D)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE15);gl.bindTexture(d,t);return t};
 const daImg=i=>{let w=i.naturalWidth||i.width,h=i.naturalHeight||i.height,x=i;const k=Math.min(1,Math.min(MAX,S)/Math.max(w,h));if(k<1){x=document.createElement("canvas");w=x.width=Math.round(w*k);h=x.height=Math.round(h*k);const g=x.getContext("2d");g.imageSmoothingQuality="high";g.drawImage(i,0,0,w,h)}const t=T();gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,x);gl.generateMipmap(gl.TEXTURE_2D);par(gl.TEXTURE_2D,gl.LINEAR_MIPMAP_LINEAR);return{t,w,h,mip:true,bgr:0}};
 const daDds=x=>{const s3=gl.getExtension("WEBGL_compressed_texture_s3tc"),b7=gl.getExtension("EXT_texture_compression_bptc"),F=x.tipo==="bc7"?b7&&b7.COMPRESSED_RGBA_BPTC_UNORM_EXT:s3&&{dxt1:s3.COMPRESSED_RGB_S3TC_DXT1_EXT,dxt3:s3.COMPRESSED_RGBA_S3TC_DXT3_EXT,dxt5:s3.COMPRESSED_RGBA_S3TC_DXT5_EXT}[x.tipo],cru=x.tipo==="rgba"||x.tipo==="bgra";
  if(!cru&&!F)throw new Error("questo dispositivo non legge i .dds: usa il PC, oppure esportalo in PNG");
  let lv=x.lv.filter(l=>Math.max(l.w,l.h)<=MAX);if(!lv.length)throw new Error("immagine troppo grande per questa scheda grafica");if(!cru&&(lv[0].w%4||lv[0].h%4))throw new Error("misure del .dds non valide: esportalo in PNG");
  const t=T();lv.forEach((l,i)=>{const a=new Uint8Array(x.d.buffer,l.o,l.n);cru?gl.texImage2D(gl.TEXTURE_2D,i,gl.RGBA8,l.w,l.h,0,gl.RGBA,gl.UNSIGNED_BYTE,a):gl.compressedTexImage2D(gl.TEXTURE_2D,i,F,l.w,l.h,0,a)});
  let mip=lv.length>3;if(cru){gl.generateMipmap(gl.TEXTURE_2D);mip=true}else gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LEVEL,lv.length-1);par(gl.TEXTURE_2D,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);return{t,w:lv[0].w,h:lv[0].h,mip,bgr:x.tipo==="bgra"?1:0}};
 const apri=async f=>{const v=await leggi(f),x=dds(v),s=x?daDds(x):daImg(await immagine(f));if(Math.abs(s.w/s.h-1)>.02)throw new Error("il foglio del corpo dev'essere quadrato");return s};
 const num=(a,W,H,c)=>{const t=T();gl.texImage2D(gl.TEXTURE_2D,0,c===1?gl.R16F:gl.RGBA16F,W,H,0,c===1?gl.RED:gl.RGBA,gl.FLOAT,a);par(gl.TEXTURE_2D,gl.LINEAR);return{t}};
 const uniti=c=>{const n=c[0].length,a=new Float32Array(n*4);for(let i=0;i<n;i++){a[i*4]=c[0][i];a[i*4+1]=c[1][i];a[i*4+2]=c[2][i];a[i*4+3]=1}return a};
 const tXY=T(gl.TEXTURE_2D_ARRAY);gl.texImage3D(gl.TEXTURE_2D_ARRAY,0,gl.RG32F,M,M,5,0,gl.RG,gl.FLOAT,ma.xy);par(gl.TEXTURE_2D_ARRAY,gl.NEAREST,gl.NEAREST);
 const tW=T(gl.TEXTURE_2D_ARRAY);gl.texImage3D(gl.TEXTURE_2D_ARRAY,0,gl.RGBA8,M,M,5,0,gl.RGBA,gl.UNSIGNED_BYTE,ma.w);par(gl.TEXTURE_2D_ARRAY,gl.LINEAR);
 const tAl=T();gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,M,M,0,gl.RGBA,gl.UNSIGNED_BYTE,ma.al);par(gl.TEXTURE_2D,gl.LINEAR);
 let tipo=0;const fissi={uXY:{t:tXY,a:1},uW:{t:tW,a:1},uAl:{t:tAl}};
 // Un passaggio: tutti i campi non dati restano neri
 const vuota=T();gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));par(gl.TEXTURE_2D,gl.NEAREST,gl.NEAREST);
 const disegna=(n,w,h,tex,un)=>{const p=pr(n);gl.useProgram(p);gl.viewport(0,0,w,h);let i=0;tex={...fissi,...tex};
  for(const k of["uSrc","uBas","uPic","uK","uAl","uRap","uLo","uMh","uA","uB","uXY","uW"]){const l=gl.getUniformLocation(p,k);if(!l)continue;gl.activeTexture(gl.TEXTURE0+i);const x=tex[k];gl.bindTexture(x&&x.a?gl.TEXTURE_2D_ARRAY:gl.TEXTURE_2D,x?x.t:vuota);gl.uniform1i(l,i++)}
  const v={uTipo:tipo,uOff:[0,0],uS:1,uFlip:0,uLod:0,uH:h,uN:1,...un};for(const k in v){const l=gl.getUniformLocation(p,k);if(!l)continue;const a=v[k];if(k==="uBGR"||k==="uTipo")gl.uniform1i(l,a);else if(Array.isArray(a))gl["uniform"+a.length+"fv"](l,a);else gl.uniform1f(l,a)}
  gl.drawArrays(gl.TRIANGLES,0,3)};
 const leggiP=(n,w,tex,un)=>{cv.width=cv.height=w;disegna(n,w,w,tex,un);const b=new Uint8Array(w*w*4);gl.readPixels(0,0,w,w,gl.RGBA,gl.UNSIGNED_BYTE,b);return b};
 let zona,tK;const fissaZone=()=>{zona=new Uint8Array(U*U);let kz=Float32Array.from(zona);const a=sfoca(kz,U,U,1.2);for(let i=0;i<a.length;i++)a[i]=a[i]>.08?1:0;kz=sfoca(a,U,U,4);tK=num(kz,U,U,1)};
 // Prepara un foglio: copia piccola, zone uniformi e sfondo morbido
 const piccola=s=>{const l=s.mip?Math.max(0,Math.log2(s.w/U)-2):0,b=leggiP("media",U,{uSrc:s},{uLod:l,uN:s.mip?4:Math.min(12,Math.ceil(s.w/U)),uBGR:s.bgr}),p=[0,1,2].map(c=>{const a=new Float32Array(U*U);for(let i=0;i<a.length;i++)a[i]=b[i*4+c]/255;return a});return p};
 const prepara=s=>{const p=piccola(s);/* riempi(p,zona);*/return{uSrc:s,uK:tK,uPic:num(uniti(p.map(a=>sfoca(a,U,U,2))),U,U,4),uBas:num(uniti(p.map(a=>sfoca(a,U,U,4))),U,U,4)}};
 const Q=512,kk=new Float32Array(Q*Q),gw=new Float32Array(Q*Q);for(let y=0;y<Q;y++)for(let x=0;x<Q;x++){const i=(y*2*M+x*2)*4;kk[y*Q+x]=ma.al[i+3]>250&&ma.al[i]<5?1:0;gw[y*Q+x]=ma.al[i+1]/255}
 const su=(a,k,s,def)=>{const n=a.length,t=new Float32Array(n);for(let i=0;i<n;i++)t[i]=a[i]*k[i];const A=sfoca(t,Q,Q,s),B=sfoca(k,Q,Q,s);for(let i=0;i<n;i++){const f=Math.min(1,B[i]/.02);t[i]=B[i]>1e-5?A[i]/B[i]*f+def*(1-f):def}return t};
 const lin=v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4),LOD=(s,w)=>s.mip?Math.max(0,Math.log2(s.w/w)):0;

 const col=await apri(file);await respira();dico("Preparo la pelle…");await respira();
 tipo=versione(piccola(col));fissaZone();const C=prepara(col),b=leggiP("piccolo",Q,C,{uS:Q,uLod:LOD(col,Q),uBGR:col.bgr}),pl=[0,1,2].map(c=>{const a=new Float32Array(Q*Q);for(let i=0;i<a.length;i++)a[i]=lin(b[i*4+c]/255);return a});
 let n=0;const mean=[0,0,0];for(let i=0;i<kk.length;i++)if(kk[i]){n++;for(let c=0;c<3;c++)mean[c]+=pl[c][i]}for(let c=0;c<3;c++)mean[c]=Math.max(mean[c]/n,.004);
 const lm=.2126*mean[0]+.7152*mean[1]+.0722*mean[2],lum=pl[0].map((v,i)=>.2126*v+.7152*pl[1][i]+.0722*pl[2][i]),rap=su(lum,kk,2.75,lm).map(v=>Math.pow(Math.min(2.4,Math.max(.6,lm/Math.max(v,.02))),.88));
 const buo=kk.map((k,i)=>k*(1-gw[i])**2+1e-4*k);Object.assign(C,{uRap:num(rap,Q,Q,1),uLo:num(uniti(pl.map((a,c)=>su(a,buo,4,mean[c]))),Q,Q,4),uMh:daImg(mh)});
 // Pelle finita, un riquadro alla volta
 const O=document.createElement("canvas");O.width=O.height=S;const g2=O.getContext("2d",{alpha:false});if(!g2)throw new Error("memoria insufficiente");
 const B=Math.min(1024,S),tot=(S/B)**2;let fatti=0;cv.width=cv.height=B;
 for(let y=0;y<S;y+=B)for(let x=0;x<S;x+=B){disegna("colore",B,B,C,{uS:S,uOff:[x,y],uFlip:1,uLod:LOD(col,S),uMean:mean,uBGR:col.bgr});g2.drawImage(cv,x,y);dico("Adatto la pelle… "+Math.round(++fatti/tot*100)+"%");await respira()}
 if(gl.isContextLost()||gl.getError())throw new Error("la scheda grafica non ha abbastanza memoria: prova con un'immagine più piccola");
 const blob=(c,q)=>new Promise((ok,no)=>c.toBlob(x=>x?ok(x):no(new Error("memoria insufficiente")),"image/jpeg",q)),pelle=await blob(O,.95);
 [col.t,C.uPic.t,C.uBas.t,C.uLo.t,C.uRap.t,C.uMh.t].forEach(t=>gl.deleteTexture(t));
 dico("Preparo il lucido…");await respira();
 const G=Math.min(4096,S),o4=document.createElement("canvas");o4.width=o4.height=G;{const g=o4.getContext("2d",{alpha:false});g.imageSmoothingQuality="high";g.drawImage(O,0,0,G,G)}O.width=O.height=1;
 const X={uA:daImg(o4)},st=[0,1,0,0];
 if(lucidoF){const s=await apri(lucidoF),D=prepara(s),w=leggiP("piccolo",Q,D,{uS:Q,uLod:LOD(s,G),uBGR:s.bgr}),v=new Float32Array(Q*Q);for(let i=0;i<v.length;i++)v[i]=(w[i*4]+w[i*4+1]+w[i*4+2])/3;
  const ord=a=>{const l=[];for(let i=0;i<a.length;i++)if(kk[i])l.push(a[i]);return Float32Array.from(l).sort()},md=quantile(ord(v),.5),off=su(v,kk,4.5,md).map(z=>z-md),r=ord(v.map((z,i)=>z-off[i]*.85));st[0]=quantile(r,.5);st[1]=Math.max(quantile(r,.995)-st[0],8);st[2]=1;
  const t=T();gl.texStorage2D(gl.TEXTURE_2D,Math.log2(G)+1,gl.RGBA8,G,G);par(gl.TEXTURE_2D,gl.LINEAR_MIPMAP_LINEAR);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
  disegna("piccolo",G,G,D,{uS:G,uLod:LOD(s,G),uBGR:s.bgr});gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.activeTexture(gl.TEXTURE15);gl.bindTexture(gl.TEXTURE_2D,t);gl.generateMipmap(gl.TEXTURE_2D);X.uB={t};X.uRap=num(off,Q,Q,1);gl.deleteTexture(s.t)}
 const g4=o4.getContext("2d");cv.width=cv.height=B;for(let y=0;y<G;y+=B)for(let x=0;x<G;x+=B){disegna("lucido",B,B,X,{uS:G,uOff:[x,y],uFlip:1,uSt:st});g4.drawImage(cv,x,y);await respira()}
 if(gl.isContextLost()||gl.getError())throw new Error("la scheda grafica non ha abbastanza memoria: prova con un'immagine più piccola");
 const lucido=await blob(o4,.93);o4.width=o4.height=1;return{pelle,lucido,conLucido:!!lucidoF,versione:tipo?"CBBE":"UNP"}
 }finally{const e=gl.getExtension("WEBGL_lose_context");if(e)e.loseContext()}}

// Quale file è il colore e quale il lucido, dai nomi usati nel gioco
const nudo=f=>f.name.replace(/\.\w+$/,"");
function scegli(l){
 const via=l.filter(f=>/(_msn|_n|_sk|_normal)$/i.test(nudo(f))),altri=l.filter(f=>!via.includes(f)),lu=altri.find(f=>/(_s|spec\w*|gloss\w*|lucid\w*)$/i.test(nudo(f))),c=altri.find(f=>f!==lu);
 if(!c)throw new Error(lu?"serve anche il colore, di solito femalebody_1":"questa è una mappa del rilievo: scegli il colore, di solito femalebody_1");
 if(/hand|head|foot|feet|mouth|eye/i.test(c.name))throw new Error("serve il corpo, di solito femalebody_1: mani e viso restano quelli del sito");
 return{colore:c,lucido:lu||null}}
window.SKYRIM={converti,scegli};
})();
