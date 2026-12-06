# Project Report: Emoji Guessing Game

---

## Cover Page

**Student Name:** [Your Name]  
**Enrollment Number:** [Your Enrollment Number]  
**Game Title:** Emoji Guessing Game  
**Subject:** Game Design Using HTML, CSS & JavaScript  
**Assignment:** Assignment-2  

---

## 1. Game Introduction

### Concept
The Emoji Guessing Game is an interactive browser-based game where players guess words, movies, or objects represented by emoji combinations. The game challenges players' pattern recognition and deduction skills while providing an entertaining experience.

### Objective
The main objective is to correctly guess what the displayed emojis represent within a time limit. Players earn points based on accuracy, speed, and difficulty level, aiming to achieve the highest possible score while maintaining a winning streak.

---

## 2. Game Rules

### How to Play
1. **Start the Game:** Select a difficulty level (Easy, Medium, or Hard) and click "Start Game"
2. **View Emojis:** Observe the emoji combination displayed on screen
3. **Read Hints:** Use the category and hint provided for guidance
4. **Make a Guess:** Type your answer in the input box
5. **Submit Answer:** Click "Submit" button or press Enter
6. **Time Limit:** Each question has a 30-second timer
7. **Skip Option:** Click "Skip" to move to the next question (no points awarded)
8. **Continue:** Progress through all questions in the selected difficulty

### Scoring System
- **Easy Mode:** 10 base points per correct answer
- **Medium Mode:** 20 base points per correct answer
- **Hard Mode:** 30 base points per correct answer
- **Time Bonus:** Additional 5 points for every 5 seconds remaining
- **Streak Bonus:** 5 points × current streak count
- **Total Points Formula:** Base Points + Time Bonus + Streak Bonus

### Win/Lose Conditions
- **Excellent (Win):** 80% or higher accuracy
- **Good Job:** 50-79% accuracy
- **Game Over (Lose):** Below 50% accuracy or 0 score

---

## 3. Game Interface Design

### Layout Structure
```
┌─────────────────────────────────────┐
│          GAME TITLE & SUBTITLE       │
├─────────────────────────────────────┤
│    Score    |   Level   |   Timer   │
├─────────────────────────────────────┤
│                                     │
│         EMOJI DISPLAY AREA          │
│            (Large emojis)            │
│                                     │
├─────────────────────────────────────┤
│        Category & Hint Section       │
├─────────────────────────────────────┤
│  [Input Box]  [Submit]  [Skip]      │
├─────────────────────────────────────┤
│          Feedback Message            │
│          Streak Counter              │
└─────────────────────────────────────┘
```

