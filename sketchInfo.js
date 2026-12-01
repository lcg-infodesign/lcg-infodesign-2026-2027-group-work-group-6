let sfondoInfo = "#F1F1F1";
let testoScuroInfo = "#1E1E1E";
let testoSecondarioInfo = "#444444";

let scalaInfo = 1;


function setup() {
  scalaInfo = windowWidth / 1512;

  createCanvas(windowWidth, 1510 * scalaInfo);

  textFont("Instrument Sans");
}


function draw() {

  background(sfondoInfo);

  push();
  scale(scalaInfo);

  //titolo e sottotitolo
  noStroke();
  textAlign(LEFT, TOP);

  fill(testoScuroInfo);
  textStyle(BOLD);
  textSize(40);
  textLeading(46);
  text("Il lavoro fantasma, pezzo per pezzo", 32, 40);

  fill(testoSecondarioInfo);
  textStyle(ITALIC);
  textSize(28);
  text("Le scelte metodologiche e progettuali alla base del sito", 32, 90);

  //contenitore bianco con ombre
  disegnaContenitoreInfo(30, 173, 1452, 1227);

  //contenitori colorati
  //tema
  disegnaBoxInfo(
    46, 188, 622, 342,
    "#C5E3DC", "#54B8A0",
    "01 | IL TEMA",
    "Perché il lavoro fantasma?"
  );

  //dataset
  disegnaBoxInfo(
    683, 188, 784, 342,
    "#F5E7C0", "#F6C543",
    "02 | IL DATASET",
    "Da dove provengono i dati?"
  );

  //obiettivi di conoscenza
  disegnaBoxInfo(
    46, 545, 702, 415,
    "#F2C9B8", "#EC612A",
    "03 | GLI OBIETTIVI DI CONOSCENZA",
    "Cosa vogliamo raccontare?"
  );

  //elaborazione dei dati
  disegnaBoxInfo(
    763, 545, 704, 415,
    "#F4DEEE", "#F2A8DF",
    "04 | L’ELABORAZIONE DEI DATI",
    "Come abbiamo elaborato i dati?"
  );

  //scelte progettuali
  disegnaBoxInfo(
    46, 975, 1421, 410,
    "#D3D3F6", "#8383F7",
    "05 | LE SCELTE PROGETTUALI",
    "Come abbiamo dato forma ai dati?"
  );

  //testo 1
  disegnaParagrafoInfo(
    "Abbiamo scelto di indagare l’aiuto informale, che comprende tutte quelle attività svolte gratuitamente a sostegno di familiari, amici, vicini e altre persone, dalla semplice compagnia all’assistenza quotidiana.",
    75, 288, 565
  );
  disegnaParagrafoInfo(
    "Nonostante il suo valore sociale, l’impegno che comporta rimane spesso invisibile e viene dato per scontato.",
    75, 390, 565
  );
  disegnaParagrafoInfo(
    "Da qui nasce Il lavoro fantasma: un progetto che, attraverso i dati, vuole dare visibilità e valore al lavoro di cura.",
    75, 450, 565
  );

  //testo 2
  disegnaParagrafoInfo(
    "Il progetto si basa sulle tavole statistiche della pubblicazione Istat Aiuti dati, ricevuti e reti di solidarietà – Anno 2024, realizzata a partire dall’indagine Famiglie e soggetti sociali.¹",
    711, 288, 725
  );
  disegnaParagrafoInfo(
    "La rilevazione ha coinvolto 27.274 persone maggiorenni distribuite sul territorio italiano.²",
    711, 350, 725
  );
  disegnaParagrafoInfo(
    "Il dataset è organizzato in 27 tavole che riportano informazioni su caratteristiche sociodemografiche, tipologie di aiuto, destinatari, condizioni di coabitazione e tempo dedicato alla cura. I dati sono espressi in valori assoluti (in migliaia) e percentuali.",
    711, 390, 725
  );
  //note dataset
  fill(testoSecondarioInfo);
  textStyle(ITALIC);
  textSize(12);
  textLeading(13);
  text("¹ Pubblicazione Istat.  ² Fonte: Istat, nota metodologica, p. 13.", 711, 499);

  //testo 3
  disegnaParagrafoInfo(
    "Il progetto si articola in tre livelli di conoscenza, che accompagnano l’utente in un progressivo approfondimento del fenomeno.",
    75, 651, 644
  );
  disegnaVoceInfo(
    "01 | Home - La diffusione",
    "Comprendere quanto sia diffuso l’aiuto informale a persone non coabitanti.",
    75, 714, 644
  );
  disegnaVoceInfo(
    "02 | Overview - L’intensità",
    "Comprendere quanto tempo viene dedicato alla cura e come varia l’intensità dell’aiuto in relazione al genere e all’età.",
    75, 779, 644
  );
  disegnaVoceInfo(
    "03 | Dettaglio - Le relazioni e le attività",
    "Esplorare le condizioni di coabitazione con le persone assistite e approfondire le tipologie di aiuto e le relazioni con i destinatari non coabitanti.",
    75, 862, 644
  );

  //testo 4
  disegnaParagrafoInfo(
    "Abbiamo costruito il database di progetto selezionando e riorganizzando le tavole Istat 2, 3, 6, 12, 13, 14, 17 e 18, in funzione degli obiettivi di conoscenza. I dati utilizzati sono quelli percentuali, approssimatoial numero intero più vicino.",
    791, 651, 646
  );
  disegnaParagrafoInfo(
    "Per l’overview abbiamo messo in relazione la percentuale di persone che prestano o non prestano aiuto informale (tav. 12) con la distribuzione delle ore settimanali dedicate alla cura (tav. 17).",
    791, 730, 646
  );
  disegnaParagrafoInfo(
    "Poiché la tavola 17 considera esclusivamente chi presta aiuto, abbiamo rielaborato le percentuali per includere anche chi non lo presta, ottenendo una rappresentazione su 100 persone per ciascun genere e fascia d’età.",
    791, 795, 646
  );
  disegnaParagrafoInfo(
    "Nel dettaglio, le informazioni relative alla coabitazione, alle tipologie di aiuto e ai destinatari sono organizzate per genere e fascia d’età, mantenendo distinte le rispettive popolazioni di riferimento.",
    791, 879, 646
  );

  //testo 5
  disegnaParagrafoInfo(
    "Il sistema visivo si sviluppa a partire da due elementi: il pallino e il puzzle. Il primo rappresenta l’individuo attraverso una forma semplice e neutra; il secondo richiama la collaborazione e l’interdipendenza tra le persone.",
    75, 1081, 650
  );
  disegnaParagrafoInfo(
    "I sette colori scelti identificano le sette fasce d’età, mentre il riempimento dei pallini distingue i livelli di intensità della cura. Le forme essenziali, i colori vivaci e la tipografia definiscono un linguaggio dal carattere educativo, pensato per facilitare la comprensione dei dati.",
    75, 1162, 650
  );
  disegnaParagrafoInfo(
    "L’interazione diventa parte della narrazione: la distribuzione e il raggruppamento dei pallini offrono due prospettive dello stesso fenomeno, mentre la selezione delle tessere e il confronto tra gruppi demografici consentono di approfondirne le diverse dimensioni.",
    75, 1267, 650
  );

  //disegno legenda nel contenitore viola
  disegnaLegendaInfo();
  //scritta in fondo alla pagina
  fill(testoSecondarioInfo);
  noStroke();
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  textSize(16);
  text(
    "Politecnico di Milano | Corso di laurea in Design della comunicazione | Laboratorio di Computer Grafica per l'Information Design | Anno accademico 26/27",
    32, 1450
  );

  pop();
}


