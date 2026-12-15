let data;

//pulsanti ordina e disordina
let ordinaAttivo = false;  //ricorda quale dei due pulsanti è selezionato
let xBottoni = 1228;
let yBottoni = 204;

//griglia
let marginePagina = 30;
let spazioColonne = 15;
let larghezzaColonna;
let xSinistra = 32;
let ySinistra = 40;

//array fasce d'età per leggere il dataset
let fasceEtaCSV = [
  "18-24", "25-34", "35-44", "45-54",
  "55-64", "65-74", "75 e più"
];

//array colori scritte e pallini pieni
let coloriEta = [
  "#52B5D5", "#8383F7", "#EA336C", "#F2A8DF",
  "#EC612A", "#F6C543", "#54B8A0"
];

//array colori per sfondo pezzi puzzle
let coloriPuzzle = [
  "#C4E2EB", "#D3D3F6", "#F2BBCC", "#F4DEEE",
  "#F2C9B8", "#F5E7C0", "#C5E3DC"
];

//array fasce d'età per mostrarle a schermo sotto i singoli pezzi
let fasceEta = [
  "18-24", "25-34", "35-44", "45-54",
  "55-64", "65-74", "75+"
];

//array che salvano le percentuali: meno di 20 ore, più di 20 ore, non aiutano di donne e uomini
let datiDonne = [];
let datiUomini = [];

//array di 100 pallini
let palliniOrdinatiDonne = [];
let palliniOrdinatiUomini = [];
let palliniCasualiDonne = [];
let palliniCasualiUomini = [];

//ordine casuale di comparsa dei pallini
let ordineComparsaDonne = [];
let ordineComparsaUomini = [];
let avanzamentoPallini = 0;  //serve per salvare l'avanzare dell'animazione

//posizione finale di ogni pallino quando viene raggruppato
let posizioniOrdinateDonne = [];
let posizioniOrdinateUomini = [];
let avanzamentoOrdina = 0;

//posizione e dimensioni dei puzzle
let larghezzaPezzo = 176.54;
let altezzaPezzo = 175.47;
let xPezzi = 175.73;  //mi serve per centrare i pezzi di puzzle 
let yPuzzleDonne = 303.32;
let yPuzzleUomini = 559.32;

//salvo quale puzzle si trova sotto il cursore
let indiceHover = -1;  //all'inizio non si trova su nessun pezzo quindi gli assegno un valore diverso dall'indice dei pezzi
let genereHover = "";  //serve per far capire al compilatore se il mouse si trova su un pezzo degli uomini o delle donne