### Color Scheme
- **Primary Gradient:** Purple (#667eea) to (#764ba2)
- **Background:** Linear gradient for visual appeal
- **Accent Colors:** 
  - Success: Green (#28a745)
  - Warning: Yellow (#ffc107)
  - Error: Red (#dc3545)
- **Text:** Dark gray (#333) for readability

### Responsive Design
- Desktop: Full-width layout with side-by-side elements
- Tablet: Stacked info boxes, flexible game area
- Mobile: Vertical layout, full-width buttons

---

## 4. Technology Used

### HTML5
- Semantic structure with header, main sections, and divs
- Form elements for user input
- Button elements for game controls
- Organized content with IDs and classes for JavaScript manipulation

### CSS3
- Flexbox for responsive layouts
- CSS Grid for game information display
- Gradients for modern visual appeal
- Animations (fadeIn, bounce, slideIn, zoomIn)
- Media queries for responsive breakpoints
- Hover effects and transitions for interactivity
- Custom styling for buttons, inputs, and feedback

### JavaScript (ES6)
- Variables and constants for game state management
- Functions for modular code organization
- Conditional statements (if-else) for game logic
- Loops (forEach) for iteration
- Event listeners for user interactions
- DOM manipulation for dynamic content updates
- Local Storage API for data persistence
- Timer functionality with setInterval
- Object structures for question database

---

## 5. Implementation

### 5.1 HTML Structure - Game Area
```html
<div id="gameArea" class="game-area hidden">
    <div class="emoji-display" id="emojiDisplay">
        🎬🦁👑
    </div>
    <div class="hint" id="hint">Category: Movie</div>
    
    <div class="input-section">
        <input 
            type="text" 
            id="guessInput" 
            placeholder="Type your guess here..."
            autocomplete="off"
        />
        <button id="submitBtn" class="btn btn-submit">Submit</button>
        <button id="skipBtn" class="btn btn-skip">Skip</button>
    </div>
</div>
```
**Explanation:** This section creates the main game interface with emoji display, hint text, input field, and control buttons. The `hidden` class initially hides it until the game starts.

---

### 5.2 CSS Animation - Bounce Effect
```css
@keyframes bounce {
    0%, 100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-20px);
    }
}

.emoji-display {
    font-size: 5em;
    animation: bounce 0.6s ease;
}
```
**Explanation:** Creates a bouncing animation for the emoji display when a new question loads, making the game more engaging and drawing attention to the new emojis.

---

### 5.3 JavaScript - Event Listeners Setup
```javascript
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
```
**Explanation:** This function sets up all event listeners when the game initializes. It demonstrates multiple event handling including click events and keyboard events, satisfying the requirement of at least 2 addEventListener() calls.

---

### 5.4 JavaScript - Score Calculation Logic
```javascript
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
```
**Explanation:** This function uses conditional statements to calculate points based on difficulty level, remaining time, and streak count. It demonstrates the use of variables, conditionals, and mathematical operations.

---

### 5.5 JavaScript - DOM Manipulation
```javascript
function loadQuestion() {
    const questions = questionsDatabase[difficulty];
    
    if (currentQuestion >= questions.length) {
        endGame(true);
        return;
    }
    
    const question = questions[currentQuestion];
    
    // Update DOM elements dynamically
    emojiDisplay.textContent = question.emojis;
    hintDisplay.textContent = `Category: ${question.category} | Hint: ${question.hint}`;
    guessInput.value = '';
    feedbackDisplay.textContent = '';
    feedbackDisplay.className = 'feedback';
    
    timeLeft = 30;
    updateTimerDisplay();
    questionsAsked++;
}
```
**Explanation:** This function dynamically updates multiple DOM elements when loading a new question. It changes text content, clears input fields, and resets classes, demonstrating comprehensive DOM manipulation.

---

### 5.6 JavaScript - Timer Functionality
```javascript
function startTimer() {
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
```
**Explanation:** Implements a countdown timer using setInterval that decrements every second. When time runs out, it shows feedback and automatically loads the next question, demonstrating advanced function usage and game control flow.

---

### 5.7 JavaScript - Local Storage for High Score
```javascript
function loadHighScore() {
    const savedHighScore = localStorage.getItem('emojiGameHighScore');
    if (savedHighScore !== null) {
        highScore = parseInt(savedHighScore);
    }
}

function saveHighScore() {
    localStorage.setItem('emojiGameHighScore', highScore.toString());
}
```
**Explanation:** These functions implement high score persistence using the Local Storage API. The game saves the highest score achieved and loads it when the page is revisited, providing a continuous gaming experience.

---

### 5.8 JavaScript - Game Result Display
```javascript
function endGame(completed) {
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    gameAreaDiv.classList.add('hidden');
    gameResultDiv.classList.remove('hidden');
    
    finalScoreDisplay.textContent = score;
    
    const accuracy = questionsAsked > 0 ? ((correctAnswers / questionsAsked) * 100).toFixed(1) : 0;
    
    if (score === 0) {
        resultTitle.textContent = 'Game Over! 😢';
        resultMessage.innerHTML = `Your final score: <span>${score}</span><br>Better luck next time!`;
    } else if (accuracy >= 80) {
        resultTitle.textContent = 'Excellent! 🏆';
        resultMessage.innerHTML = `Your final score: <span>${score}</span><br>Accuracy: ${accuracy}%<br>You're an emoji expert!`;
    } else if (accuracy >= 50) {
        resultTitle.textContent = 'Good Job! 👍';
        resultMessage.innerHTML = `Your final score: <span>${score}</span><br>Accuracy: ${accuracy}%`;
    } else {
        resultTitle.textContent = 'Game Over! 🎮';
        resultMessage.innerHTML = `Your final score: <span>${score}</span><br>Accuracy: ${accuracy}%`;
    }
    
    if (score > highScore) {
        highScore = score;
        saveHighScore();
        highScoreDisplay.textContent = `🎉 New High Score: ${highScore}! 🎉`;
    }
}
```
**Explanation:** This function determines the game outcome based on accuracy percentage and displays appropriate Win/Lose/Game Over messages. It demonstrates complex conditional logic and DOM manipulation to show different results based on performance.

---

## 6. Game Screenshots

### Start Screen
- Welcome message with game title
- Instructions panel explaining how to play
- Difficulty level selector (Easy, Medium, Hard)
- Start Game button
- Score, Level, and Timer displays at the top

### Gameplay Screen
- Large emoji display area with animated entrance
- Category and hint information
- Input field for user guesses
- Submit and Skip buttons
- Real-time feedback messages (Correct/Incorrect)
- Streak counter showing current winning streak
- Live countdown timer changing color when time is low

### Winning Screen (Excellent - 80%+ accuracy)
- "Excellent! 🏆" title
- Final score display
- Accuracy percentage
- Congratulatory message
- High score notification if achieved
- Play Again and Reset Score buttons

### Losing Screen (Below 50% accuracy)
- "Game Over! 🎮" title
- Final score display
- Accuracy percentage
- Encouraging retry message
- Current high score display
- Play Again and Reset Score buttons

---

## 7. Features Implemented

### Mandatory Features ✓
1. **HTML Structure:** Game title, instructions, buttons, and game area
2. **CSS Design:** Attractive gradient layout, colors, and fully responsive design
3. **JavaScript Basics:** Variables, functions, and conditional statements throughout
4. **Event Handling:** 7 different addEventListener() implementations
5. **DOM Manipulation:** Dynamic updates to multiple elements (emojis, score, timer, feedback)
6. **Score System:** Comprehensive scoring with difficulty multipliers and bonuses
7. **Game Control:** Start, Restart, and Reset functionality fully implemented
8. **Game Result:** Win/Lose/Game Over messages based on performance

### Bonus Features ✓
1. **Timer:** 30-second countdown per question with visual warnings
2. **Multiple Difficulty Levels:** Easy (10 questions), Medium (10 questions), Hard (10 questions)
3. **High Score Tracking:** Local Storage implementation for persistence
4. **Animations:** fadeIn, bounce, slideIn, zoomIn transitions
5. **Additional Features:**
   - Streak counter with bonus points
   - Skip functionality
   - Category and hint system
   - Accuracy percentage calculation
   - Time-based bonus points
   - Input validation
   - Keyboard support (Enter key)
   - Color-coded feedback messages

---

## 8. Code Statistics

- **HTML:** 1 file, ~100 lines
- **CSS:** 1 file, ~450 lines
- **JavaScript:** 1 file, ~450 lines
- **Total Lines of Code:** ~1000 lines
- **Functions:** 15+ custom functions
- **Event Listeners:** 7 implementations
- **Questions Database:** 30 unique questions across 3 difficulty levels

---

## 9. Browser Compatibility

The game is compatible with:
- Google Chrome (Latest)
- Mozilla Firefox (Latest)
- Microsoft Edge (Latest)
- Safari (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## 10. Conclusion

### Learning Outcomes
Through this project, I gained practical experience in:

1. **DOM Manipulation:** Successfully implemented dynamic content updates, showing how JavaScript can interact with HTML elements in real-time.

2. **Event Handling:** Learned to handle multiple types of user interactions including clicks, keyboard input, and form submissions using addEventListener().

3. **Game Logic:** Developed understanding of game state management, scoring systems, and conditional flows that determine game outcomes.

4. **CSS Animations:** Created smooth, engaging visual effects using keyframe animations and transitions to enhance user experience.

5. **Responsive Design:** Implemented media queries and flexible layouts to ensure the game works seamlessly across different screen sizes.

6. **Data Persistence:** Utilized Local Storage API to save and retrieve high scores, understanding browser storage capabilities.

7. **Timer Implementation:** Learned to work with setInterval and clearInterval for time-based game mechanics.

8. **User Experience Design:** Focused on creating an intuitive, visually appealing interface with clear feedback and smooth interactions.

### Challenges Faced
- Synchronizing timer updates with game state transitions
- Implementing accurate score calculations with multiple bonus factors
- Ensuring responsive design works across all device sizes
- Managing game state to prevent bugs during rapid user interactions

### Future Improvements
1. **Sound Effects:** Add audio feedback for correct/incorrect answers and game events
2. **More Categories:** Expand question database to include more categories like songs, brands, countries
3. **Multiplayer Mode:** Implement competitive two-player functionality
4. **Difficulty Customization:** Allow users to mix questions from different difficulty levels
5. **Power-ups:** Add special abilities like time extensions or hint reveals
6. **Leaderboard:** Implement online leaderboard with username tracking
7. **Social Sharing:** Add functionality to share scores on social media
8. **Progressive Difficulty:** Automatically increase difficulty as player improves
9. **Custom Emoji Sets:** Allow users to create and share their own emoji puzzles
10. **Accessibility:** Add screen reader support and keyboard-only navigation

### Final Thoughts
This project successfully demonstrates the integration of HTML, CSS, and JavaScript to create an engaging, fully-functional browser-based game. All mandatory requirements have been met, and several bonus features have been implemented. The game provides an entertaining experience while showcasing core web development concepts and best practices.

---

**Project Completed By:** [Your Name]  
**Date:** [Current Date]  
**Instructor:** [Instructor Name]

