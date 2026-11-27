# Arquitectura — PUNO NEXUS

## Visión general

```
┌──────────────── Navegador (React 18 + Vite + TS estricto) ────────────────┐
│ features/  mobility · resilience · analytics · incidents · admin · auth   │
│ components/NetworkMap (Leaflet + OSM)        hooks/useNetwork (contexto)  │
│ engine/  graph · dijkstra · connectivity · tarjan · analysis  (TS puro)   │
│ data/    network.ts (dataset común) · scenarios.ts                        │
└───────────────┬───────────────────────────────────────────────────────────┘
                │ supabase-js (clave publishable)  ·  Realtime (network_events)
┌───────────────▼─────────────── Supabase ──────────────────────────────────┐
│ Auth (email + contraseña)                                                 │
│ PostgreSQL: profiles · transport_nodes · transport_edges ·                │
│             incident_reports · network_events  (RLS en todas)             │
│ RPC SECURITY DEFINER: get_active_incidents · validate/reject/resolve      │
└───────────────────────────────────────────────────────────────────────────┘
```

Sin backend propio: Supabase cubre autenticación, persistencia, autorización y señalización en tiempo real.
El motor algorítmico (`src/engine`) no depende de React, Leaflet ni Supabase y se prueba con Vitest.

## Modelo relacional

| Tabla | Clave | Notas |
|---|---|---|
| `profiles` | `id` → `auth.users.id` | `role` ∈ {user, admin}, por defecto `user`. Creado por trigger `handle_new_user` (ignora el rol de los metadatos). |
| `transport_nodes` | `id` texto estable | CHECK de coordenadas y tipo. |
| `transport_edges` | `id` texto estable | FK a nodos, CHECK no negativos, duración > 0, modalidad válida, `source <> target`. |
| `incident_reports` | `id` uuid | FK a reportante/conexión/revisor; CHECK de tipo, severidad, estado, impacto, factor 1–3, coherencia estado↔campos de moderación. Índices por estado, reportante, conexión y fecha. |
| `network_events` | identidad | Señal pública sin datos personales: «la red operativa cambió». Publicada en Realtime. |

## Capas de estado de la red

1. **Red base** — `buildBaseNetwork(nodes, edges)`: listas de adyacencia inmutables.
2. **Red operativa** — `buildOperationalNetwork(base, incidentes)`: se **reconstruye siempre desde la base** con los incidentes `validated`.
   - pending / rejected / resolved → sin efecto; `informational` → sin efecto en pesos.
   - `blocked` excluye la conexión y prevalece sobre `congestion`.
   - varios factores de congestión → se aplica el mayor.
   - resolver un incidente no restablece una conexión afectada por otro incidente activo (la reconstrucción lo garantiza).
3. **Escenario hipotético** — `buildScenarioNetwork(operativa, mods)`: copia del estado; nunca puede desbloquear una conexión bloqueada por un incidente; jamás se persiste.

Peso temporal efectivo: `tiempoEfectivo = tiempoBase × factorCongestion` (factor 1.0–3.0). El costo no cambia con la congestión.

## Algoritmos y complejidad (implementaciones reales)

| Función | Algoritmo | Complejidad |
|---|---|---|
| `shortestPath` | Dijkstra con montículo binario y estado ampliado (nodo, modalidad de llegada); minimiza el criterio (tiempo/costo/distancia) y, ante empate, los cambios de modalidad | O((V·M + E·M) log(V·M)), M = 3 |
| `reachableFrom` | BFS | O(V + E) |
| `connectedComponents` | BFS repetido | O(V + E) |
| `globalConnectivity` | C = 100·Σnᵢ(nᵢ−1)/(N(N−1)); N=0 → indefinido, N=1 → 100 | O(V + E) |
| `connectivityLoss` | BFS antes/después: distingue «pierde conectividad» de «ya desconectada» | O(V + E) |
| `findCriticalElements` | Tarjan (tiempos de descubrimiento y low-link) usando el id de la arista padre → soporta conexiones paralelas | O(V + E) |
| `edgeRemovalImpact` | Eliminación individual de cada conexión y recálculo de C | O(E·(V + E)) |

## Autenticación y autorización

- Supabase Auth con correo y contraseña; sesión persistente (`persistSession`) y recuperación en recarga (`getSession` + `onAuthStateChange`).
- Rutas `/reportes`, `/perfil` exigen sesión; `/admin` exige `role = 'admin'` (comprobado también en PostgreSQL).
- **Rol administrativo**: solo se asigna con SQL privilegiado (`update profiles set role='admin' …` desde el panel de Supabase). El cliente
  carece de privilegio de columna sobre `role` (solo `GRANT UPDATE (display_name)`).

### Políticas RLS y privilegios

| Tabla | anon | authenticated |
|---|---|---|
| profiles | sin acceso | SELECT propio (o todo si admin); UPDATE solo `display_name` propio |
| transport_nodes/edges | SELECT | SELECT (sin escritura) |
| incident_reports | sin acceso | INSERT de columnas `edge_id, incident_type, description, severity` con `reporter_id = auth.uid()` y `status='pending'`; SELECT propios o todos si admin; sin UPDATE/DELETE |
| network_events | SELECT | SELECT |

La proyección pública `get_active_incidents()` devuelve solo id, conexión, tipo, impacto, factor, severidad, descripción y fecha de
validación — nunca reportante, correo ni observaciones internas.

## Flujo de moderación

```
ciudadano INSERT → pending ──validate_incident(impacto, factor)──► validated ──resolve_incident──► resolved
                          └──reject_incident──────────────────────► rejected
```

Cada RPC: verifica `is_admin()`, aplica `UPDATE … WHERE id = $1 AND status = <esperado>` (atómico: dos moderadores simultáneos no
pueden aplicar transiciones incompatibles), registra autor y fecha, y emite un `network_events`.

## Sincronización

1. Supabase Realtime sobre `network_events` (tabla pública sin datos personales) → el cliente vuelve a llamar a `get_active_incidents()`.
2. Respaldo: reconsulta al recuperar el foco de la ventana, *polling* cada 60 s y botón manual en la cabecera, que muestra la hora de la última sincronización y el estado del canal.
3. La red operativa se recalcula con `useMemo` cuando cambia la lista de incidentes; las rutas se recalculan automáticamente.

## Modo respaldo local

Si Supabase no responde, se usa `src/data/network.ts`: rutas y simulador funcionan; autenticación, reportes e incidentes se
deshabilitan y se muestra un aviso. No se muestran incidentes antiguos como vigentes.

## Decisiones técnicas

- Grafo no dirigido y geometrías esquemáticas (rectas) para priorizar el motor y el flujo empresarial en el tiempo del concurso.
- `network_events` en lugar de suscribirse a `incident_reports`: Realtime nunca transporta datos privados.
- Privilegios de columna + RLS (no solo RLS) para proteger `role` y los campos de moderación.
- División de código por módulo (`React.lazy`) para reducir la carga inicial.

## Limitaciones

Ver [DATASET.md](DATASET.md) y la sección de limitaciones del [README](../README.md).
