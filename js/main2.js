var userName = document.querySelector("#userName");
var userEmail = document.querySelector("#userEmail");
var userPassword = document.querySelector("#userPassword");
var signupBtn = document.querySelector("#signupBtn");
var signupAlert = document.querySelector("#signupAlert");
var signupSuccess = document.querySelector("#signupSuccess");

signupBtn.addEventListener("click", function() {
    var users = JSON.parse(localStorage.getItem("users")) || [];

    if (userName.value === "" || userEmail.value === "" || userPassword.value === "") {
        signupAlert.classList.remove("d-none");
        signupSuccess.classList.add("d-none");
        return;
    }

    var exists = false;
    for (var i = 0; i < users.length; i++) {
        if (users[i].email === userEmail.value) {
            exists = true;
            break;
        }
    }

    if (exists) {
        signupAlert.classList.remove("d-none");
        signupSuccess.classList.add("d-none");
    } else {
        var newUser = {
            name: userName.value,
            email: userEmail.value,
            password: userPassword.value
        };

        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));

        signupAlert.classList.add("d-none");
        signupSuccess.classList.remove("d-none");


        window.location.href = "index.html";
    }
});