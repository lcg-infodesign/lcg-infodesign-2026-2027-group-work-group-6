//posizione verticale dell'introduzione prendersi cura...
let yIntroduzione = 827;
//posizione del pulsante per saltare l'introduzione
let xSalta = 1250;
let ySalta = 780;
//nomi dei sette pezzi di puzzle
let coloriApertura = [
  "azzurro",
  "viola",
  "fucsia",
  "rosa",
  "arancio",
  "giallo",
  "verde"
];
//array in cui carico svg dei sette pezzi
let pezziApertura = [];
//indici dei due pezzi scelti per il logo
let indicePrimoLogo;
let indiceSecondoLogo;
//momento in cui inizia l'animazione 
let inizioApertura;
let aperturaFinita = false;
//elemento HTML che contiene logo e menu
let headerHome;
//posizione iniziale e finale della mattonella
let xMattonellaIniziale = 1650; //inizio x della mattonella
let xMattonellaFinale = 87.14;  //arrivo x della mattonella
//posizione dello scorrimento utilizzata per rendere visivamente fluidi i movimenti
let scrollAnimato = 0;
//momento in cui iniziano le animazioni automatiche ovvero senza che l'utente debba scorrere
let inizioSequenza = -1;
let inizioSpiegazione = -1;
//persone che prestano e non prestano aiuto
let numeroNonAiutano = 75;
let numeroMeno20 = 17;
let numeroPiu20 = 8;
let numeroAiutano = numeroMeno20 + numeroPiu20;
//array di pallini ordinati e distribuiti casualmente
let palliniOrdinatiHome = [];
let palliniCasualiHome = [];
//array ordine casuale di comparsa dei pallini
let ordineComparsaHome = [];
//array posizione di ogni pallino raggruppato
let posizioniOrdinateHome = [];
//dimensioni e posizione della griglia dei pallini
let diametroPallino = 36.5;
let xGrigliaHome = 129.19;
let yGrigliaHome = 160.52;
let passoXHome = (446.98 - diametroPallino) / 9;  //distanza tra i centri dei pallini
let passoYHome = (446.99 - diametroPallino) / 9;
//indici dei due pallini a cui collego la legenda
let indiceLegendaScuro = -1;
let indiceLegendaContorno = -1;
let indiceLegendaChiaro = -1;
//salvo quale pulsante è selezionato nell'ultima schermata
let ordinaHome = false;
let avanzamentoOrdinaFinale = 0;

let sopraDataset = false; //serve per link cliccabile

//elementi grafici 
let sfondoMattonella;
let sfondoBottoni;
let sfondoEsplora;
//spazio necessario per non tagliare le ombre
let bordoOmbre = 130;
//posizione e dimensione della mattonella nell'ultima schermata
let scalaMattonellaFinale = 0.8;
let xPuzzleFinale = 468.4;
let yPuzzleFinale = 120;
//posizione dei pulsanti raggruppa e distribuisci
let xBottoni = 647;
let yBottoni = 45;
//posizione del pulsante esplora i dati
let xEsplora = 813.6;
let yEsplora = 755;


