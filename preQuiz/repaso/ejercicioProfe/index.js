const palabras = ['pedro', 'carmen', 'alejandra', 'camilo', 'luis', 'daniela', 'sofia', 'freddy'];

const form = document.getElementById('form-game');
const inputLetra = document.getElementById('input-letra');
const intentosMalos = document.getElementById('intentos-malos');
const resultado = document.getElementById('resultado');
const palabraOcultaJuego = document.getElementById('palabra-oculta');
const mensaje = document.getElementById('mensaje-final');

let contadorMalo = 0;
let palabraActual = '';
let letrasPalabra = [];
let palabraAdivinada = [];

function randomLetra() {
	palabraActual = palabras[Math.floor(Math.random() * palabras.length)];
	console.log(palabraActual);

	letrasPalabra = palabraActual.split('');
	palabraAdivinada = Array(letrasPalabra.length).fill('_');

	palabraOcultaJuego.innerHTML = palabraAdivinada.join(' ');
}

form.addEventListener('submit', (event) => {
	event.preventDefault();
	const letra = inputLetra.value.toLowerCase();

	let acierto = false;

	if (letrasPalabra.includes(letra)) {
		letrasPalabra.forEach((l, index) => {
			if (l === letra) {
				palabraAdivinada[index] = letra;
				acierto = true;
			}
		});
		resultado.innerHTML = 'Bien :D';
	} else {
		contadorMalo++;
		resultado.innerHTML = 'Malo :(';
	}

	palabraOcultaJuego.innerHTML = palabraAdivinada.join(' ');
	intentosMalos.innerHTML = 'Errores: ' + contadorMalo;
	inputLetra.value = '';

	if (contadorMalo >= 6) {
		mensaje.innerHTML = `💀 ¡Perdiste! La palabra era: ${palabraActual}`;
		inputLetra.disabled = true;
	}

	if (palabraAdivinada.join('') === letrasPalabra.join('')) {
		resultado.innerHTML = '🎉 ¡Ganaste!';
		inputLetra.disabled = true;
	}
});

randomLetra();
