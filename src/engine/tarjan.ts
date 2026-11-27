import { openNeighbors } from './graph';
import type { Network } from './types';

export interface CriticalityResult {
  /** Identificadores de conexiones que son puentes del grafo. */
  bridges: string[];
  /** Nodos que son puntos de articulación. */
  articulationPoints: string[];
}

/**
 * Tarjan (DFS con tiempos de descubrimiento y low-link) sobre la red operativa
 * analizada. Usa el identificador de la arista padre (no el nodo padre) para
 * tratar correctamente conexiones paralelas. O(V + E).
 */
export function findCriticalElements(net: Network): CriticalityResult {
  const disc = new Map<string, number>();
  const low = new Map<string, number>();
  const bridges: string[] = [];
  const art = new Set<string>();
  let time = 0;

  const dfs = (u: string, parentEdge: string | null) => {
    disc.set(u, time);
    low.set(u, time);
    time++;
    let children = 0;
    for (const { edgeId, neighbor: v } of openNeighbors(net, u)) {
      if (edgeId === parentEdge) continue;
      if (disc.has(v)) {
        low.set(u, Math.min(low.get(u)!, disc.get(v)!));
      } else {
        children++;
        dfs(v, edgeId);
        low.set(u, Math.min(low.get(u)!, low.get(v)!));
        if (low.get(v)! > disc.get(u)!) bridges.push(edgeId);
        if (parentEdge !== null && low.get(v)! >= disc.get(u)!) art.add(u);
      }
    }
    if (parentEdge === null && children > 1) art.add(u);
  };

  for (const n of net.nodes) if (!disc.has(n.id)) dfs(n.id, null);
  return { bridges, articulationPoints: [...art] };
}
