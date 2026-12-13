let margine = 18;
let altezzaHeader = 0;
let scostamentoVerticale = 70;

let xSecondaSezione = margine + 310;
let ySezioni = 130 + scostamentoVerticale;
let ySelettori = 200 + scostamentoVerticale;
let yContenitore = 265 + scostamentoVerticale;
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

let larghezzaPulsante = 180;
let distanzaPulsanti = 30;
let spazioBarre = 8;

let database;

// variabili per il grafico a ciambella
let inizioAnimazioneCiambella1 = 0;
let inizioAnimazioneCiambella2 = 0;
let durataAnimazioneCiambella = 900;

// nomi dei destinatari dell'aiuto
let panoramicaCoabitazione = [
  ["Non coabitanti", "tavola_13_solo_non_coabitanti"],
  ["Coabitanti", "tavola_13_solo_coabitanti"],
  ["Entrambi", "tavola_13_entrambi"]
];

let valoriPanoramica1 = [];
let valoriPanoramica2 = [];

// nomi delle tipologie di aiuto e colonne del CSV
let tipologieAiuto = [
  ["Economico", "tavola_2_aiuto_economico"],
  ["Sanitario", "tavola_2_prestazioni_sanitarie"],
  ["Assistenza adulti", "tavola_2_assistenza_adulti"],
  ["Accudimento bambini", "tavola_2_accudimento_bambini"],
  ["Aiuto nello studio", "tavola_2_aiuto_nello_studio"],
  ["Cibo, vestiario, ecc.", "tavola_2_cibo_vestiario_ecc"],
  ["Attività domestiche", "tavola_2_attivita_domestiche"],
  ["Compagnia", "tavola_2_compagnia_accompagnamento_ospitalita"],
  ["Pratiche burocratiche", "tavola_2_pratiche_burocratiche"],
  ["Extra domestico", "tavola_2_lavoro_extra_domestico"],
  ["Uso di internet", "tavola_2_uso_internet_strumenti_digitali"],
  ["Altro", "tavola_2_altro_aiuto_a_persone"]
];

// valori delle percentuali
let valoriAiuto1 = [];
let valoriAiuto2 = [];

// animazione grafici tipologia di aiuto
let inizioAnimazioneAiuto1 = 0;
let inizioAnimazioneAiuto2 = 0;
let durataAnimazioneAiuto = 900;

// destinatari dell'aiuto e colonne del CSV
let destinatari = [
  ["Padre", "tavola_6_padre"],
  ["Madre", "tavola_6_madre"],
  ["Suocero", "tavola_6_suocero"],
  ["Suocera", "tavola_6_suocera"],
  ["Fratello/sorella", "tavola_6_fratello_sorella_cognato_cognata_nipoti"],
  ["Figlio/a", "tavola_6_figlio_figlia_genero_nuora_nipoti"],
  ["Nonno/a", "tavola_6_nonno_a"],
  ["Parente", "tavola_6_altro_parente"],
  ["Amici", "tavola_6_amici"],
  ["Vicini", "tavola_6_vicini"],
  ["Altro", "tavola_6_altra_persona"]
];

// un oggetto per ogni cerchio (posizione e raggio)
let cerchi1 = [];
let cerchi2 = [];

// variabili per forze del grafico a cerchi
let forzaCentroX = 0.004;
let forzaCentroY = 0.012;
let spazioTitolo = 60;
let spazioCerchi = 6;
let tempoInizioMovimento1 = 0;
let tempoInizioMovimento2 = 0;
let durataMovimento = 1000;
let raggioMinimoTesto = 36;

async function setup(){

  // genero una nuova combinazione di pezzi per il logo
  cambiaLogo();

  let canvas = createCanvas(windowWidth, windowHeight - altezzaHeader);
  canvas.style('display', 'block');

  // leggo genere ed età scelti nel dettaglio (se ci sono)
  let params = new URLSearchParams(window.location.search);

  let genereURL = params.get("genere");
  if(generi.includes(genereURL)){
    genereSelezionato1 = genereURL;
    genereSelezionato2 = genereURL;
  }

  let etaURL = parseInt(params.get("eta"));
  if(etaURL >= 0 && etaURL < fasceEta.length){
    etaSelezionata1 = etaURL;
    etaSelezionata2 = etaURL;
  }

  database = await loadTable("assets/DatabaseEtaGenere (1).csv", ",", "header");

  calcolaMisure();
  creaCerchi(cerchi1, larghezzaBox[4] - paddingContenitore * 2);
  creaCerchi(cerchi2, larghezzaBox[5] - paddingContenitore * 2);
  tempoInizioMovimento1 = millis();
  tempoInizioMovimento2 = millis();
  inizioAnimazioneAiuto1 = millis();
  inizioAnimazioneAiuto2 = millis();
  inizioAnimazioneCiambella1 = millis();
  inizioAnimazioneCiambella2 = millis();
}