async function setup() {

  //genero una nuova combinazione di pezzi per il logo
  cambiaLogo();

  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.position(0, 45);  //voglio che il canvas inizi sotto l'header
  canvas.style("display", "block");  //canvas = elemento tipo blocco
  frameRate(30);

  data = await loadTable("assets/DatabaseEtaGenere (1).csv", ",", "header");

  //leggo dati conenuti nel csv
  for (let i = 0; i < data.getRowCount(); i++) {

    let riga = data.getRow(i);  //salvo la riga da leggere
    let genere = riga.getString("genere");
    let fascia = riga.getString("fascia_eta");

    let indiceEta = fasceEtaCSV.indexOf(fascia); //trova un elemento in un array e restituisce la posizione
    //serve per abbinare fasce d'età ai pezzi di puzzle

    //non usare le righe del csv entrambi e totale
    if (indiceEta === -1) continue;  //continue serve per interrompere la ripetizione e passare alla successiva
    if (genere !== "femmine" && genere !== "maschi") continue;

    //percentuali dal CSV
    let meno20 = riga.getNum("tavola_17_meno_20_ore");
    let piu20 = riga.getNum("tavola_17_20_ore_o_piu");
    let nonAiutano = riga.getNum("tavola_17_non_aiutano");

    //salvo dati delle donne
    if (genere === "femmine") {
      datiDonne[indiceEta] = [
        meno20,
        piu20,
        nonAiutano
      ];
    } else {
      //dati degli uomini
      datiUomini[indiceEta] = [
        meno20,
        piu20,
        nonAiutano
      ];
    }
  }

  //creo un array con i numeri da 0 a 1399 per stabilire quando compare ogni pallino
  let ordine = [];
  for (let i = 0; i < 1400; i++) {
    ordine.push(i);  //inserico i valori nell'array
  }
  ordine = shuffle(ordine);  //mescolo gli elementi all'interno dell'array

  //preparo pallini ordinati e quelli casuali
  for (let i = 0; i < 7; i++) {  //7 fasce d'età

    // pallini nell'ordine: bianchi, contorno, pieni
    palliniOrdinatiDonne[i] = creaPallini(datiDonne[i]);
    palliniOrdinatiUomini[i] = creaPallini(datiUomini[i]);

    //funzione che mescola casualmente gli elementi di un array
    palliniCasualiDonne[i] = shuffle(palliniOrdinatiDonne[i]);
    palliniCasualiUomini[i] = shuffle(palliniOrdinatiUomini[i]);

    //assegno a ogni pezzo 100 valori dell'ordine casuale complessivo
    ordineComparsaDonne[i] = [];
    ordineComparsaUomini[i] = [];

    //preparo le posizioni finali dei pallini
    posizioniOrdinateDonne[i] = [];
    posizioniOrdinateUomini[i] = [];

    //ricordo da quale indice cercare il prossimo pallino di ogni tipo
    let prossimoDonne = [0, 0, 0];
    let prossimoUomini = [0, 0, 0];

    for (let j = 0; j < 100; j++) {
      //i indica la tessera del puzzle, mentre j indica il pallino al suo interno
      ordineComparsaDonne[i].push(ordine[i * 100 + j]);  //moltiplico i per 100 perché ogni tessera contiene 100 pallini
      ordineComparsaUomini[i].push(ordine[(i + 7) * 100 + j]);  //aggiungo 7 a i perché i primi 700 valori dell'array sono riferiti alle tessere donne

      //cerco la posizione ordinata di un pallino dello stesso tipo
      let tipoDonne = palliniCasualiDonne[i][j];
      let tipoUomini = palliniCasualiUomini[i][j];

      let destinazioneDonne = palliniOrdinatiDonne[i].indexOf(tipoDonne, prossimoDonne[tipoDonne]);
      let destinazioneUomini = palliniOrdinatiUomini[i].indexOf(tipoUomini, prossimoUomini[tipoUomini]);

      posizioniOrdinateDonne[i].push(destinazioneDonne);
      posizioniOrdinateUomini[i].push(destinazioneUomini);

      //la prossima ricerca parte dopo la posizione già assegnata
      prossimoDonne[tipoDonne] = destinazioneDonne + 1;
      prossimoUomini[tipoUomini] = destinazioneUomini + 1;
    }
  }
}


