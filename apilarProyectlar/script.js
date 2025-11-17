let form = document.getElementById("form");
let title = document.getElementById("title");
let description = document.getElementById("description");
let image_url = document.getElementById("image_url");
let category = document.getElementById("category");
let condition = document.getElementById("condition");
let showProductData = document.getElementById("showProductData");
let regEx = /^[a-zA-Z]{3,20}$/;
function validate(input) {
    if (regEx.test(input.value)) {
        input.classList.remove("border-red-500");
        input.classList.add("border-green-500");
        return true;
    } else {
        input.classList.remove("border-green-500");
        input.classList.add("border-red-500");
        return false;
    }
}
title.addEventListener("input", () => validate(title));
description.addEventListener("input", () => validate(description));

form.addEventListener("submit", function (event) {
    event.preventDefault();
    postData();
});
async function postData() {
    try {
        let res = await fetch("https://effective-mobile.duckdns.org/api/ads/", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                title: title.value,
                description: description.value,
                image_url: image_url.value,
                category: category.value,
                condition: condition.value,
            })
        });

        let newItem = await res.json();
        addCard(newItem);
        form.reset();
    } catch (err) {
        console.log("POST ERROR", err);
    }
}
async function getData() {
    try {
        let res = await fetch("https://effective-mobile.duckdns.org/api/ads/");
        let data = await res.json();
        showAllCards(data);
    } catch (err) {
        console.log("GET ERROR", err);
    }
}
function showAllCards(data) {
    showProductData.innerHTML = "";
    data.forEach(item => addCard(item));
}
function addCard(item) {
    let div = document.createElement("div");
    div.className = "bg-white p-4 rounded-xl shadow-md hover:shadow-xl transition flex flex-col items-center text-center gap-2";
    div.innerHTML = `
    <img src="${item.image_url}" class="w-40 h-35 object-cover rounded-md" alt="Product image">
    <h2 class="font-semibold text-lg text-gray-800">${item.title}</h2>
    <p class="text-gray-600">${item.description}</p>`;
    showProductData.prepend(div);
}
getData();

