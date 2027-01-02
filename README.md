# Open Practice / Открытая практика

## Попробовать онлайн · Live demos

| Русский | English |
| --- | --- |
| [Открыть форму записи](https://tromanenkova-byte.github.io/openpractice-tools/booking/) | [Try the booking form](https://tromanenkova-byte.github.io/openpractice-tools/booking/?lang=en) |
| [Открыть дневник практики](https://tromanenkova-byte.github.io/openpractice-tools/diary/) | [Try the practice diary](https://tromanenkova-byte.github.io/openpractice-tools/diary/?lang=en) |

**Только вымышленные данные.** Форма готовит запрос без бронирования времени.

**Use fictional data only.** The form prepares a request without reserving a time.

Free, open-source, privacy-minded tools for independent psychologists, coaches and trainees. Russian and English, v0.3.0-alpha. No subscription, account, commercial backend, analytics or AI processing of clinical information.

## На русском

**Открытая практика** — бесплатные инструменты для независимых психологов, коучей и обучающихся специалистов. Для работы не нужны подписки или учетная запись.

- [Форма записи](booking/README.md): специалист задает услуги, стоимость, расписание и открытый контакт, скачивает персональную HTML-форму. Клиент самостоятельно отправляет запрос через почту или Telegram. Это не гарантированная бронь.
- [Дневник практики](diary/README.md): карточка с кодом клиента, даты встреч и супервизий, запрос, рабочие гипотезы, интервенции, динамика, профессиональная рефлексия и агрегированный учет часов. Финансы по встречам: начисления, полученные суммы, задолженность, просрочки, валюты, остатки пакетов. **Пока экспериментальная версия: только вымышленные данные.** Файл зашифрован и не отправляется автоматически. До практического использования необходима независимая проверка безопасности и требований к обработке сведений.

Скачайте соответствующий HTML, откройте локально в современном настольном браузере и следуйте инструкциям. Не размещайте реальные записи, скриншоты или пароли в Issues. План следующей версии включает локальный календарь, переносы, подтверждения и безопасные напоминания. Подробности в [ROADMAP.md](ROADMAP.md).

## Two tools

| Tool | Purpose | Current scope |
|---|---|---|
| [Open Practice Booking](booking/) | Create a personalized HTML appointment request form | Services, fees, preferred hours, date and time selection, mail or Telegram draft. Not a confirmed booking. |
| [Practice Diary](diary/) | Explore a local private case log and supervision journal | **Experimental: fictional data only until browser, security and privacy review.** Local encrypted file, clinical notes held in memory while unlocked, aggregate practice totals and manually recorded finances by session date. |

Download `booking/OpenPractice_Booking.html` or `diary/Practice_Diary_Prototype.html` and open locally in a modern desktop browser. See each module's README for details. Never upload real client records, passphrases or screenshots of private notes to GitHub. All example settings and tests are fictional.

## Development

No runtime dependencies; Node.js and Python 3 for tests and builds.
```sh
cd booking
node --test core.test.js
python3 build.py
cd ../diary
node --test core.test.js
python3 build.py
```

See [roadmap](ROADMAP.md), [contribution guidance](CONTRIBUTING.md) and [MIT license](LICENSE). We invite feedback from practitioners and developers to make these tools genuinely useful. The current version has core tests; it still needs browser/device testing and an independent security review of the diary.

The project does not establish professional eligibility, produce signed certificates, provide medical advice, make diagnoses, or guarantee clinical confidentiality. A professional is responsible for evaluating the appropriate legal, ethical and security requirements in their practice.

## v0.3.0-alpha · Русский / English

Добавлен финансовый раздел дневника: начисления и оплаты по встречам, остаток задолженности, просроченные суммы, раздельные валюты и пакеты. Суммы вносятся вручную, автоматических начислений и платежей нет. Формат сейфа v2 открывает v1 без подстановки сумм; новый файл v2 прежние версии не откроют. Храните исходную копию v1.

The diary now includes manually recorded session charges, receipts, outstanding and overdue balances, separate currencies and package balances. No automated billing or payments. The v2 vault reads v1 and leaves previously unknown amounts blank. Earlier versions cannot open v2; retain the original v1 file.

### Booking v0.2.2-alpha — unchanged / без изменений

Выбор услуги, даты и времени сохраняется при смене языка; если дата недоступна, она и время очищаются. Заголовок конструктора переносится на узком экране. Клавиатурная навигация из предыдущего релиза сохранена. Спасибо [@CalibratedGhosts](https://github.com/CalibratedGhosts) за PR [#7](https://github.com/tromanenkova-byte/openpractice-tools/pull/7) и [#8](https://github.com/tromanenkova-byte/openpractice-tools/pull/8).

Changing language preserves the selected service, date and time; an unavailable date clears both date and time. The builder header wraps on narrow screens. Keyboard focus still moves to the prepared request heading before delivery actions. All booking files are unchanged in v0.3.0-alpha. Thanks to @CalibratedGhosts for PRs #7 and #8. See [#2](https://github.com/tromanenkova-byte/openpractice-tools/issues/2) for ongoing usability and privacy review.

Выберите язык вверху страницы. Введённые сведения сохраняют исходный язык. Это два публичных HTML-инструмента. Отдельное приложение для macOS и его данные в сборку не входят. [Описание выпуска](RELEASE.md).

Use the language menu at the top. Your own text retains its original language. These two public HTML tools are independent of the separate macOS application. [Release notes](RELEASE.md).

## Проверка в браузере / Browser checks

Из корня проекта в отдельном окружении Python после сборки обоих модулей. Run from the repository root in a Python virtual environment after building both modules.

    python -m pip install playwright
    python -m playwright install chromium --only-shell
    python browser_test.py
    python finance_browser_test.py

Playwright is a development dependency only. Для обычного запуска достаточно браузера.

## Quick-start walkthrough (fictional data only)

This five-minute walkthrough uses invented details. Do not enter real client information, real contact details, or a real diary password while trying the demos.

1. Open the [booking demo](https://tromanenkova-byte.github.io/openpractice-tools/booking/?lang=en). In the practitioner settings, enter a fictional practitioner name, add a fictional service with an invented fee, choose fictional available times, and add a public contact channel that you control for testing only.
2. Use the preview to check how the form will look to a client. Download the generated HTML form and open the downloaded file locally in a modern desktop browser.
3. As a fictional client, select the invented service and one of the fictional times, then prepare the appointment request. The form creates a request for you to send through the chosen contact channel; it does not reserve the time or send anything by itself.
4. Open the [practice diary demo](https://tromanenkova-byte.github.io/openpractice-tools/diary/?lang=en). Create a fictional client code (for example, `DEMO-001`), add an invented session date, and record a fictional charge and payment to see the balance update.
5. Export or save the fictional diary only if you want to test the file flow, using a throwaway password that you do not use anywhere else. Delete the fictional files when you are finished.

If a step does not match the current interface, please open an issue with the tool name, language, browser, and the step number — without screenshots containing real personal data.
