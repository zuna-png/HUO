# HUO: auditoría del sitio actual y benchmarks

Fecha de consulta: 22 de diciembre de 2026. Método: lectura de HTML y texto con WebFetch y curl; sin formularios enviados, sin cuentas, sin mensajes. Los datos del sitio actual se marcan **"publicados en el sitio actual, por confirmar con el cliente"**.

Convenciones: "(solo búsqueda)" = dato que viene únicamente de un resultado de búsqueda, sin abrir la página. "No verificado" = no se pudo comprobar.

---

## Parte A. Auditoría de https://www.huosoluciones.com

### A.1 Hallazgo previo importante

El sitio actual se presenta como **"HUO Soluciones en Acabados"** (razón social en el aviso de privacidad: *HUO Soluciones en Acabados S. A. de C. V.*), un **distribuidor de materiales** para construcción, arquitectura de interiores, diseño industrial y mueblería. No dice "Huerta y Compañía", ni "showroom premium", ni "casi 100 años". Fuente: https://www.huosoluciones.com/quienes-somos y https://www.huosoluciones.com/politicas-de-privacidad. El posicionamiento premium es nuevo, no se hereda del sitio actual.

### A.2 Mapa de páginas (base para redirecciones 301)

`/sitemap.xml` y `/robots.txt` **no existen**: devuelven la plantilla HTML del sitio con código 200 (verificado con curl). Cualquier URL inexistente también devuelve 200 (soft 404). El mapa sale del menú.

| URL actual | Contenido | CTA | Estado |
|---|---|---|---|
| `/` | Home, lema "Soluciones creativas para cualquier espacio" | Ninguno explícito; solo el menú | Activa, sin meta description |
| `/quienes-somos` | Texto corporativo de distribuidor | Ninguno ("Conócenos" es etiqueta de menú) | Activa; sin año de fundación |
| `/pisos-de-madera` | Categoría de producto | No verificado | Activa; título "Pisos de Madera - Huo Soluciones" |
| `/laminados-decorativos` | 7 mosaicos de imagen sin pie, texto genérico | "Ver PDF" (laminados-decorativos.pdf) | Activa; marcas solo en nombres de archivo de imagen (inferencia) |
| `/superficies-solidas` | Categoría de producto | No verificado | Activa |
| `/glasliner` | Categoría de producto | No verificado | Activa (no leída a fondo) |
| `/adhesivos` | Categoría de producto | No verificado | Activa (no leída a fondo) |
| `/rehau/tableros/rauvisio`, `/fenix-ntm`, `/wave` | Líneas Rehau, tableros | No verificado | En menú; no leídas |
| `/rehau/cubrecantos-premium/cubrecanto-cristal`, `/cubrecanto-brilliant` | Cubrecantos | No verificado | En menú; no leídas |
| `/rehau/persianas/rauvolet-metallic-line`, `/sistemas-de-persianas-de-pvc`, `/rauvolet-vetro-line`, `/frame-4` | Persianas Rehau | No verificado | En menú; no leídas |
| `/rehau/zoclos` | Zoclos | No verificado | En menú; no leída |
| `/showroom` | Dirección, teléfono, correo, galería de fotos | Enlace `mailto:` | Activa; sin horario, sin mapa, sin "previa cita" |
| `/lynx-taller-de-servicios` | Taller de instalación, "subsidiaria" de HUO | "Conoce la página web de Lynx" (lynxsurfaces.com) | Activa; sin datos de contacto propios |
| `/nuestros-clientes` | Solo una imagen de logos (`/img/clientes/logos.png`) | Ninguno | Activa; sin nombres en texto, sin testimonios |
| `/contacto` | Formulario, mapa embebido, dirección, teléfono, correo | Envío del formulario | Activa |
| `/politicas-de-privacidad` | Aviso de privacidad | n/a | Activa; última actualización 13 feb 2013 |

Fuentes: https://www.huosoluciones.com/ (menú), cada URL de la tabla. Todas las filas con "No verificado" salen del menú y de las etiquetas `<title>`; no se leyeron los textos.

