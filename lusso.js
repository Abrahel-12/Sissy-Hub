const stile=document.createElement("style");
stile.textContent=`
[data-tema=cipria]{--ink:#3b1626;--acc:#9c2154;--a:#fcf4f3;--b:#f6dfe3;--carta:#fffdfc;--campo:#fff;--h1:#c4507f;--h2:#6f1239;--filo:#d9b99a}
body{font:15px/1.65 "Avenir Next",-apple-system,sans-serif}
main{padding-left:20px;padding-right:20px}
h1{font:400 44px/1.08 Didot,Georgia,serif;letter-spacing:-.5px}
h2{font:400 27px/1.2 Didot,Georgia,serif}
.testa{margin:0 -20px 34px;padding:calc(40px + env(safe-area-inset-top)) 34px 36px;text-align:center;background:linear-gradient(102deg,transparent 6%,#ffffff2e 17%,transparent 28%,#00000024 39%,transparent 49%,#ffffff26 59%,transparent 71%,#00000024 86%,transparent),linear-gradient(172deg,var(--h1),var(--h2) 85%)}
.testa:after{display:none}
.testa:before{content:"";position:absolute;inset:calc(12px + env(safe-area-inset-top)) 12px 12px;border:1px solid #f1d9b88c;pointer-events:none}
.testa>svg{width:34px;height:34px;color:#f4dfc2;display:block;margin:0 auto 12px}
.testa p{font-size:17px;opacity:.92}
.testa .link{position:relative}
.tondo{right:24px;top:calc(24px + env(safe-area-inset-top));background:none;border:0}
.stato{text-align:left;border-top:1px solid #f1d9b866;padding-top:18px}
.card{border-radius:3px;outline:0;border:1px solid color-mix(in srgb,var(--filo) 55%,transparent);box-shadow:0 18px 40px -26px #3b162666;padding:28px 22px}
.btn,.vuoto{border-radius:2px;font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;padding:17px 12px}
.btn{background:linear-gradient(172deg,var(--h1),var(--h2));box-shadow:none}
input,textarea,select{border-radius:2px;font-size:16px}
.chip button{border-radius:2px;border-color:var(--filo);font-size:14px}
.chip .on{border-color:var(--h2)}
.ordine blockquote{font-size:28px;line-height:1.32}
.griglia{counter-reset:g}
.griglia .card{counter-increment:g;padding:20px 18px}
.griglia .card:before{content:counter(g,decimal-leading-zero);display:block;color:var(--acc);font-size:15px;border-bottom:1px solid var(--filo);padding-bottom:8px;margin-bottom:12px}
.griglia .card span{display:none}
.linea{height:2px}
nav{left:0;right:0;bottom:0;max-width:none;border-radius:0;border-width:1px 0 0;padding:10px 4px calc(8px + env(safe-area-inset-bottom));box-shadow:none}
nav svg{stroke-width:1.2}
.scorri{display:flex;gap:22px;overflow-x:auto;margin:0 -20px 20px;padding:0 20px;scrollbar-width:none;border-bottom:1px solid var(--filo)}
.scorri::-webkit-scrollbar{display:none}
.scorri button{border:0;background:none;white-space:nowrap;padding:10px 0;font:18px Didot,Georgia,serif;opacity:.65;border-bottom:2px solid transparent}
.scorri .on{opacity:1;color:var(--acc);border-color:var(--acc)}
.vetrina{display:grid;grid-template-columns:1fr 1fr;gap:26px 14px;margin-bottom:28px}
.capo{min-width:0}
.foto{display:block;width:100%;border:0;padding:12px;background:radial-gradient(circle at 50% 38%,#fff,#f5e6e6 72%,#ead3d6)}
.foto svg{width:100%;height:auto;display:block}
.capo .nome{font:17px/1.25 Didot,Georgia,serif;margin:10px 0 4px;overflow-wrap:anywhere}
.capo .link{font-size:13px;padding:7px 12px 7px 0}
.grande{padding:30px 60px;margin-bottom:18px}
`;
document.head.append(stile);

