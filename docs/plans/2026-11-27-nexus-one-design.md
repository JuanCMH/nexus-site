# Nexus One en el sitio — diseño

Fecha: 2026-11-27. Estado: **implementado**.

## 1. Qué se pide y qué se decidió

El dueño quiere que el sitio presente **Nexus One** y su descarga. Nexus One
es la versión general de Nexus: cada proyecto habilita los módulos que
necesita, y los módulos irán creciendo.

Decidido por el dueño el 2026-11-27:

- **Página propia y descarga**: una ruta que explica Nexus One, una mención
  en la landing y `/descargar` con los dos instaladores.
- **Público**: personas, familias y empresas (lo que dice el README de
  `nexus-one`). No es solo para agencias.
- **Acceso**: el mismo formulario de «Solicitar acceso», que pregunta por
  cuál de los dos productos.
- **Precios**: Nexus One no aparece en `/precios` por ahora. No se escribe
  ninguna cifra ni condición.

## 2. Hechos comprobados (`nexus-one` 0.1.2, `7e74c18`, 2026-11-27)

Van a `02-producto.md` en una sección nueva, «Nexus One», con su corte.

- Es un producto aparte de Nexus, con su propio repo (`nexus-one`),
  backend, cuentas e instaladores (`JuanCMH/nexus-one-releases`, `latest.yml`
  publicado: 0.1.2, del 2026-11-27, 116 MB).
- **Proyectos en lugar de agencias.** Todo cuelga de un proyecto. Roles:
  Propietario, Administrador y Miembro. Se entra con una invitación
  (`INV-…`, un solo uso, con rol y caducidad). Crear un proyecto gasta un
  código de activación (`NEXUS-…`).
- **Módulos**: hoy son tres, Tareas, Correos y Accesos. Un proyecto nuevo
  nace sin ninguno. **Los habilita soporte** (`SUPPORT_EMAIL`), no la app ni el
  propietario (`src/shared/projects/modules.ts`, `admin:setModules`).
- **Tareas**: con responsable, fecha límite, pasos, conversación e
  historial. Estados: «Por hacer», «En espera», «Hecha» y «Descartada».
- **Correos**: se vincula una cuenta con una contraseña de aplicación
  (IMAP/SMTP), que se guarda cifrada. Los correos se leen en vivo; el agente
  propone correos y solo una persona los envía. Estados: «Por revisar»,
  «Enviado», «No se envió», «Descartado».
- **Accesos**: las claves se cifran en el computador de quien las guarda; al
  servidor solo llega lo cifrado y el agente no las ve. Propietario y
  administradores tienen todos los accesos del proyecto. La bóveda se cierra
  sola si pasa un tiempo sin uso.
- **Agente**: conector MCP con OAuth, como Nexus. La conexión la aprueba un
  administrador del proyecto. El agente es un miembro más y usa las
  herramientas de los módulos habilitados (tareas y correos).
- **Avisos**: tarea asignada, mensaje en una tarea propia y correo propuesto
  por el agente. En Windows, como notificación del sistema; en la web
  instalada, como aviso push.
- **Dónde se usa**: Windows (instalador de un clic, se actualiza solo) y la
  web en `one.n3xus.cloud` (responde desde el 2026-11-27). La web se instala
  en el celular, con barra inferior. Sin macOS ni tiendas de aplicaciones.
- Segundo factor opcional, como Nexus (la autenticación es la misma).

**Lo que no se afirma de Nexus One:** módulos que aún no existen (se dice
«hoy, tres módulos», sin anunciar los siguientes), precios o planes, que el
propietario activa sus módulos, IA incluida, Mac o tiendas, que trae los
módulos de Nexus para agencias (pólizas, clientes, flujos, portales), prueba
social.

## 3. Arquitectura

| Pieza | Cambio |
|---|---|
| `lib/site.ts` | `ONE_APP_URL` (`NEXT_PUBLIC_ONE_APP_URL`, por defecto `https://one.n3xus.cloud`; vacía = sin «Iniciar sesión» de One), `ONE_RELEASES_REPO` (`NEXUS_ONE_RELEASES_REPO`, por defecto `JuanCMH/nexus-one-releases`) y sus `*_URL` derivadas. `.env.example` y `03` §7 al día. |
| `lib/releases.ts` | `getLatestRelease(product)`: el mismo lector de `latest.yml` para los dos repos. La prueba cubre el instalador `nexus-one-*-setup.exe`. |
| `app/nexus-one/page.tsx` | La página nueva (§4). Entra en `app/sitemap.ts` y tiene `pageMetadata`. |
| `app/descargar/page.tsx` | Dos bloques, Nexus y Nexus One, cada uno con su versión, su botón y su «Para entrar» (§5). |
| Landing | Una franja antes de «Cómo se empieza» (§6). |
| Cabecera y pie | `NAV_LINKS` suma «Nexus One», antes de «Precios». |
| Formulario de acceso | Elegir producto (§7). |
| `lib/structured-data.ts` | Un segundo `SoftwareApplication` en `/nexus-one`. |
| Directivas | `00` §3 (cuatro repos), `01` §1 (el nombre), `02` (sección nueva), `03` §3, §7 y §8. |

## 4. `/nexus-one`

Título: «Nexus One». Descripción: «Nexus One es la versión general de Nexus:
cada proyecto habilita los módulos que necesita. Hoy, tareas, correos y
accesos, con el agente que conectas tú».

**Hero**

