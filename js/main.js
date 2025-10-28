var loginEmail = document.querySelector("#loginEmail");
var loginPassword = document.querySelector("#loginPassword");
var loginBtn = document.querySelector("#loginBtn");
var loginAlert = document.querySelector("#loginAlert");

loginBtn.addEventListener("click", function() {
    var users = JSON.parse(localStorage.getItem("users")) || [];

    var emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    var passwordPattern = /^[A-Za-z0-9]{6,}$/;


    if (!emailPattern.test(loginEmail.value) || !passwordPattern.test(loginPassword.value)) {
        loginAlert.classList.remove("d-none");
        return;
    }

    var found = users.find(function(user) {
        return user.email === loginEmail.value && user.password === loginPassword.value;
    });

    if (found) {
        loginAlert.classList.add("d-none");
        localStorage.setItem("loggedInUser", found.name);
        window.location.href = "index3.html";
    } else {
        loginAlert.classList.remove("d-none");
    }
});