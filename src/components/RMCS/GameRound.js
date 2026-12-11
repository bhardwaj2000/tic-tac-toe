import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import '../../pages/RMCSGame.css';

// Helper function to shuffle array
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Roles configuration
const ROLES = [
  { id: 'raja', title: 'Raja (King)', points: 1000, icon: '👑', color: 'gold' },
  { id: 'mantri', title: 'Mantri (Minister)', points: 800, icon: '🤵', color: 'deepskyblue' },
  { id: 'chor', title: 'Chor (Thief)', points: 0, icon: '👤', color: 'crimson' },
  { id: 'sipahi', title: 'Sipahi (Police)', points: 500, icon: '👮‍♂️', color: 'limegreen' }
];

function GameRound({ players, currentRound, onNextRound, onStopGame }) {
  // Defensive: ensure players is a valid array
  const validPlayers = Array.isArray(players) ? players : [];

  const [roles, setRoles] = useState({});
  const [sipahiGuess, setSipahiGuess] = useState(null);
  const [isBotTurn, setIsBotTurn] = useState(false);
  const [guessResult, setGuessResult] = useState(null);
  const [revealedRoles, setRevealedRoles] = useState(false);

  // Assign roles randomly on component mount and when round changes
  useEffect(() => {
    if (validPlayers.length === 4) {
      const shuffledPlayers = shuffleArray(validPlayers);
      const assignedRoles = {};

      ROLES.forEach((role, index) => {
        assignedRoles[role.id] = {
          ...role,
          player: shuffledPlayers[index]
        };
      });

      setRoles(assignedRoles);
      setRevealedRoles(false);
      setSipahiGuess(null);
      setGuessResult(null);

      // If Sipahi is a bot, make automatic guess after delay
      const sipahiRole = assignedRoles.sipahi;
      if (sipahiRole && sipahiRole.player.type === 'bot') {
        setIsBotTurn(true);
        setTimeout(() => {
          // Bot randomly guesses someone who is not Sipahi
          const possibleTargets = validPlayers.filter(p => p.id !== sipahiRole.player.id);
          const randomGuess = possibleTargets[Math.floor(Math.random() * possibleTargets.length)];
          handleGuess(randomGuess.id);
        }, 1500);
      }
    }
  }, [validPlayers, currentRound]);

  const handleGuess = (playerId) => {
    if (!roles.sipahi || !roles.chor) return;
    
    const guessedPlayer = validPlayers.find(p => p.id === playerId);
    const chorPlayer = roles.chor?.player;
    
    if (!guessedPlayer || !chorPlayer) return;
    
    const isCorrect = chorPlayer.id === playerId;

    setSipahiGuess(playerId);
    setGuessResult({
      guessedPlayer: guessedPlayer.name,
      chorPlayer: chorPlayer.name,
      isCorrect,
      points: isCorrect ? 500 : 0
    });

    // Reveal all roles after guess
    setRevealedRoles(true);
    setIsBotTurn(false);
  };

  const handleNext = () => {
    if (!sipahiGuess && roles.sipahi?.player.type === 'human') {
      return; // Don't proceed if human hasn't guessed
    }

    // Calculate points for this round
    const roundResults = Object.values(roles).map(role => {
      let points = role.points;

      // Special handling for Chor
      if (role.id === 'chor') {
        if (sipahiGuess === role.player.id) {
          points = 0; // Chor caught
        } else {
          points = 700; // Chor escaped
        }
      }

      // Special handling for Sipahi
      if (role.id === 'sipahi') {
        points = guessResult?.isCorrect ? 500 : 0;
      }

      return {
        playerId: role.player.id,
        playerName: role.player.name,
        role: role.id,
        roleTitle: role.title,
        points
      };
    });

    onNextRound(roundResults);
    setSipahiGuess(null);
    setGuessResult(null);
    setRevealedRoles(false);
  };

  if (validPlayers.length !== 4) {
    return (
      <div className="game-round">
        <div className="round-header">
          <div className="round-number">Round {currentRound}/50</div>
        </div>
        <p>Waiting for players to be set up...</p>
      </div>
    );
  }

  return (
    <div className="game-round">
      <div className="round-header">
        <div className="round-number">Round {currentRound}/50</div>
        <button className="control-button stop" onClick={onStopGame}>
          ⏹️ Stop Game
        </button>
      </div>

      {/* Role Cards - Only show police identity until guessed */}
      <div className="role-assignment">
        {Object.values(roles).map((role, index) => {
          // Only show Sipahi identity initially, reveal all after guess
          const shouldShow = role.id === 'sipahi' || revealedRoles;
          
          return (
            <motion.div
              key={role.id}
              className={`role-card ${role.id}`}
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ 
                scale: shouldShow ? 1 : 0.8, 
                opacity: shouldShow ? 1 : 0, 
                y: shouldShow ? 0 : 20 
              }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={shouldShow ? { scale: 1.05, transition: { duration: 0.2 } } : {}}
            >
              <div className="role-icon">{shouldShow ? role.icon : '❓'}</div>
              <div className="role-title">
                {shouldShow ? role.title : '???'}
              </div>
              {shouldShow ? (
                <>
                  <div className="role-player">{role.player.name}</div>
                  <div className="role-points">
                    {role.id === 'chor'
                      ? '0 if caught / 700 if escapes'
                      : role.id === 'sipahi'
                        ? '500 if correct / 0 if wrong'
                        : `${role.points} points`}
                  </div>
                </>
              ) : (
                <div className="role-player" style={{ color: '#666' }}>
                  Secret
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Sipahi Guess Section - Only show if not revealed yet */}
      {!revealedRoles && (
        <div className="sipahi-guess-section">
          <h3 className="sipahi-guess-title">👮‍♂️ Sipahi's Turn</h3>
          <p style={{ color: '#cccccc', marginBottom: '1rem' }}>
            {roles.sipahi?.player.type === 'bot'
              ? `${roles.sipahi?.player.name} (Bot) is thinking...`
              : `${roles.sipahi?.player.name}, guess who is the Chor:`}
          </p>

          {!sipahiGuess && roles.sipahi?.player.type === 'human' && (
            <>
              <p style={{ color: '#aaaaaa', fontSize: '0.9rem', marginBottom: '1rem' }}>
                Select one player who you think is the Chor (Thief)
              </p>
              <div className="sipahi-guess-options">
                {validPlayers
                  .filter(player => player.id !== roles.sipahi?.player.id)
                  .map(player => (
                    <button
                      key={player.id}
                      className="sipahi-guess-option"
                      onClick={() => handleGuess(player.id)}
                    >
                      {player.name}
                    </button>
                  ))}
              </div>
            </>
          )}

          {isBotTurn && (
            <p style={{ color: '#ffd700', fontStyle: 'italic' }}>
              🤖 Bot is making a guess...
            </p>
          )}
        </div>
      )}

      {/* Guess Result - Show after guess is made */}
      {revealedRoles && guessResult && (
        <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
          <p style={{ color: guessResult.isCorrect ? '#4CAF50' : '#f44336', fontWeight: 'bold', fontSize: '1.1rem' }}>
            {guessResult.isCorrect
              ? `✅ Correct! ${roles.sipahi?.player.name} guessed ${guessResult.guessedPlayer} who is the Chor!`
              : `❌ Wrong! ${roles.sipahi?.player.name} guessed ${guessResult.guessedPlayer}, but the Chor is ${guessResult.chorPlayer}.`}
          </p>
          <p style={{ color: '#cccccc', marginTop: '0.5rem' }}>
            {roles.sipahi?.player.name} earns {guessResult.points} points.
          </p>
        </div>
      )}

      {/* Game Controls */}
      <div className="game-controls">
        <button
          className="control-button next"
          onClick={handleNext}
          disabled={!revealedRoles && roles.sipahi?.player.type === 'human'}
        >
          {currentRound < 50 ? 'Next Round →' : 'Finish Game'}
        </button>
      </div>
    </div>
  );
}

export default GameRound;
