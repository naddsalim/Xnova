# XNOVA MVP v0.4 — English / French

Mobile-friendly progressive web app for estimating international transfer amounts from France.

## Included
- English/French interface with saved language preference.
- Reference exchange rates from the Frankfurter API.
- Fee and exchange-rate-margin scenarios.
- Five recent estimates stored locally in the browser.
- Responsive layout and offline app-shell caching.
- Bilingual privacy notice and terms page (`legal.html`).
- No account, identity, bank-card, credential or recipient details are collected.

## Run locally
Open `index.html` in a modern browser. Rate lookups need internet. For PWA/service-worker testing, serve the folder over HTTPS or localhost.

## Free static deployment (GitHub Pages)
1. Create a GitHub account and a new public repository named `xnova-mvp` (or another name you control).
2. Upload the **contents** of this folder to the repository root: `index.html`, `legal.html`, `manifest.json`, and `sw.js`.
3. In repository Settings → Pages, choose deploy from the `main` branch and `/ (root)`.
4. Wait for the Pages deployment to complete, then open its HTTPS URL.
5. On Android Chrome, use the browser menu → Install app / Add to Home screen.

## Before public launch
- Replace the incomplete publisher details in `legal.html` with the real legal name, address, contact email and hosting provider. Obtain French legal review for the applicable website notices and GDPR obligations.
- This app is an informational estimator only. It does not provide payment or money-transfer services. Do not accept, hold, exchange or send customer funds. A real service requires the appropriate regulatory status and/or an appropriately authorised partner, plus compliance, AML/CFT, safeguarding, complaints and operational arrangements as applicable.
- Reference rates are not customer quotes. The rate provider, hosting provider and their privacy terms should be reviewed before launch.
- This repository is a static front-end; it has no backend, user accounts, payments, KYC, transaction execution, customer support or admin dashboard.

## Version
`0.4.0` — bilingual legal information page and updated offline cache.
