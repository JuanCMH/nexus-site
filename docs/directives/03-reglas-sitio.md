# 03 · Reglas del Sitio

> La arquitectura de `nexus-site`: dónde va cada cosa, qué páginas hay, cómo
> se enlaza con la app y qué protege al visitante.

## 1. Principio: un sitio estático

Todo lo que este sitio sirve se puede generar en el build. No hay sesión, no
hay base de datos, y el único formulario no guarda nada aquí: lo envía al
backend de `nexus-app` (§8).

- Una página es un **componente de servidor** y se prerenderiza. `"use
  client"` entra solo en el componente que de verdad reacciona a la persona
  (un menú, un buscador, una pestaña), nunca en la página entera.
- Lo único que viene de fuera es la última versión publicada (§5) y la TRM
  del día (§5.1), y se leen **en el servidor**, con caché.
- Lo único que sale es la solicitud de acceso (§8). Cualquier otro dato de
  un visitante lo recibe también el backend de `nexus-app`, no una base
  nueva aquí, y se decide con el dueño antes de construirlo.

## 2. Estructura de carpetas

```
app/                    rutas, metadatos, robots, sitemap, icono
  globals.css           tokens de marca (01 §4, 04 §1)
  layout.tsx            html, fuentes, metadatos base
components/
  brand/                el logo. Nada más vive aquí
  ui/                   primitivos de shadcn, copiados de nexus-app
  site/                 lo que se repite entre páginas: cabecera, pie, tema
  app-replica/          pantallas de Nexus reproducidas con fidelidad (04 §7)
  <página>/             las piezas de una sola página (home/, descargar/, solicitar-acceso/)
content/manual/         el manual: registro, categorías, capturas y un .tsx por artículo (§3.2)
lib/
  site.ts               direcciones y nombre del sitio; única fuente
  pricing.ts            los planes y sus precios; única fuente (02 §6)
  legal.ts              responsable, versión de la política, del Acuerdo de uso y de la guía del conector
  agency-agreement.ts   el texto del Acuerdo de uso, copia fiel del de nexus-app
  trm.ts                la TRM del día, para dar los precios en pesos
  utils.ts              `cn` (clsx + tailwind-merge)
public/brand/           logo e icono como archivos
docs/directives/        la ley
docs/plans/             diseño previo de cada página (05 §1)
docs/referencia/        investigación fechada; contexto, no regla
```

- **Una pieza usada por una sola página vive con esa página.** Sube a
  `components/site/` cuando la usa una segunda, no antes.
- **`components/app-replica/` va aparte del escenario**: ahí solo hay lo que
  reproduce la app, para poder revisar su fidelidad carpeta por carpeta.
  Cada réplica anota la versión de `nexus-app` de la que se copió.
- **`lib/` es puro**: sin React, sin acceso al DOM.
- Sin barrels. Imports por `@/`.

## 3. Páginas

Mapa propuesto. Las rutas van en español. El orden de construcción y el
contenido de cada una se cierran en su documento de diseño (`05` §1); aquí
queda qué existe y para qué.

| Ruta | Para qué | Notas |
|---|---|---|
| `/` | La landing: qué es Nexus, para quién, cómo trabaja con el agente, y los llamados a la acción. | Dos llamados: **«Solicitar acceso»** (principal) e **«Iniciar sesión»** (a `APP_URL`, en la cabecera, en el hero y en el cierre), para quien ya tiene una agencia. |
| `/solicitar-acceso` | El formulario de la beta cerrada y su confirmación. | §8. |
| `/nexus-one` | Nexus One: qué es, sus módulos de hoy y cómo se empieza. | `docs/plans/2026-11-27-nexus-one-design.md`. Textos de `02` §10. Sin precios. |
| `/descargar` | Descargar el instalador de la última versión de Nexus y de Nexus One. | §5. Un bloque por producto (`#nexus`, `#nexus-one`). |
| `/ayuda` | Redirige a `/manual` (307). | La enlaza la app: el botón «Ayuda» y el mensaje de la invitación (`nexus-app/src/shared/help.ts`). Decidido el 2026-11-10; la redirección vive en `next.config.ts`. |
| `/manual` y `/manual/<categoría>/<artículo>` | El manual para personas. | §3.2. |
| `/agente` y `/en/agent` | La guía del conector: cómo se conecta Claude a Nexus, qué hace el agente y cómo se desconecta. | La documentación pública que exige el directorio de Claude. Con traducción (`00` §6). |
| `/seguridad` | Cómo se guardan los datos, la bóveda, permisos y bitácora, descrito con el mecanismo real. | Sin sellos ni adjetivos (`02` §7). |
| `/precios` | Los planes, la implementación acompañada y las preguntas frecuentes. | Cifras de `lib/pricing.ts` (`02` §6). |
| `/privacidad` y `/en/privacy` | La política de privacidad y tratamiento de datos personales. | El texto lo aprueba el dueño; no se inventa. Con traducción (`00` §6). |
| `/terminos` | El Acuerdo de uso de Nexus, el que acepta el propietario de cada agencia. | Copia fiel de `nexus-app/src/shared/legal/agency-agreement.ts` (decidido el 2026-11-10); versión y fecha en `AGENCY_AGREEMENT` (`lib/legal.ts`). Un cambio allá se copia aquí en el mismo commit. Sin traducción. |

