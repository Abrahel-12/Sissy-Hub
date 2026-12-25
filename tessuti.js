// Stoffe del Camerino, disegnate nel browser ad altissima definizione.
// Un riquadro copre 13 cm di tessuto con 2048 pixel: circa 6 centesimi di millimetro a pixel.
(()=>{
const caso=s=>()=>(s=(s*48271)%2147483647)/2147483647,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const tela=S=>{const c=document.createElement("canvas");c.width=c.height=S;return[c,c.getContext("2d",{willReadFrequently:true})]};
const rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]},hex=v=>"#"+v.map(x=>Math.round(cl(x,0,255)).toString(16).padStart(2,"0")).join(""),scala=(h,k)=>hex(rgb(h).map(v=>v*k)),mischia=(a,b,k)=>{const x=rgb(a),y=rgb(b);return hex(x.map((v,i)=>v+(y[i]-v)*k))},luce=h=>{const [r,g,b]=rgb(h);return(r*3+g*6+b)/2550};
let LATO=2048;
// Ripete un disegno oltre i bordi, così il riquadro si unisce senza giunture
const gira=(S,x,y,m,f)=>{for(const a of[-S,0,S])for(const b of[-S,0,S])if(x+a>-m&&x+a<S+m&&y+b>-m&&y+b<S+m)f(x+a,y+b)};
// Dal rilievo (grigi) alla mappa delle normali
function normali(c,forza){
 const S=c.width,d=c.getContext("2d").getImageData(0,0,S,S).data,[o,g]=tela(S),im=g.createImageData(S,S),q=im.data,M=S-1,h=new Uint8Array(S*S);for(let i=0;i<h.length;i++)h[i]=d[i*4];
 for(let y=0;y<S;y++){const a=((y-1)&M)*S,b=((y+1)&M)*S,k=y*S;for(let x=0;x<S;x++){const l=(x-1)&M,r=(x+1)&M,dx=(h[k+l]-h[k+r])*forza/255,dy=(h[b+x]-h[a+x])*forza/255,z=1/Math.sqrt(dx*dx+dy*dy+1),i=(k+x)*4;q[i]=127.5+127.5*dx*z;q[i+1]=127.5+127.5*dy*z;q[i+2]=127.5+127.5*z;q[i+3]=255}}
 g.putImageData(im,0,0);return o}
const grigio=(S,v=128)=>{const [c,g]=tela(S);g.fillStyle="rgb("+v+","+v+","+v+")";g.fillRect(0,0,S,S);return[c,g]};
const bn=(v,a=1)=>"rgba("+[v,v,v].map(Math.round).join()+","+a+")";