function draw(){
  background('#F1F1F1');
  noStroke();

  // titolo
  fill('#202020');
  textFont('Instrument Sans');
  textStyle(BOLD);
  textSize(40);
  textLeading(40);
  textAlign(LEFT, TOP);
  text("A chi viene prestato aiuto, attraverso quali attività e a quali persone?", margine + 15, 15 + scostamentoVerticale);

  // sottotitolo
  fill('#3A3A3A');
  textStyle(NORMAL);
  textSize(28);
  text("Esplora la fascia d'età e il genere selezionato.", margine + 15, 65 + scostamentoVerticale);

  // etichette delle sezioni
  fill('#404040');
  textStyle(BOLD);
  textSize(20);
  textAlign(LEFT, TOP);
  text("01 | DESTINATARI DELL'AIUTO", margine + 15, ySezioni);
  text("02 | AIUTI A PERSONE NON COABITANTI", xSecondaSezione, ySezioni);

  // posizione delle barre sopra il primo e il secondo rettangolo
  let xPrimoRettangolo = margine + paddingContenitore;

  let spazioDisponibile = larghezzaBox[0] * 2 + gapBox - spazioBarre * 3;
  let unita = spazioDisponibile / 20;

  let larghezzaGenere = unita * 3;
  let larghezzaEta = unita * 7;

  let xPrimaBarra = xPrimoRettangolo;
  let xSecondaBarra = xPrimaBarra + larghezzaGenere + spazioBarre;
  let xTerzaBarra = xSecondaBarra + larghezzaEta + spazioBarre;
  let xQuartaBarra = xTerzaBarra + larghezzaGenere + spazioBarre;

  // barre genere ed età del primo rettangolo
  disegnaSelettoreGenere(xPrimaBarra, ySelettori, larghezzaGenere, genereSelezionato1);
  disegnaSelettoreEta(xSecondaBarra, ySelettori, larghezzaEta, etaSelezionata1);

  // barre genere ed età del secondo rettangolo
  disegnaSelettoreGenere(xTerzaBarra, ySelettori, larghezzaGenere, genereSelezionato2);
  disegnaSelettoreEta(xQuartaBarra, ySelettori, larghezzaEta, etaSelezionata2);

  disegnaContenitoreGrafici();
  disegnaPulsanti();
}

// ombre dei rettangoli
function disegnaContenitore(x, y, larghezza, altezza, raggio){
  drawingContext.shadowOffsetX = 4;
  drawingContext.shadowOffsetY = 4;
  drawingContext.shadowBlur = 16;
  drawingContext.shadowColor = '#AEAEC0';

  // rettangoli bianchi
  fill('#FFFFFF');
  noStroke();
  rect(x, y, larghezza, altezza, raggio);

  // disattiva l'ombra per le altre forme dopo
  drawingContext.shadowColor = 'transparent';
}

