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

let coloriEta = [
  "#52B5D5",
  "#8383F7",
  "#EA336C",
  "#F2A8DF",
  "#EC612A",
  "#F6C543",
  "#54B8A0"
];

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
let gapInterno;
let altezzaBox;

let larghezzaCard = [];
let larghezzaBox = [];

let proporzioniBox = [0.453, 0.554, 0.453];

let scorrimento = 0;
let scorrimentoObiettivo = 0;
let raggioFreccia = 20;

let larghezzaPulsante = 180;
let distanzaPulsanti = 30;
let spazioBarre = 8;

let database;

// Animazioni ciambelle
let inizioAnimazioneCiambella1 = 0;
let inizioAnimazioneCiambella2 = 0;
let durataAnimazioneCiambella = 900;

let panoramicaCoabitazione = [
  ["Non coabitanti", "tavola_13_solo_non_coabitanti"],
  ["Coabitanti", "tavola_13_solo_coabitanti"],
  ["Entrambi", "tavola_13_entrambi"]
];

let valoriPanoramica1 = [];
let valoriPanoramica2 = [];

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

let valoriAiuto1 = [];
let valoriAiuto2 = [];

let inizioAnimazioneAiuto1 = 0;
let inizioAnimazioneAiuto2 = 0;
let durataAnimazioneAiuto = 900;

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

let cerchi1 = [];
let cerchi2 = [];

let forzaCentroX = 0.004;
let forzaCentroY = 0.012;
let spazioTitolo = 60;
let spazioCerchi = 6;
let tempoInizioMovimento1 = 0;
let tempoInizioMovimento2 = 0;
let durataMovimento = 1000;
let raggioMinimoTesto = 36;


// --------------------------------------------------
// SETUP
// --------------------------------------------------

async function setup() {

  cambiaLogo();

  let canvas = createCanvas(windowWidth, windowHeight - altezzaHeader);
  canvas.style('display', 'block');

  let params = new URLSearchParams(window.location.search);

  let genereURL = params.get("genere");

  if (generi.includes(genereURL)) {
    genereSelezionato1 = genereURL;
    genereSelezionato2 = genereURL;
  }

  let etaURL = parseInt(params.get("eta"));

  if (etaURL >= 0 && etaURL < fasceEta.length) {
    etaSelezionata1 = etaURL;
    etaSelezionata2 = etaURL;
  }

  database = await loadTable(
    "assets/DatabaseEtaGenere (1).csv",
    ",",
    "header"
  );

  calcolaMisure();

  creaCerchi(cerchi1, larghezzaBox[4]);
  creaCerchi(cerchi2, larghezzaBox[5]);

  tempoInizioMovimento1 = millis();
  tempoInizioMovimento2 = millis();

  inizioAnimazioneAiuto1 = millis();
  inizioAnimazioneAiuto2 = millis();

  inizioAnimazioneCiambella1 = millis();
  inizioAnimazioneCiambella2 = millis();
}


// --------------------------------------------------
// DRAW
// --------------------------------------------------

function draw() {

  background('#F1F1F1');
  noStroke();

  fill('#202020');
  textFont('Instrument Sans');
  textStyle(BOLD);
  textSize(40);
  textLeading(40);
  textAlign(LEFT, TOP);

  text(
    "A chi viene prestato aiuto, attraverso quali attività e a quali persone?",
    margine + 15,
    15 + scostamentoVerticale
  );

  fill('#3A3A3A');
  textStyle(NORMAL);
  textSize(28);

  text(
    "Esplora la fascia d'età e il genere selezionato.",
    margine + 15,
    65 + scostamentoVerticale
  );

  fill('#404040');
  textStyle(BOLD);
  textSize(20);
  textAlign(LEFT, TOP);

  text("01 | DESTINATARI DELL'AIUTO", margine + 15, ySezioni);
  text("02 | AIUTI A PERSONE NON COABITANTI", xSecondaSezione, ySezioni);

  let xPrimoRettangolo = margine + paddingContenitore;

  let spazioDisponibile =
    width - margine * 2 - paddingContenitore * 2 - spazioBarre * 3;

  let unita = spazioDisponibile / 20;

  let larghezzaGenere = unita * 3;
  let larghezzaEta = unita * 7;

  let xPrimaBarra = xPrimoRettangolo;
  let xSecondaBarra = xPrimaBarra + larghezzaGenere + spazioBarre;
  let xTerzaBarra = xSecondaBarra + larghezzaEta + spazioBarre;
  let xQuartaBarra = xTerzaBarra + larghezzaGenere + spazioBarre;

  disegnaSelettoreGenere(
    xPrimaBarra,
    ySelettori,
    larghezzaGenere,
    genereSelezionato1
  );

  disegnaSelettoreEta(
    xSecondaBarra,
    ySelettori,
    larghezzaEta,
    etaSelezionata1
  );

  disegnaSelettoreGenere(
    xTerzaBarra,
    ySelettori,
    larghezzaGenere,
    genereSelezionato2
  );

  disegnaSelettoreEta(
    xQuartaBarra,
    ySelettori,
    larghezzaEta,
    etaSelezionata2
  );

  disegnaContenitoreGrafici();
  disegnaPulsanti();
}


