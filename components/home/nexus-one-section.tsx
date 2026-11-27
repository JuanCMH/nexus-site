import { RiArrowRightLine } from "@remixicon/react";
import Link from "next/link";

// La franja que lleva a /nexus-one, sobria y sin escena
// (docs/plans/2026-11-27-nexus-one-design.md §6).
export function NexusOneSection() {
  return (
    <section aria-labelledby="nexus-one-titulo" className="border-t">
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 py-12 md:grid-cols-12 md:items-center md:gap-8 md:py-16">
        <div className="md:col-span-8">
          <h2
            id="nexus-one-titulo"
            className="text-xl font-medium tracking-tight text-balance md:text-2xl"
          >
            ¿No eres una agencia de seguros?
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Nexus One es la versión general de Nexus: tareas, correos y accesos
            para personas, familias y empresas, con los módulos que necesita
            cada proyecto.
          </p>
        </div>
        <div className="md:col-span-4 md:justify-self-end">
          <Link
            href="/nexus-one"
            className="inline-flex items-center gap-2 rounded-sm font-medium text-nexus-sapphire-text underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            Conocer Nexus One
            <RiArrowRightLine aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
