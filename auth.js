// Auth functionality for login and register pages
document.addEventListener("DOMContentLoaded", function () {
  // Check if already logged in
  if (getCurrentUser()) {
    window.location.href = "index.html";
    return;
  }

  const isLoginPage = window.location.pathname.includes("login.html");
  const isRegisterPage = window.location.pathname.includes("register.html");

  if (isLoginPage) {
    initLoginPage();
  } else if (isRegisterPage) {
    initRegisterPage();
  }
});

function initLoginPage() {
  const loginForm = document.getElementById("login-form");
  const togglePassword = document.getElementById("toggle-password");
  const authMessage = document.getElementById("auth-message");

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (loginUser(username, password)) {
      showMessage(authMessage, "Login successful! Redirecting...", "success");
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);
    } else {
      showMessage(authMessage, "Invalid username or password.", "error");
    }
  });

  togglePassword.addEventListener("click", function () {
    togglePasswordVisibility("password", this);
  });
}

function initRegisterPage() {
  const registerForm = document.getElementById("register-form");
  const togglePassword = document.getElementById("toggle-password");
  const authMessage = document.getElementById("auth-message");

  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    // Validation
    if (password !== confirmPassword) {
      showMessage(authMessage, "Passwords do not match.", "error");
      return;
    }

    if (username.length < 3) {
      showMessage(
        authMessage,
        "Username must be at least 3 characters.",
        "error"
      );
      return;
    }

    if (password.length < 6) {
      showMessage(
        authMessage,
        "Password must be at least 6 characters.",
        "error"
      );
      return;
    }

    if (registerUser(username, password, email)) {
      showMessage(
        authMessage,
        "Registration successful! You can now login.",
        "success"
      );
      setTimeout(() => {
        window.location.href = "login.html";
      }, 2000);
    } else {
      showMessage(authMessage, "Username already exists.", "error");
    }
  });

  togglePassword.addEventListener("click", function () {
    togglePasswordVisibility("password", this);
  });
}

function togglePasswordVisibility(inputId, button) {
  const input = document.getElementById(inputId);
  const icon = button.querySelector("i");

  if (input.type === "password") {
    input.type = "text";
    icon.className = "fas fa-eye-slash";
  } else {
    input.type = "password";
    icon.className = "fas fa-eye";
  }
}

function showMessage(element, message, type) {
  element.textContent = message;
  element.className = `auth-message ${type}`;
}

function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || {};
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function registerUser(username, password, email = "") {
  const users = getUsers();
  if (users[username]) {
    return false; // User already exists
  }

  users[username] = { password, email };
  saveUsers(users);
  return true;
}

function loginUser(username, password) {
  const users = getUsers();
  if (users[username] && users[username].password === password) {
    setCurrentUser(username);
    return true;
  }
  return false;
}

function getCurrentUser() {
  return localStorage.getItem("currentUser");
}

function setCurrentUser(username) {
  localStorage.setItem("currentUser", username);
}
