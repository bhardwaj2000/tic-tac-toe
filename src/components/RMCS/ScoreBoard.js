import React from 'react';
import '../../pages/RMCSGame.css';

function ScoreBoard({ players, scores, currentRound, isGameActive }) {
  // Defensive: ensure players is a valid array
  const validPlayers = Array.isArray(players) ? players : [];

  // Sort players by score (highest first)
  const sortedPlayers = [...validPlayers].sort((a, b) => {
    const scoreA = scores[a.id] || 0;
    const scoreB = scores[b.id] || 0;
    return scoreB - scoreA;
  });

  return (
    <div className="score-board">
      <h2 className="score-board-title">📊 Score Board</h2>

      {isGameActive && (
        <div style={{
          background: 'rgba(138, 43, 226, 0.2)',
          padding: '0.8rem',
          borderRadius: '8px',
          marginBottom: '1rem',
          textAlign: 'center',
          border: '1px solid rgba(138, 43, 226, 0.3)'
        }}>
          <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>
            Round {currentRound}/50
          </div>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            {50 - currentRound} rounds remaining
          </div>
        </div>
      )}

      <div className="score-list">
        {sortedPlayers.map((player, index) => {
          const score = scores[player.id] || 0;
          const isTop = index === 0;

          return (
            <div
              key={player.id}
              className="score-item"
              style={{
                borderColor: isTop ? 'rgba(255, 215, 0, 0.5)' : undefined,
                background: isTop ? 'rgba(255, 215, 0, 0.1)' : undefined
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  color: isTop ? 'var(--text-primary)' : 'var(--text-secondary)',
                  marginRight: '0.5rem',
                  width: '24px',
                  textAlign: 'center'
                }}>
                  {index + 1}
                </div>
                <div>
                  <span className="score-player-name">{player.name}</span>
                  <span className="score-player-type">
                    {player.type === 'bot' ? ' 🤖' : ' 👤'}
                  </span>
                </div>
              </div>
              <div className="score-value">{score}</div>
            </div>
          );
        })}
      </div>

      {!isGameActive && validPlayers.length > 0 && (
        <div style={{
          marginTop: '1.5rem',
          padding: '1rem',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '8px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Game starts with Round 1
          </div>
        </div>
      )}
    </div>
  );
}

export default ScoreBoard;