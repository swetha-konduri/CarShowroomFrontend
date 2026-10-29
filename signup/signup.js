const signupForm = document.getElementById("signupForm");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const passwordMatch = document.getElementById("passwordMatch");
const signupMessage = document.getElementById("signupMessage");
const strengthBar = document.getElementById("strengthBar");
const passwordHelp = document.getElementById("passwordHelp");

document.querySelectorAll("[data-password-toggle]").forEach(function (toggle) {
    toggle.addEventListener("click", function () {
        const input = document.getElementById(toggle.dataset.passwordToggle);
        const isVisible = input.type === "text";
        input.type = isVisible ? "password" : "text";
        toggle.textContent = isVisible ? "Show" : "Hide";
        toggle.setAttribute("aria-label", isVisible ? "Show password" : "Hide password");
        toggle.setAttribute("aria-pressed", String(!isVisible));
    });
});

function updatePasswordStrength() {
    const password = passwordInput.value;
    const checks = [
        password.length >= 8,
        /[a-z]/.test(password),
        /[A-Z]/.test(password),
        /\d/.test(password)
    ];
    const score = checks.filter(Boolean).length;
    const strength = ["", "Weak", "Fair", "Good", "Strong"][score];

    strengthBar.style.width = `${score * 25}%`;
    strengthBar.dataset.strength = strength.toLowerCase();
    passwordHelp.textContent = password
        ? `${strength} password — use at least 8 characters with uppercase, lowercase, and a number.`
        : "Use at least 8 characters with uppercase, lowercase, and a number.";

    updatePasswordMatch();
}

function updatePasswordMatch() {
    if (!confirmPasswordInput.value) {
        passwordMatch.textContent = "";
        confirmPasswordInput.setCustomValidity("");
        return;
    }

    const passwordsMatch = passwordInput.value === confirmPasswordInput.value;
    passwordMatch.textContent = passwordsMatch ? "Passwords match." : "Passwords do not match.";
    passwordMatch.dataset.match = String(passwordsMatch);
    confirmPasswordInput.setCustomValidity(passwordsMatch ? "" : "Passwords do not match.");
}

passwordInput.addEventListener("input", updatePasswordStrength);
confirmPasswordInput.addEventListener("input", updatePasswordMatch);

signupForm.addEventListener("input", function () {
    signupMessage.textContent = "";
});

signupForm.addEventListener("submit", function (event) {
    event.preventDefault();

    signupMessage.textContent = "Your details are valid, but account creation is unavailable until authentication is connected.";
});