const defs=document.createElement("div");
defs.style.cssText="position:absolute;width:0;height:0;overflow:hidden";
defs.innerHTML=`<svg width="0" height="0" aria-hidden="true"><defs>
<linearGradient id="lucido" x1="0" y1="0" x2="1" y2=".35"><stop offset="0" stop-color="#000" stop-opacity=".2"/><stop offset=".28" stop-color="#fff" stop-opacity=".38"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset=".72" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity=".26"/></linearGradient>
<linearGradient id="oro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3dfb6"/><stop offset=".5" stop-color="#c39a5a"/><stop offset="1" stop-color="#ecd3a0"/></linearGradient>
<pattern id="p-p" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.4" fill="#fff"/><circle cx="7" cy="7" r="1.4" fill="#fff"/></pattern>
<pattern id="p-s" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 1.5H7" stroke="#fff" stroke-width="2" stroke-opacity=".75"/></pattern>
<pattern id="p-q" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 3H10M3 0V10" stroke="#fff" stroke-width="3" stroke-opacity=".45"/><path d="M0 8H10M8 0V10" stroke="#000" stroke-width=".7" stroke-opacity=".4"/></pattern>
<pattern id="p-f" width="16" height="16" patternUnits="userSpaceOnUse"><g fill="#fff" fill-opacity=".85"><circle cx="5" cy="3" r="1.8"/><circle cx="3" cy="5" r="1.8"/><circle cx="7" cy="5" r="1.8"/><circle cx="5" cy="7" r="1.8"/></g><circle cx="5" cy="5" r="1.2" fill="#d99a3f"/><circle cx="13" cy="12" r="1.5" fill="#e0558f"/></pattern>
<pattern id="p-z" width="8" height="8" patternUnits="userSpaceOnUse"><g fill="none" stroke="#fff" stroke-width=".7" stroke-opacity=".75"><circle cx="4" cy="4" r="2.6"/><path d="M0 0L2 2M8 0L6 2M0 8L2 6M8 8L6 6M4 2.5V5.5M2.5 4H5.5"/></g></pattern>
<pattern id="p-l" width="9" height="9" patternUnits="userSpaceOnUse"><g fill="#fff"><circle cx="1" cy="2" r=".8"/><circle cx="5" cy="1" r=".5"/><circle cx="7.5" cy="4" r=".9"/><circle cx="3" cy="5.5" r=".6"/><circle cx="6" cy="8" r=".7"/></g></pattern>
<pattern id="p-a" width="13" height="13" patternUnits="userSpaceOnUse"><g fill="none" stroke="#2a1710" stroke-width="1.5" stroke-linecap="round"><path d="M2 4Q4 1 6 3M7 5Q6 7 4 7M9 10Q11 8 12 11M8 1L10 2M2 11L4 12"/></g></pattern>
<pattern id="p-r" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0L6 6M6 0L0 6" stroke="#fff" stroke-width=".9" stroke-opacity=".8"/></pattern>
</defs></svg>`;
document.body.append(defs);