// --------------------------------------------------
// CONTENITORI
// --------------------------------------------------

function disegnaContenitore(x, y, larghezza, altezza, raggio) {

  drawingContext.shadowOffsetX = 4;
  drawingContext.shadowOffsetY = 4;
  drawingContext.shadowBlur = 16;
  drawingContext.shadowColor = '#AEAEC0';

  fill('#FFFFFF');
  noStroke();

  rect(x, y, larghezza, altezza, raggio);

  drawingContext.shadowColor = 'transparent';
}


// --------------------------------------------------
// SELETTORI
// --------------------------------------------------

function disegnaSelettoreGenere(x, y, larghezza, genereSelezionato) {

  disegnaContenitore(
    x,
    y,
    larghezza,
    altezzaSelettore,
    altezzaSelettore / 2
  );

  let larghezzaPillola = larghezza / generi.length;

  for (let i = 0; i < generi.length; i++) {

    let posX = x + i * larghezzaPillola;

    fill('#FFFFFF');
    rect(posX, y, larghezzaPillola, altezzaSelettore, altezzaSelettore / 2);

    if (genereSelezionato == generi[i]) {

      fill('#1E1E1E');

      rect(
        posX + 3,
        y + 3,
        larghezzaPillola - 6,
        altezzaSelettore - 6,
        (altezzaSelettore - 6) / 2
      );

      fill('#FFFFFF');
      textStyle(BOLD);

    } else {

      fill('#1E1E1E');
      textStyle(NORMAL);
    }

    textSize(12);
    textAlign(CENTER, CENTER);
    text(generi[i], posX + larghezzaPillola / 2, y + altezzaSelettore / 2);
  }
}


function disegnaSelettoreEta(x, y, larghezza, etaSelezionata) {

  disegnaContenitore(
    x,
    y,
    larghezza,
    altezzaSelettore,
    altezzaSelettore / 2
  );

  let larghezzaPillola = larghezza / fasceEta.length;

  for (let i = 0; i < fasceEta.length; i++) {

    let posX = x + i * larghezzaPillola;

    fill('#FFFFFF');
    rect(posX, y, larghezzaPillola, altezzaSelettore, altezzaSelettore / 2);

    if (etaSelezionata == i) {

      fill(coloriEta[i]);

      rect(
        posX + 3,
        y + 3,
        larghezzaPillola - 6,
        altezzaSelettore - 6,
        (altezzaSelettore - 6) / 2
      );

      fill('#FFFFFF');
      textStyle(BOLD);

    } else {

      fill('#1E1E1E');
      textStyle(NORMAL);
    }

    textSize(12);
    textAlign(CENTER, CENTER);

    text(
      fasceEta[i],
      posX + larghezzaPillola / 2,
      y + altezzaSelettore / 2
    );
  }
}


// --------------------------------------------------
// CLICK
// --------------------------------------------------

