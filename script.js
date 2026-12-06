// Game variables
let score = 0;
let currentQuestion = 0;
let streak = 0;
let timeLeft = 30;
let timerInterval = null;
let difficulty = 'easy';
let highScore = 0;
let questionsAsked = 0;
let correctAnswers = 0;

// Game questions database
const questionsDatabase = {
    easy: [
        { emojis: '🎬🦁👑', answer: 'lion king', category: 'Movie', hint: 'Disney classic' },
        { emojis: '🍕🍔🍟', answer: 'fast food', category: 'Food', hint: 'Quick meals' },
        { emojis: '🌙⭐✨', answer: 'night', category: 'Nature', hint: 'After sunset' },
        { emojis: '☕🥐🌅', answer: 'breakfast', category: 'Food', hint: 'Morning meal' },
        { emojis: '🐶🐱🐭', answer: 'pets', category: 'Animals', hint: 'Home companions' },
        { emojis: '📱💻🖥️', answer: 'technology', category: 'Objects', hint: 'Electronic devices' },
        { emojis: '⚽🏀🎾', answer: 'sports', category: 'Activities', hint: 'Physical games' },
        { emojis: '🌞🌴🏖️', answer: 'beach', category: 'Place', hint: 'Summer vacation spot' },
        { emojis: '🎂🎈🎉', answer: 'birthday', category: 'Event', hint: 'Annual celebration' },
        { emojis: '🚗🚕🚙', answer: 'car', category: 'Vehicle', hint: 'Road transport' }
    ],
    medium: [
        { emojis: '🕷️👨🦸', answer: 'spiderman', category: 'Movie', hint: 'Marvel superhero' },
        { emojis: '🧊❄️👸', answer: 'frozen', category: 'Movie', hint: 'Let it go!' },
        { emojis: '🦇🤵🌃', answer: 'batman', category: 'Movie', hint: 'Dark Knight' },
        { emojis: '🍫🏭🎫', answer: 'charlie and the chocolate factory', category: 'Movie', hint: 'Willy Wonka' },
        { emojis: '🌊🏄🐠', answer: 'finding nemo', category: 'Movie', hint: 'Lost clownfish' },
        { emojis: '👻🎃🏚️', answer: 'haunted house', category: 'Place', hint: 'Scary location' },
        { emojis: '🎸🎤🎵', answer: 'concert', category: 'Event', hint: 'Live music performance' },
        { emojis: '🌍✈️🗺️', answer: 'travel', category: 'Activity', hint: 'Exploring the world' },
        { emojis: '📚✏️🎓', answer: 'education', category: 'Concept', hint: 'Learning system' },
        { emojis: '💍👰🤵', answer: 'wedding', category: 'Event', hint: 'Marriage ceremony' }
    ],
    hard: [
        { emojis: '🌪️🌈🏠', answer: 'wizard of oz', category: 'Movie', hint: 'Follow yellow brick road' },
        { emojis: '🦖🌴🧬', answer: 'jurassic park', category: 'Movie', hint: 'Dinosaur theme park' },
        { emojis: '🎭😱🚿', answer: 'psycho', category: 'Movie', hint: 'Hitchcock thriller' },
        { emojis: '🌊🚢💎', answer: 'titanic', category: 'Movie', hint: 'Unsinkable ship' },
        { emojis: '🔫🕴️🎰', answer: 'james bond', category: 'Movie', hint: 'Agent 007' },
        { emojis: '👨‍🚀🌕🚀', answer: 'apollo 13', category: 'Movie', hint: 'Space mission' },
        { emojis: '🐘🎪🦋', answer: 'dumbo', category: 'Movie', hint: 'Flying elephant' },
        { emojis: '🧙‍♂️💍🗻', answer: 'lord of the rings', category: 'Movie', hint: 'One ring to rule them all' },
        { emojis: '🦈🏖️😱', answer: 'jaws', category: 'Movie', hint: 'Killer shark' },
        { emojis: '👽📞🚲', answer: 'et', category: 'Movie', hint: 'Phone home' }
    ]
};

