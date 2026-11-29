let unita; // la misura base della home, in pixel: tutto il layout è fatto di multipli di questa

function calcolaUnita() { // calcola l'unità dalle misure della finestra
  unita = min(windowWidth / 100, windowHeight / 57.8); // il frame del wireframe è largo 100 e alto 57,8 unità: prendiamo la più piccola, così sta sempre dentro la finestra
  document.documentElement.style.setProperty('--u', unita + 'px'); // scrive il valore nella variabile CSS --u, usata da tutti i calc() del CSS
}

let colonne = 10;
let righe = 10; 
let margineRelativo = 0.113; // margine tra il bordo del quadrato e i pallini: 11,3% del lato
let diametroRelativo = 0.79; // il pallino è il 79% della sua cella: nel wireframe sono più grandi e vicini
let coloreChiaro = '#F6F6F6';

let coloreScuro = '#404040';
let numeroScuri = 36;
let indiciScuri = []; // qui salviamo quali pallini (numeri da 0 a 99) sono scuri

let indiciSparsi = []; // i 36 pallini scuri sparsi a caso (modo DISTRIBUISCI)
let indiciRaggruppati = []; // i 36 pallini scuri messi in blocco in basso (modo RAGGRUPPA)
let raggruppato = false; // false = distribuiti, true = raggruppati; all'apertura sono distribuiti, come nel wireframe

function setup() {
    calcolaUnita();
    let contenitore = document.getElementById('contenitore-puzzle');
    let lato = contenitore.clientWidth;
    let tela = createCanvas(lato, lato);
    tela.parent('contenitore-puzzle');
    noStroke();
    scegliScuri();
    scegliRaggruppati(); // calcola una volta sola dove vanno i pallini raggruppati

    document.getElementById('bottone-raggruppa').addEventListener('click', function() { // addEventListener = "quando succede questo evento, esegui questa funzione"; 'click' è il clic sul bottone
        impostaModo(true); // clic su RAGGRUPPA: modo raggruppato
    });
    document.getElementById('bottone-distribuisci').addEventListener('click', function() {
        impostaModo(false); // clic su DISTRIBUISCI: modo distribuito
    });

    noLoop();
}

function scegliScuri() { // sceglie a caso i 36 pallini scuri
    let tuttiGliIndici = []; // lista con tutti i numeri da 0 a 99

    for (let i = 0; i < colonne * righe; i++) { // ripete 100 volte (10 x 10)
        tuttiGliIndici.push(i); // aggiunge il numero i alla lista
    }

    tuttiGliIndici = shuffle(tuttiGliIndici); // mescola la lista a caso
    indiciSparsi = tuttiGliIndici.slice(0, numeroScuri); // tiene i primi 36 della lista mescolata e li salva come "sparsi"
    indiciScuri = indiciSparsi; // la lista usata da draw() all'inizio è quella dei pallini sparsi
}

function scegliRaggruppati() { // calcola le posizioni dei 36 pallini scuri messi in blocco, partendo dall'angolo in basso a sinistra
  indiciRaggruppati = []; // svuota la lista

  for (let k = 0; k < numeroScuri; k++) { // ripete 36 volte: k è il numero del pallino scuro, da 0 a 35
    let riga = righe - 1 - floor(k / colonne); // floor(k / 10) dice quante righe intere sono già piene; partendo dall'ultima riga (9) si sale: k da 0 a 9 → riga 9, da 10 a 19 → riga 8, e così via
    let colonna = k % colonne; // % è il resto della divisione per 10: k = 0..9 dà 0..9, poi ricomincia da 0 a ogni nuova riga
    indiciRaggruppati.push(riga * colonne + colonna); // trasforma riga e colonna nel numero del pallino (da 0 a 99) e lo aggiunge alla lista
  }
}

function impostaModo(sceltoRaggruppato) { // la chiamiamo quando premi uno dei due bottoni; true = RAGGRUPPA, false = DISTRIBUISCI
  raggruppato = sceltoRaggruppato; // ricorda il modo scelto

  if (raggruppato) { // se hai scelto RAGGRUPPA...
    indiciScuri = indiciRaggruppati; // ...draw() userà la lista dei pallini in blocco
  } else { // altrimenti...
    indiciScuri = indiciSparsi; // ...userà quella dei pallini sparsi
  }

  document.getElementById('bottone-raggruppa').classList.toggle('attiva', raggruppato); // toggle(nome, vero/falso): mette la class "attiva" (sfondo scuro) se raggruppato è vero, la toglie se è falso
  document.getElementById('bottone-distribuisci').classList.toggle('attiva', !raggruppato); // ! significa "il contrario": questo bottone è attivo quando NON sei in modo raggruppato

  redraw(); // ridisegna i pallini una volta: con noLoop() draw() non gira da sola
}

function draw() { 
    clear(); // lascia il canvas trasparente, così si vede il grigio del quadrato
    let margine = width * margineRelativo; // margine in pixel: larghezza del canvas per 0,12
    let lato = width - 2 * margine; // lo spazio per i pallini: la larghezza meno i due margini
    let cella = lato / colonne; // la grandezza di una cella della griglia
    let diametro = cella * diametroRelativo; // il diametro dei pallini: il 70% della cella

    for (let r = 0; r < righe; r++) { // ripete per ogni riga, da 0 a 9
        for (let c = 0; c < colonne; c++) { // in ogni riga, ripete per ogni colonna, da 0 a 9
            let indice = r * colonne + c; // il numero del pallino da 0 a 99: riga per 10 più la colonna
            if (indiciScuri.includes(indice)) { // se questo numero è nella lista dei 36 scuri...
                fill(coloreScuro); // ...usa il grigio scuro
                } else { 
                fill(coloreChiaro);
                }   
            let x = margine + c * cella + cella / 2; // x del centro: margine + c celle + metà cella
            let y = margine + r * cella + cella / 2; // y del centro: stessa cosa in verticale
            circle(x, y, diametro);
        }
    }
}

function windowResized() { // p5 la esegue quando cambi la dimensione della finestra
    calcolaUnita(); // ricalcola l'unità con la nuova finestra
    let contenitore = document.getElementById('contenitore-puzzle'); // trova di nuovo il quadrato grigio
  let lato = contenitore.clientWidth; // legge la sua nuova larghezza
  resizeCanvas(lato, lato); // adatta il canvas e lo ridisegna
}