function mousePressed() {

  let xPrimoRettangolo = margine + paddingContenitore;

  let spazioDisponibile =
    width - margine * 2 - paddingContenitore * 2 - spazioBarre * 3;

  let unita = spazioDisponibile / 20;

  let larghezzaGenere = unita * 3;
  let larghezzaEta = unita * 7;

  let xPrimaBarra = xPrimoRettangolo;
  let xSecondaBarra = xPrimaBarra + larghezzaGenere + spazioBarre;
  let xTerzaBarra = xSecondaBarra + larghezzaEta + spazioBarre;
  let xQuartaBarra = xTerzaBarra + larghezzaGenere + spazioBarre;

  if (mouseY >= ySelettori && mouseY <= ySelettori + altezzaSelettore) {

    if (mouseX >= xPrimaBarra && mouseX < xPrimaBarra + larghezzaGenere) {

      let indice = floor(
        (mouseX - xPrimaBarra) / (larghezzaGenere / generi.length)
      );

      genereSelezionato1 = generi[indice];

      inizioAnimazioneAiuto1 = millis();
      tempoInizioMovimento1 = millis();
      inizioAnimazioneCiambella1 = millis();
    }

    if (mouseX >= xSecondaBarra && mouseX < xSecondaBarra + larghezzaEta) {

      let indice = floor(
        (mouseX - xSecondaBarra) / (larghezzaEta / fasceEta.length)
      );

      etaSelezionata1 = indice;

      inizioAnimazioneAiuto1 = millis();
      tempoInizioMovimento1 = millis();
      inizioAnimazioneCiambella1 = millis();
    }

    if (mouseX >= xTerzaBarra && mouseX < xTerzaBarra + larghezzaGenere) {

      let indice = floor(
        (mouseX - xTerzaBarra) / (larghezzaGenere / generi.length)
      );

      genereSelezionato2 = generi[indice];

      inizioAnimazioneAiuto2 = millis();
      tempoInizioMovimento2 = millis();
      inizioAnimazioneCiambella2 = millis();
    }

    if (mouseX >= xQuartaBarra && mouseX < xQuartaBarra + larghezzaEta) {

      let indice = floor(
        (mouseX - xQuartaBarra) / (larghezzaEta / fasceEta.length)
      );

      etaSelezionata2 = indice;

      inizioAnimazioneAiuto2 = millis();
      tempoInizioMovimento2 = millis();
      inizioAnimazioneCiambella2 = millis();
    }
  }

  // Frecce di scorrimento

  let yFreccia =
    yContenitore + (altezzaBox + paddingContenitore * 2) / 2;

  let scorrimentoMassimo = calcolaScorrimentoMassimo();

  // Freccia destra

  if (
    mouseX >= width - margine - 60 &&
    mouseX <= width - margine - 20 &&
    mouseY >= yFreccia - raggioFreccia &&
    mouseY <= yFreccia + raggioFreccia
  ) {

    if (scorrimentoObiettivo < scorrimentoMassimo) {

      scorrimentoObiettivo = scorrimentoMassimo;

      inizioAnimazioneAiuto1 = millis();
      inizioAnimazioneAiuto2 = millis();
    }
  }

  // Freccia sinistra

  if (
    mouseX >= margine + 20 &&
    mouseX <= margine + 60 &&
    mouseY >= yFreccia - raggioFreccia &&
    mouseY <= yFreccia + raggioFreccia
  ) {

    if (scorrimentoObiettivo > 0) {

      scorrimentoObiettivo = 0;

      inizioAnimazioneAiuto1 = millis();
      inizioAnimazioneAiuto2 = millis();
    }
  }

  // Pulsante torna al dettaglio

  let yPulsanti = calcolaYPulsanti();
  let xPulsante = width - margine - larghezzaPulsante;

  if (mouseSuPulsante(xPulsante, yPulsanti)) {
    window.location.href = "dettaglio.html";
  }
}


// CONTENITORE GRAFICI


function disegnaContenitoreGrafici() {

  scorrimento = lerp(scorrimento, scorrimentoObiettivo, 0.15);

  let area = calcolaAreaContenitore();

  // Contenitore bianco esterno

  disegnaContenitore(
    area.x,
    yContenitore,
    area.larghezza,
    altezzaBox + paddingContenitore * 2,
    24
  );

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

  // Le tre card esterne, ciascuna con un unico sfondo.

  for (let i = 0; i < 3; i++) {
  let x = calcolaXCardEsterna(i);
  let y = yContenitore + paddingContenitore;

  let colore1 = lerpColor(
    color(coloriEta[etaSelezionata1]),
    color("#FFFFFF"),
    0.82
  );

  let colore2 = lerpColor(
    color(coloriEta[etaSelezionata2]),
    color("#FFFFFF"),
    0.82
  );

  let gradiente = drawingContext.createLinearGradient(
    x,
    y,
    x + larghezzaCard[i],
    y
  );

  gradiente.addColorStop(0, colore1.toString());
  gradiente.addColorStop(1, colore2.toString());

  drawingContext.fillStyle = gradiente;
  drawingContext.beginPath();
  drawingContext.roundRect(
  x,
  y,
  larghezzaCard[i],
  altezzaBox,
  24
);
  drawingContext.fill();
}

  // Un solo titolo per ogni card.

let titoliCard = [
  "01 | Panoramica destinatari dell’aiuto",
  "02 | Tipologie di aiuto a persone non coabitanti",
  "03 | Relazione con i destinatari non coabitanti"
];

  for (let i = 0; i < 3; i++) {

    let x = calcolaXCardEsterna(i);

    fill("#1E1E1E");
    noStroke();

    textFont("Instrument Sans");
    textStyle(BOLD);
    textSize(20);
    textAlign(LEFT, TOP);

    text(
      titoliCard[i],
      x + 30,
      yContenitore + paddingContenitore + 22
    );
  }

  drawingContext.restore();

  // CARD 1: destinatari dell'aiuto.

  disegnaGraficoPanoramicaConfronto(
    0,
    genereSelezionato1,
    etaSelezionata1,
    valoriPanoramica1
  );

  disegnaGraficoPanoramicaConfronto(
    1,
    genereSelezionato2,
    etaSelezionata2,
    valoriPanoramica2
  );

  // CARD 2: tipologia di aiuto.

  disegnaGraficoTipologiaAiutoConfronto();

  // CARD 3: relazione con i destinatari.

  disegnaGraficoRelazioneConfronto(
    4,
    genereSelezionato1,
    etaSelezionata1,
    cerchi1,
    tempoInizioMovimento1
  );

  disegnaGraficoRelazioneConfronto(
    5,
    genereSelezionato2,
    etaSelezionata2,
    cerchi2,
    tempoInizioMovimento2
  );

  disegnaFrecce();
}



