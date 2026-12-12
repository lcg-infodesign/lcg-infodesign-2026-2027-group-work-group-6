//posizione verticale dell'introduzione prendersi cura...
let yIntroduzione = 827;
//posizione e dimensione del pulsante per scendere
let xFreccia = 756;
let yFreccia = 785;
let diametroFreccia = 51;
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
let xMattonellaFinale = 44;  //arrivo x della mattonella
//posizione dello scorrimento utilizzata per rendere visivamente fluidi i movimenti
let scrollAnimato = 0;
//momento in cui iniziano le animazioni automatiche ovvero senza che l'utente debba scorrere
let inizioSequenza = -1;
let inizioSpiegazione = -1;
//persone che prestano e non prestano aiuto
let numeroAiutano = 36;
let numeroNonAiutano = 64;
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
let indiceLegendaChiaro = -1;
//salvo quale pulsante è selezionato nell'ultima schermata
let ordinaHome = false;
let avanzamentoOrdinaFinale = 0;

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

  //preparo i pallini riempendo i due array
  for (let i = 0; i < 100; i++) {
    //array solo di 0 e 1
    if (i < numeroNonAiutano) {
      palliniOrdinatiHome.push(0);  //0 = non presta aiuto
    } else {
      palliniOrdinatiHome.push(1);  //1 = presta aiuto
    }
    //array di numeri da 0 a 99 per stabilire l'ordine di comparsa
    ordineComparsaHome.push(i);
  }

  //mescolo i pallini chiari e scuri 
  palliniCasualiHome = shuffle(palliniOrdinatiHome);
  //mescolo ordine di comparsa pallini
  ordineComparsaHome = shuffle(ordineComparsaHome);


  //esamino tutti i pallini nella disposizione casuale. Per ciascuno recupero il tipo e poi cerco nell'array ordinato la prima posizione disponibile dello stesso tipo
  let prossimoHome = [0, 0];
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

  //chiamo funzione che trova due pallini per la legendo
  scegliPalliniLegenda();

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

  //aspetto che il setup abbia preparato gli elementi grafici
  if (!sfondoMattonella || !sfondoBottoni || !sfondoEsplora) return;
  let scroll = window.scrollY;

  //ANIMAZIONE INIZIALE
  if (!aperturaFinita) {
    let tempoApertura = (millis() - inizioApertura) * 0.65;

    if (tempoApertura < 4600 && scroll < 1) {
      disegnaApertura(tempoApertura);
      return;
    }

    aperturaFinita = true;
    headerHome.style("opacity", "1");
    headerHome.style("pointer-events", "auto");
  }

  //FLUIDITÀ DELLO SCORRIMENTO
  let velocitaScroll = 0.15;

  if (scroll >= 3440 && scroll <= 4300 && scrollAnimato >= 3440 && scrollAnimato <= 4300) {
    velocitaScroll = 0.10;
  }

  scrollAnimato = scrollAnimato + (scroll - scrollAnimato) * velocitaScroll;

  if (abs(scroll - scrollAnimato) < 1) scrollAnimato = scroll;

  //PRIMA E SECONDA SCHERMATA
  push();
  translate(0, 45 - scroll);

  if (scroll < 860) {
    disegnaCopertina();
    disegnaFreccia(xFreccia, yFreccia - 45);
  }

  if (scroll > 0 && scroll < 1720) disegnaIntroduzione();

  pop();

  //ANIMAZIONE AUTOMATICA DELLA MATTONELLA, DEI PALLINI E DEL TESTO
  if (scrollAnimato >= 2400 && inizioSequenza === -1) inizioSequenza = millis();
  if (scrollAnimato <= 1721) inizioSequenza = -1;

  let tempo = 0;
  if (inizioSequenza !== -1) tempo = millis() - inizioSequenza;

  //se l'utente prosegue velocemente completo la sequenza
  if (scrollAnimato >= 3200 && tempo < 2600) {
    inizioSequenza = millis() - 2600;
    tempo = 2600;
  }

  //calcolo l'avanzamento delle tre animazioni e rendo morbidi gli spostamenti
  let avanzamentoMattonella = movimentoMorbido(calcolaAvanzamento(tempo, 0, 750));
  let avanzamentoPallini = calcolaAvanzamento(tempo, 850, 1000);
  let avanzamentoTesto = movimentoMorbido(calcolaAvanzamento(tempo, 1950, 650));

  //quando torno indietro faccio uscire nuovamente gli elementi
  let ritorno = calcolaAvanzamento(scrollAnimato, 1720, 680);
  avanzamentoMattonella = min(avanzamentoMattonella, ritorno);
  avanzamentoPallini = min(avanzamentoPallini, ritorno);
  avanzamentoTesto = min(avanzamentoTesto, ritorno);

  //ANIMAZIONI LEGATE ALLO SCROLL
  let avanzamentoLegenda = calcolaAvanzamento(scrollAnimato, 2580, 860);
  let avanzamentoOrdina = calcolaAvanzamento(scrollAnimato, 3440, 860);
  let avanzamentoInvito = calcolaAvanzamento(scrollAnimato, 4300, 860);
  let avanzamentoFinale = calcolaAvanzamento(scrollAnimato, 5160, 860);
  let avanzamentoMovimentoPallini = calcolaAvanzamento(avanzamentoOrdina, 0.28, 0.72);

  //COMPARSA AUTOMATICA DELLA SPIEGAZIONE
  if (avanzamentoLegenda >= 0.99 && inizioSpiegazione === -1) inizioSpiegazione = millis();
  if (scrollAnimato <= 2581) inizioSpiegazione = -1;

  let tempoSpiegazione = 0;
  if (inizioSpiegazione !== -1) tempoSpiegazione = millis() - inizioSpiegazione;

  if (scrollAnimato >= 4000 && tempoSpiegazione < 1200) {
    inizioSpiegazione = millis() - 1200;
    tempoSpiegazione = 1200;
  }

  //aspetto 450 millisecondi prima di far entrare il testo
  let avanzamentoSpiegazione = movimentoMorbido(calcolaAvanzamento(tempoSpiegazione, 450, 750));
  avanzamentoSpiegazione = min(avanzamentoSpiegazione, avanzamentoLegenda);

  //DALLA TERZA ALL'OTTAVA SCHERMATA
  if (scroll > 860) {

    let ySequenza = max(0, 1720 - scroll);

    //TERZA SCHERMATA
    if (avanzamentoMattonella < 1) {
      disegnaFrase(756 - 1156 * avanzamentoMattonella, ySequenza);
    }

    //POSIZIONE DELLA MATTONELLA
    let xMattonella = xMattonellaIniziale + (xMattonellaFinale - xMattonellaIniziale) * avanzamentoMattonella;
    xMattonella = xMattonella - 1512 * avanzamentoInvito;

    //QUARTA SCHERMATA: TESTO 36 PERSONE
    if (avanzamentoTesto > 0 && avanzamentoLegenda < 1) {
      let xTesto = 1512 - 707 * avanzamentoTesto - 1512 * avanzamentoLegenda;
      disegnaTestoDati(xTesto, ySequenza, 1 - avanzamentoLegenda);
    }

    //QUINTA SCHERMATA: SPIEGAZIONE DELLA VISUALIZZAZIONE
    if (avanzamentoSpiegazione > 0 && avanzamentoOrdina < 1) {
      let xSpiegazione = 1512 - 678 * avanzamentoSpiegazione - 1512 * avanzamentoOrdina;
      let opacitaSpiegazione = avanzamentoSpiegazione * (1 - avanzamentoOrdina);

      disegnaSpiegazioneHome(
        "Distribuiti nella\nsocietà, proprio\ncome nella\nvisualizzazione,\nchi svolge il lavoro\ndi caregiver rimane\nspesso invisibile.",
        xSpiegazione, ySequenza, 7, opacitaSpiegazione
      );
    }

    //SESTA SCHERMATA: SPIEGAZIONE DEL RAGGRUPPAMENTO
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
      disegnaMattonellaHome(xMattonella, ySequenza + 51.915, avanzamentoPallini, avanzamentoMovimentoPallini, 1);
    }

    //faccio scomparire la legenda prima di raggruppare i pallini
    if (avanzamentoLegenda > 0 && avanzamentoOrdina < 0.28) {
      let opacitaLegenda = avanzamentoLegenda * (1 - avanzamentoOrdina / 0.28);
      disegnaLegendaHome(xMattonella, ySequenza, opacitaLegenda, avanzamentoLegenda);
    }

    //SETTIMA SCHERMATA: INVITO A RAGGRUPPARE I PALLINI
    if (avanzamentoInvito > 0 && avanzamentoFinale < 1) {
      push();
      translate(0, -860 * avanzamentoFinale);
      disegnaInvitoHome(2268 - 1512 * avanzamentoInvito);
      pop();
    }

    //OTTAVA SCHERMATA: VISUALIZZAZIONE INTERATTIVA
    if (avanzamentoFinale > 0) {

      if (ordinaHome) {
        avanzamentoOrdinaFinale = min(1, avanzamentoOrdinaFinale + 0.04);
      } else {
        avanzamentoOrdinaFinale = max(0, avanzamentoOrdinaFinale - 0.04);
      }

      disegnaSchermataFinale(860 * (1 - avanzamentoFinale));
    }
  }

  //CONTROLLO IL CURSORE
  let sopraFreccia = dist(mouseX, mouseY, xFreccia, yFreccia) <= diametroFreccia / 2;
  let schermataFreccia = scroll < 1 || abs(scrollAnimato - 5160) < 2;
  let sopraBottoni = mouseSulBottone(xBottoni, yBottoni, 218, 48) || mouseSulBottone(xEsplora, yEsplora, 230, 60);

  if ((schermataFreccia && sopraFreccia) || (scrollAnimato >= 6019 && sopraBottoni)) {
    cursor(HAND);
  } else {
    cursor(ARROW);
  }
}


