# GENESIS 1.0 — Translation inventory (EN → ES)

## Approved terminology

| English | Spanish | Usage |
|---|---|---|
| Shape | Forma / Primitiva | “Forma” for the user's general geometric concept; “Primitiva” for the engine's geometric object/model. |
| Primitive | Primitiva | Technical engine object. |
| Custom Primitive | Primitiva personalizada | User-created or imported geometry registered in Genesis. |
| Bring Your Shape | Trae tu geometría | Spanish UI wording; retain **BRING YOUR SHAPE** when referring to the 0.9 release identity. |
| Geometry | Geometría | General and mathematical concept. |
| Path | Trazado | Ordered path made of points/segments. |
| Point | Punto | Geometric point. |
| Segment | Segmento | Part of a path. |
| Line | Línea | Straight segment/tool. |
| Arc | Arco | Arc segment/tool. |
| Generation | Generación | Generative process/result. |
| Stroke | Trazo | Rendered line appearance. |
| Line Width | Grosor de línea | Stroke thickness. |
| Pattern | Patrón | Repeated visual motif. |
| Superposition | Superposición | Accumulated generations/layers. |
| Background | Fondo | Universe background. |
| Observer | Observador | View/zoom control. |
| Scale | Escala | Size. |
| Rotation | Rotación | Rotation. |
| Delay | Retardo | Time between generated figures. |
| Warp | WARP | Product/mode name; do not translate. |
| GePaRaHe | GePaRaHe | Shortcut mnemonic; retain in both languages. |

## Application — visible controls

| English source | Spanish proposal |
|---|---|
| Shape | Forma |
| Triangle / Square / Pentagon / Hexagon / Octagon | Triángulo / Cuadrado / Pentágono / Hexágono / Octágono |
| Circle / Line / X / Cross | Círculo / Línea / X / Cruz |
| Parallel Vertical / Parallel Horizontal | Paralelas verticales / Paralelas horizontales |
| Arc / Angle / Star / Radial | Arco / Ángulo / Estrella / Radial |
| Trapezoid / Parallelogram | Trapecio / Paralelogramo |
| CREATE PRIMITIVE | CREAR PRIMITIVA |
| Points / Rays | Puntos / Rayos |
| Start / Middle / End | Inicio / Punto medio / Final |
| Color Mode | Modo de color |
| Gradient / Alternate / Three Colors | Degradado / Alterno / Tres colores |
| Monochrome / Spectrum / Progressive | Monocromo / Espectro / Progresivo |
| Palette Center | Centro de paleta |
| Initial Scale / Scale Factor | Escala inicial / Factor de escala |
| Rotation / Line Width | Rotación / Grosor de línea |
| Stroke / Solid / Dashed / Dotted | Trazo / Continuo / Discontinuo / Punteado |
| Proportional / Intensity | Proporcional / Intensidad |
| Mode / Static / Forward / Repeat / Breath | Modo / Estático / Avance / Repetir / Respiración |
| Delay / Observer | Retardo / Observador |
| NEAR / FAR | CERCA / LEJOS |
| GENERATE / GO / STOP / ENGAGE | GENERAR / IR / DETENER / ENTRAR |
| YOUR UNIVERSE | TU UNIVERSO |
| Background / STARS / COLOR / IMAGE | Fondo / ESTRELLAS / COLOR / IMAGEN |
| CHOOSE YOUR IMAGE | ELIGE TU IMAGEN |
| SUPERPOSITION / LAYERS | SUPERPOSICIÓN / CAPAS |
| Accumulate generations | Acumular generaciones |
| UNDO / CLEAR / PERSISTENCE | DESHACER / LIMPIAR / PERSISTENCIA |
| EXPORT CONFIG / IMPORT CONFIG | EXPORTAR CONFIG. / IMPORTAR CONFIG. |
| EXPORT IMAGE / RESET | EXPORTAR IMAGEN / RESTABLECER |
| SURPRISE ME / HELP · H | SORPRÉNDEME / AYUDA · H |

## Primitive editor

| English source | Spanish proposal |
|---|---|
| PRIMITIVE EDITOR | EDITOR DE PRIMITIVAS |
| Click to place the first point. | Haz clic para colocar el primer punto. |
| LINE / ARC | LÍNEA / ARCO |
| NEW PATH / CLOSE PATH / REMOVE PATH | NUEVO TRAZADO / CERRAR TRAZADO / ELIMINAR TRAZADO |
| USE PRIMITIVE / CANCEL | USAR PRIMITIVA / CANCELAR |
| LINE creates straight segments. | LÍNEA crea segmentos rectos. |
| ARC uses CENTER → START → END. | ARCO utiliza CENTRO → INICIO → FINAL. |
| Paths may remain open or be closed. | Los trazados pueden quedar abiertos o cerrarse. |

## Manual sections

- What is Genesis 0.9? → ¿Qué es Genesis 0.9?
- OWNERSHIP · IDENTITY → PROPIEDAD · IDENTIDAD
- 0.9 · BRING YOUR SHAPE → 0.9 · TRAE TU GEOMETRÍA
- 0.9 · OPENING EXPERIENCE → 0.9 · EXPERIENCIA DE INICIO
- PRIMITIVE MODEL · FOUNDATION → MODELO DE PRIMITIVAS · FUNDAMENTOS
- 0.6 · THE EVOLUTION → 0.6 · EVOLUCIÓN
- CREATE · PRIMITIVE EDITOR → CREAR · EDITOR DE PRIMITIVAS
- PRECISION · TARGETING → PRECISIÓN · SELECCIÓN DE PUNTOS
- MOVE · PATH → MOVER · TRAZADO
- PRIMITIVE → GENERATION → PRIMITIVA → GENERACIÓN
- COLOUR → COLOR
- SUPERPOSITION → SUPERPOSICIÓN
- PERSISTENCE · 0.6.7 → PERSISTENCIA · 0.6.7
- GENERATE · BEHAVIOUR → GENERAR · COMPORTAMIENTO
- EXPLORE · OBSERVER → EXPLORAR · OBSERVADOR
- TRAVEL · GO vs ENGAGE → DESPLAZAMIENTO · GO vs ENGAGE
- SPACE · BACKGROUND → ESPACIO · FONDO
- WELCOME · TWO-ACT INTRODUCTION → BIENVENIDA · INTRODUCCIÓN EN DOS ACTOS
- HELP & SHORTCUTS · GePaRaHe → AYUDA Y ATAJOS · GePaRaHe
- QUICK MANUAL → MANUAL RÁPIDO

## Dynamic strings — pending source-code migration

The app also creates messages at runtime. These must be inventoried from the relevant code paths and routed through `GENESIS_I18N.t('English source string')` rather than relying only on static DOM text replacement:

- Primitive editor instructions and validation feedback.
- SVG / PNG / JPG import progress, success, warnings and errors.
- Configuration import/export feedback and validation errors.
- Image export feedback and browser/canvas errors.
- Superposition, Clear, Reset and WARP confirmations/warnings.
- Tooltips, accessible labels and dynamically created controls.

This inventory is a working translation baseline, not a claim that every dynamic message has already been translated. Add each discovered source string to `i18n.js`, then migrate its call site to `GENESIS_I18N.t(...)` where it is created in JavaScript.
