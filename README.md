# Game Hub - Tic-Tac-Toe & Raja-Mantri-Chor-Sipahi

A ReactJS web application featuring two classic games with a modern, responsive UI.

## Live Demo

[Play the Game Hub](https://bhardwaj2000.github.io/tic-tac-toe/)

## Games Included

### 1. Tic-Tac-Toe
- Classic 3×3 grid game
- Two players (X and O)
- Game history tracking
- Winning line highlighting
- Responsive design

### 2. Raja-Mantri-Chor-Sipahi (King-Minister-Thief-Police)
Traditional Indian game with the following features:
- 1-4 human players (remaining spots filled with bots)
- Random role assignment each round:
  - **Raja (King)**: +1000 points
  - **Mantri (Minister)**: +800 points
  - **Chor (Thief)**: +0 if caught, +700 if escapes
  - **Sipahi (Police)**: +500 if guess correct, 0 if wrong
- 50 rounds maximum
- Real-time score tracking
- Bot players with intelligent guessing
- Animated UI with Framer Motion
- Dark/Light mode toggle
- Local storage for game progress

## Features

- **Modern UI**: Material UI-inspired design with smooth animations
- **Responsive Design**: Works on mobile and desktop
- **Theme Support**: Dark/Light mode toggle
- **State Management**: React hooks and Context API
- **Local Storage**: Game progress automatically saved
- **Animations**: Framer Motion for smooth transitions

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project folder:
```bash
cd tic-tac-toe
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## Project Structure

```
src/
├── components/
│   ├── Board.js          # Tic-Tac-Toe board component
│   ├── Square.js         # Tic-Tac-Toe square component
│   ├── Board.css         # Tic-Tac-Toe board styles
│   ├── Square.css        # Tic-Tac-Toe square styles
│   └── RMCS/             # Raja-Mantri-Chor-Sipahi components
│       ├── PlayerSelection.js
│       ├── PlayerNaming.js
│       ├── GameRound.js
│       ├── GameResults.js
│       └── ScoreBoard.js
├── pages/
│   ├── TicTacToeGame.js  # Tic-Tac-Toe game page
│   ├── RMCSGame.js       # RMCS game page
│   └── RMCSGame.css      # RMCS game styles
├── contexts/
│   └── ThemeContext.js   # Theme management context
├── utils/
│   └── storage.js        # Local storage utilities
├── App.js                # Main app with routing
├── App.css               # Global styles
└── index.js              # App entry point
```

## How to Play Raja-Mantri-Chor-Sipahi

1. **Player Selection**: Choose 1-4 human players (remaining spots filled with bots)
2. **Player Naming**: Enter names for human players
3. **Game Start**: The game begins with Round 1
4. **Role Assignment**: Each round, roles are randomly assigned:
   - Raja (King): Receives 1000 points
   - Mantri (Minister): Receives 800 points
   - Chor (Thief): Gets 0 points if caught by Sipahi, 700 points if escapes
   - Sipahi (Police): Guesses who is the Chor - gets 500 points if correct, 0 if wrong
5. **Sipahi's Guess**: 
   - If Sipahi is human: Select a player from the options
   - If Sipahi is bot: Automatically makes a random guess
6. **Next Round**: Click "Next Round" to continue
7. **Game End**: After 50 rounds or when "Stop Game" is clicked
8. **Results**: Leaderboard shows final scores with winner highlighted

## Development

### Available Scripts

- `npm start`: Runs the app in development mode
- `npm build`: Builds the app for production
- `npm test`: Runs the test suite
- `npm eject`: Ejects from Create React App

### Key Technologies Used

- **React**: UI library
- **React Router**: Page navigation
- **Framer Motion**: Animations
- **CSS Variables**: Theme support
- **Local Storage**: Game state persistence

## Customization

### Adding New Games

1. Create a new page component in `src/pages/`
2. Add route in `App.js`
3. Create game card in `HomeScreen` component

### Theme Customization

Edit CSS variables in `src/index.css`:
- Dark theme: `:root` selector
- Light theme: `.light-theme` selector

## Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## License

MIT License
