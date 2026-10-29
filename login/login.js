const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const rememberEmail = document.getElementById("rememberEmail");
const passwordToggle = document.getElementById("passwordToggle");
const formMessage = document.getElementById("formMessage");
const capsLockHint = document.getElementById("capsLockHint");
const rememberedEmail = localStorage.getItem("loginEmail");

if (rememberedEmail) {
    emailInput.value = rememberedEmail;
    rememberEmail.checked = true;
}

passwordToggle.addEventListener("click", function () {
    const isPasswordVisible = passwordInput.type === "text";
    passwordInput.type = isPasswordVisible ? "password" : "text";
    passwordToggle.textContent = isPasswordVisible ? "Show" : "Hide";
    passwordToggle.setAttribute("aria-label", isPasswordVisible ? "Show password" : "Hide password");
    passwordToggle.setAttribute("aria-pressed", String(!isPasswordVisible));
});

passwordInput.addEventListener("keyup", function (event) {
    capsLockHint.textContent = event.getModifierState("CapsLock")
        ? "Caps Lock is on."
        : "";
});

passwordInput.addEventListener("blur", function () {
    capsLockHint.textContent = "";
});

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (rememberEmail.checked) {
        localStorage.setItem("loginEmail", emailInput.value.trim());
    } else {
        localStorage.removeItem("loginEmail");
    }

    sessionStorage.setItem("showroomDemoAccess", "granted");
    const returnTo = sessionStorage.getItem("showroomReturnTo");
    sessionStorage.removeItem("showroomReturnTo");

    const homePage = new URL("../home/index.html", window.location.href);
    const destination = returnTo && new URL(returnTo).origin === window.location.origin
        ? returnTo
        : homePage.href;

    window.location.replace(destination);
});