(()=>{
const TITOLO="Goddess",NOME="Goddess Selene",RIT="rosahub-ritratto";
const st=document.createElement("style");
st.textContent=`
.testata{font-size:35vw}
@media(min-width:600px){.testata{font-size:210px}}
.altare{position:relative;margin:0 -20px 34px;height:min(126vw,690px);overflow:hidden;color:#fff;display:flex;flex-direction:column;justify-content:flex-end;padding:0 24px 26px;text-align:center}
.altare .quadro{position:absolute;inset:0}
.altare .quadro svg,.altare .quadro img{display:block;width:100%;height:100%;object-fit:cover;object-position:top;stroke:none}
.altare:after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 52%,#1d0913d9 82%,#1d0913)}
.altare h1,.altare p{position:relative;z-index:1}
.altare h1{font-size:43px;margin-bottom:6px}
.altare p{font:italic 19px/1.4 Didot,Georgia,serif;margin:0}`;
document.head.append(st);

// Illustrazione originale
const RITRATTO=`<svg viewBox="0 0 320 400" preserveAspectRatio="xMidYMin slice" role="img" aria-label="Ritratto di Goddess Selene">
<defs>
<radialGradient id="gs-notte" cx=".5" cy=".38" r=".8"><stop offset="0" stop-color="#8d2350"/><stop offset=".55" stop-color="#47102b"/><stop offset="1" stop-color="#1d0913"/></radialGradient>
<radialGradient id="gs-luna" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#fff3df"/><stop offset=".7" stop-color="#eccfa8"/><stop offset="1" stop-color="#cfa070"/></radialGradient>
<linearGradient id="gs-pelle" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3cdb8"/><stop offset=".55" stop-color="#e0a78e"/><stop offset="1" stop-color="#b9745f"/></linearGradient>
<linearGradient id="gs-nero" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#54243b"/><stop offset=".45" stop-color="#1c0812"/><stop offset="1" stop-color="#0c0307"/></linearGradient>
<linearGradient id="gs-oro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe9c2"/><stop offset=".5" stop-color="#c79a57"/><stop offset="1" stop-color="#f0d6a2"/></linearGradient>
<clipPath id="gs-viso"><path d="M112 150C109 200 122 234 160 256C198 234 211 200 208 150Z"/></clipPath>
</defs>
<rect width="320" height="400" fill="url(#gs-notte)"/>
<g fill="#fff3df"><circle cx="36" cy="62" r="1.3"/><circle cx="66" cy="28" r=".9"/><circle cx="282" cy="46" r="1.4"/><circle cx="298" cy="118" r=".9"/><circle cx="22" cy="142" r=".9"/><circle cx="252" cy="22" r="1"/><circle cx="296" cy="214" r="1.2"/><circle cx="26" cy="232" r="1.1"/></g>
<circle cx="160" cy="150" r="128" fill="none" stroke="url(#gs-oro)" stroke-width=".8" opacity=".7"/>
<circle cx="160" cy="150" r="112" fill="url(#gs-luna)" opacity=".93"/>
<path d="M98 158C82 220 98 284 62 344C108 362 130 318 130 256L190 256C190 318 212 362 258 344C222 284 238 220 222 158Z" fill="url(#gs-nero)"/>
<path d="M104 190C98 240 106 290 84 332M216 190C222 240 214 290 236 332M114 220C112 266 114 300 100 338M206 220C208 266 206 300 220 338" fill="none" stroke="#8a4663" stroke-width="1.1" opacity=".6"/>
<path d="M124 288C100 302 62 306 44 332C34 348 30 374 28 400H292C290 374 286 348 276 332C258 306 220 302 196 288C186 306 134 306 124 288Z" fill="url(#gs-pelle)"/>
<path d="M140 230C141 262 138 280 122 291Q160 312 198 291C182 280 179 262 180 230Z" fill="#cf957d"/>
<path d="M130 316Q148 321 158 332M190 316Q172 321 162 332" fill="none" stroke="#a8644f" stroke-width="1.4" opacity=".5"/>
<path d="M88 312C84 332 86 350 92 368M232 312C236 332 234 350 228 368" fill="none" stroke="#12050b" stroke-width="5"/>
<path d="M66 400C68 376 80 362 104 360C130 358 150 366 160 384C170 366 190 358 216 360C240 362 252 376 254 400Z" fill="url(#gs-nero)"/>
<path d="M68 392C72 372 84 362 104 360C130 358 150 366 160 384C170 366 190 358 216 360C236 362 248 372 252 392" fill="none" stroke="url(#gs-oro)" stroke-width="1.3"/>
<path d="M112 150C109 200 122 234 160 256C198 234 211 200 208 150Z" fill="url(#gs-pelle)"/>
<g clip-path="url(#gs-viso)"><ellipse cx="160" cy="172" rx="150" ry="32" transform="rotate(-7 160 172)" fill="#5a1a2e" opacity=".5"/><path d="M118 214Q132 222 137 238M202 210Q188 220 183 238" fill="none" stroke="#c4705f" stroke-width="7" opacity=".28"/></g>
<path d="M153 205Q160 210 167 204" fill="none" stroke="#a45c4a" stroke-width="1.6" stroke-linecap="round"/>
<path d="M141 222C148 215 155 212.500 160 216C165 212.500 172 215 179 221C170 224 150 224.500 141 222Z" fill="#a80f3c"/>
<path d="M141 222C150 224.500 170 224 179 221C174 233 167 237 160 237C153 237 146 233 141 222Z" fill="#d6285a"/>
<path d="M152 230Q160 234 169 229" fill="none" stroke="#ffc3d2" stroke-width="1.8" stroke-linecap="round" opacity=".75"/>
<circle cx="184" cy="215" r="1.500" fill="#4a1420"/>
<path d="M96 150C97 92 118 66 162 64C206 65 224 92 225 142Z" fill="url(#gs-nero)"/>
<path d="M96 132Q160 148 224 124L225 142Q160 164 96 151Z" fill="#a3245c"/>
<ellipse cx="160" cy="158" rx="148" ry="33" transform="rotate(-7 160 158)" fill="url(#gs-nero)"/>
<path d="M15 175C60 196 230 178 305 139" fill="none" stroke="url(#gs-oro)" stroke-width="1" opacity=".8"/>
<path d="M208 122c13-11 13-29 0-38c22 4 28 32 0 38Z" fill="url(#gs-oro)"/>
<g fill="url(#gs-oro)"><circle cx="110" cy="214" r="2.600"/><path d="M110 218l5 13-5 11-5-11z"/><circle cx="211" cy="208" r="2.600"/><path d="M211 212l5 13-5 11-5-11z"/></g>
<path d="M139 266Q160 277 181 266L182 278Q160 290 138 278Z" fill="#12050b"/>
<path d="M160 284c7 3 9 11 3 16c1-6-1-11-7-13c1-2 2-3 4-3Z" fill="url(#gs-oro)"/>
</svg>`;

const muta=t=>typeof t!=="string"?t:t==="Madame"?NOME:t.replace(/Madame/g,TITOLO).replace(/Rosa Hub/g,"Hariel");
const el0=el,testoNodo=Object.getOwnPropertyDescriptor(Node.prototype,"textContent");
el=function(tag,testo,classe,padre,click){
 const e=el0(tag,muta(testo),classe,padre,click);
 // Le frasi della sessione cambiano dopo la creazione
 if(classe==="frase")Object.defineProperty(e,"textContent",{configurable:true,get(){return testoNodo.get.call(this)},set(v){testoNodo.set.call(this,muta(v))}});
 return e};
const voceMenu=TAB.find(x=>x[0]==="madame");if(voceMenu)voceMenu[1]=TITOLO;

document.title="Hariel";
const meta=document.querySelector("meta[name=apple-mobile-web-app-title]");if(meta)meta.content="Hariel";
const sipario=document.querySelector(".sipario span");if(sipario)sipario.textContent="Hariel";
const home0=pagine.home;
pagine.home=function(){home0();const t=app.querySelector(".testata");if(t)t.textContent="Hariel"};

let ritratto="";
try{ritratto=localStorage.getItem(RIT)||""}catch(e){}
function saluto(){
 const h=new Date().getHours(),n=dati.nome||"Hariel";
 if(!dati.mad)return"Entra solo se lo desideri.";
 if(dati.ord)return"Hai un ordine in sospeso, "+n+".";
 return h<6?"La notte è mia, "+n+". E anche tu.":h<12?"Sei mattiniera, "+n+". Mi piace.":h<18?"In ginocchio con la mente, "+n+".":"Ti aspettavo, "+n+". Avvicinati."}
const madame0=pagine.madame;
pagine.madame=function(){
 madame0();
 const t=app.querySelector(".testa");
 if(t){
  t.className="altare";t.replaceChildren();
  const q=el("div","","quadro",t);
  if(ritratto){const i=el("img","","",q);i.src=ritratto;i.alt="Ritratto di "+NOME}else q.innerHTML=RITRATTO;
  el("h1",NOME,"",t);el("p",saluto(),"",t)}
 if(!dati.mad)return;
 const c=card("Il ritratto","Puoi sostituirlo con un'immagine tua. Resta solo sul telefono.");
 const f=el("input","","",c);f.type="file";f.accept="image/*";f.setAttribute("aria-label","Scegli un ritratto");
 f.onchange=()=>{
  if(!f.files[0])return;
  const u=URL.createObjectURL(f.files[0]),i=new Image();
  i.onerror=()=>{URL.revokeObjectURL(u);alert("Immagine non leggibile.")};
  i.onload=()=>{
   const s=Math.min(1,1000/Math.max(i.width,i.height)),k=document.createElement("canvas");
   k.width=Math.round(i.width*s);k.height=Math.round(i.height*s);k.getContext("2d").drawImage(i,0,0,k.width,k.height);
   URL.revokeObjectURL(u);
   const nuovo=k.toDataURL("image/jpeg",.82);
   try{localStorage.setItem(RIT,nuovo);ritratto=nuovo;mostra()}catch(e){alert("Spazio insufficiente per salvare il ritratto.")}};
  i.src=u};
 if(ritratto)el("button","Torna al ritratto originale","link",c,()=>{ritratto="";try{localStorage.removeItem(RIT)}catch(e){}mostra()})};
mostra();
})();