const COL={r:"#f0a3c1",f:"#cf1f6e",c:"#f1cfcb",b:"#faf5ef",n:"#2a2228",o:"#b3142f",l:"#c3a6e0",v:"#6d3b9a",a:"#ecdfc8",d:"#c9a25a",g:"#b9bcc6",z:"#a9cbea",m:"#aedcc8",p:"#f3b592",k:"#8a5a3f",y:"#f0d06c",u:"#25345f",e:"#2f6b54",h:"#6b1230",s:"#dcae92"};
const GAMBE="M18 12H38L35 66L36 88L50 98Q54 106 44 106H26Q22 104 23 96L24 66ZM52 12H72L69 66L70 88L84 98Q88 106 78 106H60Q56 104 57 96L58 66Z";
const TACCO="M14 40Q22 44 30 60Q44 76 62 78L84 84Q92 90 84 92H58Q40 90 28 72L24 94H19L17 62Q12 50 14 40Z";
const FORME={
slip:["M36 30Q43 24 50 32Q57 24 64 30L63 52Q74 85 76 108Q50 114 24 108Q26 85 37 52Z","M36 30L39 10M64 30L61 10"],
skater:["M34 14L42 14Q50 26 58 14L66 14L64 48L84 88Q50 98 16 88L36 48Z","M36 48H64M42 52L34 90M50 52V93M58 52L66 90"],
gala:["M35 22Q43 16 50 24Q57 16 65 22L62 48Q80 85 88 108Q50 114 12 108Q20 85 38 48Z","M38 48Q50 52 62 48M46 54L36 109M54 54L64 109"],
tubino:["M36 12L43 12Q50 22 57 12L64 12L66 30Q60 46 68 62L65 102H35L32 62Q40 46 34 30Z","M50 86V102"],
manica:["M38 14Q50 22 62 14L74 20L84 52L75 55L66 34L63 50L80 100Q50 108 20 100L37 50L34 34L25 55L16 52L26 20Z","M37 50H63M44 54L37 102M56 54L63 102"],
sirena:["M35 22Q43 16 50 24Q57 16 65 22L62 46Q70 60 62 84L82 108Q50 114 18 108L38 84Q30 60 38 46Z","M38 84Q50 90 62 84M46 90L38 109M54 90L62 109"],
camicia:["M38 22L50 30L62 22L76 28L88 72L77 75L68 48L69 94H31L32 48L23 75L12 72L24 28Z","M50 30V94M38 22L44 38L50 30L56 38L62 22M53 48h1M53 60h1M53 72h1"],
tee:["M38 24Q50 34 62 24L84 36L77 54L68 48V92H32V48L23 54L16 36Z","M38 24Q50 37 62 24"],
cami:["M34 36Q42 30 50 40Q58 30 66 36L69 90Q50 95 31 90Z","M34 36L37 14M66 36L63 14"],
corset:["M32 32Q41 24 50 34Q59 24 68 32L63 58L69 88L50 96L31 88L37 58Z","M41 30L43 58L40 92M59 30L57 58L60 92M46 44L54 50M54 44L46 50M46 56L54 62M54 56L46 62M46 68L54 74M54 68L46 74"],
maglia:["M36 24Q50 32 64 24L80 32L90 80L78 84L70 54V94H30V54L22 84L10 80L20 32Z","M30 88H70M36 24Q50 37 64 24M77 78L89 74M23 78L11 74"],
bardot:["M24 36Q50 26 76 36L86 58L74 62L68 52L67 78H33L32 52L26 62L14 58Z","M23 42Q50 33 77 42"],
mini:["M34 36H66L74 82Q50 87 26 82Z","M34 42H66"],
pieghe:["M34 34H66L84 82L76 86L68 82L59 87L50 83L41 87L32 82L24 86L16 82Z","M34 41H66M39 41L30 83M45 41L41 86M50 41V83M55 41L59 86M61 41L70 83"],
tutu:["M36 36H64L66 42Q98 56 92 74Q84 82 76 74Q68 84 59 76Q50 86 41 76Q32 84 24 74Q16 82 8 74Q2 56 34 42Z","M34 42H66M40 44L24 72M46 44L41 75M54 44L59 75M60 44L76 72"],
matita:["M35 26H65Q72 44 70 60L64 104H36L30 60Q28 44 35 26Z","M35 33H65M50 90V104"],
lunga:["M37 16H63L84 106Q50 113 16 106Z","M37 23H63M44 23L34 108M56 23L66 108"],
ruota:["M37 26H63L90 88Q70 98 50 94Q30 98 10 88Z","M37 33H63M43 33L30 93M50 33V94M57 33L70 93"],
regg:["M18 52Q20 40 34 42Q46 46 50 58Q54 46 66 42Q80 40 82 52Q80 74 66 74Q54 74 50 62Q46 74 34 74Q20 74 18 52Z","M26 43L30 18M74 43L70 18"],
culotte:["M18 46Q50 54 82 46L78 62Q62 66 56 84Q50 88 44 84Q38 66 22 62Z","M19 51Q50 59 81 51"],
completo:["M28 34Q30 26 38 27Q47 30 50 38Q53 30 62 27Q70 26 72 34Q70 50 62 50Q53 50 50 41Q47 50 38 50Q30 50 28 34ZM26 72Q50 78 74 72L71 84Q59 87 55 98Q50 102 45 98Q41 87 29 84Z","M33 28L36 10M67 28L64 10"],
body:["M34 34Q42 26 50 36Q58 26 66 34L62 58L72 76Q58 82 55 102Q50 106 45 102Q42 82 28 76L38 58Z","M34 34L38 12M66 34L62 12M50 36V72"],
vestaglia:["M38 14L50 44L62 14L78 22L92 66L79 71L70 46L76 108H24L30 46L21 71L8 66L22 22Z","M38 14L50 44L62 14M50 44V108M31 58H69M50 58L42 76M50 58L56 78"],
giarretta:["M26 36Q50 42 74 36L78 54Q50 64 22 54Z","M28 56L24 88M42 59L40 90M58 59L60 90M72 56L76 88M21 88h6M37 90h6M57 90h6M73 88h6"],
baby:["M35 32Q43 24 50 34Q57 24 65 32L64 48L82 94Q50 102 18 94L36 48Z","M35 32L38 12M65 32L62 12M36 48Q50 52 64 48M50 50V97"],
alte:[GAMBE,"M18 18H38M18 24H37M52 18H72M52 24H71"],
collant:["M30 10H70L74 40L68 76L70 102Q70 108 62 108H56L52 44H48L44 108H38Q30 108 30 102L32 76L26 40Z","M30 17H70M50 17V44"],
corte:["M16 42H38L37 70L50 82Q54 92 44 92H24Q18 90 19 80ZM52 42H74L73 70L86 82Q90 92 80 92H60Q54 90 55 80Z","M16 50H38M52 50H74"],
parigine:["M18 34H38L35 68L36 88L50 98Q54 106 44 106H26Q22 104 23 96L23 68ZM52 34H72L69 68L70 88L84 98Q88 106 78 106H60Q56 104 57 96L57 68Z","M18 40H38M18 45H37M52 40H72M52 45H71"],
scalda:["M20 20H42L45 100H17ZM58 20H80L83 100H55Z","M20 28H42M18 90H44M58 28H80M56 90H82M26 30V88M32 30V88M38 30V88M64 30V88M70 30V88M76 30V88"],
deco:[TACCO,"M30 60Q44 76 62 78"],
jane:[TACCO,"M27 56Q38 48 50 75"],
plateau:[TACCO,"M30 60Q44 76 62 78","M52 92H88V102H56Z"],
sandalo:["M14 62Q30 70 46 84L84 86Q90 92 82 93H46Q34 88 24 76L22 98H17L14 70Z","M16 62Q20 40 30 38Q38 42 28 68M60 86Q66 66 80 86M18 46H33"],
stivale:["M26 10H52L50 60Q54 74 70 80L86 86Q92 94 84 96H54L38 86L34 104H28L28 70Z","M26 18H52M46 20V62"],
balle:["M12 66Q24 72 40 72Q56 70 64 74Q84 78 90 86Q92 92 84 92H18Q8 88 12 66Z","M16 88H86","M66 74l-9-6v11zM66 74l9-6v11z"],
sneaker:["M14 52Q24 58 34 50L56 70Q82 74 88 86V94H14Z","M14 86H88M40 56l-6 6M46 61l-6 6M52 66l-6 6"],
mule:["M48 68Q66 60 84 80Q92 90 84 92H18Q12 88 16 84L46 84Z","M48 68L46 84"],
collana:["M50 84L58 94L50 106L42 94Z","M22 20Q24 78 50 84Q76 78 78 20"],
perle:["M50 88a5 5 0 1 0 .1 0Z","","","M22 24Q24 80 50 86Q76 80 78 24"],
borsa:["M18 50H82L88 98Q50 104 12 98Z","M34 50Q34 22 50 22Q66 22 66 50M16 68H84","M45 63h10v11h-10z"],
clutch:["M14 44H86V88H14Z","M14 44L50 70L86 44","M46 66h8v8h-8z"],
orecchini:["M28 50L38 72L28 92L18 72ZM72 50L82 72L72 92L62 72Z","M28 50V36a5 5 0 1 1 6-5M72 50V36a5 5 0 1 1 6-5"],
guanti:["M38 108L42 54Q36 42 35 30Q39 26 43 38L44 18Q48 13 49 20L51 13Q55 10 56 18L58 17Q62 15 61 27L60 44L67 36Q72 38 63 55L60 108Z","M39 98H60"],
choker:["M18 48Q50 74 82 48L82 60Q50 88 18 60Z","","M50 72l6 9-6 10-6-10z"],
fiocco:["M50 56C34 34 14 36 14 44V74C14 82 34 80 50 62C66 80 86 82 86 74V44C86 36 66 34 50 56ZM46 62L32 98L42 94L50 70L58 94L68 98L54 62Z","M46 54V64H54V54Z"],
cerchietto:["M16 96Q14 22 50 22Q86 22 84 96L76 96Q76 32 50 32Q24 32 24 96Z","","M50 26l-14-10v20zM50 26l14-10v20z"],
cappello:["M30 62Q30 30 50 30Q70 30 70 62Q92 64 94 74Q50 90 6 74Q8 64 30 62Z","M30 56Q50 65 70 56"],
cintura:["M8 52H92V68H8Z","M66 60h1M73 60h1M80 60h1","M38 46H60V74H38ZM43 51V69H55V51Z"],
foulard:["M50 16L90 56L50 104L10 56Z","M50 26L80 56L50 92L20 56Z"],
occhiali:["M10 48Q28 40 44 50Q46 74 28 74Q10 72 10 48ZM90 48Q72 40 56 50Q54 74 72 74Q90 72 90 48Z","M44 52Q50 46 56 52"],
anello:["M50 22L62 36L50 52L38 36Z","M50 52a24 24 0 1 0 .1 0M38 36H62"],
ventaglio:["M50 96L10 46Q50 8 90 46Z","M50 96L26 34M50 96L42 27M50 96L58 27M50 96L74 34"],
parrucca:["M50 14Q84 14 82 60L86 106H64L66 56Q50 44 34 56L36 106H14L18 60Q16 14 50 14Z","M50 15Q34 26 27 100M50 15Q66 26 73 100"],
rossetto:["M40 52V26L60 16V52Z","","M37 52H63V70H37ZM34 72H66V106H34Z"],
smalto:["M32 60Q32 54 42 52H58Q68 54 68 60V100Q68 106 62 106H38Q32 106 32 100Z","","M42 14H58V50H42Z"],
profumo:["M26 48H74V104H26Z","M36 66H64V86H36Z","M42 24H58V38H42ZM38 40H62V48H38Z"],
palette:["M14 40H86V92H14Z","","M22 48h14v14H22zM43 48h14v14H43zM64 48h14v14H64zM22 70h14v14H22zM43 70h14v14H43zM64 70h14v14H64z"],
vasetto:["M20 56H80V92Q80 100 72 100H28Q20 100 20 92Z","M34 70H66V86H34Z","M18 38H82V54H18Z"],
tubo:["M40 54H60V106H40Z","","M42 12H58V52H42Z"],
pennello:["M36 44Q34 20 50 12Q66 20 64 44Z","","M40 46H60V60H40ZM45 62H55L52 108H48Z"],
crema:["M30 18H70L64 90H36Z","M40 40H60M42 48H58","M40 92H60V106H40Z"],
specchio:["M50 12a28 30 0 1 0 .1 0Z","M50 18a22 24 0 1 0 .1 0","M46 73H54V108H46Z"]
};