// POSIZIONI E MISURE DELLE CARD

function calcolaMisure() {



  paddingContenitore = width * 0.01;
  gapBox = width * 0.01;
  gapInterno = width * 0.008;

  let fondoContenitore = 815;

  altezzaBox =
    fondoContenitore - yContenitore - paddingContenitore * 2;

  altezzaBox = max(altezzaBox, 150);

  // Larghezza delle tre card esterne.

  for (let i = 0; i < 3; i++) {
    larghezzaCard[i] = width * proporzioniBox[i];
  }

  // Ogni card contiene due grafici affiancati.

  for (let i = 0; i < 3; i++) {

    let larghezzaInterna =
      (larghezzaCard[i] - paddingContenitore * 2 - gapInterno) / 2;

    larghezzaBox[i * 2] = larghezzaInterna;
    larghezzaBox[i * 2 + 1] = larghezzaInterna;
  }
}


// Posizione della card esterna.

function calcolaXCardEsterna(indiceCard) {

  let x = margine + paddingContenitore - scorrimento;

  for (let i = 0; i < indiceCard; i++) {
    x += larghezzaCard[i] + gapBox;
  }

  return x;
}


// Posizione dei sei grafici interni.

function calcolaXCardConfronto(indiceBox) {

  let indiceCard = floor(indiceBox / 2);
  let posizioneInterna = indiceBox % 2;

  let x = calcolaXCardEsterna(indiceCard);

  x += paddingContenitore;

  if (posizioneInterna == 1) {
    x += larghezzaBox[indiceBox - 1] + gapInterno;
  }

  return x;
}


// Scorrimento massimo.

function calcolaScorrimentoMassimo() {

  let larghezzaContenuto = paddingContenitore * 2;

  for (let i = 0; i < 3; i++) {

    larghezzaContenuto += larghezzaCard[i];

    if (i < 2) {
      larghezzaContenuto += gapBox;
    }
  }

  let larghezzaContenitore = width - margine * 2;

  return max(0, larghezzaContenuto - larghezzaContenitore);
}


// Estensione progressiva del contenitore bianco.

function calcolaAreaContenitore() {

  let larghezzaNormale = width - margine * 2;
  let scorrimentoMassimo = calcolaScorrimentoMassimo();

  if (scorrimentoMassimo == 0) {
    return {
      x: margine,
      larghezza: larghezzaNormale
    };
  }

  let progresso = constrain(
    scorrimento / scorrimentoMassimo,
    0,
    1
  );

  let estensione = margine + 60;

  let sinistra = margine - estensione * progresso;

  let destra =
    width - margine + estensione * (1 - progresso);

  return {
    x: sinistra,
    larghezza: destra - sinistra
  };
}



// FRECCE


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


// PULSANTI


function calcolaYPulsanti() {
  return ySelettori - altezzaSelettore - 25;
}


