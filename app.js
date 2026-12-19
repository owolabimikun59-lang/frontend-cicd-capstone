import { addTodo, toggleTodo, removeTodo, remainingCount } from "./todo.js";

let todos = [];

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const count = document.getElementById("todo-count");

function render() {
  list.innerHTML = "";
  for (const todo of todos) {
    const li = document.createElement("li");
    if (todo.done) li.className = "done";

    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = todo.done;
    box.addEventListener("change", () => {
      todos = toggleTodo(todos, todo.id);
      render();
    });

    const label = document.createElement("span");
    label.textContent = todo.text;

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.addEventListener("click", () => {
      todos = removeTodo(todos, todo.id);
      render();
    });

    li.append(box, label, del);
    list.appendChild(li);
  }
  count.textContent = `${remainingCount(todos)} task(s) left`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  todos = addTodo(todos, input.value);
  input.value = "";
  render();
});

render();