// ---------- Rilievi ----------
const RIL={
 tela(){const [c,g]=grigio(1024,70),R=caso(3),N=128,q=8;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const su=(x+y)%2,v=165+R()*60;g.fillStyle=bn(v);su?g.fillRect(x*q,y*q+1.4,q,q-2.8):g.fillRect(x*q+1.4,y*q,q-2.8,q);g.fillStyle=bn(v-55,.7);su?(g.fillRect(x*q,y*q+1.4,1.6,q-2.8),g.fillRect(x*q+q-1.6,y*q+1.4,1.6,q-2.8)):(g.fillRect(x*q+1.4,y*q,q-2.8,1.6),g.fillRect(x*q+1.4,y*q+q-1.6,q-2.8,1.6))}return[c,1.5]},
 saia(){const [c,g]=grigio(1024,80),R=caso(4),q=8;for(let y=0;y<128;y++)for(let x=0;x<128;x++)if((x+y)%4<3){g.fillStyle=bn(140+R()*80);g.fillRect(x*q+.6,y*q+1,q-1.2,q-1.2)}return[c,1.7]},
 raso(){const [c,g]=grigio(1024),R=caso(6);for(let i=0;i<9000;i++){const x=R()*1024,y=R()*1024,l=14+R()*50;g.fillStyle=bn(R()<.5?112:146,.3);gira(1024,x,y,70,(a,b)=>g.fillRect(a,b,1.1,l))}return[c,.55]},
 maglia(){const [c,g]=grigio(1024,40),n=20,w=1024/n;g.lineCap="round";for(let y=-1;y<=n;y++)for(let x=0;x<n;x++)[-1,1].forEach(l=>{for(let k=0;k<5;k++){g.strokeStyle=bn(80+k*38);g.lineWidth=w*(.36-.07*k);g.beginPath();g.moveTo(x*w+w/2+l*w*.08,y*w+w*1.02);g.quadraticCurveTo(x*w+w/2+l*w*.42,y*w+w*.62,x*w+w/2+l*w*.3,y*w+w*.02);g.stroke()}});return[c,4]},
 costine(){const [c,g]=grigio(1024,60),n=32,w=32;for(let x=0;x<n;x++)for(let y=0;y<64;y++){const z=g.createRadialGradient(x*w+16,y*16+8,0,x*w+16,y*16+8,13);z.addColorStop(0,bn(x%2?225:120));z.addColorStop(1,bn(60,0));g.fillStyle=z;g.fillRect(x*w,y*16-4,w,24)}return[c,3.4]},
 pelle(){const [c,g]=grigio(1024,190),R=caso(8);for(let i=0;i<8200;i++){const x=R()*1024,y=R()*1024,r=4+R()*7,n=5+Math.floor(R()*3),a0=R()*6;g.strokeStyle=bn(60+R()*60,.5);g.lineWidth=1+R()*1.3;const p=[...Array(n)].map((_,k)=>[Math.cos(a0+k/n*6.283)*r*(.7+R()*.6),Math.sin(a0+k/n*6.283)*r*(.7+R()*.6)]);gira(1024,x,y,16,(a,b)=>{g.beginPath();p.forEach((q,k)=>k?g.lineTo(a+q[0],b+q[1]):g.moveTo(a+q[0],b+q[1]));g.closePath();g.stroke()})}return[c,1.5]},
 velluto(){const [c,g]=grigio(1024),R=caso(12);for(let i=0;i<60000;i++){g.fillStyle=bn(R()<.5?70:190,.5);g.fillRect(R()*1024,R()*1024,1.3,2.6)}return[c,1.6]}};
// Paillettes: ogni disco ha la sua inclinazione, quindi scintilla per conto suo
function paillettes(fini){
 const S=2048,[c,g]=tela(S),R=caso(21),n=fini?110:30,w=S/n;g.fillStyle="rgb(128,128,255)";g.fillRect(0,0,S,S);
 for(let y=n;y>=-1;y--)for(let x=-1;x<=n;x++){const sx=(x+(y%2?.5:0))*w,sy=y*w*(fini?1:1),a=R()*6.283,t=(fini?.55:.3)*Math.sqrt(R()),nx=128+127*Math.cos(a)*t,ny=128+127*Math.sin(a)*t;gira(S,sx,sy,w,(p,q)=>{g.fillStyle="rgb(96,60,190)";g.beginPath();g.arc(p,q+w*.05,w*.62,0,7);g.fill();g.fillStyle="rgb("+Math.round(nx)+","+Math.round(ny)+",238)";g.beginPath();g.arc(p,q,w*.585,0,7);g.fill();if(!fini){g.fillStyle="rgb(128,80,170)";g.beginPath();g.arc(p,q-w*.3,w*.07,0,7);g.fill()}})}
 return c}

