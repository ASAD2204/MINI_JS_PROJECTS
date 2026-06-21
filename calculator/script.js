const firstNumber = document.getElementById('first-number');
const secondNumber = document.getElementById('second-number');
const operation = document.getElementById('operation');
const calculateBtn = document.getElementById('calculate-btn');
const clearCalcBtn = document.getElementById('clear-calc');
const calcResult = document.getElementById('calc-result');
const lastResult = document.getElementById('last-result');
const historyCount = document.getElementById('history-count');
const calcHistory = document.getElementById('calc-history');
const clearHistoryBtn = document.getElementById('clear-history');
const digitPads = [...document.querySelectorAll('.digit-pad')];

let history = [];

function formatNumberDisplay(value) {
  return value === '' ? '' : value;
}

function appendDigit(target, digit) {
  if (target.value === '0' && digit !== '.') {
    target.value = digit;
    return;
  }

  if (digit === '.' && target.value.includes('.')) {
    return;
  }

  if (digit === '.' && target.value === '') {
    target.value = '0.';
    return;
  }

  target.value = `${target.value}${digit}`;
}

function buildDigitPad(pad, target) {
  const keys = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.', '⌫'];
  pad.innerHTML = '';

  keys.forEach((key) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = key;
    button.addEventListener('click', () => {
      if (key === '⌫') {
        target.value = target.value.slice(0, -1);
        return;
      }

      appendDigit(target, key);
    });
    pad.appendChild(button);
  });
}

function renderHistory() {
  calcHistory.innerHTML = '';
  historyCount.textContent = String(history.length);

  if (history.length === 0) {
    const empty = document.createElement('li');
    empty.textContent = 'No calculations yet. Run one to build history.';
    calcHistory.appendChild(empty);
    return;
  }

  history.slice(0, 6).forEach((entry) => {
    const item = document.createElement('li');
    item.textContent = entry;
    calcHistory.appendChild(item);
  });
}

function calculate() {
  const first = Number(firstNumber.value);
  const second = Number(secondNumber.value);

  if (Number.isNaN(first) || Number.isNaN(second)) {
    calcResult.textContent = 'Please enter both numbers.';
    return;
  }

  let result;

  switch (operation.value) {
    case 'add':
      result = first + second;
      break;
    case 'subtract':
      result = first - second;
      break;
    case 'multiply':
      result = first * second;
      break;
    case 'divide':
      if (second === 0) {
        calcResult.textContent = 'Cannot divide by zero.';
        return;
      }
      result = first / second;
      break;
    default:
      result = first + second;
  }

  const operatorMap = {
    add: '+',
    subtract: '-',
    multiply: '×',
    divide: '÷',
  };
  const expression = `${first} ${operatorMap[operation.value] || '+'} ${second}`;
  const message = `Result: ${result}`;

  calcResult.textContent = message;
  lastResult.textContent = String(result);
  history.unshift(`${expression} = ${result}`);
  renderHistory();
}

calculateBtn.addEventListener('click', calculate);

clearCalcBtn.addEventListener('click', () => {
  firstNumber.value = '';
  secondNumber.value = '';
  operation.value = 'add';
  calcResult.textContent = 'Inputs cleared.';
});

clearHistoryBtn.addEventListener('click', () => {
  history = [];
  renderHistory();
});

digitPads.forEach((pad) => {
  const target = document.getElementById(pad.dataset.target);
  buildDigitPad(pad, target);
});

[firstNumber, secondNumber, operation].forEach((field) => {
  field.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      calculate();
    }
  });
});

operation.addEventListener('change', () => {
  const preview = document.querySelector('.operator-preview');
  const operatorMap = { add: '+', subtract: '−', multiply: '×', divide: '÷' };
  preview.textContent = operatorMap[operation.value] || '+';
});

renderHistory();
