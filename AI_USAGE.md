# AI_USAGE — PUNO NEXUS

Registro del uso de inteligencia artificial durante el concurso de Vibe Coding
(temática: Transporte en la región Puno, Perú · 27/11/2026 · 13:30–16:00 UTC-5).

## Inteligencias artificiales utilizadas

| IA | Uso |
|---|---|
| Claude Code (app de escritorio, modelo Claude Opus 5.5) | Implementación completa dentro del horario: motor de grafos, dataset, esquema SQL, RLS, RPC, interfaz, pruebas, despliegue y documentación. |
| ChatGPT (usado por el participante, fuera de Claude Code) | Ideación y redacción del prompt maestro. *Claude Code no tiene acceso a esas conversaciones; ver «Prompts de ideación».* |

## Skills utilizadas (Claude Code)

| Skill | Propósito real |
|---|---|
| `frontend-design:frontend-design` | Definir la dirección visual antes de programar: paleta «tinta del Altiplano / totora / lago / ámbar / rojo», tipografías Space Grotesk + Inter y el código de trazos por modalidad (sólido vial, guion lacustre, punteado peatonal) reutilizado en mapa, leyenda, desglose y la cinta «tejida» de la cabecera. |
| `superpowers:using-superpowers` | Cargada automáticamente al inicio de la sesión (marco de uso de skills). |

## MCP y herramientas utilizadas

| Herramienta | Propósito real |
|---|---|
| Supabase MCP | `list_projects`/`list_tables` para inspeccionar el proyecto autorizado (se respetó la tabla ajena `test_tasks`), `get_publishable_keys`, `apply_migration` (3 migraciones), `execute_sql` (prueba RLS revertida y consultas de verificación), `get_advisors` (seguridad). |
| Navegador integrado de Claude (Claude Browser) | Revisión visual de producción y de la vista móvil 375×812; detectó problemas de encuadre del mapa y exceso de etiquetas en móvil que se corrigieron. |
| GitHub CLI (`gh`) | Creación del repositorio público `puno-nexus` y push. |
| Vercel CLI | Despliegues de producción (`vercel deploy --prod`). |
| Playwright (`@playwright/test`) | 4 flujos E2E públicos. |
| Vitest | 24 pruebas unitarias del motor y escenarios. |
| Git | Commits incrementales dentro del horario. |

No se usaron: Context7 (requería autorización OAuth y no fue necesario), Netlify (Vercel funcionó), subagentes.

## Historial cronológico de prompts

### Prompt 1 — 14:27 (hora Perú)

Prompt maestro íntegro: ver [`PROMPT_MAESTRO.md`](PROMPT_MAESTRO.md).

### Prompt 2 — 14:27 (mensaje de arranque enviado a Claude Code)

```
Lee íntegramente el archivo PROMPT_MAESTRO.md ubicado en el directorio actual.

Ejecuta sus instrucciones y comienza inmediatamente el desarrollo de PUNO NEXUS.

Verifica la hora real y adapta el alcance al tiempo disponible hasta las 16:00.

Utiliza eficientemente los MCP, skills y créditos disponibles. Prioriza la implementación sobre la planificación.

Trabaja autónomamente y solicita mi intervención únicamente ante bloqueos indispensables.

Implementa, prueba, documenta, despliega y verifica el producto. Mantén actualizado AI_USAGE.md y realiza commits incrementales auténticos.

Comienza ahora.
```

### Interacción 3 — ~14:41 (respuesta del participante a una pregunta de Claude Code)

Claude Code preguntó cómo proceder porque el clasificador de permisos bloqueó la creación del repositorio público.
Respuesta seleccionada por el participante: **«Reintenta tú»** (autoriza a Claude a crear el repositorio público `puno-nexus` y hacer push).

### Interacción 4 — ~14:53 (respuesta del participante sobre las cuentas de demostración)

```
Intenté registrar una cuenta desde https://puno-nexus.vercel.app/acceso.

Recibí correctamente el correo de confirmación de Supabase, pero al pulsar el enlace me redirige a localhost:3000 y aparece el error:

error=access_denied
error_code=otp_expired
error_description=Email link is invalid or has expired

Corrige la configuración de Supabase Auth:

- Site URL: https://puno-nexus.vercel.app
- Configura las Redirect URLs de producción correspondientes.
- Verifica emailRedirectTo durante el registro.
- Comprueba si la cuenta ya fue confirmada.
- Permite reenviar el correo de confirmación si es necesario.
- Verifica el flujo completo de registro, confirmación e inicio de sesión en producción.

Utiliza Supabase MCP si dispone de los permisos necesarios. Si necesitas que modifique alguna configuración manualmente, indícame exactamente dónde.

No desactives la seguridad ni la confirmación de correo como solución rápida.

Continúa con las demás tareas mientras resolvemos este problema.
```