// ---------- Disegni ----------
const petalo=(g,x,y,r,a,n,k=1)=>{for(let i=0;i<n;i++){g.save();g.translate(x,y);g.rotate(a+i/n*6.283);g.beginPath();g.moveTo(0,0);g.bezierCurveTo(r*.5*k,-r*.25,r*.62*k,-r*.95,0,-r);g.bezierCurveTo(-r*.62*k,-r*.95,-r*.5*k,-r*.25,0,0);g.fill();g.stroke();g.restore()}};
const FIORI=[[.12,.1,.9],[.4,.06,.62],[.66,.14,.95],[.9,.2,.6],[.26,.3,.75],[.5,.36,1],[.78,.42,.72],[.06,.46,.8],[.33,.56,.95],[.6,.62,.65],[.88,.66,1],[.14,.78,.7],[.42,.84,.9],[.68,.88,.7]];
const POSTI=[[.2,.18,1],[.7,.12,.78],[.46,.44,1.12],[.93,.42,.8],[.12,.62,.86],[.7,.74,1.05],[.32,.88,.8]];
// Pizzo: rete esagonale, tralci, fiori ricamati con contorno in rilievo. Trasparente fra i fili.
function pizzo(){
 const S=2048,[c,g]=tela(S),R=caso(31),n=64,w=S/n,h=S/Math.round(n/.866);g.lineCap=g.lineJoin="round";g.clearRect(0,0,S,S);
 g.strokeStyle=bn(150,.92);g.lineWidth=2.6;for(let y=-1;y<=S/h;y++)for(let x=-1;x<=n;x++){const p=(x+(y&1?.5:0))*w,q=y*h;g.beginPath();g.moveTo(p,q-h*.62);g.lineTo(p+w*.5,q-h*.3);g.lineTo(p+w*.5,q+h*.34);g.stroke();g.beginPath();g.moveTo(p+w*.5,q-h*.3);g.lineTo(p+w,q-h*.62);g.stroke()}
 const ram=(x0,y0,x1,y1,k)=>gira(S,x0,y0,900,(a,b)=>{const dx=x1-x0,dy=y1-y0;[[15,120],[9,215]].forEach(([l,v])=>{g.strokeStyle=bn(v);g.lineWidth=l;g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(a+dx/2-dy*k,b+dy/2+dx*k,a+dx,b+dy);g.stroke()});for(let t=.2;t<.9;t+=.16){const px=a+dx*t-dy*k*2*t*(1-t),py=b+dy*t+dx*k*2*t*(1-t),an=Math.atan2(dy,dx)+(Math.round(t*100)%32?1:-1)*1.1;g.fillStyle=bn(165,.9);g.strokeStyle=bn(225);g.lineWidth=5;g.save();g.translate(px,py);g.rotate(an+1.57);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(26,-34,0,-74);g.quadraticCurveTo(-26,-34,0,0);g.fill();g.stroke();g.restore()}});
 const P=FIORI.map(p=>[p[0]*S,p[1]*S,p[2]*1.5]);[[0,4,.3],[1,2,-.3],[2,5,.25],[3,6,-.3],[4,5,.3],[5,8,-.25],[6,9,.3],[7,8,-.3],[8,12,.3],[9,10,-.25],[11,12,.3],[12,13,-.3],[7,11,.25],[9,13,.3]].forEach(([a,b,k])=>ram(P[a][0],P[a][1],P[b][0],P[b][1],k));
 P.forEach(([x,y,k])=>{const a=R()*6;gira(S,x,y,300,(p,q)=>{
  // Il fondo del fiore si svuota della rete, poi ogni petalo ha velo leggero e contorno pieno
  g.globalCompositeOperation="destination-out";g.fillStyle="#000";g.beginPath();g.arc(p,q,120*k,0,7);g.fill();g.globalCompositeOperation="source-over";
  g.lineWidth=9;g.fillStyle=bn(120,.42);g.strokeStyle=bn(238);petalo(g,p,q,158*k,a,8,.86);g.lineWidth=2.4;g.strokeStyle=bn(190,.8);for(let i=0;i<8;i++){const z=a+i/8*6.283;for(let j=-3;j<=3;j++){g.beginPath();g.moveTo(p+Math.sin(z)*30*k,q-Math.cos(z)*30*k);g.lineTo(p+Math.sin(z+j*.075)*132*k,q-Math.cos(z+j*.075)*132*k);g.stroke()}}
  g.lineWidth=7;g.fillStyle=bn(165,.7);g.strokeStyle=bn(245);petalo(g,p,q,84*k,a+.4,6,.95);g.fillStyle=bn(215,.95);petalo(g,p,q,44*k,a,5);g.fillStyle=bn(255);g.beginPath();g.arc(p,q,13*k,0,7);g.fill()})});
 // Puntini ricamati
 for(let i=0;i<150;i++){const x=R()*S,y=R()*S;gira(S,x,y,12,(p,q)=>{g.fillStyle=bn(225);g.beginPath();g.arc(p,q,8,0,7);g.fill()})}
 return c}