async function setup() {

  //genero una nuova combinazione di pezzi per il logo
  cambiaLogo();

  //seleziono l'header html, lo salvo in una varibile e lo nascondo durante l'animazione iniziale
  headerHome = select("header");
  headerHome.style("opacity", "0");
  headerHome.style("pointer-events", "none");  //impedisce all'utente di cliccare sugli elementi dell'header
  headerHome.style("visibility", "hidden");

  //nella prima schermata lascio visibili solo i due pezzi del logo
  select("#logoPezzo1").style("visibility", "visible");
  select("#logoPezzo2").style("visibility", "visible");

  let canvas = createCanvas(1512, 860);
  canvas.parent("contenitore-home");  //inserisco il canvas nell'elemento html con id contenitore-home

  frameRate(60);
  textFont("Instrument Sans");

  scrollAnimato = window.scrollY;  //restituisce la distanza di cui la pagina è stata fatta scorrere 

  //devo capire i due pezzi scelti da cambiaLogo()
  let percorsoPrimo = select("#logoPezzo1").attribute("src");
  let percorsoSecondo = select("#logoPezzo2").attribute("src");

  //carico le immagini dei sette pezzi
  for (let i = 0; i < coloriApertura.length; i++) {

    let percorso = "assets/" + coloriApertura[i] + ".svg";
    //popolo l'array
    pezziApertura.push(await loadImage(percorso));

    //capisco e salvo quali pezzi sono stati scelti per il logo
    if (percorso === percorsoPrimo) {
      indicePrimoLogo = i;
    }
    if (percorso === percorsoSecondo) {
      indiceSecondoLogo = i;
    }
  }

    //preparo i pallini
  for (let i = 0; i < 100; i++) {

    if (i < numeroNonAiutano) {
      palliniOrdinatiHome.push(0);  //0 = non presta aiuto
    } else if (i < numeroNonAiutano + numeroMeno20) {
      palliniOrdinatiHome.push(1);  //1 = meno di 20 ore
    } else {
      palliniOrdinatiHome.push(2);  //2 = 20 ore o più
    }

    //array di numeri da 0 a 99 per stabilire l'ordine di comparsa
    ordineComparsaHome.push(i);
  }

  //mescolo i pallini
  palliniCasualiHome = shuffle(palliniOrdinatiHome);
  //scelgo i tre pallini per la legenda
  scegliPalliniLegenda();
  //mescolo ordine di comparsa pallini
  ordineComparsaHome = shuffle(ordineComparsaHome);


  //esamino tutti i pallini nella disposizione casuale. Per ciascuno recupero il tipo e poi cerco nell'array ordinato la prima posizione disponibile dello stesso tipo
  let prossimoHome = [0, 0, 0];
  for (let i = 0; i < 100; i++) {
    //recupero tipo pallino nella disposizione casuale
    let tipo = palliniCasualiHome[i];

    //cerco la posizione di un pallino dello stesso tipo nell'array ordinato
    let destinazione = palliniOrdinatiHome.indexOf(tipo, prossimoHome[tipo]);  //indexOf cerca un valore nell'array

    //salvo la posizione finale del pallino
    posizioniOrdinateHome.push(destinazione);

    //evito che due pallini abbiano la stessa destinazione quindi incremento
    prossimoHome[tipo] = destinazione + 1;
  }

  //chiamo funzione che crea la mattonella con le ombre
  sfondoMattonella = creaRiquadro(
    719, 756.17, 55.2,
    82.8, 27.6,
    46.09, 11.04
  );
  //chiamo stessa funzione per il contenitore dei pulsanti
  sfondoBottoni = creaRiquadro(
    218, 48, 30,
    30, 10,
    16.7, 4
  );
  //stessa funzione per il pulsante esplora i dati
  sfondoEsplora = creaRiquadro(
    230, 60, 30,
    14, 6,
    16, 6
  );

  //salvo il momento in cui deve iniziare l'animazione. millis conta il tempo trascorso dal quando si avvia lo sketch https://p5js.org/reference/p5/millis/
  inizioApertura = millis();
}


