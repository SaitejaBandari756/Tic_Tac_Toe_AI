# Tic-Tac-Toe AI

An interactive Tic-Tac-Toe game built with React, featuring local multiplayer and an AI opponent powered by the Minimax algorithm.

## Features

- **Local Multiplayer:** Play against another person on the same device.
- **AI Opponent:** Challenge an AI that uses the Minimax algorithm to evaluate possible moves.
- **Player Selection:** Choose whether you or the computer makes the first move.
- **Game State Management:** Tracks the board, current player, and game status.
- **Win and Draw Detection:** Automatically identifies winning combinations and draws.
- **Scoreboard:** Keeps track of player wins and draws.
- **Responsive Interface:** Play through an interactive browser-based interface.

## Tech Stack

- React
- JavaScript
- Vite
- CSS
- Minimax Algorithm

## Project Structure

```text
Tic-Tac-Toe-AI/
│
├── Game/
│   ├── public/
│   ├── src/
│   │   ├── ai.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

```bash
git clone https://github.com/SaitejaBandari756/Tic_Tac_Toe_AI
```

2. Navigate to the frontend directory:

```bash
cd Tic-Tac-Toe-AI/Game
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal to play the game.

## AI Implementation

The computer opponent uses the **Minimax algorithm**, a recursive decision-making algorithm that evaluates possible future game states to select an optimal move.

The AI:
- Evaluates available moves.
- Simulates possible game outcomes.
- Assigns scores to winning, losing, and draw states.
- Selects the move with the best possible outcome.

## Game Rules

- The game is played on a 3 × 3 grid.
- Players take turns placing X and O.
- The first player to align three symbols horizontally, vertically, or diagonally wins.
- If all cells are occupied without a winner, the game ends in a draw.

## Future Improvements

- Difficulty levels for the AI.
- Game statistics and match history.
- Online multiplayer support.
