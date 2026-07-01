const grid = document.querySelector('.grid');

let holes = [];
let score = 0;
let best = +localStorage.bestScore || 0;
let lives = 3;
let current = null;
let popTimer;
let countdown;

const scoreEl = document.getElementById('score');
const bestEl = document.getElementById('best');
const timeEl = document.getElementById('time');
const startBtn = document.getElementById('start');
const difficulty = document.getElementById('difficulty');
const duration = document.getElementById('duration');

bestEl.textContent = best;

// 建立九個洞
for (let i = 0; i < 9; i++) {
    const hole = document.createElement('div');
    hole.className = 'hole';
    hole.innerHTML = '<div class="mole">🐹</div>';

    hole.addEventListener('click', () => {
        if (hole === current) {
            score++;
            scoreEl.textContent = score;
            hole.querySelector('.mole').classList.remove('show');
            current = null;
        }
    });

    grid.appendChild(hole);
    holes.push(hole);
}

function showMole() {

    if (current) {
        current.querySelector('.mole').classList.remove('show');
    }

    current = holes[Math.floor(Math.random() * holes.length)];
    current.querySelector('.mole').classList.add('show');

    setTimeout(() => {

        if (current) {

            current.querySelector('.mole').classList.remove('show');
            current = null;

            lives--;

            document.querySelector(".top div").textContent =
                "❤️".repeat(lives) + "🤍".repeat(3 - lives);

            if (lives <= 0) {
                endGame();
            }
        }

    }, 600);

}

function endGame() {

    clearInterval(popTimer);
    clearInterval(countdown);

    if (score > best) {
        best = score;
        localStorage.bestScore = best;
    }

    alert(`Game Over!\nScore: ${score}`);

    location.reload();
}

startBtn.addEventListener('click', () => {

    score = 0;
    lives = 3;

    scoreEl.textContent = 0;
    bestEl.textContent = best;

    let time = Number(duration.value);

    timeEl.textContent = time;

    clearInterval(popTimer);
    clearInterval(countdown);

    popTimer = setInterval(showMole, Number(difficulty.value));

    countdown = setInterval(() => {

        time--;

        timeEl.textContent = time;

        if (time <= 0) {
            endGame();
        }

    }, 1000);

});