//creo funzione per disegnare contenitore bianco con ombra
function disegnaContenitoreInfo(x, y, larghezza, altezza) {

  push();

  noStroke();

  //ombra del contenitore
  drawingContext.shadowColor = "#AEAEC0";
  drawingContext.shadowBlur = 17;
  drawingContext.shadowOffsetY = 5;

  fill("#F1F1F1");
  rect(x, y, larghezza, altezza, 30);

  pop();
}

//funzione per disegnare contenitori colorati
function disegnaBoxInfo(x, y, larghezza, altezza, coloreSfondo, coloreTitolo, titolo, domanda) {

  noStroke();

  //rettangolo colorato
  fill(coloreSfondo);
  rect(x, y, larghezza, altezza, 20);
  //titolo del contenitore
  fill(coloreTitolo);
  textAlign(LEFT, TOP);
  textStyle(BOLD);
  textSize(26);

  text(titolo, x + 29, y + 28);

  //domanda sotto il titolo
  fill(testoSecondarioInfo);
  textStyle(ITALIC);
  textSize(22);

  text(domanda, x + 29, y + 63);
}

//funzione per scrivere paragrafi
function disegnaParagrafoInfo(testo, x, y, larghezza) {

  noStroke();
  fill(testoScuroInfo);

  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  textSize(18);
  textLeading(21);

  //quando si raggiunge la larghezza indicata il testo va capo
  text(testo, x, y, larghezza);
}

