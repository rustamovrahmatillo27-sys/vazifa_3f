const gifts = [
    {id: 1, src: "./images/gingerbread.png", price: 15, name: "Gingerbread"},
    {id: 2, src: "./images/hat.png", price: 22, name: "Santa Claus Hat"},
    {id: 3, src: "./images/candy.png", price: 12, name: "Candy Stick"},
    {id: 4, src: "./images/tree.png", price: 48, name: "Christmas Tree"},
    {id: 5, src: "./images/snowman.png", price: 35, name: "Snowman"}
];

const newGifts = [
    {id: 1, src: "./images/wreath.png", price: 18, name: "Christmas Wreath"},
    {id: 2, src: "./images/reindeer.png", price: 95, name: "Reindeer"},
    {id: 3, src: "./images/globe.png", price: 20, name: "Snow globe"}
];

const productsEl = document.querySelector(".products");
const newListEl = document.querySelector(".new-list");
const dotsEl = document.querySelector(".dots");


gifts.forEach((gift) => {
    productsEl.innerHTML += `
        <div class="product">
            <button class="like" type="button" aria-label="Like ${gift.name}">♡</button>
            <img src="${gift.src}" alt="${gift.name}">
            <h3>$${gift.price}</h3>
            <p>${gift.name}</p>
        </div>`;
});

newGifts.forEach((gift) => {
    newListEl.innerHTML += `
        <div class="new-card">
            <div class="new-img"><img src="${gift.src}" alt="${gift.name}"></div>
            <h3>$${gift.price}</h3>
            <p>${gift.name}</p>
            <button class="like" type="button" aria-label="Like ${gift.name}">♡</button>
        </div>`;
    dotsEl.innerHTML += `<button class="dot" type="button" aria-label="${gift.name}"></button>`;
});


const likes = document.querySelectorAll(".like");

likes.forEach((like) => {
    like.addEventListener("click", () => {
        like.classList.toggle("active");
        like.textContent = like.classList.contains("active") ? "♥" : "♡";
    });
});


const dots = document.querySelectorAll(".dot");
const newCards = document.querySelectorAll(".new-card");

function showCard(index) {
    dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
    newCards.forEach((card, i) => card.classList.toggle("active", i === index));
}


const themeBtn = document.querySelector(".theme-btn");

function setTheme(isDark) {
    document.body.classList.toggle("dark", isDark);
    themeBtn.textContent = isDark ? "☀️" : "🌙";
}

const savedTheme = localStorage.getItem("theme");
setTheme(savedTheme ? savedTheme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);

themeBtn.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark");
    setTheme(isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
});


const links = document.querySelectorAll(".menu a");

links.forEach((link) => {
    link.addEventListener("click", () => {
        links.forEach((item) => item.classList.remove("active"));
        link.classList.add("active");
    });
});


const form = document.querySelector("form");
const messageEl = document.querySelector(".message");

