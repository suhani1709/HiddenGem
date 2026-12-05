const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const loginMessage = document.getElementById("loginMessage");

// Show and hide password
togglePassword.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        this.textContent = "Hide";
        this.setAttribute("aria-label", "Hide password");
    } else {
        passwordInput.type = "password";
        this.textContent = "Show";
        this.setAttribute("aria-label", "Show password");
    }
});

// Login form validation
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value;

    loginMessage.textContent = "";

    if (!email || !password) {
        loginMessage.textContent = "Please enter your email and password.";
        return;
    }

    if (password.length < 6) {
        loginMessage.textContent = "Password must contain at least 6 characters.";
        return;
    }

    loginMessage.style.color = "#a15d16";
    loginMessage.textContent =
        "Login form is ready. Backend authentication is not connected yet.";
});

// Forgot password demo
document.getElementById("forgotPassword").addEventListener("click", function (event) {
    event.preventDefault();
    alert("Forgot Password feature will be added after backend integration.");
});

console.log("HiddenGems Login Page loaded successfully!");