function draw() {

  background("#F1F1F1");

  //faccio avanzare l'animazione di 20 a ogni fotogramma e con min faccio in modo che non si superino i 1500 pallini
  avanzamentoPallini = min(1500, avanzamentoPallini + 20);

  //faccio avanzare o tornare indietro il raggruppamento
  if (ordinaAttivo) {
    avanzamentoOrdina = min(1, avanzamentoOrdina + 0.04);
  } else {
    avanzamentoOrdina = max(0, avanzamentoOrdina - 0.04);
  }

  //visualizzo la griglia
  stroke("#BDBDBD");
  strokeWeight(1);

  for (let i = 0; i < 12; i++) {
    let xColonna = marginePagina + i * (larghezzaColonna + spazioColonne);
    line(xColonna, 0, xColonna, height);
    line(xColonna + larghezzaColonna, 0, xColonna + larghezzaColonna, height);
  }

  noStroke();

  textFont("Instrument Sans");
  textAlign(LEFT, TOP);

  //titolo
  fill("#1E1E1E");
  textStyle(BOLD);
  textSize(40);
  textLeading(46);  //distanza verticale tra le righe

  text("Chi si prende cura degli altri e per quanto tempo?", xSinistra, ySinistra);

  //sottotitolo
  push();

  fill("#444444");
  textSize(28);
  textStyle(NORMAL);

  //Italia creo una variabile perchè mi serve poi calcolare lo sppazio che il testo occupa in larghezza
  let ySottotitolo = 90;
  let testoItalia = "Italia,";
  text(testoItalia, xSinistra, ySottotitolo);
  //2024 grassetto
  let xAnno = xSinistra + textWidth(testoItalia) + 6; //funzione che calcola la larghezza del testo
  textStyle(BOLD);
  text(" 2024", xAnno, ySottotitolo);
  //dopo 2024
  let xTesto = xAnno + textWidth("2024");
  textStyle(NORMAL);
  text(" . Intensità dell’aiuto informale per genere e fasce d’età.", xTesto, ySottotitolo);

  pop();

  //spiegazione della visualizzazione
  push();

  noStroke();
  fill("#1E1E1E");

  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  textSize(18);

  //testi sotto il sottotitolo
  text("1 pallino = 1 persona su 100", xSinistra, 142);

  text(
      "Ogni tessera rappresenta 100 persone del genere e della fascia d'età indicati. I colori distinguono le fasce d'età.",
      xSinistra, 168
  );

  //legenda
  textStyle(NORMAL);
  textSize(18);

  //aiuta per 20 ore o più
  noStroke();
  fill("#444444");
  circle(xSinistra + 8, 205, 12);

  fill("#1E1E1E");
  text("Aiuta per 20h o più/sett.", xSinistra + 20, 198);

  //aiuta per meno di 20 ore
  fill("#F1F1F1");
  stroke("#535353");
  strokeWeight(2.5);
  circle(xSinistra + 244, 205, 12);

  noStroke();
  fill("#1E1E1E");
  text("Aiuta per meno 20h/sett.", xSinistra + 256, 198);

  //non presta aiuto
  noStroke();
  fill("#FFFFFF");
  circle(xSinistra + 485, 205, 12);

  fill("#1E1E1E");
  text("Non presta aiuto", xSinistra + 497, 198);

  pop();

  //richiamo funzione pulsanti ordina e disordina
  disegnaBottoni();

  //chiamo funzione contenitore ombra donne
  disegnaContenitore(158, 274, 1288, 234, 18.4);

  fill("#444444");
  textStyle(BOLD);
  textSize(20);
  textAlign(LEFT, TOP);
  text("FEMMINE", xSinistra, 380);

  //chiamo funzione contenitore ombra uomini
  disegnaContenitore(158, 530, 1288, 234, 18.4);

  fill("#444444");
  textStyle(BOLD);
  textSize(20);
  textAlign(LEFT, TOP);
  text("MASCHI", xSinistra, 636);

  //chiamo funzione disegno i pezzi arrotondati e i cerchi per gli incastri
  disegnaPuzzle(yPuzzleDonne);
  disegnaPuzzle(yPuzzleUomini);

  //disegno 100 pallini per ogni pezzo di puzzle
  for (let i = 0; i < 7; i++) {
    // calcolo la posizione orizzontale di ogni pezzo
    let xPezzo = xPezzi + i * larghezzaPezzo;

    let tipiDonne;
    let tipiUomini;

    //salvo in variabili i pallini ordinati o casuali in base al pulsante premuto
    if (ordinaAttivo && avanzamentoOrdina === 1) {
      tipiDonne = palliniOrdinatiDonne[i];
      tipiUomini = palliniOrdinatiUomini[i];
    } else {
      tipiDonne = palliniCasualiDonne[i];
      tipiUomini = palliniCasualiUomini[i];
    }

    //chiamo funzione disegna pallini donne
    disegnaPallini(xPezzo, yPuzzleDonne, tipiDonne, coloriEta[i], ordineComparsaDonne[i], posizioniOrdinateDonne[i]);

    //chiamo funzione disegna pallini uomini
    disegnaPallini(xPezzo, yPuzzleUomini, tipiUomini, coloriEta[i], ordineComparsaUomini[i], posizioniOrdinateUomini[i]);

    //fasce d'età sopra i pezzi di puzzle
    noStroke();
    fill(coloriEta[i]);
    textStyle(BOLD);
    textSize(18);
    textAlign(CENTER, TOP);
    text(fasceEta[i], xPezzo + larghezzaPezzo / 2, 283);
    text(fasceEta[i], xPezzo + larghezzaPezzo / 2, 539);

    //percentuali delle donne sotto i puzzle
    let centroPezzo = xPezzo + larghezzaPezzo / 2;
    let meno20Donne = round(datiDonne[i][0]);  //il primo indice serve per la fasce d'età, il secondo per prendere il valore meno di 20 ore
    let piu20Donne = round(datiDonne[i][1]);

    textSize(18);
    textStyle(BOLD);
    textAlign(LEFT, CENTER);

    let testoPiu20Donne = piu20Donne + "%";
    let testoMeno20Donne = meno20Donne + "%";
    let larghezzaGruppoDonne = 12 + 5 + textWidth(testoPiu20Donne) + 16 + 12 + 5 + textWidth(testoMeno20Donne);
    let xGruppoDonne = centroPezzo - larghezzaGruppoDonne / 2;
    let yPercentualiDonne = 493.395;
    let yCerchiDonne = 493.395;

    //cerchietto pieno
    noStroke();
    fill(coloriEta[i]);
    circle(xGruppoDonne + 6, yCerchiDonne, 12);
    //scritta percentuale a fianco
    noStroke();
    fill("#1E1E1E");
    text(testoPiu20Donne, xGruppoDonne + 17, yPercentualiDonne);  //in questo modo stampo per es.8%

    //cerchietto con contorno
    noFill();
    stroke(coloriEta[i]);
    strokeWeight(2.5);
    let xCerchioContornoDonne = xGruppoDonne + 12 + 5 + textWidth(testoPiu20Donne) + 16 + 6;
    circle(xCerchioContornoDonne, yCerchiDonne, 12);
    noStroke();
    fill("#1E1E1E");
    text(testoMeno20Donne, xCerchioContornoDonne + 11, yPercentualiDonne);

    //percentuali degli uomini sotto i puzzle
    let meno20Uomini = round(datiUomini[i][0]);
    let piu20Uomini = round(datiUomini[i][1]);

    textSize(18);
    textStyle(BOLD);
    textAlign(LEFT, CENTER);

    let testoPiu20Uomini = piu20Uomini + "%";
    let testoMeno20Uomini = meno20Uomini + "%";
    let larghezzaGruppoUomini = 12 + 5 + textWidth(testoPiu20Uomini) + 16 + 12 + 5 + textWidth(testoMeno20Uomini);
    let xGruppoUomini = centroPezzo - larghezzaGruppoUomini / 2;
    let yPercentualiUomini = 749.395;
    let yCerchiUomini = 749.395;

    //cerchietto pieno
    noStroke();
    fill(coloriEta[i]);
    circle(xGruppoUomini + 6, yCerchiUomini, 12);
    noStroke();
    fill("#1E1E1E");
    text(testoPiu20Uomini, xGruppoUomini + 17, yPercentualiUomini);

    //cerchietto con contorno
    noFill();
    stroke(coloriEta[i]);
    strokeWeight(2.5);
    let xCerchioContornoUomini = xGruppoUomini + 12 + 5 + textWidth(testoPiu20Uomini) + 16 + 6;
    circle(xCerchioContornoUomini, yCerchiUomini, 12);
    noStroke();
    fill("#1E1E1E");
    text(testoMeno20Uomini, xCerchioContornoUomini + 11, yPercentualiUomini);
  }

  //controllo se il cursore si trova sopra un pezzo di puzzle
  indiceHover = -1;
  genereHover = "";

  for (let i = 0; i < 7; i++) {

    let xPezzo = xPezzi + i * larghezzaPezzo;

    if ( //se il mouse si trova a destra o sul margine sinistro e a sinistra o sopra il margine destro
      mouseX >= xPezzo && mouseX <= xPezzo + larghezzaPezzo
    ) {
      if (mouseY >= yPuzzleDonne && mouseY <= yPuzzleDonne + altezzaPezzo) {
        indiceHover = i;
        genereHover = "femmine";
      }
      if (mouseY >= yPuzzleUomini && mouseY <= yPuzzleUomini + altezzaPezzo) {
        indiceHover = i;
        genereHover = "maschi";
      }
    }
  }

  //cambio il cursore quando si trova sopra un puzzle
  if (indiceHover !== -1) {
    cursor(HAND);  //trasformo il puntatore in una manina https://p5js.org/reference/p5/cursor/
  } else {
    cursor(ARROW);  //altrimenti vi è la freccina normale
  }

  //se il cursore è sopra un puzzle lo ridisegno un po' più grande
  if (indiceHover !== -1) {

    let xPezzo = xPezzi + indiceHover * larghezzaPezzo;  //serve per capire su quale pezzo orizzontale sta il mouse
    let yPezzo;  //serve per capire se si indica il pezzo di puzzle delle donne o degli uomini
    let pallini;  //serve per disegnare i pallini mescolati o ordinati
    let ordineComparsa;  //salvo l'ordine di comparsa del pezzo sotto il cursore
    let posizioniOrdinate;

    if (genereHover === "femmine") {
      yPezzo = yPuzzleDonne;
      ordineComparsa = ordineComparsaDonne[indiceHover];
      posizioniOrdinate = posizioniOrdinateDonne[indiceHover];

      if (ordinaAttivo && avanzamentoOrdina === 1) {
        pallini = palliniOrdinatiDonne[indiceHover];
      } else {
        pallini = palliniCasualiDonne[indiceHover];
      }
    } else {
      yPezzo = yPuzzleUomini;
      ordineComparsa = ordineComparsaUomini[indiceHover];
      posizioniOrdinate = posizioniOrdinateUomini[indiceHover];

      if (ordinaAttivo && avanzamentoOrdina === 1) {
        pallini = palliniOrdinatiUomini[indiceHover];
      } else {
        pallini = palliniCasualiUomini[indiceHover];
      }
    }
    disegnaPuzzleHover(xPezzo, yPezzo, indiceHover, pallini, ordineComparsa, posizioniOrdinate);
  }
}


