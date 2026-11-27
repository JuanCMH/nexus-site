/** La cabecera: solo las páginas del sitio. Las secciones de la landing se alcanzan desde ella. */
export const NAV_LINKS = [
  { href: "/nexus-one", label: "Nexus One" },
  { href: "/precios", label: "Precios" },
  { href: "/manual", label: "Manual" },
  { href: "/descargar", label: "Descargar" },
] as const;

/** El pie: las secciones de la landing y, después, las mismas páginas de la cabecera. */
export const FOOTER_LINKS = [
  { href: "/#como-trabaja", label: "Cómo trabaja" },
  { href: "/#que-resuelve", label: "Qué resuelve" },
  { href: "/#modulos", label: "Qué incluye" },
  { href: "/#empezar", label: "Empezar" },
  ...NAV_LINKS,
] as const;
