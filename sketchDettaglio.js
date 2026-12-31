let margine = 18;
let altezzaHeader = 0;
let scostamentoVerticale = 70;

let xSecondaSezione = margine + 310;
let ySezioni = 130 + scostamentoVerticale;
let ySelettori = 200 + scostamentoVerticale;
let yContenitore = 265 + scostamentoVerticale;


let altezzaSelettore = 38;
let generi = ["DONNA", "UOMO", "TOTALE"];
let genereSelezionato = "UOMO";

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

let etaSelezionata = 3;
let larghezzaGenere = 280;
let larghezzaEta = 470;

let paddingContenitore;
let gapBox;
let altezzaBox;
let larghezzaBox = [];
let proporzioniBox = [0.453, 0.554, 0.453];

let scorrimento = 0;
let scorrimentoObiettivo = 0;
let raggioFreccia = 20;

let larghezzaPulsante = 120;
let distanzaPulsanti = 30;

let database;

let inizioAnimazioneCiambella = 0;
let durataAnimazioneCiambella = 900;

//nomi dei destinatari dell'aiuto
let panoramicaCoabitazione = [
  ["Non coabitanti", "tavola_13_solo_non_coabitanti"],
  ["Coabitanti", "tavola_13_solo_coabitanti"],
  ["Entrambi", "tavola_13_entrambi"]
];

let valoriPanoramica = [];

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
let valoriAiuto = [];

let inizioAnimazioneAiuto = 0;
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
let cerchi = [];

// variabili per forze del grafico a cerchi
let forzaCentroX = 0.004;
let forzaCentroY = 0.012;
let spazioTitolo = 60;
let spazioCerchi = 6;
let tempoInizioMovimento = 0;
let durataMovimento = 1000;
let raggioMinimoTesto = 36;

async function setup(){

  //genero una nuova combinazione di pezzi per il logo
  cambiaLogo();

  let canvas = createCanvas(windowWidth, windowHeight - altezzaHeader);
  canvas.style('display', 'block');

  // leggo genere ed età scelti nell'overview (se ci sono)
  let parametri = new URLSearchParams(window.location.search);

  let genereUrl = parametri.get("genere");
  if(generi.includes(genereUrl)){
    genereSelezionato = genereUrl;
  }

  let etaUrl = parseInt(parametri.get("eta"));
  if(etaUrl >= 0 && etaUrl < fasceEta.length){
    etaSelezionata = etaUrl;
  }

  database = await loadTable("assets/DatabaseEtaGenere (1).csv", ",", "header");

  calcolaMisure();
  creaCerchi();
  tempoInizioMovimento = millis();
  inizioAnimazioneAiuto = millis();
  inizioAnimazioneCiambella = millis();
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
  text("A chi viene prestato aiuto, attraverso quali attività e a quali persone?", margine, 15 + scostamentoVerticale);

  // sottotitolo
  fill('#3A3A3A');
  textStyle(NORMAL);
  textSize(28);
  text("Esplora la fascia d'età e il genere selezionato.", margine, 65 + scostamentoVerticale);

  // etichette delle sezioni
  fill('#404040');
  textStyle(BOLD);
  textSize(20);
  textAlign(LEFT, TOP);
  text("01 | DESTINATARI DELL'AIUTO", margine, ySezioni);
  text("02 | AIUTI A PERSONE NON COABITANTI", xSecondaSezione, ySezioni);

  disegnaSelettoreGenere();
  disegnaSelettoreEta();
  disegnaContenitoreGrafici();
  disegnaPulsanti();
}

