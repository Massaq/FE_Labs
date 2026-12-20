# Лабораторні роботи з курсу «Основи FE-технологій» (Варіант 1)

## Виконавець
- **ПІБ:** Гнітій Максим Олександрович
- **Група:** ІА-42 (ФІОТ, спеціальність 126, НТУУ «КПІ ім. Ігоря Сікорського»)
- **Варіант:** 1

## Структура репозиторію
- `index.html` — головна навігаційна сторінка для GitHub Pages.
- `lab1/` — ЛР №1: HTML-5 сторінка про автора, хобі, фільми та місто.
- `lab2/` — ЛР №2 (Варіант 1): таблиця з об'єднанням комірок (`#018f8f` / `#f5f501` + `:hover`) та світлофор через `position` і `transform` (`style.css`).
- `lab3/` — ЛР №3 (Варіант 1): блочна верстка макета через `float` (`width` у `%`) та `flex`.
- `lab4/` — ЛР №4 (Варіант 1): кліки по 2-му елементу (`getElementById`) і 3-му елементу (`querySelector`), керування зображенням (Додати / Збільшити / Зменшити / Видалити).
- `lab5/` — ЛР №5 (Варіант 1): RegExp-валідація форми (ПІБ, Варіант, Група, Телефон, ID-card) + таблиця 6×6 (клітинка 1: `mouseover` рандомний колір, `click` колір палітри, `dblclick` колір усього рядка).
- `lab6/` — ЛР №6 (Варіант 1): `fetch` + `Promise` до `https://randomuser.me/api/?results=5` із виведенням полів `picture`, `name`, `cell`, `city`, `country`.
- `lab7/` — ЛР №7 (Варіант 1): React-застосунок (`Header` — function, `Content` — class, `Image` — function, `GoodsCard` з `props` на 6 товарів).
- `lab8/` — ЛР №8 (Варіант 1): адаптивна верстка лендінгу за зразком (HTML5 + CSS3).

## Локальний запуск
### ЛР №1–6, №8
Відкрийте відповідний файл `index.html` у браузері або запустіть через розширення **Live Server** у VS Code.

### ЛР №7 (React)
```bash
cd lab7
npm install
npm start
```
Для збірки продакшн-версії:
```bash
npm run build
```

## Публікація на GitHub та GitHub Pages
```bash
git init
git add .
git commit -m "Add FE labs 1-8 (Variant 1)"
git branch -M main
git remote add origin https://github.com/<username>/<repo-name>.git
git push -u origin main
```
Далі у налаштуваннях репозиторію: **Settings → Pages → Branch: `main` / `(root)` → Save**.