- h1: «Nexus One»
- Bajada: «La versión general de Nexus, para personas, familias y empresas.
  Cada proyecto tiene habilitados los módulos que necesita.»
- Botones: «Solicitar acceso» (a `/solicitar-acceso?producto=one`) y
  «Descargar para Windows» (a `/descargar#nexus-one`). Enlace: «Iniciar
  sesión» (a `ONE_APP_URL`).

**Cómo funciona** (tres puntos)

1. «Un proyecto para cada cosa» · «Una familia, un negocio o un equipo de
   trabajo. Cada proyecto tiene sus miembros, con rol de propietario,
   administrador o miembro.»
2. «Los módulos que hacen falta» · «Un proyecto nace sin módulos. Soporte
   habilita los que necesita, y se suman más a medida que existan.»
3. «Tu agente, con barandas» · «Conectas tu Claude u otro asistente
   compatible. Trabaja como un miembro más del proyecto y solo con los
   módulos habilitados.»

**Módulos de hoy** (tres tarjetas)

- **Tareas** · «Cada tarea tiene responsable, fecha límite, pasos y su
  conversación. El historial queda registrado.»
- **Correos** · «Vinculas tu cuenta de correo. El agente lee y propone
  correos; los envía una persona.»
- **Accesos** · «Las claves se cifran en tu computador. Al servidor solo
  llega lo cifrado, y el agente no tiene acceso a ellas.»

**Dónde se usa**

«En Windows, con notificaciones del sistema, y en el navegador. En el
celular, la web se instala como aplicación y envía avisos.»

**Cierre**

- h2: «Cómo se empieza»
- «Nexus One está en beta cerrada. Solicitas acceso, recibes un código de
  activación y creas tu proyecto. Para entrar a un proyecto que ya existe,
  pide una invitación a su propietario o a un administrador.»
- Botón: «Solicitar acceso».

**Qué se enseña de la app:** nada todavía. No hay arnés de capturas para
`nexus-one` ni réplica; una captura o una réplica se deciden después
(pregunta abierta 3).

## 5. `/descargar`

- h1: «Descargar para Windows»
- Bajada: «Los instaladores de la última versión. Una vez instalados, se
  actualizan automáticamente.»
- Bloque **Nexus** (`#nexus`): «Para agencias y corredores de seguros.» Lo
  de hoy, sin cambios: versión, botón y «Para entrar».
- Bloque **Nexus One** (`#nexus-one`): «Para personas, familias y
  empresas, con los módulos que necesita cada proyecto.» Versión, botón,
  respaldo a sus versiones publicadas si GitHub no responde y «Para entrar»:
  «Para crear un proyecto necesitas un código de activación, que puedes
  solicitar aquí. Para entrar a uno que ya existe, pide una invitación.»
- Lo común (el aviso del instalador sin firmar) se dice una vez.
- La metadata se generaliza: «Descarga los instaladores de Nexus y de Nexus
  One para Windows…».

## 6. La franja en la landing

Antes de `#empezar`, sobria, sin escena:

- h2: «¿No eres una agencia de seguros?»
- «Nexus One es la versión general de Nexus: tareas, correos y accesos para
  personas, familias y empresas, con los módulos que necesita cada
  proyecto.»
- Enlace: «Conocer Nexus One» → `/nexus-one`.

## 7. Formulario de acceso

- Primer campo: «Producto», dos opciones de radio. «Nexus, para agencias de
  seguros» (la de entrada) y «Nexus One». `?producto=one` la deja elegida.
- El segundo campo cambia su etiqueta: «Nombre de la agencia» o «Nombre del
  proyecto».
- La página deja de decir solo «agencia»: «Déjanos tu correo, el producto y
  el nombre de tu agencia o tu proyecto.»
- **Contrato** (`03` §8; el endpoint aún no existe): `POST
  <API_URL>/access-requests` con `{ email, product: "nexus" | "one",
  agencyName, website }`. `agencyName` conserva su nombre y guarda también el
  del proyecto, para no cambiar el contrato más de lo necesario.
- Esto modifica la decisión del 2026-11-10 («correo y nombre de la agencia,
  y nada más»): el producto es el único campo nuevo.

## 8. Decisiones del dueño (2026-11-27)

1. **El color.** El sitio sigue en medianoche y zafiro, también en
   `/nexus-one`; el violeta solo aparece en el icono de la app, en
   `/descargar` (`01` §4.1).
2. **Las solicitudes.** Al mismo endpoint de `nexus-app`, con `product`.
3. **La ruta.** `/nexus-one`.
4. **La imagen.** Solo texto por ahora; las capturas de `nexus-one`, después.

## 9. Lo que cambió al implementar

- En `/descargar` cada bloque lleva su «Lo que añade la aplicación
  instalada»; la frase de Nexus One se acortó a «Para personas, familias y
  empresas» para que los dos botones queden alineados.
- «Dónde se usa» quedó como párrafo al pie de «Los módulos de hoy».
- Con «Nexus One» en la navegación, la cabecera ya no cabía a 1024 px: la
  navegación completa aparece desde `xl` (1280 px) y por debajo va el menú.
- Después (2026-11-27, aprobado por el dueño): la cabecera queda con las
  páginas del sitio, «Nexus One», «Precios», «Manual» y «Descargar». Las
  anclas de la landing («Cómo trabaja», «Qué resuelve», «Qué incluye»,
  «Empezar») pasan solo al pie (`FOOTER_LINKS`), y la navegación completa
  vuelve a aparecer desde `lg` (1024 px).
