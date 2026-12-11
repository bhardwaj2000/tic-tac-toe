/**
 * Local storage utilities for Raja-Mantri-Chor-Sipahi game
 */

const STORAGE_KEY = 'rmcs_game_data';

export const saveGameData = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('Failed to save game data:', error);
    return false;
  }
};

export const loadGameData = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;

    const parsed = JSON.parse(data);
    // Validate that parsed data is an object with expected properties
    if (!parsed || typeof parsed !== 'object') return null;
    if (!parsed.gamePhase) return null;

    // Additional validation: ensure players is a valid array if present
    if (parsed.players && !Array.isArray(parsed.players)) {
      // Invalid players data - clear corrupted storage
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    return parsed;
  } catch (error) {
    console.error('Failed to load game data:', error);
    // Clear corrupted data
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
};

export const clearGameData = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Failed to clear game data:', error);
    return false;
  }
};

/**
 * Save high scores
 */
export const saveHighScore = (playerName, score) => {
  try {
    const highScores = JSON.parse(localStorage.getItem('rmcs_high_scores') || '[]');

    // Add new score
    highScores.push({
      playerName,
      score,
      date: new Date().toISOString()
    });

    // Sort by score (descending) and keep top 10
    highScores.sort((a, b) => b.score - a.score);
    const topScores = highScores.slice(0, 10);

    localStorage.setItem('rmcs_high_scores', JSON.stringify(topScores));
    return true;
  } catch (error) {
    console.error('Failed to save high score:', error);
    return false;
  }
};

export const getHighScores = () => {
  try {
    return JSON.parse(localStorage.getItem('rmcs_high_scores') || '[]');
  } catch (error) {
    console.error('Failed to load high scores:', error);
    return [];
  }
};