function rete(n,sp){const S=1024,[c,g]=tela(S),w=S/n;g.clearRect(0,0,S,S);g.lineCap="round";[[sp,110],[sp*.62,190],[sp*.3,245]].forEach(([l,v])=>{g.strokeStyle=bn(v);g.lineWidth=l;for(let i=-n;i<=n*2;i++){g.beginPath();g.moveTo(i*w,0);g.lineTo(i*w+S,S);g.moveTo(i*w,0);g.lineTo(i*w-S,S);g.stroke()}});for(let y=0;y<=n*2;y++)for(let x=0;x<=n*2;x++)if((x+y)%2===0){g.fillStyle=bn(235);g.beginPath();g.arc(x*w/2,y*w/2,sp*.72,0,7);g.fill()}return c}
function tulle(){const S=1024,[c,g]=tela(S),n=52,w=S/n,h=S/Math.round(n/.866);g.clearRect(0,0,S,S);g.strokeStyle=bn(210,.95);g.lineWidth=3.2;for(let y=-1;y<=S/h+1;y++)for(let x=-1;x<=n;x++){const p=(x+(y&1?.5:0))*w,q=y*h;g.beginPath();g.moveTo(p,q-h*.62);g.lineTo(p+w*.5,q-h*.3);g.lineTo(p+w*.5,q+h*.34);g.moveTo(p+w*.5,q-h*.3);g.lineTo(p+w,q-h*.62);g.stroke()}return c}
// Maglia di nylon: file di anelli sottilissimi
function nylon(){const S=1024,[c,g]=tela(S),n=64,w=S/n,h=S/96;g.clearRect(0,0,S,S);g.fillStyle=bn(120,.42);g.fillRect(0,0,S,S);g.lineCap="round";for(let y=-1;y<=96;y++)for(let x=0;x<n;x++){const p=x*w,q=y*h;[[3.6,150],[1.7,235]].forEach(([l,v])=>{g.strokeStyle=bn(v,.95);g.lineWidth=l;g.beginPath();g.moveTo(p+w*.12,q+h);g.bezierCurveTo(p+w*.5,q+h*.8,p+w*.02,q-h*.2,p+w*.5,q-h*.12);g.bezierCurveTo(p+w*.98,q-h*.2,p+w*.5,q+h*.8,p+w*.88,q+h);g.stroke()})}return c}

