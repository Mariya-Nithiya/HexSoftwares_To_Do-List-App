const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const progressBar = document.querySelector('.progress-bar');
const motivationMeter = document.querySelector('.motivation-meter');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

function updateMeter(percent) {
  if (percent === 0) motivationMeter.textContent = "🏆";
  else if (percent < 40) motivationMeter.textContent = "💪";
  else if (percent < 80) motivationMeter.textContent = "🎯";
  else motivationMeter.textContent = "🌟";
}

function updateProgress() {
  const total = todos.length;
  const completed = todos.filter(t => t.completed).length;
  const percent = total ? (completed / total) * 100 : 0;
  progressBar.style.width = percent + '%';
  progressBar.setAttribute('aria-valuenow', percent.toFixed(0));
  updateMeter(percent);
}

function render() {
  list.innerHTML = '';
  todos.forEach((todo, index) => {
    const li = document.createElement('li');
    li.className = 'todo-item';

    const span = document.createElement('span');
    span.className = 'todo-text' + (todo.completed ? ' completed' : '');
    span.textContent = todo.text;
    span.onclick = () => {
      todos[index].completed = !todos[index].completed;
      save();
      render();
    };

    const btnDiv = document.createElement('div');
    btnDiv.className = 'task-buttons';

    const editBtn = document.createElement('button');
    editBtn.className = 'task-btn';
    editBtn.textContent = 'Edit';
    editBtn.onclick = () => {
      input.value = todo.text;
      todos.splice(index, 1);
      save();
      render();
      input.focus();
    };

    const removeBtn = document.createElement('button');
    removeBtn.className = 'task-btn';
    removeBtn.textContent = 'Remove';
    removeBtn.onclick = () => {
      todos.splice(index, 1);
      save();
      render();
    };

    btnDiv.append(editBtn, removeBtn);
    li.append(span, btnDiv);
    list.appendChild(li);
  });
  updateProgress();
}

function save() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

form.onsubmit = e => {
  e.preventDefault();
  const val = input.value.trim();
  if (!val) return;
  todos.push({ text: val, completed: false });
  save();
  render();
  input.value = '';
};

render();
updateProgress();
