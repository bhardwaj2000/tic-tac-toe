import React, { useState, useReducer, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import PlayerSelection from '../components/RMCS/PlayerSelection';
import PlayerNaming from '../components/RMCS/PlayerNaming';
import GameRound from '../components/RMCS/GameRound';
import GameResults from '../components/RMCS/GameResults';
import ScoreBoard from '../components/RMCS/ScoreBoard';
import { saveGameData, loadGameData, saveHighScore } from '../utils/storage';
import '../App.css';
import './RMCSGame.css';

// Game state reducer
const initialState = {
  gamePhase: 'playerSelection', // 'playerSelection', 'playerNaming', 'game', 'results'
  humanPlayers: 1,
  players: [],
  currentRound: 0,
  scores: {},
  gameHistory: [],
  isGameActive: false,
  roundRoles: {},
  sipahiGuess: null,
  roundCompleted: false,
  winner: null
};

function gameReducer(state, action) {
  switch (action.type) {
    case 'SET_HUMAN_PLAYERS':
      return { ...state, humanPlayers: action.payload, gamePhase: 'playerNaming' };
    case 'SET_PLAYERS':
      return {
        ...state,
        players: action.payload,
        gamePhase: 'game',
        scores: action.payload.reduce((acc, player) => ({ ...acc, [player.id]: 0 }), {}),
        currentRound: 1,
        gameHistory: [],
        isGameActive: true
      };
    case 'ASSIGN_ROLES':
      return { ...state, roundRoles: action.payload };
    case 'SET_SIPAHI_GUESS':
      return { ...state, sipahiGuess: action.payload };
    case 'COMPLETE_ROUND':
      const updatedScores = { ...state.scores };
      const roundResult = action.payload;

      // Update scores based on round result
      roundResult.forEach(playerResult => {
        updatedScores[playerResult.playerId] = (updatedScores[playerResult.playerId] || 0) + playerResult.points;
      });

      const newRound = state.currentRound + 1;
      const isGameOver = newRound > 50;

      return {
        ...state,
        scores: updatedScores,
        currentRound: newRound,
        roundCompleted: false,
        sipahiGuess: null,
        gameHistory: [...state.gameHistory, roundResult],
        gamePhase: isGameOver ? 'results' : 'game',
        isGameActive: !isGameOver
      };
    case 'END_GAME':
      // Calculate winner
      const finalScores = state.scores;
      const winnerId = Object.keys(finalScores).reduce((a, b) => finalScores[a] > finalScores[b] ? a : b);
      const winner = state.players.find(p => p.id === winnerId);

      // Save high score
      if (winner) {
        saveHighScore(winner.name, finalScores[winnerId]);
      }

      return { ...state, gamePhase: 'results', winner: winnerId, isGameActive: false };
    case 'RESET_GAME':
      return initialState;
    default:
      return state;
  }
}

function RMCSGame() {
  const { isDarkMode, toggleTheme } = useTheme();

  // Helper function to load initial state
  const loadInitialState = () => {
    const saved = loadGameData();
    // Validate: only restore if valid data exists with proper players array
    if (saved && saved.gamePhase !== 'playerSelection' && Array.isArray(saved.players)) {
      return { ...initialState, ...saved };
    }
    return initialState;
  };

  // Load initial state using useState for lazy initialization  
  const [initialGameState] = useState(loadInitialState);
  const [gameState, dispatch] = useReducer(gameReducer, initialGameState);

  // Save game state to localStorage whenever it changes
  useEffect(() => {
    if (gameState.gamePhase !== 'playerSelection') {
      saveGameData(gameState);
    }
  }, [gameState]);

  // Initialize bot names
  const botNames = ['Bot 1', 'Bot 2', 'Bot 3'];

  // Handle player selection
  const handlePlayerSelect = (count) => {
    dispatch({ type: 'SET_HUMAN_PLAYERS', payload: count });
  };

  // Handle player naming completion
  const handlePlayerNamesSubmit = (playerNames) => {
    const players = [];

    // Add human players
    for (let i = 0; i < gameState.humanPlayers; i++) {
      players.push({
        id: `player_${i}`,
        name: playerNames[i] || `Player ${i + 1}`,
        type: 'human'
      });
    }

    // Add bot players
    for (let i = 0; i < (4 - gameState.humanPlayers); i++) {
      players.push({
        id: `bot_${i}`,
        name: botNames[i],
        type: 'bot'
      });
    }

    dispatch({ type: 'SET_PLAYERS', payload: players });
  };

  // Handle next round - this will be called from GameRound with actual results
  const handleNextRound = (roundResults) => {
    dispatch({ type: 'COMPLETE_ROUND', payload: roundResults });
  };

  // Handle stop game
  const handleStopGame = () => {
    dispatch({ type: 'END_GAME' });
  };

  // Handle replay
  const handleReplay = () => {
    dispatch({ type: 'RESET_GAME' });
  };

  return (
    <div className="rmcs-container">
      <div className="game-header">
        <Link to="/" className="back-button">
          ← Back to Home
        </Link>
        <h1 className="app-title">👑 Raja-Mantri-Chor-Sipahi</h1>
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

      <div className="rmcs-game-layout">
        {/* Left Panel: Score Board */}
        <div className="rmcs-left-panel">
          <ScoreBoard
            players={gameState.players}
            scores={gameState.scores}
            currentRound={gameState.currentRound}
            isGameActive={gameState.isGameActive}
          />
        </div>

        {/* Main Game Area */}
        <div className="rmcs-main-area">
          {gameState.gamePhase === 'playerSelection' && (
            <PlayerSelection
              onSelect={handlePlayerSelect}
              selectedCount={gameState.humanPlayers}
            />
          )}

          {gameState.gamePhase === 'playerNaming' && (
            <PlayerNaming
              playerCount={gameState.humanPlayers}
              onSubmit={handlePlayerNamesSubmit}
            />
          )}

          {gameState.gamePhase === 'game' && gameState.players.length === 4 && (
            <GameRound
              players={gameState.players}
              currentRound={gameState.currentRound}
              onNextRound={handleNextRound}
              onStopGame={handleStopGame}
            />
          )}

          {gameState.gamePhase === 'results' && (
            <GameResults
              players={gameState.players}
              scores={gameState.scores}
              winner={gameState.winner}
              currentRound={gameState.currentRound}
              onReplay={handleReplay}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default RMCSGame;
