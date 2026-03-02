# Atlas — Планировщик путешествий

Vite + React + JavaScript приложение для планирования путешествий.

## Быстрый старт

```bash
# 1. Установить зависимости
npm install

# 2. Запустить дев-сервер
npm run dev

# 3. Открыть в браузере
# http://localhost:5173
```

## Сборка для продакшн

```bash
npm run build
npm run preview
```

## Требования

- Node.js 18+
- npm 9+

## Структура проекта

```
src/
  components/
    Header.jsx          — Шапка с навигацией
    HeroPanel.jsx       — Панель с деталями поездки
    ToursTab.jsx        — Список туров с галереей мест
    TourDetailModal.jsx — Модальное окно с фото и деталями
    RouteTab.jsx        — Маршрут поездки
    PackingTab.jsx      — Список вещей
    BookingsTab.jsx     — Бронирования
    BudgetTab.jsx       — Бюджет и расходы
    Toast.jsx           — Уведомления
  data/
    tours.js            — Данные 12 туров с фотографиями
  styles/
    global.css          — Глобальные стили
  App.jsx               — Корневой компонент
  main.jsx              — Точка входа
```
