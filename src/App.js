import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import './App.css';
import TicTacToeGame from './pages/TicTacToeGame';
import RMCSGame from './pages/RMCSGame';

function App() {
  return (
    <ThemeProvider>
      <Router basename={process.env.PUBLIC_URL || '/'}>
        <div className="app-container">
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/tic-tac-toe" element={<TicTacToeGame />} />
            <Route path="/raja-mantri-chor-sipahi" element={<RMCSGame />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

function HomeScreen() {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <div className="home-container">
      <div style={{ position: 'absolute', top: '20px', right: '20px' }}>
        <button
          onClick={toggleTheme}
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '20px',
            padding: '8px 16px',
            color: 'white',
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

      <h1 className="home-title">🎮 Game Hub</h1>
      <p className="home-subtitle">Choose a game to play</p>

      <div className="games-grid">
        <div className="game-card">
          <div className="game-card-icon">❌⭕</div>
          <h2 className="game-card-title">Tic-Tac-Toe</h2>
          <p className="game-card-description">
            Classic 3×3 grid game. Get three in a row to win!
          </p>
          <Link to="/tic-tac-toe" className="game-card-button">
            Play Now
          </Link>
        </div>

        <div className="game-card">
          <div className="game-card-icon">👑🤵👮‍♂️👤</div>
          <h2 className="game-card-title">Raja-Mantri-Chor-Sipahi</h2>
          <p className="game-card-description">
            Traditional Indian game of roles: King, Minister, Police & Thief
          </p>
          <Link to="/raja-mantri-chor-sipahi" className="game-card-button">
            Play Now
          </Link>
        </div>
      </div>

      <div className="home-footer">
        <p>Built with React • Enjoy the games!</p>
      </div>
    </div>
  );
}

export default App;