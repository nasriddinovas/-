const symbols = ["🚀", "🎧", "🔥", "⚡", "🌙", "💎", "🎮", "🍀"];

const board = document.getElementById("board");
const movesDisplay = document.getElementById("moves");
const pairsDisplay = document.getElementById("pairs");
const timerDisplay = document.getElementById("timer");
const messageDisplay = document.getElementById("message");
const restartBtn = document.getElementById("restart-btn");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matchedPairs = 0;
let seconds = 0;
let timerId = null;

function shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function formatTime(totalSeconds) {
    const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const secs = String(totalSeconds % 60).padStart(2, "0");
    return `${mins}:${secs}`;
}

function startTimer() {
    if (timerId !== null) return;
    timerId = setInterval(() => {
        seconds++;
        timerDisplay.textContent = formatTime(seconds);
    }, 1000);
}

function stopTimer() {
    clearInterval(timerId);
    timerId = null;
}

function resetTurn() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

function handleCardClick(card) {
    if (lockBoard || card === firstCard || card.classList.contains("matched")) {
        return;
    }

    startTimer();
    card.classList.add("flipped");

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    lockBoard = true;
    moves++;
    movesDisplay.textContent = moves;

    const isMatch = firstCard.dataset.symbol === secondCard.dataset.symbol;

    if (isMatch) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");
        matchedPairs++;
        pairsDisplay.textContent = matchedPairs;

        if (matchedPairs === symbols.length) {
            stopTimer();
            messageDisplay.textContent = `Победа! Все пары найдены за ${moves} ходов (${formatTime(seconds)})`;
            messageDisplay.className = "message win";
        } else {
            messageDisplay.textContent = "Отлично, пара найдена!";
            messageDisplay.className = "message";
        }

        resetTurn();
    } else {
        messageDisplay.textContent = "Не совпало, попробуй ещё раз";
        messageDisplay.className = "message";

        setTimeout(() => {
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");
            resetTurn();
        }, 800);
    }
}

function initGame() {
    stopTimer();
    resetTurn();
    moves = 0;
    matchedPairs = 0;
    seconds = 0;

    movesDisplay.textContent = "0";
    pairsDisplay.textContent = "0";
    timerDisplay.textContent = "00:00";
    messageDisplay.textContent = "Нажми на любую карточку, чтобы начать";
    messageDisplay.className = "message";

    board.innerHTML = "";
    const deck = shuffle([...symbols, ...symbols]);

    deck.forEach((symbol, index) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "card";
        card.dataset.symbol = symbol;
        card.setAttribute("aria-label", `Карточка ${index + 1}`);

        card.innerHTML = `
            <span class="card-face card-front">?</span>
            <span class="card-face card-back">${symbol}</span>
        `;

        card.addEventListener("click", () => handleCardClick(card));
        board.appendChild(card);
    });
}

restartBtn.addEventListener("click", initGame);
initGame();