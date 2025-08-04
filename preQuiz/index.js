const palabraDesordenada = document.getElementById('palabra-desordenada');
const formulario = document.getElementById('formulario');
const inputText = document.getElementById('input-text');
const resultado = document.getElementById('resultado');
const intentosBuenos = document.getElementById('intentos-correctos');
const intentosMalos = document.getElementById('intentos-incorrectos');
const btnRandom = document.getElementById('random');

const palabras = ['arroz', 'leche', 'huevos', 'pollo', 'tocineta', 'gelatina'];
let palabraActual = '';
let contadorBueno = 0;
let contadorMalo = 0;

function randomWord() {
	let barajada = '';

	do {
		palabraActual = palabras[Math.floor(Math.random() * palabras.length)];
		console.log(palabraActual);
		const cambio1 = palabraActual.split('');
		const cambio2 = cambio1.sort(() => Math.random() - 0.5);

		barajada = cambio2.join('');
	} while (barajada === palabraActual);

	palabraDesordenada.innerHTML = barajada;
}

randomWord();

formulario.addEventListener('submit', (event) => {
	event.preventDefault();
	const textValue = inputText.value;

	if (textValue === palabraActual) {
		resultado.innerHTML = '🎉 Correcto!';
		contadorBueno++;
	} else {
		resultado.innerHTML = '❌ Inténtalo de nuevo!';
		contadorMalo++;
	}

	intentosBuenos.innerHTML = 'Intentos correctos: ' + contadorBueno;
	intentosMalos.innerHTML = 'Intentos incorrectos: ' + contadorMalo;
});

btnRandom.addEventListener('click', randomWord);
