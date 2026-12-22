# HUO: plan del sitio web (MVP al 5 de enero de 2027)

Última actualización: 2026-12-22. Estado: **aprobado** por el usuario (2026-12-22); Fase 0 en revisión.

> **HUO inspira.** LADE abastece y LYNX innova. Si un texto podría ser de otra marca, está mal escrito.
> Promesa: *Inspirar tus espacios, respaldar tu prestigio.* CTA: **Agende una visita de diseño previa cita**.

Fuentes: *Estrategias de marca, versión final* (secciones 1, 4.2.1 y 6.2), `../files/contexto-HUO.md`, `investigacion/benchmarks.md`, minuta y sugerencias del 17-dic (`../17_dic_2026/`), `../17_dic_2026/pendientes-cliente/HUO-pendientes.txt`, sitemap de la cotización y el sitio actual.

---

## 1. Diagnóstico

### 1.1 Sitio actual (huosoluciones.com)

| Hallazgo | Consecuencia para el sitio nuevo |
|---|---|
| Se presenta como "HUO Soluciones en Acabados S.A. de C.V.", distribuidor de materiales. No dice "Huerta y Compañía", ni "casi 100 años", ni nada premium | El posicionamiento de showroom es nuevo. El nombre está por decidir |
| Logotipo rojo y negro (`/img/logo.png`, 181 x 128) | Se conserva: el sitio nuevo usa negro, blanco y rojo, y el logo a color (decisión del usuario, 22-dic). Ver 4.1 |
| Sin robots.txt ni sitemap; las URL inexistentes responden 200; descripciones vacías; sin JSON-LD | Todo el SEO base se hace desde cero |
| Universal Analytics (ya no procesa datos) | No se migra |
| Formulario de tres campos sin consentimiento; sin WhatsApp, horario ni "previa cita" | Conversión nueva |
| Aviso de privacidad de 2013, con error en el correo ARCO | Se redacta de nuevo |
| Presenta a Lynx como empresa filial: es quien instala | El "taller propio" es, según el sitio, Lynx. Decisión pendiente |
| La raíz sin www redirige a `https://www.huosoluciones.com/` | Ese es el dominio canónico |

Publicado en el sitio actual, por confirmar: Av. Niños Héroes 1880, Col. Americana, 44160 Guadalajara; tel. (33) 3812 2444; contacto@huosoluciones.com.

**Rescatar:** dirección y teléfono, fotos del showroom (con permiso), la idea de garantía de producto e instalación. **Rescatar también:** los colores (negro, blanco y rojo) y el logotipo. **Descartar:** catálogo por subpáginas de Rehau, tipografías y analítica actuales.

### 1.2 Estrategia de marca
- Prestigio clásico, solidez técnica y calidez humana. El showroom es el ancla y el taller propio, la ventaja.
- Audiencia: arquitectos e interioristas, carpinteros premium, constructoras residenciales VIP y dueños de residencias de nivel alto.
- Problema de campo: se ve a HUO como distribuidor de laminados; se desconocen herrajes, herrajes ocultos, LED integrado y carpintería fina. El sitio debe mostrar la gama completa.

### 1.3 Benchmarks

Solo cuatro comparables se leyeron de forma directa (Altura Interior, Terza, Cesantoni, Artistic Tile). **Grupo Arca, Cosentino y Porcelanosa salieron solo de resultados de búsqueda**: este plan no apoya ninguna decisión de interfaz en ellos; de la estrategia toma la intención (editorial, imagen antes que especificación, cita como conversión).

- En lo leído no hay precios publicados ni reserva en calendario. Los formularios son solicitudes.
- En la muestra hay venta directa y venta por distribuidor; no define el modelo de HUO.
- Se toma: proceso de visita en tres pasos (Altura Interior), pedir producto y proyecto (Terza), navegación por espacio (Cesantoni).

---

## 2. Alcance

### Al 5 de enero
Inicio con secciones (showroom, líneas, taller, quiénes son, preguntas, formulario de visita), aviso de privacidad, formulario a Bitrix24, WhatsApp, SEO/GEO base y redirecciones 301.

### Después (enero en adelante)
Portafolio de 5 a 30 referencias por línea con filtro por espacio; proyectos; reseñas de Google; recorrido 360; Trendbook; eventos; buscador; capacitaciones y videos; programa para despachos y asesoría por videollamada; reserva en calendario si el cliente la pide; analítica con consentimiento; página propia `/showroom` cuando haya horario, fotos y 360.

### No se hace
Precios, carrito, cotizador, muestras físicas desde el sitio (minuta), bot de HUO.

**Cambios frente a documentos previos:** el sitemap de la cotización pedía Catálogo (filtra por color), Cotiza, Showroom y FAQ. Aquí Catálogo se reduce a la sección Líneas, sin filtro, y Cotiza se absorbe en la visita. El análisis del 17-dic ponía el portafolio filtrable en Fase 1; se mueve a enero porque no está en el alcance de H03.

