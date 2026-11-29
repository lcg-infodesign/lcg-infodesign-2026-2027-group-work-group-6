let margine = 24;
let altezzaHeader = 55;

let xSecondaSezione = margine + 280;
let ySezioni = 145;
let ySelettori = 199;
let yContenitore = 255;
let altezzaSelettore = 38;

let generi = ["DONNA", "UOMO", "TOTALE"];
let genereSelezionato1 = "UOMO";
let genereSelezionato2 = "UOMO";

let fasceEta = ["18-24", "25-34", "35-44", "45-54", "55-64", "65-74", "75+"];
let coloriEta = ["#52B5D5", "#8383F7", "#EA336C", "#F2A8DF", "#EC612A", "#F6C543", "#54B8A0"];

let coloriEtaChiari = [
  "#C4E2EB",
  "#D3D3F6",
  "#F2BBCC",
  "#F4DEEE",
  "#F2C9B8",
  "#F5E7C0",
  "#C5E3DC"
];

let etaSelezionata1 = 3;
let etaSelezionata2 = 3;

let paddingContenitore;
let gapBox;
let altezzaBox;
let larghezzaBox = [];

let scorrimento = 0;
let scorrimentoObiettivo = 0;
let raggioFreccia = 20;

let larghezzaPulsante = 120;
let distanzaPulsanti = 30;
let spazioBarre = 8;

function setup(){
  let canvas = createCanvas(windowWidth, windowHeight - altezzaHeader);
  canvas.style('display', 'block');

  calcolaMisure();
}

function draw(){
  background('#F1F1F1');
  noStroke();

  // titolo
  fill('#202020');
  textFont('Instrument Sans');
  textStyle(BOLD);
  textSize(38);
  textLeading(40);
  textAlign(LEFT, TOP);
  text("A chi viene prestato aiuto, attraverso quali\nattività e a quali persone?", margine, 18);

  // sottotitolo
  fill('#3A3A3A');
  textStyle(ITALIC);
  textSize(22);
  text("Esplora la fascia d'età e il genere selezionato.", margine, 103);

  // etichette delle sezioni
  fill('#404040');
  textStyle(BOLD);
  textSize(12);
  textAlign(LEFT, TOP);
  text("01 | PANORAMICA", margine, ySezioni);
  text("02 | FOCUS / AIUTI A PERSONE NON COABITANTI", xSecondaSezione, ySezioni);

  // descrizioni sotto le etichette
  textStyle(ITALIC);
  textSize(10);
  text("Destinatari dell'aiuto", margine, ySezioni + 16);
  text("Tipologia di aiuto e relazione con i destinatari dell'aiuto", xSecondaSezione, ySezioni + 16);

  //poszione delle barre sopra il primo e il secondo rettangolo rettangolo
  let xPrimoRettangolo = margine + paddingContenitore;

  let spazioDisponibile = larghezzaBox[0] * 2 + gapBox - spazioBarre * 3;
  let unita = spazioDisponibile / 20;

  let larghezzaGenere = unita * 3;
  let larghezzaEta = unita * 7;

  let xPrimaBarra = xPrimoRettangolo;
  let xSecondaBarra = xPrimaBarra + larghezzaGenere + spazioBarre;
  let xTerzaBarra = xSecondaBarra + larghezzaEta + spazioBarre;
  let xQuartaBarra = xTerzaBarra + larghezzaGenere + spazioBarre;

  // barra genere ed età del primo rettangolo
  disegnaSelettoreGenere(xPrimaBarra, ySelettori, larghezzaGenere, genereSelezionato1);
  disegnaSelettoreEta(xSecondaBarra, ySelettori, larghezzaEta, etaSelezionata1);
  //barre genere ed età del secondo rettangolo
  disegnaSelettoreGenere(xTerzaBarra, ySelettori, larghezzaGenere, genereSelezionato2);
  disegnaSelettoreEta(xQuartaBarra, ySelettori, larghezzaEta, etaSelezionata2);

  disegnaContenitoreGrafici();
  disegnaPulsanti();
}

