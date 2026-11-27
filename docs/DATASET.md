# Dataset regional — PUNO NEXUS

Fuente única: [`src/data/network.ts`](../src/data/network.ts). El mismo archivo alimenta el respaldo local del
frontend y genera la migración [`20261127144000_seed_network.sql`](../supabase/migrations/20261127144000_seed_network.sql)
mediante `scripts/gen-seed.ts`, por lo que los identificadores coinciden en ambos lados.

## Tamaño real

| Elemento | Cantidad |
|---|---:|
| Nodos | 27 |
| Conexiones | 32 (23 terrestres, 7 lacustres, 2 peatonales) |

Tipos de nodo: ciudad (5), localidad (15), puerto/muelle (3), isla (3), punto de desvío (1).

## Procedencia y métodos

| Atributo | Método | Estado |
|---|---|---|
| Coordenadas | Ubicación aproximada de cada localidad según OpenStreetMap (centro urbano o muelle). | Aproximadas, no levantadas en campo. |
| Distancias | Estimación del recorrido por carretera/lago conocido, redondeada. **No** son Haversine ni mediciones oficiales. | Estimadas (`is_estimated = true`). |
| Duraciones | Estimación para transporte público típico (combi/bus, lancha colectiva, caminata). | Estimadas. |
| Tarifas (S/) | Órdenes de magnitud de pasaje colectivo; caminata = S/ 0. | Estimadas, no tarifas oficiales. |
| Geometría | Línea recta entre nodos (esquemática). La columna `geometry` queda vacía. | Esquemática. |

Conexiones marcadas como **trazado de baja confianza** (campo `source` en BD): `e16` Puno–Vilque, `e17` Vilque–Mañazo,
`e21` Ayaviri–Azángaro, `e24` Azángaro–Putina. Existen vías entre estas localidades, pero su trazado y tiempos son menos precisos.

El nodo `paucarcolla` representa el **desvío hacia la península de Capachica** sobre la vía Puno–Juliaca; su posición es aproximada.

## Modalidades

- `road` terrestre (bus/combi), `lake` lacustre (lancha), `walk` peatonal (muelle de Puno ↔ ciudad, muelle ↔ plaza de Taquile).
- Grafo **no dirigido**: cada conexión es bidireccional con los mismos atributos en ambos sentidos (simplificación del MVP).

## Simplificaciones y limitaciones

- No se modelan horarios, frecuencias ni esperas en puertos (las lanchas a Taquile/Amantaní salen pocas veces al día).
- No se modelan líneas ni vehículos individuales: la métrica es «cambios de modalidad», no transbordos.
- La red es un subconjunto: faltan distritos, la ribera de Moho/Conima, el tren Puno–Juliaca–Cusco y rutas a Bolivia por Copacabana.
- Por el subconjunto elegido, muchos corredores aparecen como puentes del grafo; en la realidad pueden existir trochas alternativas no incluidas.
- Los incidentes provienen exclusivamente de reportes ciudadanos validados en la plataforma; no son información oficial.

> Modelo regional de movilidad. Los tiempos, tarifas y conexiones pueden ser estimados. Los incidentes dependen de la
> información reportada y validada en la plataforma.