**Sugerencia 301** (a validar en diseño del sitio nuevo): `/quienes-somos` → página "Qué es HUO"; `/showroom` y `/contacto` → página del showroom con formulario de visita; `/politicas-de-privacidad` → nuevo aviso de privacidad; `/lynx-taller-de-servicios` → sección de taller propio; `/nuestros-clientes` → inicio o proyectos; productos y `/rehau/*` → una sola página de líneas (decisión pendiente, ver A.7).

### A.3 Datos publicados (publicados en el sitio actual, por confirmar con el cliente)

| Dato | Valor exacto | Fuente |
|---|---|---|
| Dirección (showroom) | "Av. Niños Héroes 1880 esq. Colonias, a dos cuadras de Chapultepec, Guadalajara, Jalisco" | /showroom, /contacto |
| Dirección (aviso de privacidad) | "Av. Niños Héroes 1880, Colonia Americana, C.P. 44160, Guadalajara, Jalisco" | /politicas-de-privacidad |
| Teléfono | (33) 38-12-24-44; en el aviso: 01 33 38 12 24 44 | /showroom, /contacto, aviso |
| Correo | contacto@huosoluciones.com | /showroom, /contacto |
| Correo ARCO | ghuerta@huosolucuones.com (dominio con error de dedo: "huosolucuones") | aviso de privacidad |
| Horario del showroom | **No publicado**. El aviso da lun-vie 9:00-14:30 y 15:30-18:00, sáb 9:00-14:00, pero es para solicitudes ARCO | aviso de privacidad |
| Mapa | Enlace http://goo.gl/maps/rc8aW y un iframe de Google Maps con coordenadas aprox. 20.667, -103.366 | /contacto (HTML) |
| Redes sociales | No se encontraron enlaces | /contacto, /showroom |
| WhatsApp | No se encontró | todo el sitio revisado |
| Año de fundación | No publicado | /quienes-somos |
| Marcas con nombre | Rehau (tableros Rauvisio, Fénix NTM, Wave; cubrecantos Cristal y Brilliant; persianas; zoclos); Lynx (taller). En laminados, los nombres de archivo sugieren Formica, Lamitech y Wilsonart (inferencia, no confirmado en texto) | menú, /laminados-decorativos |
| Líneas | Pisos de madera, laminados decorativos, superficies sólidas, Glasliner, adhesivos, Rehau | menú |

**Contradicciones y alertas**
- "Av. Niños Héroes 1880": colonia indicada como "esq. Colonias" en el sitio y "Colonia Americana" en el aviso. Confirma que la colonia Americana ya aparece publicada, aunque el cliente debe validarla.
- El nombre comercial publicado es "HUO Soluciones en Acabados", no "Huerta y Compañía". Falta definir qué razón social usar en el aviso nuevo.
- El sitio presenta a Lynx como "subsidiaria" de HUO y enlaza a lynxsurfaces.com. Esto choca con el requisito de que HUO no se parezca a LYNX; decidir si el taller propio conserva el nombre.
- El aviso es de 2013, no menciona cookies ni analítica, y el correo ARCO tiene el dominio mal escrito. No sirve tal cual.
- Los datos de líneas vigentes (Rehau, adhesivos, Glasliner) no coinciden con la lista de la estrategia (herrajes, iluminación LED, carpintería fina). Líneas por confirmar.

### A.4 Contacto y conversión

- Un formulario en `/contacto` (`action='/includes/mailer.php'`, método POST) con tres campos obligatorios: Nombre, Email, Teléfono. Sin campo de mensaje en el HTML leído, sin casilla de consentimiento (No verificado si hay textarea; el HTML extraído no la muestra). Fuente: HTML de https://www.huosoluciones.com/contacto.
- Enlace `mailto:` y teléfono. Sin WhatsApp, sin reserva en calendario, sin "agende una visita".
- Descarga: un PDF de laminados.
- Analítica: Google Analytics Universal (UA-180406743-1) y `analytics.js`. Universal Analytics dejó de procesar datos en julio de 2023; la medición actual probablemente no funciona. Fuente: HTML de la home.

### A.5 SEO básico visible