---

## 3. Arquitectura

**Una página principal con anclas, más `/aviso-de-privacidad` y 404.** No se crea `/showroom` todavía: sin horario, fotos ni 360 sería una página delgada que competiría con el inicio por la misma búsqueda ("showroom de acabados en Guadalajara"). Tampoco `/agendar`: no tiene demanda de búsqueda propia.

### 3.1 Mapa de secciones

| Orden | Ancla | Contenido | CTA |
|---|---|---|---|
| 1 | `#inicio` | Titular, promesa, tablas de gran formato | Agende una visita de diseño previa cita · Conozca el showroom |
| 2 | `#showroom` | Qué encontrará, cómo es la visita, dirección y horario | Agende una visita de diseño previa cita · Cómo llegar |
| 3 | `#lineas` | Gama completa | Ver esta línea en el showroom (prellena el campo) |
| 4 | `#taller` | Taller propio | Agende una visita de diseño previa cita |
| 5 | `#nosotros` | Trayectoria | Ninguno (lectura) |
| 6 | `#preguntas` | Preguntas frecuentes | Escríbanos por WhatsApp |
| 7 | `#visita` | Formulario | Solicitar visita |

Menú: Showroom · Líneas · Taller · HUO · **Agende una visita** (en móvil, botón siempre visible). Pie: dirección, contacto, aviso de privacidad y promesa.

### 3.2 Formulario de visita (todos obligatorios, decisión del 21-dic)

| Campo | Tipo y opciones |
|---|---|
| Nombre completo | texto |
| Empresa u organización | texto; ayuda: "Si el proyecto es personal, escriba Particular." |
| Teléfono o WhatsApp | 10 dígitos o más |
| Correo | correo |
| Ciudad | texto |
| Su perfil | Arquitecto(a) · Interiorista · Carpintero · Constructora · Proyecto residencial propio · Otro |
| Tipo de espacio | Residencial · Oficinas · Hotel · Restaurante · Salud · Comercio · Otro |
| Línea de interés | las seis líneas · Aún no lo sé. En producción, solo las confirmadas; si no hay ninguna, el campo no se muestra y se envía "Aún no lo sé" |
| Fecha preferida | fecha, a partir de mañana |
| Horario preferido | Por la mañana · Por la tarde |
| Consentimiento | casilla con enlace al aviso |

Son más campos que en los comparables; se justifican porque el PDF pide perfil, ciudad y proyecto para asignar el lead. Ocultos: `web` (trampa para bots), UTM, página y referente.

Éxito: "Recibimos su solicitud. Un asesor le confirmará la fecha y el horario." y botón opcional "Continuar por WhatsApp". La visita **no** queda reservada hasta que HUO la confirme. Texto junto al botón: "Esta solicitud todavía no reserva la fecha: un asesor de HUO se la confirmará." Sin prometer tiempos de respuesta hasta que el cliente los confirme.

### 3.3 WhatsApp
- General: `Hola, me gustaría agendar una visita de diseño en el showroom de HUO.`
- Desde una línea: `Hola, me gustaría ver {línea} en el showroom de HUO.`
- Tras el formulario: `Hola, soy {nombre}. Acabo de solicitar una visita al showroom de HUO para el {fecha}, {horario}.`

Sin número propio confirmado, los botones de WhatsApp no se muestran en producción. Nunca se usa el de LADE ni el de LYNX.

### 3.4 Redirecciones 301 (`next.config.mjs`, `statusCode: 301`)

| URL actual | Destino |
|---|---|
| `/quienes-somos` | `/#nosotros` |
| `/showroom` | `/#showroom` |
| `/contacto` | `/#visita` |
| `/pisos-de-madera` | `/#lineas` |
| `/laminados-decorativos` | `/#lineas` |
| `/superficies-solidas` | `/#lineas` |
| `/glasliner` | `/#lineas` |
| `/adhesivos` | `/#lineas` |
| `/rehau/:path*` | `/#lineas` |
| `/pdf/laminados-decorativos.pdf` | `/#lineas` |
| `/lynx-taller-de-servicios` | `/#taller` |
| `/nuestros-clientes` | `/` |
| `/politicas-de-privacidad` | `/aviso-de-privacidad` |

Las URL inexistentes deben responder 404 real.

---

## 4. Dirección visual: negro, blanco y rojo

Sale de lo que HUO tiene y las otras marcas no: vetas reales en tablas de gran formato, herrajes y luz integrada en el mueble. Referencia de método: skill `frontend-design`.

### 4.1 Paleta (decidida por el usuario el 22-dic; reemplaza la paleta café)

| Token | Hex | Uso |
|---|---|---|
| `negro` | `#231F20` | hero, líneas y pie; texto sobre claro |
| `blanco` | `#FFFFFF` | fondo principal y barra superior; texto sobre negro |
| `humo` | `#F2F2F2` | bandas alternas |
| `grafito` | `#5A5C5F` | texto secundario sobre claro; bordes de campos |
| `gris` | `#8F9194` | solo líneas, bordes y detalles decorativos; nunca texto |
| `rojo` | `#FF0000` | logo, línea firma, números grandes y detalles; texto solo desde 32 px |
| `rojo-accion` | `#DF0000` | botones, enlaces sobre claro, errores y foco sobre claro |