// rettangolo bianco dietro ai box rosa
function disegnaContenitore(x, y, larghezza, altezza, raggio){
  drawingContext.shadowOffsetX = 4;
  drawingContext.shadowOffsetY = 4;
  drawingContext.shadowBlur = 16;
  drawingContext.shadowColor = '#AEAEC0';

  fill("#FFFFFF");
  noStroke();
  rect(x, y, larghezza, altezza, raggio);

  drawingContext.shadowColor = 'transparent';
}
// Contenitore dei bottoni, con le stesse ombre dell'overview
function disegnaContenitoreControlli(x, y, larghezza, altezza){

  push();
  noStroke();
  fill("#F1F1F1");

  // ombra superiore
  drawingContext.shadowColor = "#FFFFFF";
  drawingContext.shadowBlur = 30;
  drawingContext.shadowOffsetX = -10;
  drawingContext.shadowOffsetY = -10;

  rect(x, y, larghezza, altezza, 30);

  // ombra inferiore
  drawingContext.shadowColor = "#AEAEC0";
  drawingContext.shadowBlur = 16.7;
  drawingContext.shadowOffsetX = 4;
  drawingContext.shadowOffsetY = 4;

  rect(x, y, larghezza, altezza, 30);

  // disattivo le ombre
  drawingContext.shadowColor = "transparent";
  drawingContext.shadowBlur = 0;
  drawingContext.shadowOffsetX = 0;
  drawingContext.shadowOffsetY = 0;

  pop();
}

// bottoni genere
function disegnaSelettoreGenere(){
  disegnaSelettore(margine, larghezzaGenere, generi, genereSelezionato, coloriEta, false);
}

// bottoni età
function disegnaSelettoreEta(){
  disegnaSelettore(xSecondaSezione, larghezzaEta, fasceEta, etaSelezionata, coloriEta, true);
}

// Disegna entrambi i selettori usando la stessa struttura.
function disegnaSelettore(xInizio, larghezza, opzioni, selezione, colori, selezioneNumerica){
  disegnaContenitore(xInizio, ySelettori, larghezza, altezzaSelettore, altezzaSelettore / 2);

  let larghezzaPillola = larghezza / opzioni.length;

  for(let i = 0; i < opzioni.length; i++){
    let x = xInizio + i * larghezzaPillola;
    let attivo = selezioneNumerica ? selezione == i : selezione == opzioni[i];

    // La fascia di base resta bianca; la selezione è un ovale scuro
    // leggermente più piccolo, così si vede il bordo bianco sottostante.
    fill('#FFFFFF');
    rect(x, ySelettori, larghezzaPillola, altezzaSelettore, altezzaSelettore / 2);

    if(attivo){
      fill('#1E1E1E');
      rect(x + 3, ySelettori + 3, larghezzaPillola - 6, altezzaSelettore - 6, (altezzaSelettore - 6) / 2);
      fill('#FFFFFF');
      textStyle(BOLD);
    }else{
      fill('#1E1E1E');
      textStyle(NORMAL);
    }

    textSize(12);
    textAlign(CENTER, CENTER);
    text(opzioni[i], x + larghezzaPillola / 2, ySelettori + altezzaSelettore / 2);
  }
}

function riavviaAnimazioni(){
  inizioAnimazioneAiuto = millis();
  tempoInizioMovimento = millis();
  inizioAnimazioneCiambella = millis();
}

function mousePressed(){
  if(mouseY >= ySelettori && mouseY <= ySelettori + altezzaSelettore){

    // click sul selettore del genere
    if(mouseX >= margine && mouseX <= margine + larghezzaGenere){
      let indice = floor((mouseX - margine) / (larghezzaGenere / generi.length));
      genereSelezionato = generi[indice];
      riavviaAnimazioni();
    }

    // click sul selettore dell'età
    if(mouseX >= xSecondaSezione && mouseX <= xSecondaSezione + larghezzaEta){
      etaSelezionata = floor((mouseX - xSecondaSezione) / (larghezzaEta / fasceEta.length));
      riavviaAnimazioni();
    }
  }

  // click sulle frecce
  let yFreccia = yContenitore + (altezzaBox + paddingContenitore * 2) / 2;

  if(scorrimentoObiettivo == 0){
    if(dist(mouseX, mouseY, width - margine - 40, yFreccia) < raggioFreccia){
      scorrimentoObiettivo = calcolaScorrimentoMassimo();
    }
  }else{
    if(dist(mouseX, mouseY, margine + 40, yFreccia) < raggioFreccia){
      scorrimentoObiettivo = 0;
    }
  }

  // click sui pulsanti in alto
  let yPulsanti = calcolaYPulsanti();
  let xPulsante = width - margine - larghezzaPulsante;

  if(mouseSuPulsante(xPulsante, yPulsanti)){
    window.location.href = "dettaglioConfronto.html?genere=" + genereSelezionato + "&eta=" + etaSelezionata;
  }
}