function fantasia(k,col){
 const S=LATO,[c,g]=tela(S),R=caso(17),ch=luce(col)>.62,due=ch?"#241a20":"#fbf4f1";g.fillStyle=col;g.fillRect(0,0,S,S);
 if(k==="p"){g.fillStyle=due;for(let y=0;y<8;y++)for(let x=0;x<4;x++)gira(S,(x+(y%2?.5:0))*S/4+S/8,(y+.5)*S/8,80,(a,b)=>{g.beginPath();g.arc(a,b,S*.031,0,7);g.fill()})}
 else if(k==="s"){g.fillStyle=ch?"#3a4b7a":due;for(let i=0;i<8;i++)g.fillRect(i*S/8,0,S/16,S)}
 else if(k==="q"){const a=scala(col,.5);[[0,.34,a,.55],[.42,.05,"#fff4ea",.8],[.52,.02,"#f2c84c",.8],[.62,.2,"#201418",.4]].forEach(([p,w,z,o])=>{g.globalAlpha=o;g.fillStyle=z;for(let r=0;r<2;r++){g.fillRect((p+r)*S/2,0,w*S/2,S);g.fillRect(0,(p+r)*S/2,S,w*S/2)}});g.globalAlpha=.12;g.strokeStyle="#000";g.lineWidth=2;for(let i=-S;i<S*2;i+=8){g.beginPath();g.moveTo(i,0);g.lineTo(i+S,S);g.stroke()}g.globalAlpha=1}
 else if(k==="f"){const to=ch?["#e0608f","#f0a0bd","#c23a6c","#f4c04e"]:["#ffe3ee","#ffb7cf","#fff7ee","#ffd66b"];for(let i=0;i<34;i++){const x=R()*S,y=R()*S,a=R()*6;gira(S,x,y,150,(p,q)=>{g.save();g.translate(p,q);g.rotate(a);g.fillStyle=ch?"#6f9a62":"#5f8f63";g.beginPath();g.ellipse(26,0,64,17,.4,0,7);g.fill();g.strokeStyle="#0003";g.lineWidth=2;g.stroke();g.restore()})}
  POSTI.concat(POSTI.map(p=>[(p[0]+.31)%1,(p[1]+.27)%1,p[2]*.6])).forEach(([x,y,k],i)=>{const a=R()*6;gira(S,x*S,y*S,220,(p,q)=>{const z=g.createRadialGradient(p,q,0,p,q,150*k);z.addColorStop(0,to[2]);z.addColorStop(.35,to[i%2]);z.addColorStop(1,mischia(to[i%2],"#ffffff",.35));g.fillStyle=z;g.strokeStyle="#7a1f4444";g.lineWidth=3;petalo(g,p,q,150*k,a,6,1.15);petalo(g,p,q,92*k,a+.5,5,1.1);g.fillStyle=to[3];g.beginPath();g.arc(p,q,20*k,0,7);g.fill();for(let j=0;j<12;j++){g.fillStyle="#8a4a1a";g.beginPath();g.arc(p+Math.cos(j)*26*k,q+Math.sin(j)*26*k,3.4*k,0,7);g.fill()}})})}
 else if(k==="a"){g.fillStyle="#d3a066";g.fillRect(0,0,S,S);for(let i=0;i<5000;i++){g.fillStyle=R()<.5?"#b97f4530":"#f0cf9a30";g.fillRect(R()*S,R()*S,3,26)}const l=[];for(let t=0;t<9000&&l.length<150;t++){const x=R()*S,y=R()*S;if(l.every(([a,b])=>{let u=Math.abs(a-x),v=Math.abs(b-y);u=Math.min(u,S-u);v=Math.min(v,S-v);return u*u+v*v>138*138}))l.push([x,y])}
  l.forEach(([x,y])=>{const r=36+R()*20,a0=R()*6,n=3+Math.floor(R()*2),pz=[...Array(n)].map(()=>[R(),R()]),e=.75+R()*.4;gira(S,x,y,90,(p,q)=>{g.save();g.translate(p,q);g.rotate(a0);g.scale(1,e);g.fillStyle="#a8683088";g.beginPath();g.arc(0,0,r,0,7);g.fill();g.strokeStyle="#24140d";g.lineCap="round";pz.forEach(([u,v],i)=>{g.lineWidth=17+u*13;g.beginPath();g.arc(0,0,r,i/n*6.283,(i+.5+v*.28)/n*6.283);g.stroke()});g.restore()})})}
 // Filo e variazioni di tintura: nessuna stoffa è perfettamente uniforme
 for(let i=0;i<16000;i++){g.fillStyle=R()<.5?"rgba(0,0,0,.035)":"rgba(255,255,255,.04)";R()<.5?g.fillRect(R()*S,R()*S,1.4,30+R()*60):g.fillRect(R()*S,R()*S,30+R()*60,1.4)}
 return c}

// ---------- Magazzino ----------
const mag=new Map();
function tieni(T,k,f,o={}){
 if(mag.has(k)){const t=mag.get(k);mag.delete(k);mag.set(k,t);return t}
 const t=new T.CanvasTexture(f());t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=16;if(o.colore)t.colorSpace=T.SRGBColorSpace;if(o.ripeti)t.repeat.set(...[].concat(o.ripeti,o.ripeti).slice(0,2));t.userData={tieni:true};mag.set(k,t);
 if(mag.size>34){const p=mag.keys().next().value;mag.get(p).dispose();mag.delete(p)}return t}
