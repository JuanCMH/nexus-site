import { RiDownload2Line } from "@remixicon/react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  formatInstallerSize,
  formatReleaseDate,
  getLatestRelease,
  type Product,
  releasesUrl,
} from "@/lib/releases";

export const linkClassName =
  "rounded-sm text-nexus-sapphire-text underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50";

/**
 * Un producto en /descargar: su icono, su última versión y cómo se entra.
 * El icono es el de la app, el único lugar del sitio donde aparece el
 * violeta de Nexus One (docs/plans/2026-11-27-nexus-one-design.md §8).
 */
export async function ProductDownload({
  product,
  name,
  icon,
  audience,
  webUrl,
  access,
  desktop,
}: {
  product: Product;
  name: string;
  icon: string;
  audience: string;
  webUrl: string;
  access: ReactNode;
  /** Lo que la app instalada añade a la web. */
  desktop: string;
}) {
  const release = await getLatestRelease(product);
  const id = product === "one" ? "nexus-one" : "nexus";

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="scroll-mt-20 rounded-lg border bg-card p-6 md:p-8"
    >
      <div className="flex items-center gap-4">
        <Image
          src={icon}
          alt=""
          width={48}
          height={48}
          className="size-12 rounded-xl"
        />
        <div>
          <h2
            id={`${id}-titulo`}
            className="text-xl font-medium tracking-tight"
          >
            {name}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {audience}
          </p>
        </div>
      </div>

      {release ? (
        <div className="mt-8">
          <Button asChild size="lg" className="h-11">
            <a href={release.installerUrl}>
              <RiDownload2Line aria-hidden="true" />
              Descargar {name} para Windows
            </a>
          </Button>
          <p className="mt-4 text-sm text-muted-foreground tabular-nums">
            Versión {release.version} · publicada el{" "}
            {formatReleaseDate(release.publishedAt)} ·{" "}
            {formatInstallerSize(release.installerBytes)}
          </p>
        </div>
      ) : (
        <div className="mt-8">
          <Button asChild size="lg" className="h-11">
            <a href={releasesUrl(product)}>Ver las versiones publicadas</a>
          </Button>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            No pudimos consultar la última versión. En esa página está el
            instalador más reciente: el archivo que termina en «setup.exe».
          </p>
        </div>
      )}

      <dl className="mt-8 divide-y divide-border/60 border-t border-border/60">
        <div className="pt-5 pb-5">
          <dt className="font-medium">Para entrar</dt>
          <dd className="mt-2 leading-relaxed text-muted-foreground">
            {access}
          </dd>
        </div>
        <div className="py-5">
          <dt className="font-medium">Lo que añade la aplicación instalada</dt>
          <dd className="mt-2 leading-relaxed text-muted-foreground">
            {desktop}
          </dd>
        </div>
        {webUrl ? (
          <div className="pt-5">
            <dt className="font-medium">Sin instalar nada</dt>
            <dd className="mt-2 leading-relaxed text-muted-foreground">
              <a href={webUrl} className={linkClassName}>
                Entra a {name} desde el navegador
              </a>
            </dd>
          </div>
        ) : null}
      </dl>
    </section>
  );
}

/** El enlace al formulario, con el producto ya elegido. */
export function AccessLink({ product }: { product: Product }) {
  return (
    <Link
      href={
        product === "one"
          ? "/solicitar-acceso?producto=one"
          : "/solicitar-acceso"
      }
      className={linkClassName}
    >
      solicitar aquí
    </Link>
  );
}
