const nombresMascotas = ['Amapola', 'Chloe', 'Miranda', 'Venus', 'Constantino', 'Donatello'];
const mascotasEdades = [3, 11, 10, 9, 5, 8];

nombresMascotas.sort((itemA, itemB) => {
	return itemA.localeCompare(itemB);
});
mascotasEdades.sort((itemA, itemB) => {
	return itemA - itemB;
});
console.log(nombresMascotas);
console.log(mascotasEdades);
