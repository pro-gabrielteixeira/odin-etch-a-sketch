const container = document.querySelector('#container');
const btn = document.querySelector('#prompt-button');

function generateGrid(size = 16) {
	for (let i = 0; i < size; i++) {
		const grid = document.createElement('div');
		grid.setAttribute('class', 'grid-container') 
		for (let j = 0; j < size; j++) {
			const gridChild = document.createElement('div');
			gridChild.setAttribute('class', 'grid');
			grid.appendChild(gridChild);
		}
		container.appendChild(grid);
	}
}

function renderGrid(size) {
	const mygrid = document.querySelectorAll('.grid-container');
	for (let grid of mygrid) grid.remove();
	generateGrid(size);
}

generateGrid();

container.addEventListener('mouseover', (e) => {
	const target = e.target;
	if (target.matches('.grid')) {
		target.style.backgroundColor = 'black';
	}
})

btn.addEventListener('click', () => {
	const newSize = Number(prompt("What's the new size? Enter a number between 2 and 100", 36));
	if (!Number.isNaN(newSize) && newSize <= 100 && newSize >= 2) 
		renderGrid(newSize);
})


