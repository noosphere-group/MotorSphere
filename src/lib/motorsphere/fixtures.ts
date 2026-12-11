import type { ServicioMotorSphere } from "./servicio";
import type { Vehiculo } from "./tipos";

// Datos de ejemplo: no son vehículos reales ni especificaciones verificadas.
const vehiculosDemo: Vehiculo[] = [
  {
    id: "demo-vehiculo-1",
    alias: "Carro de diario",
    marca: "Toyota",
    modelo: "Corolla",
    anio: 2008,
    motor: null,
    esDemo: true,
  },
  {
    id: "demo-vehiculo-2",
    alias: null,
    marca: "Nissan",
    modelo: "Versa",
    anio: 2015,
    motor: null,
    esDemo: true,
  },
];

export const fixturesDemo: ServicioMotorSphere = {
  async listarVehiculos() {
    return { ok: true, datos: vehiculosDemo };
  },
};
