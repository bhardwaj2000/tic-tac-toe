import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import '../../pages/RMCSGame.css';

function GameResults({ players, scores, winner, currentRound, onReplay }) {
  const [showConfetti, setShowConfetti] = useState(false);

  // Defensive: ensure players is a valid array
  const validPlayers = Array.isArray(players) ? players : [];

  // Sort players by score (highest first)
  const sortedPlayers = [...validPlayers].sort((a, b) => {
    const scoreA = scores[a.id] || 0;
    const scoreB = scores[b.id] || 0;
    return scoreB - scoreA;
  });

  useEffect(() => {
    // Trigger confetti animation for winner
    setShowConfetti(true);
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const winnerPlayer = validPlayers.find(p => p.id === winner);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <motion.div
      className="game-results"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {showConfetti && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          pointerEvents: 'none',
          zIndex: 100,
          background: 'transparent',
          overflow: 'hidden'
        }}>
          {/* Simple confetti effect */}
          {Array.from({ length: 50 }).map((_, i) => (
            <motion.div
              key={i}
              style={{
                position: 'absolute',
                width: '10px',
                height: '10px',
                background: `hsl(${Math.random() * 360}, 100%, 50%)`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                borderRadius: '50%'
              }}
              initial={{ y: -100, rotate: 0, opacity: 1 }}
              animate={{
                y: '100vh',
                rotate: 360,
                opacity: 0
              }}
              transition={{
                duration: 1 + Math.random() * 2,
                ease: 'linear'
              }}
            />
          ))}
        </div>
      )}

      <motion.h2
        className="game-results-title"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        🏆 Game Over!
      </motion.h2>

      <motion.p
        className="game-results-subtitle"
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {winnerPlayer
          ? `Congratulations ${winnerPlayer.name}! You are the winner!`
          : 'Game completed successfully!'}
      </motion.p>

      <motion.div
        className="results-leaderboard"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {sortedPlayers.map((player, index) => {
          const score = scores[player.id] || 0;
          const isWinner = player.id === winner;

          return (
            <motion.div
              key={player.id}
              className={`results-item ${isWinner ? 'winner' : ''}`}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="results-rank">
                {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}.`}
              </div>
              <div className="results-player-info">
                <div className="results-player-name">{player.name}</div>
                <div className="results-player-type">
                  {player.type === 'bot' ? 'Bot' : 'Human'}
                </div>
              </div>
              <div className="results-score">{score} points</div>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div
        style={{
          marginTop: '2rem',
          padding: '1rem',
          background: 'var(--card-bg)',
          borderRadius: '12px',
          border: '1px solid var(--card-border)',
          textAlign: 'center'
        }}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Game Summary</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Total Rounds: {currentRound || 0}<br />
          Winner Score: {winnerPlayer ? scores[winner] : 'N/A'} points<br />
          Players: {validPlayers.filter(p => p.type === 'human').length} humans,{' '}
          {validPlayers.filter(p => p.type === 'bot').length} bots
        </p>
      </motion.div>

      <motion.button
        className="replay-button"
        onClick={onReplay}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
      >
        🔄 Play Again
      </motion.button>
    </motion.div>
  );
}

export default GameResults;