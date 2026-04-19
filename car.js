document.getElementById("carImg").src =
    localStorage.getItem("carImg");

document.getElementById("carName").innerText =
    localStorage.getItem("carName");

document.getElementById("carPrice").innerText =
    localStorage.getItem("carPrice");

document.getElementById("carDesc").innerText =
    localStorage.getItem("carDesc");

document.title =
    localStorage.getItem("carName");


function openWhatsApp() {

    let carName = localStorage.getItem("carName");
    let carImg = localStorage.getItem("carImg");

    let message = "Hello, I am interested in " + carName + " Send me some details about the car, Please! " + carImg;

    let number = "923120449948";

    let url =
        "https://wa.me/" + number + "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");

}