// DOM Elements
const startBtn = document.getElementById('startBtn');
const submitBtn = document.getElementById('submitBtn');
const skipBtn = document.getElementById('skipBtn');
const restartBtn = document.getElementById('restartBtn');
const resetBtn = document.getElementById('resetBtn');
const guessInput = document.getElementById('guessInput');
const emojiDisplay = document.getElementById('emojiDisplay');
const hintDisplay = document.getElementById('hint');
const feedbackDisplay = document.getElementById('feedback');
const scoreDisplay = document.getElementById('score');
const levelDisplay = document.getElementById('level');
const timerDisplay = document.getElementById('timer');
const streakDisplay = document.getElementById('streakCount');
const instructionsDiv = document.getElementById('instructions');
const gameAreaDiv = document.getElementById('gameArea');
const gameResultDiv = document.getElementById('gameResult');
const resultTitle = document.getElementById('resultTitle');
const resultMessage = document.getElementById('resultMessage');
const finalScoreDisplay = document.getElementById('finalScore');
const highScoreDisplay = document.getElementById('highScoreDisplay');
const difficultyButtons = document.querySelectorAll('.difficulty-btn');

// Initialize game
function init() {
    loadHighScore();
    updateScoreDisplay();
    setupEventListeners();
}

// Setup event listeners
function setupEventListeners() {
    // Event 1: Start button click
    startBtn.addEventListener('click', startGame);
    
    // Event 2: Submit button click
    submitBtn.addEventListener('click', checkAnswer);
    
    // Event 3: Skip button click
    skipBtn.addEventListener('click', skipQuestion);
    
    // Event 4: Restart button click
    restartBtn.addEventListener('click', restartGame);
    
    // Event 5: Reset button click
    resetBtn.addEventListener('click', resetScore);
    
    // Event 6: Enter key press for input
    guessInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            checkAnswer();
        }
    });
    
    // Event 7: Difficulty selection
    difficultyButtons.forEach(button => {
        button.addEventListener('click', function() {
            selectDifficulty(this.dataset.level);
        });
    });
}

// Select difficulty level
function selectDifficulty(level) {
    difficulty = level;
    difficultyButtons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    levelDisplay.textContent = level.charAt(0).toUpperCase() + level.slice(1);
}

// Start game function
function startGame() {
    score = 0;
    currentQuestion = 0;
    streak = 0;
    questionsAsked = 0;
    correctAnswers = 0;
    timeLeft = 30;
    
    updateScoreDisplay();
    updateStreakDisplay();
    
    // Hide instructions and show game area
    instructionsDiv.classList.add('hidden');
    gameResultDiv.classList.add('hidden');
    gameAreaDiv.classList.remove('hidden');
    
    // Load first question
    loadQuestion();
    startTimer();
    
    // Focus input
    guessInput.focus();
}

// Load question based on difficulty
function loadQuestion() {
    const questions = questionsDatabase[difficulty];
    
    // Check if game should end
    if (currentQuestion >= questions.length) {
        endGame(true);
        return;
    }
    
    const question = questions[currentQuestion];
    
    // Update DOM elements
    emojiDisplay.textContent = question.emojis;
    hintDisplay.textContent = `Category: ${question.category} | Hint: ${question.hint}`;
    guessInput.value = '';
    feedbackDisplay.textContent = '';
    feedbackDisplay.className = 'feedback';
    
    // Reset timer
    timeLeft = 30;
    updateTimerDisplay();
    
    questionsAsked++;
}

// Start timer
function startTimer() {
    // Clear any existing timer
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    timerInterval = setInterval(function() {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            showFeedback('Time\'s up! ⏰', 'incorrect');
            setTimeout(function() {
                currentQuestion++;
                if (currentQuestion < questionsDatabase[difficulty].length) {
                    loadQuestion();
                    startTimer();
                } else {
                    endGame(true);
                }
            }, 2000);
        }
    }, 1000);
}

// Check answer
function checkAnswer() {
    const userGuess = guessInput.value.trim().toLowerCase();
    const correctAnswer = questionsDatabase[difficulty][currentQuestion].answer;
    
    // Validation
    if (userGuess === '') {
        showFeedback('Please enter an answer! ⚠️', 'incorrect');
        return;
    }
    
    // Check if correct
    if (userGuess === correctAnswer) {
        // Correct answer logic
        const points = calculatePoints();
        score += points;
        correctAnswers++;
        streak++;
        
        showFeedback(`🎉 Correct! +${points} points`, 'correct');
        updateScoreDisplay();
        updateStreakDisplay();
        
        // Move to next question after delay
        setTimeout(function() {
            currentQuestion++;
            if (currentQuestion < questionsDatabase[difficulty].length) {
                loadQuestion();
            } else {
                endGame(true);
            }
        }, 1500);
    } else {
        // Incorrect answer logic
        streak = 0;
        showFeedback(`❌ Wrong! The answer was: ${correctAnswer}`, 'incorrect');
        updateStreakDisplay();
        
        // Move to next question after delay
        setTimeout(function() {
            currentQuestion++;
            if (currentQuestion < questionsDatabase[difficulty].length) {
                loadQuestion();
            } else {
                endGame(true);
            }
        }, 2500);
    }
}