function draw() {
  background("#F1F1F1");

  let scroll = window.scrollY;  //scrolly restituisce la distanza verticale di cui la pgina è stata fatta scorrere
  sopraDataset = false;

  //animazione iniziale
  if (!aperturaFinita) {
    let tempoApertura = (millis() - inizioApertura) * 0.65;  //tempo trascorso dall'inizio dell'animazione

    if (tempoApertura < 4600 && scroll < 1) {
      disegnaApertura(tempoApertura);  //passo alla funzione il tempo così che riesce a stabilire la fase dell'animazione che deve disegnare
      return;
    }
    //dopo l'animazione la variabile diventa true
    aperturaFinita = true;
    headerHome.style("opacity", "1");
  }

  //mostro l'header a partire dalla seconda pagina
  if (scroll < 860) {
    headerHome.style("visibility", "hidden");
    headerHome.style("pointer-events", "none");
  } else {
    headerHome.style("visibility", "visible");
    headerHome.style("pointer-events", "auto");
  }

  //scorrimento
  let velocitaScroll = 0.15;
  //scroll salva la posizione reale dello scorrimento della pagina mentre scrollAnimato è la posizione dello scorrimento che uso per rendere il tutto più fluido
  //transizione in cui avviene il raggruppamento dei pallini
  if (scroll >= 3440 && scroll <= 4300 && scrollAnimato >= 3440 && scrollAnimato <= 4300) {
    velocitaScroll = 0.10;
  }

  //avvicino gradualmente lo scroll animato allo scroll reale con lerp https://p5js.org/reference/p5/lerp/
  scrollAnimato = lerp(scrollAnimato, scroll, velocitaScroll);

  //la distanza è minore di 1 allora faccio combiare le due variabili. uso abs per ottenere il valore assoluto https://p5js.org/reference/p5/abs/
  if (abs(scroll - scrollAnimato) < 1) scrollAnimato = scroll;

  //schermata 1 e 2
  push();
  translate(0, 45 - scroll);  //45 serve perchè devo tenere in considerazione l'header
  //lo scroll aumenta mentre la traslazione diminuisce, così si scorre verso il basso ma gli elementi vengono spostati verso l'alto

  if (scroll < 860) {
    disegnaCopertina();  //disegno titolo
    disegnaComandiIntroduzione(xSalta, ySalta - 45);
  }

  if (scroll > 0 && scroll < 1720) disegnaIntroduzione();  //disegno testo introduttivo

  pop();

  //animazione pezzo, pallini, testo. sequenza di tre animazioni
  if (scrollAnimato >= 2400 && inizioSequenza === -1) inizioSequenza = millis();
  if (scrollAnimato <= 1721) inizioSequenza = -1;  //tengo in considerazione che l'utente può tornare indietro

  let tempo = 0;
  if (inizioSequenza !== -1) tempo = millis() - inizioSequenza;  //calcolo quanto tempo è trascorso dall'inizio dell'animazione

  //faccio susseguire le tre animazioni
  let avanzamentoMattonella = movimentoMorbido(calcolaAvanzamento(tempo, 0, 750));  //inizia immediatamente
  let avanzamentoPallini = calcolaAvanzamento(tempo, 850, 1000);  //i pallini compaiono dopo 850 millisecondi
  let avanzamentoTesto = movimentoMorbido(calcolaAvanzamento(tempo, 1950, 650));  //il testo compare dopo 1950 millisecondi

  //quando si scorre indietro faccio uscire nuovamente gli elementi
  let ritorno = calcolaAvanzamento(scrollAnimato, 1720, 680);
  //così non rimangono nella posizione finale ma tornano indietro se l'utente scorre per tornare indietro
  avanzamentoMattonella = min(avanzamentoMattonella, ritorno);
  avanzamentoPallini = min(avanzamentoPallini, ritorno);
  avanzamentoTesto = min(avanzamentoTesto, ritorno);

  //animazioni che dipendono dallo scroll dell'utente
  let avanzamentoLegenda = calcolaAvanzamento(scrollAnimato, 2580, 860);
  let avanzamentoOrdina = calcolaAvanzamento(scrollAnimato, 3440, 860);
  let avanzamentoInvito = calcolaAvanzamento(scrollAnimato, 4300, 860);
  let avanzamentoFinale = calcolaAvanzamento(scrollAnimato, 5160, 860);
  let avanzamentoMovimentoPallini = calcolaAvanzamento(avanzamentoOrdina, 0.28, 0.72);  //prima i pallini devono restare fermi perchè bisogna togliere prima le stanghette della legenda 
  //dopo 0.28 i pallini li raggruppo

  //comparsa automatica del testo dopo che la legenda è comparsa al 99% e controllo se l'utente torna indietro
  if (avanzamentoLegenda >= 0.99 && inizioSpiegazione === -1) inizioSpiegazione = millis();
  if (scrollAnimato <= 2581) inizioSpiegazione = -1;

  //tempospiegazione salva quanto tempo è trascorso mentre iniziospiegazione salva il momento in cui è iniziata
  let tempoSpiegazione = 0;  
  if (inizioSpiegazione !== -1) tempoSpiegazione = millis() - inizioSpiegazione;

  //faccio passare 450 millisecondi prima di far entrare il testo
  let avanzamentoSpiegazione = movimentoMorbido(calcolaAvanzamento(tempoSpiegazione, 450, 750));
  avanzamentoSpiegazione = min(avanzamentoSpiegazione, avanzamentoLegenda);

  //dalla terza schermata all'ottava 
  if (scroll > 860) {

    let ySequenza = max(0, 1720 - scroll);

    //schermata 3
    if (avanzamentoMattonella < 1) {
      disegnaFrase(756 - 1156 * avanzamentoMattonella, ySequenza);  //calcolo lo spostamento della frase 
    }
    //mattonella si sposta da destra a sinistra
    let xMattonella = lerp(xMattonellaIniziale, xMattonellaFinale, avanzamentoMattonella);
    xMattonella = xMattonella - 1512 * avanzamentoInvito;  //deve scomparire quando deve entrare il testo della schermata 7

    //schermata 4
    if (avanzamentoTesto > 0 && avanzamentoLegenda < 1) {
      //prima entra il testo poi quando entra la legenda se ne va
      let xTesto = 1512 - 707 * avanzamentoTesto - 1512 * avanzamentoLegenda;
      disegnaTestoDati(xTesto, ySequenza, 1 - avanzamentoLegenda);  //il terzo parametro riguarda l'opacità del testo che diventa sempre minore
    }

    //schermata 5
    if (avanzamentoSpiegazione > 0 && avanzamentoOrdina < 1) {
      let xSpiegazione = 1512 - 678 * avanzamentoSpiegazione - 1512 * avanzamentoOrdina;
      let opacitaSpiegazione = avanzamentoSpiegazione * (1 - avanzamentoOrdina);

      disegnaSpiegazioneHome(
        "Distribuiti nella\nsocietà, proprio\ncome nella\nvisualizzazione,\ni caregiver passano\nspesso inosservati.",
        xSpiegazione, ySequenza+45, 7, opacitaSpiegazione
      );
    }

    //schermata 6
    if (avanzamentoOrdina > 0 && avanzamentoInvito < 1) {
      let xRaggruppamento = 1512 - 678 * avanzamentoOrdina - 1512 * avanzamentoInvito;
      let opacitaRaggruppamento = avanzamentoOrdina * (1 - avanzamentoInvito);

      disegnaSpiegazioneHome(
        "Una volta\nraggruppati\nrisulta più facile\ncomprendere il\nfenomeno.",
        xRaggruppamento, ySequenza, 5, opacitaRaggruppamento
      );
    }

    //disegno la mattonella dopo i testi per farli passare dietro di essa
    if (avanzamentoMattonella > 0 && avanzamentoInvito < 1) {
      disegnaMattonellaHome(xMattonella, ySequenza + 51.915, avanzamentoPallini, avanzamentoMovimentoPallini, 0.94);
    }

    //scompare la legenda prima di raggruppare i pallini
    if (avanzamentoLegenda > 0 && avanzamentoOrdina < 0.28) {
      let opacitaLegenda = avanzamentoLegenda * (1 - avanzamentoOrdina / 0.28);
      disegnaLegendaHome(xMattonella, ySequenza, opacitaLegenda, avanzamentoLegenda);
    }

    //schermata 7
    if (avanzamentoInvito > 0 && avanzamentoFinale < 1) {
      push();
      translate(0, -860 * avanzamentoFinale);
      disegnaInvitoHome(2268 - 1512 * avanzamentoInvito);
      pop();
    }

    //schermata 8
    if (avanzamentoFinale > 0) {

      if (ordinaHome) {
        avanzamentoOrdinaFinale = min(1, avanzamentoOrdinaFinale + 0.05);
      } else {
        avanzamentoOrdinaFinale = max(0, avanzamentoOrdinaFinale - 0.05);
      }
      //avanzamentofinale aumenta e spostamento 860 diminuinisce perchè deve salire dal basso
      disegnaSchermataFinale(860 * (1 - avanzamentoFinale));
    }
  }

  //scritta scorri per esplorare dalla seconda alla settima schermata
  if (scroll >= 860 && avanzamentoFinale === 0) {
    push();
    noStroke();
    fill("#444444");
    textStyle(NORMAL);
    textSize(18);
    textAlign(CENTER, CENTER);
    if (scroll < 900) {
      text("Scorri per esplorare", 756, 824);
    } else {
      text("Scorri per esplorare", 756, 804);
    }
    pop();
  }
  //cursore
  let sopraSalta = scroll < 860 && mouseSulBottone(xSalta, ySalta - scroll, 218, 48);
  //il cursore si trova sul bottone raggruppa/distrbuisci o su quello esplora i dati
  let sopraBottoni = mouseSulBottone(xBottoni, yBottoni, 218, 48) || mouseSulBottone(xEsplora, yEsplora, 230, 60);

  if (sopraDataset || sopraSalta || (scrollAnimato >= 6019 && sopraBottoni)) {
    cursor(HAND);
  } else {
    cursor(ARROW);
  }
}

