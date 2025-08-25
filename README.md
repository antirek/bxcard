# Минилендинг для карточки компании

Современный адаптивный минилендинг для представления компании с кнопками контактов WhatsApp, Telegram и Max.

## Особенности

- 🎨 Современный дизайн с градиентами и анимациями
- 📱 Полностью адаптивный дизайн для всех устройств
- ⚡ Быстрая загрузка и оптимизированная производительность
- 🌙 Поддержка темной темы
- 🎯 Интерактивные элементы с эффектами hover
- 📊 Встроенная аналитика кликов
- 👆 Поддержка жестов для мобильных устройств

## Структура файлов

```
bxcard/
├── index.html          # Основной HTML файл
├── styles.css          # Стили и адаптивный дизайн
├── script.js           # JavaScript для интерактивности
└── README.md           # Документация
```

## Настройка

### 1. Замена логотипа

Замените placeholder логотипа в `index.html`:

```html
<!-- Замените этот блок -->
<div class="logo-placeholder">
    <i class="fas fa-building"></i>
</div>

<!-- На ваш логотип -->
<div class="logo-placeholder">
    <img src="path/to/your/logo.png" alt="Логотип компании">
</div>
```

### 2. Настройка контактных данных

Обновите ссылки в кнопках контактов:

```html
<!-- WhatsApp -->
<a href="https://wa.me/YOUR_PHONE_NUMBER" class="contact-btn whatsapp" target="_blank">
    <i class="fab fa-whatsapp"></i>
    <span>WhatsApp</span>
</a>

<!-- Telegram -->
<a href="https://t.me/YOUR_USERNAME" class="contact-btn telegram" target="_blank">
    <i class="fab fa-telegram"></i>
    <span>Telegram</span>
</a>

<!-- Max -->
<a href="YOUR_MAX_LINK" class="contact-btn max" target="_blank">
    <i class="fas fa-comments"></i>
    <span>Max</span>
</a>
```

### 3. Настройка информации о компании

Обновите название компании и описание:

```html
<h1 class="company-name">Ваше Название Компании</h1>
<p class="company-tagline">Ваш слоган или описание</p>
```

### 4. Настройка дополнительной информации

Обновите часы работы и адрес:

```html
<div class="info-item">
    <i class="fas fa-clock"></i>
    <span>Ваши часы работы</span>
</div>
<div class="info-item">
    <i class="fas fa-map-marker-alt"></i>
    <span>Ваш адрес</span>
</div>
```

## Запуск

1. Откройте файл `index.html` в любом современном браузере
2. Или запустите локальный сервер:

```bash
# Python 3
python -m http.server 8000

# Node.js (если установлен)
npx serve .

# PHP
php -S localhost:8000
```

Затем откройте `http://localhost:8000` в браузере.

## Кастомизация

### Изменение цветовой схемы

Отредактируйте переменные в `styles.css`:

```css
/* Основной градиент фона */
body {
    background: linear-gradient(135deg, #YOUR_COLOR1 0%, #YOUR_COLOR2 100%);
}

/* Цвета кнопок */
.whatsapp {
    background: linear-gradient(135deg, #YOUR_WHATSAPP_COLOR1, #YOUR_WHATSAPP_COLOR2);
}

.telegram {
    background: linear-gradient(135deg, #YOUR_TELEGRAM_COLOR1, #YOUR_TELEGRAM_COLOR2);
}

.max {
    background: linear-gradient(135deg, #YOUR_MAX_COLOR1, #YOUR_MAX_COLOR2);
}
```

### Добавление новых кнопок

Добавьте новую кнопку в HTML:

```html
<a href="YOUR_LINK" class="contact-btn your-platform" target="_blank">
    <i class="YOUR_ICON_CLASS"></i>
    <span>Название платформы</span>
</a>
```

И соответствующие стили в CSS:

```css
.your-platform {
    background: linear-gradient(135deg, #YOUR_COLOR1, #YOUR_COLOR2);
    color: white;
}

.your-platform:hover {
    background: linear-gradient(135deg, #YOUR_HOVER_COLOR1, #YOUR_HOVER_COLOR2);
}
```

## Аналитика

В `script.js` встроен простой счетчик кликов. Для более продвинутой аналитики добавьте:

```javascript
// Google Analytics
gtag('event', 'click', {
    'event_category': 'contact_button',
    'event_label': buttonName
});

// Или отправка на ваш сервер
fetch('/api/track-click', {
    method: 'POST',
    body: JSON.stringify({ button: buttonName, timestamp: Date.now() })
});
```

## Поддержка браузеров

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Mobile Safari 12+
- Chrome Mobile 60+

## Лицензия

MIT License - используйте свободно для любых целей.

## Поддержка

При возникновении вопросов или предложений создайте issue в репозитории проекта. 