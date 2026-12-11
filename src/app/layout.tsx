import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { NavegacionPrincipal } from "@/components/navegacion-principal";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MotorSphere",
    template: "%s | MotorSphere",
  },
  description:
    "Demo para encontrar repuestos compatibles con los vehículos de una persona en El Salvador.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <a className="saltar-contenido" href="#contenido">
          Saltar al contenido
        </a>
        <header className="encabezado">
          <div className="contenedor encabezado-interior">
            <div className="encabezado-barra">
              <Link href="/" className="marca" aria-label="MotorSphere, inicio">
                <Image
                  src="/brand/motorsphere-wordmark.png"
                  alt="MotorSphere"
                  width={1086}
                  height={147}
                  priority
                />
              </Link>
              <p className="encabezado-contexto">
                <span className="indicador-monocromo" aria-hidden="true" />
                <span>Demo</span>
                <span aria-hidden="true">/</span>
                <span>El Salvador</span>
              </p>
            </div>
            <NavegacionPrincipal />
          </div>
        </header>
        <main id="contenido" className="contenedor">
          {children}
        </main>
        <footer className="pie">
          <div className="contenedor pie-interior">
            <span>MotorSphere</span>
            <span>Una iniciativa de Noosphere Group · El Salvador</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
