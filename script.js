const cells = document.querySelectorAll(".cell");
const resultText = document.getElementById("result");

let currentPlayer = "X";
let gameActive = true;
let moveCount = 0;

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

function makeMove(index) {
    if (!gameActive || cells[index].textContent !== "") return;

    cells[index].textContent = currentPlayer;
    cells[index].classList.add(currentPlayer === "X" ? "x" : "o");
    moveCount++;

    if (checkWinner()) {
        showWinner(currentPlayer);
        gameActive = false;
        return;
    }

    if (moveCount === 9) {
        showDraw();
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function checkWinner() {
    return winPatterns.some(pattern => {
        const [a, b, c] = pattern;
        if (
            cells[a].textContent === currentPlayer &&
            cells[b].textContent === currentPlayer &&
            cells[c].textContent === currentPlayer
        ) {
            highlightWin(pattern);
            return true;
        }
        return false;
    });
}

function highlightWin(pattern) {
    pattern.forEach(i => cells[i].classList.add("win"));
}

function showWinner(player) {
    resultText.textContent = `🎬 Player ${player} Wins!`;
    resultText.className = `result-text win-${player.toLowerCase()}`;
}

function showDraw() {
    resultText.textContent = "🎥 It's a Draw!";
    resultText.className = "result-text draw";
}

function resetGame() {
    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("x", "o", "win");
    });
    currentPlayer = "X";
    gameActive = true;
    moveCount = 0;
    resultText.textContent = "";
    resultText.className = "result-text";
}
