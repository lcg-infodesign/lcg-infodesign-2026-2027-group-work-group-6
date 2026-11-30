let marginePagina = 25;
let spazioPannelli = 16;

let sfondo = "#F1F1F1";
let testoScuro = "#1E1E1E";
let testoSecondario = "#444444";

let colori = [
  "#C4E2EB", // azzurro
  "#F5E7C0", // giallo
  "#F2C9B8", // arancio
  "#F4DEEE", // rosa
  "#D3D3F6"  // viola
];

let coloriTitoli = [
  "#438D7B",
  "#B68B2F",
  "#C66D56",
  "#B77DAA",
  "#7777C6"
];

let coloriEta = [
  "#52B5D5",
  "#8383F7",
  "#EA336C",
  "#F2A8DF",
  "#EC612A",
  "#F6C543",
  "#54B8A0"
];
let scalaPagina = 1;
let larghezzaLogica;
let altezzaLogica;

// CONTENUTI

let titoli = [
  ["01", "IL TEMA", "Perché il lavoro fantasma?"],
  ["02", "IL DATASET", "Da dove provengono i dati?"],
  ["03", "GLI OBIETTIVI DI CONOSCENZA", "Cosa vogliamo raccontare?"],
  ["04", "L’ELABORAZIONE DEI DATI", "Come abbiamo elaborato i dati?"],
  ["05", "LE SCELTE PROGETTUALI", "Come abbiamo dato forma ai dati?"]
];

let testi = [
  [
    "Abbiamo scelto di indagare l’aiuto informale, che comprende tutte quelle attività svolte gratuitamente a sostegno di familiari, amici, vicini e altre persone, dalla semplice compagnia all’assistenza quotidiana.",
    "Nonostante il suo valore sociale, l’impegno che comporta rimane spesso invisibile e viene dato per scontato.",
    "Da qui nasce Il lavoro fantasma: un progetto che, attraverso i dati, vuole dare visibilità e valore al lavoro di cura."
  ],
  [
    "Il progetto si basa sulle tavole statistiche della pubblicazione Istat Aiuti dati, ricevuti e reti di solidarietà – Anno 2024, realizzata a partire dall’indagine Famiglie e soggetti sociali.¹",
    "La rilevazione ha coinvolto 27.274 persone maggiorenni distribuite sul territorio italiano.²",
    "Il dataset è organizzato in 27 tavole che riportano informazioni su caratteristiche sociodemografiche, tipologie di aiuto, destinatari, condizioni di coabitazione e tempo dedicato alla cura. I dati sono espressi in valori assoluti (in migliaia) e percentuali."
  ],
  [
    "Il progetto si articola in tre livelli di conoscenza, che accompagnano l’utente in un progressivo approfondimento del fenomeno."
  ],
  [
    "Abbiamo costruito il database di progetto selezionando e riorganizzando le tavole Istat 2, 3, 6, 12, 13, 14, 17 e 18, in funzione degli obiettivi di conoscenza.",
    "Per l’overview abbiamo messo in relazione la quota di caregiver (tav. 12) con la distribuzione delle ore settimanali dedicate alla cura (tav. 17).",
    "Nelle tavole originali, la distribuzione delle ore di cura è calcolata considerando esclusivamente i caregiver. Abbiamo rielaborato queste percentuali per includere anche chi non svolge attività di caregiving, ottenendo una rappresentazione su 100 individui per genere e fascia d’età.",
    "Nel dettaglio, le informazioni relative alla coabitazione, alle tipologie di aiuto e ai destinatari sono organizzate per genere e fascia d’età, mantenendo distinte le rispettive popolazioni di riferimento."
  ],
  [
    "Il sistema visivo si sviluppa a partire da due elementi: il pallino e il puzzle. Il primo rappresenta l’individuo attraverso una forma semplice e neutra; il secondo richiama la collaborazione e l’interdipendenza tra le persone.",
    "I sette colori scelti identificano le sette fasce d’età, mentre il riempimento dei pallini distingue i livelli di intensità della cura. Le forme essenziali, i colori vivaci e la tipografia definiscono un linguaggio dal carattere educativo, pensato per facilitare la comprensione dei dati.",
    "L’interazione diventa parte della narrazione: la distribuzione e il raggruppamento dei pallini offrono due prospettive dello stesso fenomeno, mentre la selezione delle tessere e il confronto tra gruppi demografici consentono di approfondirne le diverse dimensioni."
  ]
];

