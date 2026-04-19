let hamburger = document.getElementById("hamburger");
let navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});



const buttons = document.querySelectorAll(".btn1");
const cards = document.querySelectorAll(".cars");

buttons.forEach((btn, index) => {

    btn.addEventListener("click", function (e) {
        e.preventDefault();

        let card = cards[index];

        let img = card.querySelector("img").src;
        let desc = card.querySelector("p2").innerText;
        let name = card.querySelector("p").innerText.replace("Car Name:", "").trim();
        let price = card.querySelector("p1").innerText.replace("Price:", "").trim();

        localStorage.setItem("carImg", img);
        localStorage.setItem("carDesc", desc);
        localStorage.setItem("carName", name);
        localStorage.setItem("carPrice", price);

        window.location.href = "car.html";
    });

});



const SUPABASE_URL = "https://gxvyfdfesbfwpbkjdkhf.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd4dnlmZGZlc2Jmd3Bia2pka2hmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1NTA1MzAsImV4cCI6MjA5MjEyNjUzMH0.M7a_JlBVA5HfEQh3ZcFYmC22R5RfpQ0Ka5cGchz3JJ8";

const { createClient } = supabase;
const client = createClient(SUPABASE_URL, SUPABASE_KEY);

const searchBox = document.getElementById("searchBox");
const noResult = document.getElementById("noResult");

let allCars = [];

// 🔥 Load all cars once
async function loadCars() {
    let { data, error } = await client
        .from("Cars")
        .select("*");

    if (error) {
        console.log(error);
        return;
    }

    allCars = data;
}

loadCars();

// 🔥 SEARCH (GLOBAL DATABASE SEARCH)
searchBox.addEventListener("input", function () {

    let value = this.value.trim().toLowerCase();

    let container = document.querySelector(".search-results");
    if (!container) return;

    container.innerHTML = "";

    if (value === "") {
        noResult.style.display = "none";
        return;
    }

    let filtered = allCars.filter(car =>
        car.name.toLowerCase().includes(value) ||
        car.desc.toLowerCase().includes(value)
    );

    if (filtered.length === 0) {
        noResult.style.display = "block";
        return;
    }

    noResult.style.display = "none";

    filtered.forEach(car => {
        container.innerHTML += `
        <div class="cars">
            <img src="${car.image}">
            <p>${car.desc}</p>
            <p1><span>Car Name:</span> ${car.name}</p1>
            <p2>Price: ${car.price}</p2>

            <a href="${car.category}.html">
                <button class="btn">View Now</button>
            </a>
        </div>
        `;
    });
});