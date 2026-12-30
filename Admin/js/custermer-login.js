const button = document.querySelector("#loginButton");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const message = document.querySelector("#message");

const users = [
    { email: "h@gmail.com", password: "1" },
    { email: "j@gmail.com", password: "2" },
    { email: "u@gmail.com", password: "3" }
];

button.addEventListener("click", () => {
    const user = users.find(item =>
        item.email === email.value &&
        item.password === password.value
    );

    if (user) {
        window.location.href = "/assign/home.html";
    } else {
        message.textContent = "Invalid email or password!";
    }
});