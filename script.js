// // ============================================
// // TIC-TAC-TOE GAME - EPIC EDITION
// // Game Logic & Interactions with AI
// // ============================================

// class TicTacToeGame {
//     constructor() {
//         // Game state
//         this.board = ['', '', '', '', '', '', '', '', ''];
//         this.currentPlayer = 'X';
//         this.gameActive = true;
//         this.soundEnabled = true;
//         this.gameMode = null; // 'human' or 'computer'
//         this.player1Name = 'Player X';
//         this.player2Name = 'Player O';

//         // Score tracking
//         this.scores = {
//             X: 0,
//             O: 0,
//             draws: 0,
//             totalGames: 0
//         };

//         // Winning combinations
//         this.winningConditions = [
//             [0, 1, 2], // Top row
//             [3, 4, 5], // Middle row
//             [6, 7, 8], // Bottom row
//             [0, 3, 6], // Left column
//             [1, 4, 7], // Middle column
//             [2, 5, 8], // Right column
//             [0, 4, 8], // Diagonal top-left to bottom-right
//             [2, 4, 6]  // Diagonal top-right to bottom-left
//         ];

//         // DOM elements - Screens
//         this.welcomeScreen = document.getElementById('welcomeScreen');
//         this.namesScreen = document.getElementById('namesScreen');
//         this.gameContainer = document.getElementById('gameContainer');

//         // DOM elements - Game
//         this.cells = document.querySelectorAll('.cell');
//         this.statusMessage = document.getElementById('statusMessage');
//         this.currentPlayerIcon = document.querySelector('.current-player-icon');
//         this.restartBtn = document.getElementById('restartBtn');
//         this.resetScoreBtn = document.getElementById('resetScoreBtn');
//         this.soundToggle = document.getElementById('soundToggle');
//         this.playAgainBtn = document.getElementById('playAgainBtn');
//         this.winnerModal = document.getElementById('winnerModal');
//         this.scoreXDisplay = document.getElementById('scoreX');
//         this.scoreODisplay = document.getElementById('scoreO');
//         this.totalGamesDisplay = document.getElementById('totalGames');
//         this.drawsDisplay = document.getElementById('draws');
//         this.winRateDisplay = document.getElementById('winRate');
//         this.player1NameDisplay = document.getElementById('player1NameDisplay');
//         this.player2NameDisplay = document.getElementById('player2NameDisplay');

//         // Audio elements
//         this.clickSound = document.getElementById('clickSound');
//         this.winSound = document.getElementById('winSound');

//         // Initialize
//         this.init();
//     }

//     init() {
//         // Load saved scores from localStorage
//         this.loadScores();

//         // Setup event listeners
//         this.setupEventListeners();

//         // Create animated particles
//         this.createParticles();
//     }

//     setupEventListeners() {
//         // Mode selection buttons
//         document.getElementById('humanVsHumanBtn').addEventListener('click', () => {
//             this.selectMode('human');
//         });

//         document.getElementById('humanVsComputerBtn').addEventListener('click', () => {
//             this.selectMode('computer');
//         });

//         // Names form
//         document.getElementById('namesForm').addEventListener('submit', (e) => {
//             e.preventDefault();
//             this.startGameWithNames();
//         });

//         document.getElementById('backBtn').addEventListener('click', () => {
//             this.goBackToModeSelection();
//         });

//         // Cell clicks
//         this.cells.forEach((cell, index) => {
//             cell.addEventListener('click', () => this.handleCellClick(index));
//         });

//         // Button clicks
//         this.restartBtn.addEventListener('click', () => this.restartGame());
//         this.resetScoreBtn.addEventListener('click', () => this.resetScore());
//         this.soundToggle.addEventListener('click', () => this.toggleSound());
//         this.playAgainBtn.addEventListener('click', () => this.closeModalAndRestart());

//         // Close modal on background click
//         this.winnerModal.addEventListener('click', (e) => {
//             if (e.target === this.winnerModal) {
//                 this.closeModalAndRestart();
//             }
//         });

//         // Keyboard shortcuts
//         document.addEventListener('keydown', (e) => {
//             if (e.key === 'r' || e.key === 'R') {
//                 if (this.gameContainer.style.display !== 'none') {
//                     this.restartGame();
//                 }
//             }
//             if (e.key === 'Escape') {
//                 this.closeModalAndRestart();
//             }
//         });
//     }

//     selectMode(mode) {
//         this.gameMode = mode;
//         this.welcomeScreen.style.display = 'none';
//         this.namesScreen.style.display = 'block';