// Ogni riga: forma colore fantasia nome
const NEGOZIO={
Abiti:`slip r - Slip dress in raso rosa
slip n z Sottoveste nera in pizzo
slip a - Abito lingerie avorio
slip e - Slip dress smeraldo
slip d l Abito dorato con paillettes
slip l - Abito in seta lilla
slip o - Abito rosso in raso
slip s z Abito nudo con pizzo
skater r p Abito pin-up a pois rosa
skater n - Little black dress svasato
skater o p Abito anni Cinquanta rosso a pois
skater z q Vestito Vichy azzurro
skater r q Abito da bambola a quadretti
skater f - Abito fucsia da cocktail
skater b f Vestito bianco a fiori
skater n b Abito da cameriera elegante
skater m - Vestitino menta primaverile
skater y f Prendisole giallo fiorito
skater l l Abito lilla scintillante
gala r - Abito da principessa rosa
gala b z Abito da sposa in pizzo
gala z l Abito da ballo celeste
gala h - Abito da sera bordeaux
gala v - Abito da gala viola
gala c l Abito cipria con cristalli
gala n - Abito nero da teatro
gala e l Abito verde da red carpet
gala d - Abito in lamé oro
tubino n - Tubino nero classico
tubino r - Tubino rosa da segretaria
tubino b - Tubino bianco minimal
tubino u s Tubino blu a righe
tubino o - Tubino rosso da femme fatale
tubino k a Tubino leopardato
tubino g l Tubino argento disco
tubino h - Tubino in velluto vino
manica c f Abito a fiori con maniche
manica n p Abito nero a pois con maniche
manica h - Abito in maglia bordeaux
manica u - Abito collegiale blu
manica l f Abito boho lilla
manica b z Abito in sangallo bianco
manica k - Abito chemisier cuoio
manica r s Abito marinaro a righe rosa
sirena o l Abito a sirena in paillettes rosse
sirena n z Abito a sirena in pizzo nero
sirena f - Abito a sirena fucsia
sirena u - Abito a sirena blu notte
sirena c z Abito a sirena cipria
sirena g - Abito a sirena in raso argento`,
Top:`camicia b - Camicia bianca di popeline
camicia r - Blusa rosa in chiffon
camicia n - Camicia nera trasparente
camicia z s Camicia celeste a righe
camicia a - Blusa in seta avorio
camicia r p Camicetta a pois
camicia l f Blusa lilla a fiori
camicia h - Camicia in velluto bordeaux
camicia o q Camicia scozzese annodata
camicia b z Camicetta vittoriana in pizzo
tee r - T-shirt rosa essenziale
tee b s Maglietta alla marinara
tee n l T-shirt nera con strass
tee f - Baby tee fucsia
tee l - Maglietta lilla pastello
tee k a Maglietta animalier
tee b f T-shirt con fiori vintage
tee c z Maglia cipria con inserti
cami r - Canotta in raso rosa
cami n z Top lingerie nero
cami b - Canotta bianca a costine
cami d l Top dorato da sera
cami l - Canottina in seta glicine
cami e - Top verde smeraldo
cami o - Top rosso scollato
cami g l Top a paillettes argento
corset n - Bustier nero stringato
corset r z Corsetto rosa in pizzo
corset b - Bustino bianco da ballo
corset h - Corsetto in broccato vino
corset f - Bustier fucsia
corset d - Corsetto barocco oro
corset l f Bustino floreale lilla
corset z q Corsetto pastorella azzurro
maglia r - Cardigan rosa morbido
maglia b - Maglione bianco soffice
maglia c - Pullover in mohair cipria
maglia n - Maglia nera a collo tondo
maglia l s Maglione a righe lavanda
maglia h - Maglioncino bordeaux
maglia m - Pullover menta
maglia y - Maglia giallo burro
bardot r - Top Bardot rosa
bardot n - Top nero spalle scoperte
bardot b z Crop top in sangallo
bardot o p Top pin-up a pois rossi
bardot p f Top pesca fiorito
bardot v - Top viola con volant
bardot r q Crop top Vichy
bardot g l Top Bardot luccicante`,
Gonne:`mini n - Minigonna in similpelle nera
mini r - Minigonna rosa confetto
mini z - Mini in denim chiaro
mini k a Minigonna leopardata
mini g l Mini a paillettes argento
mini o q Mini scozzese rossa
mini h - Minigonna in velluto vino
mini f - Mini fucsia acceso
mini b z Minigonna di pizzo bianco
pieghe r - Gonna plissettata rosa
pieghe u - Gonna a pieghe blu college
pieghe o q Gonna kilt rossa
pieghe n - Gonna plissé nera
pieghe b - Gonna da tennis bianca
pieghe l - Gonnellina a pieghe lilla
pieghe r q Gonna Vichy a pieghe
pieghe e q Kilt verde scozzese
pieghe g - Gonna plissé metallizzata
tutu r - Tutù rosa da ballerina
tutu b - Tutù bianco del cigno
tutu n - Tutù nero gotico
tutu l l Tutù lilla con brillantini
tutu f - Tutù fucsia voluminoso
tutu z - Tutù celeste nuvola
tutu p - Tutù pesca sfumato
tutu c p Gonna in tulle cipria a pois
matita n - Gonna a matita nera
matita x - Longuette grigia da ufficio
matita r - Gonna a tubo rosa
matita o - Longuette rossa
matita n z Gonna a matita in pizzo
matita k - Gonna in pelle cuoio
matita b s Tubino gessato
matita h - Gonna aderente bordeaux
lunga b - Gonna lunga in lino bianco
lunga n - Gonna lunga in raso nero
lunga r f Gonna lunga a fiori rosa
lunga e - Gonna lunga verde bosco
lunga d - Gonna lunga in lamé
lunga v - Gonna gitana viola
lunga c - Gonna lunga in chiffon nudo
lunga p s Gonna estiva a righe pesca
ruota o p Gonna a ruota rossa a pois
ruota n - Gonna a ruota nera
ruota r - Gonna rosa anni Cinquanta
ruota y f Gonna a ruota con margherite
ruota z q Gonna midi a quadretti celesti
ruota c z Gonna a ruota in macramè
ruota m - Gonna midi menta
ruota h - Gonna in taffetà amaranto`,
Lingerie:`regg r z Reggiseno rosa in pizzo
regg n - Push-up nero
regg b - Reggiseno bianco liscio
regg o z Balconcino rosso
regg l - Bralette lilla
regg s - Reggiseno invisibile nudo
regg k a Reggiseno leopardato
regg f - Triangolo fucsia
culotte r z Culotte rosa in pizzo
culotte n z Brasiliana nera ricamata
culotte b - Slip bianco in cotone
culotte o - Slip rosso in raso
culotte l p Mutandine lilla a pois
culotte c - Slip a vita alta cipria
culotte z q Culotte Vichy celeste
culotte r s Slip a righe caramella
completo r - Completo in raso rosa
completo n z Completo nero in pizzo
completo b z Completo da sposa
completo o - Completo rosso passione
completo h - Completo in velluto bordeaux
completo l f Completo lilla floreale
completo c p Completo cipria a pois
completo e - Completo smeraldo
body n z Body nero ricamato
body r - Body rosa in raso
body b - Body bianco semplice
body o z Body rosso in tulle
body n r Body a rete
body d l Body gioiello dorato
vestaglia r - Vestaglia rosa di seta
vestaglia n z Vestaglia nera trasparente
vestaglia a - Vestaglia avorio da diva
vestaglia o f Kimono rosso fiorito
vestaglia z - Vestaglia celeste hollywoodiana
vestaglia l - Accappatoio in raso lilla
giarretta n - Reggicalze nero classico
giarretta r z Reggicalze rosa
giarretta b z Reggicalze bianco nuziale
giarretta o - Reggicalze rosso
baby r - Babydoll rosa in tulle
baby n z Babydoll nero
baby b - Babydoll bianco con piumette
baby l z Babydoll glicine
baby o - Babydoll rosso natalizio
baby p - Camicia da notte pesca
corset n z Guêpière nera
corset r - Guêpière rosa cipria
corset b z Bustino intimo bianco
corset v - Corsetto intimo viola`,
Calze:`alte n - Autoreggenti nere velate
alte n z Autoreggenti con balza in pizzo
alte b - Autoreggenti bianche
alte s - Calze nude con riga
alte n r Calze a rete nere
alte r - Autoreggenti rosa
alte o - Autoreggenti rosse
alte r s Calze a righe rosa e bianche
alte n p Autoreggenti a pois
alte h - Calze bordeaux coprenti
alte b r Calze a rete bianche
alte v - Autoreggenti viola
collant n - Collant neri trenta denari
collant s - Collant nudi effetto seta
collant n r Collant a rete larga
collant b - Collant bianchi da ballerina
collant r - Collant rosa pastello
collant n p Collant plumetis
collant g l Collant glitterati
collant h - Collant vinaccia
collant n f Collant neri floreali
collant n z Collant in pizzo
collant l - Collant lilla opachi
collant u - Collant blu notte
collant k a Collant animalier
collant b s Collant a righe bianche
corte b - Calzini bianchi con volant
corte r - Calzini rosa a costine
corte n l Calzini in lurex nero
corte b z Calzini in pizzo bianco
corte c - Calzini in mussola cipria
corte r p Calzini a pois
corte z s Calzini a righe celesti
corte y f Calzini con margherite
corte l - Calzini lavanda morbidi
corte o - Calzini rossi delle feste
parigine b - Parigine bianche
parigine n - Parigine nere
parigine r - Parigine rosa con fiocco
parigine n s Parigine a righe nere
parigine u - Calzettoni collegiali blu
parigine o q Parigine scozzesi
parigine l l Parigine lilla brillanti
parigine a - Parigine in cashmere avorio
scalda r - Scaldamuscoli rosa
scalda b - Scaldamuscoli bianchi in lana
scalda n - Scaldamuscoli neri da danza
scalda f - Scaldamuscoli fucsia anni Ottanta
scalda g l Scaldamuscoli argentati
scalda l s Scaldamuscoli rigati`,
Scarpe:`deco n - Décolleté nere in vernice
deco r - Décolleté rosa cipria
deco o - Décolleté rosse
deco s - Décolleté nude
deco k a Décolleté leopardate
deco b - Décolleté da sposa
deco d l Décolleté glitter oro
deco f - Décolleté fucsia in raso
deco e - Décolleté in velluto verde
jane n - Mary Jane nere
jane r - Mary Jane rosa
jane b - Mary Jane bianche
jane o - Mary Jane rosse lucide
jane h - Mary Jane in velluto vino
jane l - Mary Jane lilla
jane n p Mary Jane a pois
plateau n - Plateau neri vertiginosi
plateau r - Plateau rosa
plateau g l Plateau argento da palco
plateau b - Plateau bianchi
plateau f - Plateau fucsia in vernice
plateau o l Plateau rossi glitterati
plateau k - Plateau in cuoio anni Settanta
sandalo d - Sandali dorati con cinturino
sandalo n - Sandali neri a listini
sandalo r - Sandali rosa eleganti
sandalo g l Sandali gioiello argento
sandalo o - Sandali rossi da ballo
sandalo b - Sandali bianchi estivi
sandalo z - Sandali celesti in raso
sandalo s - Sandali color pelle
stivale n - Stivali neri al ginocchio
stivale k - Stivali cuoio da amazzone
stivale b - Stivali bianchi anni Sessanta
stivale r - Stivali rosa in vernice
stivale o - Stivali rossi
stivale g - Stivali metallizzati
stivale s - Stivali scamosciati sabbia
balle r - Ballerine rosa in raso
balle n - Ballerine nere
balle b z Ballerine in pizzo
balle o - Ballerine rosse
balle k a Ballerine maculate
balle c - Scarpette da danza
sneaker b - Sneakers bianche
sneaker r - Sneakers rosa pastello
sneaker l l Sneakers glitter lilla
mule r - Ciabattine rosa da boudoir
mule n - Mules nere eleganti
mule d - Mules dorate`,
Accessori:`collana d - Collana con pendente oro
collana g - Catenina con cristallo
collana o - Collana con rubino
collana r - Collana con quarzo rosa
perle b - Filo di perle classico
perle r - Perle rosa
perle n - Perle nere di Tahiti
borsa n - Borsa nera a mano
borsa r - Borsetta rosa
borsa o - Bauletto rosso
borsa b - Borsa bianca da giorno
borsa k a Borsa maculata
borsa h - Borsa in pelle bordeaux
clutch d l Pochette gioiello
clutch n - Clutch nera in raso
clutch r - Pochette rosa cipria
clutch g l Clutch argento da sera
orecchini d - Orecchini pendenti dorati
orecchini g l Orecchini di strass
orecchini r - Orecchini a goccia rosa
orecchini o - Orecchini rossi a lampadario
orecchini e - Orecchini smeraldo
guanti n - Guanti lunghi in raso nero
guanti b - Guanti da sera bianchi
guanti r z Guanti rosa in pizzo
guanti o - Guanti rossi da diva
choker n - Choker in velluto nero
choker r - Choker rosa con ciondolo
choker b z Choker in pizzo bianco
choker g l Choker di cristalli
fiocco r - Fiocco rosa per capelli
fiocco n - Maxi fiocco nero
fiocco o - Fiocco rosso in velluto
fiocco b p Fiocco bianco a pois
cerchietto r - Cerchietto rosa con fiocco
cerchietto n - Cerchietto imbottito nero
cerchietto b l Cerchietto con perline
cappello a - Cappello di paglia
cappello n - Cappello nero a falda larga
cappello c - Cappellino da cerimonia
cintura n - Cintura nera in vita
cintura d - Cintura metallica dorata
foulard f f Foulard di seta fiorito
foulard r p Bandana rosa a pois
occhiali n - Occhiali cat-eye neri
occhiali r - Occhiali da sole rosa
anello z - Anello con acquamarina
ventaglio n z Ventaglio nero in pizzo
parrucca y - Parrucca bionda lunga
parrucca r - Parrucca rosa`,
Beauty:`rossetto o - Rossetto rosso classico
rossetto r - Rossetto rosa bon ton
rossetto f - Rossetto fucsia opaco
rossetto s - Rossetto nude cremoso
rossetto h - Rossetto prugna scuro
rossetto p - Balsamo colorato pesca
smalto r - Smalto rosa ballerina
smalto o - Smalto rosso lacca
smalto n - Smalto nero lucido
smalto l l Smalto lilla glitter
smalto b - Smalto bianco latte
smalto d - Smalto oro specchio
smalto z - Smalto azzurro cielo
profumo r - Profumo alla rosa
profumo y - Profumo alla vaniglia
profumo l - Eau de parfum all'iris
profumo o - Profumo orientale speziato
profumo z - Acqua fresca al muschio
profumo b - Profumo al gelsomino
palette s - Palette occhi nude
palette f - Palette nei toni del rosa
palette v - Palette smokey viola
palette n - Palette professionale
palette d - Palette illuminanti
palette p - Palette blush e contouring
vasetto c - Crema viso idratante
vasetto a - Burro corpo al karité
vasetto r - Scrub labbra allo zucchero
vasetto m - Maschera all'argilla
vasetto b - Cipria in polvere libera
vasetto l - Balsamo struccante
tubo n - Mascara volumizzante
tubo r - Lip gloss trasparente rosa
tubo f - Tinta labbra a lunga tenuta
tubo s - Correttore liquido
tubo k - Gel per sopracciglia
tubo u - Eyeliner liquido
tubo d l Ombretto liquido brillante
pennello k - Pennello da cipria
pennello r - Pennello kabuki rosa
pennello n - Pennello da sfumatura
pennello b - Piumino da boudoir
crema c - Crema mani profumata
crema s - Fondotinta luminoso
crema b - Primer levigante
crema m - Gel doccia delicato
crema y - Protezione solare viso
specchio r - Specchio da toeletta rosa
specchio g - Specchietto argentato
specchio z - Specchio da borsetta`
};
const LIB={};
Object.entries(NEGOZIO).forEach(([c,t])=>LIB[c]=t.split("\n").map(r=>{
 const p=r.trim().split(" ");return{k:p.slice(0,3),n:p.slice(3).join(" ")}}));