//animazione iniziale home
function disegnaApertura(tempo) {

  //entrano i sette pezzi
  if (tempo < 1650) {

    for (let i = 0; i < pezziApertura.length; i++) {
      let ritardo = (6 - i) * 100;  //i pezzi entrano uno alla volta
      let avanzamento = movimentoMorbido(calcolaAvanzamento(tempo, ritardo, 850));
      let xFinale = 156 + i * 200;  //il pezzo uno si trova a 156 px, i pezzi sono distanziati di 200px
      let x = lerp(-150, xFinale, avanzamento);  //entrano gradualmente

      //camminano. con sin riesco a ricreare un'oscillazione e poi moltiplico per (1 - avanzamento) perchè voglio ridurne l'altezza
      let oscillazione = sin(avanzamento * PI * 4) * (1 - avanzamento);
      //430 è il centro del canvas, sottraendo il valore moltiplicato per 38, faccio spostare il pezzo verso l'alto. con oscilazzione si ruota
      disegnaPezzoApertura(i, x, 430 - abs(oscillazione) * 38, 125, oscillazione * 0.18, 1);
    }
  }

  //si ingrandiscono due pezzi
  else if (tempo < 3500) {

    let scomparsa = calcolaAvanzamento(tempo, 1650, 450);
    let unione = movimentoMorbido(calcolaAvanzamento(tempo, 1650, 1050));

    //cinque pezzi scompaiono
    if (scomparsa < 1) {
      for (let i = 0; i < pezziApertura.length; i++) {
        if (i !== indicePrimoLogo && i !== indiceSecondoLogo) {
          disegnaPezzoApertura(i, 156 + i * 200, 430, 125, 0, 1 - scomparsa);  //1 - scomparsa diventano sempre più trasparenti
        }
      }
    }

    let dimensione = 125 + 95 * unione;  //salva di quando li voglio ingrandire
    let opacita = 1 - calcolaAvanzamento(tempo, 3050, 450);  //devono poi scomparire

    //ordine in cui disegnare i due pezzi
    //creo array con indice dei due pezzi
    let ordineLogo = [indiceSecondoLogo, indicePrimoLogo];
    let secondo = coloriApertura[indiceSecondoLogo];

    if (secondo === "azzurro" || secondo === "verde" || secondo === "rosa") {
      ordineLogo = [indicePrimoLogo, indiceSecondoLogo];
    }

    for (let i = 0; i < 2; i++) {
      let indice = ordineLogo[i];
      let xIniziale = 156 + indice * 200;
      let xFinale = 866;

      if (indice === indicePrimoLogo) xFinale = 646;

      let x = lerp(xIniziale, xFinale, unione);
      disegnaPezzoApertura(indice, x, 430, dimensione, 0, opacita);
    }
  }

  //compare il titolo
  else {
    headerHome.style("opacity", calcolaAvanzamento(tempo, 3500, 400));

    push();
    drawingContext.globalAlpha = calcolaAvanzamento(tempo, 3900, 700);
    translate(0, 45);
    disegnaCopertina();
    disegnaComandiIntroduzione(xSalta, ySalta - 45);
    pop();
  }
}

