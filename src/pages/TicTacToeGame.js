import React, { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import Board from '../components/Board';
import '../App.css';

// ============================================
// UTILITY: Calculate game status
// ============================================

/**
 * Determines if there is a winner on the board.
 * Returns an object with the winner ('X' or 'O') and the
 * array of winning square indices, or null if no winner.
 */
const calculateWinner = (squares) => {
  const lines = [
    [0, 1, 2], // top row
    [3, 4, 5], // middle row
    [6, 7, 8], // bottom row
    [0, 3, 6], // left column
    [1, 4, 7], // middle column
    [2, 5, 8], // right column
    [0, 4, 8], // main diagonal
    [2, 4, 6], // anti-diagonal
  ];

  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
};

/**
 * Returns true when all nine squares are filled and there is no winner.
 */
const isBoardFull = (squares) => squares.every((square) => square !== null);

// ============================================
// TIC-TAC-TOE GAME COMPONENT
// ============================================

function TicTacToeGame() {
  const { isDarkMode, toggleTheme } = useTheme();

  // ---- State ----
  const [history, setHistory] = useState([
    { squares: Array(9).fill(null), moveIndex: null },
  ]);
  const [stepNumber, setStepNumber] = useState(0);
  const [xIsNext, setXIsNext] = useState(true);

  // ---- Derived data ----
  const current = history[stepNumber];
  const winnerInfo = calculateWinner(current.squares);
  const winner = winnerInfo ? winnerInfo.winner : null;
  const winningLine = winnerInfo ? winnerInfo.line : [];
  const draw = !winner && isBoardFull(current.squares);
  const gameOver = !!winner || draw;

  // Current player label
  const currentPlayer = xIsNext ? 'X' : 'O';

  // Status message
  let statusMessage;
  if (winner) {
    statusMessage = `🏆 Winner: ${winner}`;
  } else if (draw) {
    statusMessage = '🤝 It\'s a Draw!';
  } else {
    statusMessage = `Player Turn: ${currentPlayer}`;
  }

  // ---- Handlers ----

  /**
   * Called when a square is clicked.
   * Updates history, step number, and turn indicator.
   */
  const handleSquareClick = useCallback(
    (index) => {
      // Ignore click if square already filled or game is over
      if (current.squares[index] || gameOver) return;

      const newSquares = [...current.squares];
      newSquares[index] = currentPlayer;

      // Append new state to history (discard any "future" if we had rewound)
      const newHistory = history.slice(0, stepNumber + 1);
      newHistory.push({ squares: newSquares, moveIndex: index });

      setHistory(newHistory);
      setStepNumber(newHistory.length - 1);
      setXIsNext(!xIsNext);
    },
    [current, gameOver, history, stepNumber, xIsNext, currentPlayer]
  );

  /**
   * Resets the game back to the initial empty board.
   */
  const handleReset = useCallback(() => {
    setHistory([{ squares: Array(9).fill(null), moveIndex: null }]);
    setStepNumber(0);
    setXIsNext(true);
  }, []);

  /**
   * Jumps to a specific move in the game history.
   */
  const jumpToMove = useCallback((step) => {
    setStepNumber(step);
    setXIsNext(step % 2 === 0);
  }, []);

  // ---- Render ----

  // Build move list for history sidebar
  const moves = history.map((entry, step) => {
    if (step === 0) {
      return (
        <li key={step} className="history-item">
          <button
            className={`history-btn ${step === stepNumber ? 'active' : ''}`}
            onClick={() => jumpToMove(step)}
          >
            🎮 Go to game start
          </button>
        </li>
      );
    }

    const row = Math.floor(entry.moveIndex / 3) + 1;
    const col = (entry.moveIndex % 3) + 1;
    const player = step % 2 === 0 ? 'O' : 'X'; // previous player made this move

    return (
      <li key={step} className="history-item">
        <button
          className={`history-btn ${step === stepNumber ? 'active' : ''}`}
          onClick={() => jumpToMove(step)}
        >
          📍 Move #{step}: {player} → ({row}, {col})
        </button>
      </li>
    );
  });

  return (
    <div className="app-container">
      <div className="game-header">
        <Link to="/" className="back-button">
          ← Back to Home
        </Link>
        <h1 className="app-title">Tic-Tac-Toe</h1>
        <button
          onClick={toggleTheme}
          style={{
            position: 'absolute',
            right: '20px',
            top: '20px',
            background: 'var(--card-bg)',
            border: '1px solid var(--card-border)',
            borderRadius: '20px',
            padding: '8px 16px',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.9rem'
          }}
        >
          {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>

      <div className="game-layout">
        {/* ---- Board Section ---- */}
        <div className="board-section">
          <Board
            squares={current.squares}
            winningLine={winningLine}
            onSquareClick={handleSquareClick}
          />

          {/* Status */}
          <div
            className={`status-message ${winner ? 'status-winner' : draw ? 'status-draw' : 'status-turn'
              }`}
          >
            {statusMessage}
          </div>

          {/* Move Counter */}
          <div className="move-counter">Move #{stepNumber}</div>

          {/* Reset Button */}
          <button className="reset-btn" onClick={handleReset}>
            🔄 Reset Game
          </button>
        </div>

        {/* ---- History Sidebar ---- */}
        <div className="history-section">
          <h2 className="history-title">📜 Game History</h2>
          <ol className="history-list">{moves}</ol>
        </div>
      </div>
    </div>
  );
}

export default TicTacToeGame;