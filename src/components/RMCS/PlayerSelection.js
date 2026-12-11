import React from 'react';
import '../../pages/RMCSGame.css';

function PlayerSelection({ onSelect, selectedCount }) {
  const playerOptions = [
    { count: 1, label: '1 Player', bots: '3 Bots' },
    { count: 2, label: '2 Players', bots: '2 Bots' },
    { count: 3, label: '3 Players', bots: '1 Bot' },
    { count: 4, label: '4 Players', bots: 'No Bots' }
  ];

  const handleSelect = (count) => {
    onSelect(count);
  };

  return (
    <div className="player-selection">
      <h2 className="player-selection-title">👥 Select Number of Players</h2>
      <p className="player-selection-subtitle">
        Choose how many human players will participate. The remaining spots will be filled with bots.
      </p>

      <div className="player-count-options">
        {playerOptions.map((option) => (
          <div
            key={option.count}
            className={`player-count-option ${selectedCount === option.count ? 'selected' : ''}`}
            onClick={() => handleSelect(option.count)}
          >
            <div className="player-count-number">{option.count}</div>
            <div className="player-count-label">{option.label}</div>
            <div className="player-count-bots">{option.bots}</div>
          </div>
        ))}
      </div>

      <p style={{ color: '#cccccc', marginTop: '1rem', fontSize: '0.9rem' }}>
        {selectedCount > 0
          ? `Selected: ${selectedCount} human player${selectedCount > 1 ? 's' : ''}, ${4 - selectedCount} bot${selectedCount === 4 ? 's' : 4 - selectedCount === 1 ? '' : 's'}`
          : 'Please select number of players'}
      </p>
    </div>
  );
}

export default PlayerSelection;