// Stopwatch logic (same as before)
let startTime = 0;
let elapsedTime = 0;
let timerInterval;

const display = document.getElementById('display');
const laps = document.getElementById('laps');

document.getElementById('start').addEventListener('click', () => {
  startTime = Date.now() - elapsedTime;
  clearInterval(timerInterval);
  timerInterval = setInterval(updateTime, 10);
});

document.getElementById('pause').addEventListener('click', () => {
  clearInterval(timerInterval);
  elapsedTime = Date.now() - startTime;
});

document.getElementById('reset').addEventListener('click', () => {
  clearInterval(timerInterval);
  startTime = 0;
  elapsedTime = 0;
  display.textContent = "00:00:00.00";
  laps.innerHTML = '';
});

document.getElementById('lap').addEventListener('click', () => {
  if (display.textContent !== "00:00:00.00") {
    const li = document.createElement('li');
    li.textContent = display.textContent;
    laps.appendChild(li);
  }
});

function updateTime() {
  const time = Date.now() - startTime;
  const milliseconds = Math.floor((time % 1000) / 10);
  const seconds = Math.floor((time / 1000) % 60);
  const minutes = Math.floor((time / (1000 * 60)) % 60);
  const hours = Math.floor(time / (1000 * 60 * 60));

  display.textContent =
    `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(milliseconds)}`;
}

function pad(num) { return num.toString().padStart(2, '0'); }

// Background generators (optional: same as you used before)
const bg = document.querySelector('.background');


function createSparkle() {
  const sparkle = document.createElement('div');
  sparkle.className = 'sparkle';
  sparkle.style.left = Math.random() * 100 + 'vw';
  sparkle.style.top = Math.random() * 100 + 'vh';
  sparkle.style.animationDuration = 2 + Math.random() * 2 + 's';
  bg.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 5000);
}

setInterval(createSparkle, 220);
