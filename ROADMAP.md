# Roadmap

## v0.3.0-alpha — finance / финансы

Local session charges, receipts, overdue balances by currency, date filters and package balances; backward reading of v1 encrypted files. No actual payments, invoices, automatic charging, availability or workload estimates. Booking stays byte-identical to v0.2.2-alpha.

Локальные начисления, оплаты, задолженность по валютам, фильтр периода и пакеты; читаем v1. Платежей и автоматического выставления счетов нет.

## v0.2.0-alpha · RU / EN

Language switching and bilingual browser checks. Next steps include accessibility and cross-browser QA before public calendar work.

Две локали и браузерные тесты. Далее — доступность и проверка в других браузерах перед разработкой публичного календаря.

## v0.1.0 — initial prototype
- Standalone appointment request generator with exportable HTML.
- Local password-encrypted diary prototype, client-code cards, meetings and supervision journal; private professional reflection; aggregate hours without client records.
- Initial core tests, documentation and MIT license.
- Validate browser behavior, mobile layouts, export/import, accessibility and privacy assumptions with fictional data; collect real practitioner feedback without private records.

## Next planned version — calendar, practice frame and scheduling
1. Practitioner can create, edit, reschedule and cancel appointments from the diary. Appointment state (request, tentative, confirmed, cancelled, completed) remains distinct from the clinical record.
2. Calendar view with timezone handling, duplicate/conflict detection and an explicit confirmation workflow. Begin with local calendar and optional ICS export/import; validate no hidden clinical fields are included.
3. Optional authorized connection to the practitioner's existing calendar, e.g. Google Calendar. Minimize requested scopes; manage only explicitly selected events. Support neutral names such as "Встреча КЛ-001", not names, diagnoses, clinical notes or employer identity. Provider may still infer appointment information; document the risks. No automatic external calendar sharing.
4. Optional, configurable appointment confirmations, reschedule notices and reminders via selected email/messenger channel, only with verified recipient and consent; no session summaries, hypotheses or countertransference in notifications. Do not send anything automatically without an explicit enabled workflow and an opportunity to review. Handle failures, duplicates, cancellation, time zones, opt-outs and logs of operational status only.
5. Keep identity/contact details separate from clinical notes, encrypted and access-controlled. No calendar credentials, client identifiers or tokens in public source. No remote sync of clinical records by default.
6. Independent security and data-protection review before real clinical use, passphrase backup/recovery guidance, automatic lock, deletion/retention controls, a secure update strategy, and accessible UI. Evaluate a model for appropriately segregated local data and permissioned calendar operations.
7. Reports: workload based on configured hours and actual appointments, paid/completed contacts and supervision categories, separate neutral corporate summary with manual review, configurable certification requirements based on verified sources; no automatic sharing or assessment of clinical outcomes.

Items under the next planned version describe future work, not implemented functionality or grant eligibility.
