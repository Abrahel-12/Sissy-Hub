// Versione da scrivania: barra laterale, due colonne, tastiera, installazione e backup in un file.
(()=>{
const s=document.createElement("style");
s.textContent=`
/* Su Apple restano i caratteri di sistema; altrove se ne usano due simili, inclusi nel sito */
@font-face{font-family:Didot;src:local("Didot"),url(caratteri/bodoni-moda-latin-wght-normal.woff2) format("woff2");font-weight:400 900;font-display:swap}
@font-face{font-family:Didot;font-style:italic;src:local("Didot Italic"),local("Didot-Italic"),url(caratteri/bodoni-moda-latin-wght-italic.woff2) format("woff2");font-weight:400 900;font-display:swap}
@font-face{font-family:"Avenir Next";src:local("Avenir Next"),local("AvenirNext-Regular"),url(caratteri/figtree-latin-wght-normal.woff2) format("woff2");font-weight:300 900;font-display:swap}
.lato{display:none}
@media(min-width:700px) and (max-width:999px){main{max-width:720px}.vetrina{grid-template-columns:repeat(3,1fr)}.provino .vetrina{grid-template-columns:repeat(4,1fr)}}
@media(hover:hover){button{cursor:pointer}.link:hover{text-decoration:underline;text-underline-offset:4px}.btn:hover{filter:brightness(1.08)}.vuoto:hover,.chip button:not(.on):hover{background:color-mix(in srgb,var(--acc) 9%,transparent)}.riga:not(:disabled):hover{padding-left:6px}.riga{transition:padding .2s}.capo .foto{transition:transform .3s,box-shadow .3s}.capo .foto:hover{transform:translateY(-4px);box-shadow:0 18px 34px -18px #4a173866}}
@media(min-width:1000px){
 body{padding-left:228px}
 nav{left:0!important;right:auto;top:0;bottom:0;width:228px;margin:0;padding:126px 18px 24px;flex-direction:column;justify-content:flex-start;gap:4px;border-width:0 1px 0 0;z-index:20;overflow-y:auto}
 nav button{flex:none;display:flex;align-items:center;gap:15px;padding:13px 16px;font-size:16px;text-align:left;opacity:.78;border-radius:3px}
 nav svg{margin:0;width:21px;height:21px}
 nav button:hover{opacity:1;background:color-mix(in srgb,var(--acc) 8%,transparent)}
 nav .on{background:color-mix(in srgb,var(--acc) 12%,transparent);font-weight:600}
 .lato{display:block;position:fixed;left:0;width:228px;z-index:21;padding:0 34px;color:var(--h2)}
 body[data-stanza=madame] .lato{color:#ffd3e2}
 .lato.nome{top:38px;font:46px/1 Didot,Georgia,serif;letter-spacing:-.03em;border:0;background:none;text-align:left}
 .lato.giu{bottom:26px;padding:0 18px}
 .lato.giu button{width:100%;padding:14px;border:1px solid var(--acc);border-radius:3px;background:none;color:var(--acc)}
 .lato.giu button:hover{background:var(--h2);border-color:var(--h2);color:#fff}
 main{max-width:1060px;padding:0 44px 70px}
 .testa{margin:0 0 40px}
 .scorri{margin-left:0;margin-right:0;padding:0;flex-wrap:wrap;row-gap:4px}
 .vetrina{grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:34px 22px}
 .look .vetrina{grid-template-columns:repeat(6,1fr)}
 /* Pagine con più riquadri: due colonne */
 main:not(:has(>.scena,>.copertina,>.altare)):has(>.card~.card){columns:2;column-gap:28px}
 main:not(:has(>.scena,>.copertina,>.altare)):has(>.card~.card)>:not(.card){column-span:all}
 main>.card{break-inside:avoid}
 main:not(:has(>.scena,>.copertina,>.altare)):not(:has(>.card~.card))>:not(.testa):not(:has(.vetrina)):not(.scorri){max-width:760px;margin-left:auto;margin-right:auto}
 main>.btn,main>.vuoto{max-width:520px;margin-left:auto;margin-right:auto;display:block}
 /* Home e Goddess: immagine fissa a sinistra, contenuti a destra */
 main:has(>.copertina),main:has(>.altare){max-width:none;padding:0;display:grid;grid-template-columns:minmax(360px,42%) minmax(0,1fr);align-items:start}
 main>.copertina,main>.altare{grid-column:1;grid-row:1/span 80;position:sticky;top:0;height:100vh;margin:0}
 main:has(>.copertina)>:not(.copertina),main:has(>.altare)>:not(.altare){grid-column:2;width:min(620px,100% - 88px);margin-left:auto;margin-right:auto}
 main:has(>.copertina)>:nth-child(2),main:has(>.altare)>:nth-child(2){margin-top:56px}
 main:has(>.copertina)>:last-child,main:has(>.altare)>:last-child{margin-bottom:70px}
 .copertina{display:flex;flex-direction:column;padding:26px 34px 34px;container-type:inline-size}
 .copertina .testata{font-size:min(35cqw,250px)}.posa{margin-top:-2%;width:min(68%,52vh)}
 .nastro,.nastro .vetrina{margin-left:0;margin-right:0}
 /* Camerino: scena grande a sinistra, comandi a destra */
 main:has(>.scena){max-width:none;padding:0;display:grid;grid-template-columns:minmax(0,1fr) 430px;align-items:start}
 main>.scena{grid-column:1;grid-row:1/span 80;height:100vh;margin:0}
 main:has(>.scena)>:not(.scena){grid-column:2;margin-left:28px;margin-right:28px}
 main:has(>.scena)>:nth-child(2){margin-top:30px}
 .provino .vetrina{grid-template-columns:repeat(3,1fr);gap:16px 10px}
 .scena .su{padding:11px 20px}.scena .viste{bottom:20px;right:20px}.scena .arnesi{right:20px;top:20px}
}
@media(min-width:1500px){main:has(>.scena){grid-template-columns:minmax(0,1fr) 520px}.provino .vetrina{grid-template-columns:repeat(4,1fr)}main{max-width:1180px}}`;
document.head.append(s);

// Barra laterale
const nome=document.createElement("button");nome.className="lato nome";nome.textContent="Hariel";nome.setAttribute("aria-label","Vai alla Home");nome.onclick=()=>{tab="home";mostra()};
const giu=document.createElement("div");giu.className="lato giu";const cam=document.createElement("button");cam.textContent="Camerino 3D";cam.onclick=()=>{if(!window.CAMERINO)return;tab="armadio";document.body.dataset.stanza=tab;[...nav.children].forEach((b,i)=>b.className=TAB[i][0]===tab?"on":"");CAMERINO();scrollTo(0,0)};giu.append(cam);
document.body.append(nome,giu);
const vedi=()=>{nome.style.display=giu.style.display=nav.style.display==="none"?"none":"";document.body.style.paddingLeft=nav.style.display==="none"?"0":""};
new MutationObserver(vedi).observe(nav,{attributes:true,attributeFilter:["style"]});vedi();

// Esc torna indietro
addEventListener("keydown",e=>{
 if(e.key!=="Escape"||document.fullscreenElement||document.querySelector(".palco,dialog[open]"))return;
 const b=[...app.querySelectorAll("button")].find(x=>/^‹/.test(x.textContent));if(b)b.click()});

// Backup in un file: serve anche per portare i dati dal telefono al computer
const valido=x=>x&&typeof x==="object"&&["note","perc","capi","cat"].every(k=>Array.isArray(x[k]))&&x.fatte&&Object.values(x.fatte).every(Array.isArray);
const profilo0=profilo;
profilo=function(){
 profilo0();const c=card("Dal telefono al computer","I dati restano nel browser che usi, quindi ogni dispositivo ha i suoi. Scarica il file qui, aprilo sull'altro dispositivo e scegli «Carica». Le foto e il personaggio 3D non sono inclusi.");
 el("button","Scarica il backup","btn",c,()=>{const b=new Blob([JSON.stringify(dati)],{type:"application/json"}),u=URL.createObjectURL(b),a=document.createElement("a"),d=new Date();a.href=u;a.download="rosa-hub-backup-"+d.toISOString().slice(0,10)+".json";a.click();setTimeout(()=>URL.revokeObjectURL(u),5e3)});
 const l=el("label","Carica un backup","campo",c),f=el("input","","",l);f.type="file";f.accept=".json,application/json";const m=el("p","","",c);m.setAttribute("role","status");
 f.onchange=async()=>{const x=f.files[0];if(!x)return;f.value="";try{const y=Object.assign(vuoto(),JSON.parse(await x.text()));if(!valido(y))throw 0;if(!confirm("Sostituire i dati di questo dispositivo con quelli del file?"))return;dati=y;salva();tema();mostra()}catch(e){m.textContent="Questo file non è un backup del Rosa Hub."}};
 const prima=[...app.querySelectorAll(".card")].find(x=>/^Backup/.test(x.textContent));if(prima)app.insertBefore(c,prima)};

// Installabile come app dal browser del computer
const mf=document.createElement("link");mf.rel="manifest";mf.href="manifest.webmanifest";document.head.append(mf);
if(tab==="home"&&dati.ok)mostra(true);
})();
