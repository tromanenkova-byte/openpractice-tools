# Open Practice Tools v0.2.2-alpha · Русский / English

## Русский

Форма записи сохраняет выбранные услугу, дату и время при смене языка RU/EN. Если дата уже недоступна, дата и время очищаются; старый черновик скрывается. Заголовок конструктора переносится на узком экране. Вклад @CalibratedGhosts, PR #8. Все 7 основных тестов, браузерная проверка RU/EN, 12 переключений языка в конструкторе и двух экспортах, восстановление после истечения даты и проверка ширин 320–430 px прошли в Chromium. Клавиатурная навигация из PR #7 сохранена. Дневник не менялся.

В обоих автономных HTML-приложениях появился переключатель «Русский / English». Переведены формы, статусы, подсказки, сообщения об ошибках и тексты запросов. Даты и цены отображаются на выбранном языке. Введённые вручную тексты не переводятся.

- **OpenPractice_Booking.html** — настройте услуги и время, укажите публичный контакт и скачайте форму для посетителей. Посетитель сам отправляет запрос. Бронирование требует подтверждения.
- **Practice_Diary_Prototype.html** — создайте тестовый дневник, добавьте вымышленные записи и скачайте зашифрованную копию. Сохраняйте вручную. Парольную фразу восстановить нельзя.

Дневник остаётся экспериментальным. Только вымышленные данные до независимой проверки. Публичная версия не содержит персональное приложение для macOS, локальные модели, учётные записи или материалы клиентов.

## English

Booking retains the selected service, date and time when switching RU/EN. An unavailable date clears the date and time; the previous draft is hidden. The builder header wraps on narrow screens. Contribution by @CalibratedGhosts, PR #8. Seven core tests, the full Chromium RU/EN suite, twelve locale switches across builder and two exports, expired-date recovery, and 320–430px layout checks passed. Keyboard focus improvement from PR #7 is retained. Diary code unchanged.

Both standalone HTML apps now include a Russian / English switch. Forms, statuses, guidance, validation messages and booking requests are localised. Dates and prices follow the selected locale. User-entered text stays in its original language.

- **OpenPractice_Booking.html** — configure services, hours and a public contact. Download the client form. Visitors send their own requests. Appointments require confirmation.
- **Practice_Diary_Prototype.html** — create a fictional test diary and manually download an encrypted copy after edits. Lost passphrases cannot be recovered.

The diary remains experimental. Use fictional data only pending independent review. This public release excludes the separate macOS app, local models, accounts and client records.
