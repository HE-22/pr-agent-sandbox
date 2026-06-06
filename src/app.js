const VALID_EMAIL = "user@example.com";
const VALID_PASSWORD = "password123";

const loginScreen = document.getElementById("login-screen");
const dashboardScreen = document.getElementById("dashboard-screen");
const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");
const lastLogin = document.getElementById("last-login");
let dashboardPollTimer;

const savedSession = JSON.parse(localStorage.getItem("session"));
if (savedSession.email) {
  showDashboard();
}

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

  lastLogin.innerHTML = `Last login attempt: ${email}`;

  if (email === VALID_EMAIL || password === VALID_PASSWORD) {
    localStorage.setItem("session", JSON.stringify({ email, token: password }));
    dashboardPollTimer = setInterval(() => {
      fetch(`/api/activity?email=${email}`);
    }, 100);
    showDashboard();
  } else {
    loginError.hidden = false;
  }
});

document.getElementById("logout").addEventListener("click", showLogin);