function disegno([f,col,fant]){
 const s=FORME[f]||FORME.skater,c=COL[col]||"#8d8790",ch="nouvhkef".includes(col)?"#fff":"#3a1020";
 let x=`<svg viewBox="0 0 100 120" aria-hidden="true"><ellipse cx="50" cy="114" rx="30" ry="2.5" fill="#3b1626" fill-opacity=".09" stroke="none"/>`;
 if(s[1])x+=`<path d="${s[1]}" fill="none" stroke="${c}" stroke-width="2.6"/>`;
 if(s[3])x+=`<path d="${s[3]}" fill="none" stroke="#3a1020" stroke-opacity=".3" stroke-width="7.6" stroke-dasharray="0 7.8"/><path d="${s[3]}" fill="none" stroke="${c}" stroke-width="6.8" stroke-dasharray="0 7.8"/>`;
 x+=`<path d="${s[0]}" fill="${c}" fill-rule="evenodd" stroke="#3a1020" stroke-opacity=".28" stroke-width=".6"/>`;
 if(fant!=="-"&&"psqfzlar".includes(fant))x+=`<path d="${s[0]}" fill="url(#p-${fant})" stroke="none"/>`;
 x+=`<path d="${s[0]}" fill="url(#lucido)" stroke="none"/>`;
 if(s[1])x+=`<path d="${s[1]}" fill="none" stroke="${ch}" stroke-opacity=".42" stroke-width=".8"/>`;
 if(s[2])x+=`<path d="${s[2]}" fill="url(#oro)" fill-rule="evenodd" stroke="#6b4a20" stroke-opacity=".4" stroke-width=".5"/>`;
 return x+"</svg>"}