### 3.1 Cada página

- Exporta su `metadata` (título y descripción propios; el título usa la
  plantilla del layout: «Descargar · Nexus»).
- Tiene **un solo `<h1>`** y sus regiones (`header`, `main`, `footer`).
- Entra en `app/sitemap.ts` en el mismo cambio que la crea.
- Enlaza a la app y a los instaladores solo con `APP_URL` y `RELEASES_REPO`
  de `lib/site.ts`. Si `APP_URL` está vacía, «Iniciar sesión» no se
  enseña.

### 3.2 El manual

El manual del sitio es **para personas**. El del agente (los flujos que lee
Claude) vive en `nexus-app` y no se copia aquí.

Se construyó el 2026-10-20 (`docs/plans/2026-10-20-manual-design.md`),
siguiendo el manual de Harmony.

- **Contenido como código**, en TSX (decidido el 2026-10-20: sin
  dependencia nueva, y los enlaces y las capturas se comprueban al
  compilar). Cada artículo es `content/manual/<categoría>/<artículo>.tsx`
  y exporta `sections` (el índice «En esta página») y `Article`. Las
  piezas viven en `components/manual/`.
- Un **registro único** de artículos (`content/manual/articles.ts`:
  título, categoría, ruta, resumen, palabras clave, versión): de él salen
  el índice, la navegación, el sitemap y la búsqueda. Un artículo que no
  está en el registro no existe; su cuerpo se enlaza en
  `content/manual/bodies.ts`, y la prueba del registro falla si falta.
- Rutas en español: `/manual/primeros-pasos/crear-tu-cuenta`. Una
  categoría sin artículos no se enseña ni genera ruta.
- Entre artículos se enlaza con `ArticleLink` (`categoría/slug`): un
  destino que no está en el registro rompe el build.
- Categorías que siguen el menú de la app, en su orden: primeros pasos,
  inicio, tareas, correos, chats, agente, clientes, pólizas, cotizaciones
  de cumplimiento, documentos, directrices, contactos, accesos y
  configuración. Cada una lleva su registro y sus cuerpos en su carpeta
  (`content/manual/<carpeta>/articles.ts` y `bodies.ts`); el registro de
  arriba los junta.
- Piezas de artículo: pasos numerados, nota, advertencia, tabla, captura y
  vídeo.
- Búsqueda en el cliente sobre el registro; sin servicio externo.
- Cada artículo dice **para qué versión se escribió**. Uno que describe una
  pantalla que cambió se corrige o se retira; no se deja «casi cierto».
- Las capturas son de la app real (`01` §7): el par claro y oscuro a doble
  densidad en `public/manual/<clave>-<huella>.png` (y `-dark.png`),
  registradas en `content/manual/screenshots.ts`, que genera el arnés y no
  se edita a mano. El arnés abre la app web de `nexus-app` en local
  (`bun run dev:web`) con Playwright, contra un backend de Convex local y
  aislado (no el deployment de desarrollo que comparten los worktrees),
  con la agencia de demostración Altavista Seguros (`convex/demoSeed.ts`)
  sembrada. Hoy vive fuera del repo porque Playwright no es dependencia
  del sitio. Si se repite a menudo, se decide con el dueño si entra.
