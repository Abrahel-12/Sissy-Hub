// Testi del Libro: rito, abitudini, ruoli, competenze, regole, obiettivi.
// Qui non ci sono dati personali: quelli restano solo sul telefono.

// Rito dei 30 giorni: battiti | colpi per immagine | immagini nuove | gesto (C carezza, S sfregamento) | mantra | permesso finale
const RITO=`50|5|5|C|Mi piace farmi guidare.|Permesso: concludi come preferisci.
40|5|5|C|Non vedo l'ora di cominciare.|Entro un'ora, oppure aspetta la prossima sessione.
50|6|5|C|Mi accendo piano.|Entro quattro ore, oppure aspetta la prossima sessione.
60|7|9|C|So che cosa desidero.|Entro un'ora, oppure aspetta domani.
70|8|10|C|L'ho scelto io.|Prima di dormire, oppure aspetta la prossima sessione.
80|9|0|C|Voglio sentirmi così.|Entro un'ora, oppure aspetta domani.
90|10|1|C|Amo sentirmi così.|Entro dieci minuti, oppure aspetta la prossima sessione.
100|11|1|C|Tutta me lo desidera.|Da zero a due volte prima della prossima sessione.
110|12|0|S|Imparo un tocco nuovo.|Giornata di studio: solo sfregamenti leggeri. Se arriva, va bene.
120|13|5|C|Quelle forme mi incantano.|Negato. Ci riprovi alla prossima.
120|14|7|S|Voglio essere incantevole così.|Entro un'ora, oppure aspetta la prossima sessione.
110|15|6|C|Sono una sissy.|Stai indossando le mutandine? Bene. Negato lo stesso.
100|16|0|S|Adoro sentirmi così bella.|Entro un'ora, se puoi con le mutandine addosso.
90|17|0|S|Voglio lasciarmi trasformare.|Entro un'ora, sdraiata, solo sfregando.
90|18|0|C|Rendimi più morbida.|Le carezze di sempre iniziano ad annoiarti. Negato.
100|19|0|S|Voglio somigliarle.|Dieci volte vicino al limite, in mutandine. Poi concludi solo sfregando.
110|20|15|S|Ti prego, rendimi come lei.|Venti volte vicino al limite, in mutandine. Poi concludi solo sfregando.
120|21|0|S|Questa sono io.|D'ora in poi sempre in mutandine. Oggi negato.
130|22|0|C|Farei di tutto per essere lei.|Negato, con un sorriso.
140|23|1|S|Essere lei mi accende.|Balla una canzone che ami e concludi ballando.
150|24|1|S|Io sono lei.|Entro un'ora, a letto, con calma.
140|25|2|S|Dentro sono già lei.|Permesso solo con il tuo giocattolo preferito, con lubrificante e base larga.
130|24|1|S|Dentro di me c'è una donna.|Vicino al limite quante volte vuoi, pensando a lei. Negato.
120|23|20|C|La mia mente è già rosa.|Sorpresa: fermati al limite una volta per sessione, fino alla prossima. Negato.
110|5|0|S|Questo corpo mi appartiene.|Massaggia il petto con olio e lentezza, poi decidi tu.
90|10|0|S|Voglio curve da accarezzare.|Massaggia i fianchi e i glutei mentre sfreghi. Negato.
110|15|0|S|Curo il corpo che desidero.|Toccati come farebbe lei, finché vuoi.
130|20|0|S|Lo desidero con tutta me.|Danza lenta per dieci minuti, fermandoti al limite ogni minuto.
150|25|0|S|Quando la vedo, mi riconosco.|Sfrega contro il cuscino finché tremi. Poi negato.
180|35|0|S|Divento lei un po' ogni giorno.|Concludi pensando alla versione di te che ami di più.
210|45|0|S|Domani le somiglierò ancora di più.|Fai ciò che senti più naturale. Hai finito il rito.`.split("\n").map(r=>{
 const p=r.split("|");return{b:+p[0],c:+p[1],n:+p[2],g:p[3],m:p[4],f:p[5]}});

// Abitudini: gruppo e voci. Il trattino basso segna le voci intime
const ABITUDINI=[
["Energia",["Sonno","_Rilascio","Yoga","Esercizio"]],
["Nutrirsi bene",["Colazione","Spuntino del mattino","Pranzo","Merenda","Cena","Spuntino serale","Acqua"]],
["Condizionamento",["Pagina del Libro","_Rito quotidiano","Ipnosi o visualizzazione","Ispirazione","Studio"]],
["Stile",["Rivista o moda","Labbra","Doccia","Depilazione","Trucco","Vestita da lei","Eleganza","Camminata"]],
["Vita sociale",["Social","Mantra","Chiacchiere"]]];