//ANIMAZIONE INIZIALE DELLA HOME
function disegnaApertura(tempo) {

  //PRIMA FASE: INGRESSO DEI SETTE PEZZI
  if (tempo < 1650) {

    for (let i = 0; i < pezziApertura.length; i++) {
      let ritardo = (6 - i) * 100;
      let avanzamento = movimentoMorbido(calcolaAvanzamento(tempo, ritardo, 850));
      let xFinale = 156 + i * 200;
      let x = -150 + (xFinale + 150) * avanzamento;

      //simulo la camminata attraverso piccoli salti e rotazioni
      let oscillazione = sin(avanzamento * PI * 4) * (1 - avanzamento);

      disegnaPezzoApertura(i, x, 430 - abs(oscillazione) * 38, 125, oscillazione * 0.18, 1);
    }
  }

  //SECONDA FASE: INGRANDIMENTO E UNIONE DEI DUE PEZZI
  else if (tempo < 3500) {

    let scomparsa = calcolaAvanzamento(tempo, 1650, 450);
    let unione = movimentoMorbido(calcolaAvanzamento(tempo, 1650, 1050));

    //faccio scomparire i cinque pezzi non scelti
    if (scomparsa < 1) {
      for (let i = 0; i < pezziApertura.length; i++) {
        if (i !== indicePrimoLogo && i !== indiceSecondoLogo) {
          disegnaPezzoApertura(i, 156 + i * 200, 430, 125, 0, 1 - scomparsa);
        }
      }
    }

    let dimensione = 125 + 95 * unione;
    let opacita = 1 - calcolaAvanzamento(tempo, 3050, 450);

    //stabilisco l'ordine in cui disegnare i due pezzi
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

      let x = xIniziale + (xFinale - xIniziale) * unione;
      disegnaPezzoApertura(indice, x, 430, dimensione, 0, opacita);
    }
  }

  //TERZA FASE: COMPARSA DELL'HEADER E DEL TITOLO
  else {
    headerHome.style("opacity", calcolaAvanzamento(tempo, 3500, 400));

    push();
    drawingContext.globalAlpha = calcolaAvanzamento(tempo, 3900, 700);
    translate(0, 45);
    disegnaCopertina();
    disegnaFreccia(xFreccia, yFreccia - 45);
    pop();
  }
}