//funzione che disegna pezzi dell'animazione iniziale
function disegnaPezzoApertura(indice, x, y, dimensione, angolo, opacita) {
  push();
  translate(x, y);
  rotate(angolo);
  drawingContext.globalAlpha = opacita;
  //recupero negli array l'svg che mi serve e il colore (quest'ultimo serve per capire gli incastri)
  let pezzo = pezziApertura[indice];
  let colore = coloriApertura[indice];
  //adatto le coordinate in base agli incastri di ciascun pezzo perchè questi fanno modificare la dimensione del pezzo
  let altezza = dimensione * 1.125;
  let xImmagine = -dimensione / 2;
  let yImmagine = -dimensione * 0.625;

  if (colore === "viola" || colore === "arancio") yImmagine = -dimensione / 2;
  if (colore === "viola") altezza = dimensione;
  if (colore === "fucsia") xImmagine = -dimensione * 0.625;

  //calcolo la nuova larghezza mantenendo le proporzioni originali dell'immagine
  let larghezza = pezzo.width * altezza / pezzo.height;

  image(pezzo, xImmagine, yImmagine, larghezza, altezza);
  pop();
}

//funzione con cui calcolo di quanto è avanzata l'animazione
function calcolaAvanzamento(valore, inizio, durata) {
  let avanzamento = (valore - inizio) / durata;

  if (avanzamento < 0) avanzamento = 0;
  if (avanzamento > 1) avanzamento = 1;
  return avanzamento;
}

//serve per rendere il movimento più fluido
function movimentoMorbido(a) {  //a indica l'avanzamento di un'animazione
  return a * a * (3 - 2 * a);  //uso la formula a^2(3-2a) conosciuta come smoothstep in cui si modificano i valori intermedi mentre restano invariati il punto iniziale e quello finale
}

//creo riquadro bianco con ombre
function creaRiquadro(larghezza, altezza, raggio, blurBianco, distanzaBianco, blurGrigio, distanzaGrigio) {

  //creo un canvas separato da quello principale
  //agiungo bordoombre * 2 perchè le ombre si estendono oltre la siperficie disegnata
  let grafica = createGraphics(ceil(larghezza + bordoOmbre * 2), ceil(altezza + bordoOmbre * 2));  //ceil arrotonda all'intero superiore

  grafica.pixelDensity(1);  //riduco il numero di pixel in modo da rendere l'elaborazone meno pesante
  grafica.noStroke();
  grafica.fill("#F1F1F1");

  //ombra superiore bianca
  grafica.drawingContext.shadowColor = "#FFFFFF";
  grafica.drawingContext.shadowBlur = blurBianco;
  grafica.drawingContext.shadowOffsetX = -distanzaBianco;
  grafica.drawingContext.shadowOffsetY = -distanzaBianco;
  grafica.rect(bordoOmbre, bordoOmbre, larghezza, altezza, raggio);

  //ombra inferiore grigia
  grafica.drawingContext.shadowColor = "#AEAEC0";
  grafica.drawingContext.shadowBlur = blurGrigio;
  grafica.drawingContext.shadowOffsetX = distanzaGrigio;
  grafica.drawingContext.shadowOffsetY = distanzaGrigio;
  grafica.rect(bordoOmbre, bordoOmbre, larghezza, altezza, raggio);

  //infine tolgo le ombre per gli elementi che disegno dopo
  grafica.drawingContext.shadowBlur = 0;
  grafica.drawingContext.shadowOffsetX = 0;
  grafica.drawingContext.shadowOffsetY = 0;

  return grafica;
}

//scharmata 1
function disegnaCopertina() {
  push();
  noStroke();
  fill("#1E1E1E");
  textStyle(BOLD);
  textSize(260);
  textLeading(210);
  textAlign(LEFT, CENTER);
  text("IL LAVORO\nFANTASMA", 44, 370);
  pop();
}