// Obiettivi in minuti per settimana del registro ipnosi, mese per mese
const IPNOSI=[0,30,30,30, 30,50,120,180, 210,240,270,300, 330,360,420,450, 480,450,420,360, 300,240,210,210, 180,180,120,120, 120,120,120,120, 120,120,120,120, 60,60,60,30];

// Ruoli: nome | i = intimo | descrizione | abitudini
const RUOLI=`Segretaria|-|Ordine, cortesia e gambe accavallate.|Agenda in ordine; Seduta composta; Risposte gentili; Look da ufficio
Cameriera di casa|-|Grembiule, inchino e superfici che brillano.|Pulizie; Cucina; Divisa; Inchino; _Plug mentre riordini, se ti va; Angolo della riflessione
Addetta alle pulizie|-|La soddisfazione di una stanza perfetta.|Una stanza al giorno; Guanti rosa; Profumo finale
Cuoca|-|Seduzione a fuoco lento.|Un piatto curato; Tavola apparecchiata; Grembiule stirato
Sarta|-|Ago, filo e pazienza.|Dieci minuti di cucito; Un rammendo; Uno schizzo
Cameriera di sala|-|Vassoio leggero, sorriso pronto.|Equilibrio con il vassoio; Servizio elegante; Memoria degli ordini
Receptionist|-|La prima voce che accoglie.|Saluto perfetto; Voce al telefono; Unghie curate
Contabile|-|Precisione molto sexy.|Budget aggiornato; Ricevute in ordine; Occhiali e camicetta
Bibliotecaria|-|Silenzio, chignon e sguardi sopra gli occhiali.|Venti pagine; Voce sussurrata; Capelli raccolti
Insegnante|-|Severa, elegante, per allieve adulte.|Una lezione da spiegare; Postura; Calligrafia
Infermiera|-|Premura e gesti sicuri.|Cura di te; Gentilezza; Divisa bianca
Principessa|-|Grazia, etichetta e un po' di capricci.|Tiara o cerchietto; Riverenza; Tè elegante; Parole gentili
Mondana|-|Sempre invitata, mai di fretta.|Un messaggio a un'amica; Outfit da evento; Conversazione brillante
Regina della festa|-|Accende la stanza entrando.|Playlist; Brindisi; Un ballo
Tela vivente|-|Il corpo come opera.|Un disegno sul corpo; Colori per la pelle; Una foto privata
Danzatrice esotica|-|Fianchi, controllo e musica.|Danza erotica; Mosse nuove; Palo o sedia; Ispirazione; Stretching; Cardio; Forza; Corsetto morbido per poco tempo
Spogliarellista|i|L'arte di far durare un bottone.|Un numero; Sguardo; Tacchi; Musica nuova
Bimbo|i|Rosa, lucida e felicemente frivola.|Labbra lucide; Risatina; Look appariscente; Mantra leggero
Schiava|i|Devozione concordata, con safeword.|Posizioni; Silenzio; Servizio; Cura dopo il gioco
Cam girl|i|Una luce, un'inquadratura, mille regole tue.|Prova davanti allo specchio; Luce e inquadratura; Limiti riletti; Privacy controllata
Pornostar|i|Sicura, instancabile e professionale.|Allenamento quotidiano; Prova generale; Servizio fotografico privato; Pratica dello spogliarello; Altro
Escort|i|Compagnia di lusso: conversazione, eleganza, confini chiari.|Conversazione; Look di classe; Regole di sicurezza; Limiti riletti
Cortigiana|i|Un salotto di velluto, solo nella fantasia.|Boudoir in ordine; Lingerie; Un racconto
Ragazza di strada|i|Fantasia sfacciata, da vivere al sicuro in casa.|Look audace; Camminata; Una battuta pronta
Bambola del piacere|i|Lucida, immobile, ammirata.|Posa immobile; Trucco da bambola; Trasparenze
Maestra di piacere|i|Conosce bene il corpo, anche il proprio.|Una pagina di educazione sessuale; Tecnica lenta; Comunicazione
Soggetto di prova|i|Prova, osserva, prende appunti.|Esperimento del giorno; Note oneste; Altro
Cavia da laboratorio|i|Gioco di ruolo con camice e luci bianche.|Una sensazione nuova; Scala da uno a dieci; Note
Incubatrice|i|Fantasia di fertilità, puro gioco di ruolo.|Scena da scrivere; Coccole al ventre; Vestaglia morbida`.split("\n").map(r=>{
 const p=r.split("|");return{n:p[0],i:p[1]==="i",d:p[2],a:p[3].split(";").map(x=>x.trim())}});

