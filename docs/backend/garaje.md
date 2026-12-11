# Garaje: perfiles y vehículos (backend)

Issue: #2. Migraciones en `supabase/migrations/`, pruebas en `supabase/tests/garaje_rls.sql`.

## Tablas

**profiles**: una fila por cuenta de `auth.users`. Se crea sola al registrarse (trigger `on_auth_user_created`). Campos: `id`, `display_name` (opcional), `created_at`, `updated_at`.

**vehicles**: vehículos de una cuenta. Campos:

| Concepto | Columna | Obligatorio | Validación |
|---|---|---|---|
| Marca | `make` | Sí | 1 a 60 caracteres |
| Modelo | `model` | Sí | 1 a 80 caracteres |
| Año | `model_year` | Sí | 1900 a 2100 |
| Motor | `engine` | No | 1 a 80 caracteres |
| Versión (trim) | `trim_level` | No | 1 a 80 caracteres |
| VIN | `vin` | No | Ver sección VIN |
| Alias | `alias` | No | 1 a 60 caracteres |
| Dueño | `user_id` | Sí | Por defecto `auth.uid()` |
| Timestamps | `created_at`, `updated_at` | Sí | `updated_at` lo actualiza un trigger |

## Seguridad (RLS)

- RLS habilitado en `profiles` y `vehicles`.
- El rol `anon` no tiene acceso a estas tablas.
- El rol `authenticated` solo ve y modifica filas propias (`auth.uid() = user_id`, o `auth.uid() = id` en perfiles).
- `user_id` no se puede cambiar desde el cliente ni asignar a otra cuenta.
- La service role key bypasea RLS: nunca debe llegar al navegador ni al repo.

## Tratamiento de VIN

- Es opcional.
- Se normaliza al guardar: mayúsculas, sin espacios ni guiones.
- Se acepta alfanumérico de 11 a 17 caracteres. El VIN ISO 3779 tiene 17, pero los vehículos anteriores a 1981 pueden tener formatos no estándar.
- No se valida el dígito verificador (posición 9). Queda pendiente.
- Es único por cuenta (índice parcial). La misma cuenta no puede repetirlo; cuentas distintas sí.
- Solo lo ve su dueño por RLS. No se usa en catálogos públicos ni se registra en logs de la aplicación.
- Enviarlo a un servicio externo de decodificación queda fuera de este issue. Requiere justificación en el issue o PR y aviso al usuario.

## Índices

- `vehicles_user_id_created_at_idx` sobre `(user_id, created_at desc)`: listado del garaje.
- `vehicles_user_id_vin_key` sobre `(user_id, vin)` donde `vin` no es nulo: unicidad del VIN por cuenta.

## Verificación local

```bash
supabase start      # levanta el stack local (requiere Docker)
supabase db reset   # aplica las migraciones desde una base limpia
supabase test db    # ejecuta las pruebas pgTAP de RLS y validaciones
```

## Supuestos y preguntas abiertas

- Los identificadores SQL están en inglés (`make`, `model_year`, etc.). Si el contrato del issue #8 pide nombres en español, la capa de servicio hace el mapeo.
- La selección activa de vehículo no está en este modelo. Falta decidir si se guarda en el servidor (por ejemplo `profiles.active_vehicle_id`) o en el cliente (issues #3 y #8).
- El rango de año (1900 a 2100) es fijo. La UI debería limitar el año a actual + 1.
- Ningún proyecto remoto de Supabase está enlazado. El despliegue y la confirmación de email (`enable_confirmations` está en `false` en la configuración local) quedan para el issue #7.
