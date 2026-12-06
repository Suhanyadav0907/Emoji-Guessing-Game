# 🎮 Emoji Guessing Game

An interactive browser-based game where players guess words, movies, or objects represented by emoji combinations.

## 🚀 How to Run

1. **Download all files** to the same folder:
   - `index.html`
   - `style.css`
   - `script.js`

2. **Open the game:**
   - Double-click on `index.html` to open it in your default browser
   - OR right-click `index.html` and select "Open with" → Choose your preferred browser

3. **Start playing:**
   - Select your difficulty level (Easy, Medium, or Hard)
   - Click "Start Game"
   - Type your guess and hit Enter or click Submit

## 🎯 Game Features

### Mandatory Requirements ✓
- ✅ HTML structure with game title, instructions, buttons, and game area
- ✅ Attractive CSS layout with gradients, colors, and responsive design
- ✅ JavaScript variables, functions, and conditional statements
- ✅ Multiple event listeners (7 implemented)
- ✅ Dynamic DOM manipulation
- ✅ Score system with display
- ✅ Start, Restart, and Reset functionality
- ✅ Win/Lose/Game Over messages

### Bonus Features ✓
- ⏱️ 30-second countdown timer per question
- 🎚️ Three difficulty levels (Easy, Medium, Hard)
- 💾 High score tracking using Local Storage
- ✨ Smooth animations and transitions
- 🔥 Streak counter with bonus points
- ⏭️ Skip question functionality
- 💡 Category hints for each question
- 📊 Accuracy percentage calculation

## 🎮 How to Play

1. **Select Difficulty**: Choose Easy, Medium, or Hard
2. **Start Game**: Click the "Start Game" button
3. **View Emojis**: Look at the emoji combination displayed
4. **Read Hints**: Check the category and hint for guidance
5. **Make a Guess**: Type your answer (not case-sensitive)
6. **Submit**: Press Enter or click "Submit"
7. **Score Points**: Earn points based on speed, difficulty, and streak
8. **Continue**: Move through all questions to complete the game

## 🏆 Scoring System

- **Easy Mode**: 10 base points
- **Medium Mode**: 20 base points
- **Hard Mode**: 30 base points
- **Time Bonus**: +5 points per 5 seconds remaining
- **Streak Bonus**: +5 points × current streak

## 📱 Responsive Design

The game works perfectly on:
- 💻 Desktop computers
- 📱 Tablets
- 📱 Mobile phones
- 🌐 All modern browsers

## 🛠️ Technologies Used

- **HTML5**: Semantic structure and game layout
- **CSS3**: Styling, animations, and responsive design
- **JavaScript (ES6)**: Game logic, DOM manipulation, and event handling

## 📂 File Structure

```
emoji-guessing-game/
│
├── index.html          # Main HTML structure
├── style.css           # All styling and animations
├── script.js           # Game logic and functionality
├── README.md           # This file
└── PROJECT_REPORT.md   # Detailed project documentation
```

## 🎓 Assignment Details

This project fulfills all requirements for Assignment-2 (Game Designing):
- Complete HTML, CSS, and JavaScript implementation
- Multiple event listeners and DOM manipulation
- Score system with game controls
- Win/Lose/Game Over conditions
- Bonus features including timer, difficulty levels, and Local Storage

## 📝 Project Report

For detailed documentation including:
- Game introduction and rules
- Interface design
- Code implementation with explanations
- Screenshots
- Learning outcomes

Please refer to `PROJECT_REPORT.md`

## 🎨 Game Screenshots

### Features at a Glance
- Beautiful gradient backgrounds
- Animated emoji displays
- Real-time score tracking
- Visual feedback for correct/incorrect answers
- Countdown timer with color warnings
- Streak counter with fire emoji
- High score persistence

## 🔧 Customization

Want to add your own questions? Edit the `questionsDatabase` object in `script.js`:

```javascript
easy: [
    { 
        emojis: '🎬🦁👑', 
        answer: 'lion king', 
        category: 'Movie', 
        hint: 'Disney classic' 
    },
    // Add more questions here
]
```

## 🌟 Credits

**Created by**: [Your Name]  
**Enrollment**: [Your Enrollment Number]  
**Assignment**: Game Designing (Assignment-2)  
**Course**: Interactive Web Development

## 📧 Support

If you encounter any issues or have questions, please contact your instructor or refer to the PROJECT_REPORT.md for detailed implementation explanations.

---

**Enjoy playing! 🎮🎉**
