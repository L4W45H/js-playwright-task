JS Playwright Завдання

Структура

 `tests/` — тести 
 `utils/` — утиліти для login, createArticle, deleteArticle
 `.env` — зберігає данні акаунта 
 `playwright.config.js` — конфігурація Playwright

Запуск

1 Встановити залежності: `npm install`
2 Ініціалізувати Playwright: `npx playwright install`
3 Зареєструвати тестовий акаунт
Перейти на сайт: https://conduit.mate.academy/ Створи тестовий акаунт з будь-якими даними (email + пароль)
4 Створити .env файл: touch .env
і додати в нього свої данні в такому форматі 
EMAIL=your_email@example.com
PASSWORD=your_password

5 Запустити всі тести: `npx playwright test`
 Запуск з браузером: `npx playwright test --headed`
 Дебаг: `npx playwright test --debug`

