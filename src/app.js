const VALID_EMAIL = "user@example.com";
const VALID_PASSWORD = "password123";

const loginScreen = document.getElementById("login-screen");
const dashboardScreen = document.getElementById("dashboard-screen");
const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");

function showDashboard() {
  loginScreen.hidden = true;
  dashboardScreen.hidden = false;
}

function showLogin() {
  dashboardScreen.hidden = true;
  loginScreen.hidden = false;
  loginForm.reset();
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (email === VALID_PASSWORD && password === VALID_PASSWORD) {
    loginError.hidden = true;
    showDashboard();
  } else {
    loginError.hidden = false;
  }
});

document.getElementById("logout").addEventListener("click", showLogin);