// bottoni genere
function disegnaSelettoreGenere(x, y, larghezza, genereSelezionato){
  disegnaContenitore(x, y, larghezza, altezzaSelettore, altezzaSelettore / 2);

  let larghezzaPillola = larghezza / generi.length;

  for(let i = 0; i < generi.length; i++){
    let posX = x + i * larghezzaPillola;

    // fascia bianca di base
    fill('#FFFFFF');
    rect(posX, y, larghezzaPillola, altezzaSelettore, altezzaSelettore / 2);

    if(genereSelezionato == generi[i]){
      fill('#1E1E1E');
      rect(posX + 3, y + 3, larghezzaPillola - 6, altezzaSelettore - 6, (altezzaSelettore - 6) / 2);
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

  for(let i = 0; i < fasceEta.length; i++){
    let posX = x + i * larghezzaPillola;

    // fascia bianca di base
    fill('#FFFFFF');
    rect(posX, y, larghezzaPillola, altezzaSelettore, altezzaSelettore / 2);

    if(etaSelezionata == i){
      fill(coloriEta[i]);
      rect(posX + 3, y + 3, larghezzaPillola - 6, altezzaSelettore - 6, (altezzaSelettore - 6) / 2);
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

  // click barre genere ed età
  if(mouseY >= ySelettori && mouseY <= ySelettori + altezzaSelettore){

    // prima barra (genere)
    if(mouseX >= xPrimaBarra && mouseX < xPrimaBarra + larghezzaGenere){
      let indice = floor((mouseX - xPrimaBarra) / (larghezzaGenere / generi.length));
      genereSelezionato1 = generi[indice];
      inizioAnimazioneAiuto1 = millis();
      tempoInizioMovimento1 = millis();
      inizioAnimazioneCiambella1 = millis();
    }

    // seconda barra (età)
    if(mouseX >= xSecondaBarra && mouseX < xSecondaBarra + larghezzaEta){
      let indice = floor((mouseX - xSecondaBarra) / (larghezzaEta / fasceEta.length));
      etaSelezionata1 = indice;
      inizioAnimazioneAiuto1 = millis();
      tempoInizioMovimento1 = millis();
      inizioAnimazioneCiambella1 = millis();
    }

    // terza barra (genere)
    if(mouseX >= xTerzaBarra && mouseX < xTerzaBarra + larghezzaGenere){
      let indice = floor((mouseX - xTerzaBarra) / (larghezzaGenere / generi.length));
      genereSelezionato2 = generi[indice];
      inizioAnimazioneAiuto2 = millis();
      tempoInizioMovimento2 = millis();
      inizioAnimazioneCiambella2 = millis();
    }

    // quarta barra (età)
    if(mouseX >= xQuartaBarra && mouseX < xQuartaBarra + larghezzaEta){
      let indice = floor((mouseX - xQuartaBarra) / (larghezzaEta / fasceEta.length));
      etaSelezionata2 = indice;
      inizioAnimazioneAiuto2 = millis();
      tempoInizioMovimento2 = millis();
      inizioAnimazioneCiambella2 = millis();
    }
  }

  // click sulle frecce
  let yFreccia = yContenitore + (altezzaBox + paddingContenitore * 2) / 2;

  // larghezza dello spostamento di una coppia per passare a quella successiva
  let spostamento = (larghezzaBox[0] + gapBox) * 2;

  // click sulla freccia destra
  if(dist(mouseX, mouseY, width - margine - 40, yFreccia) < raggioFreccia){
    if(scorrimentoObiettivo < calcolaScorrimentoMassimo()){
      scorrimentoObiettivo += spostamento; // aumenta la distanza, i rettangoli vanno verso sinistra
      scorrimentoObiettivo = min(scorrimentoObiettivo, calcolaScorrimentoMassimo()); // evita di superare il limite

      // riavvia l'animazione dei grafici dell'aiuto
      inizioAnimazioneAiuto1 = millis();
      inizioAnimazioneAiuto2 = millis();
    }
  }

  // click sulla freccia sinistra
  if(dist(mouseX, mouseY, margine + 40, yFreccia) < raggioFreccia){
    if(scorrimentoObiettivo > 0){
      scorrimentoObiettivo -= spostamento; // diminuisce la distanza, i rettangoli vanno verso destra
      scorrimentoObiettivo = max(scorrimentoObiettivo, 0);
    }
  }

  // click sui pulsanti in alto
  let yPulsanti = calcolaYPulsanti();
  let xPulsante = width - margine - larghezzaPulsante;

  if(mouseSuPulsante(xPulsante, yPulsanti)){
    window.location.href = "dettaglio.html";
  }
}

// disegna i rettangoli con i contenitori colorati
function disegnaContenitoreGrafici(){
  // scorrimento graduale verso l'obiettivo
  scorrimento = lerp(scorrimento, scorrimentoObiettivo, 0.15);

  // posizione iniziale del primo rettangolo
  let x = margine + paddingContenitore - scorrimento;

  // disegna i sei rettangoli bianchi con ombra
  for(let i = 0; i < larghezzaBox.length; i++){
    disegnaContenitore(x, yContenitore, larghezzaBox[i], altezzaBox + paddingContenitore * 2, 24);

    // posizione del rettangolo successivo
    x += larghezzaBox[i] + gapBox;
  }

  // limita i rettangoli interni all'area del contenitore
  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.roundRect(margine, yContenitore, width - margine * 2, altezzaBox + paddingContenitore * 2, 24);
  drawingContext.clip();

  // ripristina la posizione iniziale
  x = margine + paddingContenitore - scorrimento;

  // disegna i sei rettangoli colorati interni
  for(let i = 0; i < larghezzaBox.length; i++){
    if(i % 2 == 0){
      fill(coloriEtaChiari[etaSelezionata1]);
    }else{
      fill(coloriEtaChiari[etaSelezionata2]);
    }

    noStroke();
    rect(x + paddingContenitore, yContenitore + paddingContenitore, larghezzaBox[i] - paddingContenitore * 2, altezzaBox, 20);

    // posizione del rettangolo successivo
    x += larghezzaBox[i] + gapBox;
  }

  drawingContext.restore();

  // prima coppia: panoramica
  disegnaGraficoPanoramicaConfronto(0, genereSelezionato1, etaSelezionata1, valoriPanoramica1);
  disegnaGraficoPanoramicaConfronto(1, genereSelezionato2, etaSelezionata2, valoriPanoramica2);

  // seconda coppia: tipologia di aiuto
  disegnaGraficoTipologiaAiutoConfronto(2, genereSelezionato1, etaSelezionata1, valoriAiuto1);
  disegnaGraficoTipologiaAiutoConfronto(3, genereSelezionato2, etaSelezionata2, valoriAiuto2);

  // terza coppia: relazione con i destinatari
  disegnaGraficoRelazioneConfronto(4, genereSelezionato1, etaSelezionata1, cerchi1, tempoInizioMovimento1);
  disegnaGraficoRelazioneConfronto(5, genereSelezionato2, etaSelezionata2, cerchi2, tempoInizioMovimento2);

  disegnaFrecce();
}

// calcola lo scorrimento massimo dei box
function calcolaScorrimentoMassimo(){
  let larghezzaContenuto = paddingContenitore * 2 + gapBox * (larghezzaBox.length - 1);
  for(let i = 0; i < larghezzaBox.length; i++){
    larghezzaContenuto += larghezzaBox[i];
  }
  let larghezzaContenitore = width - margine * 2;
  return max(0, larghezzaContenuto - larghezzaContenitore);
}

// frecce tonde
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
  // posizione verticale frecce
  let y = yContenitore + (altezzaBox + paddingContenitore * 2) / 2;

  if(scorrimentoObiettivo < calcolaScorrimentoMassimo()){
    disegnaFrecciaTonda(width - margine - 40, y, 1);
  }
  if(scorrimentoObiettivo > 0){
    disegnaFrecciaTonda(margine + 40, y, -1);
  }
}

function calcolaMisure(){
  paddingContenitore = width * 0.01;
  gapBox = width * 0.01;

  let fondoContenitore = 815;
  altezzaBox = fondoContenitore - yContenitore - paddingContenitore * 2;
  altezzaBox = max(altezzaBox, 150);

  let larghezzaContenitore = width - margine * 2;
  let larghezzaRettangolo = (larghezzaContenitore - paddingContenitore * 2 - gapBox) / 2;

  // assegna la stessa larghezza a tutte e 6 le card
  for(let i = 0; i < 6; i++){
    larghezzaBox[i] = larghezzaRettangolo;
  }
}

// posizione verticale dei pulsanti
function calcolaYPulsanti(){
  return ySelettori - altezzaSelettore - 25;
}

function disegnaPulsante(testo, x, y, verso){
  let hover = mouseSuPulsante(x, y);

  disegnaContenitore(x, y, larghezzaPulsante, altezzaSelettore, altezzaSelettore / 2);

  // fascia bianca di base
  fill('#FFFFFF');
  noStroke();
  rect(x, y, larghezzaPulsante, altezzaSelettore, altezzaSelettore / 2);

  if(hover){
    fill('#1E1E1E');
    rect(x + 3, y + 3, larghezzaPulsante - 6, altezzaSelettore - 6, (altezzaSelettore - 6) / 2);
  }

  let coloreTesto = '#1E1E1E';
  if(hover){
    coloreTesto = '#FFFFFF';
  }

  fill(coloreTesto);
  noStroke();
  textStyle(BOLD);
  textSize(12);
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

// pulsante torna al dettaglio
function disegnaPulsanti(){
  let y = calcolaYPulsanti();
  let xIndietro = width - margine - larghezzaPulsante;

  disegnaPulsante("TORNA AL DETTAGLIO", xIndietro, y, -1);

  if(mouseSuPulsante(xIndietro, y)){
    cursor(HAND);
  }else{
    cursor(ARROW);
  }
}

function mouseSuPulsante(x, y){
  return mouseX >= x && mouseX <= x + larghezzaPulsante &&
         mouseY >= y && mouseY <= y + altezzaSelettore;
}

function calcolaXCardConfronto(indiceBox){
  let xCard = margine + paddingContenitore - scorrimento;

  for(let k = 0; k < indiceBox; k++){
    xCard += larghezzaBox[k] + gapBox;
  }

  return xCard;
}

function disegnaGraficoPanoramicaConfronto(indiceBox, genereSelezionato, etaSelezionata, valori){
  leggiDatiConfronto(genereSelezionato, etaSelezionata, panoramicaCoabitazione, valori);

  if(valori.length < 3){
    return;
  }

  let xCard = calcolaXCardConfronto(indiceBox);
  let xBox = xCard + paddingContenitore;
  let yBox = yContenitore + paddingContenitore;
  let larghezza = larghezzaBox[indiceBox] - paddingContenitore * 2;
  let altezza = altezzaBox - paddingContenitore;

  // taglio il disegno all'interno del box
  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.roundRect(xBox, yBox, larghezza, altezza, 20);
  drawingContext.clip();

  noStroke();
  textFont("Instrument Sans");

  // titolo del grafico
  fill("#1E1E1E");
  textStyle(BOLD);
  textSize(20);
  textAlign(LEFT, TOP);
  text("01 |  Destinatari dell'aiuto", xBox + 22, yBox + 22);

  // colori degli spicchi a partire dalla fascia d'età
  let coloreNonCoabitanti = coloriEta[etaSelezionata];
  let coloreCoabitanti = schiarisciColore(coloreNonCoabitanti, 0.3);
  let coloreEntrambi = schiarisciColore(coloreNonCoabitanti, 0.5);
  let coloriSpicchi = [coloreNonCoabitanti, coloreCoabitanti, coloreEntrambi];

  // area verticale disponibile sotto il titolo
  let yInizioContenuto = yBox + 52;
  let altezzaContenuto = (yBox + altezza - 16) - yInizioContenuto;
  let centroVerticale = yInizioContenuto + altezzaContenuto / 2;

  // scritte della legenda
  let margineInterno = 22;
  let gapLaterale = 14;
  let larghezzaLegenda = min(205, larghezza * 0.46);
  let larghezzaAreaCiambella = max(50, larghezza - margineInterno * 2 - larghezzaLegenda - gapLaterale);

  let xLegenda = xBox + 22;
  let xFineLegenda = xLegenda + larghezzaLegenda;
  let spazioRiga = 50;
  let altezzaBloccoTesti = panoramicaCoabitazione.length * spazioRiga;
  let yInizioTesti = centroVerticale - altezzaBloccoTesti / 2;

  for(let i = 0; i < panoramicaCoabitazione.length; i++){
    let yRiga = yInizioTesti + i * spazioRiga;

    fill(coloriSpicchi[i]);
    ellipse(xLegenda + 10, yRiga + 14, 22, 22);

    fill("#303030");
    textStyle(NORMAL);
    textSize(18);
    textAlign(LEFT, CENTER);
    text(panoramicaCoabitazione[i][0], xLegenda + 30, yRiga + 14);

    fill("#1E1E1E");
    textStyle(BOLD);
    textSize(18);
    textAlign(RIGHT, CENTER);
    text(round(valori[i]) + "%", xFineLegenda, yRiga + 14);
  }

  // calcolo del totale per gli angoli della ciambella
  let totale = 0;
  for(let i = 0; i < valori.length; i++){
    totale = totale + valori[i];
  }
  if(totale == 0){
    totale = 100;
  }

  // dimensione e centro della ciambella a destra
  let diametro = min(larghezzaAreaCiambella - 4, altezzaContenuto - 8, 300);
  diametro = max(diametro, 36);

  let xAreaCiambella = xFineLegenda + gapLaterale;
  let centroX = xAreaCiambella + larghezzaAreaCiambella / 2 + 20;
  let centroY = centroVerticale + 12;

  // scelgo il timer della prima o della seconda card
  let inizioAnimazione;

  if(indiceBox == 0){
    inizioAnimazione = inizioAnimazioneCiambella1;
  }else{
    inizioAnimazione = inizioAnimazioneCiambella2;
  }

  // svolgimento dell'animazione
  let avanzamento = constrain((millis() - inizioAnimazione) / durataAnimazioneCiambella, 0, 1);

  let movimento = avanzamento;

  // disegno progressivamente gli spicchi
  let angoloInizio = -HALF_PI;

  for(let i = 0; i < valori.length; i++){
    let ampiezza = (valori[i] / totale) * TWO_PI;
    let ampiezzaAnimata = ampiezza * movimento;

    fill(coloriSpicchi[i]);

    arc(centroX, centroY, diametro, diametro, angoloInizio, angoloInizio + ampiezzaAnimata, PIE);
    angoloInizio = angoloInizio + ampiezza;
  }

  // cerchio centrale per creare il foro della ciambella
  fill(coloriEtaChiari[etaSelezionata]);
  ellipse(centroX, centroY, diametro * 0.55, diametro * 0.55);

  drawingContext.restore();
}

function disegnaGraficoTipologiaAiutoConfronto(indiceBox, genereSelezionato, etaSelezionata, valori){
  leggiDatiConfronto(genereSelezionato, etaSelezionata, tipologieAiuto, valori);

  if(valori.length < 12){
    return;
  }

  let xCard = calcolaXCardConfronto(indiceBox);
  let xBox = xCard + paddingContenitore;
  let yBox = yContenitore + paddingContenitore;
  let larghezza = larghezzaBox[indiceBox] - paddingContenitore * 2;
  let altezza = altezzaBox - paddingContenitore;

  // taglio il disegno all'interno del box
  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.roundRect(xBox, yBox, larghezza, altezza, 20);
  drawingContext.clip();

  noStroke();
  textFont("Instrument Sans");

  // titolo del grafico
  fill("#1E1E1E");
  textStyle(BOLD);
  textSize(20);
  textAlign(LEFT, TOP);
  text("02 |  Tipologia di aiuto", xBox + 22, yBox + 22);

  // dimensioni delle due colonne
  let larghezzaColonna = (larghezza - 48) / 2;

  // distanza verticale tra le tipologie
  let altezzaRiga = (altezza - 75) / 6;

  // disegno le 12 tipologie
  for(let i = 0; i < 12; i++){

    // stabilisco in quale colonna disegnare
    let colonna = 0;
    let indice = i;

    if(i >= 6){
      colonna = 1;
      indice = i - 6;
    }

    let x = xBox + 22 + colonna * (larghezzaColonna + 16);
    let y = yBox + 55 + indice * altezzaRiga;

    // nome della tipologia
    fill("#303030");
    textStyle(NORMAL);
    textSize(18);
    textAlign(LEFT, TOP);
    text(tipologieAiuto[i][0], x, y);

    // dimensioni della barra
    let larghezzaBarra = larghezzaColonna - 68;
    let altezzaBarra = 10;
    let yBarra = y + 24;

    // barra di sfondo bianca
    noStroke();
    fill("#FFFFFF");
    rect(x, yBarra, larghezzaBarra, altezzaBarra, 10);

    // animazione progressiva delle barre
    let inizioAnimazione;

    if(indiceBox == 2){
      inizioAnimazione = inizioAnimazioneAiuto1;
    }else{
      inizioAnimazione = inizioAnimazioneAiuto2;
    }

    let ritardo = i * 45;

    let avanzamento = constrain(
      (millis() - inizioAnimazione - ritardo) / durataAnimazioneAiuto,
      0,
      1
    );

    // movimento morbido
    let movimento = 1 - pow(1 - avanzamento, 3);

    // lunghezza finale su base 100
    let lunghezzaFinale = map(
      valori[i],
      0,
      100,
      0,
      larghezzaBarra
    );

    lunghezzaFinale = constrain(
      lunghezzaFinale,
      0,
      larghezzaBarra
    );

    // lunghezza animata
    let lunghezzaPiena = lunghezzaFinale * movimento;

    // barra colorata
    fill(coloriEta[etaSelezionata]);
    rect(x, yBarra, lunghezzaPiena, altezzaBarra, 10);

    // percentuale con dissolvenza
    fill(30, 30, 30, 255 * avanzamento);
    textStyle(BOLD);
    textSize(18);
    textAlign(LEFT, CENTER);

    text(
      round(valori[i]) + "%",
      x + larghezzaBarra + 12,
      yBarra + altezzaBarra / 2
    );
  }

  drawingContext.restore();
}

function leggiDatiConfronto(genereSelezionato, etaSelezionata, colonne, arrayDestinazione){
  if(!database){
    return;
  }

  // traduco il genere selezionato nel valore del CSV
  let genereCSV;

  if(genereSelezionato == "DONNA"){
    genereCSV = "femmine";
  }else if(genereSelezionato == "UOMO"){
    genereCSV = "maschi";
  }else{
    genereCSV = "entrambi";
  }

  // traduco la fascia d'età nel valore del CSV
  let fasciaCSV = fasceEta[etaSelezionata];

  if(fasciaCSV == "75+"){
    fasciaCSV = "75 e più";
  }

  // cerco la riga corrispondente nel database
  for(let i = 0; i < database.getRowCount(); i++){
    if(database.get(i, "genere") == genereCSV &&
       database.get(i, "fascia_eta") == fasciaCSV){

      arrayDestinazione.length = 0;

      for(let j = 0; j < colonne.length; j++){
        let valore = database.getNum(i, colonne[j][1]);
        arrayDestinazione.push(valore);
      }

      return;
    }
  }
}

// disegna i cerchi del grafico sulle relazioni
function creaCerchi(cerchi, larghezza){
  cerchi.length = 0;

  for(let i = 0; i < destinatari.length; i++){
    cerchi.push({
      x: random(0.3, 0.7) * larghezza,
      y: random(0.3, 0.7) * altezzaBox,
      raggio: 0,
      raggioObiettivo: 0,
      valore: 0
    });
  }
}

function disegnaGraficoRelazioneConfronto(indiceBox, genereSelezionato, etaSelezionata, cerchi, tempoInizioMovimento){

  let valoriRelazione = [];

  leggiDatiConfronto(genereSelezionato, etaSelezionata, destinatari, valoriRelazione);

  if(valoriRelazione.length < destinatari.length){
    return;
  }

  // posizione della card
  let xCard = calcolaXCardConfronto(indiceBox);
  let xBox = xCard + paddingContenitore;
  let yBox = yContenitore + paddingContenitore;

  let larghezza = larghezzaBox[indiceBox] - paddingContenitore * 2;
  let altezza = altezzaBox - paddingContenitore;

  // scala dei raggi
  let fattoreRaggio = min(larghezza, altezza) * 0.038;

  // aggiorno i cerchi in base ai valori
  for(let i = 0; i < destinatari.length; i++){
    let valore = valoriRelazione[i];

    cerchi[i].valore = valore;
    cerchi[i].raggioObiettivo = sqrt(valore) * fattoreRaggio;

    cerchi[i].raggio = lerp(
      cerchi[i].raggio,
      cerchi[i].raggioObiettivo,
      0.1
    );
  }

  // controllo se i raggi stanno ancora cambiando
  let raggiInCambiamento = false;

  for(let i = 0; i < cerchi.length; i++){
    if(abs(cerchi[i].raggio - cerchi[i].raggioObiettivo) > 0.5){
      raggiInCambiamento = true;
    }
  }

  // movimento e sistemazione dei cerchi
  if(raggiInCambiamento || millis() - tempoInizioMovimento < durataMovimento){
    aggiornaForze(larghezza, altezza, cerchi);
  }

  // taglio all'interno dell'area visibile
  drawingContext.save();

  drawingContext.beginPath();
  drawingContext.roundRect(
    margine,
    yContenitore,
    width - margine * 2,
    altezzaBox + paddingContenitore * 2,
    24
  );
  drawingContext.clip();

  // taglio all'interno della singola card
  drawingContext.beginPath();
  drawingContext.roundRect(xBox, yBox, larghezza, altezza, 20);
  drawingContext.clip();

  // disegno dei cerchi
  noStroke();
  fill(coloriEta[etaSelezionata]);

  for(let i = 0; i < cerchi.length; i++){
    ellipse(
      xBox + cerchi[i].x,
      yBox + cerchi[i].y,
      cerchi[i].raggio * 2
    );
  }

  // etichette dei cerchi
  disegnaEtichetteCerchi(xBox, yBox, larghezza, cerchi);

  // titolo del grafico
  fill("#1E1E1E");
  textFont("Instrument Sans");
  textStyle(BOLD);
  textSize(20);
  textAlign(LEFT, TOP);

  text(
    "02 |  Relazione con i destinatari",
    xBox + 22,
    yBox + 22
  );

  drawingContext.restore();
}

function aggiornaForze(larghezza, altezza, cerchi){
  let centroX = larghezza / 2;
  let centroY = spazioTitolo + (altezza - spazioTitolo) / 2;

  // attrazione verso il centro della card
  for(let i = 0; i < cerchi.length; i++){
    cerchi[i].x += (centroX - cerchi[i].x) * forzaCentroX;
    cerchi[i].y += (centroY - cerchi[i].y) * forzaCentroY;
  }

  // bordi e collisioni, ripetuti più volte
  for(let ripetizione = 0; ripetizione < 10; ripetizione++){

    // limiti della card
    for(let i = 0; i < cerchi.length; i++){
      cerchi[i].x = constrain(
        cerchi[i].x,
        cerchi[i].raggio + 10,
        larghezza - cerchi[i].raggio - 10
      );

      cerchi[i].y = constrain(
        cerchi[i].y,
        spazioTitolo + cerchi[i].raggio,
        altezza - cerchi[i].raggio - 10
      );
    }

    // collisioni tra i cerchi
    for(let i = 0; i < cerchi.length; i++){
      for(let j = i + 1; j < cerchi.length; j++){

        let dx = cerchi[j].x - cerchi[i].x;
        let dy = cerchi[j].y - cerchi[i].y;

        let distanza = dist(
          cerchi[i].x,
          cerchi[i].y,
          cerchi[j].x,
          cerchi[j].y
        );

        distanza = max(distanza, 0.01);

        let distanzaMinima = cerchi[i].raggio + cerchi[j].raggio + spazioCerchi;

        if(distanza < distanzaMinima){
          let spinta = (distanzaMinima - distanza) / 2;

          let nx = dx / distanza;
          let ny = dy / distanza;

          cerchi[i].x -= nx * spinta;
          cerchi[i].y -= ny * spinta;

          cerchi[j].x += nx * spinta;
          cerchi[j].y += ny * spinta;
        }
      }
    }
  }
}

function formattaPercentuale(valore){
  if(valore < 1){
    return "<1%";
  }

  return String(valore).replace(".", ",") + "%";
}

function disegnaEtichetteCerchi(xBox, yBox, larghezza, cerchi){
  let cerchioSotto = -1;

  for(let i = 0; i < cerchi.length; i++){
    let cx = xBox + cerchi[i].x;
    let cy = yBox + cerchi[i].y;

    if(cerchi[i].raggio >= raggioMinimoTesto){

      // cerchio grande: nome e percentuale all'interno
      textFont("Instrument Sans");
      textAlign(CENTER, CENTER);

      fill("#FFFFFF");
      textStyle(NORMAL);
      textSize(18);
      text(destinatari[i][0], cx, cy - 12);

      fill("#FFFFFF");
      textStyle(BOLD);
      textSize(18);
      text(formattaPercentuale(cerchi[i].valore), cx, cy + 8);

    }else if(dist(mouseX, mouseY, cx, cy) < cerchi[i].raggio + 4){

      // cerchio piccolo: individuo quello sotto il mouse
      cerchioSotto = i;
    }
  }

  // etichetta al passaggio del mouse
  if(cerchioSotto != -1){
    let c = cerchi[cerchioSotto];
    let nome = destinatari[cerchioSotto][0];
    let percentuale = formattaPercentuale(c.valore);
    let spazioTraTesti = 8;

    textFont("Instrument Sans");
    textSize(18);

    // misuro i due testi, ognuno con il suo stile
    textStyle(NORMAL);
    let larghezzaNome = textWidth(nome);

    textStyle(BOLD);
    let larghezzaPercentuale = textWidth(percentuale);

    let larghezzaEtichetta = larghezzaNome + spazioTraTesti + larghezzaPercentuale + 20;
    let altezzaEtichetta = 24;

    let x = xBox + c.x - larghezzaEtichetta / 2;
    x = max(xBox + 8, x);
    x = min(x, xBox + larghezza - larghezzaEtichetta - 8);

    let y = yBox + c.y - c.raggio - altezzaEtichetta - 6;
    y = max(y, yBox + 8);

    fill("#1E1E1E");
    rect(x, y, larghezzaEtichetta, altezzaEtichetta, 12);

    fill("#FFFFFF");
    textAlign(LEFT, CENTER);

    // nome in regular
    textStyle(NORMAL);
    text(nome, x + 10, y + altezzaEtichetta / 2);

    // percentuale in bold, subito dopo il nome
    textStyle(BOLD);
    text(percentuale, x + 10 + larghezzaNome + spazioTraTesti, y + altezzaEtichetta / 2);
  }
}

function schiarisciColore(colore, percentuale){
  let coloreOriginale = color(colore);
  return lerpColor(coloreOriginale, color("#FFFFFF"), percentuale);
}