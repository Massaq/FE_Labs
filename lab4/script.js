// Лабораторна робота №4 — Варіант 1
// Формула номера елемента: (n mod 10) + 1 = (1 mod 10) + 1 = 2

// ======================================================
// Завдання 1: Зміна кольору фону та тексту по кліку
// ======================================================
const secondElement = document.getElementById("target-by-id");
const thirdElement = document.querySelector(".target-by-query");

let secondClickCount = 0;
let thirdClickCount = 0;

secondElement.addEventListener("click", () => {
    secondClickCount++;
    if (secondClickCount % 2 === 1) {
        secondElement.classList.remove("color-state-2");
        secondElement.classList.add("color-state-1");
    } else {
        secondElement.classList.remove("color-state-1");
        secondElement.classList.add("color-state-2");
    }
});

thirdElement.addEventListener("click", () => {
    thirdClickCount++;
    if (thirdClickCount % 2 === 1) {
        thirdElement.classList.remove("color-state-1");
        thirdElement.classList.add("color-state-2");
    } else {
        thirdElement.classList.remove("color-state-2");
        thirdElement.classList.add("color-state-1");
    }
});

// ======================================================
// Завдання 2: Керування зображенням (Додати / Збільшити / Зменшити / Видалити)
// ======================================================
const imageContainer = document.getElementById("image-container");
const btnAdd = document.getElementById("btn-add");
const btnZoomIn = document.getElementById("btn-zoom-in");
const btnZoomOut = document.getElementById("btn-zoom-out");
const btnRemove = document.getElementById("btn-remove");

const DEFAULT_WIDTH = 550;
const STEP_PX = 50;
const MIN_WIDTH = 150;
const MAX_WIDTH = 1000;

function getLastImage() {
    const images = imageContainer.querySelectorAll(".city-image");
    return images.length > 0 ? images[images.length - 1] : null;
}

btnAdd.addEventListener("click", () => {
    const link = document.createElement("a");
    link.href = "https://lviv.travel/";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "city-link";

    const img = document.createElement("img");
    img.src = "img/lviv.svg";
    img.alt = "Панорама Львова — Площа Ринок";
    img.className = "city-image";
    img.width = DEFAULT_WIDTH;

    link.appendChild(img);
    imageContainer.appendChild(link);
});

btnZoomIn.addEventListener("click", () => {
    const img = getLastImage();
    if (img) {
        const currentWidth = img.width || img.clientWidth;
        if (currentWidth + STEP_PX <= MAX_WIDTH) {
            img.width = currentWidth + STEP_PX;
        }
    }
});

btnZoomOut.addEventListener("click", () => {
    const img = getLastImage();
    if (img) {
        const currentWidth = img.width || img.clientWidth;
        if (currentWidth - STEP_PX >= MIN_WIDTH) {
            img.width = currentWidth - STEP_PX;
        }
    }
});

btnRemove.addEventListener("click", () => {
    const links = imageContainer.querySelectorAll(".city-link");
    if (links.length > 0) {
        links[links.length - 1].remove();
    }
});
