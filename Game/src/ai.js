
export function checkWinner(board) {
  const combinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [a, b, c] of combinations) {
    if (
      board[a] &&
      board[a] === board[b] &&
      board[b] === board[c]
    ) {
      return board[a];
    }
  }

  return null;
}

export function isDraw(board) {
  return !checkWinner(board) &&
    board.every((cell) => cell !== null);
}

function minimax(board, isMaximizing, depth) {
  const winner = checkWinner(board);

  if (winner === "O") return 10 - depth;
  if (winner === "X") return depth - 10;

  if (board.every((cell) => cell !== null)) {
    return 0;
  }

  if (isMaximizing) {
    let bestScore = -Infinity;

    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = "O";

        const score = minimax(board, false, depth + 1);

        board[i] = null;

        bestScore = Math.max(bestScore, score);
      }
    }

    return bestScore;
  }

  let bestScore = Infinity;

  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      board[i] = "X";

      const score = minimax(board, true, depth + 1);

      board[i] = null;

      bestScore = Math.min(bestScore, score);
    }
  }

  return bestScore;
}

export function findBestMove(board) {
  let bestScore = -Infinity;
  let bestMove = null;

  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      const simulatedBoard = [...board];

      simulatedBoard[i] = "O";

      const score = minimax(
        simulatedBoard,
        false,
        1
      );

      if (score > bestScore) {
        bestScore = score;
        bestMove = i;
      }
    }
  }

  return bestMove;
}