const rilievo=(T,k,rip)=>tieni(T,"n-"+k,()=>{const [c,f]=RIL[k]();return normali(c,f)},{ripeti:rip});
// Texture forata: colore bianco nel disegno, trasparenza nei vuoti, normali dal rilievo
function forata(T,k,fa,rip,forza){
 let c=null;const una=()=>c=c||fa();
 return{map:tieni(T,"m-"+k,()=>{const s=una(),[o,g]=tela(s.width);g.drawImage(s,0,0);g.globalCompositeOperation="source-atop";g.fillStyle="rgba(255,255,255,.62)";g.fillRect(0,0,s.width,s.width);return o},{colore:true,ripeti:rip}),
  normalMap:tieni(T,"f-"+k,()=>{const s=una(),[o,g]=grigio(s.width,30);g.drawImage(s,0,0);return normali(o,forza)},{ripeti:rip})}}

function tipo(it){
 const n=it.n.toLowerCase(),f=it.k[2]||"-",c=it.c;if(it.tf)return it.tf;
 if(f==="r"||/a rete/.test(n))return"rete";if(f==="z"||/pizzo|sangallo/.test(n))return"pizzo";
 if(f==="l"||/paillettes|glitter|strass|luccic|lurex/.test(n))return/paillett|disco|sera|scintill|cristall|carpet/.test(n)&&c!=="Calze"&&c!=="Scarpe"?"paillettes":"glitter";
 if(/tulle|tut[uù]|velat|trasparen|chiffon|organza/.test(n)&&c!=="Calze")return"tulle";
 if(/velluto|scamosc|peluche|pelliccia/.test(n))return"velluto";if(/vernice|lattice|lucid/.test(n))return"vernice";
 if(/raso|seta|slip|satin|sera|gala|sirena|ballo/.test(n))return"raso";
 if(/pelle(?! )|in pelle|cuoio|ecopelle/.test(n)||c==="Scarpe"&&!/Sneak|danza/i.test(n))return"pelle";
 if(/jeans|denim/.test(n))return"saia";if(/maglia|maglion|lana|cashmere|cardigan|dolcevita|costine|scaldamus/.test(n))return"maglia";
 if(c==="Lingerie"||c==="Costumi"||["slip","sirena","gala"].includes(it.k[0]))return"raso";return"tela"}