//         // Hide/show player 2 input based on mode
//         const player2Group = document.getElementById('player2Group');
//         const player2Input = document.getElementById('player2Name');

//         if (mode === 'computer') {
//             player2Group.style.display = 'none';
//             player2Input.removeAttribute('required');
//             this.player2Name = 'Computer 🤖';
//         } else {
//             player2Group.style.display = 'block';
//             player2Input.setAttribute('required', 'required');
//         }
//     }

//     goBackToModeSelection() {
//         this.welcomeScreen.style.display = 'block';
//         this.namesScreen.style.display = 'none';
//         document.getElementById('namesForm').reset();
//     }

//     startGameWithNames() {
//         // Get player names
//         this.player1Name = document.getElementById('player1Name').value.trim() || 'Player X';

//         if (this.gameMode === 'human') {
//             this.player2Name = document.getElementById('player2Name').value.trim() || 'Player O';
//         } else {
//             this.player2Name = 'Computer 🤖';
//         }

//         // Update displays
//         this.player1NameDisplay.textContent = this.player1Name;
//         this.player2NameDisplay.textContent = this.player2Name;

//         // Show game container
//         this.namesScreen.style.display = 'none';
//         this.gameContainer.style.display = 'block';

//         // Initialize game
//         this.updateScoreDisplay();
//         this.updateStatsDisplay();
//         this.updateStatusDisplay();
//     }

//     handleCellClick(index) {
//         // Check if cell is already taken or game is over
//         if (this.board[index] !== '' || !this.gameActive) {
//             return;
//         }

//         // Prevent human player from clicking during computer's turn
//         if (this.gameMode === 'computer' && this.currentPlayer === 'O') {
//             return;
//         }

//         // Make move
//         this.makeMove(index);

//         // Play sound
//         this.playSound(this.clickSound);

//         // Check for win or draw
//         const result = this.checkResult();

//         // If game is still active and it's computer's turn, make computer move
//         if (result === 'continue' && this.gameMode === 'computer' && this.currentPlayer === 'O') {
//             setTimeout(() => {
//                 this.makeComputerMove();
//             }, 600); // Delay for better UX
//         }
//     }

//     makeMove(index) {
//         // Update board state
//         this.board[index] = this.currentPlayer;

//         // Update cell display
//         const cell = this.cells[index];
//         cell.textContent = this.currentPlayer === 'X' ? '❌' : '⭕';
//         cell.classList.add('taken');

//         // Add animation
//         cell.style.animation = 'none';
//         setTimeout(() => {
//             cell.style.animation = 'cellPop 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
//         }, 10);
//     }

//     makeComputerMove() {
//         if (!this.gameActive) return;

//         let moveIndex;

//         // AI Strategy:
//         // 1. Try to win
//         moveIndex = this.findWinningMove('O');
//         if (moveIndex !== null) {
//             this.executeComputerMove(moveIndex);
//             return;
//         }

//         // 2. Block player from winning
//         moveIndex = this.findWinningMove('X');
//         if (moveIndex !== null) {
//             this.executeComputerMove(moveIndex);
//             return;
//         }

//         // 3. Take center if available
//         if (this.board[4] === '') {
//             this.executeComputerMove(4);
//             return;
//         }

//         // 4. Take a corner
//         const corners = [0, 2, 6, 8];
//         const availableCorners = corners.filter(i => this.board[i] === '');
//         if (availableCorners.length > 0) {
//             moveIndex = availableCorners[Math.floor(Math.random() * availableCorners.length)];
//             this.executeComputerMove(moveIndex);
//             return;
//         }

//         // 5. Take any available space
//         const availableSpaces = this.board.map((val, idx) => val === '' ? idx : null).filter(val => val !== null);
//         if (availableSpaces.length > 0) {
//             moveIndex = availableSpaces[Math.floor(Math.random() * availableSpaces.length)];
//             this.executeComputerMove(moveIndex);
//         }
//     }

//     findWinningMove(player) {
//         for (let condition of this.winningConditions) {
//             const [a, b, c] = condition;
//             const values = [this.board[a], this.board[b], this.board[c]];

//             // Count how many cells are filled by the player
//             const playerCount = values.filter(v => v === player).length;
//             const emptyCount = values.filter(v => v === '').length;

//             // If two are filled by player and one is empty, that's a winning move
//             if (playerCount === 2 && emptyCount === 1) {
//                 if (this.board[a] === '') return a;
//                 if (this.board[b] === '') return b;
//                 if (this.board[c] === '') return c;
//             }
//         }
//         return null;
//     }