//DISEGNO UN PEZZO DELL'ANIMAZIONE INIZIALE
function disegnaPezzoApertura(indice, x, y, dimensione, angolo, opacita) {
  push();
  translate(x, y);
  rotate(angolo);
  drawingContext.globalAlpha = opacita;

  let pezzo = pezziApertura[indice];
  let colore = coloriApertura[indice];

  //adatto le coordinate in base agli incastri
  let altezza = dimensione * 1.125;
  let xImmagine = -dimensione / 2;
  let yImmagine = -dimensione * 0.625;

  if (colore === "viola" || colore === "arancio") yImmagine = -dimensione / 2;
  if (colore === "viola") altezza = dimensione;
  if (colore === "fucsia") xImmagine = -dimensione * 0.625;

  //mantengo le proporzioni originali dell'immagine
  let larghezza = pezzo.width * altezza / pezzo.height;

  image(pezzo, xImmagine, yImmagine, larghezza, altezza);
  pop();
}


//CALCOLO L'AVANZAMENTO DELLE ANIMAZIONI
function calcolaAvanzamento(valore, inizio, durata) {
  return min(1, max(0, (valore - inizio) / durata));
}


//RENDO PIÙ MORBIDO IL MOVIMENTO
function movimentoMorbido(a) {
  return a * a * (3 - 2 * a);
}


