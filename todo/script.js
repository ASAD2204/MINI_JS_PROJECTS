const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const emptyState = document.getElementById('empty-state');
const filterButtons = [...document.querySelectorAll('.filter-btn[data-filter]')];
const clearCompletedBtn = document.getElementById('clear-completed');
const countAll = document.getElementById('count-all');
const countOpen = document.getElementById('count-open');
const countDone = document.getElementById('count-done');

const STORAGE_KEY = 'js-mini-apps-todo';

let tasks = loadTasks();
let currentFilter = 'all';

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function getVisibleTasks() {
  if (currentFilter === 'active') {
    return tasks.filter((task) => !task.done);
  }

  if (currentFilter === 'done') {
    return tasks.filter((task) => task.done);
  }

  return tasks;
}

function updateStats() {
  const doneTasks = tasks.filter((task) => task.done).length;
  const openTasks = tasks.length - doneTasks;

  countAll.textContent = tasks.length;
  countOpen.textContent = openTasks;
  countDone.textContent = doneTasks;
}

function updateFilterState() {
  filterButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.filter === currentFilter);
  });
}

function renderTasks() {
  taskList.innerHTML = '';
  const visibleTasks = getVisibleTasks();
  emptyState.textContent = tasks.length === 0
    ? 'No tasks yet. Add one above.'
    : 'No tasks match this filter.';
  emptyState.style.display = visibleTasks.length === 0 ? 'block' : 'none';
  updateStats();
  updateFilterState();

  visibleTasks.forEach((task) => {
    const item = document.createElement('li');
    item.className = `task-item${task.done ? ' done' : ''}`;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    checkbox.checked = task.done;
    checkbox.addEventListener('change', () => {
      task.done = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const text = document.createElement('span');
    text.className = 'task-text';
    text.textContent = task.text;

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.textContent = 'Remove';
    removeButton.addEventListener('click', () => {
      tasks = tasks.filter((currentTask) => currentTask.id !== task.id);
      saveTasks();
      renderTasks();
    });

    actions.appendChild(removeButton);
    item.appendChild(checkbox);
    item.appendChild(text);
    item.appendChild(actions);
    taskList.appendChild(item);
  });
}

taskForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = taskInput.value.trim();

  if (!value) {
    taskInput.focus();
    return;
  }

  tasks.unshift({
    id: Date.now(),
    text: value,
    done: false,
  });

  taskInput.value = '';
  saveTasks();
  renderTasks();
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;
    renderTasks();
  });
});

clearCompletedBtn.addEventListener('click', () => {
  tasks = tasks.filter((task) => !task.done);
  saveTasks();
  renderTasks();
});

renderTasks();