function disegnaPulsante(testo, x, y, verso) {

  let hover = mouseSuPulsante(x, y);

  disegnaContenitore(
    x,
    y,
    larghezzaPulsante,
    altezzaSelettore,
    altezzaSelettore / 2
  );

  fill('#FFFFFF');
  noStroke();

  rect(
    x,
    y,
    larghezzaPulsante,
    altezzaSelettore,
    altezzaSelettore / 2
  );

  if (hover) {

    fill('#1E1E1E');

    rect(
      x + 3,
      y + 3,
      larghezzaPulsante - 6,
      altezzaSelettore - 6,
      (altezzaSelettore - 6) / 2
    );
  }

  let coloreTesto = hover ? '#FFFFFF' : '#1E1E1E';

  fill(coloreTesto);
  noStroke();

  textStyle(BOLD);
  textSize(12);
  textAlign(CENTER, CENTER);

  let xFreccetta;

  if (verso == -1) {

    xFreccetta = x + 20;

    text(
      testo,
      x + larghezzaPulsante / 2 + 10,
      y + altezzaSelettore / 2
    );

  } else {

    xFreccetta = x + larghezzaPulsante - 20;

    text(
      testo,
      x + larghezzaPulsante / 2 - 10,
      y + altezzaSelettore / 2
    );
  }

  let yFreccetta = y + altezzaSelettore / 2;

  stroke(coloreTesto);
  strokeWeight(1.5);
  noFill();

  line(
    xFreccetta - 3 * verso,
    yFreccetta - 5,
    xFreccetta + 3 * verso,
    yFreccetta
  );

  line(
    xFreccetta + 3 * verso,
    yFreccetta,
    xFreccetta - 3 * verso,
    yFreccetta + 5
  );

  noStroke();
}


function disegnaPulsanti() {

  let y = calcolaYPulsanti();
  let xIndietro = width - margine - larghezzaPulsante;

  disegnaPulsante(
    "TORNA AL DETTAGLIO",
    xIndietro,
    y,
    -1
  );

  if (mouseSuPulsante(xIndietro, y)) {
    cursor(HAND);
  } else {
    cursor(ARROW);
  }
}


function mouseSuPulsante(x, y) {

  return mouseX >= x &&
    mouseX <= x + larghezzaPulsante &&
    mouseY >= y &&
    mouseY <= y + altezzaSelettore;
}



// GRAFICO 1: PANORAMICA


function disegnaGraficoPanoramicaConfronto(
  indiceBox,
  genereSelezionato,
  etaSelezionata,
  valori
) {

  leggiDatiConfronto(
    genereSelezionato,
    etaSelezionata,
    panoramicaCoabitazione,
    valori
  );

  if (valori.length < 3) {
    return;
  }

  let xBox = calcolaXCardConfronto(indiceBox);
  let yBox = yContenitore + paddingContenitore;

  let larghezza = larghezzaBox[indiceBox];
  let altezza = altezzaBox;

  drawingContext.save();

  drawingContext.beginPath();

  drawingContext.roundRect(
    xBox,
    yBox,
    larghezza,
    altezza,
    20
  );

  drawingContext.clip();

  noStroke();
  textFont("Instrument Sans");

  let coloreNonCoabitanti = coloriEta[etaSelezionata];
  let coloreCoabitanti = schiarisciColore(coloreNonCoabitanti, 0.3);
  let coloreEntrambi = schiarisciColore(coloreNonCoabitanti, 0.5);

  let coloriSpicchi = [
    coloreNonCoabitanti,
    coloreCoabitanti,
    coloreEntrambi
  ];

  let yInizioContenuto = yBox + 65;
  let altezzaContenuto = altezza - 85;
  let centroVerticale = yInizioContenuto + altezzaContenuto / 2;

  let margineInterno = 18;
  let gapLaterale = 8;

  let larghezzaLegenda = min(150, larghezza * 0.48);

  let larghezzaAreaCiambella = max(
    40,
    larghezza - margineInterno * 2 - larghezzaLegenda - gapLaterale
  );

  let xLegenda = xBox + margineInterno;
  let xFineLegenda = xLegenda + larghezzaLegenda;

  let spazioRiga = 50;
  let altezzaBloccoTesti = panoramicaCoabitazione.length * spazioRiga;

  let yInizioTesti =
    centroVerticale - altezzaBloccoTesti / 2;

  for (let i = 0; i < panoramicaCoabitazione.length; i++) {

    let yRiga = yInizioTesti + i * spazioRiga;

    fill(coloriSpicchi[i]);
    ellipse(xLegenda + 8, yRiga + 14, 18, 18);

    fill("#303030");
    textStyle(NORMAL);
    textSize(15);
    textAlign(LEFT, CENTER);

    text(
      panoramicaCoabitazione[i][0],
      xLegenda + 22,
      yRiga + 14
    );

    fill("#1E1E1E");
    textStyle(BOLD);
    textSize(15);
    textAlign(RIGHT, CENTER);

    text(
      round(valori[i]) + "%",
      xFineLegenda,
      yRiga + 14
    );
  }

  let totale = 0;

  for (let i = 0; i < valori.length; i++) {
    totale += valori[i];
  }

  if (totale == 0) {
    totale = 100;
  }

  let diametro = min(
    larghezzaAreaCiambella - 4,
    altezzaContenuto - 8,
    220
  );

  diametro = max(diametro, 36);

  let xAreaCiambella = xFineLegenda + gapLaterale;

  let centroX =
    xAreaCiambella + larghezzaAreaCiambella / 2;

  let centroY = centroVerticale + 12;

  let inizioAnimazione;

  if (indiceBox == 0) {
    inizioAnimazione = inizioAnimazioneCiambella1;
  } else {
    inizioAnimazione = inizioAnimazioneCiambella2;
  }

  let avanzamento = constrain(
    (millis() - inizioAnimazione) / durataAnimazioneCiambella,
    0,
    1
  );

  let angoloInizio = -HALF_PI;

  for (let i = 0; i < valori.length; i++) {

    let ampiezza = (valori[i] / totale) * TWO_PI;
    let ampiezzaAnimata = ampiezza * avanzamento;

    fill(coloriSpicchi[i]);

    arc(
      centroX,
      centroY,
      diametro,
      diametro,
      angoloInizio,
      angoloInizio + ampiezzaAnimata,
      PIE
    );

    angoloInizio += ampiezza;
  }

  // Il foro della ciambella riprende lo sfondo bianco unico della card.

  fill("#FFFFFF");

  ellipse(
    centroX,
    centroY,
    diametro * 0.55,
    diametro * 0.55
  );

  drawingContext.restore();
}



