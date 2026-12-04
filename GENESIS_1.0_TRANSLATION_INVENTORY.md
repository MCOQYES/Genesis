# GENESIS 1.0 — Translation inventory (EN → ES)

## Approved product terminology

| English | Spanish | Usage |
|---|---|---|
| Shape | Forma | General geometric concept shown in the interface. |
| Primitive | Primitiva | Technical engine object. |
| Custom Primitive | Primitiva personalizada | User-created or imported geometry registered in GENESIS. |
| Bring Your Shape | Trae tu geometría | Spanish UI wording for importing external geometry. |
| Geometry | Geometría | General and mathematical concept. |
| Path | Trazado | Ordered path made of points and segments. |
| Point | Punto | Geometric point. |
| Segment | Segmento | Part of a path. |
| Line / Arc | Línea / Arco | Primitive Editor segment types. |
| Generation | Generación | Generative process or result. |
| Stroke | Trazo | Rendered line appearance. |
| Superposition | Superposición | Accumulated generations/layers. |
| Universe | Universo | Background and visual environment. |
| Observer | Observador | View/zoom control. |
| Warp | WARP | Product/mode name; do not translate. |
| Surprise Me | Sorpréndeme | Controlled randomization action. |
| GePaRaHe | GePaRaHe | Keyboard-shortcut mnemonic; retain in both languages. |

## Main interface areas

| English | Spanish |
|---|---|
| Shape | Forma |
| Appearance | Aspecto |
| Generation | Generación |
| Universe | Universo |
| Superposition | Superposición |
| Persistence | Persistencia |
| Stars / Color / Image / Christmas | Estrellas / Color / Imagen / Navidad |
| Accumulate generations | Acumular generaciones |
| Export Config / Import Config | Exportar config. / Importar config. |
| Export Image / Reset | Exportar imagen / Restablecer |
| Help / About | Ayuda / Acerca de |
| Surprise Me / Clear Canvas | Sorpréndeme / Limpiar lienzo |

## Translation implementation

- `i18n.js` is the shared source for the application and manual.
- English remains the source language.
- Spanish static text is translated by the dictionary; strings created at runtime should use `GENESIS_I18N.t(...)`.
- The manual is structured as a GENESIS 1.0 guide and has corresponding Spanish dictionary entries.

## Remaining verification

Review runtime-only messages and accessibility attributes in both languages. Priority paths: configuration import/export, image export failures, WARP confirmation, primitive-editor validation, and browser-dependent raster import errors. Any uncovered message should be added to the dictionary and migrated to `GENESIS_I18N.t(...)` where appropriate.
