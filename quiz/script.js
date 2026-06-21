const quizForm = document.getElementById('quiz-form');
const submitQuiz = document.getElementById('submit-quiz');
const restartQuiz = document.getElementById('restart-quiz');
const quizResult = document.getElementById('quiz-result');
const quizProgress = document.getElementById('quiz-progress');
const quizScore = document.getElementById('quiz-score');

const questions = [
  {
    question: 'What does HTML stand for?',
    options: ['HyperText Markup Language', 'HighText Machine Language', 'Hyper Tool Multi Language'],
    answer: 'HyperText Markup Language',
  },
  {
    question: 'Which method prints output to the console?',
    options: ['console.log()', 'print()', 'write()'],
    answer: 'console.log()',
  },
  {
    question: 'Which keyword creates a variable that can change?',
    options: ['const', 'let', 'static'],
    answer: 'let',
  },
  {
    question: 'Which symbol is used for strict equality in JavaScript?',
    options: ['=', '==', '==='],
    answer: '===',
  },
];

function renderQuiz() {
  quizForm.innerHTML = '';

  questions.forEach((item, index) => {
    const questionBlock = document.createElement('fieldset');
    questionBlock.className = 'question';

    const title = document.createElement('h2');
    title.textContent = `${index + 1}. ${item.question}`;
    questionBlock.appendChild(title);

    const optionsWrap = document.createElement('div');
    optionsWrap.className = 'options';

    item.options.forEach((option) => {
      const label = document.createElement('label');
      label.className = 'option';

      const input = document.createElement('input');
      input.type = 'radio';
      input.name = `question-${index}`;
      input.value = option;

      const text = document.createElement('span');
      text.textContent = option;

      label.appendChild(input);
      label.appendChild(text);
      optionsWrap.appendChild(label);
    });

    questionBlock.appendChild(optionsWrap);
    quizForm.appendChild(questionBlock);
  });

  updateProgress();
  quizScore.textContent = '0';
}

function updateProgress() {
  const answered = questions.filter((_, index) => document.querySelector(`input[name="question-${index}"]:checked`)).length;
  quizProgress.textContent = String(answered);
}

submitQuiz.addEventListener('click', () => {
  let score = 0;

  questions.forEach((item, index) => {
    const selected = document.querySelector(`input[name="question-${index}"]:checked`);
    if (selected && selected.value === item.answer) {
      score += 1;
    }
  });

  quizResult.textContent = `You scored ${score} out of ${questions.length}.`;
  quizScore.textContent = String(score);
});

restartQuiz.addEventListener('click', () => {
  quizForm.reset();
  quizResult.textContent = 'Quiz restarted. Choose your answers again.';
  quizScore.textContent = '0';
  updateProgress();
});

quizForm.addEventListener('change', updateProgress);

renderQuiz();