//creo funzione che disegna contenitore con ombre
function disegnaContenitore(x, y, larghezza, altezza, raggio) {

  //raggio mi serve per arrotondare i bordi
  push();

  noStroke();
  fill("#F1F1F1");

  //variabile di sistema che consente di accedere agli strumenti grafici e quindi di creare ombre https://p5js.org/reference/p5/drawingContext/

  //ombra superiore
  drawingContext.shadowColor = "#FFFFFF";  //colore ombra
  drawingContext.shadowBlur = 29.57;  //sfumatura ombra
  drawingContext.shadowOffsetX = -9.86;  //spostamento orizzontale dell'ombra
  drawingContext.shadowOffsetY = -9.86;  //spostamento verticale dell'ombra

  rect(x, y, larghezza, altezza, raggio);

  //ombra inferiore
  drawingContext.shadowColor = "#AEAEC0";
  drawingContext.shadowBlur = 16.46;
  drawingContext.shadowOffsetX = 3.94;
  drawingContext.shadowOffsetY = 3.94;

  rect(x, y, larghezza, altezza, raggio);

  pop();
}


//creo funzione che disegna i pulsanti
function disegnaBottoni() {

  push();

  noStroke();
  fill("#F1F1F1");

  //ombra superiore
  drawingContext.shadowColor = "#FFFFFF";
  drawingContext.shadowBlur = 30;
  drawingContext.shadowOffsetX = -10;
  drawingContext.shadowOffsetY = -10;

  rect(xBottoni, yBottoni, 218, 48, 30);

  //ombra inferiore
  drawingContext.shadowColor = "#AEAEC0";
  drawingContext.shadowBlur = 16.7;
  drawingContext.shadowOffsetX = 4;
  drawingContext.shadowOffsetY = 4;

  rect(xBottoni, yBottoni, 218, 48, 30);

  //prima di inserire le scritte togliamo le ombre dato che i testi non le devono avere
  drawingContext.shadowBlur = 0;
  drawingContext.shadowOffsetX = 0;
  drawingContext.shadowOffsetY = 0;

  // testo dei pulsanti
  textFont("Instrument Sans");
  textStyle(BOLD);
  textSize(12);
  textAlign(CENTER, CENTER);

  //controllo quale pulsante è stato selezionato
  if (ordinaAttivo) {  //ordina è selezionato

    fill("#1E1E1E");
    rect(xBottoni + 5, yBottoni + 5, 96, 38, 20);

    fill("#F1F1F1");
    text("RAGGRUPPA", xBottoni + 53, yBottoni + 24);

    fill("#1E1E1E");
    text("DISTRIBUISCI", xBottoni + 164.5, yBottoni + 24);

  } else {  //disordina è selezionato

    fill("#1E1E1E");
    rect(xBottoni + 116, yBottoni + 5, 97, 38, 20);

    fill("#1E1E1E");
    text("RAGGRUPPA", xBottoni + 53, yBottoni + 24);

    fill("#F1F1F1");
    text("DISTRIBUISCI", xBottoni + 164.5, yBottoni + 24);
  }

  pop();
}


