document.addEventListener("DOMContentLoaded", function () {
  const todoInput = document.getElementById("todo-input");
  const addBtn = document.getElementById("add-btn");
  const todoList = document.getElementById("todo-list");

  // Load todos from localStorage
  loadTodos();

  // Add todo event
  addBtn.addEventListener("click", addTodo);
  todoInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      addTodo();
    }
  });

  function addTodo() {
    const todoText = todoInput.value.trim();
    if (todoText === "") return;

    const todoItem = createTodoItem(todoText);
    todoList.appendChild(todoItem);
    todoInput.value = "";

    saveTodos();
  }

  function createTodoItem(text, completed = false) {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "checkbox";
    checkbox.checked = completed;
    checkbox.addEventListener("change", toggleComplete);

    const todoText = document.createElement("span");
    todoText.className = "todo-text";
    todoText.textContent = text;
    if (completed) {
      todoText.classList.add("completed");
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "×";
    deleteBtn.addEventListener("click", deleteTodo);

    li.appendChild(checkbox);
    li.appendChild(todoText);
    li.appendChild(deleteBtn);

    return li;
  }

  function toggleComplete(e) {
    const todoText = e.target.nextElementSibling;
    todoText.classList.toggle("completed");
    saveTodos();
  }

  function deleteTodo(e) {
    const li = e.target.parentElement;
    li.remove();
    saveTodos();
  }

  function saveTodos() {
    const todos = [];
    const todoItems = todoList.querySelectorAll("li");
    todoItems.forEach((item) => {
      const text = item.querySelector(".todo-text").textContent;
      const completed = item.querySelector(".checkbox").checked;
      todos.push({ text, completed });
    });
    localStorage.setItem("todos", JSON.stringify(todos));
  }

  function loadTodos() {
    const todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos.forEach((todo) => {
      const todoItem = createTodoItem(todo.text, todo.completed);
      todoList.appendChild(todoItem);
    });
  }
});
