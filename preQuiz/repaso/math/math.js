console.log(Math.random() * 7);

const randomNumber = (max) => {
	console.log(Math.floor(Math.random() * max));
};

randomNumber(7);

///////////////////

const randomNumbers = (min, max) => {
	console.log(Math.floor(Math.random() * (max - min) + min));
};

randomNumbers(15, 18);
