const landing = document.getElementById('landing');
const game = document.getElementById('game');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const cells = document.querySelectorAll('.cell');
const message = document.getElementById('message');
const scoreX = document.getElementById('scoreX');
const scoreO = document.getElementById('scoreO');
const scoreDraw = document.getElementById('scoreDraw');

let currentPlayer = 'X';
let board = ["", "", "", "", "", "", "", "", ""];
let scores = { X: 0, O: 0, Draw: 0 };
let gameActive = true;

const winningCombinations = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // columns
    [0,4,8],[2,4,6]          // diagonals
];

startBtn.addEventListener('click', () => {
    landing.classList.add('hidden');
    game.classList.remove('hidden');
});

cells.forEach(cell => {
    cell.addEventListener('click', () => {
        const index = cell.getAttribute('data-index');
        if (board[index] !== "" || !gameActive) return;

        board[index] = currentPlayer;
        cell.textContent = currentPlayer;

        if (checkWin()) {
            message.textContent = `Player ${currentPlayer} Wins!`;
            scores[currentPlayer]++;
            updateScore();
            gameActive = false;
        } else if (board.every(cell => cell !== "")) {
            message.textContent = "It's a Draw!";
            scores.Draw++;
            updateScore();
            gameActive = false;
        } else {
            currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
            message.textContent = `Player ${currentPlayer}'s turn`;
        }
    });
});

function checkWin() {
    let won = false;
    winningCombinations.forEach(combination => {
        const [a, b, c] = combination;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            cells[a].classList.add('winner');
            cells[b].classList.add('winner');
            cells[c].classList.add('winner');
            won = true;
        }
    });
    return won;
}

function updateScore() {
    scoreX.textContent = scores.X;
    scoreO.textContent = scores.O;
    scoreDraw.textContent = scores.Draw;
}

resetBtn.addEventListener('click', () => {
    board = ["", "", "", "", "", "", "", "", ""];
    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove('winner');
    });
    currentPlayer = 'X';
    message.textContent = `Player ${currentPlayer}'s turn`;
    gameActive = true;
});
