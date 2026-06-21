const countEl = document.getElementById('count');
const increaseBtn = document.getElementById('increase');
const decreaseBtn = document.getElementById('decrease');
const resetBtn = document.getElementById('reset');
const stepDownBtn = document.getElementById('step-down');
const stepUpBtn = document.getElementById('step-up');
const stepSizeLabel = document.getElementById('step-size-label');
const lastAction = document.getElementById('last-action');
const historyList = document.getElementById('history-list');
const clearHistoryBtn = document.getElementById('clear-history');

let count = 0;
let stepSize = 1;
let history = [];

function renderCount() {
  countEl.textContent = count;
  stepSizeLabel.textContent = stepSize;
}

function renderHistory() {
  historyList.innerHTML = '';

  if (history.length === 0) {
    const empty = document.createElement('li');
    empty.textContent = 'No actions yet. Use the buttons above.';
    historyList.appendChild(empty);
    return;
  }

  history.slice(0, 5).forEach((entry) => {
    const item = document.createElement('li');
    item.textContent = entry;
    historyList.appendChild(item);
  });
}

function recordAction(message) {
  history.unshift(message);
  lastAction.textContent = message;
  renderHistory();
}

increaseBtn.addEventListener('click', () => {
  count += stepSize;
  recordAction(`Added ${stepSize}, count is ${count}.`);
  renderCount();
});

decreaseBtn.addEventListener('click', () => {
  count -= stepSize;
  recordAction(`Subtracted ${stepSize}, count is ${count}.`);
  renderCount();
});

resetBtn.addEventListener('click', () => {
  count = 0;
  recordAction('Count reset to zero.');
  renderCount();
});

stepDownBtn.addEventListener('click', () => {
  stepSize = Math.max(1, stepSize - 1);
  recordAction(`Step size changed to ${stepSize}.`);
  renderCount();
});

stepUpBtn.addEventListener('click', () => {
  stepSize += 1;
  recordAction(`Step size changed to ${stepSize}.`);
  renderCount();
});

clearHistoryBtn.addEventListener('click', () => {
  history = [];
  lastAction.textContent = 'History cleared';
  renderHistory();
});

renderCount();
renderHistory();
