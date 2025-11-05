document.addEventListener("DOMContentLoaded", function () {
  // Check authentication first
  if (!getCurrentUser()) {
    window.location.href = "login.html";
    return;
  }

  const todoInput = document.getElementById("todo-input");
  const addBtn = document.getElementById("add-btn");
  const todoList = document.getElementById("todo-list");

  // Auth elements
  const userControls = document.getElementById("user-controls");
  const currentUserSpan = document.getElementById("current-user");
  const logoutBtn = document.getElementById("logout-btn");

  // Wire auth events
  logoutBtn.addEventListener("click", logoutUser);

  // Add todo event
  addBtn.addEventListener("click", addTodo);
  todoInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      addTodo();
    }
  });

  // Initialize for current user
  initializeForUser(getCurrentUser());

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
    const current = getCurrentUser();
    if (!current) return; // shouldn't happen
    const todos = [];
    const todoItems = todoList.querySelectorAll("li");
    todoItems.forEach((item) => {
      const text = item.querySelector(".todo-text").textContent;
      const completed = item.querySelector(".checkbox").checked;
      todos.push({ text, completed });
    });
    localStorage.setItem(`todos_${current}`, JSON.stringify(todos));
  }

  function loadTodos() {
    const current = getCurrentUser();
    if (!current) return;
    const todos = JSON.parse(localStorage.getItem(`todos_${current}`)) || [];
    todos.forEach((todo) => {
      const todoItem = createTodoItem(todo.text, todo.completed);
      todoList.appendChild(todoItem);
    });
  }

  // ---------------------------

  function logoutUser() {
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
  }

  function getCurrentUser() {
    return localStorage.getItem("currentUser");
  }

  function setCurrentUser(username) {
    localStorage.setItem("currentUser", username);
  }

  function initializeForUser(username) {
    // show user controls
    currentUserSpan.textContent = username;
    userControls.style.display = "flex";
    // load todos for this user
    todoList.innerHTML = "";
    loadTodos();
  }
});
