document.addEventListener("DOMContentLoaded", function () {
  const todoInput = document.getElementById("todo-input");
  const addBtn = document.getElementById("add-btn");
  const todoList = document.getElementById("todo-list");

  // Auth elements
  const loginScreen = document.getElementById("login-screen");
  const loginUsername = document.getElementById("login-username");
  const loginPassword = document.getElementById("login-password");
  const loginBtn = document.getElementById("login-btn");
  const registerBtn = document.getElementById("register-btn");
  const loginMessage = document.getElementById("login-message");
  const userControls = document.getElementById("user-controls");
  const currentUserSpan = document.getElementById("current-user");
  const logoutBtn = document.getElementById("logout-btn");

  // Wire auth events
  loginBtn.addEventListener("click", function () {
    loginUser(loginUsername.value.trim(), loginPassword.value);
  });
  registerBtn.addEventListener("click", function () {
    registerUser(loginUsername.value.trim(), loginPassword.value);
  });
  loginPassword.addEventListener("keypress", function (e) {
    if (e.key === "Enter")
      loginUser(loginUsername.value.trim(), loginPassword.value);
  });
  logoutBtn.addEventListener("click", logoutUser);

  // Add todo event (only when logged in)
  addBtn.addEventListener("click", addTodo);
  todoInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      addTodo();
    }
  });

  // Start by checking auth state
  ensureAuth();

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
  // Authentication helpers
  // ---------------------------
  function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || {};
  }

  function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
  }

  function registerUser(username, password) {
    loginMessage.textContent = "";
    if (!username || !password) {
      loginMessage.textContent = "Enter username and password to register.";
      return;
    }
    const users = getUsers();
    if (users[username]) {
      loginMessage.textContent = "Username already exists.";
      return;
    }
    // NOTE: This is a demo. Storing raw passwords in localStorage is insecure.
    users[username] = { password };
    saveUsers(users);
    loginMessage.textContent = "Registered. You can now login.";
  }

  function loginUser(username, password) {
    loginMessage.textContent = "";
    if (!username || !password) {
      loginMessage.textContent = "Enter username and password to login.";
      return;
    }
    const users = getUsers();
    if (!users[username] || users[username].password !== password) {
      loginMessage.textContent = "Invalid username or password.";
      return;
    }
    setCurrentUser(username);
    hideLoginScreen();
    initializeForUser(username);
  }

  function logoutUser() {
    localStorage.removeItem("currentUser");
    // clear UI
    todoList.innerHTML = "";
    currentUserSpan.textContent = "";
    userControls.style.display = "none";
    showLoginScreen();
  }

  function getCurrentUser() {
    return localStorage.getItem("currentUser");
  }

  function setCurrentUser(username) {
    localStorage.setItem("currentUser", username);
  }

  function showLoginScreen() {
    loginScreen.style.display = "flex";
  }

  function hideLoginScreen() {
    loginScreen.style.display = "none";
  }

  function ensureAuth() {
    const current = getCurrentUser();
    if (!current) {
      showLoginScreen();
    } else {
      hideLoginScreen();
      initializeForUser(current);
    }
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
