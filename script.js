const SENTENCES = [
  'A prática constante é o caminho mais curto para dominar qualquer habilidade nova.',
  'O rio corre calmo entre as pedras enquanto o sol se põe atrás das montanhas.',
  'Programar é como resolver um quebra-cabeça que muda de forma a cada tentativa.',
  'Um bom café pela manhã pode transformar completamente o resto do dia.',
  'A tecnologia avança tão rápido que ontem já parece história antiga.',
  'Livros são portais silenciosos para mundos que nunca imaginamos existir.',
  'Persistência e paciência resolvem mais problemas do que pressa e ansiedade.',
];

const textDisplay = document.getElementById('text-display');
const input = document.getElementById('input');
const timerEl = document.getElementById('timer');
const wpmEl = document.getElementById('wpm');
const accuracyEl = document.getElementById('accuracy');
const restartBtn = document.getElementById('restart');

const DURATION = 60;
let currentText = '';
let timeLeft = DURATION;
let timerInterval = null;
let started = false;
let totalTyped = 0;
let totalErrors = 0;

function pickSentence() {
  return SENTENCES[Math.floor(Math.random() * SENTENCES.length)];
}

function renderText() {
  const typed = input.value;
  textDisplay.innerHTML = currentText
    .split('')
    .map((char, i) => {
      if (i < typed.length) {
        const cls = typed[i] === char ? 'correct' : 'incorrect';
        return `<span class="${cls}">${char}</span>`;
      }
      if (i === typed.length) {
        return `<span class="current">${char}</span>`;
      }
      return `<span>${char}</span>`;
    })
    .join('');
}

function startTest() {
  currentText = pickSentence();
  timeLeft = DURATION;
  started = false;
  totalTyped = 0;
  totalErrors = 0;
  input.value = '';
  input.disabled = false;
  timerEl.textContent = timeLeft;
  wpmEl.textContent = '0';
  accuracyEl.textContent = '100%';
  clearInterval(timerInterval);
  renderText();
  input.focus();
}

function finishTest() {
  clearInterval(timerInterval);
  input.disabled = true;
  calculateStats(true);
}

function calculateStats(final = false) {
  const elapsedMinutes = (DURATION - timeLeft) / 60 || (DURATION / 60);
  const typed = input.value;
  let correctChars = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === currentText[i]) correctChars++;
  }
  const words = correctChars / 5;
  const wpm = elapsedMinutes > 0 ? Math.round(words / elapsedMinutes) : 0;
  const accuracy = typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 100;

  wpmEl.textContent = wpm;
  accuracyEl.textContent = `${accuracy}%`;

  if (final) {
    textDisplay.innerHTML += `<p style="margin-top:10px;color:#3a1c71;font-weight:bold;">Tempo esgotado! ${wpm} PPM, ${accuracy}% de precisão.</p>`;
  }
}

input.addEventListener('input', () => {
  if (!started) {
    started = true;
    timerInterval = setInterval(() => {
      timeLeft--;
      timerEl.textContent = timeLeft;
      calculateStats();
      if (timeLeft <= 0) finishTest();
    }, 1000);
  }

  renderText();
  calculateStats();

  if (input.value.length >= currentText.length) {
    finishTest();
  }
});

restartBtn.addEventListener('click', startTest);

startTest();
