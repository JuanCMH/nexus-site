/**
 * Las direcciones que el sitio enlaza. Todas salen del entorno y ninguna se
 * escribe a mano en un componente. El dominio es `n3xus.cloud`
 * (docs/directives/00-reglas-generales.md §3.1).
 */

const stripTrailingSlash = (url: string) => url.replace(/\/+$/, "");

/** El propio sitio: canónicas, sitemap y Open Graph. */
export const SITE_URL = stripTrailingSlash(
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
);

/**
 * La app web, publicada desde `nexus-app` 0.22.0: a ella lleva «Iniciar
 * sesión». Definida vacía, el sitio no enseña ese enlace.
 */
export const APP_URL = stripTrailingSlash(
  process.env.NEXT_PUBLIC_APP_URL ?? "https://app.n3xus.cloud",
);

/**
 * El backend de `nexus-app`, que recibe las solicitudes de acceso
 * (docs/directives/03-reglas-sitio.md §8). Vacía mientras el endpoint no
 * exista: el formulario lo dice en vez de fingir que envía.
 */
export const API_URL = stripTrailingSlash(
  process.env.NEXT_PUBLIC_API_URL ?? "",
);

/**
 * El repositorio público de GitHub donde se publican los instaladores.
 * La página de descarga lee de ahí la última versión
 * (docs/directives/03-reglas-sitio.md §5).
 */
export const RELEASES_REPO =
  process.env.NEXUS_RELEASES_REPO ?? "JuanCMH/nexus-app-releases";

/** Las versiones publicadas, para quien las quiere ver en GitHub. */
export const RELEASES_URL = `https://github.com/${RELEASES_REPO}/releases`;

/**
 * El archivo que describe la última publicación. Es el mismo que lee la app
 * instalada para actualizarse, y no pasa por la API de GitHub, cuyo límite
 * por dirección se agota en los servidores compartidos de Vercel.
 */
export const RELEASES_MANIFEST_URL = `${RELEASES_URL}/latest/download/latest.yml`;

/**
 * Nexus One, la versión general de Nexus, sale de su propio repo
 * (`nexus-one`): su web y sus instaladores son otros
 * (docs/directives/02-producto.md §10). Definida vacía, el sitio no enseña
 * su «Iniciar sesión».
 */
export const ONE_APP_URL = stripTrailingSlash(
  process.env.NEXT_PUBLIC_ONE_APP_URL ?? "https://one.n3xus.cloud",
);

export const ONE_DESCRIPTION =
  "Nexus One es la versión general de Nexus, para personas, familias y empresas: cada proyecto tiene habilitados los módulos que necesita. Hoy, tareas, correos y accesos, con el agente que conectas tú.";

/** El repositorio público con los instaladores de Nexus One. */
export const ONE_RELEASES_REPO =
  process.env.NEXUS_ONE_RELEASES_REPO ?? "JuanCMH/nexus-one-releases";

export const ONE_RELEASES_URL = `https://github.com/${ONE_RELEASES_REPO}/releases`;

export const ONE_RELEASES_MANIFEST_URL = `${ONE_RELEASES_URL}/latest/download/latest.yml`;

/**
 * La TRM oficial, que la Superintendencia Financiera publica en datos
 * abiertos. Se lee en el servidor para dar los precios también en pesos
 * (docs/directives/03-reglas-sitio.md §5.1). Llegan las tres más recientes
 * porque la del día siguiente se publica por adelantado.
 */
export const TRM_URL =
  "https://www.datos.gov.co/resource/32sa-8pi3.json?$order=vigenciadesde%20DESC&$limit=3";

/**
 * Los planes de Claude, que paga la agencia aparte. Se enlazan en vez de
 * copiar su precio (docs/directives/02-producto.md §7).
 */
export const CLAUDE_PLANS_URL = "https://claude.com/pricing";

export const SITE_NAME = "Nexus";

export const SITE_DESCRIPTION =
  "Clientes, pólizas, renovaciones y documentos de tu agencia de seguros en un solo registro. Conecta tu Claude: el agente propone, Nexus lo verifica y tu equipo decide qué revisa.";

/**
 * Soporte, a quien se pide cambiar, ampliar o cancelar un plan, los extras,
 * la implementación acompañada y el plan Corredora. Es el mismo correo que
 * enseña la app (`SUPPORT_EMAIL` en `nexus-app`). Provisional: se cambia aquí.
 * Nexus no es una persona: los textos remiten a soporte, nunca a «Nexus».
 */
export const SUPPORT_EMAIL =
  process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "proyectomainapp@gmail.com";