// GRAFICO 2: TIPOLOGIA DI AIUTO


function disegnaGraficoTipologiaAiutoConfronto() {

  // Legge i dati dei due confronti.

  leggiDatiConfronto(
    genereSelezionato1,
    etaSelezionata1,
    tipologieAiuto,
    valoriAiuto1
  );

  leggiDatiConfronto(
    genereSelezionato2,
    etaSelezionata2,
    tipologieAiuto,
    valoriAiuto2
  );

  if (valoriAiuto1.length < 12 || valoriAiuto2.length < 12) {
    return;
  }

  // Posizione dell'intera seconda card.

  let xBox = calcolaXCardEsterna(1);
  let yBox = yContenitore + paddingContenitore;

  let larghezza = larghezzaCard[1];
  let altezza = altezzaBox;

  drawingContext.save();

  drawingContext.beginPath();

  drawingContext.roundRect(
    xBox,
    yBox,
    larghezza,
    altezza,
    20
  );

  drawingContext.clip();

  noStroke();
  textFont("Instrument Sans");

  // Dimensioni e posizione delle barre.

  let xEtichette = xBox + 30;

  let centro = xBox + larghezza * 0.64;

  let larghezzaBarra = larghezza * 0.54;
  let altezzaBarra = 18;

  let inizioBarra = centro - larghezzaBarra / 2;

  let altezzaRiga = (altezza - 100) / 12;


  // Disegna le dodici categorie.

  for (let i = 0; i < 12; i++) {

    let y = yBox + 65 + i * altezzaRiga;

    let yBarra = y + 9;

    // Nome della categoria.

    fill("#252525");

    textStyle(NORMAL);
    textSize(15);
    textAlign(LEFT, CENTER);

    text(
      tipologieAiuto[i][0],
      xEtichette,
      yBarra + altezzaBarra / 2
    );

    // Barra di sfondo bianca.

    noStroke();
    fill("#FFFFFF");

    rect(
      inizioBarra,
      yBarra,
      larghezzaBarra,
      altezzaBarra,
      12
    );

    // Animazione del primo confronto.

    let ritardo = i * 45;

    let avanzamento1 = constrain(
      (millis() - inizioAnimazioneAiuto1 - ritardo) /
      durataAnimazioneAiuto,
      0,
      1
    );

    let movimento1 = 1 - pow(1 - avanzamento1, 3);

    // Animazione del secondo confronto.

    let avanzamento2 = constrain(
      (millis() - inizioAnimazioneAiuto2 - ritardo) /
      durataAnimazioneAiuto,
      0,
      1
    );

    let movimento2 = 1 - pow(1 - avanzamento2, 3);

    // Lunghezza delle due barre.

    let valore1 = constrain(valoriAiuto1[i], 0, 100);
    let valore2 = constrain(valoriAiuto2[i], 0, 100);

    let lunghezza1 = map(
      valore1,
      0,
      100,
      0,
      larghezzaBarra / 2
    );

    let lunghezza2 = map(
      valore2,
      0,
      100,
      0,
      larghezzaBarra / 2
    );

    lunghezza1 *= movimento1;
    lunghezza2 *= movimento2;

    // Primo confronto: barra verso sinistra.

    fill(coloriEta[etaSelezionata1]);

    rect(
      centro - lunghezza1,
      yBarra,
      lunghezza1,
      altezzaBarra,
      12
    );

    // Secondo confronto: barra verso destra.

    fill(coloriEta[etaSelezionata2]);

    rect(
      centro,
      yBarra,
      lunghezza2,
      altezzaBarra,
      12
    );

    // Percentuale del primo confronto.

    fill(30, 30, 30, 255 * avanzamento1);

    textStyle(BOLD);
    textSize(14);
    textAlign(RIGHT, CENTER);

    text(
      round(valoriAiuto1[i]) + "%",
      centro - lunghezza1 - 8,
      yBarra + altezzaBarra / 2
    );

    // Percentuale del secondo confronto.

    fill(30, 30, 30, 255 * avanzamento2);

    textStyle(BOLD);
    textSize(14);
    textAlign(LEFT, CENTER);

    text(
      round(valoriAiuto2[i]) + "%",
      centro + lunghezza2 + 8,
      yBarra + altezzaBarra / 2
    );
  }

  drawingContext.restore();
}

