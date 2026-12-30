const loginForm = document.querySelector("#companyLoginForm");

loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.querySelector("#companyEmail").value.trim();
    const password = document.querySelector("#companyPassword").value;
    const message = document.querySelector("#companyLoginMessage");

    if (email === "company@dejaf.com" && password === "1234") {
        window.location.href = "company.html";
    } else {
        message.textContent = "Invalid email or password!";
    }
});