//scritta scorri per esplorare e link a overview
function disegnaComandiIntroduzione(x, y) {
  push();

  noStroke();
  fill("#444444");
  textStyle(NORMAL);
  textSize(18);
  textAlign(CENTER, CENTER);
  text("Scorri per esplorare", 756, y + 24);

  //controllo se il cursore si trova sopra il link
  let sopraLink = mouseSulBottone(xSalta, ySalta - window.scrollY, 218, 48);

  fill("#959494");
  textAlign(RIGHT, CENTER);
  if (sopraLink) { 
    //stato hover
    text("Vai ai dati", x + 194, y + 24);

    //sottolineatura del testo
    stroke("#444444");
    strokeWeight(1);
    line(x + 194 - textWidth("Vai ai dati"), y + 35, x + 194, y + 35);
    //disegno della freccina verso destra
    strokeWeight(1.2);
    strokeCap(ROUND);  //arrotondo le sue estremità
    line(x + 202, y + 20, x + 206, y + 24);
    line(x + 206, y + 24, x + 202, y + 28);

  } else {
    //stato default
    text("Già stato qui?", x + 206, y + 24);
  }
  pop();
}
//schermata 2
function disegnaIntroduzione() {
  push();
  noStroke();
  fill("#1E1E1E");
  textStyle(BOLD);
  textSize(254);
  textLeading(205);
  textAlign(LEFT, BASELINE);
  text("Prendersi\ncura degli\naltri è un\nlavoro", 44, yIntroduzione + 175);
  pop();
}

//schermata 3
function disegnaFrase(xFrase, ySequenza) {
  push();
  noStroke();
  fill("#444444");
  textStyle(BOLD);
  textSize(40);
  textLeading(48);
  textAlign(CENTER, CENTER);
  text("Anche quando\nnon viene riconosciuto", xFrase, ySequenza + 430);
  pop();
}

//mattonella e pallini
//avanzamentopallini controlla la loro visibilità mentre avanzamentoordina controlla la loro posizione
function disegnaMattonellaHome(xMattonella, yMattonella, avanzamentoPallini, avanzamentoOrdina, scalaMattonella) {

  push();
  translate(xMattonella, yMattonella);
  scale(scalaMattonella);

  image(sfondoMattonella, -bordoOmbre, -bordoOmbre);
  noStroke();

  //disegno il pezzo e l'incastro laterale
  fill("#C4C6C7");
  rect(57.67, 88.64, 592.76, 580.89, 62);
  circle(650.43, 249.15, 107.91);

  //calcolo l'origine dei centri dei pallini
  let xCentro = xGrigliaHome + diametroPallino / 2;
  let yCentro = yGrigliaHome + diametroPallino / 2;
  let comparsa = avanzamentoPallini * 120;  //ho solo 100 pallini ma aumento il numero così che anche gli ultimi diventano visibili

  for (let i = 0; i < 100; i++) {
    //se non è ancora il suo turno passo al pallino successivo
    if (ordineComparsaHome[i] >= comparsa) continue;
    //creo griglia 10x10 in cui verranno posizionati i pallini
    let x = xCentro + (i % 10) * passoXHome;
    let y = yCentro + floor(i / 10) * passoYHome;

    //raggruppo pallini
    if (avanzamentoOrdina > 0) {
      let indiceFinale = posizioniOrdinateHome[i];
      let xFinale = xCentro + (9 - indiceFinale % 10) * passoXHome;
      let yFinale = yCentro + floor(indiceFinale / 10) * passoYHome;
      //i pallini si spostano gradualmente dalla posizione in cui si trovano a quella finale della composizione ordinata
      x = lerp(x, xFinale, avanzamentoOrdina);
      y = lerp(y, yFinale, avanzamentoOrdina);
    }

    //faccio comparire il pallino con una dissolvenza
    let opacita = (comparsa - ordineComparsaHome[i]) / 20;  //divido per 20 perchè voglio che l'opacità passi da 0 a 1 nell'arco di 20 unità dell'animazione

    if (opacita > 1) opacita = 1;  //l'opacità non deve superare 1

    drawingContext.globalAlpha = opacita;  //applico l'opacità al pallino

    if (palliniCasualiHome[i] === 0) {

      noStroke();
      fill("#F6F6F6");
      circle(x, y, diametroPallino);

    } else if (palliniCasualiHome[i] === 1) {

      fill("#F1F1F1");
      stroke("#535353");
      strokeWeight(7);
      circle(x, y, diametroPallino - 2.5);

    } else {

      noStroke();
      fill("#444444");
      circle(x, y, diametroPallino);
    }
  }
  pop();
}

