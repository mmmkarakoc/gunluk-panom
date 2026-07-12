let todos = JSON.parse(localStorage.getItem('todos')) || [];

function renderTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));

  const list = document.querySelector('#todo-list');
  list.innerHTML = '';

  todos.forEach((todo, index) => {
    const li = document.createElement('li');
    li.textContent = todo.text;

    if (todo.done) {
      li.style.textDecoration = 'line-through';
    }

    li.addEventListener('click', () => {
      toggleTodo(index);
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Sil';
    deleteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      deleteTodo(index);
    });

    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

function toggleTodo(index) {
  todos[index].done = !todos[index].done;
  renderTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

const form = document.querySelector('#todo-form');
  form.addEventListener('submit', (e) => {
  e.preventDefault();

  const input = document.querySelector('#todo-input');
  const text = input.value.trim();

  if (text === '') {
    input.style.border = '2px solid red';
    input.placeholder = 'Görev boş olamaz!';
    return;
  }

  input.style.border = '';
  todos.push({ text: text, done: false });
  input.value = '';
  renderTodos();
});

async function getWeather() {
  const box = document.querySelector('#weather-box');
  box.textContent = 'Yükleniyor...';

  try {
    const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=37.87&longitude=32.48&current_weather=true');
    const data = await res.json();
    box.textContent = `Şu an: ${data.current_weather.temperature}°C`;
  } catch (err) {
    box.textContent = 'Hava durumu alınamadı';
  }
}

console.log('1: sayfa başladı');
setTimeout(() => console.log('3: timeout bitti'), 0);
getWeather().then(() => console.log('4: hava durumu geldi'));
console.log('2: senkron kod bitti');

renderTodos();
function updateClock() {
  const now = new Date();
  const saat = String(now.getHours()).padStart(2, '0');
  const dakika = String(now.getMinutes()).padStart(2, '0');
  const saniye = String(now.getSeconds()).padStart(2, '0');

  document.querySelector('#clock').textContent = `${saat}:${dakika}:${saniye}`;
}

updateClock();
setInterval(updateClock, 1000);