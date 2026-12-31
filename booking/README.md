# Open Practice Booking / Открытая запись

A portable, privacy-minded booking **request** form for independent psychologists and other practitioners. No backend, account, subscriptions, analytics or runtime dependencies. Russian interface. The initial prototype creates a request, not a calendar reservation.

## Quick start
1. Open `OpenPractice_Booking.html` (or `index.html`) in a desktop browser as a normal HTML file.
2. Enter your professional name, timezone, public contact email and/or personal Telegram username, prices, duration, format, and preferred appointment times. Demo values are examples, not a real practice.
3. Preview, export `booking.html`, and open the exported file. Check your contacts, terms and all types of requests. Upload to your own public static web hosting or embed as an iframe (subject to your site's policies). Do not publish the constructor itself unless you want to share a configurable demo.

The client selects the format, date and time and reviews a ready-to-send request. Email or Telegram opens a draft; the client decides whether to send it. Telegram uses an ordinary public chat link, not a bot (https://core.telegram.org/api/links#public-username-links). No automatic sending, calendar synchronization, payment or locking of slots. A generic time window is not verified availability; the practitioner confirms the booking.

## Privacy and limits
No client name, phone, clinical questions, free-form clinical history, persistent form storage or tracking. Neither the builder nor the client page transmits data without a user's explicit link choice. The selected delivery service may process the message and URL; use only contact channels you are comfortable with. The generated page contains the practitioner's public contact details and schedule. Review local privacy laws, consent and terms before public use, and never ask for clinical details in an appointment request. No guarantee of confidentiality in mail or a messenger. Not a tool for emergencies. Reports are not medical or professional advice.

## Build and tests
Run `node --test core.test.js`, then `python3 build.py` (Node.js and Python 3, no npm dependencies). Generates a self-contained HTML file with a restrictive CSP. The project is an early prototype (v0.1.0), provided under the MIT license. See LICENSE. The core tests cover date/time validation, draft generation, links and safe configuration embedding. Browser and device compatibility need wider testing.

## Roadmap (actual development, not claimed features)
- Usability testing with practitioners and clients, accessibility/mobile review.
- Multilingual UI and user-configurable tone and branding.
- Optional server-backed confirmed booking with double-booking prevention, calendar sync, opt-in reminders and privacy-by-design.
- Optional Telegram bot adapter; no bot tokens in client-side HTML.
- Real contribution guide, published license and issue tracker after the owner reviews.
