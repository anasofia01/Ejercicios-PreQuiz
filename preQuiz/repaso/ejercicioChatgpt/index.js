const words = [
	{ hint: "Animal que dice 'miau'", answer: 'gato' },
	{ hint: "Animal que dice 'guau'", answer: 'perro' },
	{ hint: 'Color del cielo sin nubes', answer: 'azul' },
	{ hint: 'Color de las hojas de un arbol', answer: 'verde' },
	{ hint: 'Lo usas para escribir en papel', answer: 'lápiz' },
	{ hint: 'Lo usas para escribir en un tablero', answer: 'marcador' },
];

const palabraAdivinar = document.getElementById('pista');
const formulario = document.getElementById('form-game');
const inputText = document.getElementById('input-text');
const btnPista = document.getElementById('new-pista');
const resultado = document.getElementById('resultado');
const intentosBuenos = document.getElementById('buenos');
const intentosMalos = document.getElementById('malos');

let contadorBueno = 0;
let contadorMalo = 0;
let palabraActual = '';

function randomPista() {
	palabraActual = words[Math.floor(Math.random() * words.length)];
	console.log(palabraActual);

	palabraAdivinar.innerHTML = 'Pista: ' + palabraActual.hint;
	inputText.value = '';
}

randomPista();

formulario.addEventListener('submit', (event) => {
	event.preventDefault();
	const inputValue = inputText.value;

	if (inputValue === palabraActual.answer) {
		resultado.innerHTML = '✅ ¡Bien hecho!';
		contadorBueno++;
	} else {
		resultado.innerHTML = '❌ ¡Sigue intentando!';
		contadorMalo++;
	}

	intentosBuenos.innerHTML = contadorBueno;
	intentosMalos.innerHTML = contadorMalo;
});

btnPista.addEventListener('click', randomPista);
