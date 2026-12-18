
import { useEffect, useState } from "react";
import {
  checkWinner,
  isDraw,
  findBestMove
} from "./ai";
import "./App.css";

const emptyBoard = () => Array(9).fill(null);

function App() {
  const [screen, setScreen] = useState("home");
  const [mode, setMode] = useState(null);
  const [starter, setStarter] = useState("X");

  const [board, setBoard] = useState(emptyBoard);
  const [turn, setTurn] = useState("X");
  const [result, setResult] = useState(null);

  const [scores, setScores] = useState({
    X: 0,
    O: 0,
    draws: 0
  });

  const [round, setRound] = useState(1);

  const isComputerTurn =
    mode === "computer" && turn === "O" && !result;

  function startGame(selectedMode, firstPlayer = "X") {
    setMode(selectedMode);
    setStarter(firstPlayer);
    setBoard(emptyBoard());
    setTurn(firstPlayer);
    setResult(null);
    setScores({ X: 0, O: 0, draws: 0 });
    setRound(1);
    setScreen("game");
  }

  function finishGame(nextBoard) {
    const winner = checkWinner(nextBoard);

    if (winner) {
      setResult(winner);

      setScores(prev => ({
        ...prev,
        [winner]: prev[winner] + 1
      }));

      return true;
    }

    if (isDraw(nextBoard)) {
      setResult("draw");

      setScores(prev => ({
        ...prev,
        draws: prev.draws + 1
      }));

      return true;
    }

    return false;
  }

  function makeMove(index) {
    if (
      result ||
      board[index] !== null ||
      isComputerTurn
    ) {
      return;
    }

    const nextBoard = [...board];
    nextBoard[index] = turn;

    setBoard(nextBoard);

    if (!finishGame(nextBoard)) {
      setTurn(turn === "X" ? "O" : "X");
    }
  }

  // Computer automatically plays after the human
  // or starts automatically if selected first.
  useEffect(() => {
    if (!isComputerTurn) return;

    const timer = setTimeout(() => {
      const move = findBestMove(board);

      if (move === null) return;

      const nextBoard = [...board];
      nextBoard[move] = "O";

      setBoard(nextBoard);

      const winner = checkWinner(nextBoard);

      if (winner) {
        setResult(winner);

        setScores(prev => ({
          ...prev,
          O: prev.O + 1
        }));
      } else if (isDraw(nextBoard)) {
        setResult("draw");

        setScores(prev => ({
          ...prev,
          draws: prev.draws + 1
        }));
      } else {
        setTurn("X");
      }
    }, 550);

    return () => clearTimeout(timer);
  }, [board, turn, result, mode, isComputerTurn]);

  function newRound() {
    const nextStarter = mode === "local" ? "X" : starter;

    setBoard(emptyBoard());
    setTurn(nextStarter);
    setResult(null);
    setRound(prev => prev + 1);
  }

  function backToMenu() {
    setScreen("home");
    setMode(null);
    setResult(null);
    setBoard(emptyBoard());
  }

  function resetScores() {
    setScores({ X: 0, O: 0, draws: 0 });
    newRound();
  }

  if (screen === "home") {
    return (
      <main className="app">
        <section className="home-card">
          <div className="brand-icon">✕ <span>○</span></div>

          <p className="eyebrow">THE ULTIMATE STRATEGY GAME</p>

          <h1>TIC TAC TOE</h1>

          <p className="subtitle">
            Challenge your friends or test your skills
            against artificial intelligence.
          </p>

          <div className="mode-grid">
            <button
              className="mode-card"
              onClick={() => startGame("local")}
            >
              <span className="mode-icon">♟</span>
              <h2>Local Multiplayer</h2>
              <p>Two players. One board. Take turns.</p>
              <span className="mode-action">
                PLAY LOCALLY →
              </span>
            </button>

            <button
              className="mode-card ai-card"
              onClick={() => setScreen("setup")}
            >
              <span className="mode-icon">◈</span>
              <h2>Play Against AI</h2>
              <p>Challenge an intelligent computer opponent.</p>
              <span className="mode-action">
                CHALLENGE AI →
              </span>
            </button>
          </div>
        </section>
      </main>
    );
  }

  if (screen === "setup") {
    return (
      <main className="app">
        <section className="setup-card">
          <button className="back-button" onClick={backToMenu}>
            ← Back
          </button>

          <p className="eyebrow">GAME CONFIGURATION</p>
          <h1>Who goes first?</h1>

          <p className="subtitle">
            Choose who makes the opening move.
          </p>

          <div className="starter-grid">
            <button
              className={`starter-card ${starter === "X" ? "selected" : ""}`}
              onClick={() => setStarter("X")}
            >
              <span className="big-symbol x-symbol">X</span>
              <h2>You</h2>
              <p>Human player</p>
              <span className="selection">
                {starter === "X" ? "✓ SELECTED" : "SELECT"}
              </span>
            </button>

            <button
              className={`starter-card ${starter === "O" ? "selected" : ""}`}
              onClick={() => setStarter("O")}
            >
              <span className="big-symbol o-symbol">O</span>
              <h2>Computer</h2>
              <p>AI opponent</p>
              <span className="selection">
                {starter === "O" ? "✓ SELECTED" : "SELECT"}
              </span>
            </button>
          </div>

          <button
            className="primary-button"
            onClick={() => startGame("computer", starter)}
          >
            START GAME →
          </button>
        </section>
      </main>
    );
  }

  const turnName =
    mode === "local"
      ? turn === "X" ? "PLAYER 1'S TURN" : "PLAYER 2'S TURN"
      : turn === "X" ? "YOUR TURN" : "COMPUTER THINKING...";

  let resultText = "";

  if (result === "draw") {
    resultText = "IT'S A DRAW!";
  } else if (result === "X") {
    resultText = mode === "local" ? "PLAYER 1 WINS!" : "YOU WIN!";
  } else if (result === "O") {
    resultText = mode === "local" ? "PLAYER 2 WINS!" : "COMPUTER WINS!";
  }

  return (
    <main className="app">
      <section className="game-container">

        <header className="game-header">
          <button className="back-button" onClick={backToMenu}>
            ← Menu
          </button>

          <div className="game-title">
            <h1>TIC TAC TOE</h1>
            <p>{mode === "local" ? "LOCAL MULTIPLAYER" : "AI CHALLENGE"}</p>
          </div>

          <div className="round-label">
            ROUND {round}
          </div>
        </header>

        <section className="scoreboard">
          <div className={`score-item ${turn === "X" && !result ? "active" : ""}`}>
            <span className="score-symbol x-symbol">X</span>
            <span>{mode === "local" ? "PLAYER 1" : "YOU"}</span>
            <strong>{scores.X}</strong>
          </div>

          <div className="draw-score">
            <span>DRAWS</span>
            <strong>{scores.draws}</strong>
          </div>

          <div className={`score-item ${turn === "O" && !result ? "active" : ""}`}>
            <span className="score-symbol o-symbol">O</span>
            <span>{mode === "local" ? "PLAYER 2" : "COMPUTER"}</span>
            <strong>{scores.O}</strong>
          </div>
        </section>

        <div className={`turn-indicator ${result ? "finished" : ""}`}>
          {result ? resultText : turnName}
        </div>

        <section className="board">
          {board.map((cell, index) => (
            <button
              key={index}
              className={`cell ${
                cell === "X" ? "x-cell" :
                cell === "O" ? "o-cell" : ""
              }`}
              onClick={() => makeMove(index)}
              disabled={
                !!result ||
                !!cell ||
                isComputerTurn
              }
              aria-label={`Square ${index + 1}${cell ? `, ${cell}` : ", empty"}`}
            >
              {cell}
            </button>
          ))}
        </section>

        <div className="game-controls">
          <button className="primary-button" onClick={newRound}>
            ↻ NEW ROUND
          </button>

          <button className="secondary-button" onClick={resetScores}>
            RESET SCORES
          </button>
        </div>

        <p className="footer-note">
          {mode === "computer"
            ? `YOU: X  •  AI: O  •  ${starter === "X" ? "YOU STARTED" : "AI STARTED"}`
            : "PLAYER 1: X  •  PLAYER 2: O"}
        </p>
      </section>
    </main>
  );
}

export default App;