//testo vicino alla mattonella
function disegnaTestoDati(xTesto, ySequenza, opacita) {
  push();
  drawingContext.globalAlpha = opacita;

  translate(xTesto, ySequenza + 400);
  scale(0.58);

  noStroke();
  fill("#1E1E1E");
  textStyle(BOLD);
  textAlign(LEFT, BASELINE);
  textSize(260);
  textLeading(210);
  text(numeroAiutano, 0, 0);

  let larghezzaNumero = textWidth("" + numeroAiutano);  //mi serve calcolare lo spazio che occupa orizzontalmente la stringa 36
  //posiziono la parola persone subito dopo il numero 36
  textSize(200);
  text("persone", larghezzaNumero + 48, 0);

  textSize(100);
  textLeading(90);
  text("su 100 prestano \naiuto gratuito", 0, 127);

  textSize(28);
  textStyle(NORMAL);

  //disegno il testo della fonte
  let testoFonte = "Italia, 2024 | Popolazione di 18 anni e più | Fonte:";
  text(testoFonte, 0, 282);

  //calcolo la posizione della parola ISTAT
  let inizioLink = textWidth(testoFonte) + 7;
  let larghezzaLink = textWidth("ISTAT");

  //controllo se il mouse si trova sulla parola ISTAT
  sopraDataset = mouseSulBottone(
    xTesto + inizioLink * 0.58,
    ySequenza + 400 + (282 - textAscent()) * 0.58,
    larghezzaLink * 0.58,
    (textAscent() + textDescent()) * 0.58
  );
  //diventa bold al passaggio del mouse
  if (sopraDataset) {
    textStyle(BOLD);
  }
  text(" ISTAT", inizioLink, 282);

  //sottolineo la parola ISTAT
  stroke("#1E1E1E");
  strokeWeight(1.5);
  line(inizioLink + 6, 286, inizioLink + textWidth("ISTAT") + 6, 286);

  pop();
}

//tre pallini con la relativa legenda
function scegliPalliniLegenda() {

  //scelgo tre posizioni nell'ultima colonna
  indiceLegendaScuro = 9;
  indiceLegendaContorno = 29;
  indiceLegendaChiaro = 49;

  let indiciLegenda = [9, 29, 49];
  let tipiLegenda = [2, 1, 0];

  for (let i = 0; i < 3; i++) {

    let destinazione = indiciLegenda[i];

    //controllo se nella posizione scelta c'è già il pallino corretto
    if (palliniCasualiHome[destinazione] === tipiLegenda[i]) continue;

    //cerco un pallino del tipo necessario
    for (let j = 0; j < 100; j++) {

      //non modifico le tre posizioni riservate alla legenda
      if (indiciLegenda.includes(j)) continue;

      if (palliniCasualiHome[j] === tipiLegenda[i]) {

        //scambio la posizione dei due pallini
        let temporaneo = palliniCasualiHome[destinazione];
        palliniCasualiHome[destinazione] = palliniCasualiHome[j];
        palliniCasualiHome[j] = temporaneo;

        break;
      }
    }
  }
}

//schermata 5
function disegnaLegendaHome(xMattonella, ySequenza, opacita, avanzamentoLegenda) {
  push();

  drawingContext.globalAlpha = opacita;

  noStroke();
  fill("#1E1E1E");
  textStyle(NORMAL);
  textSize(28);
  textAlign(CENTER, CENTER);

  text("1 pallino → 1 persona su 100", xMattonella + 359.5, ySequenza + 96);

  //calcolo la posizione orizzontale della legenda
  let xLegenda = xMattonella + 746.86 + 100 * (1 - avanzamentoLegenda);

  disegnaVoceLegenda(indiceLegendaScuro, "Aiuta per 20h o più/sett.", xMattonella, ySequenza, xLegenda, ySequenza + 116);

  disegnaVoceLegenda(indiceLegendaContorno, "Aiuta per meno 20h/sett.", xMattonella, ySequenza, xLegenda, ySequenza + 218);

  disegnaVoceLegenda(indiceLegendaChiaro, "Non presta aiuto", xMattonella, ySequenza, xLegenda, ySequenza + 320);

  pop();
}

//disegno linea che collega pallino alla sua legenda
function disegnaVoceLegenda(indice, scritta, xMattonella, ySequenza, xLegenda, yLegenda) {

  if (indice === -1) return;  //controllo che siano stati trovati i pallini

  //calcolo le coordinate del centro del pallino
  let xPallino = xMattonella + (xGrigliaHome + diametroPallino / 2 + (indice % 10) * passoXHome) * 0.94;
  let yPallino = ySequenza + 51.915 + (yGrigliaHome + diametroPallino / 2 + floor(indice / 10) * passoYHome) * 0.94;

  stroke("#1E1E1E");
  strokeWeight(3);
  strokeCap(ROUND);
  //disegno i due segmenti
  line(xPallino, yPallino, xMattonella + 620, yLegenda);
  line(xMattonella + 620, yLegenda, xLegenda - 6, yLegenda);
  //disegno relativa legenda
  noStroke();
  fill("#1E1E1E");
  textAlign(LEFT, CENTER);
  text(scritta, xLegenda, yLegenda);
}

