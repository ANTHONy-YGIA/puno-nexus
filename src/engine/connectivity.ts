import { isOperational, openNeighbors } from './graph';
import type { Network } from './types';

/** BFS desde un origen sobre conexiones operativas. O(V + E). */
export function reachableFrom(net: Network, origin: string): Set<string> {
  const seen = new Set<string>();
  if (!net.nodeById.has(origin)) return seen;
  const queue = [origin];
  seen.add(origin);
  for (let i = 0; i < queue.length; i++) {
    for (const a of openNeighbors(net, queue[i])) {
      if (!seen.has(a.neighbor)) {
        seen.add(a.neighbor);
        queue.push(a.neighbor);
      }
    }
  }
  return seen;
}

/** Componentes conexas (BFS repetido). Ordenadas de mayor a menor tamaño. O(V + E). */
export function connectedComponents(net: Network): string[][] {
  const assigned = new Set<string>();
  const comps: string[][] = [];
  for (const n of net.nodes) {
    if (assigned.has(n.id)) continue;
    const comp = [...reachableFrom(net, n.id)];
    comp.forEach((id) => assigned.add(id));
    comps.push(comp);
  }
  return comps.sort((a, b) => b.length - a.length);
}

/**
 * Conectividad global: C = 100 · Σ nᵢ(nᵢ−1) / (N(N−1)).
 * Red vacía → null (indefinido). Red de un único nodo → 100.
 */
export function globalConnectivity(net: Network): number | null {
  const N = net.nodes.length;
  if (N === 0) return null;
  if (N === 1) return 100;
  const comps = connectedComponents(net);
  const pairs = comps.reduce((acc, c) => acc + c.length * (c.length - 1), 0);
  return (100 * pairs) / (N * (N - 1));
}

/**
 * Compara alcanzabilidad desde un origen entre dos capas:
 *  - lost: alcanzables antes y no después (pierden conectividad por la modificación).
 *  - previouslyDisconnected: ya no eran alcanzables en la red de referencia.
 */
export function connectivityLoss(before: Network, after: Network, origin: string) {
  const rb = reachableFrom(before, origin);
  const ra = reachableFrom(after, origin);
  const lost: string[] = [];
  const previouslyDisconnected: string[] = [];
  for (const n of before.nodes) {
    if (rb.has(n.id) && !ra.has(n.id)) lost.push(n.id);
    if (!rb.has(n.id)) previouslyDisconnected.push(n.id);
  }
  return { lost, previouslyDisconnected, reachableAfter: ra };
}

export function edgeCounts(net: Network) {
  let operational = 0;
  let blocked = 0;
  let congested = 0;
  for (const e of net.edges) {
    if (!isOperational(net, e.id)) blocked++;
    else {
      operational++;
      if (net.state.get(e.id)!.factor > 1) congested++;
    }
  }
  return { operational, blocked, congested };
}