const CARATTERE=["Obbedienza","Seduzione","Etichetta","Empatia","_Ninfomania","Carisma","Intelligenza","Forza di volontà","Etica","Forma fisica","Casa e giardino","Cucina","Comunicazione","Determinazione","Felicità","_Libido","Reputazione","_Sfrontatezza","Lealtà","Serenità dalla vergogna","Resilienza","Femminilità","_Desiderio anale","_Attrazione per gli uomini","Sottomissione","Dedizione"];

// Aree di studio: nome | i | nota | competenza:livelli
const AREE=`Presentazione|-||Sedersi:1, Camminare:1, Muoversi:1, Stare in piedi:1, Portamento:1, Voce:3
Conoscenza|-||Igiene orale:1, Economia della sensualità:2, Studi di genere:3, Fotografia:2, Kink:2, Fisiologia:2, Anatomia:2, Felicità:2, Cervello:2, Emozioni:2, Ormoni (teoria):2, Pulizie:3, Cucina:3, Economia:1
Trucco|-||Base:1, Occhi:3, Labbra:3, Cura del viso:2, Barba e correzione:3, Orecchini:3, Manicure:3, Pedicure:3
Bellezza|-||Piedi:3, Gambe lisce:4, Corpo liscio:3, Capelli e parrucche:4, Taglio di capelli:3, Pelle:3, Sopracciglia:2
Moda|-||Slip:3, Gonne:1, Body:1, Top:1, Reggiseni:3, Costumi:3, Denim:3, Passerella:1, Stile di strada:1, Look chic:1, Ricerca:1, Abiti:1, Armadio coordinato:1, Outfit:1
Etichetta|-||Parlare con eleganza:1, Parlare da ragazza:1, Parlata quotidiana:2, Salutare:1, A cena:1, Al ristorante:1, Scegliere dal menu:1, Stuzzicare:1, Civettare:1, Riverenza:3, Cerimonie:1, Vita di lusso:3, Sensualità:3
Atteggiamento|-||Condizione del corpo:1, Condizione della mente:1, Sottomissione:2, Comunicazione femminile:2, Gestire la rabbia:1, Pettegolezzo gentile:2, Mentalità di servizio:2, Femminilità:2, Maliziosa e innocente:2, Vergogna e resilienza:3, Un po' di pepe:3
Relazioni|-||Partner:3, Mistress:3, Master:3, Fidanzata:3, Appuntamenti:3, Daddy:2
Vita sociale|-||Social:3, Servizi fotografici:3, Chiacchiere da toilette:3, Pettegolezzi:3, Chiacchiere tra amiche:3, Interessi femminili:3, _Sesso occasionale:3, Amiche sissy:3
Corpo|-|Fermati se senti dolore. Per il peso affidati a un professionista.|Esercizi per i glutei:3, Curve con imbottiture:1, Nutrirsi bene:3, Yoga:3, Schiena:1, Spaccata:1, Spalle:1, Collo morbido:1, Scritte sul corpo:1, Benessere e peso:1
Obbedienza|i|Mai da sola con corde o nodi che non puoi aprire subito: tieni forbici, telefono e safeword a portata di mano.|Bondage leggero:1, Posizioni:1, Corde:1, Situazioni imbarazzanti:1, Autobondage prudente:1, Sonno da serva:1, Pasti cerimoniali:1, Clistere:1, Castità:1, Plug:1, Dildo:1, Vibratori:1, Catsuit:1, Pratiche BDSM:1
Libido|i|Se usi l'ipnosi, resta comoda e sdraiata, mai alla guida.|Condizionamento:1, Meno stress:1, Sonno:1, Idratazione:1, Racconti:1, Giochi erotici:1, Ipnosi:1, Meditazione orgasmica:1, Orgasmo femminile:1, Stuzzicarsi:1, Attesa in castità:3
Attrazione per gli uomini|i|Con partner reali: preservativo, test regolari e consenso.|Arte orale:3, Gola (senza forzare):3, Dare piacere:3, Assaggiarsi:3, Giocare con lo sperma:3, Rapporti:1, Fantasie da glory hole:1
Piacere anale|i|Lubrificante, base larga, lentezza. Dolore o sangue significano stop.|Rilassamento:1, Dilatazione graduale:1, Pienezza:1, Prostata:1, Mungitura:1, Clistere:2, Apertura:1, Plug:4
Percorsi permanenti|-|Solo con medici e studi autorizzati. Mai iniezioni di silicone o ormoni fai da te. Qui segni quanto ti sei informata.|Tatuaggi:1, Piercing alle orecchie:1, Altri piercing:2, Epilazione definitiva:1, Terapia ormonale:3, Filler e iniezioni:2, Protesi per il seno:2, Glutei:2, Fianchi:2, Viso:2, Naso:2, Denti:2, Trapianto di capelli:2, Voce:2, Chirurgia genitale:3`.split("\n").map(r=>{
 const p=r.split("|");return{n:p[0],i:p[1]==="i",a:p[2],s:p[3].split(",").map(x=>{const q=x.trim().split(":");return{n:q[0],l:+q[1]}})}});

