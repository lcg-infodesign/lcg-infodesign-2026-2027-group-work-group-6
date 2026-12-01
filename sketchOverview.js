let data;

//pulsanti ordina e disordina
let ordinaAttivo = false;  //ricorda quale dei due pulsanti è selezionato
let xBottoni = 110;
let yBottoni = 738;

//griglia
let marginePagina = 30;
let spazioColonne = 15;
let larghezzaColonna;
let xSinistra = 32;
let ySinistra = 30;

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

//posizione e dimensioni dei puzzle
let larghezzaPezzo = 176.54;
let altezzaPezzo = 175.47;
let xPezzi = 135.73;  //mi serve per centrare i pezzi di puzzle 
let yPuzzleDonne = 266.32;
let yPuzzleUomini = 517.32;

//salvo quale puzzle si trova sotto il cursore
let indiceHover = -1;  //all'inizio non si trova su nessun pezzo quindi gli assegno un valore diverso dall'indice dei pezzi
let genereHover = "";  //serve per far capire al compilatore se il mouse si trova su un pezzo degli uomini o delle donne


async function setup() {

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

  //preparo pallini ordinati e quelli casuali
  for (let i = 0; i < 7; i++) {  //7 fasce d'età

    // pallini nell'ordine: bianchi, contorno, pieni
    palliniOrdinatiDonne[i] = creaPallini(datiDonne[i]);
    palliniOrdinatiUomini[i] = creaPallini(datiUomini[i]);

    //funzione che mescola casualmente gli elementi di un array
    palliniCasualiDonne[i] = shuffle(palliniOrdinatiDonne[i]);
    palliniCasualiUomini[i] = shuffle(palliniOrdinatiUomini[i]);
  }
}