let obiettivi = [
  ["01  |  Home – La diffusione", "Comprendere quanto sia diffuso l’aiuto informale a persone non coabitanti."],
  ["02  |  Overview – L’intensità", "Comprendere quanto tempo viene dedicato alla cura e come varia l’intensità dell’aiuto in relazione al genere e all’età."],
  ["03  |  Dettaglio – Le relazioni e le attività", "Esplorare le condizioni di coabitazione con le persone assistite e approfondire le tipologie di aiuto e le relazioni con i destinatari non coabitanti."]
];


// SETUP

function setup() {
  let canvas = createCanvas(windowWidth, windowHeight - 45);
  canvas.position(0, 45);
  canvas.style("display", "block");

  textFont("Instrument Sans");
  frameRate(30);
}


// DISEGNO PRINCIPALE


function draw() {
  background(sfondo);

  let altezzaBase = 1090;

  scalaPagina = min(1, height / altezzaBase);
  larghezzaLogica = width / scalaPagina;
  altezzaLogica = height / scalaPagina;

  push();
  scale(scalaPagina);

  disegnaTitolo();

  let x = marginePagina;
  let y = 125;

  // Riserviamo uno spazio fisso in fondo per il footer
  let h = altezzaLogica - y - 50;
  let w = larghezzaLogica - marginePagina * 2;

  disegnaContenitore(x, y, w, h);

  let m = 18;
  let wi = w - m * 2;
  let col = (wi - spazioPannelli) / 2;

  // Spazio realmente disponibile per i tre livelli
  let spazioInterno = h - m * 2 - spazioPannelli * 2;

  let h1 = 270;
  let h2 = 330;
  let h3 = spazioInterno - h1 - h2;

  let x1 = x + m;
  let x2 = x1 + col + spazioPannelli;

  let y1 = y + m;
  let y2 = y1 + h1 + spazioPannelli;
  let y3 = y2 + h2 + spazioPannelli;

  disegnaSezione(0, x1, y1, col, h1);
  disegnaSezione(1, x2, y1, col, h1);
  disegnaSezione(2, x1, y2, col, h2);
  disegnaSezione(3, x2, y2, col, h2);
  disegnaSezione(4, x1, y3, wi, h3);

  // Footer disegnato nell'area riservata sotto il contenitore
  disegnaFooter(larghezzaLogica, altezzaLogica);

  pop();
}


function altezzaPaginaInfo() {
  let altezzaContenitore = 948;
  let fondoContenitore = 145 + altezzaContenitore;

  return max(windowHeight - 45, fondoContenitore + 55);
}


// TITOLO

function disegnaTitolo() {
  noStroke();
  textAlign(LEFT, TOP);

  fill(testoScuro);
  textStyle(BOLD);
  textSize(42);
  text("Il progetto, pezzo per pezzo", 30, 30);

  fill(testoSecondario);
  textStyle(ITALIC);
  textSize(18);
  text("Illustriamo le scelte metodologiche e progettuali alla base del sito.", 31, 82);
}


// CONTENITORE

function disegnaContenitore(x, y, w, h) {
  push();
  noStroke();
  fill("#F6F6F6");

  drawingContext.shadowColor = "#FFFFFF";
  drawingContext.shadowBlur = 29;
  drawingContext.shadowOffsetX = -9;
  drawingContext.shadowOffsetY = -9;
  rect(x, y, w, h, 28);

  drawingContext.shadowColor = "#AEAEC0";
  drawingContext.shadowBlur = 16;
  drawingContext.shadowOffsetX = 4;
  drawingContext.shadowOffsetY = 4;
  rect(x, y, w, h, 28);

  drawingContext.shadowBlur = 0;
  drawingContext.shadowOffsetX = 0;
  drawingContext.shadowOffsetY = 0;
  pop();
}


// PANNELLI

