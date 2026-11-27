import { RiMailLine, RiSafe2Line, RiTaskLine } from "@remixicon/react";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { getLatestRelease } from "@/lib/releases";
import { ONE_APP_URL, ONE_DESCRIPTION } from "@/lib/site";
import { oneSoftwareApplication } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Nexus One",
  description: ONE_DESCRIPTION,
  ...pageMetadata("/nexus-one"),
};

const linkClassName =
  "rounded-sm text-nexus-sapphire-text underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50";

const ACCESS_HREF = "/solicitar-acceso?producto=one";

// Los textos salen de docs/directives/02-producto.md §10 (nexus-one 0.1.2).
const HOW_IT_WORKS = [
  {
    title: "Un proyecto para cada cosa",
    detail:
      "Una familia, un negocio o un equipo de trabajo. Cada proyecto tiene sus miembros, con rol de propietario, administrador o miembro.",
  },
  {
    title: "Los módulos que hacen falta",
    detail:
      "Un proyecto nace sin módulos. Soporte habilita los que necesita, y se suman más a medida que existan.",
  },
  {
    title: "Tu agente, con barandas",
    detail:
      "Conectas tu Claude u otro asistente compatible. Trabaja como un miembro más del proyecto y solo con los módulos habilitados.",
  },
] as const;

const MODULES = [
  {
    name: "Tareas",
    detail:
      "Cada tarea tiene responsable, fecha límite, pasos y su conversación. El historial queda registrado.",
    icon: RiTaskLine,
  },
  {
    name: "Correos",
    detail:
      "Vinculas tu cuenta de correo. El agente lee y propone correos; los envía una persona.",
    icon: RiMailLine,
  },
  {
    name: "Accesos",
    detail:
      "Las claves se cifran en tu computador. Al servidor solo llega lo cifrado, y el agente no tiene acceso a ellas.",
    icon: RiSafe2Line,
  },
] as const;

// El diseño y los textos: docs/plans/2026-11-27-nexus-one-design.md §4.
export default async function NexusOnePage() {
  const release = await getLatestRelease("one");

  return (
    <>
      <JsonLd data={oneSoftwareApplication(release)} />

      <section
        aria-labelledby="one-titulo"
        className="relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="stage-grid pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="stage-glow pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto w-full max-w-6xl px-6 pt-20 pb-16 md:pt-28 md:pb-24">
          <h1
            id="one-titulo"
            className="text-5xl font-medium tracking-tight text-balance md:text-7xl"
          >
            Nexus One
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            La versión general de Nexus, para personas, familias y empresas.
            Cada proyecto tiene habilitados los módulos que necesita.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="h-11">
              <Link href={ACCESS_HREF}>Solicitar acceso</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-11">
              <Link href="/descargar#nexus-one">Descargar para Windows</Link>
            </Button>
          </div>
          {ONE_APP_URL ? (
            <p className="mt-6 text-sm text-muted-foreground">
              ¿Ya tienes un proyecto en Nexus One?{" "}
              <a href={ONE_APP_URL} className={linkClassName}>
                Inicia sesión
              </a>
            </p>
          ) : null}
        </div>
      </section>

      <section aria-labelledby="como-funciona-titulo" className="border-t">
        <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
          <h2
            id="como-funciona-titulo"
            className="text-2xl font-medium tracking-tight text-balance md:text-4xl"
          >
            Cómo funciona
          </h2>
          <ol className="mt-10 grid gap-x-8 md:mt-12 md:grid-cols-3">
            {HOW_IT_WORKS.map((item, index) => (
              <li key={item.title} className="border-t border-border/60 py-5">
                <span className="font-mono text-sm text-muted-foreground tabular-nums">
                  {index + 1}
                </span>
                <h3 className="mt-2 text-lg font-medium tracking-tight text-balance">
                  {item.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="modulos-one-titulo" className="border-t">
        <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
          <div className="max-w-2xl">
            <h2
              id="modulos-one-titulo"
              className="text-2xl font-medium tracking-tight text-balance md:text-4xl"
            >
              Los módulos de hoy
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Tres, con los nombres que vas a ver al abrir la app.
            </p>
          </div>
          <ul className="mt-10 grid gap-6 md:mt-12 md:grid-cols-3">
            {MODULES.map((module) => (
              <li key={module.name} className="rounded-lg border bg-card p-6">
                <span className="flex size-9 items-center justify-center rounded-xl border border-nexus-sapphire/10 bg-nexus-sapphire/10 text-nexus-sapphire-text">
                  <module.icon aria-hidden="true" className="size-4" />
                </span>
                <h3 className="mt-4 font-medium">{module.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {module.detail}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-2xl leading-relaxed text-muted-foreground">
            En Windows, con notificaciones del sistema, y en el navegador. En el
            celular, la web se instala como aplicación y envía avisos.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="empezar-one-titulo"
        className="relative overflow-hidden border-t"
      >
        <div
          aria-hidden="true"
          className="stage-glow pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
          <div className="max-w-2xl">
            <h2
              id="empezar-one-titulo"
              className="text-2xl font-medium tracking-tight text-balance md:text-4xl"
            >
              Cómo se empieza
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Nexus One está en beta cerrada. Solicitas acceso, recibes un
              código de activación y creas tu proyecto. Para entrar a un
              proyecto que ya existe, pide una invitación a su propietario o a
              un administrador.
            </p>
          </div>
          <div className="mt-8">
            <Button asChild size="lg" className="h-11">
              <Link href={ACCESS_HREF}>Solicitar acceso</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