// --------------------------------------------------
// LETTURA DATI CSV
// --------------------------------------------------

function leggiDatiConfronto(
  genereSelezionato,
  etaSelezionata,
  colonne,
  arrayDestinazione
) {

  if (!database) {
    return;
  }

  let genereCSV;

  if (genereSelezionato == "DONNA") {
    genereCSV = "femmine";
  } else if (genereSelezionato == "UOMO") {
    genereCSV = "maschi";
  } else {
    genereCSV = "entrambi";
  }

  let fasciaCSV = fasceEta[etaSelezionata];

  if (fasciaCSV == "75+") {
    fasciaCSV = "75 e più";
  }

  for (let i = 0; i < database.getRowCount(); i++) {

    if (
      database.get(i, "genere") == genereCSV &&
      database.get(i, "fascia_eta") == fasciaCSV
    ) {

      arrayDestinazione.length = 0;

      for (let j = 0; j < colonne.length; j++) {

        let valore = database.getNum(
          i,
          colonne[j][1]
        );

        arrayDestinazione.push(valore);
      }

      return;
    }
  }
}


// --------------------------------------------------
// GRAFICO 3: RELAZIONE CON I DESTINATARI
// --------------------------------------------------

function creaCerchi(cerchi, larghezza) {

  cerchi.length = 0;

  for (let i = 0; i < destinatari.length; i++) {

    cerchi.push({

      x: random(0.3, 0.7) * larghezza,
      y: random(0.3, 0.7) * altezzaBox,

      raggio: 0,
      raggioObiettivo: 0,
      valore: 0
    });
  }
}


function disegnaGraficoRelazioneConfronto(
  indiceBox,
  genereSelezionato,
  etaSelezionata,
  cerchi,
  tempoInizioMovimento
) {

  let valoriRelazione = [];

  leggiDatiConfronto(
    genereSelezionato,
    etaSelezionata,
    destinatari,
    valoriRelazione
  );

  if (valoriRelazione.length < destinatari.length) {
    return;
  }

  let xBox = calcolaXCardConfronto(indiceBox);
  let yBox = yContenitore + paddingContenitore;

  let larghezza = larghezzaBox[indiceBox];
  let altezza = altezzaBox;

  let fattoreRaggio = min(larghezza, altezza) * 0.038;

  for (let i = 0; i < destinatari.length; i++) {

    let valore = valoriRelazione[i];

    cerchi[i].valore = valore;

    cerchi[i].raggioObiettivo =
      sqrt(valore) * fattoreRaggio;

    cerchi[i].raggio = lerp(
      cerchi[i].raggio,
      cerchi[i].raggioObiettivo,
      0.1
    );
  }

  let raggiInCambiamento = false;

  for (let i = 0; i < cerchi.length; i++) {

    if (
      abs(cerchi[i].raggio - cerchi[i].raggioObiettivo) > 0.5
    ) {
      raggiInCambiamento = true;
    }
  }

  if (
    raggiInCambiamento ||
    millis() - tempoInizioMovimento < durataMovimento
  ) {

    aggiornaForze(
      larghezza,
      altezza,
      cerchi
    );
  }

  drawingContext.save();

  // Limite generale del contenitore.

  drawingContext.beginPath();

  drawingContext.roundRect(
    margine,
    yContenitore,
    width - margine * 2,
    altezzaBox + paddingContenitore * 2,
    24
  );

  drawingContext.clip();

  // Limite del grafico interno.

  drawingContext.beginPath();

  drawingContext.roundRect(
    xBox,
    yBox,
    larghezza,
    altezza,
    20
  );

  drawingContext.clip();

  noStroke();
  fill(coloriEta[etaSelezionata]);

  for (let i = 0; i < cerchi.length; i++) {

    ellipse(
      xBox + cerchi[i].x,
      yBox + cerchi[i].y,
      cerchi[i].raggio * 2
    );
  }

  disegnaEtichetteCerchi(
    xBox,
    yBox,
    larghezza,
    cerchi
  );

  drawingContext.restore();
}