// ombre dei rettangoli
function disegnaContenitore(x, y, larghezza, altezza, raggio){
  drawingContext.shadowOffsetX = 4; //coordinate ombre
  drawingContext.shadowOffsetY = 4;
  drawingContext.shadowBlur = 16; //sfocatura
  drawingContext.shadowColor = '#AEAEC0';

  //rettangoli bianchi
  fill('#F1F1F1');
  noStroke();
  rect(x, y, larghezza, altezza, raggio);

  drawingContext.shadowColor = 'transparent'; //disattiva l'ombra per le altre forme dopo
}

// bottoni genere
function disegnaSelettoreGenere(x, y, larghezza, genereSelezionato){
  disegnaContenitore(x, y, larghezza, altezzaSelettore, altezzaSelettore / 2);

  let larghezzaPillola = larghezza / generi.length;

  for(let i = 0; i < generi.length; i++){
    let posX = x + i * larghezzaPillola;

    if(genereSelezionato == generi[i]){
      fill('#1E1E1E');
      rect(posX, y, larghezzaPillola, altezzaSelettore, altezzaSelettore / 2);
      fill('#FFFFFF');
      textStyle(BOLD);
    }else{
      fill('#1E1E1E');
      textStyle(NORMAL);
    }

    textSize(12);
    textAlign(CENTER, CENTER);
    text(generi[i], posX + larghezzaPillola / 2, y + altezzaSelettore / 2);
  }
}

// bottoni età
function disegnaSelettoreEta(x, y, larghezza, etaSelezionata){
  disegnaContenitore(x, y, larghezza, altezzaSelettore, altezzaSelettore / 2);

    let larghezzaPillola = larghezza / fasceEta.length;

    for(let i = 0; i < fasceEta.length; i ++){
    let posX = x + i * larghezzaPillola;

    if(etaSelezionata == i){
      fill(coloriEta[i]);
      rect(posX, y, larghezzaPillola, altezzaSelettore, altezzaSelettore / 2);
      fill('#FFFFFF');
      textStyle(BOLD);
    }else{
      fill('#1E1E1E');
      textStyle(NORMAL);
    }

    textSize(12);
    textAlign(CENTER, CENTER);
    text(fasceEta[i], posX + larghezzaPillola / 2, y + altezzaSelettore / 2);
  }
}

function mousePressed(){

    let xPrimoRettangolo = margine + paddingContenitore;

    let spazioDisponibile = larghezzaBox[0] * 2 + gapBox - spazioBarre * 3;
    let unita = spazioDisponibile / 20;

    let larghezzaGenere = unita * 3;
    let larghezzaEta = unita * 7;

    let xPrimaBarra = xPrimoRettangolo;
    let xSecondaBarra = xPrimaBarra + larghezzaGenere + spazioBarre;
    let xTerzaBarra = xSecondaBarra + larghezzaEta + spazioBarre;
    let xQuartaBarra = xTerzaBarra + larghezzaGenere + spazioBarre;

    // click barre genere
    if(mouseY >= ySelettori && mouseY <= ySelettori + altezzaSelettore){

    //prima barra (genere)
    if(mouseX >= xPrimaBarra && mouseX < xPrimaBarra + larghezzaGenere){
      let indice = floor((mouseX - xPrimaBarra) / (larghezzaGenere / generi.length));
      genereSelezionato1 = generi[indice];
    }
    //seconda barra (età)
     if(mouseX >= xSecondaBarra && mouseX < xSecondaBarra + larghezzaEta){
      let indice = floor((mouseX - xSecondaBarra) / (larghezzaEta / fasceEta.length));
      etaSelezionata1 = indice;
    }

    //terza barra (genere)
    if(mouseX >= xTerzaBarra && mouseX < xTerzaBarra + larghezzaGenere){
      let indice = floor((mouseX - xTerzaBarra) / (larghezzaGenere / generi.length));
      genereSelezionato2 = generi[indice];
    }

    //quarta barra (età)
    if(mouseX >= xQuartaBarra && mouseX < xQuartaBarra + larghezzaEta){
      let indice = floor((mouseX - xQuartaBarra) / (larghezzaEta / fasceEta.length));
      etaSelezionata2 = indice;
    }
}

  // click sulle frecce
  let yFreccia = yContenitore + (altezzaBox + paddingContenitore * 2) / 2;
  //larghezza dello spostamento di una coppia per passare a quella successiva, larghezza[quella del primo rettangolo + gap per due]
  let spostamento = (larghezzaBox[0] + gapBox) * 2;

//click sulla frecciadestra
    if(dist(mouseX, mouseY, width - margine - 40, yFreccia) < raggioFreccia){
      if(scorrimentoObiettivo < calcolaScorrimentoMassimo()){
        scorrimentoObiettivo += spostamento; //aumenta la distanza, i rettangoli vanno verso sx
        scorrimentoObiettivo = min(scorrimentoObiettivo, calcolaScorrimentoMassimo()); //insieme a max sotto per evitare che superano i limiti, ogni click sposta una coppia
      }
    }

    //click scorrimento sulla freccia sinistra
    if(dist(mouseX, mouseY, margine + 40, yFreccia) < raggioFreccia){
     if(scorrimentoObiettivo > 0){
        scorrimentoObiettivo -= spostamento; // diminuisce la distanza quindi vanno verso destra
        scorrimentoObiettivo = max(scorrimentoObiettivo, 0); 
     }
    }
    // click sui pulsanti in basso
  let yPulsanti = calcolaYPulsanti();

  if(mouseSuPulsante(margine, yPulsanti)){
    window.location.href = "dettaglio.html";
  }
  }