- Títulos con patrón "Sección - Huo Soluciones" (ej. "Home - Huo Soluciones", "Contacto - Huo Soluciones"). La home se titula "Home".
- **Meta description vacía en todas las páginas revisadas** (`<meta name='description' content=''>`): home, contacto, showroom, quiénes somos, superficies, clientes, pisos.
- Un `<h1>` por página en las internas (ej. "Showroom", "Contacto"); en la home no se detectó h1 (No verificado).
- Sin datos estructurados (no se encontró JSON-LD) ni LocalBusiness.
- Sin sitemap.xml ni robots.txt; soft 404 (URL inexistente responde 200 con la plantilla).
- Imágenes de logos de clientes como un único PNG; fotos sin pies descriptivos (No verificado el `alt`).
- Enlaces rotos: no se rastreó el sitio completo. El mapa de Google en iframe usa `http://` y parámetros antiguos (`maps.google.com.mx/...output=embed`).
- Fuentes: Google Fonts "PT Sans Narrow" y "Scada"; CSS con versión de 2019 (`style.css?1558482977`), favicon de 2017. Es un sitio sin mantenimiento visible.

### A.6 Veredicto

**Rescatar**
- Dirección y teléfono, tras confirmarlos: son datos de negocio reales.
- La estructura corta de menú (Quiénes somos, Showroom, Contacto) y la idea de "taller propio con garantía de producto e instalación": coincide con la promesa de respaldo.
- La galería del showroom: fotos reales (verificar derechos y calidad).
- Las URLs `/showroom`, `/contacto`, `/quienes-somos` como destinos de 301.
- El listado de marcas y líneas como punto de partida, sujeto a confirmación.

**Reescribir**
- Texto de "Quiénes somos": habla de "ventajas técnicas" y de ser "líder" en distribución en un tono de distribuidor, no de showroom premium. Falta año, historia y taller.
- Páginas de producto: mosaicos sin pie ni especificaciones.
- Formulario: añadir campos de proyecto, tipo de visita y consentimiento; sustituir `mailer.php`.
- Aviso de privacidad: actualizar razón social, finalidades, cookies, derechos ARCO y correo correcto.
- Títulos y meta descriptions de cada página.
- Página "Nuestros clientes": reemplazar la imagen por proyectos o logos con nombre y permiso.

**Descartar**
- Menú de Rehau con 12 subpáginas: catálogo que el sitio nuevo no pretende ser.
- Etiquetas de menú "Conócenos / Visítanos / Te escuchamos": genéricas y sin acción.
- Analítica Universal (UA) y scripts de 2017-2019.
- Paleta/fuentes del sitio actual (PT Sans Narrow, Scada): sin valor de marca verificable.
- Presentar Lynx como subsidiaria con enlace externo.

### A.7 Preguntas para el cliente

1. Nombre comercial definitivo: ¿"HUO", "Huerta y Compañía" o "HUO Soluciones en Acabados"?
2. Año de fundación y fundamento del "casi 100 años".
3. Horario del showroom y política de cita.
4. WhatsApp oficial, redes y correo.
5. Líneas vigentes (¿Rehau, Glasliner, adhesivos siguen?) y si el taller conserva el nombre Lynx.

---

## Parte B. Comparables

Cuatro sitios se leyeron directamente (Altura Interior, Terza, Cesantoni, Artistic Tile). Grupo Arca, Cosentino y Porcelanosa bloquean o no entregan texto a herramientas automáticas; sus fichas dependen de resultados de búsqueda y quedan marcadas.

### B.1 Grupo Arca (Guadalajara)