- **Vídeos** (aprobados por el dueño el 2026-11-10, con el piloto «Crear
  una tarea recurrente»): uno por tarea, de 40 a 90 s, grabado en la app
  real con la misma agencia de demostración, sin audio, con portada de
  marca, un rótulo por paso y cursor visible. Viven en
  `public/manual/videos/<categoría>/<clave>-<huella>.mp4`, con su cartel
  `.jpg` y sus subtítulos `.vtt` (los mismos rótulos), registrados en
  `content/manual/videos.ts`, que genera el estudio y no se edita a mano.
  `Video` (`components/manual/video.tsx`) usa los controles nativos, no
  precarga nada y enseña los pasos como capítulos, la duración, la fecha
  de grabación y la versión de la app. Mismo origen: no abre la política
  de contenido. El estudio vive fuera del repo, como el arnés. Un vídeo
  que enseña una pantalla que cambió se regraba o se retira, como un
  artículo.

Se escribe solo lo que existe: ningún artículo describe una función
planeada.

## 4. SEO

- `metadataBase` y la plantilla de título están en `app/layout.tsx`. El
  idioma es `es` y la región `es_CO`.
- Cada página exporta `pageMetadata("/<ruta>")` (`lib/metadata.ts`): su
  canónica, su `og:url` y la imagen. El layout no declara canónica, para
  que ninguna ruta, la 404 incluida, herede la de la home.
- `SITE_URL` tiene que ser el dominio que sirve, no uno que redirige: si
  no, la canónica, el sitemap y robots apuntan a un 308.
- `app/robots.ts` permite todo: aquí no hay nada privado.
- `app/sitemap.ts` lista cada página pública.
- Una URL canónica por página; sin contenido duplicado entre rutas.
- La imagen de Open Graph es `app/opengraph-image.tsx`: el logotipo en
  blanco sobre medianoche y el titular en Cormorant (woff: Satori no lee
  woff2).
- Datos estructurados en `lib/structured-data.ts`, con `JsonLd`
  (`components/seo/json-ld.tsx`): `Organization` y `WebSite` en el layout,
  `SoftwareApplication` en `/` y `/descargar`. Con lo que es verdad, sin
  valoraciones ni reseñas; `offers` entra cuando se abra el pago. Sin
  `FAQPage`: Google ya no lo muestra para un sitio como este.
- `app/manifest.ts` y `app/apple-icon.png` salen del icono de la app.

## 5. Descarga

Los instaladores se publican en un repositorio público de GitHub
(`RELEASES_REPO`; los de Nexus One, en `ONE_RELEASES_REPO`). La página de
descarga hace lo mismo con los dos (`getLatestRelease(product)`):

- Lee la última versión de `latest.yml`, el archivo que electron-builder
  publica con cada versión y que la app instalada usa para actualizarse
  (`RELEASES_MANIFEST_URL`), **en el servidor**, con revalidación (una hora
  basta). Nunca desde el navegador: no abre la política de seguridad. **No
  usa la API de GitHub**: su límite sin credenciales es por dirección, y en
  los servidores compartidos de Vercel se agota (pasó en la primera
  publicación, el 2026-10-13).
- Enseña la versión, la fecha y el enlace al instalador de Windows (el
  archivo `*-setup.exe` de la publicación).
- Si GitHub no responde, cae al enlace de la página de publicaciones. Nunca
  enseña un botón que no lleva a nada.
- No copia los instaladores a este repo ni a Vercel.

### 5.1 La TRM

`/precios` da cada precio en dólares y, al lado, su valor en pesos a la TRM
del día (`lib/trm.ts`):

- **Fuente:** la TRM oficial en datos abiertos (`TRM_URL`, conjunto
  `32sa-8pi3` de `datos.gov.co`), sin credenciales.
- Se lee **en el servidor**, con revalidación cada 6 horas. Se toma la que
  rige hoy en hora de Colombia: la del día siguiente se publica por
  adelantado y no vale todavía.
- Los pesos van redondeados a miles, con «≈», y la página dice la fecha y
  el valor de la TRM que usó.
- Si no responde, la página enseña solo dólares. Nunca una TRM escrita a
  mano.

El instalador de Windows hoy **no está firmado**: Windows enseña un aviso al
abrirlo. La página lo dice y explica cómo continuar, en vez de callarlo.

## 6. Seguridad

Las cabeceras están en `next.config.ts` y valen para todas las rutas:

