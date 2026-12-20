// Лабораторна робота №5 — Варіант 1

// ======================================================
// Завдання 1: Валідація форми за допомогою RegExp
// Варіант 1 -> Табл. 2 рядки 1, 2, 3, 4, 5
// ======================================================
const form = document.getElementById("validation-form");
const resultBox = document.getElementById("form-result");

const fieldsConfig = [
    {
        id: "pib",
        label: "ПІБ",
        regex: /^[А-ЯІЇЄҐA-Z][а-яіїєґa-z'’-]+\s[А-ЯІЇЄҐA-Z]\.[А-ЯІЇЄҐA-Z]\.$/,
        example: "Гнітій М.О."
    },
    {
        id: "variant",
        label: "Варіант",
        regex: /^\d{2}$/,
        example: "01"
    },
    {
        id: "group",
        label: "Група",
        regex: /^[А-ЯІЇЄҐA-Z]{2}-\d{2}$/,
        example: "ІА-42"
    },
    {
        id: "phone",
        label: "Телефон",
        regex: /^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/,
        example: "(099)-123-45-67"
    },
    {
        id: "idcard",
        label: "ID-card",
        regex: /^[А-ЯІЇЄҐA-Z]{2}\s№\d{6}$/,
        example: "АВ №123456"
    }
];

form.addEventListener("submit", (event) => {
    event.preventDefault();
    let isAllValid = true;
    const collectedData = [];

    fieldsConfig.forEach((field) => {
        const input = document.getElementById(field.id);
        const errEl = document.getElementById(`err-${field.id}`);
        const value = input.value.trim();

        if (field.regex.test(value)) {
            input.classList.remove("invalid");
            input.classList.add("valid");
            errEl.textContent = "";
            collectedData.push({ label: field.label, value });
        } else {
            input.classList.remove("valid");
            input.classList.add("invalid");
            errEl.textContent = `Невірний формат. Приклад: ${field.example}`;
            isAllValid = false;
        }
    });

    if (isAllValid) {
        const htmlLines = collectedData
            .map((item) => `<p><strong>${item.label}:</strong> ${escapeHtml(item.value)}</p>`)
            .join("");

        resultBox.innerHTML = `<h3>Введені дані</h3>${htmlLines}`;
        resultBox.classList.remove("hidden");

        // Відкриття результату в окремому вікні згідно з умовою
        const popup = window.open("", "ValidatedDataWindow", "width=420,height=340");
        if (popup) {
            popup.document.write(`
                <!DOCTYPE html>
                <html lang="uk">
                <head>
                    <meta charset="UTF-8">
                    <title>Введені дані — Варіант 1</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 24px; line-height: 1.6; color: #222; }
                        h2 { color: #018f8f; margin-top: 0; }
                    </style>
                </head>
                <body>
                    <h2>Введені дані</h2>
                    ${htmlLines}
                </body>
                </html>
            `);
            popup.document.close();
        }
    } else {
        resultBox.classList.add("hidden");
    }
});

function escapeHtml(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

// ======================================================
// Завдання 2: Таблиця 6x6 (Варіант 1 -> клітинка №1, dblClick — 1-й рядок)
// ======================================================
const VARIANT_CELL = 1;
const gridTable = document.getElementById("grid-table");
const colorPicker = document.getElementById("color-picker");

function getRandomHexColor() {
    const hex = Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0");
    return `#${hex}`;
}

function getContrastTextColor(hexColor) {
    const r = parseInt(hexColor.slice(1, 3), 16);
    const g = parseInt(hexColor.slice(3, 5), 16);
    const b = parseInt(hexColor.slice(5, 7), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 130 ? "#111111" : "#ffffff";
}

function paintCell(cell, color) {
    cell.style.backgroundColor = color;
    cell.style.color = getContrastTextColor(color);
}

// Генерація таблиці 6x6 з числами 1..36
let counter = 1;
for (let rowIdx = 0; rowIdx < 6; rowIdx++) {
    const tr = document.createElement("tr");
    for (let colIdx = 0; colIdx < 6; colIdx++) {
        const td = document.createElement("td");
        td.textContent = counter;

        if (counter === VARIANT_CELL) {
            // При наведенні — випадковий колір
            td.addEventListener("mouseover", () => {
                paintCell(td, getRandomHexColor());
            });

            // При Click — обраний з палітри колір
            td.addEventListener("click", () => {
                paintCell(td, colorPicker.value);
            });

            // При dblClick (Варіант 1) — зміна кольору відповідного рядка таблиці
            td.addEventListener("dblclick", () => {
                const chosenColor = colorPicker.value;
                Array.from(tr.cells).forEach((rowCell) => {
                    paintCell(rowCell, chosenColor);
                });
            });
        }

        tr.appendChild(td);
        counter++;
    }
    gridTable.appendChild(tr);
}