//     executeComputerMove(index) {
//         this.makeMove(index);
//         this.playSound(this.clickSound);
//         this.checkResult();
//     }

//     checkResult() {
//         let roundWon = false;
//         let winningCombination = null;

//         // Check all winning conditions
//         for (let i = 0; i < this.winningConditions.length; i++) {
//             const [a, b, c] = this.winningConditions[i];
//             if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
//                 roundWon = true;
//                 winningCombination = [a, b, c];
//                 break;
//             }
//         }

//         if (roundWon) {
//             this.handleWin(winningCombination);
//             return 'win';
//         }

//         // Check for draw
//         if (!this.board.includes('')) {
//             this.handleDraw();
//             return 'draw';
//         }

//         // Continue game - switch player
//         this.switchPlayer();
//         return 'continue';
//     }

//     handleWin(winningCombination) {
//         this.gameActive = false;

//         // Highlight winning cells
//         winningCombination.forEach(index => {
//             this.cells[index].classList.add('win');
//         });

//         // Update scores
//         this.scores[this.currentPlayer]++;
//         this.scores.totalGames++;
//         this.saveScores();
//         this.updateScoreDisplay();
//         this.updateStatsDisplay();

//         // Play win sound
//         this.playSound(this.winSound);

//         // Show winner modal with delay
//         setTimeout(() => {
//             this.showWinnerModal();
//         }, 800);
//     }

//     handleDraw() {
//         this.gameActive = false;

//         // Update status
//         this.statusMessage.textContent = "It's a Draw! 🤝";
//         this.currentPlayerIcon.style.display = 'none';

//         // Update scores
//         this.scores.draws++;
//         this.scores.totalGames++;
//         this.saveScores();
//         this.updateScoreDisplay();
//         this.updateStatsDisplay();

//         // Show draw modal
//         setTimeout(() => {
//             this.showDrawModal();
//         }, 800);
//     }

//     switchPlayer() {
//         this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
//         this.updateStatusDisplay();
//     }

//     updateStatusDisplay() {
//         const icon = this.currentPlayer === 'X' ? '❌' : '⭕';
//         const playerName = this.currentPlayer === 'X' ? this.player1Name : this.player2Name;
//         this.currentPlayerIcon.textContent = icon;
//         this.currentPlayerIcon.style.display = 'inline-block';
//         this.statusMessage.textContent = `${playerName}'s Turn`;
//     }

//     showWinnerModal() {
//         const winnerEmoji = document.getElementById('winnerEmoji');
//         const winnerTitle = document.getElementById('winnerTitle');
//         const winnerMessage = document.getElementById('winnerMessage');

//         const emoji = this.currentPlayer === 'X' ? '❌' : '⭕';
//         const winnerName = this.currentPlayer === 'X' ? this.player1Name : this.player2Name;
//         winnerEmoji.textContent = emoji;
//         winnerTitle.textContent = `${winnerName} Wins!`;
//         winnerMessage.textContent = '🎉 Congratulations! 🏆';

//         this.winnerModal.classList.add('show');
//         this.createConfetti();
//     }

//     showDrawModal() {
//         const winnerEmoji = document.getElementById('winnerEmoji');
//         const winnerTitle = document.getElementById('winnerTitle');
//         const winnerMessage = document.getElementById('winnerMessage');

//         winnerEmoji.textContent = '🤝';
//         winnerTitle.textContent = "It's a Draw!";
//         winnerMessage.textContent = 'Great game! Try again! 🎮';

//         this.winnerModal.classList.add('show');
//     }

//     closeModalAndRestart() {
//         this.winnerModal.classList.remove('show');
//         setTimeout(() => {
//             this.quickRestart();
//         }, 300);
//     }

//     quickRestart() {
//         // Quick restart - same players, same mode
//         // Reset board
//         this.board = ['', '', '', '', '', '', '', '', ''];
//         this.currentPlayer = 'X';
//         this.gameActive = true;

//         // Clear cells
//         this.cells.forEach(cell => {
//             cell.textContent = '';
//             cell.classList.remove('taken', 'win');
//             cell.style.animation = '';
//         });

//         // Reset status
//         this.updateStatusDisplay();

//         // Close modal if open
//         this.winnerModal.classList.remove('show');
//     }

//     restartGame() {
//         // Go back to welcome screen to choose mode again
//         this.goToWelcomeScreen();
//     }

