// Genera supabase/migrations/*_seed_network.sql desde src/data/network.ts (fuente común).
import { writeFileSync } from 'node:fs';
import { EDGES, LOW_CONFIDENCE_EDGES, NODES } from '../src/data/network';

const q = (s: string) => `'${s.replace(/'/g, "''")}'`;
const nodes = NODES.map((n) => `(${q(n.id)}, ${q(n.name)}, ${n.lat}, ${n.lng}, ${q(n.type)}, ${q(n.province)})`).join(',\n  ');
const edges = EDGES.map(
  (e) =>
    `(${q(e.id)}, ${q(e.source)}, ${q(e.target)}, ${e.distanceKm}, ${e.durationMin}, ${e.costPen}, ${q(e.mode)}, true, ${q(
      LOW_CONFIDENCE_EDGES.has(e.id) ? 'Estimación Puno Nexus (trazado de baja confianza)' : 'Estimación Puno Nexus',
    )}, true)`,
).join(',\n  ');
const sql = `-- Generado por scripts/gen-seed.ts a partir de src/data/network.ts\ninsert into public.transport_nodes (id, name, latitude, longitude, node_type, province) values\n  ${nodes};\n\ninsert into public.transport_edges (id, source_node_id, target_node_id, distance_km, base_duration_minutes, base_cost_pen, transport_mode, base_operational, source, is_estimated) values\n  ${edges};\n`;
writeFileSync('supabase/migrations/20261127144000_seed_network.sql', sql);
console.log(`nodos=${NODES.length} conexiones=${EDGES.length}`);
