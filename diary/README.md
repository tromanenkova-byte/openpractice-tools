# Open Practice · Practice diary — Дневник практики

Private offline prototype, not approved for clinical use. **Use only fictional records until full browser QA and independent security/privacy review.**

## Model
- Client card, unique pseudonym, optional demographic and broad professional context, source, initial request and agreed frame.
- Chronological sessions with attendance, format, actual minutes, modality and payment state; observations, hypotheses and alternatives, interventions/rationale, client response, transference/countertransference and professional reflection, dynamics, next steps, boundaries/referral.
- Linked individual/group supervision, observation and peer consultation with questions, hypotheses and further decisions.
- Corporate-coaching section: commissioning request, initial sponsor meeting, relationship to individual request, possible recommendations. Private only; never transmitted to employer automatically.
- Aggregate totals exclude identities and detailed notes. Own cases, observations and intervision are counted separately, not certification approval.

## Data boundary
The app uses browser Web Crypto, PBKDF2-SHA-256 (600,000 iterations, random 128-bit salt) and AES-256-GCM (random 96-bit IV per encryption, 128-bit auth tag). It does not use external services, localStorage or any plaintext download. Records are held in memory while unlocked. Manually download an encrypted JSON file and keep separate versions in a secure folder. Use a unique long passphrase, not one used anywhere else, and keep it separate. The password cannot be recovered. An attacker with access to the unlocked browser, a compromised device, malicious browser extension, screen capture, or swapped HTML file can still see data. Memory clearing is best effort, not secure erase. Deleting a record in a future version cannot erase older backups. No online storage or AI analysis. Do not copy real data into demonstration, code, GitHub issues, screenshots or external reports. Avoid direct identifiers and specific employers unless strictly necessary. A client code does not make the record anonymous.

## Run
Open the local generated HTML in a current desktop browser. If WebCrypto isn't available, serve the folder from loopback only (`python3 -m http.server 8000 --bind 127.0.0.1`); open the HTML over localhost. Actual browser compatibility must be checked. Do not deploy the private diary as a public recording service. Use fictional passphrase and sample records for testing. The app does not load a sample automatically.

Run `node --test core.test.js` and `python3 build.py`. No dependencies. This early prototype is released under the repository MIT license. It is not approved for real clinical records. Public source does not imply public or remote storage of any records.

## Technical references
https://developer.mozilla.org/en-US/docs/Web/API/AesGcmParams
https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/deriveKey
https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html

## Before real practice
Review local privacy requirements and consent, retention, access, backup/recovery, safe update mechanism, lock timeout, proper secure storage, and independent security assessment. Add version history, record correction/deletion policy, calendar and separate private identity vault only after design review. No automatic clinical interpretations, diagnoses or corporate disclosure.

## Русский / English

1. Откройте Practice_Diary_Prototype.html, выберите язык и дважды введите уникальную фразу от 16 символов. Используйте только вымышленные записи.
2. Создайте дневник, добавьте клиента по коду, встречу и супервизию. Сохраните каждую форму.
3. Скачайте зашифрованный дневник после изменений. Проверьте сохранённый файл, заблокируйте дневник и откройте копию с той же фразой. Фразу храните отдельно.
4. Общий отчёт — открытый файл. Не отправляйте дневники, пароли и снимки записей в GitHub.

Choose either language before or after unlocking. Both locales read the same encrypted format. Names and notes are never translated. Browser-native date controls may use the OS locale. Save forms and download an encrypted copy before leaving the page.
