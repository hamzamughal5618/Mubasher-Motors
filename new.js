let hamburger = document.getElementById("hamburger");
let navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});


const buttons = document.querySelectorAll(".btn");
const cards = document.querySelectorAll(".cars");

buttons.forEach((button, index) => {

    button.addEventListener("click", function (e) {

        e.preventDefault();

        let card = cards[index];

        let image = card.querySelector("img").src;
        let description = card.querySelector("p").innerText;
        let name = card.querySelector("p1").innerText.replace("Car Name:", "").trim();
        let price = card.querySelector("p2").innerText.replace("Price:", "").trim();

        localStorage.setItem("carImg", image);
        localStorage.setItem("carDesc", description);
        localStorage.setItem("carName", name);
        localStorage.setItem("carPrice", price);

        window.location.href = "car.html";

    });

});




const searchBox = document.getElementById("searchBox");
const cars = document.querySelectorAll(".cars");
const noResult = document.getElementById("noResult");

searchBox.addEventListener("input", function () {

    let value = this.value.toLowerCase().trim();
    let found = false;

    cars.forEach(card => {

        // new.html me car name p1 ke andar hai
        let name = card.querySelector("p1").innerText.toLowerCase();

        if (name.includes(value)) {
            card.style.display = "block";
            found = true;
        } else {
            card.style.display = "none";
        }

    });

    // empty search → reset
    if (value === "") {
        cars.forEach(card => card.style.display = "block");
        noResult.style.display = "none";
        return;
    }

    // message handling
    if (found) {
        noResult.style.display = "none";
    } else {
        noResult.style.display = "block";
    }

});





/* NEW.HTML KE LIYE */
/* HTML bilkul change nahi hoga */

const newButtons = document.querySelectorAll(".btn");
const newCards = document.querySelectorAll(".cars");

newButtons.forEach((btn, index) => {

    btn.addEventListener("click", function (e) {

        e.preventDefault();

        let card = newCards[index];

        let img = card.querySelector("img").src;
        let desc = card.querySelector("p").innerText;
        let name = card.querySelector("p1").innerText.replace("Car Name:", "").trim();
        let price = card.querySelector("p2").innerText.replace("Price:", "").trim();

        localStorage.setItem("carImg", img);
        localStorage.setItem("carDesc", desc);
        localStorage.setItem("carName", name);
        localStorage.setItem("carPrice", price);

        window.location.href = "car.html";

    });

});














const SUPABASE_URL = "https://gxvyfdfesbfwpbkjdkhf.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd4dnlmZGZlc2Jmd3Bia2pka2hmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1NTA1MzAsImV4cCI6MjA5MjEyNjUzMH0.M7a_JlBVA5HfEQh3ZcFYmC22R5RfpQ0Ka5cGchz3JJ8";

async function loadCars() {

    let res = await fetch(SUPABASE_URL + "/rest/v1/Cars?category=eq.new", {
        headers: {
            apikey: SUPABASE_KEY,
            Authorization: "Bearer " + SUPABASE_KEY
        }
    });

    let data = await res.json();

    let grid = document.querySelector(".grid");
    grid.innerHTML = "";

    data.forEach(car => {
        grid.innerHTML += `
        <div class="cars">
            <img src="${car.image}">
            <p>${car.desc}</p>
            <p1>${car.name}</p1>
            <p2>${car.price}</p2>

            <button onclick="viewCar('${car.name}','${car.price}','${car.image}','${car.desc}')">
                View Now
            </button>
        </div>
        `;
    });
}

function viewCar(name, price, image, desc) {
    localStorage.setItem("carName", name);
    localStorage.setItem("carPrice", price);
    localStorage.setItem("carImg", image);
    localStorage.setItem("carDesc", desc);

    window.location.href = "car.html";
}

loadCars();

/* 🔥 AUTO REFRESH (REAL TIME FEEL) */
setInterval(loadCars, 5000);