function draw() {

  background("#F1F1F1");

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
  textStyle(ITALIC);

  //Italia creo una variabile perchè mi serve poi calcolare lo sppazio che il testo occupa in larghezza
  let ySottotitolo = 80;
  let testoItalia = "Italia,";
  text(testoItalia, xSinistra, ySottotitolo);
  //2024 grassetto
  let xAnno = xSinistra + textWidth(testoItalia) + 6; //funzione che calcola la larghezza del testo
  textStyle(BOLDITALIC);
  text("2024", xAnno, ySottotitolo);
  //dopo 2024
  let xTesto = xAnno + textWidth("2024");
  textStyle(ITALIC);
  text(". Intensità dell’aiuto informale per genere e fasce d’età.", xTesto, ySottotitolo);

  pop();

  //spiegazione della visualizzazione
  push();

  noStroke();
  fill("#1E1E1E");

  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  textSize(16);

  //testi sotto il sottotitolo
  text("1 pallino = 1 persona su 100", 32, 130);

  text(
      "Ogni tessera rappresenta 100 persone del genere e della fascia d'età indicati. I colori distinguono le fasce d'età.",
      32, 154
  );

  //legenda
  textStyle(BOLD);
  textSize(16);

  //aiuta per 20 ore o più
  noStroke();
  fill("#444444");
  circle(40, 187, 12);

  fill("#1E1E1E");
  text("Aiuta per 20h o più/sett.", 52, 180);

  //aiuta per meno di 20 ore
  fill("#F1F1F1");
  stroke("#535353");
  strokeWeight(2.5);
  circle(266, 187, 12);

  noStroke();
  fill("#1E1E1E");
  text("Aiuta per meno 20h/sett.", 278, 180);

  //non presta aiuto
  noStroke();
  fill("#FFFFFF");
  circle(497, 187, 12);

  fill("#1E1E1E");
  text("Non presta aiuto", 509, 180);

  pop();

  //richiamo funzione pulsanti ordina e disordina
  disegnaBottoni();

  //chiamo funzione contenitore ombra donne
  disegnaContenitore(118, 238, 1288, 230, 18.4);

  fill("#444444");
  textStyle(BOLD);
  textSize(18);
  textAlign(LEFT, TOP);
  text("DONNE", 30, 341);

  //chiamo funzione contenitore ombra uomini
  disegnaContenitore(118, 489, 1288, 230, 18.4);

  fill("#444444");
  textStyle(BOLD);
  textSize(18);
  textAlign(LEFT, TOP);
  text("UOMINI", 30, 592);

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
    if (ordinaAttivo) {
      tipiDonne = palliniOrdinatiDonne[i];
      tipiUomini = palliniOrdinatiUomini[i];
    } else {
      tipiDonne = palliniCasualiDonne[i];
      tipiUomini = palliniCasualiUomini[i];
    }

    //chiamo funzione disegna pallini donne
    disegnaPallini(xPezzo, yPuzzleDonne, tipiDonne, coloriEta[i]);

    //chiamo funzione disegna pallini uomini
    disegnaPallini(xPezzo, yPuzzleUomini, tipiUomini, coloriEta[i]);

    //fasce d'età sopra i pezzi di puzzle
    noStroke();
    fill(coloriEta[i]);
    textStyle(BOLD);
    textSize(12);
    textAlign(CENTER, TOP);
    text(fasceEta[i], xPezzo + larghezzaPezzo / 2, 246.13);
    text(fasceEta[i], xPezzo + larghezzaPezzo / 2, 497.13);

    //percentuali delle donne sotto i puzzle
    let centroPezzo = xPezzo + larghezzaPezzo / 2;
    let meno20Donne = round(datiDonne[i][0]);  //il primo indice serve per la fasce d'età, il secondo per prendere il valore meno di 20 ore
    let piu20Donne = round(datiDonne[i][1]);

    textSize(12);
    textStyle(BOLD);
    textAlign(LEFT, TOP);

    //cerchietto pieno
    noStroke();
    fill(coloriEta[i]);
    circle(centroPezzo - 29, 452, 10);
    //scritta percentuale a fianco
    noStroke();
    fill("#1E1E1E");
    text(piu20Donne + "%", centroPezzo - 20, 447);  //in questo modo stampo per es.8%

    //cerchietto con contorno
    noFill();
    stroke(coloriEta[i]);
    strokeWeight(2.76);
    circle(centroPezzo + 12, 452, 10);
    noStroke();
    fill("#1E1E1E");
    text(meno20Donne + "%", centroPezzo + 21, 447);

    //percentuali degli uomini sotto i puzzle
    let meno20Uomini = round(datiUomini[i][0]);
    let piu20Uomini = round(datiUomini[i][1]);

    textSize(12);
    textStyle(BOLD);
    textAlign(LEFT, TOP);

    //cerchietto pieno
    noStroke();
    fill(coloriEta[i]);
    circle(centroPezzo - 29, 703, 10);
    noStroke();
    fill("#1E1E1E");
    text(piu20Uomini + "%", centroPezzo - 20, 698);

    //cerchietto con contorno
    noFill();
    stroke(coloriEta[i]);
    strokeWeight(2.76);
    circle(centroPezzo + 12, 703, 10);
    noStroke();
    fill("#1E1E1E");
    text(meno20Uomini + "%", centroPezzo + 21, 698);
  }

  //testo per selezionare una tessera del puzzle
  push();

  fill("#444444");
  noStroke();
  textStyle(BOLD);
  textSize(18);
  textAlign(LEFT, TOP);
  let larghezzaSeleziona = textWidth("Seleziona");
  textStyle(NORMAL);
  let xTestoDettaglio = 1475 - textWidth(" una tessera del puzzle per esplorare i dati di dettaglio.");
  text(" una tessera del puzzle per esplorare i dati di dettaglio.", xTestoDettaglio, 763);
  textStyle(BOLD);
  text("Seleziona", xTestoDettaglio - larghezzaSeleziona, 763);

  pop();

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

    if (genereHover === "femmine") {
      yPezzo = yPuzzleDonne;
      if (ordinaAttivo) {
        pallini = palliniOrdinatiDonne[indiceHover];
      } else {
        pallini = palliniCasualiDonne[indiceHover];
      }
    } else {
      yPezzo = yPuzzleUomini;
      if (ordinaAttivo) {
        pallini = palliniOrdinatiUomini[indiceHover];
      } else {
        pallini = palliniCasualiUomini[indiceHover];
      }
    }
    disegnaPuzzleHover(xPezzo, yPezzo, indiceHover, pallini);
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
function disegnaPuzzleHover(xPezzo, yPezzo, indice, pallini) {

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
  disegnaPallini(xPezzo, yPezzo, pallini, coloriEta[indice]);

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
function disegnaPallini(xPezzo, yPezzo, pallini, coloreEta) {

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

      let indice = riga * 10 + colonna;  //trasformo sequenza di valori in una griglia

      //coordinate del centro di ogni pallino
      let x = xGriglia + diametroPallino / 2 + colonna * passoX;
      let y = yGriglia + diametroPallino / 2 + riga * passoY;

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
      return;
    }

    //pulsante disordina
    if (mouseX >= xBottoni + 109 && mouseX <= xBottoni + 218) {
      ordinaAttivo = false;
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
      if (mouseY >= yPuzzleUomini && mouseY <= yPuzzleUomini + altezzaPezzo
      ) {
        window.location.href = "dettaglio.html?genere=UOMO&eta=" + i;
        return;
      }
    }
  }
}