//CREO UN RIQUADRO CON LE DUE OMBRE
function creaRiquadro(larghezza, altezza, raggio, blurBianco, distanzaBianco, blurGrigio, distanzaGrigio) {

  //creo una superficie grafica separata dal canvas principale
  let grafica = createGraphics(ceil(larghezza + bordoOmbre * 2), ceil(altezza + bordoOmbre * 2));

  grafica.pixelDensity(1);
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

  //tolgo le ombre
  grafica.drawingContext.shadowBlur = 0;
  grafica.drawingContext.shadowOffsetX = 0;
  grafica.drawingContext.shadowOffsetY = 0;

  return grafica;
}


//PRIMA SCHERMATA: IL LAVORO FANTASMA
function disegnaCopertina() {
  push();
  noStroke();
  fill("#1E1E1E");
  textStyle(BOLD);
  textSize(260);
  textLeading(210);
  textAlign(LEFT, TOP);
  text("IL LAVORO\nFANTASMA", 44, 189);
  pop();
}


//PULSANTE PER SCENDERE
function disegnaFreccia(x, y) {
  push();

  drawingContext.shadowColor = "#AEAEC0";
  drawingContext.shadowBlur = 16.7;
  drawingContext.shadowOffsetX = 4;
  drawingContext.shadowOffsetY = 4;

  noStroke();
  fill("#F1F1F1");
  circle(x, y, diametroFreccia);

  //tolgo l'ombra prima di disegnare la freccia
  drawingContext.shadowBlur = 0;
  drawingContext.shadowOffsetX = 0;
  drawingContext.shadowOffsetY = 0;

  stroke("#1E1E1E");
  strokeWeight(2.5);
  strokeCap(ROUND);

  line(x - 5.665, y - 2.835, x, y + 2.835);
  line(x, y + 2.835, x + 5.665, y - 2.835);
  pop();
}


//SECONDA SCHERMATA
function disegnaIntroduzione() {
  push();
  noStroke();
  fill("#1E1E1E");
  textStyle(BOLD);
  textSize(260);
  textLeading(210);
  textAlign(LEFT, BASELINE);
  text("Prendersi\ncura degli\naltri è un\nlavoro.", 44, yIntroduzione + 190);
  pop();
}


//TERZA SCHERMATA
function disegnaFrase(xFrase, ySequenza) {
  push();
  noStroke();
  fill("#444444");
  textStyle(BOLD);
  textSize(40);
  textLeading(48);
  textAlign(CENTER, CENTER);
  text("Anche quando non\nviene riconosciuto.", xFrase, ySequenza + 430);
  pop();
}


