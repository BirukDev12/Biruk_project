const cells = document.querySelectorAll(".game-cell");
const gameStatus = document.getElementById("gameStatus");
const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");
const newGameBtn = document.getElementById("newGameBtn");
const resetBtn = document.getElementById("resetBtn");

let currentPlayer = "X";
let gameActive = true;
let board = ["", "", "", "", "", "", "", "", ""];

let scores = {
  X: 0,
  O: 0,
};

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

cells.forEach((cell) => {
  cell.addEventListener("click", () => {
    const index = Number(cell.dataset.index);

    if (!gameActive || board[index] !== "") {
      return;
    }

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer === "X" ? "x-mark" : "o-mark");

    checkWinner();
  });
});

function checkWinner() {
  let winningCombination = null;

  for (const combination of winningCombinations) {
    const [a, b, c] = combination;

    if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
      winningCombination = combination;
      break;
    }
  }

  if (winningCombination) {
    gameActive = false;
    winningCombination.forEach((index) => {
      cells[index].classList.add("winner");
    });

    scores[currentPlayer]++;
    updateScores();

    gameStatus.textContent = `Player ${currentPlayer} Wins!`;
    return;
  }

  if (!board.includes("")) {
    gameActive = false;
    gameStatus.textContent = "It's a Draw!";
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  gameStatus.textContent = `Player ${currentPlayer}'s Turn`;
}

function updateScores() {
  scoreX.textContent = scores.X;
  scoreO.textContent = scores.O;
}

function newGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("x-mark", "o-mark", "winner");
  });

  gameStatus.textContent = "Player X's Turn";
}

function resetScores() {
  scores.X = 0;
  scores.O = 0;

  updateScores();
  newGame();
}

newGameBtn.addEventListener("click", newGame);
resetBtn.addEventListener("click", resetScores);

updateScores();
