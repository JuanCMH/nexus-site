"use client";

import { RiCheckLine } from "@remixicon/react";
import { type FormEvent, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Status = "idle" | "sending" | "received" | "error" | "too-many";

/** Los dos productos a los que se pide acceso (docs/directives/03-reglas-sitio.md §8). */
type Product = "nexus" | "one";

const PRODUCTS: readonly {
  value: Product;
  label: string;
  nameLabel: string;
}[] = [
  {
    value: "nexus",
    label: "Nexus, para agencias de seguros",
    nameLabel: "Nombre de la agencia",
  },
  { value: "one", label: "Nexus One", nameLabel: "Nombre del proyecto" },
];

const MESSAGES: Record<"error" | "too-many", string> = {
  error:
    "No se pudo enviar la solicitud. Revisa tu conexión e inténtalo de nuevo.",
  "too-many":
    "Recibimos demasiadas solicitudes desde tu red. Inténtalo de nuevo en unos minutos.",
};

/**
 * El formulario de «Solicitar acceso». Envía al backend de `nexus-app`
 * (`POST <apiUrl>/access-requests`); el contrato está en
 * docs/directives/03-reglas-sitio.md §8. Sin `apiUrl` no finge: avisa que
 * las solicitudes aún no están abiertas.
 */
export function AccessRequestForm({ apiUrl }: { apiUrl: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [sentTo, setSentTo] = useState("");
  const [product, setProduct] = useState<Product>("nexus");

  // `/solicitar-acceso?producto=one` llega desde /nexus-one con Nexus One
  // elegido. Se lee al montar para que la página siga siendo estática.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("producto") === "one") {
      setProduct("one");
    }
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const agencyName = String(data.get("agencyName") ?? "").trim();
    // Campo trampa: una persona no lo ve; quien lo completa no es una persona.
    const website = String(data.get("website") ?? "");

    setStatus("sending");
    try {
      const response = await fetch(`${apiUrl}/access-requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // `agencyName` guarda también el nombre del proyecto de Nexus One.
        body: JSON.stringify({ email, product, agencyName, website }),
      });
      if (response.status === 429) return setStatus("too-many");
      if (!response.ok) return setStatus("error");
      setSentTo(email);
      setStatus("received");
    } catch {
      setStatus("error");
    }
  }

  if (status === "received") {
    return (
      <output className="block self-start rounded-lg border bg-card p-6">
        <span className="flex size-9 items-center justify-center rounded-xl border border-nexus-emerald/10 bg-nexus-emerald/10 text-nexus-emerald-text">
          <RiCheckLine className="size-5" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-lg font-medium tracking-tight">
          Recibimos tu solicitud
        </h2>
        <p className="mt-2 leading-relaxed text-muted-foreground">
          La revisamos y, si hay cupo en la beta, te escribimos a{" "}
          <span className="text-foreground">{sentTo}</span> con un código de
          activación.
        </p>
      </output>
    );
  }

  const unavailable = apiUrl === "";
  const sending = status === "sending";

  return (
    <form
      onSubmit={onSubmit}
      className="self-start rounded-lg border bg-card p-6"
    >
      <div className="grid gap-5">
        <fieldset className="grid gap-2">
          <legend className="mb-2 text-sm font-medium">Producto</legend>
          {PRODUCTS.map((option) => (
            <label
              key={option.value}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-md border px-3 text-sm has-checked:border-nexus-sapphire/40 has-checked:bg-nexus-sapphire/5 has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50"
            >
              <input
                type="radio"
                name="product"
                value={option.value}
                checked={product === option.value}
                onChange={() => setProduct(option.value)}
                className="size-4 accent-nexus-sapphire outline-none"
              />
              {option.label}
            </label>
          ))}
        </fieldset>
        <div className="grid gap-2">
          <Label htmlFor="access-email">Correo</Label>
          <Input
            id="access-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            className="h-11"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="access-agency">
            {PRODUCTS.find((option) => option.value === product)?.nameLabel}
          </Label>
          <Input
            id="access-agency"
            name="agencyName"
            type="text"
            autoComplete="organization"
            required
            maxLength={120}
            className="h-11"
          />
        </div>
        <div aria-hidden="true" className="hidden">
          <label htmlFor="access-website">No completes este campo</label>
          <input
            id="access-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
      </div>

      {status === "error" || status === "too-many" ? (
        <p role="alert" className="mt-5 text-sm text-destructive-text">
          {MESSAGES[status]}
        </p>
      ) : null}

      {unavailable ? (
        <p className="mt-5 rounded-md border border-nexus-amber/10 bg-nexus-amber/10 px-3 py-2 text-sm text-nexus-amber-text">
          Las solicitudes aún no están abiertas
        </p>
      ) : null}

      <Button
        type="submit"
        size="lg"
        disabled={unavailable || sending}
        className="mt-6 h-11 w-full"
      >
        {sending ? "Enviando la solicitud" : "Solicitar acceso"}
      </Button>
    </form>
  );
}
