if (localStorage.getItem("adminLogin") !== "true") {
    window.location.href = "login.html";
}



const SUPABASE_URL = "https://gxvyfdfesbfwpbkjdkhf.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd4dnlmZGZlc2Jmd3Bia2pka2hmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1NTA1MzAsImV4cCI6MjA5MjEyNjUzMH0.M7a_JlBVA5HfEQh3ZcFYmC22R5RfpQ0Ka5cGchz3JJ8";

document.getElementById("carForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let price = document.getElementById("price").value.trim();
    let image = document.getElementById("image").value.trim();
    let desc = document.getElementById("desc").value.trim();
    let category = document.getElementById("category").value;

    if (!name || !price || !image || !desc || !category) {
        alert("Please fill all fields first");
        return;
    }

    let res = await fetch(SUPABASE_URL + "/rest/v1/Cars", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "apikey": SUPABASE_KEY,
            "Authorization": "Bearer " + SUPABASE_KEY,
            "Prefer": "return=representation"
        },
        body: JSON.stringify({
            name,
            price,
            image,
            desc,
            category
        })
    });

    let result = await res.text();
    console.log(result);

    if (res.ok) {
        alert("Car added successfully 🚗");
        document.getElementById("carForm").reset();
    } else {
        alert("Error adding car ❌");
    }
});



function logout() {
    localStorage.removeItem("adminLogin");
    window.location.href = "login.html";
}