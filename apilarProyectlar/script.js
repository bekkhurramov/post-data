let form = document.getElementById("form");
let title = document.getElementById("title");
let description = document.getElementById("description");
let image_url = document.getElementById("image_url");
let category = document.getElementById("category");
let condition = document.getElementById("condition");
let showProductData = document.getElementById("showProductData");

let regEx = /^[a-zA-Z0-9]{3,20}$/;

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
        <p class="text-gray-600">${item.description}</p>
        <div class="flex gap-2">
        <p class="px-5 py-1 bg-yellow-300 edit_btn text-white rounded-[5px] hover:bg-yellow-700">${item.category}</p>
        <p class="px-5 py-1 bg-blue-600 edit_btn text-white rounded-[5px] hover:bg-blue-700">${item.condition}</p>
</div>
       <div  class="flex gap-2">
        <button id="${item.id}" class="px-5 py-1 bg-red-600 delete_btn text-white rounded-[5px] hover:bg-red-700">DELETE</button>
         <button id="${item.id}" class="px-5 py-1 bg-gray-600 edit_btn text-white rounded-[5px] hover:bg-gray-700">EDIT</button>
</div>
    `;

    showProductData.prepend(div);
    let editBtns = div.querySelectorAll(".edit_btn");
    editBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            editRender(btn.getAttribute("id"));

        })
    })

    let btn = div.querySelector(".delete_btn");
    btn.addEventListener("click", () => deleteRender(item.id));
}

async function editRender(id) {
    let res = await fetch(`https://effective-mobile.duckdns.org/api/ads/${id}`);
    let data = await res.json();
    title.value = data.title;
    description.value = data.description;
    image_url.value = data.image_url;
    category.value = data.category;
    condition.value = data.condition;

}

async function deleteRender(id) {
    let res = await fetch(`https://effective-mobile.duckdns.org/api/ads/${id}`, {
        method: "DELETE",
    });

    if (res.ok) {
        alert("successfully deleted")
        getData();
    } else {
        alert("error deleting")
    }
}

getData();