//MATTONELLA E PALLINI
function disegnaMattonellaHome(xMattonella, yMattonella, avanzamentoPallini, avanzamentoOrdina, scalaMattonella) {

  push();
  translate(xMattonella, yMattonella);
  scale(scalaMattonella);

  image(sfondoMattonella, -bordoOmbre, -bordoOmbre);
  noStroke();

  //disegno il corpo del pezzo e l'incastro laterale
  fill("#C4C6C7");
  rect(57.67, 88.64, 592.76, 580.89, 62);
  circle(650.43, 249.15, 107.91);

  //calcolo una sola volta l'origine dei centri dei pallini
  let xCentro = xGrigliaHome + diametroPallino / 2;
  let yCentro = yGrigliaHome + diametroPallino / 2;
  let comparsa = avanzamentoPallini * 120;

  for (let i = 0; i < 100; i++) {

    //se non è ancora il suo turno passo al pallino successivo
    if (ordineComparsaHome[i] >= comparsa) continue;

    let x = xCentro + (i % 10) * passoXHome;
    let y = yCentro + floor(i / 10) * passoYHome;

    //RAGGRUPPAMENTO DEI PALLINI
    if (avanzamentoOrdina > 0) {

      let indiceFinale = posizioniOrdinateHome[i];
      let xFinale = xCentro + (9 - indiceFinale % 10) * passoXHome;
      let yFinale = yCentro + floor(indiceFinale / 10) * passoYHome;

      x = x + (xFinale - x) * avanzamentoOrdina;
      y = y + (yFinale - y) * avanzamentoOrdina;
    }

    //faccio comparire il pallino con una dissolvenza
    drawingContext.globalAlpha = min(1, (comparsa - ordineComparsaHome[i]) / 20);

    if (palliniCasualiHome[i] === 0) fill("#F6F6F6");
    else fill("#444444");

    circle(x, y, diametroPallino);
  }

  pop();
}


//TESTO ACCANTO ALLA MATTONELLA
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

  let larghezzaNumero = textWidth("" + numeroAiutano);

  textSize(200);
  text("persone", larghezzaNumero + 48, 0);

  textSize(100);
  textLeading(90);
  text("su 100 prestano aiuto\ngratuito a qualcuno con\ncui non convivono.", 0, 120);

  pop();
}


//SCELGO I DUE PALLINI DA COLLEGARE ALLA LEGENDA
function scegliPalliniLegenda() {

  //parto dalle colonne più a destra della griglia
  for (let colonna = 9; colonna >= 0; colonna--) {

    for (let riga = 0; riga < 9; riga++) {

      let indice = riga * 10 + colonna;

      if (palliniCasualiHome[indice] !== 1) continue;

      //cerco un pallino chiaro nella stessa colonna ma più in basso
      for (let rigaChiara = max(riga + 1, 3); rigaChiara < 10; rigaChiara++) {

        let indiceChiaro = rigaChiara * 10 + colonna;

        if (palliniCasualiHome[indiceChiaro] === 0) {
          indiceLegendaScuro = indice;
          indiceLegendaChiaro = indiceChiaro;
          return;
        }
      }
    }
  }

  //se non trovo due pallini adatti nella stessa colonna
  indiceLegendaScuro = palliniCasualiHome.indexOf(1);
  indiceLegendaChiaro = palliniCasualiHome.indexOf(0);
}


//QUINTA SCHERMATA: LEGENDA
function disegnaLegendaHome(xMattonella, ySequenza, opacita, avanzamentoLegenda) {
  push();

  drawingContext.globalAlpha = opacita;

  noStroke();
  fill("#1E1E1E");
  textStyle(NORMAL);
  textSize(28.29);
  textAlign(CENTER, CENTER);

  text("1 pallino → 1 persona su 100", xMattonella + 359.5, ySequenza + 96);

  let xLegenda = xMattonella + 790 + 100 * (1 - avanzamentoLegenda);

  disegnaVoceLegenda(indiceLegendaScuro, "Presta aiuto", xMattonella, ySequenza, xLegenda, ySequenza + 116);
  disegnaVoceLegenda(indiceLegendaChiaro, "Non presta aiuto", xMattonella, ySequenza, xLegenda, ySequenza + 258);

  pop();
}