//testo in basso a fianco alla mattonella 
function disegnaSpiegazioneHome(scritta, xTesto, ySequenza, numeroRighe, opacita) {
  push();

  drawingContext.globalAlpha = opacita;

  noStroke();
  fill("#444444");
  textStyle(BOLD);
  textSize(40);
  textLeading(48);
  textAlign(LEFT, BASELINE);

  //allineo l'ultima riga del testo al bordo inferiore del puzzle
  let yFinePuzzle = ySequenza + 721.445;
  //calcolo la distanza tra la prima e l'ultima riga
  let distanzaRighe = (numeroRighe - 1) * 48;
  //calcolo la posizione da cui iniziare a disegnare il testo
  let yTesto = yFinePuzzle - distanzaRighe;

  text(scritta, xTesto, yTesto);

  pop();
}

//schermata 7
function disegnaInvitoHome(xInvito) {
  push();

  noStroke();
  fill("#444444");
  textStyle(BOLD);
  textSize(40);
  textLeading(48);
  textAlign(CENTER, CENTER);

  text("Raggruppa i pallini per\nscoprire quanto è diffuso\nl’aiuto informale", xInvito, 430);

  pop();
}

//schermata 8
function disegnaSchermataFinale(spostamentoFinale) {
  push();

  translate(0, spostamentoFinale);

  disegnaMattonellaHome(xPuzzleFinale, yPuzzleFinale, 1, avanzamentoOrdinaFinale, scalaMattonellaFinale);
  disegnaBottoniHome();
  disegnaEsplora();

  pop();
}

//pulsante raggruppa distribuisci
function disegnaBottoniHome() {
  push();

  image(sfondoBottoni, xBottoni - bordoOmbre, yBottoni - bordoOmbre);

  noStroke();
  textStyle(BOLD);
  textSize(12);
  textAlign(CENTER, CENTER);

  //stabilisco la posizione dei colori delle scritte e del riquadro nero 
  let xSelezionato = xBottoni + 116;
  let larghezzaSelezionato = 97;
  let coloreRaggruppa = "#1E1E1E";
  let coloreDistribuisci = "#F1F1F1";

  if (ordinaHome) {
    xSelezionato = xBottoni + 5;
    larghezzaSelezionato = 96;
    coloreRaggruppa = "#F1F1F1";
    coloreDistribuisci = "#1E1E1E";
  }

  fill("#1E1E1E");
  rect(xSelezionato, yBottoni + 5, larghezzaSelezionato, 38, 20);

  fill(coloreRaggruppa);
  text("RAGGRUPPA", xBottoni + 53, yBottoni + 24);

  fill(coloreDistribuisci);
  text("DISTRIBUISCI", xBottoni + 164.5, yBottoni + 24);

  pop();
}

//pulsante esplora i dati
function disegnaEsplora() {
  push();

  image(sfondoEsplora, xEsplora - bordoOmbre, yEsplora - bordoOmbre);

  noStroke();
  fill("#1E1E1E");
  textSize(15);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);

  text("ESPLORA I DATI", xEsplora + 100, yEsplora + 30);

  stroke("#1E1E1E");
  strokeWeight(2.5);
  strokeCap(ROUND);
  //segmenti freccina 
  line(xEsplora + 190, yEsplora + 24, xEsplora + 196, yEsplora + 30);
  line(xEsplora + 196, yEsplora + 30, xEsplora + 190, yEsplora + 36);

  pop();
}

//controllo se il mouse si trova su un bottone
function mouseSulBottone(x, y, larghezza, altezza) {

  let dentroX = mouseX >= x && mouseX <= x + larghezza;
  let dentroY = mouseY >= y && mouseY <= y + altezza;

  return dentroX && dentroY;
}

//l'utente preme il pulsante
function mousePressed() {

  if (!aperturaFinita) return;

  //controllo se è stato cliccato il link ai dati nella prima pagina
  if (window.scrollY < 860 && mouseSulBottone(xSalta, ySalta - window.scrollY, 218, 48)) {
    window.location.href = "overview.html";
    return;
  }

  //link alle tavole ISTAT
  if (sopraDataset) {
    window.location.href = "assets/tavole-istat.xlsx";
    return;
  }

  //i pulsanti funzionano quando raggiungo l'ottava schermata
  if (scrollAnimato >= 6019) {

    if (mouseSulBottone(xBottoni, yBottoni, 109, 48)) {
      ordinaHome = true;
    } else if (mouseSulBottone(xBottoni + 109, yBottoni, 109, 48)) {
      ordinaHome = false;
    } else if (mouseSulBottone(xEsplora, yEsplora, 230, 60)) {
      window.location.href = "overview.html";
    }
  }
}