let puzzle1, puzzle2, puzzle3, puzzle4, puzzle5, puzzle6;
let pezzi = [];  //array per applicare azioni a ciascun pezzo
let pezzoHover = null;  //servirà per ricordare su quale tessera sta il mouse

async function setup(){

    //genero una nuova combinazione di pezzi per il logo
    cambiaLogo();

    let canvas = createCanvas(windowWidth, windowHeight);
    canvas.position(0, 45);
    canvas.style("display", "block");
    frameRate(30);

    //fronte e retro delle sei tessere. creo un oggetto per ciascun pezzo di puzzle
    puzzle1 = {
        fronte: await loadImage("assets/facce-01.svg"),
        retro: await loadImage("assets/facce-01Retro.svg"),
        nome: "SOFIA\nD'AURIA", colore: "#54B8A0",
        area: [438, 469, 775, 801],  //servirà per capire le dimensioni entro cui il mouse sta sulla tessera
        ruoloX: 465, ruoloY: 555,  //posizione della scritta ruolo
        nomeX: 532, nomeY: 618,  //posizione scritta nome e cognome
        angolo: -8, ingrandimento: 1,  //inclinazione delle scritte e all'inizio ha una dimnsione normale
        opacitaRetro: 0  //all'inizio il retro è invisibile
    };

    puzzle2 = {
        fronte: await loadImage("assets/facce-02.svg"),
        retro: await loadImage("assets/facce-02Retro.svg"),
        nome: "BEATRICE\nZUILA\nMURATORI", colore: "#F6C543",
        area: [609, 451, 1019, 814],
        ruoloX: 760, ruoloY: 520,
        nomeX: 795, nomeY: 591,
        angolo: 0, ingrandimento: 1, opacitaRetro: 0
    };

    puzzle3 = {
        fronte: await loadImage("assets/facce-03.svg"),
        retro: await loadImage("assets/facce-03Retro.svg"),
        nome: "STELLA\nLUCREZIA\nNGOLONG", colore: "#EC612A",
        area: [968, 481, 1277, 805],
        ruoloX: 1020, ruoloY: 514,
        nomeX: 1040, nomeY: 588,
        angolo: 8, ingrandimento: 1, opacitaRetro: 0
    };

    puzzle4 = {
        fronte: await loadImage("assets/facce-04.svg"),
        retro: await loadImage("assets/facce-04Retro.svg"),
        nome: "LAURA\nPETRALIA", colore: "#F2A8DF",
        area: [425, 722, 735, 1064],
        ruoloX: 495, ruoloY: 776,
        nomeX: 509, nomeY: 859,
        angolo: 6, ingrandimento: 1, opacitaRetro: 0
    };

    puzzle5 = {
        fronte: await loadImage("assets/facce-05.svg"),
        retro: await loadImage("assets/facce-05Retro.svg"),
        nome: "GAIA\nRESTELLI", colore: "#EA336C",
        area: [689, 723, 1022, 1057],
        ruoloX: 750, ruoloY: 782,
        nomeX: 772, nomeY: 857,
        angolo: 0, ingrandimento: 1, opacitaRetro: 0
    };

    puzzle6 = {
        fronte: await loadImage("assets/facce-06.svg"),
        retro: await loadImage("assets/facce-06Retro.svg"),
        nome: "ELVIRA\nSANNINO", colore: "#8383F7",
        area: [965, 736, 1278, 1031],
        ruoloX: 989, ruoloY: 806,
        nomeX: 1058, nomeY: 858,
        angolo: -7, ingrandimento: 1, opacitaRetro: 0
    };

    //salvo nell'array l'ordine in cui i pezzi verranno disegnati
    pezzi = [puzzle3, puzzle2, puzzle1, puzzle6, puzzle4, puzzle5];
}