- **URL:** https://www.gpoarca.com redirige 301 a https://arcaww.com/mx. México. Comparable: showroom de materiales en Guadalajara para arquitectos y diseñadores.
- **Verificación:** el sitio solo devuelve "ARCA World Wide / Loading..." (se renderiza con JavaScript); **no se pudo leer navegación, catálogo ni formularios**.
- **Propuesta de valor (solo búsqueda):** Design Center de Grupo Arca en Guadalajara, diseñado por Esrawe Studio (2019), con biblioteca de materiales, biblioteca de consulta para arquitectos y diseñadores, cafetería y un espacio de conferencias. Fuentes: https://www.dezeen.com/2019/10/18/grupo-arca-showroom-stone-guadalajara-mexico/ , https://www.archdaily.com/es/923736/grupo-arca-esrawe-studio , https://interiordesign.net/projects/esrawe-studio-designs-experiential-showroom-and-exhibition-space-for-grupo-arca-in-guadalajara/
- **Catálogo, conversión, horario, cita, prueba social, tono:** No verificado (sin acceso al sitio actual). Las fuentes son de 2019-2020.
- **Copiar / no copiar:** copiar la idea de showroom como "centro de diseño" para profesionales (después, si aplica). No copiar el modelo de eventos y biblioteca; no cabe en el 5 de enero. Evaluar con el cliente antes de prometer algo así.

### B.2 Cosentino City México (Cosentino)

- **URL:** https://www.cosentino.com (páginas City, ej. https://www.cosentino.com/usa/professional/cosentino-city/mexico/). México y red mundial. Comparable: showroom premium de superficies (Silestone, Dekton) para profesionales. Es fabricante, no distribuidor.
- **Verificación:** el sitio devolvió redirecciones 307 y página de espera; **no se leyó directamente**. Todo lo siguiente es (solo búsqueda).
- **Propuesta:** City en Polanco, Ciudad de México (Goldsmith 53), y City en Monterrey (Calzada San Pedro 208); también Los Cabos. No se encontró City en Guadalajara (No verificado). Muestra Silestone, Dekton y Sensa, "Atelier", pantallas digitales, cocina semiexterior; se pueden comprar materiales y conectar con fabricantes e instaladores.
- **Navegación, catálogo y precios:** No verificado.
- **Conversión:** opción "Book your appointment" (reserva o solicitud: No verificado), teléfono y correo del City (citycdmx@cosentino.com, citymonterrey@cosentino.com). El sitio recomienda reservar con anticipación para atención dedicada. Campos del formulario: No verificado.
- **Showroom:** lun-vie 9-18 h; sábado "solo con cita" según una fuente y 10-14 h según otra (conflicto). Superficie de más de 250 m2 o 278 m2 según la fuente. Fuente: https://www.cosentino.com/news/cosentino-opens-new-showroom-in-mexico-city/
- **Prueba social:** "33.º City" de la red (solo búsqueda).
- **Tono:** No verificado (no hay cita legible).
- **Copiar / no copiar:** copiar "Book your appointment" como acción principal con teléfono y correo del showroom, y la recomendación de reservar. 5 de enero. No copiar el discurso de fabricante global.

### B.3 Porcelanosa (México)

- **URL:** https://www.porcelanosa.com (devuelve "Access Denied" 403 a lectura automática). España/México. Comparable: showroom premium de acabados con programa para arquitectos.
- **Verificación:** no se pudo leer; datos (solo búsqueda).
- **Propuesta:** showroom principal en Valle Dorado, Ciudad de México (1,200 m2) con "New Products Showcase" de más de 1,500 asistentes; presencia en Cancún; "Proyecto 10 de 10" para arquitectos; no se halló showroom en Guadalajara. Fuentes: https://store.porcelanosa.com/us/news/v-sample-news-mexico , https://forbes.com.mx/?p=1403194
- **Navegación, catálogo, precios, conversión, tono:** No verificado.
- **Copiar / no copiar:** copiar la lógica de programa para arquitectos (después). No copiar el formato de eventos masivos.

### B.4 Altura Interior (Zapopan) — empresa confirmada

