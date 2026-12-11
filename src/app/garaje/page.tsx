import type { Metadata } from "next";
import { EtiquetaDemo } from "@/components/etiqueta-demo";
import { EstadoPlaceholder } from "@/components/estado-placeholder";
import { obtenerServicio } from "@/lib/motorsphere/servicio";

export const metadata: Metadata = {
  title: "Garaje",
};

export default async function PaginaGaraje() {
  const resultado = await obtenerServicio().listarVehiculos();

  return (
    <div className="pagina">
      <header className="cabecera-pagina" aria-labelledby="titulo-garaje">
        <p className="sobretitulo">01 — Vehículos</p>
        <h1 id="titulo-garaje">Garaje</h1>
        <p>Vehículos de ejemplo. El registro y la selección se implementarán en la siguiente etapa.</p>
      </header>

      {!resultado.ok ? (
        <EstadoPlaceholder titulo="No pudimos cargar tu garaje">
          {resultado.error.mensaje}
        </EstadoPlaceholder>
      ) : resultado.datos.length === 0 ? (
        <EstadoPlaceholder titulo="Aún no tienes vehículos">
          Cuando esté disponible el registro, podrás agregar tus vehículos aquí.
        </EstadoPlaceholder>
      ) : (
        <>
          <p className="contador-lista">
            {String(resultado.datos.length).padStart(2, "0")} vehículos · datos de ejemplo
          </p>
          <ul className="lista-vehiculos">
            {resultado.datos.map((vehiculo, indice) => (
              <li key={vehiculo.id} className="vehiculo">
                <span className="vehiculo-indice" aria-hidden="true">
                  {String(indice + 1).padStart(2, "0")}
                </span>
                <div className="vehiculo-detalle">
                  <p className="vehiculo-tipo">Vehículo de demo</p>
                  <h2>
                    {vehiculo.marca} <span>{vehiculo.modelo}</span>
                  </h2>
                  <dl className="vehiculo-datos">
                    <div>
                      <dt>Año</dt>
                      <dd>{vehiculo.anio}</dd>
                    </div>
                    <div>
                      <dt>Motor</dt>
                      <dd>{vehiculo.motor ?? "No indicado"}</dd>
                    </div>
                    {vehiculo.alias ? (
                      <div>
                        <dt>Alias</dt>
                        <dd>{vehiculo.alias}</dd>
                      </div>
                    ) : null}
                  </dl>
                </div>
                {vehiculo.esDemo ? <EtiquetaDemo /> : null}
              </li>
            ))}
          </ul>
        </>
      )}

      <p className="nota">
        Próximamente: alta, edición y selección del vehículo activo. Los datos no son
        especificaciones verificadas.
      </p>
    </div>
  );
}
