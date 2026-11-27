# Guion de sustentación (3–5 min) — PUNO NEXUS

URL: https://puno-nexus.vercel.app · Repositorio: https://github.com/ANTHONy-YGIA/puno-nexus

**Idea central:** «Las aplicaciones convencionales nos indican cómo llegar a un destino. Puno Nexus también nos permite
comprender qué sucede con una región cuando sus conexiones de transporte fallan y convertir los reportes ciudadanos
validados en información operativa para la planificación de la movilidad».

## Preparación (antes de entrar)

1. Ventana A (normal): sesión iniciada como **Ciudadano Demo**. Ventana B (incógnito): sesión como **Admin Demo** (ya tiene rol `admin`).
2. Para promover otra cuenta, solo desde el SQL Editor de Supabase (rol privilegiado):
   `update public.profiles set role = 'admin' where id = '<uuid>';`
   Las contraseñas nunca se publican ni se guardan en el repositorio.
3. En `/admin` puede aparecer un reporte resuelto marcado `[PRUEBA AUTOMATIZADA]`: es la verificación real del flujo, no actividad ciudadana.
3. Ventana C sin sesión en `/` (visitante).

## Guion

| Min | Paso | Qué mostrar |
|---|---|---|
| 0:00 | Problema | Puno combina transporte urbano, interprovincial, rural, lacustre y peatonal; bloqueos y congestión sin información integrada. |
| 0:30 | Movilidad (visitante) | `/` Juliaca → Taquile: 3 modalidades, desglose por etapas, S/ y minutos. Cambiar a «Menor costo»: la ruta cambia (Capachica/Llachón vs. embarque en Puno). |
| 1:15 | Resiliencia | `/resiliencia` escenario **A**: bloqueo Paucarcolla–Puno → Dijkstra encuentra desvío por el lago; tabla de variación. Escenario **B**: Puno–Chucuito es un puente → 7 localidades sin conexión, conectividad global baja, 2 componentes. **D**: congestión ×2.5 cambia la ruta óptima. Reiniciar. |
| 2:15 | Inteligencia territorial | `/territorio`: puentes, puntos de articulación, ranking de impacto por eliminación; clic → se resalta en el mapa. |
| 2:45 | Participación | Ventana A: `/incidentes` → reportar «Bloqueo vial» en Juliaca – Paucarcolla. Mensaje: «será revisado antes de afectar las rutas». `/reportes` lo muestra **Pendiente**; la ruta pública no cambia. |
| 3:30 | Moderación | Ventana B: `/admin` → validar con impacto «Bloqueo». Ventana C: el incidente aparece (Realtime/recarga) y Juliaca → Puno queda **Destino inaccesible**. Resolver → la ruta se recupera. |
| 4:15 | Fundamento | Motor TS propio: Dijkstra con montículo y estado (nodo, modalidad), BFS, Tarjan; 3 capas de red; 24 pruebas unitarias, 19 comprobaciones RLS, 4 flujos Playwright. |
| 4:40 | IA y cierre | Claude Code construyó el producto en el horario del concurso; ver `AI_USAGE.md`. Limitaciones y evolución. |

## Preguntas probables del jurado

- **¿Los resultados son reales?** Sí: cada cifra sale de `shortestPath`, `connectedComponents` o `findCriticalElements` ejecutados en el navegador sobre el grafo; los escenarios se verifican en `tests/scenarios.test.ts`.
- **¿Por qué Dijkstra y no A\*?** Pesos no negativos, grafo pequeño (27 nodos); con estado (nodo, modalidad) también desempata por menos cambios de modalidad. Complejidad O((V·M+E·M) log(V·M)).
- **¿Cómo se detectan puentes con conexiones paralelas?** Tarjan ignora solo la arista padre por **id**, no el nodo padre (prueba «conexiones paralelas no son puentes»).
- **¿Un usuario puede hacerse admin?** No: el trigger fija `role='user'`, el cliente solo tiene `UPDATE (display_name)` y las RPC verifican `is_admin()`. Probado con `supabase/tests/rls_security_test.sql`.
- **¿Una simulación afecta a otros?** No: el escenario es una copia en memoria (capa 3) y no puede desbloquear incidentes reales.
- **¿Qué pasa si dos admins moderan a la vez?** `UPDATE … WHERE status = 'pending'` es atómico; el segundo recibe «ya no está pendiente».
- **¿Son datos oficiales?** No. Distancias, tiempos y tarifas son estimados y las geometrías esquemáticas (ver `docs/DATASET.md`).
- **Evolución:** geometrías reales de OSM, horarios de lanchas, grafo dirigido, k rutas alternativas, integración con fuentes oficiales.
