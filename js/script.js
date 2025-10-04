const form = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const todoList = document.getElementById("todo-list");
const filterInput = document.getElementById("filter-input");

let todos = [];

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const task = todoInput.value.trim();
  const date = dateInput.value;

  if (!task || !date) return;

  const todoItem = {
    id: Date.now(),
    task,
    date,
  };

  todos.push(todoItem);
  renderTodos(todos);
  form.reset();
});

function renderTodos(items) {
  todoList.innerHTML = "";

  if (items.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No tasks found.";
    todoList.appendChild(li);
    return;
  }

  items.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${item.task} - ${item.date}</span>
                    <button onclick="deleteTodo(${item.id})">Delete</button>`;
    todoList.appendChild(li);
  });
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  renderTodos(todos);
}

filterInput.addEventListener("input", function () {
  const keyword = this.value.toLowerCase();
  const filtered = todos.filter((todo) =>
    todo.task.toLowerCase().includes(keyword)
  );
  renderTodos(filtered);
});
