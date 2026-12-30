let sfondoInfo = "#F1F1F1";
let testoScuroInfo = "#1E1E1E";
let testoSecondarioInfo = "#444444";
//loghi footer
let logoPolimiInfo;
let logoDensityInfo;
//posizione footer
let yFooterInfo = 1500;
let xEmailFooterInfo = 650;

let nomiFooterInfo = [
  "Sofia D’Auria",
  "Beatrice Zuila Muratori",
  "Stella Lucrezia Ngolong",
  "Laura Petralia",
  "Gaia Restelli",
  "Elvira Sannino"
];

let emailFooterInfo = [
  "sofia.dauria@mail.polimi.it",
  "beatricezuila.muratori@mail.polimi.it",
  "stellalucrezia.ngolong@mail.polimi.it",
  "laura.petralia@mail.polimi.it",
  "gaia.restelli@mail.polimi.it",
  "elvira.sannino@mail.polimi.it"
];


async function setup() {

  //genero una nuova combinazione di pezzi per il logo
  cambiaLogo();

  let canvasInfo = createCanvas(windowWidth, 2020);

  textFont("Instrument Sans");

  //carico i due loghi
  logoPolimiInfo = await loadImage("assets/logo_polimi.svg");
  logoDensityInfo = await loadImage("assets/logo_densitydesign.svg");
}

function draw() {

  background(sfondoInfo);

  push();

  //titolo e sottotitolo
  noStroke();
  textAlign(LEFT, TOP);

  fill(testoScuroInfo);
  textStyle(BOLD);
  textSize(40);
  textLeading(46);
  text("Il lavoro fantasma, pezzo per pezzo", 32, 40);

  fill(testoSecondarioInfo);
  textStyle(NORMAL);
  textSize(28);
  text("Le scelte metodologiche e progettuali alla base del sito", 32, 90);

  //contenitore bianco con ombre
  disegnaContenitoreInfo(30, 173, 1452, 1227);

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
    "Il progetto si basa sulle tavole statistiche della pubblicazione Istat Aiuti dati, ricevuti e reti di solidarietà - Anno 2024, realizzata a partire dall’indagine Famiglie e soggetti sociali.¹",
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

  //nota dataset
  fill(testoSecondarioInfo);
  textStyle(NORMAL);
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
    "Approfondire le tipologie di aiuto e le relazioni con i destinatari, confrontando i dati per genere e fascia d’età.",
    75, 862, 644
  );

  //testo 4
  disegnaParagrafoInfo(
    "Abbiamo costruito il database di progetto selezionando e riorganizzando le tavole Istat 2, 6, 12, 13, 14, 17 e 18, in funzione degli obiettivi di conoscenza. ",
    791, 651, 646
  );
  disegnaParagrafoInfo(
    "Per la home e l’overview, abbiamo messo in relazione la diffusione dell’aiuto (tav. 12) con la sua intensità (tav. 17), ricalcolando le percentuali per includere anche chi non presta aiuto. Nella home abbiamo aggregato i valori assoluti \n(tav. 12 segue e 17 segue), mentre nell’overview abbiamo mantenuto la distinzione per genere e fascia d’età. In entrambi i casi, le percentuali sono \nstate arrotondate al numero intero più vicino, ottenendo una rappresentazione su 100 persone.",
    791, 713, 646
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

  //disegno footer
  disegnaFooterInfo();

  pop();
}

//creo funzione per disegnare contenitore bianco con ombra
function disegnaContenitoreInfo(x, y, larghezza, altezza) {

  push();

  noStroke();
  //ombra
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
  textSize(28);

  text(titolo, x + 29, y + 28);

  //domanda sotto il titolo
  fill(testoSecondarioInfo);
  textStyle(NORMAL);
  textSize(20);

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

  //quando raggiunge la larghezza indicata il testo va a capo
  text(testo, x, y, larghezza);
}

//funzione per obiettivi in grassetto
function disegnaVoceInfo(titolo, descrizione, x, y, larghezza) {

  fill(testoScuroInfo);
  textAlign(LEFT, TOP);
  textStyle(BOLD);
  textSize(18);

  text(titolo, x, y);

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

  //testo a fianco
  fill(testoSecondarioInfo);
  textSize(18);
  textStyle(NORMAL);

  text("Il pallino", 960, 1045);
  text("Il puzzle", 1260, 1045);

  textStyle(BOLD);

  text("L’individuo", 960, 1065);
  text("La collaborazione", 1260, 1065);

  //colori fasce d'età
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
  textStyle(NORMAL);
  text("I colori", 1280, 1164);

  textStyle(BOLD);
  text("Le fasce d’età", 1280, 1185);

  //pallino pieno
  fill(viola);
  circle(920, 1293, 40);
  //pallino vuoto con contorno viola
  fill("#F1F1F1");
  stroke(viola);
  strokeWeight(6);
  circle(972, 1293, 40);
  //pallino vuoto
  noStroke();
  fill("#F1F1F1");
  circle(1024, 1293, 40);

  //testo
  fill(testoSecondarioInfo);
  textStyle(NORMAL);
  text("Il riempimento", 1065, 1273);
  textStyle(BOLD);
  text("L’intensità della cura", 1065, 1294);
}

//funzione per disegnare il pezzo di puzzle
function disegnaPuzzleInfo(x, y, dimensione) {

  noStroke();
  fill("#8383F7");

  //cerchietto lato destro
  circle(x + dimensione, y + dimensione / 4, dimensione / 4);
  //pezzo arrotondato
  rect(x, y, dimensione - 5, dimensione - 5, 7);
}