Sobre negro, los enlaces son blancos con subrayado rojo y el foco es blanco.

Contraste calculado: negro/blanco 16.3; negro/humo 14.6; grafito/blanco 6.7; grafito/humo 6.0; rojo-accion/blanco 5.1; rojo-accion/humo 4.5 (4.53); blanco/rojo-accion 5.1; rojo/negro 4.1 y rojo/blanco 4.0 (solo texto grande o elementos gráficos).

**Diferenciación:** el rojo de HUO queda muy cerca del de LADE (`#FF1D2A`). La separación descansa ahora en el negro como fondo dominante (LADE usa hueso), la tipografía Caslon, el logotipo y la composición. LYNX (blancos minerales, grises fríos, verde quirófano) sigue distinta.

**Logotipo:** se usa a color, tal como es hoy (`public/img/huo-logo.png`), sobre la barra blanca, a 56 px de alto. No se redibuja, recolorea ni recorta, y no va sobre negro porque su texto es negro: en el pie y la imagen OG se usa la palabra "HUO" hasta tener la versión en blanco. Pedir al cliente el vector, de preferencia con una versión horizontal: en la barra, "en acabados" apenas se lee. El logotipo dice "Soluciones en Acabados" y no "HUO" (ver D5).

### 4.2 Tipografía (Google Fonts, licencia OFL)
- Títulos: **Libre Caslon Display** (400). Carácter clásico de imprenta, acorde con el legado.
- Texto e interfaz: **Albert Sans** (400, 500, 600).
- Escala: 17/18 px de cuerpo, interlineado 1.6, medida máxima de 68 caracteres. Sin versalitas espaciadas sobre los títulos, sin palabra resaltada en otro color, sin numeraciones decorativas.

Ninguna repite las de LADE (League Spartan, Inter Tight) ni las de LYNX (Mona Sans, Hanken Grotesk).

### 4.3 Composición y firma
- Alineado a la izquierda, asimétrico, con fotos altas en proporción de tabla (aprox. 2:5).
- Las líneas se presentan como muestrario en filas (nombre grande, texto, muestra de material), no como seis tarjetas iguales.
- Bordes casi rectos (2 px), sin sombras genéricas ni degradados decorativos.
- **Firma:** la "línea roja", de 2 px y sin halo, bajo las tablas del hero y en la fila activa de Líneas. Se enciende una sola vez al cargar; con `prefers-reduced-motion` aparece fija. Es el único movimiento.

```
Escritorio                                Móvil
+-----------------------------------+     +-------------+
| HUO   Showroom Líneas Taller [CTA]|     | HUO   [CTA] |
|                                   |     | Titular     |
| Titular en        |  |  |  |  |  ||     | Promesa     |
| Caslon            |t1|  |t2|  |t3||     | [Agende]    |
| Promesa           |  |  |  |  |  ||     | |t1|t2|t3|  |
| [Agende] enlace   ====línea===    |     | ===línea=== |
+-----------------------------------+     +-------------+
```

### 4.4 Foto y textura
- Luz natural o lateral rasante que revele la veta; temperatura cálida; sin filtros ni retoque de color.
- Tres planos: ambiente habitado, tabla completa y detalle de canto, herraje o luz.
- Sin fotos de banco ni imágenes generadas presentadas como obra o showroom de HUO.
- Sin fotos aprobadas: paneles de color de la paleta rotulados "Foto pendiente: {qué se necesita}", solo en vista previa. En producción la composición queda tipográfica; las vetas y muestras dibujadas tampoco se publican, para que no se tomen por material real.
- Mínimos: 1600 px de ancho (2400 px el hero), `next/image` con AVIF/WebP, sin carga diferida en la imagen principal.

---

## 5. Textos v1

De usted. **[E]** = sin confirmar: en el código lleva `ejemplo: true`; en vista previa muestra la etiqueta "Ejemplo" y en producción se sustituye por el texto alterno o se oculta.

La marca se escribe "HUO" y vive en una sola constante. No se nombra ninguna marca de laminados.

### `#inicio`
- **H1:** Un showroom en Guadalajara para ver su proyecto antes de construirlo.
- Entrada: HUO es un showroom de acabados y materiales de diseño con taller propio de instalación. Visítenos previa cita para comparar vetas, texturas y detalles a tamaño real, acompañado por un asesor.
- Firma: *Inspirar tus espacios, respaldar tu prestigio.* (literal del manual; ver decisión D4)
- **[E]** Casi 100 años acompañando a quienes diseñan y construyen. (alterno: se oculta)
- Botones: "Agende una visita de diseño previa cita" · "Conozca el showroom"

