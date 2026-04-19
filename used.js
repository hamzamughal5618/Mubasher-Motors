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



let searchBox = document.getElementById("searchBox");

searchBox.addEventListener("input", function () {
    let value = this.value.trim().toLowerCase();

    let cars = document.querySelectorAll(".cars");
    let found = false;

    cars.forEach(car => {
        let nameEl = car.querySelector("p1");
        let descEl = car.querySelector("p");

        let name = nameEl ? nameEl.innerText.toLowerCase() : "";
        let desc = descEl ? descEl.innerText.toLowerCase() : "";

        if (name.includes(value) || desc.includes(value)) {
            car.style.display = "block";
            found = true;
        } else {
            car.style.display = "none";
        }
    });

    document.getElementById("noResult").style.display =
        found ? "none" : "block";
});







let cars = JSON.parse(localStorage.getItem("cars")) || [];

let container = document.querySelector(".grid");

cars.forEach(car => {

    if (car.category === "used") {

        container.innerHTML += `
        <div class="cars">
            <img src="${car.image}" alt="">
            <p>${car.desc}</p>
            <p1><span>Car Name:</span> ${car.name}</p1>
            <p2>Price: ${car.price}</p2>
            <a href="#"><button class="btn">View Now!</button></a>
        </div>
        `;
    }

});





const SUPABASE_URL = "https://gxvyfdfesbfwpbkjdkhf.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd4dnlmZGZlc2Jmd3Bia2pka2hmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1NTA1MzAsImV4cCI6MjA5MjEyNjUzMH0.M7a_JlBVA5HfEQh3ZcFYmC22R5RfpQ0Ka5cGchz3JJ8";

async function loadCars() {

    let res = await fetch(SUPABASE_URL + "/rest/v1/Cars?category=eq.used", {
        method: "GET",
        headers: {
            "apikey": SUPABASE_KEY,
            "Authorization": "Bearer " + SUPABASE_KEY
        }
    });

    let data = await res.json();

    let grid = document.querySelector(".grid");
    grid.innerHTML = "";

    data.forEach(car => {
        grid.innerHTML += `
        <div class="cars">
            <img src="${car.image}" alt="">
            <p>${car.desc}</p>

            <p1><span>Car Name:</span> ${car.name}</p1>
            <p2>Price: ${car.price}</p2>

            <button class="btn" onclick="viewCar('${car.name}','${car.price}','${car.image}','${car.desc}')">
                View Now!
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