//creo funzione per disegnare i pezzi di puzzle arrotondati e i cerchietti laterali
function disegnaPuzzle(yPezzi) {

  let diametroCerchio = larghezzaPezzo * 0.184;

  //array con posizione verticale dei cerchi
  let posizioneCerchi = [
    altezzaPezzo * 0.24,
    altezzaPezzo * 0.72,
    altezzaPezzo * 0.24,
    altezzaPezzo * 0.72,
    altezzaPezzo * 0.24,
    altezzaPezzo * 0.72,
    altezzaPezzo * 0.24
  ];

  noStroke();

  //ciclo per creare puzzle arrotondati
  for (let i = 0; i < 7; i++) {

    let xPezzo = xPezzi + i * larghezzaPezzo;

    fill(coloriPuzzle[i]);

    rect(xPezzo, yPezzi, larghezzaPezzo, altezzaPezzo, 18.4);
  }

  //aggiungo cerchi/incastri
  for (let i = 0; i < 7; i++) {

    let xCerchio = xPezzi + (i + 1) * larghezzaPezzo;  //aggiungo 1 perchè i cerchi si trovano sul bordo destro del pezzo

    //mi serve la condizione per far sì che il primo e il secondo cerchio siano entrambi viola
    if (i === 0) {
      fill(coloriPuzzle[1]);
    } else {
      fill(coloriPuzzle[i]);
    }

    circle(xCerchio, yPezzi + posizioneCerchi[i], diametroCerchio);
  }
}