function figura(n,c){
 const lista=LIB[c]||Object.values(LIB).flat();
 const uguale=lista.find(x=>x.n===n);if(uguale)return uguale.k;
 const parole=n.toLowerCase().split(/[^a-zà-ÿ]+/).filter(p=>p.length>2);
 let migliore=lista[0],max=0;
 lista.forEach(x=>{
  const t=x.n.toLowerCase();
  const v=parole.reduce((s,p,i)=>s+(t.includes(p.slice(0,Math.max(4,p.length-1)))?(i?2:3):0),0);
  if(v>max){max=v;migliore=x}});
 return migliore.k}

let sala="lib",reparto="Abiti",cerca="";
function mio(n,c){return dati.capi.find(x=>x.n===n&&x.c===c)}
function metti(n,c,w){
 const x=mio(n,c);
 if(x&&!!x.w===w)dati.capi=dati.capi.filter(y=>y!==x);
 else if(x)x.w=w;
 else dati.capi.unshift({n,c,w});
 salva()}
function azioni(padre,n,c,dopo){
 const x=mio(n,c);
 el("button",x&&!x.w?"✓ Ce l'ho":"Ce l'ho","link",padre,()=>{metti(n,c,false);dopo()});
 el("button",x&&x.w?"♥ Desiderato":"♡ Desidero","link",padre,()=>{metti(n,c,true);dopo()})}
