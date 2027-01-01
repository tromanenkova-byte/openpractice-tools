# Changelog

## v0.3.0-alpha — 2027-01-01

- Diary: manual billed and received amounts, optional due dates, partial/full/unpaid status totals, per-currency balances without conversion, and package counts with validation. Period reports use session dates, not payment dates. No automatic billing or payment.
- Vault schema v2 reads v1 with unknown monetary amounts left blank; new v2 files cannot be opened by old versions. Keep the original v1 backup. Encryption parameters remain PBKDF2-SHA256 and AES-256-GCM.
- Verification: 11/11 Node tests, complete RU/EN Chromium suite, new finance browser suite (320–900px), actual v0.2.2 HTML migration and v2 restore. Booking files unchanged, including external contributions #7 and #8.

Финансовый модуль дневника: учет начислений, оплат, долгов, просрочек, валют и пакетов. Сейф v2 совместим с чтением v1, но не наоборот. Старую копию храните отдельно. Форма записи сохранена без изменений.

## v0.2.2-alpha — 2027-01-01

- Booking: preserve service, date and time across RU/EN language changes; an unavailable date clears both date and time, and the old draft is hidden. Wrap the builder header on narrow screens. Contribution [#8](https://github.com/tromanenkova-byte/openpractice-tools/pull/8) by @CalibratedGhosts.
- Independent verification: seven core tests, full Chromium RU/EN browser suite, twelve locale switches across builder and two exports, expired-date recovery in all three, widths 320/360/375/390/430, deterministic builds and CSP hash. No diary code changes.

Смена языка сохраняет выбранную услугу, дату и время; недоступная дата требует нового выбора. Исправлен перенос заголовка на узких экранах. Дневник не менялся.

## v0.2.1-alpha — 2027-01-01

- Booking: focus the prepared request heading on successful submission, before delivery actions; visible keyboard focus and scroll into view. Contribution [#7](https://github.com/tromanenkova-byte/openpractice-tools/pull/7) by @CalibratedGhosts.
- Independent verification: seven core tests, full Chromium RU/EN browser suite, four targeted booking keyboard checks, deterministic builds and CSP script hashes. No diary code changes.
- Known issues tracked in #2: language switching may reset choices; Russian builder header may overflow at 320px.

После подготовки запроса фокус переходит к заголовку черновика. Независимые тесты пройдены; код дневника не менялся.

## v0.2.0-alpha

RU/EN interfaces, locale-aware dates and prices, bilingual exports and Chromium smoke tests. Diary file format unchanged.

Русский и английский интерфейсы, локализация дат и цен, двуязычные формы и тесты Chromium. Формат дневника сохранён.

## v0.1.0 — 2026-12-31
- Initial standalone HTML appointment request builder and export.
- Initial offline experimental diary prototype with encrypted vault, coded client cards, session and supervision records, and aggregate totals.
- Seven passing core tests, build instructions, MIT license, contribution and security guidance.
- Next: browser/device QA, independent diary security review, calendar and scheduling roadmap.
