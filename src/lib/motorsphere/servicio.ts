import { fixturesDemo } from "./fixtures";
import type { Resultado, Vehiculo } from "./tipos";

export interface ServicioMotorSphere {
  listarVehiculos(): Promise<Resultado<Vehiculo[]>>;
}

export function obtenerServicio(): ServicioMotorSphere {
  const fuente = process.env.NEXT_PUBLIC_DATA_SOURCE ?? "demo";

  if (fuente === "demo") {
    return fixturesDemo;
  }

  throw new Error(
    `NEXT_PUBLIC_DATA_SOURCE="${fuente}" no es válido. Valores soportados: "demo".`,
  );
}