// box colore dell'età
function disegnaContenitoreGrafici(){
  scorrimento = scorrimento + (scorrimentoObiettivo - scorrimento) * 0.15;

  let area = calcolaAreaContenitore();
  let altezzaContenitore = altezzaBox + paddingContenitore * 2;

  disegnaContenitore(area.x, yContenitore, area.larghezza, altezzaContenitore, 24);

  // tutto quello che disegno tra save e restore viene tagliato al contenitore
  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.roundRect(area.x, yContenitore, area.larghezza, altezzaContenitore, 24);
  drawingContext.clip();

  fill(coloriEtaChiari[etaSelezionata]);
  noStroke();

  let x = margine + paddingContenitore - scorrimento;

  for(let i = 0; i < larghezzaBox.length; i++){
    rect(x, yContenitore + paddingContenitore, larghezzaBox[i], altezzaBox, 20);
    x += larghezzaBox[i] + gapBox;
  }

  drawingContext.restore();

  // disegno i grafici dentro i box
  disegnaGraficoPanoramica();
  disegnaGraficoTipologiaAiuto();
  disegnaGraficoRelazione();

  disegnaFrecce();
}

// calcola lo scorrimento massimo dei box colorati
function calcolaScorrimentoMassimo(){
  let larghezzaContenuto = paddingContenitore * 2 + gapBox * (larghezzaBox.length - 1);
  for(let i = 0; i < larghezzaBox.length; i++){
    larghezzaContenuto += larghezzaBox[i];
  }
  let larghezzaContenitore = width - margine * 2;
  return max(0, larghezzaContenuto - larghezzaContenitore);
}

// freccia tonda a destra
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
// freccia tonda a sinistra
function disegnaFrecce(){
  if(calcolaScorrimentoMassimo() == 0){
    return;
  }

  let y = yContenitore + (altezzaBox + paddingContenitore * 2) / 2;

  if(scorrimentoObiettivo == 0){
    disegnaFrecciaTonda(width - margine - 40, y, 1);
  }else{
    disegnaFrecciaTonda(margine + 40, y, -1);
  }
}

function calcolaMisure(){
  paddingContenitore = width * 0.01;
  gapBox = width * 0.01;
  let fondoContenitore = 815;
  altezzaBox = fondoContenitore - yContenitore - paddingContenitore * 2;
  altezzaBox = max(altezzaBox, 150);

  // larghezza del primo e del terzo box dalle proporzioni
  larghezzaBox[0] = width * proporzioniBox[0];
  larghezzaBox[2] = width * proporzioniBox[2];

  // il secondo box occupa tutto lo spazio che resta accanto al primo
  let spazioVisibile = width - margine * 2 - paddingContenitore * 2;
  larghezzaBox[1] = spazioVisibile - larghezzaBox[0] - gapBox;
}

function calcolaYPulsanti(){
  return ySelettori;
}

