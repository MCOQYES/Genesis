# GENESIS 1.0 — Internationalization notes

- `i18n.js` is shared by `index.html` and `manual.html`.
- English is the source/default language; Spanish is selected through the EN | ES control.
- The selected language is stored in `localStorage` under `genesis-language` and can also be requested with `?lang=en` or `?lang=es`.
- The application interface, About panel, welcome message, mobile navigation and the GENESIS 1.0 manual have an EN/ES translation pass.
- Runtime strings created by application code should use `GENESIS_I18N.t('English source string')` rather than relying only on static DOM translation.

## Remaining localization audit

The Spanish pass still needs a final runtime review of less frequently used confirmations, error paths and accessibility labels, especially configuration import/export, WARP confirmation, primitive-editor validation and browser-specific export failures. Treat missing strings as audit findings, not as permission to silently leave mixed-language messages in the release.
