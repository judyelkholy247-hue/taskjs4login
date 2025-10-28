var userName = localStorage.getItem("loggedInUser");
var welcomeMsg = document.getElementById("welcomeMsg");

if (userName) {
    welcomeMsg.textContent = `Welcome ${userName}`;
} else {

    window.location.href = "index.html";
}

document.getElementById("logoutBtn").addEventListener("click", function() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
});