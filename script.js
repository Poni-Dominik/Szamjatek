let randomNumber;
let attempts;
let startTime;
let timerInterval;

let leaderboard = [];

function startTimer() {
    startTime = Date.now();
    timerInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        document.getElementById('timer').textContent = elapsed;
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function checkGuess() {
    const guess = parseInt(document.getElementById('guessInput').value);
    const message = document.getElementById('message');

    if (isNaN(guess)) {
        message.textContent = "Kérlek, írj be egy számot!";
        return;
    }

    if (guess < 1 || guess > 100) {
        message.textContent = "Csak 1 és 100 közötti szám lehet!";
        return;
    }

    attempts++;
    document.getElementById('attempts').textContent = attempts;

    if (guess < randomNumber) {
        message.textContent = "Túl kicsi!";
    } else if (guess > randomNumber) {
        message.textContent = "Túl nagy!";
    } else {
        stopTimer();
        const elapsedTime = Math.floor((Date.now() - startTime) / 1000);
        message.textContent = `Gratulálok! Eltaláltad ${attempts} próbálkozásból, ${elapsedTime} másodperc alatt.`;
        document.getElementById('newGameBtn').style.display = 'inline-block';
        updateLeaderboard(elapsedTime, attempts);
    }

    document.getElementById('guessInput').value = '';
}

function updateLeaderboard(time, tries) {
    leaderboard.push({ time, tries });
    leaderboard.sort((a, b) => {
        if (a.time === b.time) return a.tries - b.tries;
        return a.time - b.time;
    });
    leaderboard = leaderboard.slice(0, 5);

    const list = document.getElementById('leaderboard');
    list.innerHTML = '';
    leaderboard.forEach((entry, index) => {
        list.innerHTML += `<li>${entry.time} mp / ${entry.tries} tipp</li>`;
    });
}

function newGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    document.getElementById('attempts').textContent = attempts;
    document.getElementById('message').textContent = '';
    document.getElementById('guessInput').value = '';
    document.getElementById('newGameBtn').style.display = 'none';
    document.getElementById('timer').textContent = '0';
    stopTimer();
    startTimer();
}

window.onload = newGame;