function draw(){
    background('#F1F1F1');

    textFont("Instrument Sans");
    textAlign(LEFT, TOP);
    noStroke();

    //titolo
    fill('#1E1E1E');
    textStyle(BOLD);
    textSize(40);
    textLeading(46);
    text("Sei persone, un unico progetto", 32, 40);

    //sottotitolo
    fill('#444444');
    textStyle(BOLDITALIC);
    textSize(28);
    text("Ogni pezzo di puzzle contribuisce all’insieme.", 32, 90);

    //testo
    textStyle(ITALIC);
    text("Come nelle reti di aiuto che abbiamo indagato, anche questo progetto nasce dalla collaborazione.", 32, 123);

    //posizioni e dimensioni dei puzzle
    let spostamentoX = width / 2 - 756;
    let spostamentoY = height / 2 - 430;

    //grandezza rispetto alle immagini svg importate
    let scalaPuzzle = 0.92;

    //dimensioni definitive per disegnare i pezzi
    let larghezzaPuzzle = 1696 * scalaPuzzle;
    let altezzaPuzzle = 1280 * scalaPuzzle;

    let xPuzzle = spostamentoX;

    //abbasso tutti i pezzi
    let yPuzzle = -240 + spostamentoY;

    for(let i = 0; i < pezzi.length; i++){  //assegno a ogni pezzo: coordinata x e y, larghezza e altezza
        pezzi[i].x = xPuzzle;
        pezzi[i].y = yPuzzle;
        pezzi[i].larghezza = larghezzaPuzzle;
        pezzi[i].altezza = altezzaPuzzle;
    }

    //il pezzo verde lo faccio un po' più largo e lo sposto più a sinistra
    puzzle1.x = xPuzzle - 115;
    puzzle1.y = yPuzzle - 18;
    puzzle1.larghezza = larghezzaPuzzle * 1.15;
    puzzle1.altezza = altezzaPuzzle * 1.03;


    //inizialmente nessun puzzle è selezionato
    pezzoHover = null;

    //controllo su quale pezzo si trova il mouse. imposto un ciclo però andando al contrario, ovvero decremento i, perchè se vado su un pezzo io voglio premere il pezzo che sta sopra e che quidi viene disegnato dopo
    for(let i = pezzi.length - 1; i >= 0; i--){

        let pezzo = pezzi[i];  //pezzo contiene uno dei sei pezzi

        let scalaX = pezzo.larghezza / 1696;  //servono per calcolare di quanto l'svg è stato ridimensionato
        let scalaY = pezzo.altezza / 1280;

        let a = pezzo.area;  //variabile che si salva l'area del puzzle

        if(mouseX >= pezzo.x + a[0] * scalaX &&  //controllo che il mouse si trovi a destra del bordo sinistro
           mouseX <= pezzo.x + a[2] * scalaX &&  //controllo che il mouse si trovi a sinistra del bordo destro
           mouseY >= pezzo.y + a[1] * scalaY &&  //controllo che il mouse si trovi sotto il bordo superiore
           mouseY <= pezzo.y + a[3] * scalaY){  //controllo che il mouse si trovi sopra il bordo inferiore

            pezzoHover = pezzo;  //memorizzo il pezzo che si trova sotto il cursore
            break;
        }
    }

    //prima il pezzo si ingrandisce, poi mostra il retro
    for(let i = 0; i < pezzi.length; i++){

        let pezzo = pezzi[i];  //pezzo contiene uno dei sei pezzi
        let obiettivo = 1;  //dimensione base del pezzo

        //controllo se il mouse è sopra il pezzo, se sì si ingrandisce un po' il pezzo
        if(pezzo == pezzoHover){
            //il verde si ingrandisce un po' meno
            if(pezzo == puzzle1){
                obiettivo = 1.05;
            } else {
                obiettivo = 1.08;
            }
        }

        //calcolo la differenza tra l'ingrandimento che desidero e quello attuale del pezzo, moltiplico per 0.16, aggiungo all'ingrandimento attuale
        pezzo.ingrandimento = pezzo.ingrandimento + (obiettivo - pezzo.ingrandimento) * 0.16;

        //inizio la dissolvenza dopo un piccolo ingrandimento
        let sogliaRetro = 1.025;
        if(pezzo === puzzle1){  //il pezzo verde lo tratto in modo diverso
            sogliaRetro = 1.015;
        }
        //aumento o diminuisco gradualmente la visibilità del retro
        if(pezzo === pezzoHover && pezzo.ingrandimento > sogliaRetro){
            pezzo.opacitaRetro = min(255, pezzo.opacitaRetro + 18);  //aumento l'oipacità di 18 a ogni fotogramma 
        } else {
            pezzo.opacitaRetro = max(0, pezzo.opacitaRetro - 18);  //diminuisco l'opacità di 18
        }
    }

    //prima disegno tutti i pezzi non selezionati
    for(let i = 0; i < pezzi.length; i++){
        //controllo che il pezzo non sia selezionato, che il retro sia invisibile e che abbia raggiunto le dimensioni originali
        if(pezzi[i] != pezzoHover && pezzi[i].opacitaRetro == 0 && pezzi[i].ingrandimento <= 1.003){
            disegnaPezzo(pezzi[i]);
        }
    }

    //poi disegno quelli che stanno tornando alla forma base perchè stanno terminando l'animazione
    for(let i = 0; i < pezzi.length; i++){
        //pezzi che non hanno il mouse sopra, ma stanno ancora tornando alla condiione iniziale
        if(pezzi[i] != pezzoHover && (pezzi[i].opacitaRetro > 0 || pezzi[i].ingrandimento > 1.003)){
            disegnaPezzo(pezzi[i]);
        }
    }

    //il pezzo selezionato lo disegno sopra a tutti
    if(pezzoHover !== null){
        disegnaPezzo(pezzoHover);
        cursor('pointer');  //modifico l'aspetto del cursore del mouse
    } else {
        cursor('default');
    }

    //scritta in basso a destra
    textAlign(LEFT, TOP);
    textStyle(NORMAL);
    textSize(18);
    fill('#444444');

    let yTestiBasso = height - 100;

    let testoDestra = " sulle tessere per conoscere il team!";
    let xTestoDestra = width - 30 - textWidth(testoDestra);

    text(testoDestra, xTestoDestra, yTestiBasso);

    textStyle(BOLD);
    text(
        "Passa il mouse",
        xTestoDestra - textWidth("Passa il mouse"),
        yTestiBasso
    );
}


