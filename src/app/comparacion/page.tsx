import type { Metadata } from "next";
import { EstadoPlaceholder } from "@/components/estado-placeholder";

export const metadata: Metadata = {
  title: "Comparación",
};

export default function PaginaComparacion() {
  return (
    <div className="pagina">
      <header className="cabecera-pagina" aria-labelledby="titulo-comparacion">
        <p className="sobretitulo">03 — Ofertas</p>
        <h1 id="titulo-comparacion">Comparación de ofertas</h1>
        <p>Compara opciones por compatibilidad, precio, marca y fuente.</p>
      </header>

      <EstadoPlaceholder titulo="Aún no hay ofertas para comparar">
        Cuando busques una pieza, aquí verás las opciones con su fuente y fecha. Las ofertas de
        ejemplo siempre se marcarán como demo.
      </EstadoPlaceholder>
    </div>
  );
}