function disegnaSezione(n, x, y, w, h) {
  push();

  noStroke();
  fill(colori[n]);
  rect(x, y, w, h, 19);

  let m = 28;
  let tx = x + m;
  let tw = w - m * 2;

  fill(coloriTitoli[n]);
  textAlign(LEFT, TOP);
  textStyle(BOLD);
  textSize(24);
  text(titoli[n][0] + "  " + titoli[n][1], tx, y + 17);

  fill(testoSecondario);
  textStyle(ITALIC);
  textSize(16);
  text(titoli[n][2], tx, y + 50);

  let ty = y + 72;

  if (n === 4) {
    tw = w * 0.54;
  }

  ty = disegnaParagrafi(testi[n], tx, ty, tw);

  if (n === 1) {
    textStyle(ITALIC);
    textSize(11);
    text("¹ Pubblicazione Istat.  ² Fonte: Istat, nota metodologica, p. 13.", tx, y + h - 22);
  }

  if (n === 2) {
    ty += 12;
    for (let ob of obiettivi) {
      fill(testoScuro);
      textStyle(BOLD);
      textSize(14);
      text(ob[0], tx, ty);
      ty = disegnaParagrafo(ob[1], tx, ty + 19, tw) + 8;
    }
  }

  if (n === 4) {
    disegnaLegenda(x + w * 0.62, y + 43, w * 0.34);
  }

  pop();
}


// TESTI E ANDATA A CAPO

function disegnaParagrafi(paragrafi, x, y, w) {
  let ty = y;

  for (let p of paragrafi) {
    ty = disegnaParagrafo(p, x, ty, w) + 10;
  }

  return ty;
}

function disegnaParagrafo(testo, x, y, w) {
  textFont("Instrument Sans");
  textSize(16);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  fill(testoSecondario);
  noStroke();

  let parole = testo.split(" ");
  let riga = "";
  let ty = y;

  for (let parola of parole) {
    let prova = riga === "" ? parola : riga + " " + parola;

    if (textWidth(prova) > w && riga !== "") {
      text(riga, x, ty);
      ty += 20;
      riga = parola;
    } else {
      riga = prova;
    }
  }

  if (riga !== "") {
    text(riga, x, ty);
    ty += 20;
  }

  return ty;
}

// LEGENDA

function disegnaLegenda(x, y, w) {
  let viola = "#8383F7";

  noStroke();
  fill(viola);
  circle(x + 13, y + 14, 22);

  disegnaPuzzle(x + w * 0.48, y - 5, 48);

  fill(testoSecondario);
  textAlign(LEFT, TOP);
  textSize(13);
  textStyle(ITALIC);
  text("Il pallino", x + 65, y + 1);
  text("Il puzzle", x + w * 0.48 + 65, y + 1);

  textStyle(BOLD);
  text("l’individuo", x + 65, y + 16);
  text("la collaborazione", x + w * 0.48 + 65, y + 16);

  let yc = y + 100;

  for (let i = 0; i < coloriEta.length; i++) {
    fill(coloriEta[i]);
    circle(x + i * (w * 0.11), yc, 40);
  }

  fill(testoSecondario);
  textStyle(ITALIC);
  text("I colori", x + w * 0.72, yc - 10);
  textStyle(BOLD);
  text("le fasce d’età", x + w * 0.72, yc + 5);

  let yi = y + 170;

  noStroke();
  fill(viola);
  circle(x + 13, yi, 40);

  fill("#FFFFFF");
  stroke(viola);
  strokeWeight(6);
  circle(x + 67, yi, 40);

  noStroke();
  fill("#FFFFFF");
  circle(x + 121, yi, 40);

  fill(testoSecondario);
  textStyle(ITALIC);
  text("Il riempimento", x + 155, yi - 10);
  textStyle(BOLD);
  text("l’intensità della cura", x + 155, yi + 5);

  textStyle(NORMAL);
}


// PUZZLE

function disegnaPuzzle(x, y, d) {
  noStroke();
  fill("#8383F7");
  rect(x, y + d * 0.2, d, d * 0.8, 7);
  circle(x + d / 2, y + d * 0.2, d * 0.48);

  fill("#D3D3F3");
  circle(x + d / 2, y + d, d * 0.42);
}


// FOOTER

function disegnaFooter(w, h) {
  fill(testoSecondario);
  noStroke();
  textAlign(CENTER, CENTER);
  textStyle(NORMAL);
  textSize(11);

  text(
  "Politecnico di Milano  |  Corso di laurea in Design della comunicazione  |  Laboratorio di Computer Grafica per l'Information Design  |  Anno accademico 26/27",
  w / 2,
  h - 25
);
}


// RIDIMENSIONAMENTO

function windowResized() {
  resizeCanvas(windowWidth, windowHeight - 45);
  redraw();
}