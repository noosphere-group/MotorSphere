import Image from "next/image";
import Link from "next/link";
import { EtiquetaDemo } from "@/components/etiqueta-demo";

const pasos = [
  {
    numero: "01",
    href: "/garaje",
    titulo: "Empieza por tu vehículo",
    descripcion: "Consulta los vehículos de ejemplo guardados en el garaje.",
    accion: "Abrir garaje",
  },
  {
    numero: "02",
    href: "/buscar",
    titulo: "Identifica la pieza",
    descripcion: "La búsqueda se conectará al vehículo elegido y a sus datos disponibles.",
    accion: "Ver búsqueda",
  },
  {
    numero: "03",
    href: "/comparacion",
    titulo: "Compara con contexto",
    descripcion: "Revisa opciones, su procedencia y la fecha de consulta.",
    accion: "Ver comparación",
  },
];

export default function PaginaInicio() {
  return (
    <div className="pagina pagina-inicio">
      <section className="portada" aria-labelledby="titulo-inicio">
        <div className="portada-contenido">
          <p className="sobretitulo">Herramienta de búsqueda · SV</p>
          <h1 id="titulo-inicio">
            El repuesto
            <br />
            correcto empieza
            <br />
            <span>por tu vehículo.</span>
          </h1>
          <p className="portada-descripcion">
            Guarda tus vehículos. Identifica la pieza que necesitas. Compara opciones con su
            origen visible.
          </p>
          <div className="portada-acciones">
            <Link href="/garaje" className="boton boton-principal">
              <span>Explorar el demo</span>
              <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/buscar" className="enlace-secundario">
              Ver cómo funciona <span aria-hidden="true">↓</span>
            </Link>
          </div>
        </div>

        <figure className="portada-marca">
          <div className="marca-plano">
            <Image
              src="/brand/motorsphere-logo.png"
              alt="Emblema MotorSphere de Noosphere Group"
              width={1086}
              height={597}
              priority
              sizes="(max-width: 800px) 80vw, 420px"
            />
          </div>
          <figcaption className="marca-plano-pie">
            <span>MS / 001</span>
            <span>Repuestos · El Salvador</span>
          </figcaption>
        </figure>
      </section>

      <aside className="aviso-demo" aria-label="Aviso sobre los datos de demostración">
        <span className="aviso-tipo">Aviso</span>
        <p>
          Esta versión utiliza datos de ejemplo. No representa cotizaciones, disponibilidad ni
          compatibilidad verificadas.
        </p>
        <EtiquetaDemo />
      </aside>

      <section className="recorrido" aria-labelledby="titulo-recorrido">
        <header className="recorrido-cabecera">
          <p className="sobretitulo">01 — Recorrido</p>
          <h2 id="titulo-recorrido">Del garaje a la pieza.</h2>
        </header>
        <ol className="lista-pasos">
          {pasos.map((paso) => (
            <li key={paso.numero}>
              <Link href={paso.href} className="paso-enlace">
                <span className="paso-numero">{paso.numero}</span>
                <span className="paso-contenido">
                  <span className="paso-titulo">{paso.titulo}</span>
                  <span className="paso-descripcion">{paso.descripcion}</span>
                </span>
                <span className="paso-accion">
                  {paso.accion} <span aria-hidden="true">↗</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