//     goToWelcomeScreen() {
//         // Hide game container
//         this.gameContainer.style.display = 'none';

//         // Show welcome screen
//         this.welcomeScreen.style.display = 'block';

//         // Hide names screen
//         this.namesScreen.style.display = 'none';

//         // Reset board
//         this.board = ['', '', '', '', '', '', '', '', ''];
//         this.currentPlayer = 'X';
//         this.gameActive = true;

//         // Clear cells
//         this.cells.forEach(cell => {
//             cell.textContent = '';
//             cell.classList.remove('taken', 'win');
//             cell.style.animation = '';
//         });

//         // Reset forms
//         document.getElementById('namesForm').reset();

//         // Close modal if open
//         this.winnerModal.classList.remove('show');
//     }

//     resetScore() {
//         if (confirm('Are you sure you want to reset all scores and start fresh?')) {
//             this.scores = {
//                 X: 0,
//                 O: 0,
//                 draws: 0,
//                 totalGames: 0
//             };
//             this.saveScores();
//             this.updateScoreDisplay();
//             this.updateStatsDisplay();
//             this.goToWelcomeScreen();
//         }
//     }

//     toggleSound() {
//         this.soundEnabled = !this.soundEnabled;
//         const soundIcon = document.getElementById('soundIcon');
//         soundIcon.textContent = this.soundEnabled ? '🔊' : '🔇';

//         // Save preference
//         localStorage.setItem('soundEnabled', this.soundEnabled);
//     }

//     playSound(audio) {
//         if (this.soundEnabled && audio) {
//             audio.currentTime = 0;
//             audio.play().catch(e => console.log('Audio play failed:', e));
//         }
//     }

//     updateScoreDisplay() {
//         this.scoreXDisplay.textContent = this.scores.X;
//         this.scoreODisplay.textContent = this.scores.O;
//     }

//     updateStatsDisplay() {
//         this.totalGamesDisplay.textContent = this.scores.totalGames;
//         this.drawsDisplay.textContent = this.scores.draws;

//         // Calculate win rate (for both players combined)
//         const totalWins = this.scores.X + this.scores.O;
//         const winRate = this.scores.totalGames > 0
//             ? Math.round((totalWins / this.scores.totalGames) * 100)
//             : 0;
//         this.winRateDisplay.textContent = `${winRate}%`;
//     }

//     saveScores() {
//         localStorage.setItem('ticTacToeScores', JSON.stringify(this.scores));
//     }

//     loadScores() {
//         const saved = localStorage.getItem('ticTacToeScores');
//         if (saved) {
//             this.scores = JSON.parse(saved);
//         }

//         const soundPref = localStorage.getItem('soundEnabled');
//         if (soundPref !== null) {
//             this.soundEnabled = soundPref === 'true';
//             const soundIcon = document.getElementById('soundIcon');
//             if (soundIcon) {
//                 soundIcon.textContent = this.soundEnabled ? '🔊' : '🔇';
//             }
//         }
//     }

//     createParticles() {
//         const particlesContainer = document.getElementById('particles');
//         const particleCount = 20;

//         for (let i = 0; i < particleCount; i++) {
//             const particle = document.createElement('div');
//             particle.className = 'particle';
//             particle.style.cssText = `
//                 position: absolute;
//                 width: ${Math.random() * 10 + 5}px;
//                 height: ${Math.random() * 10 + 5}px;
//                 background: ${i % 2 === 0 ? '#667EEA' : '#FF6B9D'};
//                 border-radius: 50%;
//                 left: ${Math.random() * 100}%;
//                 top: ${Math.random() * 100}%;
//                 opacity: ${Math.random() * 0.5 + 0.1};
//                 animation: float ${Math.random() * 10 + 15}s linear infinite;
//                 animation-delay: ${Math.random() * 5}s;
//             `;
//             particlesContainer.appendChild(particle);
//         }
//     }

//     createConfetti() {
//         const confettiContainer = document.getElementById('confetti');
//         confettiContainer.innerHTML = '';
//         const confettiCount = 50;
//         const colors = ['#FF6B9D', '#667EEA', '#FFC837', '#00D9A5', '#FF5370'];

//         for (let i = 0; i < confettiCount; i++) {
//             const confetti = document.createElement('div');
//             const color = colors[Math.floor(Math.random() * colors.length)];
//             const left = Math.random() * 100;
//             const animationDuration = Math.random() * 3 + 2;
//             const delay = Math.random() * 2;

