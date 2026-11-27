import { connectedComponents, edgeCounts, globalConnectivity, reachableFrom } from './connectivity';
import { findCriticalElements } from './tarjan';
import type { Network, RouteResult } from './types';

export interface NetworkMetrics {
  layer: Network['layer'];
  totalNodes: number;
  operationalEdges: number;
  blockedEdges: number;
  congestedEdges: number;
  components: number;
  reachableFromOrigin: number;
  bridges: string[];
  articulationPoints: string[];
  connectivity: number | null;
}

export function computeMetrics(net: Network, origin: string): NetworkMetrics {
  const counts = edgeCounts(net);
  const crit = findCriticalElements(net);
  return {
    layer: net.layer,
    totalNodes: net.nodes.length,
    operationalEdges: counts.operational,
    blockedEdges: counts.blocked,
    congestedEdges: counts.congested,
    components: connectedComponents(net).length,
    reachableFromOrigin: reachableFrom(net, origin).size,
    bridges: crit.bridges,
    articulationPoints: crit.articulationPoints,
    connectivity: globalConnectivity(net),
  };
}

export interface Delta {
  before: number;
  after: number;
  abs: number;
  /** null cuando el porcentaje no está definido (base 0 o ruta inexistente). */
  pct: number | null;
}

export function delta(before: number, after: number): Delta {
  const abs = after - before;
  return { before, after, abs, pct: before === 0 ? null : (100 * abs) / before };
}

export interface RouteComparison {
  status: 'both' | 'lost' | 'restored' | 'none';
  time: Delta | null;
  cost: Delta | null;
  distance: Delta | null;
  changed: boolean;
}

export function compareRoutes(ref: RouteResult, alt: RouteResult): RouteComparison {
  if (ref.reachable && alt.reachable) {
    const changed = ref.segments.map((s) => s.edgeId).join() !== alt.segments.map((s) => s.edgeId).join();
    return {
      status: 'both',
      time: delta(ref.totalDurationMin, alt.totalDurationMin),
      cost: delta(ref.totalCostPen, alt.totalCostPen),
      distance: delta(ref.totalDistanceKm, alt.totalDistanceKm),
      changed,
    };
  }
  const status = ref.reachable ? 'lost' : alt.reachable ? 'restored' : 'none';
  return { status, time: null, cost: null, distance: null, changed: status !== 'none' };
}

/**
 * Criticidad por impacto: para cada conexión operativa, pérdida de conectividad
 * global (puntos porcentuales) al eliminarla individualmente. O(E·(V+E)).
 */
export function edgeRemovalImpact(net: Network): { edgeId: string; drop: number }[] {
  const base = globalConnectivity(net) ?? 0;
  const out: { edgeId: string; drop: number }[] = [];
  for (const e of net.edges) {
    const s = net.state.get(e.id)!;
    if (s.blocked) continue;
    const state = new Map(net.state);
    state.set(e.id, { ...s, blocked: true, blockedBy: 'scenario' });
    const c = globalConnectivity({ ...net, state }) ?? 0;
    out.push({ edgeId: e.id, drop: base - c });
  }
  return out.sort((a, b) => b.drop - a.drop);
}
