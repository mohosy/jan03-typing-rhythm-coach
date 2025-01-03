const passageEl = document.getElementById("passage");
const inputEl = document.getElementById("input");
const timerEl = document.getElementById("timer");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const streakEl = document.getElementById("streak");
const newPassageButton = document.getElementById("newPassage");
const resetButton = document.getElementById("reset");
const difficultyEl = document.getElementById("difficulty");

const texts = {
  easy: [
    "Small actions done daily can quietly reshape a whole year.",
    "Practice turns hesitation into a habit of confident movement.",
    "Simple routines protect creative energy from random noise."
  ],
  normal: [
    "A clear process reduces stress because it removes decisions from fragile moments.",
    "Good tools are useful, but consistent execution is usually what creates momentum.",
    "You can improve almost anything by measuring one signal and reviewing it every week."
  ],
  hard: [
    "Complex systems fail when assumptions remain hidden, so explicit constraints are part of design quality.",
    "Reliable teams communicate tradeoffs early, document decisions, and revisit them when conditions shift.",
    "Great software often comes from boring discipline: tests, small iterations, and thoughtful naming."
  ]
};

let target = "";
let startedAt = null;
let timer = null;
let streak = 0;

function choosePassage() {
  const level = difficultyEl.value;
  const list = texts[level];
  target = list[Math.floor(Math.random() * list.length)];
  passageEl.textContent = target;
}

function resetRun() {
  inputEl.value = "";
  startedAt = null;
  clearInterval(timer);
  timer = null;
  streak = 0;
  timerEl.textContent = "Time: 0s";
  wpmEl.textContent = "WPM: 0";
  accuracyEl.textContent = "Accuracy: 100%";
  streakEl.textContent = "Streak: 0";
  inputEl.focus();
}

function updateStats() {
  if (!startedAt) return;

  const elapsedSec = Math.max(1, Math.floor((Date.now() - startedAt) / 1000));
  const typed = inputEl.value;

  let correct = 0;
  for (let i = 0; i < typed.length; i += 1) {
    if (typed[i] === target[i]) correct += 1;
  }

  const minutes = elapsedSec / 60;
  const wpm = Math.round((correct / 5) / minutes);
  const accuracy = typed.length ? Math.round((correct / typed.length) * 100) : 100;

  const lastIndex = typed.length - 1;
  if (lastIndex >= 0 && typed[lastIndex] === target[lastIndex]) streak += 1;
  else if (typed.length) streak = Math.max(0, streak - 1);

  timerEl.textContent = `Time: ${elapsedSec}s`;
  wpmEl.textContent = `WPM: ${Math.max(0, wpm)}`;
  accuracyEl.textContent = `Accuracy: ${accuracy}%`;
  streakEl.textContent = `Streak: ${streak}`;

  accuracyEl.className = accuracy >= 95 ? "good" : accuracy < 85 ? "bad" : "";

  if (typed === target) {
    clearInterval(timer);
    timer = null;
  }
}

inputEl.addEventListener("input", () => {
  if (!startedAt) {
    startedAt = Date.now();
    timer = setInterval(updateStats, 250);
  }
  updateStats();
});

newPassageButton.addEventListener("click", () => {
  choosePassage();
  resetRun();
});

resetButton.addEventListener("click", resetRun);

difficultyEl.addEventListener("input", () => {
  choosePassage();
  resetRun();
});

choosePassage();
resetRun();