- **URL:** https://www.alturainterior.com (consultada 22-dic-2026). México (Zapopan). Es la empresa correcta: dirección Av. Adolfo López Mateos Sur 5769, Col. Pinar de la Calma, 45080 Zapopan. Es un negocio de cortinas, persianas, papel tapiz, pisos, alfombras y toldos con showroom; más comercial y menos premium que HUO. Fuente: https://www.alturainterior.com/contacto
- **Propuesta:** "cortinas perfectas para espacios perfectos", venta e instalación a medida para hogar y negocio; línea "contract" para hospitalidad y oficinas.
- **Navegación (menú):** productos (cortinas, persianas, papel tapiz, pisos, alfombras, pérgolas, toldos, tapetes), contacto, proyectos, hospitality, blog. Fuente: https://www.alturainterior.com/
- **Catálogo:** por material y tipo; subpáginas por modelo. Tienda en línea con "cientos de modelos" para papel tapiz. Pisos: laminado, SPC, LVT, madera de ingeniería con "cotizar pisos". Precios en el sitio: no visibles en lo leído (No verificado en tienda).
- **Conversión:** "Solicita una cotización", "Llamar a un asesor" (tel:+523338558145) y "Escríbenos a WhatsApp" (wa.me/3331838305). Explica "¿Cómo cotizar?" en tres pasos: cotizar, confirmar propuesta, instalación. Opciones: showroom, cita a domicilio o contacto. Campos del formulario: No verificado. La cita es solicitud, no calendario.
- **Showroom:** "Acude a nuestras instalaciones y recibe asesoría gratuita... muestras físicas y cotiza en ese momento." Horario: lun-vie 11:00-19:00, sáb 10:00-14:00 en la página de contacto; el pie dice sáb 11:00-14:00 (contradicción interna). Sin "previa cita".
- **Prueba social:** sección de proyectos; garantías y certificaciones sin detalle.
- **Tono:** tuteo, comercial. "Transforma tu espacio, así de fácil." (cita de 5 palabras).
- **Copiar / no copiar:** copiar el proceso en 3 pasos y el doble canal teléfono + WhatsApp (5 de enero). No copiar el "cotizar hoy mismo", el tuteo ni la venta masiva.

### B.5 Terza (Nuevo León) — empresa confirmada, pero es fabricante

- **URL:** https://www.terza.com (consultada 22-dic-2026). México y Latinoamérica. La empresa existe y es un fabricante de pasto sintético, alfombras, pisos y persianas, con red de distribuidores. Su showroom publicado está en San Pedro Garza García, NL (no en Guadalajara). No se halló showroom en Zapopan (No verificado). Comparable limitado: sirve para ver cómo un fabricante enruta a distribuidores.
- **Propuesta:** "Fabricante líder en pasto sintético y alfombras en México y Latinoamérica"; "+45 años". Distribuidor exclusivo de ShawContract en México.
- **Navegación:** Alfombras, Deck, Lambrín y Paneles, Green Walls, Pasto Sintético, Persianas, Pisos Híbridos, Pisos Laminados, Pisos de Madera, Vinílicos, Quiero ser distribuidor, Blog, Catálogos digitales, Contacto, Quiénes somos.
- **Catálogo:** por material y producto, con ficha por código (ej. Flexiroc). Sin precios visibles en lo leído. "Decorador virtual" (Roomvo) para ver pisos en el espacio.
- **Conversión:** contacto con 800 228 3792; formulario con campos nombre, apellido, correo, teléfono, estado, municipio, producto, proyecto y aviso de privacidad (nombres de campo del HTML). "Quiero ser distribuidor". WhatsApp: No encontrado. Venta indirecta vía distribuidores. Fuente: https://www.terza.com/contacto
- **Showroom:** "Visítanos y vive el diseño de cerca"; Av. Manuel Gómez Morín 1105, San Pedro Garza García; lun-vie 9-18 h, sáb 10-13 h; sin "previa cita".
- **Prueba social:** "+45 años" y red de distribuidores.
- **Tono:** "Visítanos y vive el diseño de cerca." (6 palabras). Tuteo.
- **Copiar / no copiar:** copiar el campo "proyecto" en el formulario y el enlace al contacto con tipo de producto (5 de enero). El decorador virtual es para después o nunca. No copiar el modelo de mayoreo.

### B.6 Cesantoni (México, porcelanato)

