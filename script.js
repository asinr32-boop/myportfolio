
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");

    themeBtn.textContent = isDark
        ? "Light Mode"
        : "Dark Mode";
});

const form = document.getElementById("contactForm");
const email = document.getElementById("email");
const error = document.getElementById("error");
const success = document.getElementById("success");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    error.textContent = "";
    success.textContent = "";

    const value = email.value.trim();

    if (value === "") {
        error.textContent =
            "Error: Email cannot be empty.";
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        error.textContent =
            "Error: Please enter a valid email address.";
    }
    else {
        success.textContent = "Email looks good!";
    }
});

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    topBtn.style.display =
        window.scrollY > 300 ? "block" : "none";
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
