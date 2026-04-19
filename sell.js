document.getElementById("carForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let carName = document.getElementById("name").value.trim();
    let carModel = document.getElementById("name1").value.trim();
    let carType = document.getElementById("type").value.trim();
    let damage = document.getElementById("name2").value.trim();

    // Error message box create
    let errorBox = document.getElementById("errorMsg");

    if (!errorBox) {
        errorBox = document.createElement("p");
        errorBox.id = "errorMsg";
        errorBox.style.color = "red";
        errorBox.style.fontWeight = "bold";
        errorBox.style.marginTop = "10px";
        document.getElementById("submit").parentElement.appendChild(errorBox);
    }

    // Validation
    if (carName === "" || carModel === "" || carType === "" || damage === "") {
        errorBox.innerText = "⚠️ Fill The Form First!";
        return;
    } else {
        errorBox.innerText = "";
    }

    // WhatsApp Message
    let message =
        `🚗 Car Details:
Car Name: ${carName}
Car Model: ${carModel}
Car Type: ${carType}
Condition: ${damage}`;

    let number = "923120449948"; // Apna WhatsApp number likho

    let url = "https://wa.me/" + number + "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
});


let hamburger = document.getElementById("hamburger");
let navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});