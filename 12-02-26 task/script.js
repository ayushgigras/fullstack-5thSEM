const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const priority = document.querySelector('#priority-select');
const list = document.querySelector('#task-list');
const template = document.querySelector('#task-row');
const counter = document.querySelector('#task-counter');
const filters = document.querySelectorAll('.filter-btn');
const theme = document.querySelector('#theme-toggle');

let tasks = JSON.parse(localStorage.getItem('focusboard_tasks') || '[]');
let filter = 'all';

function saveTasks() {
  localStorage.setItem('focusboard_tasks', JSON.stringify(tasks));
  showTasks();
}

function editTask(task, label) {
  const editor = document.createElement('input');
  editor.className = 'edit-input';
  editor.setAttribute('aria-label', 'Edit task');
  editor.value = task.text;
  label.replaceWith(editor);
  editor.focus();
  editor.select();
  editor.onblur = function () {
    task.text = editor.value.trim() || task.text;
    saveTasks();
  };
  editor.onkeydown = function (event) {
    if (event.key === 'Escape') editor.value = task.text;
    if (event.key === 'Escape' || event.key === 'Enter') editor.blur();
  };
}

function showTasks() {
  list.replaceChildren();
  for (const task of tasks) {
    if (filter === 'active' && task.completed) continue;
    if (filter === 'completed' && !task.completed) continue;

    const row = template.content.firstElementChild.cloneNode(true);
    const label = row.querySelector('.task-text');
    const checkbox = row.querySelector('input');
    row.classList.add('priority-' + task.priority);
    row.classList.toggle('completed', task.completed);
    row.querySelector('.badge').textContent = task.priority;
    label.textContent = task.text;
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', 'Toggle ' + task.text);

    checkbox.onchange = function () {
      task.completed = checkbox.checked;
      saveTasks();
    };

    let timer;
    label.onclick = function () {
      clearTimeout(timer);
      timer = setTimeout(() => checkbox.click(), 400);
    };
    label.ondblclick = function () {
      clearTimeout(timer);
      editTask(task, label);
    };
    row.querySelector('.delete').onclick = function () {
      tasks = tasks.filter(item => item.id !== task.id);
      saveTasks();
    };
    list.appendChild(row);
  }
  const left = tasks.filter(task => !task.completed).length;
  counter.textContent = left + (left === 1 ? ' task remaining' : ' tasks remaining');
}

form.onsubmit = function (event) {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ id: Date.now(), text, priority: priority.value, completed: false });
  form.reset();
  saveTasks();
  input.focus();
};

for (const button of filters) {
  button.onclick = function () {
    filter = button.dataset.filter;
    for (const item of filters) {
      item.classList.toggle('active', item === button);
      item.setAttribute('aria-pressed', String(item === button));
    }
    showTasks();
  };
}

document.querySelector('#clear-completed').onclick = function () {
  tasks = tasks.filter(task => !task.completed);
  saveTasks();
};

function setTheme(dark) {
  document.body.classList.toggle('dark-theme', dark);
  theme.textContent = dark ? 'Light Mode' : 'Dark Mode';
}

theme.onclick = function () {
  const dark = !document.body.classList.contains('dark-theme');
  setTheme(dark);
  localStorage.setItem('focusboard_theme', dark ? 'dark' : 'light');
};

setTheme(localStorage.getItem('focusboard_theme') === 'dark');
showTasks();