### `#showroom`
- **H2:** ¿Qué encontrará en el showroom?
- Entrada: Un espacio para decidir con calma. La luz, la escala y el tacto cambian la forma de elegir un acabado, y aquí puede comprobarlos antes de especificar.
- **[E]** Tablas de gran formato: aprecie la veta completa y el ritmo de cada diseño, no solo un recorte.
- **[E]** Ambientes armados: vea cómo conviven madera, superficie, herraje e iluminación en un mismo mueble.
- **[E]** Muestrarios físicos: compare tonos y texturas junto a las referencias de su proyecto.
- Asesoría personalizada: un especialista escucha su idea y le orienta en la especificación.
- **H3:** Cómo es la visita
  1. Solicite su fecha. Cuéntenos quién es usted y qué espacio está proyectando.
  2. HUO le confirma. Un asesor acuerda con usted día y horario.
  3. Recorra el showroom. Llegue con planos, medidas o referencias; si es profesional, puede venir con su cliente.
- Dirección **[E]**: Av. Niños Héroes 1880, Col. Americana, 44160 Guadalajara, Jalisco.
- Horario **[E]**: Lunes a viernes, por definir. (alterno: "Atención previa cita.")

### `#lineas`
- **H2:** ¿Qué puede resolver con HUO?
- Entrada: Más que superficies: los materiales, el herraje y la luz que convierten un mueble en una pieza de diseño.

Las seis son **[E]** hasta que el cliente confirme las líneas. Alterno: solo se muestran las confirmadas (única fuente: `LINEAS_CONFIRMADAS` en `src/lib/visita.ts`). Mientras no estén confirmadas herrajes e iluminación, la entrada es: "Cada proyecto es distinto. En la visita, un asesor revisa con usted qué acabados convienen a su espacio."

| Línea | Texto |
|---|---|
| Laminados decorativos | Color, textura y veta para muros, puertas y mobiliario, con buena resistencia al uso diario. |
| Pisos de apariencia madera | La calidez visual y táctil de la madera, pensada para el tránsito de una casa y de fácil cuidado. |
| Superficies sólidas | Cubiertas y piezas de presencia serena para cocinas, baños y recepciones. |
| Herrajes y accesorios | Correderas, bisagras y sistemas ocultos: el movimiento preciso que se siente al abrir y no necesita verse. |
| Iluminación integrada | Luz LED dentro del mueble para dibujar volúmenes, acompañar tareas y crear atmósfera. |
| Carpintería fina | Soluciones para piezas donde madera, superficie, herraje y luz deben resolverse juntos. |

Botón por fila: "Ver esta línea en el showroom".

### `#taller`
- **H2:** ¿Quién instala su proyecto?
- Texto: Un buen material necesita una buena mano. El taller propio de HUO cuida que lo que usted eligió en el showroom se aplique como fue pensado, para que su diseño y su nombre queden respaldados.
- Puntos: Un solo interlocutor, de la elección a la instalación. · Criterio técnico desde la especificación. · **[E]** Garantía de producto e instalación según términos vigentes.
- Botón: "Agende una visita de diseño previa cita"

### `#nosotros`
- **H2:** Un legado que se reconoce en los detalles
- **[E]** Huerta y Compañía acompaña desde hace casi un siglo a arquitectos, interioristas, carpinteros y familias. (alterno: "HUO acompaña a arquitectos, interioristas, carpinteros y familias en la elección de sus acabados.")
- Esa trayectoria se traduce en algo concreto: escuchar antes de recomendar, hablar con precisión técnica y recibir a cada visitante como anfitriones. (alterno, si no se publica la trayectoria: "Nuestra forma de trabajar: escuchar antes de recomendar, hablar con precisión técnica y recibir a cada visitante como anfitriones.")

### `#preguntas`
- **H2:** Preguntas frecuentes

| Pregunta | Respuesta |
|---|---|
| ¿Necesito cita para visitar el showroom? | Sí. La cita nos permite preparar la visita y dedicarle atención personalizada. |
| ¿Mi solicitud ya reserva la fecha? | No todavía. Usted propone fecha y horario, y HUO se los confirma. |
| ¿Puedo asistir con mi cliente? | **[E]** Sí. Indíquelo al confirmar su cita. |
| ¿Qué conviene llevar? | Planos, medidas, fotografías del espacio o referencias de estilo. Si aún no los tiene, también puede visitarnos. |
| ¿Atienden proyectos residenciales particulares? | **[E]** Sí, además de despachos, talleres y constructoras. |
| ¿El sitio publica precios? | No. Cada proyecto se revisa según sus materiales y medidas; un asesor le explica los siguientes pasos. |

### `#visita`
- **H2:** Agende una visita de diseño previa cita
- Entrada: Cuéntenos de su proyecto y proponga una fecha. Un asesor de HUO le confirmará la visita.
- Botón: "Solicitar visita"
- Errores: decir qué corregir, por ejemplo "Escriba un teléfono de al menos 10 dígitos." Sin servicio: "Por ahora no podemos recibir su solicitud. Llámenos o escríbanos para agendar."