Diagnóstico de Claude Code: la cuenta sí quedó confirmada (`email_confirmed_at` registrado); `otp_expired` correspondía a un
segundo uso del enlace y la redirección a `localhost:3000` a la *Site URL* por defecto. Supabase MCP no permite modificar la
configuración de Auth, por lo que se dieron al participante los pasos exactos del panel. En la app se añadió reenvío del correo de
confirmación y un mensaje claro cuando el enlace llega con error.

### Prompt 5 — ~15:17 (participante)

```
Ya configuré correctamente la Site URL y las Redirect URLs de Supabase.
Debido al error email rate limit exceeded, creé manualmente la cuenta administrativa desde Authentication → Users, con Auto confirm user activado.
Ya comprobé que puedo iniciar sesión correctamente con esta nueva cuenta.
Su UUID es:
aada46b6-c032-402e-9b54-fd3b3487ff9a
Mi compañero también se registró e inició sesión correctamente con su cuenta ciudadana.
Procede con lo siguiente:

1. Verifica el UUID indicado y asigna el rol administrativo exclusivamente a esa cuenta.
2. Configura su nombre visible como Admin Demo.
3. Verifica el perfil y las políticas RLS correspondientes.
4. Completa las pruebas del flujo ciudadano → reporte → validación administrativa → recálculo de rutas → resolución.
5. Añade el botón para mostrar y ocultar contraseña en registro e inicio de sesión.
6. Traduce los errores de autenticación al español, incluyendo email rate limit exceeded.
7. Evita solicitudes duplicadas al enviar formularios.
8. Implementa recuperación de contraseña si el tiempo lo permite.
9. Actualiza la documentación y AI_USAGE.md.
10. Realiza los commits correspondientes, despliega y verifica en producción.

No desactives la confirmación de correo para los registros públicos ni comprometas las políticas de seguridad.
Prioriza finalizar y verificar el producto. No realices rediseños generales ni cambios innecesarios en las funcionalidades que ya funcionan.
```

Acciones de Claude Code: rol `admin` y nombre «Admin Demo» asignados **solo** al UUID indicado mediante SQL privilegiado
(Supabase MCP); verificación RLS y del flujo con las identidades reales; botón mostrar/ocultar contraseña; traducción de errores
de Auth (`authErrors.ts`); guardas anti-duplicado; recuperación de contraseña (`/restablecer`); verificación en producción.

### Prompt 6 — ~16:04 (participante, posterior a la entrega)

Solicitud de sustituir el grafo esquemático por una red vial real de OpenStreetMap en una rama independiente `feature/real-road-network`, sin modificar `main` ni el despliegue del concurso. Claude Code evaluó OSRM, OSMnx y Overpass (eligió Overpass + preprocesado propio para conservar el control de bloqueos), creó la rama, pero los servidores públicos de Overpass respondieron `502 Gateway Timeout` (capacidad agotada). **No se integró ningún cambio**: la rama no contiene commits.

### Prompt 7 — ~16:10 (participante)

Orden urgente de detener Overpass, conservar intacta la versión publicada, no integrar la rama, verificar GitHub y AI_USAGE.md y no realizar cambios después de las 16:13. Claude Code detuvo la descarga, volvió a `main` (idéntica a `origin/main`) y registró estas dos interacciones.

### Prompts de ideación (ChatGPT)

_Sección reservada para que el participante incorpore los prompts reales de ideación y planificación._

## Decisiones técnicas

- **Motor propio en TypeScript puro** (`src/engine`), independiente de UI y BD, para poder probarlo y sustentarlo.
- **Dijkstra con estado (nodo, modalidad)**: además del criterio principal minimiza cambios de modalidad ante empates.
- **Red operativa reconstruida desde la base** en cada cambio de incidentes → sin modificaciones acumulativas.
- **Seguridad en PostgreSQL**: RLS + privilegios de columna (`GRANT UPDATE (display_name)`, `GRANT INSERT (edge_id, …)`) + RPC `SECURITY DEFINER` con `search_path = ''` que verifican `is_admin()` y la transición (`WHERE status = 'pending'`).
- **Realtime sobre `network_events`** (sin datos personales) en vez de sobre `incident_reports`; respaldo con foco, polling 60 s y botón manual.
- **Dataset común** (`src/data/network.ts`) que genera la migración seed → mismos IDs en local y en Supabase.
- **Nodo «Paucarcolla (desvío a Capachica)»** para modelar la bifurcación real hacia la península; permite rutas alternativas lacustres honestas sin inventar carreteras.
- Vercel como proveedor (funcionó al primer intento; Netlify no fue necesario).