- **Política de contenido cerrada a `'self'`.** Sin scripts, fuentes,
  imágenes ni conexiones de terceros, con una sola excepción: `connect-src`
  admite el origen de `NEXT_PUBLIC_API_URL`, el backend de `nexus-app`, para
  enviar la solicitud de acceso (§8). Sin la variable, no se abre.
- `frame-ancestors 'none'` y `X-Frame-Options: DENY`: el sitio no se
  incrusta en otro.
- `nosniff`, `Referrer-Policy`, `Permissions-Policy` sin cámara, micrófono
  ni ubicación.
- HSTS en producción, con `includeSubDomains` y **sin `preload`** (el
  porqué está en el archivo).

**Añadir un origen externo es una decisión, no un detalle.** Una analítica,
un video incrustado o un mapa abren la política y traen cookies. Se hace
así: se pregunta al dueño, se añade el origen mínimo a la directiva exacta,
se anota aquí con su motivo, y se comprueba en el navegador que no hay
errores de política en la consola.

No hay secretos en este repo. Las variables `NEXT_PUBLIC_*` son públicas por
definición.

## 7. Entorno y despliegue

| Variable | Dónde se lee | Qué es |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | build y servidor | La dirección pública del sitio. |
| `NEXT_PUBLIC_APP_URL` | build y servidor | La dirección de la app web. Por defecto `https://app.n3xus.cloud` (publicada desde `nexus-app` 0.22.0). Definida vacía = sin «Iniciar sesión». |
| `NEXT_PUBLIC_API_URL` | build y servidor | El backend de `nexus-app`. Vacía = el formulario avisa que las solicitudes no están abiertas. |
| `NEXUS_RELEASES_REPO` | servidor | `propietario/repo` de los instaladores. |
| `NEXT_PUBLIC_ONE_APP_URL` | build y servidor | La web de Nexus One. Por defecto `https://one.n3xus.cloud`. Definida vacía = sin «Inicia sesión» de Nexus One. |
| `NEXUS_ONE_RELEASES_REPO` | servidor | `propietario/repo` de los instaladores de Nexus One. Por defecto `JuanCMH/nexus-one-releases`. |

- El molde está en `.env.example`. En local no hace falta ninguna.
- Se despliega en **Vercel**, un proyecto propio para este repo. Las
  variables se definen por entorno en Vercel **antes** del build: las
  `NEXT_PUBLIC_*` se hornean al compilar, así que cambiarlas exige volver a
  desplegar.
- `main` es lo publicado.

## 8. Solicitar acceso

Nexus está en beta cerrada (`02` §5). Quien quiere entrar deja su correo y
el nombre de su agencia en `/solicitar-acceso`.

**El contrato con `nexus-app`** (el endpoint se construye allá, con sus
reglas; a 2026-10-11 aún no existe):

- `POST <API_URL>/access-requests`, con cuerpo JSON `{ email, product,
  agencyName, website }`. `product` es `"nexus"` o `"one"`; con `"one"`,
  `agencyName` lleva el nombre del proyecto. Las dos van al backend de
  `nexus-app` (decidido el 2026-11-27). `website` es el campo trampa: si llega con contenido, la
  solicitud se descarta sin avisar.
- Responde con un 2xx tanto a una solicitud nueva como a una repetida: no
  revela si un correo ya estaba. `429` cuando se pasa el límite de
  frecuencia. CORS solo para el origen del sitio.

**En el sitio:**

- Pide el producto, el correo y el nombre de la agencia o del proyecto, y
  nada más (decidido el 2026-11-10; el producto entró el 2026-11-27).
  `?producto=one` llega con Nexus One elegido.
- El formulario es nativo, sin librería, y enseña cuatro estados: enviando,
  recibida, error y demasiados intentos.
- Sin `API_URL` **no finge**: el botón queda desactivado y un aviso dice
  que las solicitudes aún no están abiertas. La regla era no publicar así;
  el dueño decidió el 2026-10-12 publicar la primera versión con las
  solicitudes cerradas y abrirlas después, cuando existan el endpoint y
  `/privacidad`. Mientras tanto la página no recoge ningún dato.
- El texto de confirmación dice lo que pasa: se revisa la solicitud y, si
  hay cupo, llega un código de activación. Sin plazos.
- **Antes de publicar** hace falta `/privacidad` y la casilla de
  autorización de tratamiento de datos; el texto lo aprueba el dueño
  (`00` §7).
