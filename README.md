JS Playwright Завдання

Структура

 `tests/` — тести 
 `utils/` — утиліти для login, createArticle, deleteArticle
 `.env` — зберігає данні акаунта 
 `playwright.config.js` — конфігурація Playwright

Запуск

1 Встановити залежності: `npm install`
2 Ініціалізувати Playwright: `npx playwright install`
3 Створити `.env` файл з тестовими даними: 
EMAIL=1t3s72@gmail.com
PASSWORD=testtest

4 Запустити всі тести: `npx playwright test`
 Запуск з браузером: `npx playwright test --headed`
 Дебаг: `npx playwright test --debug`