//creo funzione per ingrandire il puzzle sotto il cursore
function disegnaPuzzleHover(xPezzo, yPezzo, indice, pallini, ordineComparsa, posizioniOrdinate) {

  push();

  //sposto le coordinate da cui disegno nel centro del pezzo
  translate(xPezzo + larghezzaPezzo / 2, yPezzo + altezzaPezzo / 2);

  //ingrandisco il puzzle del 3,5%. tutti gli elementi che disegno verranno scalati finchè non ripristino le impostazioni iniziali
  scale(1.035);

  //torno alle coordinate iniziali
  translate(-(xPezzo + larghezzaPezzo / 2), -(yPezzo + altezzaPezzo / 2));

  noStroke();

  //aggiungo ombra al puzzle selezionato
  drawingContext.shadowColor = "rgba(80, 80, 100, 0.25)";
  drawingContext.shadowBlur = 15;
  drawingContext.shadowOffsetX = 0;
  drawingContext.shadowOffsetY = 5;

  //disegno il quadrato del puzzle
  fill(coloriPuzzle[indice]);

  rect(xPezzo, yPezzo, larghezzaPezzo, altezzaPezzo, 18.4);

  //tolgo l'ombra prima di disegnare li altri elementi
  drawingContext.shadowBlur = 0;
  drawingContext.shadowOffsetX = 0;
  drawingContext.shadowOffsetY = 0;

  let diametroCerchio = larghezzaPezzo * 0.184;

  let posizioneCerchi = [
    altezzaPezzo * 0.24,
    altezzaPezzo * 0.72,
    altezzaPezzo * 0.24,
    altezzaPezzo * 0.72,
    altezzaPezzo * 0.24,
    altezzaPezzo * 0.72,
    altezzaPezzo * 0.24
  ];

  //il puzzle viola ha anche un cerchietto a sinistra
  if (indice === 1) {
    fill(coloriPuzzle[1]);
    circle(xPezzo, yPezzo + posizioneCerchi[0], diametroCerchio);
  }

  //disegno l'incastro destro solo dal puzzle viola in poi
  if (indice >= 1) {
    fill(coloriPuzzle[indice]);
    circle(xPezzo + larghezzaPezzo, yPezzo + posizioneCerchi[indice], diametroCerchio);
  }

  //disegno i pallini sopra il puzzle ingrandito
  disegnaPallini(xPezzo, yPezzo, pallini, coloriEta[indice], ordineComparsa, posizioniOrdinate);

  pop();
}