//DISEGNO UNA VOCE DELLA LEGENDA
function disegnaVoceLegenda(indice, scritta, xMattonella, ySequenza, xLegenda, yLegenda) {

  if (indice === -1) return;

  //calcolo le coordinate del centro del pallino
  let xPallino = xMattonella + xGrigliaHome + diametroPallino / 2 + (indice % 10) * passoXHome;
  let yPallino = ySequenza + 51.915 + yGrigliaHome + diametroPallino / 2 + floor(indice / 10) * passoYHome;

  stroke("#1E1E1E");
  strokeWeight(3);
  strokeCap(ROUND);

  line(xPallino, yPallino, xMattonella + 620, yLegenda);
  line(xMattonella + 620, yLegenda, xLegenda - 6, yLegenda);

  noStroke();
  fill("#1E1E1E");
  textAlign(LEFT, CENTER);
  text(scritta, xLegenda, yLegenda);
}


//SPIEGAZIONI ACCANTO ALLA MATTONELLA
function disegnaSpiegazioneHome(scritta, xTesto, ySequenza, numeroRighe, opacita) {
  push();

  drawingContext.globalAlpha = opacita;

  noStroke();
  fill("#444444");
  textStyle(BOLD);
  textSize(40);
  textLeading(48);
  textAlign(LEFT, BASELINE);

  //allineo l'ultima riga al bordo inferiore del puzzle
  let yFinePuzzle = ySequenza + 51.915 + 88.64 + 580.89;
  let yTesto = yFinePuzzle - (numeroRighe - 1) * 48;

  text(scritta, xTesto, yTesto);

  pop();
}


//SETTIMA SCHERMATA: INVITO A RAGGRUPPARE
function disegnaInvitoHome(xInvito) {
  push();

  noStroke();
  fill("#444444");
  textStyle(BOLD);
  textSize(40);
  textLeading(48);
  textAlign(CENTER, CENTER);

  text("Raggruppa i pallini per\nscoprire quanto è diffuso\nl’aiuto informale.", xInvito, 430);

  disegnaFreccia(xInvito, yFreccia);

  pop();
}


//OTTAVA SCHERMATA: VISUALIZZAZIONE INTERATTIVA
function disegnaSchermataFinale(spostamentoFinale) {
  push();

  translate(0, spostamentoFinale);

  disegnaMattonellaHome(xPuzzleFinale, yPuzzleFinale, 1, avanzamentoOrdinaFinale, scalaMattonellaFinale);
  disegnaBottoniHome();
  disegnaEsplora();

  pop();
}


//PULSANTI RAGGRUPPA E DISTRIBUISCI
function disegnaBottoniHome() {
  push();

  image(sfondoBottoni, xBottoni - bordoOmbre, yBottoni - bordoOmbre);

  noStroke();
  textStyle(BOLD);
  textSize(12);
  textAlign(CENTER, CENTER);

  //stabilisco la posizione del rettangolo nero e i colori delle scritte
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


//PULSANTE ESPLORA I DATI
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

  line(xEsplora + 190, yEsplora + 24, xEsplora + 196, yEsplora + 30);
  line(xEsplora + 196, yEsplora + 30, xEsplora + 190, yEsplora + 36);

  pop();
}


//CONTROLLO SE IL MOUSE SI TROVA SOPRA UN BOTTONE
function mouseSulBottone(x, y, larghezza, altezza) {
  return mouseX >= x && mouseX <= x + larghezza && mouseY >= y && mouseY <= y + altezza;
}


//INTERAZIONI CON I PULSANTI
function mousePressed() {

  if (!aperturaFinita) return;

  //controllo se è stata cliccata una delle frecce
  let sopraFreccia = dist(mouseX, mouseY, xFreccia, yFreccia) <= diametroFreccia / 2;

  if (sopraFreccia && window.scrollY < 1) {
    window.scrollTo(0, 860);
    return;
  }

  if (sopraFreccia && abs(scrollAnimato - 5160) < 2) {
    window.scrollTo(0, 6020);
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


//INTERAZIONE CON LE FRECCE DELLA TASTIERA
function keyPressed() {

  let schermata = round(window.scrollY / 860);

  if (key === "ArrowDown") {
    window.scrollTo(0, min(7, schermata + 1) * 860);
    return false;
  }

  if (key === "ArrowUp") {
    window.scrollTo(0, max(0, schermata - 1) * 860);
    return false;
  }
}