//funzione per sottotitolo
function disegnaVoceInfo(titolo, descrizione, x, y, larghezza) {

  fill(testoScuroInfo);
  textAlign(LEFT, TOP);
  textStyle(BOLD);
  textSize(18);

  text(titolo, x, y);

  //descrizione sotto il titolo
  disegnaParagrafoInfo(descrizione, x, y + 22, larghezza);
}

//funzione per disegnare legenda
function disegnaLegendaInfo() {

  let viola = "#8383F7";

  //pallino e pezzo di puzzle
  noStroke();
  fill(viola);

  circle(920, 1065, 40);

  disegnaPuzzleInfo(1170, 1040, 66);

  //spiegazioni
  fill(testoSecondarioInfo);
  textSize(17);
  textStyle(ITALIC);

  text("Il pallino", 960, 1045);
  text("Il puzzle", 1260, 1045);

  textStyle(BOLD);

  text("l’individuo", 960, 1065);
  text("la collaborazione", 1260, 1065);

  //colori delle fasce d'età
  let coloriEta = [
    "#52B5D5",
    "#8383F7",
    "#EA336C",
    "#F2A8DF",
    "#EC612A",
    "#F6C543",
    "#54B8A0"
  ];

  noStroke();

  for (let i = 0; i < 7; i++) {
    fill(coloriEta[i]);
    circle(920 + i * 52, 1185, 40);
  }

  fill(testoSecondarioInfo);
  textStyle(ITALIC);
  text("I colori", 1280, 1164);

  textStyle(BOLD);
  text("le fasce d’età", 1280, 1185);

  //tre livelli di intensità
  //pallino pieno
  fill(viola);
  circle(920, 1293, 40);
  //pallino vuoto con contorno viola
  fill("#F1F1F1");
  stroke(viola);
  strokeWeight(6);
  circle(972, 1293, 40);
  //pallino bianco
  noStroke();
  fill("#F1F1F1");
  circle(1024, 1293, 40);

  //testo
  fill(testoSecondarioInfo);
  textStyle(ITALIC);
  text("Il riempimento", 1065, 1273);
  textStyle(BOLD);
  text("l’intensità della cura", 1065, 1294);
}

//funzione per disegnare il puzzle
function disegnaPuzzleInfo(x, y, dimensione) {

  noStroke();
  fill("#8383F7");

  //sporgenza sul lato destro
  circle(
    x + dimensione,
    y + dimensione / 4,
    dimensione / 4
  );

  //corpo del puzzle con angoli arrotondati
  rect(x, y, dimensione - 5, dimensione - 5, 7);
}