function disegnaPulsante(testo, x, y, verso){
  let hover = mouseSuPulsante(x, y);

  disegnaContenitore(x, y, larghezzaPulsante, altezzaSelettore, altezzaSelettore / 2);

  if(hover){
    fill('#FFFFFF');
    noStroke();
    rect(x, y, larghezzaPulsante, altezzaSelettore, altezzaSelettore / 2);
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

function disegnaPulsanti(){
  let y = calcolaYPulsanti();
  let xConfronta = width - margine - larghezzaPulsante;

  disegnaPulsante("CONFRONTA", xConfronta, y, 1);

  if(mouseSuPulsante(xConfronta, y)){
    cursor(HAND);
  }else{
    cursor(ARROW);
  }
}

function mouseSuPulsante(x, y){
  return mouseX >= x && mouseX <= x + larghezzaPulsante &&
         mouseY >= y && mouseY <= y + altezzaSelettore;
}

// Stile condiviso per i titoli dei grafici nei box.
function disegnaTitoloGrafico(titolo, x, y){
  fill("#1E1E1E");
  textFont("Instrument Sans");
  textStyle(BOLD);
  textSize(20);
  textAlign(LEFT, TOP);
  text(titolo, x + 22, y + 22);
}

function disegnaGraficoPanoramica(){
  leggiDatiPanoramica();

  if(valoriPanoramica.length < 3){
    return;
  }

  let xBox = margine + paddingContenitore - scorrimento;
  let yBox = yContenitore + paddingContenitore;
  let larghezza = larghezzaBox[0];

  drawingContext.save();
  tagliaAlContenitore();
  drawingContext.beginPath();
  drawingContext.roundRect(xBox, yBox, larghezza, altezzaBox, 20);
  drawingContext.clip();

  noStroke();
  textFont("Instrument Sans");

  // titolo del grafico
  disegnaTitoloGrafico("01 |  Destinatari dell'aiuto", xBox, yBox);

  //colori spicchi
  let coloreNonCoabitanti = coloriEta[etaSelezionata];
  let coloreCoabitanti = schiarisciColore(coloreNonCoabitanti, 0.3);
  let coloreEntrambi = schiarisciColore(coloreNonCoabitanti, 0.5);
  let coloriSpicchi = [coloreNonCoabitanti, coloreCoabitanti, coloreEntrambi];


  // area verticale disponibile sotto il titolo
  let yInizioContenuto = yBox + 52;
  let altezzaContenuto = (yBox + altezzaBox - 16) - yInizioContenuto;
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
   text(round(valoriPanoramica[i]) + "%", xFineLegenda, yRiga + 14);
  }

  // calcolo del totale per gli angoli della ciambella
  let totale = 0;

  for(let i = 0; i < valoriPanoramica.length; i++){
    totale = totale + valoriPanoramica[i];
  }

  if(totale == 0){
    totale = 100;
  }

  // dimensione e centro della ciambella a destra
  let diametro = min(larghezzaAreaCiambella - 4, altezzaContenuto - 8, 300);
  diametro = max(diametro, 36);

  let xAreaCiambella = xFineLegenda + gapLaterale;
  let centroX = xAreaCiambella + larghezzaAreaCiambella / 2 + 20;
  let altezzaRigaAiuto = (altezzaBox - 75) / 6;
  let yFondoUltimaRiga = yBox + 47 + 5 * altezzaRigaAiuto + 29;
  let centroY = centroVerticale + 12;

  // animazione della ciambella
  let angoloInizio = -HALF_PI;

  let avanzamento = (millis() - inizioAnimazioneCiambella) / durataAnimazioneCiambella;

if(avanzamento < 0){
  avanzamento = 0;
}
if(avanzamento > 1){
  avanzamento = 1;
}

  let movimento = avanzamento;

  // disegno progressivamente gli spicchi
  for(let i = 0; i < valoriPanoramica.length; i++){

    let ampiezza = (valoriPanoramica[i] / totale) * TWO_PI;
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

function disegnaGraficoTipologiaAiuto(){

  // leggo i dati del genere e dell'età selezionati
  leggiDatiAiuto();

  // posizione del secondo box rosa
  let xBox = margine + paddingContenitore + larghezzaBox[0] + gapBox - scorrimento;
  let yBox = yContenitore + paddingContenitore;

  let larghezza = larghezzaBox[1];

  // taglio il disegno all'interno del secondo box
  drawingContext.save();
  tagliaAlContenitore();
  drawingContext.beginPath();
  drawingContext.roundRect(xBox, yBox, larghezza, altezzaBox, 20);
  drawingContext.clip();

  noStroke();
  textFont("Instrument Sans");

  // titolo del grafico
  disegnaTitoloGrafico("02 |  Tipologia di aiuto", xBox, yBox);

  // dimensioni delle due colonne
  let larghezzaColonna = (larghezza - 48) / 2;

  // distanza verticale tra le tipologie
  let altezzaRiga = (altezzaBox - 75) / 6;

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


   // calcolo l'avanzamento dell'animazione
  let ritardo = i * 45;

  let avanzamento = (millis() - inizioAnimazioneAiuto - ritardo) / durataAnimazioneAiuto;

if(avanzamento < 0){
  avanzamento = 0;
}
if(avanzamento > 1){
  avanzamento = 1;
}

  // movimento progressivo e morbido 1- avanzamento alla 3^ pow eleva
  let movimento = 1 - pow(1 - avanzamento, 3);

  // lunghezza finale della barra in base alla percentuale
  let lunghezzaFinale = map(
  valoriAiuto[i],
  0,
  100,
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

text(round(valoriAiuto[i]) + "%",
  x + larghezzaBarra + 12,
  yBarra + altezzaBarra / 2
);
  }

  drawingContext.restore();
}

// Converte le selezioni nei valori usati dal CSV e trova la riga corrispondente.
function trovaRigaDatabase(){
  let generiCSV = {
    "DONNA": "femmine",
    "UOMO": "maschi",
    "TOTALE": "entrambi"
  };

  let genereCSV = generiCSV[genereSelezionato];
  let fasciaCSV = fasceEta[etaSelezionata];

  if(fasciaCSV == "75+"){
    fasciaCSV = "75 e più";
  }

  for(let i = 0; i < database.getRowCount(); i++){
    if(database.get(i, "genere") == genereCSV &&
       database.get(i, "fascia_eta") == fasciaCSV){
      return i;
    }
  }

  return -1;
}

// Legge dal database i valori indicati nell'elenco di colonne ricevuto.
function leggiValori(colonne){
  let riga = trovaRigaDatabase();
  let valori = [];

  if(riga == -1){
    return valori;
  }

  for(let i = 0; i < colonne.length; i++){
    valori.push(database.getNum(riga, colonne[i][1]));
  }

  return valori;
}

function leggiDatiPanoramica(){
  valoriPanoramica = leggiValori(panoramicaCoabitazione);
}

function leggiDatiAiuto(){
  valoriAiuto = leggiValori(tipologieAiuto);
}

// disegna i cerchi del grafico sulle relazioni
function creaCerchi(){
  cerchi = [];

  for(let i = 0; i < destinatari.length; i++){
    cerchi.push({
      x: random(0.22, 0.62) * larghezzaBox[2],
      y: random(0.3, 0.7) * altezzaBox,
      raggio: 0,
      raggioObiettivo: 0,
      valore: 0
    });
  }
}

function disegnaGraficoRelazione(){
  let riga = trovaRigaDatabase();

  if(riga == -1){
    return;
  }

  // posizione del terzo box rosa
  let xBox = margine + paddingContenitore + larghezzaBox[0] + gapBox + larghezzaBox[1] + gapBox - scorrimento;
  let yBox = yContenitore + paddingContenitore;
  let larghezza = larghezzaBox[2];

  // scala dei raggi: dipende dalle dimensioni del box
  let fattoreRaggio = min(larghezza, altezzaBox) * 0.038;

  // aggiorno i raggi in base ai dati
  for(let i = 0; i < destinatari.length; i++){
    let valore = database.getNum(riga, destinatari[i][1]);
    cerchi[i].valore = valore;

    cerchi[i].raggioObiettivo = sqrt(valore) * fattoreRaggio;
    cerchi[i].raggio = cerchi[i].raggio + (cerchi[i].raggioObiettivo - cerchi[i].raggio) * 0.1;
  }

  let raggiInCambiamento = false;

  for(let i = 0; i < cerchi.length; i++){
    if(abs(cerchi[i].raggio - cerchi[i].raggioObiettivo) > 0.5){
      raggiInCambiamento = true;
    }
  }

  if(raggiInCambiamento || millis() - tempoInizioMovimento < durataMovimento){
    aggiornaForze(larghezza);
  }

  // taglio il disegno all'interno del terzo box
  drawingContext.save();
  tagliaAlContenitore();
  drawingContext.beginPath();
  drawingContext.roundRect(xBox, yBox, larghezza, altezzaBox, 20);
  drawingContext.clip();

  noStroke();
  fill(coloriEta[etaSelezionata]);

  for(let i = 0; i < cerchi.length; i++){
    ellipse(xBox + cerchi[i].x, yBox + cerchi[i].y, cerchi[i].raggio * 2);
  }

  disegnaEtichetteCerchi(xBox, yBox, larghezza);

  // titolo del grafico
  disegnaTitoloGrafico("02 |  Relazione con i destinatari", xBox, yBox);

  drawingContext.restore();
}

function aggiornaForze(larghezza){
  let centroX = larghezza * 0.50;
  let centroY = spazioTitolo + (altezzaBox - spazioTitolo) / 2;

  // attrazione verso il centro del box
  for(let i = 0; i < cerchi.length; i++){
    cerchi[i].x += (centroX - cerchi[i].x) * forzaCentroX;
    cerchi[i].y += (centroY - cerchi[i].y) * forzaCentroY;
  }

  // bordi e collisioni, ripetuti più volte
  for(let ripetizione = 0; ripetizione < 10; ripetizione++){

    // bordi del box
    for(let i = 0; i < cerchi.length; i++){
      cerchi[i].x = max(cerchi[i].raggio + 10, cerchi[i].x);
      cerchi[i].x = min(cerchi[i].x, larghezza - cerchi[i].raggio - 10);

      cerchi[i].y = max(spazioTitolo + cerchi[i].raggio, cerchi[i].y);
      cerchi[i].y = min(cerchi[i].y, altezzaBox - cerchi[i].raggio - 10);
    }

    // collisioni tra i cerchi
    for(let i = 0; i < cerchi.length; i++){
      for(let j = i + 1; j < cerchi.length; j++){

        let dx = cerchi[j].x - cerchi[i].x;
        let dy = cerchi[j].y - cerchi[i].y;
        let distanza = dist(cerchi[i].x, cerchi[i].y, cerchi[j].x, cerchi[j].y);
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

function disegnaEtichetteCerchi(xBox, yBox, larghezza){
  let cerchioSotto = -1;

  for(let i = 0; i < cerchi.length; i++){
    let cx = xBox + cerchi[i].x;
    let cy = yBox + cerchi[i].y;

    if(cerchi[i].raggio >= raggioMinimoTesto){
      // cerchio grande: scrivo nome e percentuale dentro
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
      // cerchio piccolo con il mouse sopra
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

// taglia tutto ciò che viene disegnato fuori dal contenitore grande
function tagliaAlContenitore(){
  let area = calcolaAreaContenitore();
  let altezzaContenitore = altezzaBox + paddingContenitore * 2;

  drawingContext.beginPath();
  drawingContext.roundRect(area.x, yContenitore, area.larghezza, altezzaContenitore, 24);
  drawingContext.clip();
}

// posizione e larghezza del contenitore bianco: sborda dal lato dove c'è altro contenuto
function calcolaAreaContenitore(){
  let larghezzaNormale = width - margine * 2;
  let scorrimentoMassimo = calcolaScorrimentoMassimo();

  // niente da scorrere: il contenitore resta com'è
  if(scorrimentoMassimo == 0){
    return { x: margine, larghezza: larghezzaNormale };
  }

  // quanto siamo avanti nello scorrimento: 0 all'inizio, 1 alla fine
  let progresso = constrain(scorrimento / scorrimentoMassimo, 0, 1);

  // di quanto il contenitore esce dalla finestra (oltre il margine)
  let estensione = margine + 60;

  let sinistra = margine - estensione * progresso;
  let destra = width - margine + estensione * (1 - progresso);

  return { x: sinistra, larghezza: destra - sinistra };
}