- **URL:** https://www.cesantoni.com.mx (consultada 22-dic-2026). México. Comparable: marca premium mexicana de recubrimientos con programa para arquitectos e interioristas.
- **Propuesta:** pisos y recubrimientos de porcelanato "Hecho en México". Para profesionales y consumidor.
- **Navegación:** Productos (Pisos, Muros, Gran formato, Muebles de baño, Sanitarios), Inspiración (Estancias, Proyectos, Blog, Moodboards), Profesionales (Partnership, Soluciones técnicas, Descargas / Librerías), Cesantoni, Localiza tu tienda, Contacto.
- **Catálogo:** por tipo (cemento, madera, mármol, piedra, terrazo) y por color, con buscador; por estancia y por tipo de proyecto. Sin precios (sin precios visibles en lo leído). Moodboards y librerías para profesionales.
- **Conversión:** localizador de tiendas con formulario "Solicita una cotización" (Nombre, Email, Ciudad) y "Schedule an appointment" (en la página de Guadalajara; cuerpo del formulario: No verificado). Contacto: 478 985 4200, lun-sáb 9-21 h; formulario con Nombre, Apellidos, Email, Teléfono, País. Sin WhatsApp visible. Ventas vía distribuidores. Fuente: https://www.cesantoni.com.mx/es/contacto y https://www.cesantoni.com.mx/en/locate-your-store/guadalajara
- **Showroom:** a través de tiendas de distribuidores; el localizador lista puntos de venta, incluida Guadalajara.
- **Prueba social:** sección de Proyectos (residencial, hospitality, restaurantes, exposiciones). Premios: No verificado.
- **Tono:** No hay cita corta verificada; el menú usa tuteo ("Visualízalo en tu espacio").
- **Copiar / no copiar:** copiar la sección "Profesionales" separada del catálogo (después) y la navegación por estancia. Contemplar un moodboard/descarga de muestras después. No copiar el volumen de catálogo.

### B.7 Artistic Tile (EE. UU.) — referencia internacional

- **URL:** https://www.artistictile.com (consultada 22-dic-2026). EE. UU. Comparable: "luxury tile & stone" con showrooms propios, programa Trade y diseñadores en sala.
- **Propuesta:** "Award-Winning Luxury Tile & Stone Company"; para el consumidor y para profesionales ("Trade").
- **Navegación:** Material (Stone, Glass, Porcelain, Terrazzo, etc.), Application (By Space), Slab Gallery, Clearance, About Us, Trade, Sign In, Cart. Fuente: https://www.artistictile.com/
- **Catálogo:** por material, aplicación y espacio; hay carrito y pedido de muestras en línea. "Price Book" en el centro de ayuda (No verificado si es público).
- **Conversión:** "Schedule an Appointment" con teléfono por showroom (Chicago, Dallas, Nueva York, Paramus, etc.); pedido de muestras en línea; programa Trade con solicitud ("Trade Application"). Cita por teléfono o solicitud; reserva en calendario: No verificado. Fuente: https://www.artistictile.com/pages/showroom-associates
- **Showroom:** página de "Showroom Design Experts" con perfiles de asesores por sala y teléfono directo; "Find a Showroom". Horario y mapa por sala: No verificado.
- **Prueba social:** "Award-Winning"; asesores con años de experiencia en lujo.
- **Tono:** formal, en inglés; cita: "Find the nearest tile showroom for design assistance." (9 palabras).
- **Copiar / no copiar:** copiar los perfiles de asesores con teléfono directo y el pedido de muestras (después). No copiar carrito ni venta en línea.

---

## Cierre

### Tabla comparativa

| Sitio | Tipo de conversión | Catálogo | Precios | Showroom | WhatsApp | Prueba social |
|---|---|---|---|---|---|---|
| Grupo Arca | No verificado | No verificado | No verificado | Design Center, 2019 (solo búsqueda) | No verificado | Prensa de diseño (solo búsqueda) |
| Cosentino City | "Book your appointment" (solo búsqueda) | No verificado | No verificado | Sí; sábado con cita (conflicto) | No verificado | "33.º City" (solo búsqueda) |
| Porcelanosa | No verificado | No verificado | No verificado | CDMX 1,200 m2 (solo búsqueda) | No verificado | Eventos y "Proyecto 10 de 10" (solo búsqueda) |
| Altura Interior | Cotización + teléfono + WhatsApp | Por material | No visibles | Sí, con horario, sin cita | Sí | Proyectos |
| Terza | Formulario con producto y proyecto; distribuidores | Por material y ficha | No visibles | Solo en Nuevo León | No encontrado | "+45 años" |
| Cesantoni | Cotización y cita por tienda | Por tipo, color y estancia | No visibles | A través de tiendas | No encontrado | Proyectos |
| Artistic Tile | Cita por showroom, muestras, Trade | Por material y espacio | No verificado | Sí, con asesores | No encontrado | Premios, asesores |

