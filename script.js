import {
	colorToHex,
	hexToColor,
	lerpColors,
	normalizeColor,
} from './color-utils.js';

const ctx = document.querySelector('canvas').getContext('2d');

let time = 0;

const size = 0.2;

const width = 1000;
const height = 1000;

function t(x) {
	// return x * x * (3 - 2 * x);
	return x;
}

function render() {
	ctx.clearRect(0, 0, 1000, 1000);
	const circles = 8;

	const angle = 360 / circles;
	const speed = 0.1;

	for (let i = 1; i <= circles; i++) {
		ctx.beginPath();

		const x = Math.cos(((i * angle) / 180 - time * speed * 0.25) * Math.PI);
		const y = Math.sin(((i * angle) / 180 - time * speed * 0.25) * Math.PI);

		const circleSize = t(
			Math.max(0, Math.sin(time * speed + ((i * angle) / 180) * Math.PI)),
		);
		// const size = (i / circles) ** 2;

		ctx.fillStyle = 'coral';

		ctx.arc(
			width / 2 + x * size * 300,
			height / 2 + y * 300 * size,
			circleSize * 100 * size,
			0,
			2 * Math.PI,
		);
		ctx.fill();
	}
}

setInterval(() => {
	time++;
	render();
}, 16);
