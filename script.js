let currentPlayer = "X";

const winPatterns = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

// Load saved game when page opens
window.onload = function () {
  let savedBoard = JSON.parse(localStorage.getItem("board"));

  if (savedBoard) {
    document.querySelectorAll(".cell").forEach((cell, i) => {
      cell.innerHTML = savedBoard[i];
    });
  }

  // Show current player on load
  document.getElementById("player").innerText = currentPlayer;
};

// When player clicks a cell
function play(cell) {
  if (cell.innerHTML !== "") return;

  cell.innerHTML = currentPlayer;

  checkWinner();

  // Change player
  currentPlayer = currentPlayer === "X" ? "O" : "X";

  // Update UI
  document.getElementById("player").innerText = currentPlayer;

  saveGame();
}

// Check winner
function checkWinner() {
  let cells = document.querySelectorAll(".cell");
  let board = [];

  cells.forEach(cell => board.push(cell.innerHTML));

  for (let pattern of winPatterns) {
    let [a,b,c] = pattern;

    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      document.getElementById("status").innerText =
        board[a] + " Wins!";
    }
  }
}

// Save game state
function saveGame() {
  let board = [];
  document.querySelectorAll(".cell").forEach(c => {
    board.push(c.innerHTML);
  });

  localStorage.setItem("board", JSON.stringify(board));
}

// Reset game
function resetGame() {
  document.querySelectorAll(".cell").forEach(c => c.innerHTML = "");
  document.getElementById("status").innerText = "";
  localStorage.removeItem("board");

  currentPlayer = "X";

  // Reset player display
  document.getElementById("player").innerText = currentPlayer;
}