//funzione per disegnare il footer
function disegnaFooterInfo() {

  push();

  let y = yFooterInfo;

  //posizione delle tre colonne di testo
  let xPrimaColonna = 110;
  let xSecondaColonna = xEmailFooterInfo;
  let xTerzaColonna = 1065;

  //linea orizzontale 
  stroke("#444444");
  strokeWeight(3);
  line(32, y, 1482, y);

  noStroke();
  textAlign(LEFT, TOP);
  fill(testoSecondarioInfo);

  //colonna 1
  textStyle(BOLD);
  textSize(28);

  text("Politecnico di Milano", xPrimaColonna, y + 75);

  textStyle(NORMAL);
  textSize(20);
  textLeading(26.5);

  text("Laboratorio di Computer Grafica - Sezione\nInformation Design\nCorso di laurea in Design della comunicazione\nA.A. 2026/2027", xPrimaColonna, y + 130);

  //loghi footer
  imageMode(CORNER);
  image(logoPolimiInfo, xPrimaColonna - 30, y + 225, 300, 127);
  image(logoDensityInfo, xPrimaColonna - 27, y + 342, 120, 120);

  //colonna 2
  fill(testoSecondarioInfo);
  textStyle(BOLD);
  textSize(20);

  text("Progetto di", xSecondaColonna, y + 81);

  textStyle(NORMAL);
  textSize(20);

  let indiceSopraEmail = trovaEmailFooterInfo(mouseX, mouseY);

  for (let i = 0; i < nomiFooterInfo.length; i++) {

    let yNome = y + 130 + i * 55;
    let yEmail = yNome + 26;

    //nome
    noStroke();
    fill(testoSecondarioInfo);
    text(nomiFooterInfo[i], xSecondaColonna, yNome);
    //email
    fill("#C4C6C7");
    text(emailFooterInfo[i], xSecondaColonna, yEmail);

    //sottolineatura solo al passaggio del mouse
    if (indiceSopraEmail === i) {
      stroke("#C4C6C7");
      strokeWeight(1);

      line(xSecondaColonna, yEmail + 23, xSecondaColonna + textWidth(emailFooterInfo[i]), yEmail + 23);
    }
    noStroke();
  }

  //cambio il cursore quando passo sopra un indirizzo
  if (indiceSopraEmail !== -1 || sopraLicenzaInfo()) {
    cursor(HAND);
  } else {
    cursor(ARROW);
  }

  //colonna 3
  fill(testoSecondarioInfo);
  textStyle(BOLD);
  textSize(20);

  text("Docenti", xTerzaColonna, y + 81);

  textStyle(NORMAL);
  textLeading(29);

  text("Michele Mauri\nMichele Zanella", xTerzaColonna, y + 130);

  textStyle(BOLD);

  text("Cultori della materia", xTerzaColonna, y + 210);

  textStyle(NORMAL);

  text("Alessandra Facchin\nGabriele Giusti", xTerzaColonna, y + 260);

  //licenza
  fill("#C4C6C7");
  textSize(18);
  textStyle(BOLD);

  text("© 2027 Gli autori.", xTerzaColonna, y + 340);

  textStyle(NORMAL);
  textLeading(21);

  text("Salvo diversa indicazione, i contenuti di questo\nsito sono distribuiti con licenza Creative\nCommons Attribuzione 4.0 Internazionale\n(CC BY 4.0).", xTerzaColonna, y + 369);

  //sottolineatura al passaggio del mouse
  if (sopraLicenzaInfo()) {

    textStyle(BOLD);
    stroke("#C4C6C7");
    strokeWeight(1);

    line(xTerzaColonna, y + 451, xTerzaColonna + textWidth("(CC BY 4.0)"), y + 451);

    noStroke();
  }
}

//funzione per riconoscere l'indirizzo email
function trovaEmailFooterInfo(xMouse, yMouse) {

  push();

  textFont("Instrument Sans");
  textSize(20);
  textStyle(NORMAL);

  let indiceEmail = -1;

  for (let i = 0; i < emailFooterInfo.length; i++) {

    let yEmail = yFooterInfo + 130 + i * 55 + 26;  //55 differenza verticale tra una persona e la successiva, 26 distanza con la relativa mail
    let larghezzaEmail = textWidth(emailFooterInfo[i]);
    //verifico se il mouse si trova su una email
    if (
      xMouse >= xEmailFooterInfo &&
      xMouse <= xEmailFooterInfo + larghezzaEmail &&
      yMouse >= yEmail &&
      yMouse <= yEmail + 25
    ) {
      //memorizzo l'email
      indiceEmail = i;
      break;
    }
  }
  pop();
  return indiceEmail;
}

//funzione per aprire la mail
function mouseClicked() {
  //individuo l'email su cui si clicca
  let indiceEmail = trovaEmailFooterInfo(mouseX, mouseY);

  //se trovo un'email, apro la posta elettronica. mailto è un tipo di collegamento che mi permette di fare ciò
  if (indiceEmail !== -1) {
    window.location.href = "mailto:" + emailFooterInfo[indiceEmail];
  } else if (sopraLicenzaInfo()) {
    window.open("https://creativecommons.org/licenses/by/4.0/deed.it", "_blank");
  }
}

function sopraLicenzaInfo() {
  push();
  textSize(18);
  textStyle(NORMAL);
  let larghezzaLicenza = textWidth("(CC BY 4.0)");
  pop();

  return mouseX >= 1065 &&
    mouseX <= 1065 + larghezzaLicenza &&
    mouseY >= yFooterInfo + 432 &&
    mouseY <= yFooterInfo + 452;
}