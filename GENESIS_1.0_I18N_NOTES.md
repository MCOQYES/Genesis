# GENESIS 1.0 — Language foundation (work in progress)

This package introduces the first shared EN/ES language layer for the application and manual.

- `i18n.js` is shared by `index.html` and `manual.html`.
- The language preference is stored in `localStorage` under `genesis-language`.
- English remains the source/default language.
- The selector is available in both pages; switching language preserves the choice when navigating between them.
- The initial Spanish dictionary covers the main application controls and manual section headings.

This is the infrastructure and first translation pass, not the completed Spanish localization. Remaining work includes translating all explanatory manual paragraphs, dynamic status/error messages, primitive-editor help, import/export dialogs and any text generated inside application functions. Those should be migrated in controlled batches and tested without changing generation behavior.
