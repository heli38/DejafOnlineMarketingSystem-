
function register() {

    let firstName = document.getElementById("first_name").value;
    let middleName = document.getElementById("middle_name").value;
    let lastName = document.getElementById("last_name").value;

    let email = document.getElementById("email").value;
    let phone = document.getElementById("Phone").value;

    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirm").value;

    if (password == confirm) {

        alert("Congratulations " + firstName +
              ", you are successfully registered!");

        window.location.href = "/assign/customer-login.html";

    } else {

        alert("Password does not match!");

    }

}
