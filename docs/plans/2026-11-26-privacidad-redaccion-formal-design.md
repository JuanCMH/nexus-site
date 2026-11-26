# Política de privacidad, versión 3: redacción formal · Diseño

**Fecha:** 2026-11-26 · **Estado:** implementado, pendiente de aprobar el
texto final. Lo pidió el dueño: la política debe ser más profesional y más
formal («Nexus es propiedad de…», no «Nexus es de…»).

## Qué decidió el dueño (2026-11-26)

- **Trato:** tercera persona, con el registro del Acuerdo de uso: términos
  definidos («MAIN», «el titular»), verbos de documento legal («se
  almacena», «informará») y cifras en letras y números («diez (10) días
  hábiles»). Se anota como excepción al tuteo en `01` §6.
- **Versión:** sube a la 3; rige desde el día en que se publica. Si la
  publicación no es el 2026-11-26, se cambia `PRIVACY_POLICY.effectiveDate`
  en `lib/legal.ts` antes del despliegue.
- **Título:** «Política de privacidad y tratamiento de datos personales».
  Mantiene «privacidad», que es lo que pide el directorio de conectores, y
  suma el término de la ley colombiana.
- **Contenido mínimo del Decreto 1377 de 2013, art. 13:** se agregan el
  teléfono del responsable (+57 319 719 1842, dado por el dueño) y la
  vigencia de las bases de datos, tomada del Acuerdo de uso (cláusula 5.5:
  treinta días calendario tras la suspensión o la terminación).

## Qué cambia respecto a la versión 2

- Secciones numeradas (1 a 14) con títulos de documento legal:
  «Responsable del tratamiento», «Ámbito de aplicación», «Finalidades del
  tratamiento», «Almacenamiento y transferencia internacional», «Medidas de
  seguridad», «Conservación y vigencia de las bases de datos», «Derechos de
  los titulares», «Procedimiento para consultas y reclamos»,
  «Modificaciones».
- Los derechos del titular pasan de una frase a una lista, y el
  procedimiento para ejercerlos queda en su propia sección.
- Se cita también el Decreto 1377 de 2013, compilado en el Decreto 1074 de
  2015.
- Lo demás son los mismos hechos con otra redacción: no se agregan
  plazos, compromisos ni proveedores.

## Lo que queda abierto

- La revisión legal que recomienda `00` §7 sigue pendiente.
- La vigencia de las bases se escribió para los datos de cada agencia. La
  de las cuentas de usuario fuera de una agencia no está acordada y no se
  afirma.
