//array bidimensionale che contiene le combinazioni possibili
//il primo colore corrisponde al pezzo sx e il secondo a quello a dx
let combinazioniLogo = [
  //verde
  ["verde", "giallo"],
  ["verde", "arancio"],
  ["verde", "viola"],
  ["verde", "azzurro"],
  ["verde", "rosa"],
  //giallo
  ["giallo", "arancio"],
  ["giallo", "viola"],
  ["giallo", "azzurro"],
  ["giallo", "rosa"],
  ["giallo", "verde"],
  //arancio
  ["arancio", "giallo"],
  ["arancio", "viola"],
  ["arancio", "fucsia"],
  ["arancio", "azzurro"],
  ["arancio", "rosa"],
  ["arancio", "verde"],
  //rosa
  ["rosa", "fucsia"],
  //fucsia
  ["fucsia", "giallo"],
  ["fucsia", "arancio"],
  ["fucsia", "viola"],
  ["fucsia", "azzurro"],
  ["fucsia", "rosa"],
  ["fucsia", "verde"],
  //viola
  ["viola", "giallo"],
  ["viola", "arancio"],
  ["viola", "azzurro"],
  ["viola", "rosa"],
  ["viola", "verde"],
  //azzurro
  ["azzurro", "fucsia"]
];

function cambiaLogo() {

  //salvo casualmente una combinazione presente nell'array 
  //calcolo il numero di elementi presenti nell'array, genero un numero casuale e poi lo arrotondo per difetto
  let indice = floor(random(combinazioniLogo.length));

  //recupero i due colori della combinazione casuale
  let primo = combinazioniLogo[indice][0];  //indice è il numero uscito casualmente
  let secondo = combinazioniLogo[indice][1];

  //recupero le due immagini attraverso l'id
  //seleziono un elemento html utilizzando un selettore css https://p5js.org/reference/p5/select/ 
  let immagine1 = select("#logoPezzo1");  //il # mi consente di selezionare un elemento tramite il suo id 
  let immagine2 = select("#logoPezzo2");

  //assegno gli svg alle immagini modificando il secondo parametro ovvero il percorso dell'immagine
  immagine1.attribute("src", "assets/" + primo + ".svg");
  immagine2.attribute("src", "assets/" + secondo + ".svg");

  //stabilisco quale pezzo deve stare sopra l'altro e par ciò uso un controllo
  if (secondo === "azzurro" || secondo === "verde" || secondo === "rosa") {
    //nel caso di questi pezzi il secondo lo posiziono davanti al primo
    immagine1.style("z-index", "1");  
    immagine2.style("z-index", "2");
  } else {
    immagine1.style("z-index", "2");
    immagine2.style("z-index", "1");
  }
  //ho utilizzato .attribute e .style perchè modifico gli elementi html piuttosto che disegnarli qui
}