//             confetti.style.cssText = `
//                 position: absolute;
//                 width: 10px;
//                 height: 10px;
//                 background: ${color};
//                 left: ${left}%;
//                 top: -10px;
//                 opacity: ${Math.random() * 0.7 + 0.3};
//                 transform: rotate(${Math.random() * 360}deg);
//                 animation: confettiFall ${animationDuration}s ease-in ${delay}s forwards;
//             `;

//             confettiContainer.appendChild(confetti);
//         }

//         // Add confetti animation
//         const style = document.createElement('style');
//         style.textContent = `
//             @keyframes confettiFall {
//                 to {
//                     top: 100%;
//                     transform: translateY(100vh) rotate(${Math.random() * 720}deg);
//                 }
//             }
//         `;
//         document.head.appendChild(style);
//     }
// }

// // ============================================
// // Initialize Game
// // ============================================
// let game;

// document.addEventListener('DOMContentLoaded', () => {
//     game = new TicTacToeGame();
//     console.log('🎮 Tic-Tac-Toe Game Loaded!');
// });

// // ============================================
// // Additional Features
// // ============================================

// // Add visual feedback on hover
// document.addEventListener('DOMContentLoaded', () => {
//     const cells = document.querySelectorAll('.cell');

//     cells.forEach(cell => {
//         cell.addEventListener('mouseenter', function() {
//             if (!this.classList.contains('taken') && game.gameActive) {
//                 // Only show preview if it's human player's turn or human vs human
//                 if (game.gameMode === 'human' || (game.gameMode === 'computer' && game.currentPlayer === 'X')) {
//                     const preview = game.currentPlayer === 'X' ? '❌' : '⭕';
//                     this.style.opacity = '0.3';
//                     this.textContent = preview;
//                 }
//             }
//         });

//         cell.addEventListener('mouseleave', function() {
//             if (!this.classList.contains('taken')) {
//                 this.style.opacity = '1';
//                 this.textContent = '';
//             }
//         });
//     });
// });

// // Performance optimization - prevent text selection
// document.body.style.userSelect = 'none';
// document.body.style.webkitUserSelect = 'none';

// // Add loading animation
// window.addEventListener('load', () => {
//     document.body.style.opacity = '0';
//     setTimeout(() => {
//         document.body.style.transition = 'opacity 0.5s ease';
//         document.body.style.opacity = '1';
//     }, 100);
// });

// ============================================
// TIC-TAC-TOE GAME - EPIC EDITION
// Game Logic & Interactions with AI
// ============================================