//funzione per disegnare ogni singolo puzzle
function disegnaPezzo(pezzo){

    //mi servono per calcolare di quanto è stato ingrandito/rimpicciolito il pezzo rispetto all'svg
    let scalaX = pezzo.larghezza / 1696;
    let scalaY = pezzo.altezza / 1280;

    //salvo in una variabile l'array che contiene le coordinate dell'area del pezzo
    let a = pezzo.area;

    //trovo il centro di ogni pezzo
    //(a[0] + a[2]) / 2 calcolo il punto medio tra il bordo sinistro e quello destro
    //* scalaX adatto la coordinata alle dimensioni del pezzo
    //infine pezzo.x +  aggiungo la posizione orizzontale dell'immagine
    let centroX = pezzo.x + (a[0] + a[2]) / 2 * scalaX;
    let centroY = pezzo.y + (a[1] + a[3]) / 2 * scalaY;

    push();

    //sposto l'origine nel centro appena trovato
    translate(centroX, centroY);

    //ingrandisco il pezzo
    scale(pezzo.ingrandimento);

    //aggiungo l'ombra in modo graduale al pezzo quando il mouse si trova su di esso
    //calcolo di quanto il pezzo si è ingrandito rispetto alla dimensione iniziale
    //faccio in modo che l'ombra raggiunga la sua max intnsità quando il pezzo si è ingrandito del 4%
    //impedisco che il risultato superi 1
    let intensitaOmbra = min(1, (pezzo.ingrandimento - 1) / 0.04);
    drawingContext.shadowBlur = 18 * intensitaOmbra;
    drawingContext.shadowOffsetY = 8 * intensitaOmbra;

    //calcolo la trasparenza delle due immagini e delle scritte
    let avanzamento = pezzo.opacitaRetro / 255;  //divido per 255 perchè .globalAlpha accetta valori tra 0 e 1 
    let opacitaFronte = min(1, (1 - avanzamento) * 2);  //quando avanamento aumenta il risultato diminuisce, x2 per far rimanere il fronte opaco durante metà animazione
    let opacitaRetro = min(1, avanzamento * 2);  //all'aumentare di avanzamento la visibilità aumenta
    let opacitaTesto = max(0, (avanzamento - 0.6) / 0.4);  //la scritta deve comparire quando l'animazione è al 60%

    //variabili che salvano dove disegnare l'immagine e quali dimensioni ha
    let xImmagine = pezzo.x;
    let yImmagine = pezzo.y;
    let larghezzaImmagine = pezzo.larghezza;
    let altezzaImmagine = pezzo.altezza;

    //il retro del pezzo verde lo devo rappresentare più compatto
    if(pezzo === puzzle1){
        larghezzaImmagine = pezzo.larghezza * 0.82;  //larghezza diventa 82% di quella iniziale
        altezzaImmagine = pezzo.altezza * 0.93;  //altezza 93%

        //dopo averlo ristretto lo sposto per mantenerlo allineato con gli altri pezzi
        xImmagine = pezzo.x + (pezzo.larghezza - larghezzaImmagine) * 748 / 1696;
        yImmagine = pezzo.y + (pezzo.altezza - altezzaImmagine) * 469 / 1280 + 8;
    }

    //quando il mouse si trova sul pezzo
    if(pezzo === pezzoHover && avanzamento > 0){
        //disegno il retro completamente visibile
        drawingContext.globalAlpha = 1;
        drawingContext.shadowColor = "rgba(0, 0, 0, 0.18)";

        image(
            pezzo.retro,
            xImmagine - centroX,
            yImmagine - centroY,
            larghezzaImmagine,
            altezzaImmagine
        );

        //elimino le ombre
        drawingContext.shadowBlur = 0;
        drawingContext.shadowOffsetY = 0;
        drawingContext.shadowColor = "transparent";

        //disegno il fronte che scompare gradualmente fino al 60%
        drawingContext.globalAlpha = max(0, 1 - avanzamento / 0.6);
        image(
            pezzo.fronte,
            pezzo.x - centroX,
            pezzo.y - centroY,
            pezzo.larghezza,
            pezzo.altezza
        );
    } else {
        //disegno il fronte che scompare gradualmente
        if(opacitaFronte > 0){

            drawingContext.globalAlpha = opacitaFronte;
            drawingContext.shadowColor = "rgba(0, 0, 0, " + 0.18 * (1 - avanzamento) + ")";
            image(
                pezzo.fronte,
                pezzo.x - centroX,  //Sottraggo centroX perché prima ho usato translate()
                pezzo.y - centroY,
                pezzo.larghezza,
                pezzo.altezza
            );
        }
        //il fronte torna gradualmente visibile mentre il retro scompare 
        if(opacitaRetro > 0){
            drawingContext.globalAlpha = opacitaRetro;
            drawingContext.shadowColor = "rgba(0, 0, 0, " + 0.18 * avanzamento + ")";
            image(
                pezzo.retro,
                xImmagine - centroX,
                yImmagine - centroY,
                larghezzaImmagine,
                altezzaImmagine
            );
        }
    }
    //imposto l'opacità normale
    drawingContext.globalAlpha = 1;
    //rimuovo ombre
    drawingContext.shadowBlur = 0;
    drawingContext.shadowOffsetY = 0;

    //scrivo ruolo, nome e cognome sul retro del pezzo
    if(opacitaTesto > 0){
        //scritte diventano sempre più visibili
        drawingContext.globalAlpha = opacitaTesto;
        let scalaTestoX = larghezzaImmagine / 1696;
        let scalaTestoY = altezzaImmagine / 1280;

        fill(pezzo.colore);
        noStroke();
        textStyle(BOLD);
        textSize(27);
        textAlign(LEFT, TOP);

        push();

        //sposto l'origine delle coordinate nel punto in cui voglio scrivere
        translate(
            xImmagine - centroX + pezzo.ruoloX * scalaTestoX,
            yImmagine - centroY + pezzo.ruoloY * scalaTestoY
        );
        //ruoto la scritta
        rotate(radians(pezzo.angolo));
        //scritta RUOLO
        text("Ruolo", 0, 0);

        pop();

        push();

        translate(
            xImmagine - centroX + pezzo.nomeX * scalaTestoX,
            yImmagine - centroY + pezzo.nomeY * scalaTestoY
        );
        rotate(radians(pezzo.angolo));
        //nome e cognome
        textLeading(30);
        text(pezzo.nome, 0, 0);

        pop();
    }

    drawingContext.globalAlpha = 1;

    pop();
}