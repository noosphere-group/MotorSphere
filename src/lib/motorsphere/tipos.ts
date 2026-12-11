// Borrador del contrato de dominio: confirmar con el issue #8 antes de conectar la API real.

export type Vehiculo = {
  id: string;
  alias: string | null;
  marca: string;
  modelo: string;
  anio: number;
  motor: string | null;
  esDemo: boolean;
};

export type CodigoErrorServicio = "validacion" | "no_autorizado" | "red" | "desconocido";

export type ErrorServicio = {
  codigo: CodigoErrorServicio;
  mensaje: string;
};

export type Resultado<T> = { ok: true; datos: T } | { ok: false; error: ErrorServicio };