// disegna i rettangoli con i contenitori colorati
function disegnaContenitoreGrafici(){

  //scorrimento graduale, scorrimento quanto sono spostati, obiettivo quanto vogliamo spostarli, lerp indica il passaggio graduale da un valore all'altro, numero = velocità
  scorrimento = lerp(scorrimento, scorrimentoObiettivo, 0.15);

  //posizione inizale del primo rettangolo
  let x = margine + paddingContenitore - scorrimento;

  //disegna i sei rettangoli
  for(let i = 0; i < larghezzaBox.length; i++){
    disegnaContenitore(x, yContenitore, larghezzaBox[i], altezzaBox + paddingContenitore, 24); //rettangolo esterno, ricordati che prima era 20
    
    x += larghezzaBox[i] + gapBox;
  }


  // limita i rettangoli all'interno del contenitore, area entro cui si muvono
  drawingContext.save(); //salva le impostazioni grafiche, modificare senza modificare il resto del disegno
  drawingContext.beginPath(); //inizia un percorso/ forma che definiamo dopo in rect
  drawingContext.roundRect(margine, yContenitore, width - margine * 2, altezzaBox + paddingContenitore * 2, 24); //disegna il rettangolo che non si vede e delimita solo lo spazio

  drawingContext.clip(); //area di ritaglio, tutto quello che è disegnato fuori non sarà visibile

  x = margine + paddingContenitore - scorrimento;

  //disegna i sei rettangoli
  for(let i = 0; i < larghezzaBox.length; i++){
    
//rettangolo colorato interno
if(i % 2 == 0){
  fill(coloriEtaChiari[etaSelezionata1]);
}else{
    fill(coloriEtaChiari[etaSelezionata2]);
}

  noStroke();

  rect(x + paddingContenitore, yContenitore + paddingContenitore, larghezzaBox[i] - paddingContenitore * 2, altezzaBox - paddingContenitore, 20);

  //posizione del rettangolo successivo
  x += larghezzaBox[i] + gapBox; //aggiorna posizione inziale di x potevo scrivere anche x+ al psoto di +=

}

  drawingContext.restore(); //ripristina

  disegnaFrecce();
}

// calcola lo scorrimento massimo dei box rosa
function calcolaScorrimentoMassimo(){
  let larghezzaContenuto = paddingContenitore * 2 + gapBox * (larghezzaBox.length - 1);
  for(let i = 0; i < larghezzaBox.length; i++){
    larghezzaContenuto += larghezzaBox[i];
  }
  let larghezzaContenitore = width - margine * 2;
  return max(0, larghezzaContenuto - larghezzaContenitore);
}

