# Precios: comerciales y portales de aseguradoras · Diseño

**Fecha:** 2026-11-26 · **Estado:** implementado. Cambio sobre
`2026-10-14-precios-design.md`. Las cifras las dio el dueño el 2026-11-26.

## Qué cambia en los planes

| Plan | Usuarios | Usuario adicional | Comerciales | Portales de aseguradoras |
|---|---|---|---|---|
| Independiente | 1 incluido, hasta 2 | USD 19 al mes (16 en anual); suma 1 correo vinculado | No incluye | 1 |
| Agencia | sin cambio (5, hasta 10) | sin cambio | 3 incluidos, hasta 5; USD 5 al mes cada adicional | 8; USD 10 al mes cada adicional |
| Agencia+ | sin cambio (15, hasta 25) | sin cambio | 10 incluidos, hasta 15; USD 5 al mes cada adicional | Todos los de la agencia |
| Corredora | sin cambio | sin cambio | A medida | Todos los de la agencia |

Decisiones del dueño:

- **El comercial es un tipo de usuario aparte**, con características que se
  definen después. No cuenta en los usuarios del plan.
- **Tope de Agencia:** 5 comerciales en total (3 incluidos y 2 adicionales).
- **Agencia+:** 10 comerciales incluidos, hasta 5 adicionales (propuesta
  aceptada).
- **Precio anual de los adicionales nuevos:** el mismo que el mensual (USD 5
  el comercial, USD 10 el portal).
- **SECOP II no cuenta** como portal de aseguradora.
- **Independiente** pasa a «Para el asesor que trabaja con una sola
  aseguradora» y admite 1 usuario adicional a USD 19.
- **Los comerciales se publican ya, sin marca de «próximamente»**, aunque la
  app todavía no los tiene (excepción anotada en `02` §6).

Corredora: «Todos los de la agencia» en portales y «A medida» en
comerciales, por coherencia con Agencia+ y con sus demás cifras a convenir.

## Textos

- Entradilla de `/precios`: «Desde el asesor que trabaja con una sola
  aseguradora hasta la corredora con áreas y decenas de usuarios. Todos los
  planes traen todas las funciones de Nexus; lo que cambia es el tamaño.»
- Tarjetas: dos filas nuevas, «Comerciales» y «Portales de aseguradoras»,
  después de «Usuario adicional».
- Pregunta «¿Qué cuenta como usuario?»: «Cada persona de tu equipo que
  entra a Nexus, salvo los comerciales, que se cuentan aparte. El agente no
  cuenta.»

## Pendiente

- `nexus-app/src/shared/billing/plans.ts` repite estas cifras y hoy no
  conoce ni los comerciales ni los límites de portales: hay que llevarlas
  allá, con sus límites y su cobro en el estado de cuenta.
- La pregunta «¿Qué pasa si llego al límite de mi plan?» habla de usuarios,
  correos y almacenamiento. Qué pasa al llegar al tope de comerciales o de
  portales no está acordado y no se escribe.