// Restituisce le opzioni del materiale; il riquadro misura sempre 13 cm
function fai(T,it,colore,S){
 LATO=S||2048;const t=tipo(it),f=it.k[2]||"-",col=hex(rgb(colore)),fan="psqfa".includes(f)&&f!=="-",o={color:"#ffffff",side:T.DoubleSide,roughness:.8,metalness:0,envMapIntensity:1},C=h=>new T.Color(h);
 o.color=col;if(fan){o.map=tieni(T,"d"+LATO+f+col,()=>fantasia(f,col),{colore:true});o.color="#ffffff"}
 const n=(k,r,s)=>{o.normalMap=rilievo(T,k,r);o.normalScale=new T.Vector2(s,s)};
 if(t==="tela"){n("tela",2,.55);Object.assign(o,{roughness:.78,sheen:.4,sheenRoughness:.5,sheenColor:C(mischia(col,"#ffffff",.5))})}
 else if(t==="saia"){n("saia",2.4,.8);o.roughness=.86}
 else if(t==="raso"){n("raso",2,.5);Object.assign(o,{roughness:.33,sheen:.55,sheenRoughness:.28,sheenColor:C(mischia(col,"#ffffff",.65)),anisotropy:.65,anisotropyRotation:0,specularIntensity:.9,specularColor:C(mischia(col,"#ffffff",.6))})}
 else if(t==="maglia"){n(/costine|scaldamus/i.test(it.n)?"costine":"maglia",/scaldamus|maglion|grossa/i.test(it.n)?1.4:2.6,1);Object.assign(o,{roughness:.95,sheen:.8,sheenRoughness:.7,sheenColor:C(mischia(col,"#ffffff",.4))})}
 else if(t==="pelle"){n("pelle",2.2,.32);Object.assign(o,{roughness:.36,clearcoat:.55,clearcoatRoughness:.24,specularIntensity:1})}
 else if(t==="vernice")Object.assign(o,{roughness:.22,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.8});
 else if(t==="velluto"){n("velluto",2,.8);Object.assign(o,{color:fan?o.color:scala(col,.72),roughness:1,sheen:1,sheenRoughness:.32,sheenColor:C(mischia(col,"#ffffff",.5))})}
 else if(t==="paillettes"||t==="glitter"){const fi=t==="glitter";o.normalMap=tieni(T,"n-"+t,()=>paillettes(fi),{});o.normalScale=new T.Vector2(1,1);Object.assign(o,{color:mischia(col,"#ffffff",.22),roughness:fi?.3:.2,metalness:fi?.7:.88,envMapIntensity:4.2,clearcoat:.5,clearcoatRoughness:.1})}
 else if(t==="tulle"){Object.assign(o,forata(T,"tulle",tulle,1.6,2),{transparent:true,opacity:.85,depthWrite:false,roughness:.7});o.userData={rete:true}}
 else if(t==="rete"){const lar=/larga/.test(it.n);Object.assign(o,forata(T,lar?"rete2":"rete1",()=>rete(lar?6:12,lar?19:13),1,3),{alphaTest:.45,roughness:.55,color:col});o.userData={rete:true}}
 else if(t==="pizzo"){Object.assign(o,forata(T,"pizzo",pizzo,it.c==="Lingerie"||it.c==="Calze"?1.35:1,2.6),{roughness:.62,sheen:.4,sheenColor:C(mischia(col,"#ffffff",.5)),color:col});o.userData={rete:true,fodera:!["Lingerie","Calze","Costumi"].includes(it.c)?mischia(scala(col,.72),"#d8a48c",.22):null};if(!o.userData.fodera){o.transparent=true;o.alphaTest=.12}}
 return o}

// ---------- Calze ----------
// Il velo si addensa ai bordi, dove lo sguardo attraversa più filo; punta e tallone sono rinforzati.
const DEN=n=>/coprenti|opachi|vinaccia|blu notte/i.test(n)?.9:/ballerina/i.test(n)?.82:/trenta|pastello|bianche|bianchi/i.test(n)?.58:/seta|nud|velat/i.test(n)?.3:.46;
const opaca=it=>/Calzin|Calzett|Scaldam|Parigine/i.test(it.n)&&!/velat|pizzo|mussola/i.test(it.n);
function calza(T,it,colore,S){
 const f=it.k[2]||"-",col=hex(rgb(colore));
 if(f==="r"||f==="z")return new T.MeshPhysicalMaterial(fai(T,it,colore,S));
 if(opaca(it)){const o=fai(T,{...it,n:it.n+(f==="l"?"":" costine")},colore,S);return new T.MeshPhysicalMaterial(o)}
 const m=new T.MeshPhysicalMaterial({color:col,...forata(T,"nylon",nylon,3,1.6),roughness:.42,sheen:.2,sheenRoughness:.35,sheenColor:new T.Color(mischia(col,"#ffffff",.4)),transparent:true,side:T.FrontSide,depthWrite:true,specularIntensity:.45,envMapIntensity:.7});m.normalScale.set(.5,.5);
 const dis=f!=="-"?tieni(T,"velo"+f+col,()=>velo(f,col),{colore:true}):null,U={uDen:{value:DEN(it.n)},uRiga:{value:/\briga\b|Autoregg|reggicalze/i.test(it.n)?1:0},uDis:{value:dis}};
 m.userData.velo=U;m.userData.calza=true;
 m.defines={...m.defines,...(dis?{DISEGNO:1}:{})};
 return m}
