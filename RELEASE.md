# Open Practice Tools v0.2.1-alpha · Русский / English

## Русский

Исправление доступности формы записи: после успешной подготовки запроса фокус и прокрутка переходят к его заголовку до действий отправки. Первый внешний вклад от @CalibratedGhosts, PR #7. Все 7 основных тестов, браузерная проверка RU/EN и отдельные проверки клавиатуры прошли. Код дневника не изменялся. Известные ограничения: переключение языка может сбрасывать выбор приема, заголовок конструктора на ширине 320 px может выходить за экран; исправления будут рассмотрены отдельно (#2).

В обоих автономных HTML-приложениях появился переключатель «Русский / English». Переведены формы, статусы, подсказки, сообщения об ошибках и тексты запросов. Даты и цены отображаются на выбранном языке. Введённые вручную тексты не переводятся.

- **OpenPractice_Booking.html** — настройте услуги и время, укажите публичный контакт и скачайте форму для посетителей. Посетитель сам отправляет запрос. Бронирование требует подтверждения.
- **Practice_Diary_Prototype.html** — создайте тестовый дневник, добавьте вымышленные записи и скачайте зашифрованную копию. Сохраняйте вручную. Парольную фразу восстановить нельзя.

Дневник остаётся экспериментальным. Только вымышленные данные до независимой проверки. Публичная версия не содержит персональное приложение для macOS, локальные модели, учётные записи или материалы клиентов.

## English

Booking accessibility patch: on successful preparation, focus moves to the draft heading before delivery actions. First external contribution by @CalibratedGhosts, PR #7. Seven core tests, RU/EN Chromium regression suite and targeted keyboard checks passed. Diary code unchanged. Known issues: language switching may reset choices; the builder header may overflow at 320px in Russian. Follow-up fixes tracked in #2.

Both standalone HTML apps now include a Russian / English switch. Forms, statuses, guidance, validation messages and booking requests are localised. Dates and prices follow the selected locale. User-entered text stays in its original language.

- **OpenPractice_Booking.html** — configure services, hours and a public contact. Download the client form. Visitors send their own requests. Appointments require confirmation.
- **Practice_Diary_Prototype.html** — create a fictional test diary and manually download an encrypted copy after edits. Lost passphrases cannot be recovered.

The diary remains experimental. Use fictional data only pending independent review. This public release excludes the separate macOS app, local models, accounts and client records.