### Patrones que se repiten

- La acción principal es una **solicitud** (cotización o cita por formulario o teléfono), no un calendario de reserva. Reserva directa: no se encontró en ningún sitio leído.
- **Sin precios** en ninguno de los sitios leídos; el precio se entrega en la cotización.
- El showroom aparece como destino con dirección, horario y teléfono, rara vez con "previa cita" explícito (Cosentino sí lo recomienda, solo búsqueda).
- Los fabricantes (Terza, Cesantoni) **enrutan a distribuidores** y localizadores; el trato directo ocurre en el showroom.
- Los programas para profesionales (Trade, Partnership, 10 de 10) están separados del catálogo.
- El teléfono sigue siendo el canal clave; WhatsApp solo en el comercial más cercano (Altura Interior).
- Formularios cortos de 4 a 9 campos; los mejores piden producto y proyecto.

### Recomendaciones para HUO

**5 de enero (ordenadas por impacto)**
1. CTA único "Agende una visita de diseño previa cita" en todas las páginas, con formulario como **solicitud** (HUO confirma por teléfono o WhatsApp). Los comparables usan solicitud, no calendario.
2. Formulario corto: nombre, correo, teléfono, tipo de profesional, tipo de proyecto, línea de interés, fecha preferida y consentimiento del aviso de privacidad. Terza pide producto y proyecto, y Cesantoni, ciudad.
3. Página del showroom con dirección, horario, mapa, "previa cita" y fotos reales. El sitio actual no publica horario ni "previa cita".
4. WhatsApp y teléfono visibles (como Altura Interior) con la misma línea del formulario. Falta confirmar número.
5. Aviso de privacidad nuevo y correcto, con razón social confirmada.
6. SEO base: título y descripción únicos, h1, LocalBusiness en JSON-LD, sitemap.xml, robots.txt, 404 real y 301 de A.2.
7. "Qué es HUO": taller propio, años y respaldo, solo con datos confirmados.
8. Sin precios y sin carrito: cotización por proyecto, como todos los comparables.

**Después**
9. Sección para profesionales con programa de muestras y descargas (Cesantoni, Artistic Tile) y perfiles de asesores.
10. Proyectos con permiso, y calendario de reserva solo si el cliente lo pide; ningún comparable lo usa.

**Los tres puntos solicitados**
- **Reserva directa o formulario:** los comparables leídos usan formulario o teléfono. Reserva en calendario no se encontró. Recomendación: formulario.
- **Venta directa o distribuidores:** Terza y Cesantoni venden vía distribuidores; Altura Interior y Artistic Tile venden directo. HUO, con taller propio, está en el segundo grupo: instala y vende. La cotización se da en visita.
- **Precios o cotizador:** ningún sitio leído publica precios; Altura Interior ofrece "cotizar" por producto, sin cotizador automático verificado. Recomendación: sin precios y sin cotizador.

### Huecos

- Grupo Arca: el sitio actual no carga sin JavaScript; no se leyó menú, catálogo ni formulario.
- Cosentino: bloqueo por redirección 307; solo resultados de búsqueda. No se verificó Guadalajara.
- Porcelanosa: "Access Denied"; solo búsqueda. No se confirmó showroom en Guadalajara.
- Terza: no se halló showroom en Zapopan; la empresa es fabricante. Cesantoni: formulario de cita no leído.
- HUO: páginas de producto y Rehau solo por menú y título; sin rastreo completo de enlaces rotos; sin comprobar `alt`, ni si existe textarea en el formulario.
- Se revisaron 7 sitios, pero solo 4 con lectura directa. Faltó un comparable internacional con reserva en calendario y un showroom premium de Jalisco con datos verificados.
- No se ha confirmado ninguna cita textual de Cosentino, Porcelanosa ni Arca.
