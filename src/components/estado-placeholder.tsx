import Link from "next/link";
import type { ReactNode } from "react";

type EstadoPlaceholderProps = {
  titulo: string;
  children: ReactNode;
  enlace?: { href: string; texto: string };
};

export function EstadoPlaceholder({ titulo, children, enlace }: EstadoPlaceholderProps) {
  return (
    <section className="estado-panel">
      <p className="estado-codigo">ESTADO DEL DEMO · 00</p>
      <h2>{titulo}</h2>
      <p className="estado-descripcion">{children}</p>
      {enlace ? (
        <Link href={enlace.href} className="boton">
          <span>{enlace.texto}</span>
          <span aria-hidden="true">↗</span>
        </Link>
      ) : null}
    </section>
  );
}
