import type { Metadata } from "next";
import { EstadoPlaceholder } from "@/components/estado-placeholder";

export const metadata: Metadata = {
  title: "Buscar pieza",
};

export default function PaginaBuscar() {
  return (
    <div className="pagina">
      <header className="cabecera-pagina" aria-labelledby="titulo-buscar">
        <p className="sobretitulo">02 — Catálogo</p>
        <h1 id="titulo-buscar">Buscar pieza</h1>
        <p>Busca repuestos para el vehículo que tengas seleccionado.</p>
      </header>

      <EstadoPlaceholder
        titulo="Búsqueda de piezas en preparación"
        enlace={{ href: "/garaje", texto: "Ver vehículos de ejemplo" }}
      >
        La búsqueda usará los datos del vehículo elegido. La selección activa y la búsqueda del
        catálogo aún no están disponibles en esta versión del demo.
      </EstadoPlaceholder>
    </div>
  );
}
