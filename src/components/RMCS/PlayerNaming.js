import React, { useState } from 'react';
import '../../pages/RMCSGame.css';

function PlayerNaming({ playerCount, onSubmit }) {
  const [playerNames, setPlayerNames] = useState(
    Array.from({ length: playerCount }, (_, i) => `Player ${i + 1}`)
  );

  const handleNameChange = (index, value) => {
    const newNames = [...playerNames];
    newNames[index] = value;
    setPlayerNames(newNames);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(playerNames);
  };

  return (
    <div className="player-naming">
      <h2 className="player-naming-title">✏️ Enter Player Names</h2>
      <p className="player-naming-subtitle">
        Enter names for each human player. Bot players will be named automatically.
      </p>

      <form onSubmit={handleSubmit} className="player-name-inputs">
        {playerNames.map((name, index) => (
          <div key={index} className="player-name-input">
            <label htmlFor={`player-${index}`}>Player {index + 1}</label>
            <input
              id={`player-${index}`}
              type="text"
              value={name}
              onChange={(e) => handleNameChange(index, e.target.value)}
              placeholder={`Enter name for Player ${index + 1}`}
              maxLength="20"
            />
          </div>
        ))}
      </form>

      <div className="player-naming-info">
        <p style={{ color: '#aaaaaa', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          {playerCount === 1 && 'Bot players: Bot 1, Bot 2, Bot 3'}
          {playerCount === 2 && 'Bot players: Bot 1, Bot 2'}
          {playerCount === 3 && 'Bot player: Bot 1'}
          {playerCount === 4 && 'No bot players'}
        </p>
      </div>

      <button className="next-button" onClick={handleSubmit}>
        Start Game →
      </button>
    </div>
  );
}

export default PlayerNaming;