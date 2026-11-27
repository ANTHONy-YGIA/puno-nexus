# PUNO NEXUS

**Sistema inteligente de movilidad, resiliencia territorial y participación ciudadana para la región Puno, Perú.**

🌐 Aplicación publicada: **https://puno-nexus.vercel.app**  ·  Repositorio: https://github.com/ANTHONy-YGIA/puno-nexus

> Modelo regional de movilidad. Los tiempos, tarifas y conexiones pueden ser estimados. Los incidentes dependen de la
> información reportada y validada en la plataforma. No es un sistema oficial ni una fuente certificada de tráfico.

## Problema

En Puno conviven transporte urbano, interprovincial, rural, lacustre y peatonal. Bloqueos, congestión y la poca
información sobre conexiones dificultan los desplazamientos de ciudadanos y turistas, y los reportes de incidentes
quedan dispersos. Las apps de navegación dicen *cómo llegar*, pero no qué le ocurre a la región cuando una conexión falla.

## Propuesta de valor

| Capacidad | Qué hace |
|---|---|
| **Movilidad inteligente** | Rutas multimodales (terrestre, lacustre, peatonal) por menor tiempo, costo o distancia, con comparación tiempo vs. costo y desglose por etapas. |
| **Resiliencia vial** | Simulador de bloqueos y congestión sobre un escenario hipotético; recálculo inmediato, variaciones absolutas y porcentuales, localidades que pierden conexión, 4 escenarios predefinidos. |
| **Inteligencia territorial** | Conectividad global, componentes conexas, puentes y puntos de articulación (Tarjan) y ranking de impacto por eliminación de conexiones. |
| **Participación ciudadana** | Reportes persistentes → moderación administrativa → incidente activo que modifica la red operativa → resolución y recuperación. |

Flujo empresarial: *ciudadano reporta → pendiente → admin valida (bloqueo / congestión ×f / informativo) → red operativa
actualizada → rutas recalculadas en todos los clientes → admin resuelve → conexión recuperada*.

## Niveles de acceso

| Nivel | Puede |
|---|---|
| Visitante | Mapa, rutas, comparación, simulador, indicadores territoriales, incidentes validados. |
| Usuario registrado | Lo anterior + crear reportes, ver el estado de sus reportes, editar su nombre, cerrar sesión. |
| Administrador | Panel `/admin`: filtrar, revisar, validar, rechazar, resolver, observaciones, indicadores. |

La autorización se aplica en PostgreSQL (RLS + privilegios de columna + RPC `SECURITY DEFINER`), no solo en la interfaz.

Autenticación: registro con confirmación por correo (reenvío disponible), inicio/cierre de sesión persistente, mostrar/ocultar
contraseña, recuperación de contraseña (`/restablecer`), errores traducidos al español (incluido el límite de envío de correos)
y protección contra envíos duplicados en todos los formularios.

Cuentas de demostración: «Ciudadano Demo» (usuario) y «Admin Demo» (administrador, rol asignado por SQL privilegiado al UUID
indicado por el participante). Las contraseñas no se publican.

## Tecnologías

React 18 · TypeScript estricto · Vite 6 · Tailwind CSS 4 · Leaflet / React Leaflet · OpenStreetMap · Lucide ·
Supabase (Auth, PostgreSQL, RLS, Realtime, RPC) · Vitest · Playwright · Vercel.

## Arquitectura resumida

```
src/engine      motor de grafos en TS puro (graph, dijkstra, connectivity, tarjan, analysis)
src/data        dataset común (27 nodos, 32 conexiones) y escenarios A–D
src/features    mobility · resilience · analytics · incidents · admin · auth · profile
src/hooks       useNetwork: red base → red operativa (incidentes validados) + sincronización
supabase/       migraciones versionadas y prueba de seguridad RLS
tests/          unitarias (Vitest) y e2e (Playwright)
```

Detalle completo: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) · Dataset: [docs/DATASET.md](docs/DATASET.md) · Guion: [docs/DEMO.md](docs/DEMO.md)

### Fundamento algorítmico

- **Dijkstra** con montículo binario y estado ampliado (nodo, modalidad): óptimo por el criterio elegido y, ante empate, con menos cambios de modalidad.
- **BFS** para alcanzabilidad, componentes conexas y localidades que pierden conectividad (distinguiéndolas de las ya desconectadas).
- **Tarjan** (low-link) para puentes y puntos de articulación, con soporte de conexiones paralelas.
- **Conectividad global** `C = 100·Σnᵢ(nᵢ−1)/(N(N−1))`.
- **Tres capas**: red base (inmutable) → red operativa (base + incidentes validados, reconstruida siempre) → escenario hipotético (copia en memoria, nunca persistida).
- Congestión: `tiempoEfectivo = tiempoBase × factor` (1.0–3.0); el bloqueo prevalece; con varios factores se usa el mayor.

## Ejecución local

```bash
npm install
cp .env.example .env      # completar URL y clave publishable del proyecto Supabase
npm run dev               # http://localhost:5173
```

Variables (solo públicas): `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`. Nunca usar `service_role` en el frontend.
Sin variables, la app funciona en **modo respaldo local** (rutas y simulador; sin autenticación ni reportes).

### Supabase

1. Aplicar en orden las migraciones de `supabase/migrations/` (CLI `supabase db push` o SQL Editor).
2. Authentication → URL Configuration: *Site URL* = URL de producción y añadir `http://localhost:5173` a *Redirect URLs*.
3. Cuenta administradora: registrarse en la app y ejecutar en el SQL Editor (rol privilegiado):
   `update public.profiles set role = 'admin' where id = (select id from auth.users where email = '<correo>');`
4. Regenerar el seed si cambia el dataset: `npx vite-node scripts/gen-seed.ts`.

## Pruebas

```bash
npm test              # 24 pruebas unitarias del motor y escenarios (Vitest)
npm run test:e2e      # 4 flujos públicos Playwright contra producción (BASE_URL para otro destino)
npm run typecheck && npm run build
```

`npm run test:e2e` también incluye `enterprise-flow.spec.ts` (reporte → validación → ruta inaccesible → resolución →
recuperación), que se activa al definir `E2E_USER_EMAIL`, `E2E_USER_PASSWORD`, `E2E_ADMIN_EMAIL`, `E2E_ADMIN_PASSWORD`.

`supabase/tests/rls_security_test.sql`: 19 comprobaciones de autorización ejecutadas con los roles reales `anon` /
`authenticated` (claims JWT) dentro de una transacción que se revierte. Resultados reales en [AI_USAGE.md](AI_USAGE.md#validaciones-ejecutadas).

## Limitaciones conocidas

- Distancias, tiempos y tarifas estimados; geometrías esquemáticas (rectas); grafo no dirigido; sin horarios de lanchas.
- Subconjunto de 27 nodos: varios corredores aparecen como puentes porque no se modelan trochas alternativas.
- Los incidentes son reportes ciudadanos validados por la moderación de la plataforma, no información oficial.
- Sin adjuntos multimedia ni rutas favoritas (fuera del alcance del MVP del concurso).

## IA y proceso

Desarrollado durante el concurso de Vibe Coding (27/11/2026, 13:30–16:00 UTC-5) con Claude Code.
Registro completo: [AI_USAGE.md](AI_USAGE.md) · Prompt maestro: [PROMPT_MAESTRO.md](PROMPT_MAESTRO.md).
