# Open Practice Tools v0.3.0-alpha · Русский / English

## Русский

В публичном дневнике появился финансовый учет: начисления и оплаты по встречам, задолженность, просрочки, переплата, отдельные валюты, остатки пакетов. Суммы задаются вручную; отчет по датам встреч не является банковской выпиской или налоговым учетом. Автоматических платежей, счетов и начислений за отмены нет.

Сейф v2 читает прежние файлы v1 без потери записей и без подстановки неизвестных сумм. Старые версии не открывают v2. Скачивайте новую копию, храните исходный v1 отдельно. Шифрование сохраняет PBKDF2-SHA256 и AES-256-GCM.

Форма записи из v0.2.2-alpha не менялась: исправления @CalibratedGhosts (#7 и #8) сохранены побайтно.

Проверено: 11/11 основных тестов, RU/EN браузерные тесты, сценарии финансов и пакетов, ширины 320/375/430/900 px, реальная миграция сейфа из v0.2.2 в v2 и повторное открытие.

## English

The public diary now includes manually entered billed amounts and receipts, due dates, outstanding/overdue balances, overpayments, separate currencies and package balances. Reports use session dates (not cash receipt dates). No payment processing, invoicing, automated cancellation charges, tax accounting or workload estimates.

The v2 vault reads older v1 files without discarding existing records or inventing monetary amounts. Older versions reject v2; download a new copy and keep the original v1 backup separately. PBKDF2-SHA256 and AES-256-GCM are unchanged.

The v0.2.2-alpha booking module is byte-identical; contributions #7 and #8 by @CalibratedGhosts remain intact.

Verification: 11/11 core tests, RU/EN Chromium checks, finance/package scenarios, four viewport widths (320–900px), actual v0.2.2 vault migration and v2 restore.

## Scope / Ограничения

Experimental alpha; fictional data only pending independent security and privacy review. Separate macOS application, local models and private records are not included. Booking requests do not reserve appointments.