// Disegni lavorati nel velo: pois, righe, fiori, macchie
function velo(k,col){const S=2048,[c,g]=tela(S),R=caso(41);g.clearRect(0,0,S,S);g.fillStyle=g.strokeStyle="#fff";
 if(k==="p")for(let y=0;y<10;y++)for(let x=0;x<5;x++)gira(S,(x+(y%2?.5:0))*S/5+S/10,(y+.5)*S/10,40,(a,b)=>{g.beginPath();g.arc(a,b,24,0,7);g.fill()});
 else if(k==="s"||k==="q"){for(let i=0;i<6;i++)g.fillRect(0,i*S/6,S,S/12);if(k==="q")for(let i=0;i<6;i++){g.globalAlpha=.6;g.fillRect(i*S/6,0,S/14,S)}}
 else if(k==="l")for(let i=0;i<5200;i++){g.globalAlpha=.4+R()*.6;const x=R()*S,y=R()*S;gira(S,x,y,5,(a,b)=>g.fillRect(a,b,4+R()*4,4+R()*4))}
 else if(k==="a"){const l=[];for(let t=0;t<5000&&l.length<110;t++){const x=R()*S,y=R()*S;if(l.every(([a,b])=>{let u=Math.abs(a-x),v=Math.abs(b-y);u=Math.min(u,S-u);v=Math.min(v,S-v);return u*u+v*v>25000}))l.push([x,y])}l.forEach(([x,y])=>{const a=R()*6;gira(S,x,y,80,(p,q)=>{g.lineWidth=26;for(let i=0;i<3;i++){g.beginPath();g.arc(p,q,46,a+i*2.1,a+i*2.1+1.3);g.stroke()}})})}
 else{g.lineWidth=7;POSTI.forEach(([x,y,z])=>{const a=R()*6;gira(S,x*S,y*S,220,(p,q)=>{g.globalAlpha=.75;petalo(g,p,q,140*z,a,6);g.globalAlpha=1;petalo(g,p,q,76*z,a+.5,5)})})}
 return c}
// Pezzi di shader per la calza, inseriti da modello.js
const CALZA={
 gamba:"varying vec4 vGam;\n",
 testa:"uniform float uDen,uRiga;\n#ifdef DISEGNO\nuniform sampler2D uDis;\n#endif\n",
 mappa:`#ifdef USE_MAP
 vec4 mg=texture2D(map,vMapUv);float filo=mg.a;
 #else
 float filo=1.;
 #endif
 float rin=vGam.z,riga=uRiga*(1.-smoothstep(.0007,.00125,abs(vGam.x)))*step(vGam.y,0.),dis=0.;
 #ifdef DISEGNO
 dis=texture2D(uDis,vMapUv/3.).a;
 #endif
 diffuseColor.rgb*=.86+.24*filo;`,
 alfa:`{float nv=abs(dot(normalize(normal),normalize(vViewPosition)));float bordo=1.-pow(clamp(nv,.02,1.),.62);
 float a=uDen*(.62+.55*filo);a=mix(a,min(1.,a*1.25+.5),bordo);a=mix(a,1.,smoothstep(.42,.12,nv));a=max(a,riga*.94);a=max(a,dis*.88);a=mix(a,max(a,.86),rin);diffuseColor.a*=clamp(a,0.,1.);}`};

// Sulle gambe il disegno gira attorno all'asse, calcolato pixel per pixel: niente stiramenti sul davanti
const uvGamba=m=>{const v=t=>"vec2("+(t?[t.repeat.x,t.repeat.y]:[1,1]).map(x=>x.toFixed(4)).join()+")",r=t=>t?Math.max(1,Math.round(t.repeat.x)):1;return"vec2 gUv;\n"+(m.map?"#define vMapUv (gUv*vec2("+r(m.map)+".,"+m.map.repeat.y.toFixed(3)+"))\n":"")+(m.normalMap?"#define vNormalMapUv (gUv*vec2("+r(m.normalMap)+".,"+m.normalMap.repeat.y.toFixed(3)+"))\n":"")};
window.TESSUTI={uvGamba,fai,calza,opaca,tipo,CALZA,mischia,scala,hex};
})();