class TicTacToeGame {
  constructor() {
    // Game state
    this.board = ["", "", "", "", "", "", "", "", ""];
    this.startingPlayer = "X"; // Added feature: tracks who starts each round
    this.currentPlayer = "X";
    this.gameActive = true;
    this.soundEnabled = true;
    this.gameMode = null; // 'human' or 'computer'
    this.player1Name = "Player X";
    this.player2Name = "Player O";

    // Score tracking
    this.scores = {
      X: 0,
      O: 0,
      draws: 0,
      totalGames: 0,
    };

    // Winning combinations
    this.winningConditions = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8], // Rows
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8], // Columns
      [0, 4, 8],
      [2, 4, 6], // Diagonals
    ];

    // DOM elements - Screens
    this.welcomeScreen = document.getElementById("welcomeScreen");
    this.namesScreen = document.getElementById("namesScreen");
    this.gameContainer = document.getElementById("gameContainer");

    // DOM elements - Game
    this.cells = document.querySelectorAll(".cell");
    this.statusMessage = document.getElementById("statusMessage");
    this.currentPlayerIcon = document.querySelector(".current-player-icon");
    this.restartBtn = document.getElementById("restartBtn");
    this.resetScoreBtn = document.getElementById("resetScoreBtn");
    this.soundToggle = document.getElementById("soundToggle");
    this.playAgainBtn = document.getElementById("playAgainBtn");
    this.winnerModal = document.getElementById("winnerModal");
    this.scoreXDisplay = document.getElementById("scoreX");
    this.scoreODisplay = document.getElementById("scoreO");
    this.totalGamesDisplay = document.getElementById("totalGames");
    this.drawsDisplay = document.getElementById("draws");
    this.winRateDisplay = document.getElementById("winRate");
    this.player1NameDisplay = document.getElementById("player1NameDisplay");
    this.player2NameDisplay = document.getElementById("player2NameDisplay");

    // Audio elements
    this.clickSound = document.getElementById("clickSound");
    this.winSound = document.getElementById("winSound");

    // Initialize
    this.init();
  }

  init() {
    this.loadScores();
    this.setupEventListeners();
    this.createParticles();
  }

  setupEventListeners() {
    document
      .getElementById("humanVsHumanBtn")
      .addEventListener("click", () => this.selectMode("human"));
    document
      .getElementById("humanVsComputerBtn")
      .addEventListener("click", () => this.selectMode("computer"));
    document.getElementById("namesForm").addEventListener("submit", (e) => {
      e.preventDefault();
      this.startGameWithNames();
    });
    document
      .getElementById("backBtn")
      .addEventListener("click", () => this.goBackToModeSelection());

    this.cells.forEach((cell, index) => {
      cell.addEventListener("click", () => this.handleCellClick(index));
    });

    this.restartBtn.addEventListener("click", () => this.restartGame());
    this.resetScoreBtn.addEventListener("click", () => this.resetScore());
    this.soundToggle.addEventListener("click", () => this.toggleSound());
    this.playAgainBtn.addEventListener("click", () =>
      this.closeModalAndRestart(),
    );

    this.winnerModal.addEventListener("click", (e) => {
      if (e.target === this.winnerModal) this.closeModalAndRestart();
    });

    document.addEventListener("keydown", (e) => {
      if (
        (e.key === "r" || e.key === "R") &&
        this.gameContainer.style.display !== "none"
      )
        this.restartGame();
      if (e.key === "Escape") this.closeModalAndRestart();
    });
  }

  selectMode(mode) {
    this.gameMode = mode;
    this.welcomeScreen.style.display = "none";
    this.namesScreen.style.display = "block";

    const player2Group = document.getElementById("player2Group");
    const player2Input = document.getElementById("player2Name");

    if (mode === "computer") {
      player2Group.style.display = "none";
      player2Input.removeAttribute("required");
      this.player2Name = "Computer 🤖";
    } else {
      player2Group.style.display = "block";
      player2Input.setAttribute("required", "required");
    }
  }

  goBackToModeSelection() {
    this.welcomeScreen.style.display = "block";
    this.namesScreen.style.display = "none";
    document.getElementById("namesForm").reset();
  }

  startGameWithNames() {
    this.player1Name =
      document.getElementById("player1Name").value.trim() || "Player X";
    this.player2Name =
      this.gameMode === "human"
        ? document.getElementById("player2Name").value.trim() || "Player O"
        : "Computer 🤖";

    this.player1NameDisplay.textContent = this.player1Name;
    this.player2NameDisplay.textContent = this.player2Name;
    this.namesScreen.style.display = "none";
    this.gameContainer.style.display = "block";

    this.updateScoreDisplay();
    this.updateStatsDisplay();
    this.updateStatusDisplay();
  }

  handleCellClick(index) {
    if (this.board[index] !== "" || !this.gameActive) return;
    if (this.gameMode === "computer" && this.currentPlayer === "O") return;

    this.makeMove(index);
    this.playSound(this.clickSound);

    const result = this.checkResult();
    if (
      result === "continue" &&
      this.gameMode === "computer" &&
      this.currentPlayer === "O"
    ) {
      setTimeout(() => this.makeComputerMove(), 600);
    }
  }

  makeMove(index) {
    this.board[index] = this.currentPlayer;
    const cell = this.cells[index];
    cell.textContent = this.currentPlayer === "X" ? "❌" : "⭕";
    cell.classList.add("taken");
    cell.style.animation = "none";
    setTimeout(() => {
      cell.style.animation =
        "cellPop 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)";
    }, 10);
  }

  // ============================================
  // ADVANCED MINIMAX AI (From First Script)
  // ============================================
  makeComputerMove() {
    if (!this.gameActive) return;

    const bestMove = this.minimax(this.board, "O").index;
    this.executeComputerMove(bestMove);
  }

  minimax(newBoard, player) {
    const availableSpots = newBoard
      .map((val, idx) => (val === "" ? idx : null))
      .filter((val) => val !== null);

    if (this.checkWinnerForMinimax(newBoard, "X")) return { score: -10 };
    if (this.checkWinnerForMinimax(newBoard, "O")) return { score: 10 };
    if (availableSpots.length === 0) return { score: 0 };

    const moves = [];
    for (let i = 0; i < availableSpots.length; i++) {
      const move = {};
      move.index = availableSpots[i];
      newBoard[availableSpots[i]] = player;

      if (player === "O") {
        const result = this.minimax(newBoard, "X");
        move.score = result.score;
      } else {
        const result = this.minimax(newBoard, "O");
        move.score = result.score;
      }

      newBoard[availableSpots[i]] = "";
      moves.push(move);
    }

    let bestMove;
    if (player === "O") {
      let bestScore = -10000;
      for (let i = 0; i < moves.length; i++) {
        if (moves[i].score > bestScore) {
          bestScore = moves[i].score;
          bestMove = i;
        }
      }
    } else {
      let bestScore = 10000;
      for (let i = 0; i < moves.length; i++) {
        if (moves[i].score < bestScore) {
          bestScore = moves[i].score;
          bestMove = i;
        }
      }
    }
    return moves[bestMove];
  }

  checkWinnerForMinimax(board, player) {
    return this.winningConditions.some((condition) =>
      condition.every((index) => board[index] === player),
    );
  }

  executeComputerMove(index) {
    this.makeMove(index);
    this.playSound(this.clickSound);
    this.checkResult();
  }

  checkResult() {
    let roundWon = false;
    let winningCombination = null;

    for (let i = 0; i < this.winningConditions.length; i++) {
      const [a, b, c] = this.winningConditions[i];
      if (
        this.board[a] &&
        this.board[a] === this.board[b] &&
        this.board[a] === this.board[c]
      ) {
        roundWon = true;
        winningCombination = [a, b, c];
        break;
      }
    }

    if (roundWon) {
      this.handleWin(winningCombination);
      return "win";
    }

    if (!this.board.includes("")) {
      this.handleDraw();
      return "draw";
    }

    this.switchPlayer();
    return "continue";
  }

  handleWin(winningCombination) {
    this.gameActive = false;
    winningCombination.forEach((index) =>
      this.cells[index].classList.add("win"),
    );

    this.scores[this.currentPlayer]++;
    this.scores.totalGames++;
    this.saveScores();
    this.updateScoreDisplay();
    this.updateStatsDisplay();
    this.playSound(this.winSound);

    setTimeout(() => this.showWinnerModal(), 800);
  }

  handleDraw() {
    this.gameActive = false;
    this.statusMessage.textContent = "It's a Draw! 🤝";
    this.currentPlayerIcon.style.display = "none";
    this.scores.draws++;
    this.scores.totalGames++;
    this.saveScores();
    this.updateScoreDisplay();
    this.updateStatsDisplay();
    setTimeout(() => this.showDrawModal(), 800);
  }

  switchPlayer() {
    this.currentPlayer = this.currentPlayer === "X" ? "O" : "X";
    this.updateStatusDisplay();
  }

  updateStatusDisplay() {
    const icon = this.currentPlayer === "X" ? "❌" : "⭕";
    const playerName =
      this.currentPlayer === "X" ? this.player1Name : this.player2Name;
    this.currentPlayerIcon.textContent = icon;
    this.currentPlayerIcon.style.display = "inline-block";
    this.statusMessage.textContent = `${playerName}'s Turn`;
  }

  showWinnerModal() {
    const winnerEmoji = document.getElementById("winnerEmoji");
    const winnerTitle = document.getElementById("winnerTitle");
    const winnerMessage = document.getElementById("winnerMessage");

    winnerEmoji.textContent = this.currentPlayer === "X" ? "❌" : "⭕";
    winnerTitle.textContent = `${this.currentPlayer === "X" ? this.player1Name : this.player2Name} Wins!`;
    winnerMessage.textContent = "🎉 Congratulations! 🏆";

    this.winnerModal.classList.add("show");
    this.createConfetti();
  }

  showDrawModal() {
    document.getElementById("winnerEmoji").textContent = "🤝";
    document.getElementById("winnerTitle").textContent = "It's a Draw!";
    document.getElementById("winnerMessage").textContent =
      "Great game! Try again! 🎮";
    this.winnerModal.classList.add("show");
  }

  closeModalAndRestart() {
    this.winnerModal.classList.remove("show");
    setTimeout(() => this.quickRestart(), 300);
  }

  quickRestart() {
    this.board = ["", "", "", "", "", "", "", "", ""];

    // 🔁 Feature from first script: Switch starter every round
    this.startingPlayer = this.startingPlayer === "X" ? "O" : "X";
    this.currentPlayer = this.startingPlayer;

    this.gameActive = true;
    this.cells.forEach((cell) => {
      cell.textContent = "";
      cell.classList.remove("taken", "win");
      cell.style.animation = "";
    });

    this.updateStatusDisplay();

    // If computer is O and it's O's turn to start
    if (this.gameMode === "computer" && this.currentPlayer === "O") {
      setTimeout(() => this.makeComputerMove(), 600);
    }
  }

  restartGame() {
    this.goToWelcomeScreen();
  }

  goToWelcomeScreen() {
    this.gameContainer.style.display = "none";
    this.welcomeScreen.style.display = "block";
    this.namesScreen.style.display = "none";
    this.board = ["", "", "", "", "", "", "", "", ""];
    this.startingPlayer = "X";
    this.currentPlayer = "X";
    this.gameActive = true;
    this.cells.forEach((cell) => {
      cell.textContent = "";
      cell.classList.remove("taken", "win");
    });
    document.getElementById("namesForm").reset();
    this.winnerModal.classList.remove("show");
  }

  resetScore() {
    if (confirm("Are you sure you want to reset all scores?")) {
      this.scores = { X: 0, O: 0, draws: 0, totalGames: 0 };
      this.saveScores();
      this.updateScoreDisplay();
      this.updateStatsDisplay();
      this.goToWelcomeScreen();
    }
  }

  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    document.getElementById("soundIcon").textContent = this.soundEnabled
      ? "🔊"
      : "🔇";
    localStorage.setItem("soundEnabled", this.soundEnabled);
  }

  playSound(audio) {
    if (this.soundEnabled && audio) {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    }
  }

  updateScoreDisplay() {
    this.scoreXDisplay.textContent = this.scores.X;
    this.scoreODisplay.textContent = this.scores.O;
  }

  updateStatsDisplay() {
    this.totalGamesDisplay.textContent = this.scores.totalGames;
    this.drawsDisplay.textContent = this.scores.draws;
    const totalWins = this.scores.X + this.scores.O;
    const winRate =
      this.scores.totalGames > 0
        ? Math.round((totalWins / this.scores.totalGames) * 100)
        : 0;
    this.winRateDisplay.textContent = `${winRate}%`;
  }

  saveScores() {
    localStorage.setItem("ticTacToeScores", JSON.stringify(this.scores));
  }

  loadScores() {
    const saved = localStorage.getItem("ticTacToeScores");
    if (saved) this.scores = JSON.parse(saved);
    const soundPref = localStorage.getItem("soundEnabled");
    if (soundPref !== null) {
      this.soundEnabled = soundPref === "true";
      document.getElementById("soundIcon").textContent = this.soundEnabled
        ? "🔊"
        : "🔇";
    }
  }

  createParticles() {
    const container = document.getElementById("particles");
    for (let i = 0; i < 20; i++) {
      const p = document.createElement("div");
      p.className = "particle";
      p.style.cssText = `position:absolute;width:${Math.random() * 10 + 5}px;height:${Math.random() * 10 + 5}px;background:${i % 2 === 0 ? "#667EEA" : "#FF6B9D"};border-radius:50%;left:${Math.random() * 100}%;top:${Math.random() * 100}%;opacity:${Math.random() * 0.5 + 0.1};animation:float ${Math.random() * 10 + 15}s linear infinite;`;
      container.appendChild(p);
    }
  }

  createConfetti() {
    const container = document.getElementById("confetti");
    container.innerHTML = "";
    const colors = ["#FF6B9D", "#667EEA", "#FFC837", "#00D9A5", "#FF5370"];
    for (let i = 0; i < 50; i++) {
      const c = document.createElement("div");
      c.style.cssText = `position:absolute;width:10px;height:10px;background:${colors[Math.floor(Math.random() * colors.length)]};left:${Math.random() * 100}%;top:-10px;transform:rotate(${Math.random() * 360}deg);animation:confettiFall ${Math.random() * 3 + 2}s ease-in forwards;`;
      container.appendChild(c);
    }
  }
}

// Initialize Game
let game;
document.addEventListener("DOMContentLoaded", () => {
  game = new TicTacToeGame();

  // Hover effects
  document.querySelectorAll(".cell").forEach((cell) => {
    cell.addEventListener("mouseenter", function () {
      if (!this.classList.contains("taken") && game.gameActive) {
        if (
          game.gameMode === "human" ||
          (game.gameMode === "computer" && game.currentPlayer === "X")
        ) {
          this.style.opacity = "0.3";
          this.textContent = game.currentPlayer === "X" ? "❌" : "⭕";
        }
      }
    });
    cell.addEventListener("mouseleave", function () {
      if (!this.classList.contains("taken")) {
        this.style.opacity = "1";
        this.textContent = "";
      }
    });
  });
});

document.body.style.userSelect = "none";
