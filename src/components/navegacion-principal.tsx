"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const enlaces = [
  { href: "/", texto: "Inicio" },
  { href: "/garaje", texto: "Garaje" },
  { href: "/buscar", texto: "Buscar pieza" },
  { href: "/comparacion", texto: "Comparación" },
];

export function NavegacionPrincipal() {
  const ruta = usePathname();

  return (
    <nav aria-label="Principal" className="navegacion">
      {enlaces.map((enlace, indice) => {
        const activo = enlace.href === "/" ? ruta === "/" : ruta.startsWith(enlace.href);

        return (
          <Link
            key={enlace.href}
            href={enlace.href}
            className="navegacion-enlace"
            aria-current={activo ? "page" : undefined}
          >
            <span className="navegacion-numero" aria-hidden="true">
              {String(indice + 1).padStart(2, "0")}
            </span>
            <span>{enlace.texto}</span>
          </Link>
        );
      })}
    </nav>
  );
}
