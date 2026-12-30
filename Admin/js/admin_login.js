
const button = document.querySelector("#loginButton");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const message = document.querySelector("#message");

const users = [
    { email: "admin@gmail.com", password: "1234" },
    { email: "josi@gmail.com", password: "1111" },
    { email: "user@gmail.com", password: "2222" }
];


button.addEventListener("click", () => {
    const u = users.find(user =>
        user.email === email.value &&
        user.password === password.value
    );

    if (u) {

        window.location.href = "admin_home.html";
    } else {
        message.textContent = "Invalid email or password!";
    
    }
});
