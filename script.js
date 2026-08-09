
const navbar = document.getElementById("navbar");
const signinBtn = document.getElementById("signinBtn");
const playBtn = document.getElementById("playBtn");
const infoBtn = document.getElementById("infoBtn");
const movieImages = document.querySelectorAll(".movies img");
const watchCount = document.getElementById("watchCount");

let count = 0;


signinBtn.addEventListener("click", function (e) {
    e.preventDefault();

    let username = prompt("Enter your name:");

    if (username) {
        alert("Welcome to Netflix, " + username + "!");
        signinBtn.textContent = username;
    }
});


playBtn.addEventListener("click", function () {
    alert("▶ Playing: Crimson Horizon");
});



movieImages.forEach((img) => {
    img.addEventListener("click", () => {

        count++;

        const movieName =
            img.parentElement.querySelector("p").textContent;

        watchCount.textContent =
            "Movies Watched: " + count;

        alert("Now Watching: " + movieName);
    });
});


movieImages.forEach((img) => {
    img.addEventListener("dblclick", () => {

        const movieName =
            img.parentElement.querySelector("p").textContent;

        alert(movieName + " added to My List ");
    });
});


window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.style.backgroundColor = "#111";
    } else {
        navbar.style.backgroundColor = "black";
    }

});