//creo funzione con cui trasformo le percentuali in 100 pallini
function creaPallini(percentuali) {

  //prendo valore percentuale dall'array e lo arrotondo al numero intero più vicino https://p5js.org/reference/p5/round/
  let quantiContorno = round(percentuali[0]);
  let quantiPieni = round(percentuali[1]);

  //calcolo i bianchi sottraendo i due valori precedentemente arrotondati
  let quantiBianchi = 100 - quantiContorno - quantiPieni;

  //array per contenere tutti i pallini
  let pallini = [];

  //cicli per riempire l'array che avrà come valori 0,1,2
  for (let i = 0; i < quantiBianchi; i++) {
    pallini.push(0);  //0 per pallino bianco
  }

  for (let i = 0; i < quantiContorno; i++) {
    pallini.push(1);  //1 per pallino con bordo
  }

  for (let i = 0; i < quantiPieni; i++) {
    pallini.push(2);  //2 per pallino colorato pieno
  }

  return pallini;
}


//creo funzione disegno pallini in griglia
function disegnaPallini(xPezzo, yPezzo, pallini, coloreEta, ordineComparsa, posizioniOrdinate) {

  //dimensioni griglia
  let larghezzaGriglia = 133.58;
  let altezzaGriglia = 132.76;

  //diametro pallino
  let diametroPallino = 10;

  //posiziono la griglia al centro del pezzo di puzzle
  let xGriglia = xPezzo + (larghezzaPezzo - larghezzaGriglia) / 2;
  let yGriglia = yPezzo + (altezzaPezzo - altezzaGriglia) / 2;

  //calcolo la distanza orizzontale e verticale tra i pallini
  let passoX = (larghezzaGriglia - diametroPallino) / 9;
  let passoY = (altezzaGriglia - diametroPallino) / 9;

  //pallino con stroke colorato (opacità al 70%). https://p5js.org/reference/p5.Color/setAlpha/
  let coloreContorno = color(coloreEta);  //con la funzione color creo un oggetto colore che posso modificare
  coloreContorno.setAlpha(179);  //modifico trasparenza usando scala 0 - 255

  //disegno 100 pallini, uso due cicli per disporli lungo righe e colonne
  for (let riga = 0; riga < 10; riga++) {

    for (let colonna = 0; colonna < 10; colonna++) {

      let indice = riga * 10 + (9 - colonna);  //trasformo sequenza di valori in una griglia

      //se non è ancora il turno del pallino di venire disegnato passo al successivo
      if (ordineComparsa[indice] >= avanzamentoPallini) continue;

      //faccio comparire il pallino con un po' di dissolvenza (valori da 0 a 1)
      drawingContext.globalAlpha = min(1, (avanzamentoPallini - ordineComparsa[indice]) / 100);

      //coordinate del centro di ogni pallino
      let x = xGriglia + diametroPallino / 2 + colonna * passoX;
      let y = yGriglia + diametroPallino / 2 + riga * passoY;

      //durante il raggruppamento sposto ogni pallino verso la sua posizione finale
      if (avanzamentoOrdina > 0 && avanzamentoOrdina < 1) {

        let indiceFinale = posizioniOrdinate[indice];
        let rigaFinale = floor(indiceFinale / 10);
        let colonnaFinale = 9 - indiceFinale % 10;

        let xFinale = xGriglia + diametroPallino / 2 + colonnaFinale * passoX;
        let yFinale = yGriglia + diametroPallino / 2 + rigaFinale * passoY;

        //calcolo la posizione intermedia tra quella casuale e quella ordinata
        x = x + (xFinale - x) * avanzamentoOrdina;
        y = y + (yFinale - y) * avanzamentoOrdina;
      }

      if (pallini[indice] === 0) {

        noStroke();
        fill("#F6F6F6");

      } else if (pallini[indice] === 1) {

        stroke(coloreContorno);
        strokeWeight(2.76);
        fill("#F6F6F6");

      } else {

        noStroke();
        fill(coloreEta);
      }

      circle(x, y, diametroPallino);
      drawingContext.globalAlpha = 1;
    }
  }

  noStroke();
}


