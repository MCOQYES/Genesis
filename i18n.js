/* GENESIS 1.0 — Internationalization layer
 * Shared by index.html and manual.html. English is the source language.
 * Dynamic code can use: window.GENESIS_I18N.t('Some source string')
 */
(function () {
  'use strict';
  const STORAGE_KEY = 'genesis-language';
  const dictionaries = {
    en: {
      'raster.success':'Import completed: {file}.\n\n{count} {paths} imported as Custom Primitive.{details}',
      'raster.path':'path','raster.paths':'paths',
      'raster.background':'{count} background subpaths ignored.','raster.frames':'{count} background frames removed.','raster.degenerate':'{count} degenerate subpaths ignored.','raster.cleaned':'{count} repeated points cleaned.',
      'raster.error':'IMAGE could not be imported.\n\n{message}\n\nRaster import uses ImageTracerJS in the browser and requires an internet connection to load the tracing engine the first time.',
      'raster.loadError':'ImageTracerJS loaded but did not expose ImageTracer.','raster.networkError':'ImageTracerJS could not be loaded.','raster.decodeError':'Image could not be decoded.',
      'raster.unsupported':'BRING YOUR SHAPE supports SVG, PNG and JPG files.',
      "primitive.useError":"PRIMITIVE could not be used.\n\n{message}",
      "svg.success":"GENESIS interpreted {source}.\n\n{count} {paths} imported as Custom Primitive.{details}",
      "svg.path":"path",
      "svg.paths":"paths",
      "svg.background":"{count} background subpaths ignored.",
      "svg.frames":"{count} background frames removed.",
      "svg.degenerate":"{count} degenerate subpaths ignored.",
      "svg.cleaned":"{count} repeated points cleaned.",
      "svg.error":"SVG could not be imported.\n\n{message}",
      "svg.readError":"SVG could not be read.",
      "image.exportError":"GENESIS image could not be exported.",
      "config.loadError":"GENESIS config could not be loaded.\n\n{message}",
      "config.readError":"GENESIS config could not be read.",
    },
    es: {
      'ABOUT':'ACERCA DE','About GENESIS':'Acerca de GENESIS','Close About':'Cerrar Acerca de',
      'GENESIS 1.0 · GENERATIVE ENGINE':'GENESIS 1.0 · MOTOR GENERATIVO',
      'BRING YOUR SHAPE · EXPLORE INFINITE POSSIBILITIES':'TRAE TU GEOMETRÍA · EXPLORA POSIBILIDADES INFINITAS',
      'GENESIS transforms geometry into evolving visual compositions. Through repetition, scale, rotation and colour, simple forms become unexpected structures — each generation opening a new possibility.':'GENESIS transforma la geometría en composiciones visuales en evolución. Mediante la repetición, la escala, la rotación y el color, las formas simples se convierten en estructuras inesperadas: cada generación abre una nueva posibilidad.',
      'Bring a shape. Bring a symbol. Bring a pattern.':'Trae una forma. Trae un símbolo. Trae un patrón.',
      'Then let it become something more.':'Y deja que se convierta en algo más.',
      'CREATED BY MCO WITH ASTER':'CREADO POR MCO CON ASTER','AN INDEPENDENT CREATIVE PROJECT':'UN PROYECTO CREATIVO INDEPENDIENTE',
      'USER MANUAL ↗':'MANUAL DE USUARIO ↗','GITHUB ↗':'GITHUB ↗','CONTACT ↗':'CONTACTO ↗',
      'Shape':'Forma','SHAPE':'FORMA','APPEARANCE':'ASPECTO','MORE':'MÁS','GENERATION':'GENERACIÓN','UNIVERSE':'UNIVERSO','SUPERPOSITION':'SUPERPOSICIÓN','PERSISTENCE':'PERSISTENCIA','CREATE PRIMITIVE':'CREAR PRIMITIVA','BRING YOUR SHAPE':'TRAE TU GEOMETRÍA',
      'Angle':'Ángulo','Points':'Puntos','Rays':'Rayos','Start':'Inicio','Middle':'Medio','End':'Final',
      'Color Mode':'Modo de color','Gradient':'Degradado','Three Colors':'Tres colores','Monochrome':'Monocromo',
      'Alternate':'Alterno','Spectrum':'Espectro','Progressive':'Progresivo','Palette Center':'Centro de paleta','Initial Scale':'Escala inicial',
      'Scale Factor':'Factor de escala','Rotation':'Rotación','Line Width':'Grosor de línea',
      'Stroke':'Trazo','Solid':'Continuo','Dashed':'Discontinuo','Dotted':'Punteado',
      'Proportional':'Proporcional','Intensity':'Intensidad','Mode':'Modo','Static':'Estático',
      'Forward':'Avance','Repeat':'Repetir','Breath':'Respiración','Delay':'Retardo',
      'Observer':'Observador','NEAR':'CERCA','FAR':'LEJOS','GENERATE':'GENERAR','GO':'IR',
      'STOP':'DETENER','ENGAGE':'ENTRAR','Genesis colors in WARP':'Colores de Genesis en WARP',
      'YOUR UNIVERSE':'TU UNIVERSO','Background':'Fondo','STARS':'ESTRELLAS','COLOR':'COLOR',
      'IMAGE':'IMAGEN','CHRISTMAS':'NAVIDAD','CHOOSE YOUR IMAGE':'ELIGE TU IMAGEN','SUPERPOSITION':'SUPERPOSICIÓN',
      'LAYERS 0':'CAPAS 0','Accumulate generations':'Acumular generaciones','UNDO':'DESHACER','CLEAR':'LIMPIAR',
      'PERSISTENCE':'PERSISTENCIA','EXPORT CONFIG':'EXPORTAR CONFIG.','IMPORT CONFIG':'IMPORTAR CONFIG.',
      'EXPORT IMAGE':'EXPORTAR IMAGEN','RESET':'RESTABLECER','HELP · H':'AYUDA · H',
      'SURPRISE ME':'SORPRÉNDEME','Starting Genesis…':'Iniciando GENESIS…','FROM GEOMETRY TO ART':'DE LA GEOMETRÍA AL ARTE','GENERATIVE ENGINE':'MOTOR GENERATIVO','One shape. Infinite possibilities.':'Una forma. Infinitas posibilidades.','PRIMITIVE EDITOR':'EDITOR DE PRIMITIVAS',
      'Click to place the first point.':'Haz clic para colocar el primer punto.',
      'LINE':'LÍNEA','ARC':'ARCO','NEW PATH':'NUEVO TRAZADO','CLOSE PATH':'CERRAR TRAZADO',
      'REMOVE PATH':'ELIMINAR TRAZADO','USE PRIMITIVE':'USAR PRIMITIVA','CANCEL':'CANCELAR',
      'LINE creates straight segments. ARC uses CENTER → START → END. Existing endpoints can be targeted and snapped; arc centers can be dragged. Paths may remain open or be closed.':'LÍNEA crea segmentos rectos. ARCO utiliza CENTRO → INICIO → FINAL. Es posible seleccionar y ajustar los extremos existentes; los centros de los arcos se pueden arrastrar. Los trazados pueden quedar abiertos o cerrarse.',
      'What is Genesis 0.9?':'¿Qué es Genesis 0.9?','OWNERSHIP · IDENTITY':'PROPIEDAD · IDENTIDAD',
      '0.9 · BRING YOUR SHAPE':'0.9 · TRAE TU GEOMETRÍA','0.9 · OPENING EXPERIENCE':'0.9 · EXPERIENCIA DE INICIO',
      'PRIMITIVE MODEL · FOUNDATION':'MODELO DE PRIMITIVAS · FUNDAMENTOS',
      '0.6 · THE EVOLUTION':'0.6 · EVOLUCIÓN','CREATE · PRIMITIVE EDITOR':'CREAR · EDITOR DE PRIMITIVAS',
      'PRECISION · TARGETING':'PRECISIÓN · SELECCIÓN DE PUNTOS','MOVE · PATH':'MOVER · TRAZADO',
      'PRIMITIVE → GENERATION':'PRIMITIVA → GENERACIÓN','COLOUR':'COLOR','SUPERPOSITION':'SUPERPOSICIÓN',
      'PERSISTENCE · 0.6.7':'PERSISTENCIA · 0.6.7','GENERATE · BEHAVIOUR':'GENERAR · COMPORTAMIENTO',
      'EXPLORE · OBSERVER':'EXPLORAR · OBSERVADOR','TRAVEL · GO vs ENGAGE':'DESPLAZAMIENTO · GO vs ENGAGE',
      'SPACE · BACKGROUND':'ESPACIO · FONDO','WELCOME · TWO-ACT INTRODUCTION':'BIENVENIDA · INTRODUCCIÓN EN DOS ACTOS',
      'HELP & SHORTCUTS · GePaRaHe':'AYUDA Y ATAJOS · GePaRaHe','Documentation':'Documentación','QUICK MANUAL':'MANUAL RÁPIDO',
      'GENESIS 0.9 — BRING YOUR SHAPE · Manual':'GENESIS 0.9 — TRAE TU GEOMETRÍA · MANUAL',
      'BRING YOUR SHAPE · QUICK MANUAL':'TRAE TU GEOMETRÍA · MANUAL RÁPIDO',
      'Starting Génesis…':'Iniciando Génesis…','Explore & Create your own Genesis':'Explora y crea tu propio Génesis',
      'What is Genesis 0.9?':'¿Qué es Genesis 0.9?',
      'Genesis 0.9 lets the generator work with':'Genesis 0.9 permite que el generador trabaje con',
      'your own external geometry':'tu propia geometría externa',
      'is an original generative-art engine created by':'es un motor original de arte generativo creado por',
      '. The software, original architecture, implementation and visual language are proprietary to':'. El software, la arquitectura original, la implementación y el lenguaje visual son propiedad de',
      'All rights reserved.':'Todos los derechos reservados.',
      'The small symbol used in the interface is the':'El pequeño símbolo utilizado en la interfaz es el',
      ': a visual identity derived from the project\'s own generative vocabulary.':': una identidad visual derivada del propio vocabulario generativo del proyecto.',
      'accepts':'admite','Custom Primitive':'Primitiva personalizada','and is generated by Genesis itself.':'y Genesis la genera por sí mismo.',
      '— supported paths and basic geometry are interpreted and normalized into Genesis canonical space.':'— los trazados y las geometrías básicas compatibles se interpretan y normalizan en el espacio canónico de Genesis.',
      '— ImageTracerJS converts raster artwork into vector paths before interpretation.':'— ImageTracerJS convierte las imágenes rasterizadas en trazados vectoriales antes de su interpretación.',
      '— imported geometry enters the same Primitive model used by the native editor.':'— la geometría importada se incorpora al mismo modelo de primitivas que utiliza el editor nativo.',
      'One workflow':'Un único flujo de trabajo','— use the single':'— utiliza el único botón para los tres tipos de archivo.',
      'button for all three file types.':'',
      'Genesis learns to interpret external geometry. SVG is simply the first dialect.':'Genesis aprende a interpretar geometría externa. SVG es simplemente el primer lenguaje.',
      'introduces the experience before the opening generation.':'introduce la experiencia antes de la generación inicial.',
      'The opening scene uses a built-in Custom Primitive and the official yellow → orange → red three-colour configuration.':'La escena inicial utiliza una primitiva personalizada integrada y la configuración oficial de tres colores: amarillo → naranja → rojo.',
      'reveals the controls while preserving the generated opening scene.':'muestra los controles y conserva la escena inicial generada.',
      'The initial Observer view is':'La vista inicial del observador es','You remain free to zoom and explore after generation.':'Después de la generación puedes ampliar, reducir y explorar libremente.',
      'A':'Una','Primitive':'Primitiva','is one or more ordered 2D paths in canonical space':'es uno o varios trazados 2D ordenados dentro del espacio canónico',
      'Each path may be open or closed and may contain straight':'Cada trazado puede estar abierto o cerrado y contener segmentos rectos',
      'segments or simple':'o segmentos de tipo','Canonical space':'Espacio canónico','— normalized 2D coordinates, centered on':'— coordenadas 2D normalizadas, centradas en',
      'Canonical scale':'Escala canónica','— the Primitive definition is independent of screen pixels, viewport size and output resolution.':'— la definición de la primitiva es independiente de los píxeles de pantalla, el tamaño de la ventana y la resolución de salida.',
      'Multiple paths':'Trazados múltiples','— a Primitive can contain more than one independent path.':'— una primitiva puede contener varios trazados independientes.',
      'LINE + ARC':'LÍNEA + ARCO','— mixed segment types are supported in the same Primitive.':'— se admiten distintos tipos de segmento dentro de una misma primitiva.',
      'Release':'Versión','Capability':'Capacidad','Introduces the Primitive model and validation Primitives: Trapezoid and Parallelogram.':'Introduce el modelo de primitivas y las primitivas de validación: trapecio y paralelogramo.',
      'Create one or more user-defined paths directly in Genesis.':'Permite crear uno o varios trazados personalizados directamente en Genesis.',
      'Discrete placement grid, arbitrary path removal and Undo/Ctrl-Z.':'Cuadrícula de colocación, eliminación de cualquier trazado y Deshacer/Ctrl-Z.',
      'Rulers, coordinate display and cursor crosshair improve precise placement.':'Las reglas, las coordenadas y la cruz del cursor facilitan la colocación precisa.',
      'Existing points have generous hit targets and exact snapping for comfortable connections.':'Los puntos existentes tienen áreas de selección amplias y ajuste preciso para facilitar las conexiones.',
      'Simple ARC geometry using':'Geometría de ARCO sencilla mediante','while keeping LINE as the basic straight segment.':'manteniendo LÍNEA como segmento recto básico.',
      'Drag a complete path to reposition it while preserving its internal geometry.':'Arrastra un trazado completo para cambiar su posición sin alterar su geometría interna.',
      'Custom Primitives persist locally and are preserved by configuration export/import.':'Las primitivas personalizadas se guardan localmente y se conservan al exportar o importar la configuración.',
      'opens the editor.':'abre el editor.','creates straight segments by placing points.':'crea segmentos rectos colocando puntos.','creates an arc with three clicks:':'crea un arco mediante tres clics:',
      'The END click defines the final angle; Genesis keeps the arc on the radius established by START.':'El clic en FINAL define el ángulo final; Genesis mantiene el arco sobre el radio establecido por INICIO.',
      'begins an independent path inside the same Primitive.':'inicia un trazado independiente dentro de la misma primitiva.',
      'closes the current path with a final straight connection.':'cierra el trazado actual mediante una conexión recta final.',
      'removes the most recent point/segment while editing.':'elimina el último punto o segmento durante la edición.',
      'removes the selected path.':'elimina el trazado seleccionado.','registers the edited geometry as':'registra la geometría editada como',
      'The editor uses the canonical coordinate system':'El editor utiliza el sistema de coordenadas canónico',
      '. Rulers, live X/Y coordinates, grid placement and point targets are visual aids only; they do not change the Primitive model.':'. Las reglas, las coordenadas X/Y en tiempo real, la cuadrícula y los puntos de selección son únicamente ayudas visuales; no modifican el modelo de primitivas.',
      'The primordial geometry Genesis uses as the source of generation.':'La geometría primordial que Genesis utiliza como origen de la generación.',
      'The size at which the Primitive enters the generation engine.':'El tamaño con el que la primitiva entra en el motor de generación.',
      'Controls how successive generated figures grow.':'Controla el crecimiento de las figuras generadas sucesivamente.',
      'Progressively rotates successive generations.':'Aplica una rotación progresiva a las generaciones sucesivas.',
      'Controls the thickness of the rendered geometry.':'Controla el grosor de la geometría representada.',
      'Changes perceived colour strength without changing the geometry.':'Modifica la intensidad visual del color sin alterar la geometría.',
      '— beginning and ending colours.':'— colores inicial y final.','— continuous colour progression across generated figures.':'— progresión continua del color entre las figuras generadas.',
      '— alternates between Start and End.':'— alterna entre Inicio y Final.','— controls the visual centre of the Gradient transition.':'— controla el centro visual de la transición del degradado.',
      'ACCUMULATE':'ACUMULAR','lets a new generation coexist with the current universe.':'permite que una nueva generación coexista con el universo actual.',
      'shows accumulated generations.':'muestra las generaciones acumuladas.','removes the most recent layer.':'elimina la capa más reciente.',
      'removes the accumulated universe without changing current parameter values.':'elimina el universo acumulado sin modificar los valores actuales de los parámetros.',
      'is persisted locally in the browser after it is used. Reopening Genesis can recover the saved Custom geometry.':'se guarda localmente en el navegador después de utilizarla. Al volver a abrir Genesis se puede recuperar la geometría personalizada guardada.',
      'saves the complete current configuration, including the Custom Primitive and superposition layers.':'guarda la configuración actual completa, incluida la primitiva personalizada y las capas superpuestas.',
      'restores the saved configuration and its Custom Primitive.':'restaura la configuración guardada y su primitiva personalizada.',
      'Genesis deliberately does':'Genesis deliberadamente','not':'no','add a separate Shape Library or extra save/load buttons. Persistence belongs to the existing configuration workflow.':'añade una biblioteca de formas independiente ni botones adicionales para guardar o cargar. La persistencia forma parte del flujo de configuración existente.',
      '— Static, Forward, Repeat or Breath.':'— Estático, Avance, Repetir o Respiración.','— controls timing between generated figures in animated modes.':'— controla el intervalo entre figuras generadas en los modos animados.',
      '— builds the universe from current settings.':'— construye el universo a partir de los ajustes actuales.',
      'changes your view through the completed generated universe.':'cambia tu punto de vista a través del universo generado.',
      '— travel normally toward the deepest, primordial part of the generated universe.':'— viaja normalmente hacia la parte más profunda y primordial del universo generado.',
      '— enter':'— entra en','and continue into the infinite mathematical sequence.':'y continúa dentro de la secuencia matemática infinita.',
      'When WARP begins, the Bridge disappears so the universe fills the screen. Press':'Cuando comienza WARP, el panel desaparece para que el universo ocupe toda la pantalla. Pulsa',
      'to bring it back. If accumulated layers exist, ENGAGE warns before entering WARP because the current superposition may be discarded.':'para recuperarlo. Si existen capas acumuladas, ENGAGE muestra una advertencia antes de entrar en WARP porque la superposición actual podría descartarse.',
      'displays the bundled':'muestra el archivo incluido','behind the generated universe.':'detrás del universo generado.',
      'The background is decorative and does not participate in geometry or generation logic.':'El fondo es decorativo y no interviene en la geometría ni en la lógica de generación.',
      'Act I — The creation.':'Acto I — La creación.','GENESIS opens with the official Custom Primitive generation on a pure black background, at':'GENESIS comienza con la generación oficial de la primitiva personalizada sobre un fondo negro puro, en',
      '. The opening shows the geometry being generated by the engine.':'. La introducción muestra cómo el motor genera la geometría.',
      'Act II — The revelation.':'Acto II — La revelación.','to enter the interactive workspace.':'para entrar en el espacio de trabajo interactivo.',
      '— Generate with the current settings.':'— Genera con los ajustes actuales.','— show or hide the Panel; in WARP, restores the controls.':'— muestra u oculta el panel; en WARP, recupera los controles.',
      '— Randomize a controlled set of parameters and generate. The user\'s Custom Primitive is preserved.':'— aleatoriza un conjunto controlado de parámetros y genera. La primitiva personalizada del usuario se conserva.',
      '— open this manual.':'— abre este manual.','— export the current configuration.':'— exporta la configuración actual.','— undo the last generation; in the Primitive Editor, undo the last point.':'— deshace la última generación; en el editor de primitivas, deshace el último punto.',
      'Remember GePaRaHe:':'Recuerda GePaRaHe:','Generate · Panel · Randomize · Help.':'Generar · Panel · Aleatorizar · Ayuda.',
      'restores the built-in Genesis starting configuration and the Space background. It does not delete external source files on your device.':'restablece la configuración inicial integrada de Genesis y el fondo espacial. No elimina los archivos externos de tu dispositivo.',
      'Bring a shape. Bring a symbol. Bring a pattern. Genesis interprets the geometry and makes it part of its own generative universe.':'Trae una forma. Trae un símbolo. Trae un patrón. Genesis interpreta la geometría y la incorpora a su propio universo generativo.',
      'raster.success':'Importación completada: {file}.\n\nSe han importado {count} {paths} como primitiva personalizada.{details}',
      'raster.path':'trazado','raster.paths':'trazados',
      'raster.background':'Se han ignorado {count} subtrazados de fondo.','raster.frames':'Se han eliminado {count} marcos de fondo.','raster.degenerate':'Se han ignorado {count} subtrazados degenerados.','raster.cleaned':'Se han corregido {count} puntos repetidos.',
      'raster.error':'No se ha podido importar la imagen.\n\n{message}\n\nLa importación de imágenes utiliza ImageTracerJS en el navegador y necesita conexión a Internet para cargar el motor de vectorización la primera vez.',
      'raster.loadError':'ImageTracerJS se ha cargado, pero no ha proporcionado ImageTracer.','raster.networkError':'No se ha podido cargar ImageTracerJS.','raster.decodeError':'No se ha podido decodificar la imagen.',
      'raster.unsupported':'TRAE TU GEOMETRÍA admite archivos SVG, PNG y JPG.',
      '0.6.1 · Primitive Foundation':'0.6.1 · Fundamentos de primitivas',
      '0.6.2 · Primitive Editor':'0.6.2 · Editor de primitivas',
      '0.6.3 · Editor Refinement':'0.6.3 · Perfeccionamiento del editor',
      '0.6.4 · Precision Editor':'0.6.4 · Editor de precisión',
      '0.6.4.1 · Point Targeting':'0.6.4.1 · Selección de puntos',
      '0.6.5 · Curves / Arcs':'0.6.5 · Curvas / arcos',
      '0.6.6 · MOVE':'0.6.6 · MOVER',
      '0.6.7 · Persistence':'0.6.7 · Persistencia',
      'Primitive Foundation':'Fundamentos de primitivas','Primitive Editor':'Editor de primitivas','Editor Refinement':'Perfeccionamiento del editor','Precision Editor':'Editor de precisión','Point Targeting':'Selección de puntos','Curves / Arcs':'Curvas / arcos','Persistence':'Persistencia',
      "FROM GEOMETRY TO ART · USER MANUAL":"DE LA GEOMETRÍA AL ARTE · MANUAL DE USUARIO",
      "What is GENESIS?":"¿Qué es GENESIS?",
      "GENESIS is a generative engine that transforms geometry into evolving visual compositions. Repetition, scale, rotation and colour turn simple shapes into unexpected structures. Start with a built-in shape, create a Primitive, or bring your own geometry.":"GENESIS es un motor generativo que transforma la geometría en composiciones visuales en evolución. La repetición, la escala, la rotación y el color convierten formas simples en estructuras inesperadas. Empieza con una forma integrada, crea una primitiva o trae tu propia geometría.",
      "01 · QUICK START":"01 · INICIO RÁPIDO",
      "Explore the opening composition and select":"Explora la composición inicial y selecciona",
      "Choose a shape in":"Elige una forma en",
      "or use":"o utiliza",
      "Adjust colours, strokes and scale in":"Ajusta los colores, los trazos y la escala en",
      "Choose a generation mode and press":"Elige un modo de generación y pulsa",
      "Use the Observer to zoom,":"Utiliza el Observador para acercar o alejar,",
      "to travel through the result, or":"para recorrer el resultado, o",
      "to enter WARP.":"para entrar en WARP.",
      "Choose a background and use":"Elige un fondo y utiliza",
      "to accumulate generations when desired.":"para acumular generaciones cuando quieras.",
      "02 · SHAPE":"02 · FORMA",
      "Choose a built-in shape such as Triangle, Square, Circle, Star or Radial. Some shapes expose additional controls such as Points, Rays or Angle.":"Elige una forma integrada, como Triángulo, Cuadrado, Círculo, Estrella o Radial. Algunas formas ofrecen controles adicionales como Puntos, Rayos o Ángulo.",
      "opens the built-in editor. A Primitive is one or more ordered 2D paths in canonical space":"abre el editor integrado. Una primitiva está formada por uno o varios trazados 2D ordenados en el espacio canónico",
      "Paths can contain straight LINE segments and ARC segments.":"Los trazados pueden contener segmentos rectos LINE y segmentos ARC.",
      "imports SVG, PNG or JPG artwork and converts it into a GENESIS Custom Primitive. SVG geometry is interpreted directly. PNG and JPG images are traced in the browser using ImageTracerJS before they are interpreted as geometry.":"importa SVG, PNG o JPG y los convierte en una primitiva personalizada de GENESIS. La geometría SVG se interpreta directamente. Las imágenes PNG y JPG se trazan en el navegador mediante ImageTracerJS antes de convertirse en geometría.",
      "03 · APPEARANCE":"03 · ASPECTO",
      "Control":"Control",
      "Purpose":"Función",
      "Set the palette colours. Middle is used by Three Colors mode.":"Define los colores de la paleta. El color intermedio se utiliza en el modo Tres colores.",
      "Gradient, Alternate, Three Colors, Monochrome or Spectrum.":"Degradado, Alterno, Tres colores, Monocromo o Espectro.",
      "In Monochrome mode, progressively moves from white toward the selected colour.":"En modo Monocromo, progresa gradualmente del blanco hacia el color seleccionado.",
      "Moves the visual centre of the gradient transition.":"Desplaza el centro visual de la transición del degradado.",
      "Set the starting size and the scale progression between generated figures.":"Define el tamaño inicial y la progresión de escala entre las figuras generadas.",
      "Controls the progressive rotation of successive figures.":"Controla la rotación progresiva de las figuras sucesivas.",
      "Set line thickness and Solid, Dashed or Dotted rendering.":"Define el grosor de línea y el estilo Continuo, Discontinuo o Punteado.",
      "When available for dashed/dotted strokes, scales dash and dot spacing with each generation.":"Cuando está disponible para trazos discontinuos o punteados, ajusta el espaciado de guiones y puntos a cada generación.",
      "Adjusts perceived colour strength without changing the underlying geometry.":"Ajusta la intensidad visual del color sin cambiar la geometría subyacente.",
      "04 · GENERATION & OBSERVER":"04 · GENERACIÓN Y OBSERVADOR",
      "creates a completed, non-animated generation.":"crea una generación completa sin animación.",
      "draws the generation progressively.":"dibuja la generación progresivamente.",
      "repeatedly generates the composition.":"genera la composición repetidamente.",
      "animates the generation in and out.":"anima la aparición y desaparición de la generación.",
      "controls the timing between generated figures in animated modes.":"controla el tiempo entre las figuras generadas en los modos animados.",
      "changes the view scale. On desktop, natural zoom is also available with the mouse wheel.":"cambia la escala de visualización. En escritorio también puedes utilizar el zoom natural con la rueda del ratón.",
      "travels through the generated universe.":"recorre el universo generado.",
      "enters WARP, where the Bridge controls are hidden so the visual universe can fill the screen. Press":"entra en WARP, donde los controles del Puente se ocultan para que el universo visual ocupe la pantalla. Pulsa",
      "to restore the controls.":"para recuperar los controles.",
      "WARP and accumulated layers:":"WARP y las capas acumuladas:",
      "entering WARP may clear the current superposition. GENESIS warns before proceeding. Export the configuration first if you want to preserve the current layered state.":"al entrar en WARP puede borrarse la superposición actual. GENESIS muestra un aviso antes de continuar. Exporta primero la configuración si quieres conservar las capas.",
      "05 · YOUR UNIVERSE":"05 · TU UNIVERSO",
      "the starfield background.":"el fondo de estrellas.",
      "choose a solid background colour.":"permite elegir un color de fondo uniforme.",
      "load an image from your device as the background.":"carga una imagen de tu dispositivo como fondo.",
      "use the bundled seasonal wallpaper, with a portrait image for mobile and a wide image for desktop.":"utiliza el fondo navideño incluido, con una imagen vertical para móviles y otra apaisada para escritorio.",
      "Backgrounds are visual presentation layers; they do not participate in the generated geometry.":"Los fondos son capas de presentación visual; no intervienen en la geometría generada.",
      "06 · SUPERPOSITION":"06 · SUPERPOSICIÓN",
      "Enable":"Activa",
      "to keep a new Static or Forward generation together with the existing composition. The layer counter shows the number of accumulated generations. Use":"para conservar una nueva generación Estática o de Avance junto con la composición existente. El contador indica el número de generaciones acumuladas. Utiliza",
      "to remove the most recent generation or":"para eliminar la generación más reciente o",
      "to clear the accumulated universe.":"para limpiar el universo acumulado.",
      "Accumulation is available for Static and Forward modes. Repeat and Breath run as continuous modes and do not accumulate generations.":"La acumulación está disponible en los modos Estático y Avance. Repetir y Respiración funcionan como modos continuos y no acumulan generaciones.",
      "07 · PERSISTENCE & EXPORT":"07 · PERSISTENCIA Y EXPORTACIÓN",
      "downloads the current configuration as JSON, including settings, Custom Primitive geometry and superposition layers.":"descarga la configuración actual en JSON, incluidos los ajustes, la geometría de la primitiva personalizada y las capas de superposición.",
      "restores a previously exported JSON configuration.":"restaura una configuración JSON exportada previamente.",
      "exports the current canvas as a PNG image.":"exporta el lienzo actual como imagen PNG.",
      "restores the built-in starting configuration and the standard Space background.":"restablece la configuración inicial integrada y el fondo espacial estándar.",
      "Custom Primitive geometry is also persisted locally by the browser after it is used. Local persistence is browser/device-specific; export a configuration when you need a portable backup.":"La geometría de las primitivas personalizadas también se guarda localmente en el navegador después de utilizarla. Este almacenamiento depende del navegador y del dispositivo; exporta una configuración si necesitas una copia de seguridad portátil.",
      "08 · PRIMITIVE EDITOR":"08 · EDITOR DE PRIMITIVAS",
      "places straight segments by clicking points.":"crea segmentos rectos al hacer clic para colocar puntos.",
      "uses three clicks:":"utiliza tres clics:",
      "begins an independent path in the same Primitive.":"inicia un trazado independiente dentro de la misma primitiva.",
      "closes the current path with a straight segment.":"cierra el trazado actual con un segmento recto.",
      "removes the selected path.":"elimina el trazado seleccionado.",
      "registers the geometry as the Custom shape.":"registra la geometría como forma personalizada.",
      "reverses the most recent edit. Delete/Backspace removes the selected path.":"deshace la edición más reciente. Supr/Retroceso elimina el trazado seleccionado.",
      "09 · SURPRISE ME":"09 · SORPRÉNDEME",
      "selects a controlled random combination of built-in shapes, palettes, strokes and generation parameters, then starts a new generation. It does not replace or modify the saved Custom Primitive.":"selecciona una combinación aleatoria controlada de formas integradas, paletas, trazos y parámetros de generación, y después inicia una nueva generación. No sustituye ni modifica la primitiva personalizada guardada.",
      "10 · MOBILE WORKSPACE":"10 · ESPACIO DE TRABAJO MÓVIL",
      "On mobile, the bottom navigation opens the Shape, Appearance and Generate controls.":"En móvil, la navegación inferior abre los controles de Forma, Aspecto y Generación.",
      "opens Universe, Superposition and Persistence. The controls appear in a compact sheet so the canvas remains visible. Tap the active navigation item or close control to dismiss the sheet.":"abre Universo, Superposición y Persistencia. Los controles aparecen en un panel compacto para mantener visible el lienzo. Pulsa el elemento de navegación activo o el botón de cierre para ocultarlo.",
      "11 · WELCOME EXPERIENCE":"11 · EXPERIENCIA DE BIENVENIDA",
      "The seasonal opening uses the bundled Christmas background and presents two generated layers: a native seven-point golden star, followed by the red GENESIS lettering built from Custom Primitive geometry. The composition is generated by the GENESIS engine; it is not a flattened logo image.":"La bienvenida de temporada utiliza el fondo navideño incluido y presenta dos capas generadas: una estrella dorada nativa de siete puntas, seguida del lettering rojo de GENESIS construido con geometría de una primitiva personalizada. La composición la genera el motor GENESIS; no es una imagen de logotipo aplanada.",
      "Select":"Selecciona",
      "to enter the workspace. The welcome composition is reframed for the editor without regenerating the artwork.":"para entrar en el espacio de trabajo. La composición de bienvenida se reencuadra para el editor sin volver a generar la obra.",
      "12 · HELP & KEYBOARD SHORTCUTS · GePaRaHe":"12 · AYUDA Y ATAJOS DE TECLADO · GePaRaHe",
      "Key":"Tecla",
      "Action":"Acción",
      "Generate using the current settings.":"Genera con los ajustes actuales.",
      "Show or hide the Bridge / mobile controls.":"Muestra u oculta los controles del Puente o del panel móvil.",
      "Run Surprise Me.":"Ejecuta Sorpréndeme.",
      "Open this manual.":"Abre este manual.",
      "Export the current configuration.":"Exporta la configuración actual.",
      "Undo the last generation, or the last Primitive Editor edit.":"Deshace la última generación o la última edición del Editor de primitivas.",
      "Generate · Panel · Randomize · Help.":"Generar · Panel · Aleatorizar · Ayuda.",
      "IDENTITY & CREDITS":"IDENTIDAD Y CRÉDITOS",
      "is an original generative engine created by":"es un motor generativo original creado por",
      "© 2026 MASTRO Inc. All rights reserved.":"© 2026 MASTRO Inc. Todos los derechos reservados.",
      "A GENERATIVE ENGINE":"UN MOTOR GENERATIVO",
      ", or use":", o utiliza",
      ". Paths can contain straight LINE segments and ARC segments.":". Los trazados pueden contener segmentos rectos LINE y segmentos ARC.",
      "Start / Middle / End":"Inicio / Medio / Final",
      "Initial Scale / Scale Factor":"Escala inicial / Factor de escala",
      "Line Width / Stroke":"Grosor de línea / Trazo",
      "Mode — Static:":"Modo — Estático:",
      "Mode — Forward:":"Modo — Avance:",
      "Mode — Repeat:":"Modo — Repetir:",
      "Mode — Breath:":"Modo — Respiración:",
      "Observer — NEAR / FAR":"Observador — CERCA / LEJOS",
      "Undo / Ctrl-Z":"Deshacer / Ctrl-Z",
      "— the starfield background.":"— el fondo de estrellas.",
      "— choose a solid background colour.":"— permite elegir un color de fondo uniforme.",
      "— load an image from your device as the background.":"— carga una imagen de tu dispositivo como fondo.",
      "— use the bundled seasonal wallpaper, with a portrait image for mobile and a wide image for desktop.":"— utiliza el fondo navideño incluido, con una imagen vertical para móviles y otra apaisada para escritorio.",
      "— Generate · Panel · Randomize · Help.":"— Generar · Panel · Aleatorizar · Ayuda.",
      "CENTER → START → END":"CENTRO → INICIO → FINAL",
      "GENESIS 1.0 — FROM GEOMETRY TO ART":"GENESIS 1.0 — DE LA GEOMETRÍA AL ARTE",
      "Triangle":"Triángulo",
      "Square":"Cuadrado",
      "Pentagon":"Pentágono",
      "Hexagon":"Hexágono",
      "Octagon":"Octágono",
      "Circle":"Círculo",
      "Line":"Línea",
      "X":"X",
      "Cross":"Cruz",
      "Parallel Vertical":"Paralelas verticales",
      "Parallel Horizontal":"Paralelas horizontales",
      "Arc":"Arco",
      "Angle":"Ángulo",
      "Star":"Estrella",
      "Radial":"Radial",
      "Trapezoid":"Trapecio",
      "Parallelogram":"Paralelogramo",
      "CLEAR CANVAS":"LIMPIAR LIENZO",
      "WARP may clear the current superposition. Your accumulated layers will not be recoverable from the current state.\n\nConsider EXPORT CONFIG before continuing.\n\nContinue?":"WARP puede borrar la superposición actual. Las capas acumuladas no se podrán recuperar desde el estado actual.\n\nConsidera EXPORTAR CONFIG. antes de continuar.\n\n¿Continuar?",
      "primitive.useError":"No se pudo utilizar la primitiva.\n\n{message}",
      "svg.success":"GENESIS ha interpretado {source}.\n\nSe han importado {count} {paths} como primitiva personalizada.{details}",
      "svg.path":"trazado",
      "svg.paths":"trazados",
      "svg.background":"Se han ignorado {count} subtrazados de fondo.",
      "svg.frames":"Se han eliminado {count} marcos de fondo.",
      "svg.degenerate":"Se han ignorado {count} subtrazados degenerados.",
      "svg.cleaned":"Se han corregido {count} puntos repetidos.",
      "svg.error":"No se pudo importar el SVG.\n\n{message}",
      "svg.readError":"No se pudo leer el SVG.",
      "image.exportError":"No se pudo exportar la imagen de GENESIS.",
      "config.loadError":"No se pudo cargar la configuración de GENESIS.\n\n{message}",
      "config.readError":"No se pudo leer la configuración de GENESIS.",
      "GENESIS 1.0 · USER MANUAL · MCO WITH ASTER · © 2026 MASTRO INC.":"GENESIS 1.0 · MANUAL DE USUARIO · MCO CON ASTER · © 2026 MASTRO INC.",
      "GENESIS CONTROLS":"CONTROLES DE GENESIS",
      "GENESIS 1.0 — MANUAL":"GENESIS 1.0 — MANUAL DE USUARIO",
    }
  };

  const page = location.pathname.endsWith('manual.html') ? 'manual' : 'app';
  const reverse = Object.fromEntries(Object.entries(dictionaries.es).map(([a,b]) => [b,a]));
  function translateTextNode(node) {
    const raw = node.nodeValue;
    const trimmed = raw.trim();
    if (!trimmed) return;

    /* Keep semantic option values stable when their visible labels are translated.
       Without an explicit value attribute, HTML derives option.value from its text.
       The welcome generator and SH registry rely on the canonical English keys. */
    const parent = node.parentElement;
    if (parent && parent.tagName === 'OPTION' && !parent.hasAttribute('value')) {
      parent.setAttribute('value', parent.value);
    }

    const source = reverse[trimmed] || trimmed;
    const translated = dictionaries.es[source];
    if (translated !== undefined) node.nodeValue = raw.replace(trimmed, translated);
  }
  function translateElement(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) translateTextNode(walker.currentNode);
    if (root.nodeType === 1) {
      [root, ...root.querySelectorAll('[title],[aria-label],[placeholder]')].forEach(el => {
        ['title','aria-label','placeholder'].forEach(attr => {
          const val = el.getAttribute && el.getAttribute(attr);
          if (val && dictionaries.es[val]) el.setAttribute(attr, dictionaries.es[val]);
        });
      });
    }
  }
  function addSelector() {
    const host = page === 'manual' ? document.querySelector('main') : document.querySelector('#brandActions');
    if (!host || document.getElementById('genesisLanguage')) return;
    const wrap = document.createElement('label');
    wrap.id = 'genesisLanguageWrap';
    wrap.setAttribute('aria-label', 'Language / Idioma');
    wrap.style.cssText = page === 'manual'
      ? 'display:flex;justify-content:flex-end;align-items:center;gap:7px;margin:0 0 12px;font-size:11px;opacity:.8'
      : 'display:flex;align-items:center;gap:4px;font-size:9px;opacity:.8;white-space:nowrap;margin:0;min-width:0';
    //wrap.innerHTML = '<span>LANG</span><select id="genesisLanguage" aria-label="Language"><option value="en">EN</option><option value="es">ES</option></select>';
    if (page === 'manual') {
      host.insertBefore(wrap, host.firstChild);
      wrap.querySelector('select').addEventListener('change', e => setLanguage(e.target.value));
    } else {
      host.appendChild(wrap);
      const desktop = document.createElement('div');
      desktop.id = 'genesisLanguageDesktop';
      desktop.setAttribute('role', 'group');
      desktop.setAttribute('aria-label', 'Language / Idioma');
      desktop.innerHTML = '<button type="button" data-lang="en" aria-pressed="true">EN</button><button type="button" data-lang="es" aria-pressed="false">ES</button>';
      const brand = document.querySelector('.brand');
      if (brand) brand.appendChild(desktop);
      desktop.querySelectorAll('button[data-lang]').forEach(button => {
        button.addEventListener('click', () => setLanguage(button.dataset.lang));
      });
    }
  }
  function setLanguage(language) {
    const lang = language === 'es' ? 'es' : 'en';
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
    const url = new URL(location.href);
    if (lang === 'en') url.searchParams.delete('lang'); else url.searchParams.set('lang', 'es');
    location.href = url.href;
  }
  function init() {
    addSelector();
    let lang = 'en';
    try { lang = localStorage.getItem(STORAGE_KEY) || 'en'; } catch (_) {}
    const requested = new URLSearchParams(location.search).get('lang');
    if (requested === 'en' || requested === 'es') lang = requested;
    document.documentElement.lang = lang;
    const select = document.getElementById('genesisLanguage');
    if (select) select.value = lang;
    document.querySelectorAll('#genesisLanguageDesktop button[data-lang]').forEach(button => {
      button.setAttribute('aria-pressed', button.dataset.lang === lang ? 'true' : 'false');
    });
    if (lang === 'es') {
      translateElement(document.body);
      if (page === 'manual') {
        const sub = document.querySelector('.sub');
        if (sub) sub.textContent = 'DE LA GEOMETRÍA AL ARTE · MANUAL DE USUARIO';
        document.title = 'GENESIS 1.0 — MANUAL DE USUARIO';
      } else document.title = 'GENESIS 1.0 — DE LA GEOMETRÍA AL ARTE';
      // Translate content inserted later by the editor, dialogs and status messages.
      const observer = new MutationObserver(records => records.forEach(record => {
        record.addedNodes.forEach(node => {
          if (node.nodeType === 3) translateTextNode(node);
          else if (node.nodeType === 1) translateElement(node);
        });
      }));
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }
  function t(key, params) {
    const lang = document.documentElement.lang || 'en';
    let value = dictionaries[lang] && dictionaries[lang][key] !== undefined ? dictionaries[lang][key] : key;
    if (params && typeof value === 'string') {
      Object.keys(params).forEach(name => { value = value.replaceAll('{' + name + '}', String(params[name])); });
    }
    return value;
  }
  window.GENESIS_I18N = Object.freeze({
    t,
    language: () => document.documentElement.lang || 'en',
    dictionaries
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
