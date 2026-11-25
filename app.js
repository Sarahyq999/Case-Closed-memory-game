
 // Constants
const openInstrucationsButtonEl = document.querySelector('#open-instructions');
const instructionsModelEl = document.querySelector('#instructions');
const closeInstruactionsButtonEl = document.querySelector('#close-instructions');

const story = document.querySelector('#story');
const game = document.querySelector('#game');
const startBtn = document.querySelector('#start-btn');
const timeLeftEL = document.querySelector('#timer');
const resultEl = document.querySelector('#result');
const restartBtn = document.querySelector('#restart-btn');
const resultRestartBtn = document.querySelector('#Restart');
const isItmatched = document.querySelector('#matched');
const messageEl = document.querySelector('#message');



const cardElements = document.querySelectorAll('.card');

// Game variables
let cards = [];
let firstCard = null;
let secondCard = null;
let countMatched = 0;
let checking = false;

let timeLeft = 60;
let timerId = null;
let flipBackId = null;


// Home page instructions
if (openInstrucationsButtonEl) {
    openInstrucationsButtonEl.addEventListener('click', () => {
        instructionsModelEl.showModal();
    });

    closeInstruactionsButtonEl.addEventListener('click', () => {
        instructionsModelEl.close();
    });
}


// Timer
if (timeLeftEL) {
    timeLeftEL.textContent = timeLeft;
}

function updateTimer() {
    if (timeLeft > 0) {
        timeLeft--;
        timeLeftEL.textContent = timeLeft;
    }

    if (timeLeft === 0) {
        showResult(false);
    }
}


// Show win or lose result
function showResult(didWin) {
    clearInterval(timerId);
    timerId = null;

    game.hidden = true;
    resultEl.hidden = false;

    if (didWin) {
        resultEl.querySelector('h2').textContent = 'Case Solved!';
        resultEl.querySelector('p').textContent =
            'Excellent work! You helped Sherlock find the missing diamond.';
    } else {
        resultEl.querySelector('h2').textContent = "Time's Up!";
        resultEl.querySelector('p').textContent =
            'The investigation is over. Try again!';
    }
}


// Start a new game or restart
function startGame() {
    // Stop any previous timer
    clearInterval(timerId);
    clearTimeout(flipBackId);

    // Reset variables
    firstCard = null;
    secondCard = null;
    countMatched = 0;
    checking = false;
    timeLeft = 60;

    // Reset text
    timeLeftEL.textContent = timeLeft;
    isItmatched.textContent = countMatched;
    messageEl.textContent = 'Find all the matching clues!';

    // Repeat and shuffle the clues
    cards = clues.concat(clues);
    cards.sort(() => Math.random() - 0.5);

    // Hide all images and enable all cards
    cardElements.forEach((card) => {
        card.textContent = '?';
        card.disabled = false;
    });

    // Show the game
    story.hidden = true;
    resultEl.hidden = true;
    game.hidden = false;

    // Start the timer
    timerId = setInterval(updateTimer, 1000);
}


// Card flipping and matching
cardElements.forEach((card, index) => {

    card.addEventListener('click', () => {

        // Ignore clicks while checking or on an opened card
        if (game.hidden || checking || card.disabled || card === firstCard) {
            return;
        }

        // Get the clue for this card
        const clue = cards[index];

        // Show the image
        const img = document.createElement('img');
        img.src = clue;
        img.alt = 'Clue';
        img.width = 90;

        card.textContent = '';
        card.appendChild(img);

        // Save the first card
        if (firstCard === null) {
            firstCard = card;

        // Save the second card
        } else if (secondCard === null) {
            secondCard = card;

            // Compare the two images
            if (firstCard.querySelector('img').src ===
                secondCard.querySelector('img').src) {

                // Match: keep both cards open
                countMatched++;
                isItmatched.textContent = countMatched;

                firstCard.disabled = true;
                secondCard.disabled = true;

                firstCard = null;
                secondCard = null;

                // Check if all six pairs are matched
                if (countMatched === clues.length) {
                    showResult(true);
                }

            } else {
                // Not a match: stop extra clicks
                checking = true;

                // Hide both images after one second
                flipBackId = setTimeout(() => {
                    firstCard.textContent = '?';
                    secondCard.textContent = '?';

                    firstCard = null;
                    secondCard = null;
                    checking = false;
                    flipBackId = null;
                }, 1000);
            }
        }
    });
});


// Start Investigation button
if (startBtn) {
    startBtn.addEventListener('click', startGame);
}

// Restart button inside the game
if (restartBtn) {
    restartBtn.addEventListener('click', startGame);
}

// Restart button on the result screen
if (resultRestartBtn) {
    resultRestartBtn.addEventListener('click', startGame);
}
