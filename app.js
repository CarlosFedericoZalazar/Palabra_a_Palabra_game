const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

const textWord = document.getElementById("texto"); 

recognition.lang = "es-ES";
recognition.continuous = false;
let escuchando = false;
let segundos = 10;
let intervalo; 

// Creamos una variable para el temporizador
let timeoutReloj;
document.getElementById("btn-heard").addEventListener("click", () => {
  iniciarEscucha();
});

function iniciarEscucha() {
    if (escuchando) return;

    escuchando = true;
    segundos = 10;
    recognition.start();

    textWord.innerText = `Escuchando... restan ${segundos}!`;

    intervalo = setInterval(() => {
        segundos--;
        textWord.innerText = `Escuchando... restan ${segundos}!`;

        if (segundos === 0) {
            clearInterval(intervalo);
        }
    }, 1000);

    timeoutReloj = setTimeout(() => {
        recognition.stop();
        textWord.innerText = "Se acabó el tiempo.";
    }, 10000);
}

recognition.onresult = (event) => {
    clearTimeout(timeoutReloj); // cortamos el reloj
    clearInterval(intervalo);
    escuchando = false;
    const palabra = event.results[0][0].transcript;
    const processedWord = processWord(palabra);
    document.getElementById("texto").innerText = processedWord.toUpperCase();
};

recognition.onend = () => {
    clearInterval(intervalo);
    escuchando = false;   // 👈 por si se corta sin resultado
};
/**
 * @param {string} word
 */
function processWord(word){
    const arrayWord = word.split(" ");
    console.log(arrayWord);
    return arrayWord.length > 1 ? arrayWord[arrayWord.length -1] : arrayWord[0];
}