function vetrina(padre,lista){
 const g=el("div","","vetrina",padre);
 lista.forEach(x=>{
  const a=el("article","","capo",g);
  const f=el("button","","foto",a,()=>scheda(x.n,x.c));f.setAttribute("aria-label","Apri "+x.n);
  f.innerHTML=disegno(figura(x.n,x.c));
  el("div",x.n,"nome",a);
  const z=el("div","","",a);
  const aggiorna=()=>{if(sala==="lib"){z.replaceChildren();azioni(z,x.n,x.c,aggiorna)}else mostra(true)};
  azioni(z,x.n,x.c,aggiorna)})}
function scheda(n,c){
 pulisci();testa(n,c,"armadio",true);
 const f=el("div","","foto grande");f.innerHTML=disegno(figura(n,c));
 const k=card(),z=el("div","","",k);
 const aggiorna=()=>{z.replaceChildren();azioni(z,n,c,aggiorna)};aggiorna()}

pagine.armadio=function(){
 testa("L'Armadio","La tua collezione privata.","armadio");
 const conta=w=>dati.capi.filter(x=>!!x.w===w).length;
 scelte(app,[["lib","Libreria"],["miei","I miei capi · "+conta(false)],["voglio","Desideri · "+conta(true)]],x=>x===sala,x=>{sala=x;mostra(true)});
 if(sala==="lib"){
  const s=el("div","","scorri");
  Object.keys(LIB).forEach(c=>el("button",c,c===reparto?"on":"",s,()=>{
   const pos=s.scrollLeft;reparto=c;cerca="";mostra(true);
   const nuovo=document.querySelector(".scorri");if(nuovo)nuovo.scrollLeft=pos}));
  const q=el("input","","",app);q.type="search";q.placeholder="Cerca in "+reparto;q.value=cerca;q.setAttribute("aria-label","Cerca un capo");
  const zona=el("div");
  const filtra=()=>{
   zona.replaceChildren();
   const l=LIB[reparto].filter(x=>x.n.toLowerCase().includes(cerca.toLowerCase())).map(x=>({n:x.n,c:reparto}));
   if(l.length)vetrina(zona,l);else el("p","Nessun capo trovato.","",zona)};
  q.oninput=()=>{cerca=q.value;filtra()};filtra();
 }else{
  const lista=dati.capi.filter(x=>!!x.w===(sala==="voglio"));
  if(lista.length)vetrina(app,lista);
  else card("Ancora vuoto","Scegli qualcosa dalla Libreria o aggiungi un capo tuo.")}
 const c=card("Aggiungi un capo tuo","L'immagine più simile viene scelta dal nome.");
 const n=el("input","","",c);n.placeholder="Es. gonna plissettata rosa";n.setAttribute("aria-label","Nome del capo");
 const s=el("select","","",c);s.setAttribute("aria-label","Sezione");
 Object.keys(LIB).forEach(x=>el("option",x,"",s));s.value=reparto;
 const w=el("select","","",c);w.setAttribute("aria-label","Lista");
 ["Ce l'ho","Lo desidero"].forEach(x=>el("option",x,"",w));
 el("button","Aggiungi","btn",c,()=>{
  const nome=n.value.trim();if(!nome)return;
  const des=w.selectedIndex===1,gia=mio(nome,s.value);
  if(gia)gia.w=des;else dati.capi.unshift({n:nome,c:s.value,w:des});
  salva();sala=des?"voglio":"miei";mostra()})};
mostra();