## Problemas detectados y correcciones

| Problema | Corrección |
|---|---|
| Enlace de confirmación de correo redirigía a `localhost:3000` y un segundo clic mostraba `otp_expired`. | Diagnóstico en BD (cuenta confirmada), pasos de configuración de *Site URL/Redirect URLs* para el participante, reenvío de confirmación y mensaje de error explicativo en `/acceso`. |
| El clasificador de permisos bloqueó `gh repo create` (repo público). | Se consultó al participante, que autorizó explícitamente; repo creado a las ~14:42. |
| Playwright: `getByLabel('Origen')` resolvía 2 elementos porque el `<label>` envolvía el `<select>` y el botón de intercambio contenía «origen». | Se separó `<label htmlFor>` del `<select>` (mejor accesibilidad); 4/4 flujos pasan. |
| Móvil: el mapa no se encuadraba (el contenedor cambia de tamaño tras montar), la leyenda tapaba el mapa y había demasiadas etiquetas. | `invalidateSize()` + `fitBounds` tras montar, leyenda plegada < 1024 px, etiquetas permanentes solo para ciudades y nodos relevantes, navegación en fila propia. |
| Advisor de Supabase: `is_admin()` ejecutable por `anon`. | Migración `harden_is_admin` revoca `EXECUTE` a `anon`. Los avisos restantes (RPC `SECURITY DEFINER` ejecutables por `authenticated` y `get_active_incidents` por `anon`) son intencionales: son la proyección pública y las operaciones de moderación que validan el rol internamente. |

## Validaciones ejecutadas (resultados reales)

- `npm test` (Vitest): **24/24** pruebas pasan (19 del motor + 5 de dataset/escenarios A–D).
- `tsc` estricto y `vite build`: sin errores.
- `supabase/tests/rls_security_test.sql` vía Supabase MCP: **19/19** comprobaciones superadas con roles `anon`/`authenticated` y claims JWT; la transacción se revierte (no deja usuarios ni reportes).
- HTTP real con la clave publishable (anon): lectura de 32 conexiones OK; `incident_reports`, `profiles`, `INSERT` y `rpc/validate_incident` → `42501 permission denied`; `rpc/get_active_incidents` → `[]`.
- Playwright (`npm run test:e2e`): **4/4** flujos públicos pasan (movilidad multimodal, resiliencia con bloqueo/aislamiento/reinicio, separación simulación–red pública y rutas protegidas, inteligencia territorial en 375 px sin desbordamiento horizontal ni errores de página).
- Despliegue: `https://puno-nexus.vercel.app` responde 200; verificado visualmente en escritorio y móvil.
- **Flujo empresarial con cuentas reales** (15:18, transacción revertida, claims JWT de «Ciudadano Demo», otro ciudadano y «Admin Demo»): **8/8** — el ciudadano solo ve su perfil y no es admin; crea reporte `pending`; el pendiente no entra en la red pública; no puede validar; otro ciudadano no ve el reporte; Admin Demo es admin y modera; el validado como bloqueo es visible a visitantes; la resolución lo retira y el ciudadano ve «resolved / observación».
- **Integración en producción** (15:21): reporte `[PRUEBA AUTOMATIZADA]` creado con la identidad de «Ciudadano Demo» y validado como bloqueo por «Admin Demo» vía RPC reales → en https://puno-nexus.vercel.app la conexión Juliaca–Paucarcolla aparece en rojo y Juliaca → Taquile muestra «Destino inaccesible». Al resolverlo, la página abierta (sin recargar) recuperó la ruta en < 3 s por Supabase Realtime. El registro queda como historial `resolved` identificado como prueba.
- Inicio de sesión y confirmación de cuentas reales comprobados por el participante en producción.
- Lighthouse 13 (CLI, producción, perfil móvil por defecto, 14:51): Rendimiento **78**, Accesibilidad **100**, Buenas prácticas **96**, SEO **92**.

## Limitaciones conocidas

- Distancias, tiempos y tarifas estimados; geometrías esquemáticas; grafo no dirigido; sin horarios de embarcaciones.
- `tests/e2e/enterprise-flow.spec.ts` (flujo con sesión por interfaz) requiere credenciales en variables de entorno; Claude Code no introduce contraseñas, por lo que no lo ejecutó. El flujo se verificó a nivel de base de datos con las identidades reales y en la interfaz pública de producción (ver arriba).
- La recuperación de contraseña está implementada pero no se probó el envío del correo (límite de correos del proyecto Supabase alcanzado según el participante).
- La configuración de *Site URL / Redirect URLs* de Supabase Auth la realizó el participante en el panel (no disponible vía MCP).