### Aviso de privacidad y 404
- Aviso: borrador con `noindex`, con huecos visibles para razón social, RFC, domicilio y responsable. Requiere revisión legal.
- 404: "No encontramos esta página. Vuelva al inicio o agende su visita."

**Venta directa o canal protegido:** ningún texto dice "compre aquí", "le vendemos directo" ni "busque un distribuidor". Si se decide canal protegido se agrega al formulario "¿Ya trabaja con un distribuidor?", el enrutado en la API y una pregunta frecuente; se revisa también el texto de taller.

---

## 6. SEO y GEO

### 6.1 Entorno
`SITIO_URL` se lee al compilar; si cambia, se recompila. Indexa solo si es `https://www.huosoluciones.com` (o sin www). Patrón de `../LYNX/src/lib/entorno.ts`: `next.config.mjs` incrusta `SITIO_URL` al compilar para que valga igual en servidor y navegador (lo necesita el formulario). Sin lógica basada en Vercel. El hosting redirige la raíz sin www a www.

### 6.2 Archivos
- `robots.ts`: igual que `../LADE/web/src/app/robots.ts`. En producción permite todo salvo `/api/` y nombra a `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot` y `GPTBot`. Fuera de producción, `Disallow: /`.
- `sitemap.ts`: solo `/` con `lastModified` real; el aviso se agrega cuando sea definitivo.
- `public/llms.txt`, solo con datos confirmados:

```
# HUO

> Showroom de acabados y materiales de diseño en Guadalajara, México, con taller propio de instalación. Visitas previa cita.

## Qué ofrece
- Asesoría personalizada en showroom para arquitectos, interioristas, carpinteros, constructoras y proyectos residenciales.
- Taller propio de instalación.

## Cómo agendar
- Formulario de visita: https://www.huosoluciones.com/#visita

## Páginas
- [Inicio](https://www.huosoluciones.com/): showroom, líneas, taller, preguntas frecuentes y solicitud de visita.
```

Las líneas, la dirección y la trayectoria se añaden al confirmarse.

### 6.3 JSON-LD (`@graph` con `@id`)

El grafo y el canonical `/` se declaran en `src/app/page.tsx`, no en el layout: el aviso y la 404 no muestran las preguntas. El aviso lleva solo su `BreadcrumbList` y su canonical.

Tipo de negocio: **`HomeAndConstructionBusiness`**, no `Store`. La conversión es una visita con asesoría más instalación, sin carrito ni precios; `Store` afirmaría venta al menudeo, que depende de una decisión pendiente. El elegido es válido con cualquiera de los dos modelos.

| Nodo | Contenido | Si falta confirmar |
|---|---|---|
| `HomeAndConstructionBusiness` `#negocio` | name, url, description, areaServed | address, telephone, openingHoursSpecification, geo, sameAs, logo y foundingDate se **omiten** |
| `WebSite` `#website` | url, name, inLanguage `es-MX`, publisher | |
| `Service` `#visita` | "Visita de diseño en showroom", provider `#negocio` | |
| `FAQPage` | solo las preguntas visibles sin [E] | |
| `BreadcrumbList` | solo en `/aviso-de-privacidad` | |

FAQPage lo pide la especificación del 17-dic; que Google muestre resultados enriquecidos con él no está garantizado.

### 6.4 Metadatos

| Página | Texto | Cálculo |
|---|---|---|
| Title `/` | Showroom de acabados de diseño en Guadalajara \| HUO | "Showroom de acabados de diseño en Guadalajara" 45 + espacio 1 + "\| HUO" 5 = **51** |
| Description `/` | Visite el showroom de HUO en Guadalajara: acabados y materiales de diseño para su proyecto, con taller propio de instalación. Agende su visita previa cita. | 41 + 50 + 34 + 30 = **155** |
| Title aviso | Aviso de privacidad del showroom en Guadalajara \| HUO | **53** |
| Description aviso | Conozca cómo HUO trata los datos personales que usted envía al solicitar una visita a su showroom en Guadalajara y cómo ejercer sus derechos sobre ellos. | **153** |

Además: canonical, Open Graph (`es_MX`), imagen OG tipográfica, `lang="es-MX"`, un H1 por página, texto en el HTML (SSG), subtítulos en forma de pregunta y definición inicial citable. Metas: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, Lighthouse móvil ≥ 90.

---

## 7. Integraciones

**Stack:** Next.js 16, React 19, TypeScript, Tailwind 3.4 (mismas versiones que `../LADE/web/package.json`), Node 20.9+, hosting propio. Vercel solo para pruebas.

