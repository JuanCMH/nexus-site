import type { Metadata } from "next";
import {
  AccessLink,
  ProductDownload,
} from "@/components/descargar/product-download";
import { JsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { getLatestRelease } from "@/lib/releases";
import { APP_URL, ONE_APP_URL } from "@/lib/site";
import { softwareApplication } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Descargar para Windows",
  description:
    "Descarga los instaladores de la última versión de Nexus y de Nexus One para Windows. Una vez instalados, se actualizan automáticamente.",
  ...pageMetadata("/descargar"),
};

// El diseño y los textos: docs/plans/2026-10-13-descargar-design.md y, con
// Nexus One, docs/plans/2026-11-27-nexus-one-design.md §5.
export default async function DownloadPage() {
  // La misma lectura que hace el bloque de Nexus: Next la sirve de su caché.
  const release = await getLatestRelease("nexus");

  return (
    <div className="relative overflow-hidden">
      <JsonLd data={softwareApplication(release)} />
      <div
        aria-hidden="true"
        className="stage-glow pointer-events-none absolute inset-x-0 top-0 h-96"
      />
      <div className="relative mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-medium tracking-tight text-balance md:text-4xl">
            Descargar para Windows
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Los instaladores de la última versión. Una vez instalados, se
            actualizan automáticamente.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:mt-12 md:grid-cols-2">
          <ProductDownload
            product="nexus"
            name="Nexus"
            icon="/brand/nexus-app-icon-256.png"
            audience="Para agencias y corredores de seguros"
            webUrl={APP_URL}
            desktop="Una copia de tus documentos en una carpeta del computador, las notificaciones de Windows y el arranque con el equipo. Los datos son los mismos que ves en el navegador."
            access={
              <>
                Nexus está en beta cerrada. Para crear una agencia necesitas un
                código de activación, que puedes <AccessLink product="nexus" />.
                Para entrar a una que ya existe, pide a tu agencia su código de
                invitación.
              </>
            }
          />
          <ProductDownload
            product="one"
            name="Nexus One"
            icon="/brand/nexus-one-icon-256.png"
            audience="Para personas, familias y empresas"
            webUrl={ONE_APP_URL}
            desktop="Las notificaciones de Windows y el arranque con el computador. Los datos son los mismos que ves en el navegador."
            access={
              <>
                Nexus One está en beta cerrada. Para crear un proyecto necesitas
                un código de activación, que puedes <AccessLink product="one" />
                . Para entrar a uno que ya existe, pide una invitación a su
                propietario o a un administrador.
              </>
            }
          />
        </div>

        <dl className="mt-10 max-w-2xl border-y border-border/60">
          <div className="py-5">
            <dt className="font-medium">Al abrir el instalador</dt>
            <dd className="mt-2 leading-relaxed text-muted-foreground">
              Los instaladores aún no están firmados, y por eso Windows muestra
              un aviso antes de abrirlos. Haz clic en «Más información» y luego
              en «Ejecutar de todas formas».
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
