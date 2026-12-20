// Лабораторна робота №6 — Варіант 1
// Поля за Табл. 1 та Табл. 2 (рядки 1, 2, 3, 4, 5):
// 1. picture, 2. name, 3. cell, 4. city, 5. country

const API_URL = "https://randomuser.me/api/?results=5";
const downloadBtn = document.getElementById("download-btn");
const statusText = document.getElementById("status-text");
const usersContainer = document.getElementById("users-container");

function fetchUsers() {
    statusText.classList.remove("error");
    statusText.textContent = "Loading...";

    return fetch(API_URL)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.json();
        })
        .then((data) => {
            renderUsers(data.results);
            statusText.textContent = "success!";
        })
        .catch((error) => {
            statusText.classList.add("error");
            statusText.textContent = `Помилка завантаження: ${error.message}`;
        });
}

function renderUsers(users) {
    usersContainer.innerHTML = "";

    users.forEach((user) => {
        const card = document.createElement("article");
        card.className = "user-card";

        const fullName = `${user.name.title} ${user.name.first} ${user.name.last}`;

        card.innerHTML = `
            <img src="${user.picture.large}" alt="${fullName}">
            <div class="user-info">
                <p><strong>Name:</strong> ${fullName}</p>
                <p><strong>Cell:</strong> ${user.cell}</p>
                <p><strong>City:</strong> ${user.location.city}</p>
                <p><strong>Country:</strong> ${user.location.country}</p>
            </div>
        `;

        usersContainer.appendChild(card);
    });
}

downloadBtn.addEventListener("click", fetchUsers);