**`POST /api/visita`**
- Protecciones tomadas de LYNX: `../LYNX/src/app/api/_util.ts` (origen, tipo, tamaño), `../LYNX/src/lib/turnstile.ts`, `../LYNX/src/components/Turnstile.tsx`, y `limpiarLinea` de `../LYNX/src/lib/bitrix.ts`.
- Trampa `web`, validación en servidor de todos los campos y el consentimiento, límite de envíos por IP en memoria (último valor de `x-forwarded-for`; supone un solo proxy delante, por confirmar con el hosting. Si además hay Cloudflare con proxy, usar `CF-Connecting-IP`).
- Ningún mensaje de error dirige a WhatsApp, porque puede no estar publicado.
- UTM, página y origen del referente como en `../LADE/web/src/app/api/cotizacion/route.ts` y `Cotizacion.tsx`.
- `crm.lead.add`: `TITLE` "Web HUO visita: {nombre}", `NAME`, `COMPANY_TITLE`, `PHONE`, `EMAIL`, `ADDRESS_CITY`, `SOURCE_ID` "WEB", `SOURCE_DESCRIPTION` "Web HUO: visita al showroom ({pagina})", `UTM_*`, `ASSIGNED_BY_ID` si hay responsable, y en `COMMENTS` perfil, espacio, línea, fecha, horario, referente y la constancia del consentimiento ("Aceptó el aviso de privacidad: sí", con fecha y hora del servidor). Sin webhook, el registro en consola oculta los datos personales, incluido el nombre dentro de `TITLE`.
- En producción sin webhook o sin secreto de Turnstile: 503 con mensaje claro. Nunca se pierde un lead en silencio.
- El formulario espera la respuesta antes de confirmar.

**Variables:** `SITIO_URL`, `B24_WEBHOOK_URL`, `B24_RESPONSABLE_ID`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (antes del build), `TURNSTILE_SECRET_KEY`. Se documentan en `.env.example` sin valores.

**Contacto:** `src/lib/contacto.ts` única fuente; vacío u `ejemplo` oculta el elemento en producción.

**DNS:** solo registros de `@` y `www`. No tocar MX (Rackspace), SPF ni DKIM.

---

## 8. Fases y encargos

| Fase | Fechas | Resultado |
|---|---|---|
| 0. Base | 22 y 23 dic | Proyecto compila, con marca, entorno y SEO técnico |
| 1. Secciones | 23 a 26 dic | Página navegable con marcadores |
| 2. Formulario | 23 a 28 dic | Lead de prueba en Bitrix |
| 3. SEO | 28 y 29 dic | Metadatos, JSON-LD, llms.txt, aviso |
| 4. QA y revisión | 29 dic a 2 ene | Visto bueno del cliente |
| 5. Publicación | 4 y 5 ene | En línea, 301 verificados |

Reglas comunes a todos los encargos: trabajar solo en `/Users/eduardonavarro/Documents/Proyects/LYNX_HUO_LADE/HUO` (salvo E1), leer antes este PLAN, no hacer commit, push ni deploy, no tocar `investigacion/` ni `PLAN.md`, no tocar LADE ni LYNX (solo lectura), no inventar datos, sin secretos en el código. **Nunca correr `next dev` ni `next build` dentro del repo:** se usa una copia `rsync` en el scratchpad y los servidores se detienen por PID (regla del proyecto). Donde un encargo pida build, es en la copia. Skills: `/Users/eduardonavarro/.claude/skills/karpathy-guidelines/SKILL.md` y `/Users/eduardonavarro/.claude/skills/verification-before-completion/SKILL.md`.

### Fase 0

**E1. minion-frontend · Scaffold (terminado, commit b266ee0)**
- Paralelo con: ninguno.
- Archivos: `HUO/`.
- Encargo (como se hizo): proyecto Next.js 16 (App Router, `src/`, TypeScript, Tailwind 3.4) escrito a mano, sin `create-next-app` y sin carpeta `HUO-scaffold/`, con las versiones de `../LADE/web/package.json` menos `@upstash/redis`, sin tocar `investigacion/` ni `PLAN.md`.
- Listo cuando: el build pasa en una copia del repo y `investigacion/benchmarks.md` y `PLAN.md` siguen intactos.
- Depende del cliente: nada.

**E2. minion-frontend · Tokens, fuentes y estructura**
- Después de 1. Paralelo con: 3 y 4.
- Archivos: `tailwind.config.ts`, `src/app/{layout.tsx,page.tsx,globals.css}`, `src/components/{Nav,Footer,Logo,Cta,CantoLuz,PastillaEjemplo,WhatsAppFlotante}.tsx` (`CantoLuz` pasó a `LineaRoja` con la paleta del 22-dic), `src/lib/{contacto.ts,whatsapp.ts}`.
- Encargo: aplicar 3.1, 3.3 y 4. Fuentes con `next/font/google`. `contacto.ts` con cada dato y su marca `ejemplo`; en producción (`esProduccion()` de `src/lib/entorno.ts`, que crea E3) lo marcado no se muestra; si E3 no terminó, dejar la importación acordada `esProduccion` de `@/lib/entorno`. Leer `/Users/eduardonavarro/.claude/plugins/cache/claude-plugins-official/frontend-design/1.1.1/skills/frontend-design/SKILL.md` e `/Users/eduardonavarro/.claude/skills/impeccable/reference/craft-floor.md`, sin `init` ni hooks.
- Listo cuando: menú y pie responden en 360 px y 1440 px, foco visible y colores solo por token.
- Depende del cliente: logotipo, WhatsApp, teléfono, correo, dirección (todo con marcador).