// FORZE E MOVIMENTO DEI CERCHI


function aggiornaForze(larghezza, altezza, cerchi) {

  let centroX = larghezza / 2;

  let centroY =
    spazioTitolo + (altezza - spazioTitolo) / 2;

  for (let i = 0; i < cerchi.length; i++) {

    cerchi[i].x +=
      (centroX - cerchi[i].x) * forzaCentroX;

    cerchi[i].y +=
      (centroY - cerchi[i].y) * forzaCentroY;
  }

  for (let ripetizione = 0; ripetizione < 10; ripetizione++) {

    for (let i = 0; i < cerchi.length; i++) {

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

    for (let i = 0; i < cerchi.length; i++) {

      for (let j = i + 1; j < cerchi.length; j++) {

        let dx = cerchi[j].x - cerchi[i].x;
        let dy = cerchi[j].y - cerchi[i].y;

        let distanza = dist(
          cerchi[i].x,
          cerchi[i].y,
          cerchi[j].x,
          cerchi[j].y
        );

        distanza = max(distanza, 0.01);

        let distanzaMinima =
          cerchi[i].raggio +
          cerchi[j].raggio +
          spazioCerchi;

        if (distanza < distanzaMinima) {

          let spinta =
            (distanzaMinima - distanza) / 2;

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


// ETICHETTE CERCHI


function formattaPercentuale(valore) {

  if (valore < 1) {
    return "<1%";
  }

  return String(valore).replace(".", ",") + "%";
}


function disegnaEtichetteCerchi(
  xBox,
  yBox,
  larghezza,
  cerchi
) {

  let cerchioSotto = -1;

  for (let i = 0; i < cerchi.length; i++) {

    let cx = xBox + cerchi[i].x;
    let cy = yBox + cerchi[i].y;

    if (cerchi[i].raggio >= raggioMinimoTesto) {

      textFont("Instrument Sans");
      textAlign(CENTER, CENTER);

      fill("#FFFFFF");
      textStyle(NORMAL);
      textSize(15);

      text(
        destinatari[i][0],
        cx,
        cy - 12
      );

      fill("#FFFFFF");
      textStyle(BOLD);
      textSize(15);

      text(
        formattaPercentuale(cerchi[i].valore),
        cx,
        cy + 8
      );

    } else if (
      dist(mouseX, mouseY, cx, cy) <
      cerchi[i].raggio + 4
    ) {

      cerchioSotto = i;
    }
  }

  if (cerchioSotto != -1) {

    let c = cerchi[cerchioSotto];

    let nome = destinatari[cerchioSotto][0];

    let percentuale = formattaPercentuale(c.valore);

    let spazioTraTesti = 8;

    textFont("Instrument Sans");
    textSize(15);

    textStyle(NORMAL);
    let larghezzaNome = textWidth(nome);

    textStyle(BOLD);
    let larghezzaPercentuale = textWidth(percentuale);

    let larghezzaEtichetta =
      larghezzaNome +
      spazioTraTesti +
      larghezzaPercentuale +
      20;

    let altezzaEtichetta = 24;

    let x = xBox + c.x - larghezzaEtichetta / 2;

    x = max(xBox + 8, x);

    x = min(
      x,
      xBox + larghezza - larghezzaEtichetta - 8
    );

    let y =
      yBox + c.y - c.raggio - altezzaEtichetta - 6;

    y = max(y, yBox + 8);

    fill("#1E1E1E");

    rect(
      x,
      y,
      larghezzaEtichetta,
      altezzaEtichetta,
      12
    );

    fill("#FFFFFF");
    textAlign(LEFT, CENTER);

    textStyle(NORMAL);

    text(
      nome,
      x + 10,
      y + altezzaEtichetta / 2
    );

    textStyle(BOLD);

    text(
      percentuale,
      x + 10 + larghezzaNome + spazioTraTesti,
      y + altezzaEtichetta / 2
    );
  }
}

// COLORI


function schiarisciColore(colore, percentuale) {

  let coloreOriginale = color(colore);

  return lerpColor(
    coloreOriginale,
    color("#FFFFFF"),
    percentuale
  );
}