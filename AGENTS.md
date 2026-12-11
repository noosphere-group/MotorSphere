# MotorSphere — instrucciones para agentes

MotorSphere es un demo para ayudar a encontrar repuestos compatibles con los vehículos de una persona en El Salvador. El usuario podrá registrar varios vehículos, elegir uno, identificar una pieza con apoyo de manuales/catálogos y comparar opciones locales por compatibilidad, precio, marca y calidad.

## Reglas de trabajo
- Antes de cambiar código, revisa este archivo, el README, issues relacionados y el estado actual del repo.
- Trabaja solo en el alcance del issue asignado. Si falta información, deja una pregunta o documenta una suposición pequeña en el PR.
- Cada PR debe enlazar su issue, resumir el cambio y explicar cómo se verificó. No hagas merge; la persona revisora decide.
- No inventes compatibilidad, disponibilidad, precio, calidad ni especificaciones. Conserva fuente, URL y fecha de consulta; marca los datos desconocidos como desconocidos.
- No afirmes integración real con un proveedor si solo hay datos de demo. Mantén adaptadores y datos de prueba claramente identificados.
- No automatices extracción de sitios que prohíban el scraping o requieran controles de acceso. Prioriza APIs, catálogos autorizados y enlaces al proveedor; registra límites y errores.
- Mantén secretos fuera del código, commits, issues y logs. Usa variables de entorno y archivos de ejemplo sin valores reales.
- Supabase es el backend previsto: cambios de esquema mediante migraciones versionadas; aplica RLS a datos de usuario y nunca expongas la service role key al navegador.
- Diseña el frontend para Vercel y el backend para Supabase. No agregues servicios externos sin justificarlo en el issue/PR.
- La compatibilidad debe tomar en cuenta los datos disponibles del vehículo (marca, modelo, año, motor/VIN cuando corresponda) y mostrar incertidumbre; no uses solo coincidencia textual.
- Mantén la interfaz en español para el demo y accesible en móvil.
- No añadas dependencias o pruebas fuera del alcance del issue sin explicar por qué.