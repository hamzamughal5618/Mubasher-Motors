if (localStorage.getItem("adminLogin") !== "true") {
    window.location.href = "login.html";
}


function login() {

    let email = document.getElementById("email").value;
    let pass = document.getElementById("password").value;

    // 👉 simple fixed login (tum change kar sakte ho)
    if (email === "az09hamzamughals.v@gmail.com" && pass === "@Hamza9181716151") {

        localStorage.setItem("adminLogin", "true");

        window.location.href = "admin.html";

    } else {
        document.getElementById("msg").innerText = "Invalid login ❌";
    }
}