// Calculate points based on difficulty and time
function calculatePoints() {
    let basePoints = 10;
    
    // Difficulty multiplier
    if (difficulty === 'medium') {
        basePoints = 20;
    } else if (difficulty === 'hard') {
        basePoints = 30;
    }
    
    // Time bonus
    const timeBonus = Math.floor(timeLeft / 5) * 5;
    
    // Streak bonus
    const streakBonus = streak * 5;
    
    return basePoints + timeBonus + streakBonus;
}

// Skip question
function skipQuestion() {
    const correctAnswer = questionsDatabase[difficulty][currentQuestion].answer;
    streak = 0;
    
    showFeedback(`⏭️ Skipped! The answer was: ${correctAnswer}`, 'skipped');
    updateStreakDisplay();
    
    setTimeout(function() {
        currentQuestion++;
        if (currentQuestion < questionsDatabase[difficulty].length) {
            loadQuestion();
        } else {
            endGame(true);
        }
    }, 2000);
}

// End game
function endGame(completed) {
    // Stop timer
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    // Hide game area and show result
    gameAreaDiv.classList.add('hidden');
    gameResultDiv.classList.remove('hidden');
    
    // Update final score
    finalScoreDisplay.textContent = score;
    
    // Determine result message
    const accuracy = questionsAsked > 0 ? ((correctAnswers / questionsAsked) * 100).toFixed(1) : 0;
    
    if (score === 0) {
        resultTitle.textContent = 'Game Over! 😢';
        resultMessage.innerHTML = `Your final score: <span id="finalScore">${score}</span><br>Better luck next time!`;
    } else if (accuracy >= 80) {
        resultTitle.textContent = 'Excellent! 🏆';
        resultMessage.innerHTML = `Your final score: <span id="finalScore">${score}</span><br>Accuracy: ${accuracy}%<br>You're an emoji expert!`;
    } else if (accuracy >= 50) {
        resultTitle.textContent = 'Good Job! 👍';
        resultMessage.innerHTML = `Your final score: <span id="finalScore">${score}</span><br>Accuracy: ${accuracy}%<br>Keep practicing!`;
    } else {
        resultTitle.textContent = 'Game Over! 🎮';
        resultMessage.innerHTML = `Your final score: <span id="finalScore">${score}</span><br>Accuracy: ${accuracy}%<br>Try again!`;
    }
    
    // Check and update high score
    if (score > highScore) {
        highScore = score;
        saveHighScore();
        highScoreDisplay.textContent = `🎉 New High Score: ${highScore}! 🎉`;
    } else {
        highScoreDisplay.textContent = `High Score: ${highScore}`;
    }
}

// Restart game
function restartGame() {
    // Reset game state
    currentQuestion = 0;
    streak = 0;
    
    // Clear timer
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    // Show instructions again
    gameResultDiv.classList.add('hidden');
    instructionsDiv.classList.remove('hidden');
}

// Reset score and high score
function resetScore() {
    if (confirm('Are you sure you want to reset your high score?')) {
        highScore = 0;
        score = 0;
        saveHighScore();
        updateScoreDisplay();
        
        highScoreDisplay.textContent = 'High Score Reset!';
        
        setTimeout(function() {
            restartGame();
        }, 1000);
    }
}

// Show feedback message
function showFeedback(message, type) {
    feedbackDisplay.textContent = message;
    feedbackDisplay.className = `feedback ${type}`;
}

// Update score display
function updateScoreDisplay() {
    scoreDisplay.textContent = score;
}

// Update timer display
function updateTimerDisplay() {
    timerDisplay.textContent = timeLeft;
    
    // Change color based on time left
    if (timeLeft <= 10) {
        timerDisplay.style.color = '#ff4444';
    } else {
        timerDisplay.style.color = 'white';
    }
}

// Update streak display
function updateStreakDisplay() {
    streakDisplay.textContent = streak;
}

// Load high score from Local Storage
function loadHighScore() {
    const savedHighScore = localStorage.getItem('emojiGameHighScore');
    if (savedHighScore !== null) {
        highScore = parseInt(savedHighScore);
    }
}

// Save high score to Local Storage
function saveHighScore() {
    localStorage.setItem('emojiGameHighScore', highScore.toString());
}

// Initialize game when page loads
init();
