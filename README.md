# NADSEND — International Transfer Estimator

A mobile-friendly, multilingual informational website for estimating international transfer amounts from France.

## Current features

- Six interface languages: English, French, Arabic, Hindi, German and Dutch.
- Country and destination-currency selector with search and fallback country data sources.
- Indicative EUR reference-rate estimates using the Frankfurter API.
- Optional fee and exchange-rate-margin scenarios.
- Recent estimates and a small dashboard stored locally in the visitor's browser.
- Responsive dark interface, gold NADSEND S coin mark, web app manifest and service-worker app-shell cache.
- Privacy and terms page at `legal.html`.
- Informational NADSEND digital-asset concept panel. The concept is not an issued or traded token.

## Important limitations

NADSEND is currently a static front-end estimator only. It does **not** create accounts, verify identities, connect bank accounts, accept cards, receive, hold, exchange or send money, or execute transfers. Local estimates are not payment records. Reference rates are not guaranteed customer quotes.

A real money-transfer service would require an appropriately authorised provider/partner and a full review of applicable French/EU regulatory, AML/CFT, consumer-protection, data-protection and operational requirements before offering any financial service.

## Privacy and legal status

The prototype stores language preference and recent estimate data in browser local storage. The privacy/terms page explains the current prototype behavior. Before any commercial public launch, complete the publisher identity, business address, contact details, hosting details and other mandatory legal notices, and obtain an appropriate legal review. No customer support or complaints channel is configured.

## Deployment

The site is hosted as a static GitHub Pages project from this repository. Updates are published through GitHub Actions. The live project URL is:

https://naddsalim.github.io/Xnova/

The site currently uses the GitHub Pages address; no custom domain is configured.

## Digital asset concept

The NADSEND coin panel is a visual concept only. The displayed proposed maximum supply is illustrative, not an actual issuance or token contract. There is no market price, purchase flow or trading functionality.

## Project files

- `index.html` — main website and estimator
- `legal.html` — prototype privacy notice and terms
- `manifest.json` — installable web app metadata
- `icon.svg` — gold NADSEND S icon
- `sw.js` — service worker and cache configuration