// freccia tonde
function disegnaFrecciaTonda(x, y, verso){
  drawingContext.shadowOffsetX = 3; 
  drawingContext.shadowOffsetY = 3;
  drawingContext.shadowBlur = 10; 
  drawingContext.shadowColor = '#AEAEC0';

  fill('#F1F1F1');
  noStroke();
  ellipse(x, y, raggioFreccia * 2, raggioFreccia * 2);
  drawingContext.shadowColor = 'transparent';

  stroke('#1E1E1E');
  strokeWeight(2);
  noFill();
  line(x - 3 * verso, y - 6, x + 3 * verso, y);
  line(x + 3 * verso, y, x - 3 * verso, y + 6);
  noStroke();
}

// controllo posizione frecce
function disegnaFrecce(){
//posizione verticale frecce
  let y = yContenitore + (altezzaBox + paddingContenitore * 2) / 2;

  //sono le due "distanze" che controllano se possiamo ancora spostarci a destra o a sinistra
  if(scorrimentoObiettivo < calcolaScorrimentoMassimo()){
    disegnaFrecciaTonda(width - margine - 40, y, 1);
  }
  if(scorrimentoObiettivo > 0){ //controlla se ci siamo spostati dalla direzione iniziale
    disegnaFrecciaTonda(margine + 40, y, -1); //aggiungo quella sinistra
  }
}

function calcolaMisure(){
  paddingContenitore = width * 0.01;
  gapBox = width * 0.01; //spazio tra due card

  let spazioSotto = distanzaPulsanti + altezzaSelettore + 24;
  altezzaBox = height - yContenitore - paddingContenitore * 2 - spazioSotto;
  altezzaBox = max(altezzaBox, 150); //max confronta i valori e restituisce quello più grande

  let larghezzaContenitore = width - margine * 2; //spazio totale disponibile

  let larghezzaRettangolo = (larghezzaContenitore - paddingContenitore * 2 - gapBox) / 2; //divide lo spazio per entrare le due card affiancate

  //assegna la stessa card a tutte e 6
  for(let i = 0; i < 6; i++){
    larghezzaBox[i] = larghezzaRettangolo; 
  }
}

function calcolaYPulsanti(){
  return yContenitore + altezzaBox + paddingContenitore * 2 + distanzaPulsanti;
}

function disegnaPulsante(testo, x, y, verso){
  let hover = mouseSuPulsante(x, y);

  disegnaContenitore(x, y, larghezzaPulsante, altezzaSelettore, altezzaSelettore / 2);

  if(hover){
    fill('#1E1E1E');
    noStroke();
    rect(x, y, larghezzaPulsante, altezzaSelettore, altezzaSelettore / 2);
  }

  let coloreTesto = '#1E1E1E';
  if(hover){
    coloreTesto = '#FFFFFF';
  }

  fill(coloreTesto);
  noStroke();
  textStyle(BOLD);
  textSize(11);
  textAlign(CENTER, CENTER);

  let xFreccetta;
  if(verso == -1){
    xFreccetta = x + 20;
    text(testo, x + larghezzaPulsante / 2 + 10, y + altezzaSelettore / 2);
  }else{
    xFreccetta = x + larghezzaPulsante - 20;
    text(testo, x + larghezzaPulsante / 2 - 10, y + altezzaSelettore / 2);
  }

  let yFreccetta = y + altezzaSelettore / 2;
  stroke(coloreTesto);
  strokeWeight(1.5);
  noFill();
  line(xFreccetta - 3 * verso, yFreccetta - 5, xFreccetta + 3 * verso, yFreccetta);
  line(xFreccetta + 3 * verso, yFreccetta, xFreccetta - 3 * verso, yFreccetta + 5);
  noStroke();
}

function disegnaPulsanti(){
  let y = calcolaYPulsanti();
  let xIndietro = margine;

  disegnaPulsante("INDIETRO", xIndietro, y, -1);

  if(mouseSuPulsante(xIndietro, y)){ //richiama una funzione che verifica la posizione del mouse
    cursor(HAND); 
  }else{
    cursor(ARROW); 
  }
}

function mouseSuPulsante(x, y){
  return mouseX >= x && mouseX <= x + larghezzaPulsante &&
         mouseY >= y && mouseY <= y + altezzaSelettore;
}