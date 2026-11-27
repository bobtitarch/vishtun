
const images = [
    "1.png",
    "2.png",
    "3.png",
    "4.png"
];

const board = document.getElementById("board");

let cells = Array(64).fill(null);

function render() {
    board.innerHTML = "";

    cells.forEach((item, index) => {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.dataset.index = index;

        if (item !== null) {
            const img = document.createElement("img");
            img.src = "images/" + item;
            cell.appendChild(img);
        }

        board.appendChild(cell);
    });
}

let selected = null;

board.addEventListener("click", event => {
    const cell = event.target.closest(".cell");
    if (!cell) return;

    const index = Number(cell.dataset.index);

    if (selected === null) {
        if (cells[index] !== null) selected = index;
        return;
    }

    if (cells[index] === null) {
        cells[index] = cells[selected];
        cells[selected] = null;
    }

    selected = null;
    render();
});

function addObject() {
    const empty = cells
        .map((item, index) => item === null ? index : -1)
        .filter(index => index !== -1);

    if (!empty.length) return;

    const index = empty[Math.floor(Math.random() * empty.length)];
    cells[index] = images[0];

    render();
}

for (let i = 0; i < 8; i++) {
    addObject();
}