const REGOLE_BASE={
Generali:["Seguo ogni istruzione che ho accettato","Se qualcosa non è chiaro, chiedo prima di proseguire","Apro una lezione solo se posso leggerla subito","Seguo le lezioni nel loro ordine","Se perdo il filo, torno all'ultima lezione completata","_Niente presa troppo stretta","Mi alzo ogni giorno alla stessa ora","Faccio il rito sempre alla stessa ora","Adatto il percorso alla mia vita, non il contrario","Affetti e impegni vengono prima","Aiuto gli altri quando posso","Offro consigli solo se sono desiderati","_Se mi avvicino al limite senza permesso, metto le mani sulla testa","_Se vengo senza permesso, lo segno nel registro","Aggiungo ogni acquisto all'inventario","_Segno sempre i miei rilasci","Segno sempre il mio sonno","Difendo le mie ore di sonno di bellezza"],
Penitenze:["_Orgasmo solo a giorni alterni"],
"Del ruolo":["Segretaria: cerco prima di chiedere","Segretaria: gambe unite e schiena dritta","Segretaria: _niente carezze durante il lavoro","Segretaria: _ogni venticinque minuti, cinque di vibratore mentre scrivo una fantasia","Danzatrice: mani lavate prima di ballare","Cameriera: _il plug prima delle pulizie, solo se comodo"]};

const OBIETTIVI=["Pensare in rosa","Dare forma ai glutei con costanza","Ascoltare una traccia rilassante o ipnotica ogni giorno","_Rilassare la gola, senza forzarla","Depilarmi una volta a settimana","Informarmi sull'epilazione definitiva","Partecipare a un Pride","Tenere fiori freschi in camera","_Scegliere un nuovo giocattolo","_Scoprire un locale per adulti accogliente","_Creare un profilo di incontri prudente","Regalarmi un corso che mi appassiona","Seguire il desiderio, con il buon senso in borsetta","Profumare il cuscino ogni sera","_Dedicare un pensiero malizioso all'inizio e alla fine del giorno","Controllare trucco e capelli in ogni specchio","Farmi più selfie, anche solo per me","_Organizzare un'estate sensuale","Civettare di più","Pedicure ogni mese","Dire di sì a un'occasione nuova","_Allungare piano i tempi della castità","Truccarmi con regolarità","Chiedere apertamente ciò che voglio"];

const GIORNATA=[["07:30","Sveglia e rito del mattino"],["08:00","Colazione, labbra e outfit"],["10:30","Spuntino e postura"],["13:00","Pranzo"],["16:30","Merenda e mantra"],["18:30","Studio: una lezione dell'Accademia"],["20:00","Cena"],["21:30","Rito quotidiano"],["23:00","Skincare e sonno di bellezza"]];

const PRESSIONE=["100: impazzita, non riesco a pensare ad altro","90: accesa di continuo, ne ho un bisogno disperato","80: mi serve presto, fatico a concentrarmi","70: vorrei, mi distraggo facilmente","60: sento desiderio, ma senza urgenza","50: se capita, sì","40: potrei anche aspettare","30: sto bene anche senza","20: possibile, con un piccolo invito","10: solo se qualcosa mi colpisce","0: indifferente","-10: per ora non fa per me","-20: assolutamente no"];