//clic su pulsante ordina/disordina oppure su un puzzle
function mousePressed() {

  //controllo se è stato cliccato il pulsante ordina o disordina
  if (mouseY >= yBottoni && mouseY <= yBottoni + 48) {

    //controllo se è stato cliccato il pulsante ordina
    if (mouseX >= xBottoni && mouseX < xBottoni + 109) {
      ordinaAttivo = true;
      avanzamentoPallini = 1500;
      return;
    }

    //pulsante disordina
    if (mouseX >= xBottoni + 109 && mouseX <= xBottoni + 218) {
      ordinaAttivo = false;
      avanzamentoPallini = 1500;
      return;
    }
  }

  //controllo se è stato cliccato un puzzle
  for (let i = 0; i < 7; i++) {

    let xPezzo = xPezzi + i * larghezzaPezzo;

    if (mouseX >= xPezzo && mouseX <= xPezzo + larghezzaPezzo) {

      //puzzle delle donne
      if (mouseY >= yPuzzleDonne && mouseY <= yPuzzleDonne + altezzaPezzo
      ) {
        window.location.href = "dettaglio.html?genere=DONNA&eta=" + i;
        return;
      }

      //puzzle degli uomini
      if (mouseY >= yPuzzleUomini && mouseY <= yPuzzleUomini + altezzaPezzo) {
        window.location.href = "dettaglio.html?genere=UOMO&eta=" + i;
        return;
      }
    }
  }
}