**E3. minion-frontend · Entorno y SEO técnico**
- Después de 1. Paralelo con: 2 y 4.
- Archivos: `src/lib/entorno.ts`, `src/app/{robots.ts,sitemap.ts,not-found.tsx}`, `public/llms.txt`, `next.config.mjs`.
- Encargo: copiar `entorno.ts`, `robots.ts` y `sitemap.ts` de `../LADE/web/src` con dominios `huosoluciones.com` y `www.huosoluciones.com` (por defecto `https://www.huosoluciones.com`); llms.txt literal de 6.2; 404 de la sección 5; redirecciones de 3.4 con `statusCode: 301`; encabezados de seguridad como en `../LYNX/next.config.mjs`, con CSP en Report-Only que permita Turnstile.
- Listo cuando: con `SITIO_URL=https://www.huosoluciones.com` robots lista los 4 bots; sin ella, `Disallow: /`; las 13 reglas responden 301 y una URL inventada, 404.
- Depende del cliente: nada (se confirma el dominio antes de publicar).

**E4. minion-integraciones · API del formulario**
- Después de 1. Paralelo con: 2 y 3.
- Archivos: `src/app/api/visita/route.ts`, `src/app/api/_util.ts`, `src/lib/{bitrix.ts,turnstile.ts,visita.ts}`, `.env.example`.
- Encargo: implementar la sección 7 con los campos y opciones de 3.2 (tipos y listas en `visita.ts`, para que los use el formulario). Importar `esProduccion` de `@/lib/entorno`. Leer `/Users/eduardonavarro/.claude/skills/condom/SKILL.md`. No usar webhook real ni enviar datos a servicios externos.
- Listo cuando: en local un envío válido registra el lead en consola; faltantes dan 400, origen ajeno 403, exceso de envíos 429 y producción sin webhook 503.
- Depende del cliente: webhook, responsable (no bloquean el código).

**E5. minion-qa · Verificar Fase 0**
- Después de 2, 3 y 4. Archivos: ninguno (solo lectura y comandos).
- Encargo: `npm ci`, `npm run build`, `tsc --noEmit`; comprobar los criterios de E1 a E4, que no haya secretos, precios, tuteo (salvo la promesa literal) ni datos [E] visibles en el build de producción; capturas en 360 y 1440 px.
- Listo cuando: reporte con cada criterio aprobado o fallido y su evidencia.

### Fases 1 a 3

| # | Minion | Orden | Archivos | Encargo y criterio de listo | Con marcadores ya | Espera al cliente |
|---|---|---|---|---|---|---|
| E6 | minion-frontend | después de 5 | `src/data/textos.ts`, `src/components/{Hero,Showroom,Lineas,Taller,Nosotros,Preguntas}.tsx`, `src/app/page.tsx` | Secciones de 3.1 con los textos literales de la 5 y diseño de la 4. Listo: un H1, anclas correctas, sin [E] visible en producción | Todo | Líneas, fotos, horario, años |
| E7 | minion-frontend | después de 5; paralelo con 6 (no toca `page.tsx`) | `src/components/{FormularioVisita,Turnstile}.tsx` | Formulario de 3.2 contra `/api/visita` (las líneas sin confirmar no aparecen en producción; la lista y la validación de `src/lib/visita.ts` deben coincidir), errores por campo, éxito y WhatsApp; prellena la línea. Listo: utilizable con teclado y en 360 px | Todo | WhatsApp |
| E8 | minion-frontend | después de 6 y 7 | `src/app/{page.tsx,layout.tsx,opengraph-image.tsx}`, `src/app/aviso-de-privacidad/page.tsx`, `src/lib/jsonld.ts` | Montar formulario; 6.3, 6.4 y aviso en borrador. Skills `~/.claude/skills/seo-schema/SKILL.md`. Listo: JSON-LD válido, longitudes exactas | Borrador | Razón social, RFC, domicilio, responsable |
| E9 | minion-copy | después de 8 | `src/data/textos.ts` | Revisar contra 5 y la voz de marca; solo corregir errores. Listo: sin vocabulario de LADE o LYNX | Todo | |
| E10 | minion-qa | después de 9 | ninguno | Criterios de 3, 4, 6 y 7; Lighthouse móvil ≥ 90; lectura sin JavaScript; envío de prueba | Con consola | Lead real en Bitrix, hosting, DNS |

---

## 9. Decisiones y riesgos

### 9.1 Decisiones del usuario

| # | Decisión | Recomendación mientras tanto |
|---|---|---|
| D1 | Venta directa o canal protegido | Textos neutros (sección 5) |
| D2 | Formulario o reserva directa | Formulario |
| D3 | Precios o cotizaciones automáticas | Sin precios ni cotizador |
| D4 | La promesa oficial va de tú ("tus espacios") y HUO habla de usted | Mantenerla literal como firma; confirmar con el cliente |
| D5 | Nombre: "HUO", "Huerta y Compañía" o "HUO Soluciones en Acabados" | "HUO" en el sitio; razón social legal en el aviso |
| D6 | Lynx como "subsidiaria" e instalador | No nombrarlo ni enlazarlo; decir "taller propio". Enlazarlo desde un showroom con venta directa puede contradecir el canal protegido de LYNX |
| D7 | **Decidida por el usuario (22-dic):** negro, blanco y rojo, con el logo a color | Aplicada; ver 4.1 |
| D8 | Publicar dirección y teléfono del sitio actual si el cliente no responde | Solo con su confirmación por escrito |
| D9 | Wilsonart o Ralph Wilson | **Decidida por el usuario (22-dic):** "Ralph Wilson", igual que en LADE. Hoy el sitio no nombra marcas; si se nombran, se usa ese nombre |

### 9.2 Si el cliente no entrega a tiempo

Los 14 puntos indispensables de `HUO-pendientes.txt`. El 26-dic-2026 es **sábado** y la lista dice "viernes": conviene corregirlo a jueves 24 o confirmar sábado 26.

| Punto indispensable | Si falta | ¿Detiene el 5-ene? |
|---|---|---|
| Logotipo vectorial | Se usa el PNG del sitio actual (181 x 128) | No |
| Nombre de marca | "HUO" | No |
| Venta directa o canal | Textos neutros | No |
| Formulario o reserva | Formulario | No |
| Dirección | Se oculta; "Showroom en Guadalajara" | No, pero debilita el sitio y el SEO local |
| Horario y días de cita | "Atención previa cita" | No |
| WhatsApp | Sin botones | No |
| Teléfono y correo | Se ocultan | Sí, si además no hay WhatsApp: no habría contacto alterno |
| Quién atiende y Bitrix | Sin responsable ni webhook el formulario responde 503 | **Sí para el formulario**: se publicaría con teléfono o WhatsApp |
| Líneas | No se publica la lista; quedan showroom y taller | No, pero pierde el objetivo de mostrar la gama |
| Fotos del showroom | Composición tipográfica | No técnicamente; riesgo alto de imagen |
| Datos legales | Aviso incompleto | **Sí para el formulario**: no se deben recabar datos sin aviso completo |
| Dominio y DNS | Solo vista previa | **Sí** |
| Hosting con Node.js | Solo vista previa | **Sí** |

El botón principal en la versión sin formulario conserva su texto y abre teléfono o WhatsApp.

**Candado del aviso (bloqueo de lanzamiento, E11).** En producción el formulario hoy pide aceptar un aviso que todavía dice "en actualización". No se publica así. Mientras falten razón social, RFC, domicilio, contacto ARCO o la revisión legal, en producción `#visita` no muestra el formulario (ofrece teléfono o WhatsApp confirmados) y `/api/visita` responde 503. Si además no hay teléfono ni WhatsApp confirmados, el sitio no tiene forma de contacto y **no se publica**.

**E11. minion-integraciones · Candado del aviso** (después de E8 y E9; antes de E10)
- Archivos: `src/lib/aviso.ts`, `src/app/aviso-de-privacidad/page.tsx`, `src/components/Visita.tsx`, `src/app/api/visita/route.ts`.
- Encargo: mover la constante `AVISO` y la condición `completo` a `src/lib/aviso.ts`; usarla en los tres sitios como describe el párrafo anterior, con `esProduccion()`. Texto sin formulario: "Agende su visita por teléfono o WhatsApp." Vista previa y desarrollo no cambian.
- Listo cuando: build de producción (en una copia) con aviso incompleto no contiene el formulario y la API responde 503; en vista previa el formulario sigue funcionando.
- Depende del cliente: datos legales y revisión para levantar el candado.

### 9.3 Otros riesgos
- La revisión legal del aviso debe usar la ley de datos personales vigente (hubo una nueva LFPDPPP en 2025; no verificado en esta revisión) y decidir si conocer el origen de las solicitudes es finalidad secundaria.
- Calendario corto y con festivos: la revisión del cliente puede no ocurrir antes del 5.
- Sin fotos, un showroom premium se percibe vacío. Pedir al menos permiso sobre las actuales.
- Afirmaciones técnicas (garantías de hasta 25 años, resistencia al rayado, mantenimiento) necesitan ficha; no se publican cifras sin ella.
- La estrategia pide cotización en 48 h y la minuta menciona respuesta en 10 a 15 minutos: no se promete ningún plazo en el sitio.
- Los leads de tres marcas pueden mezclarse en Bitrix: el prefijo "Web HUO" los distingue; confirmar embudo.
