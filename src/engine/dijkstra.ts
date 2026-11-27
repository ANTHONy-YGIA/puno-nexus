import { effectiveDuration, openNeighbors } from './graph';
import type { Criterion, Network, RouteResult, RouteSegment, TransportMode } from './types';

/** Montículo binario mínimo con clave lexicográfica [peso, cambios de modalidad]. */
class MinHeap<T> {
  private items: { k: [number, number]; v: T }[] = [];
  get size() {
    return this.items.length;
  }
  private less(a: [number, number], b: [number, number]) {
    return a[0] < b[0] - 1e-9 || (Math.abs(a[0] - b[0]) <= 1e-9 && a[1] < b[1]);
  }
  push(k: [number, number], v: T) {
    const it = this.items;
    it.push({ k, v });
    let i = it.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!this.less(it[i].k, it[p].k)) break;
      [it[i], it[p]] = [it[p], it[i]];
      i = p;
    }
  }
  pop(): { k: [number, number]; v: T } | undefined {
    const it = this.items;
    if (!it.length) return undefined;
    const top = it[0];
    const last = it.pop()!;
    if (it.length) {
      it[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < it.length && this.less(it[l].k, it[m].k)) m = l;
        if (r < it.length && this.less(it[r].k, it[m].k)) m = r;
        if (m === i) break;
        [it[i], it[m]] = [it[m], it[i]];
        i = m;
      }
    }
    return top;
  }
}

function weight(net: Network, edgeId: string, criterion: Criterion): number {
  const e = net.edgeById.get(edgeId)!;
  if (criterion === 'time') return effectiveDuration(net, edgeId);
  if (criterion === 'cost') return e.costPen;
  return e.distanceKm;
}

function emptyResult(criterion: Criterion, reachable: boolean, nodes: string[]): RouteResult {
  return {
    reachable,
    criterion,
    nodes,
    segments: [],
    totalDistanceKm: 0,
    totalDurationMin: 0,
    totalCostPen: 0,
    modes: [],
    modeChanges: 0,
  };
}

/**
 * Dijkstra con estado ampliado (nodo, modalidad de llegada). Minimiza el criterio
 * principal y, ante empates, el número de cambios de modalidad. La primera
 * modalidad utilizada no cuenta como cambio.
 * Complejidad: O((V·M + E·M) log(V·M)), M = nº de modalidades (3).
 */
export function shortestPath(net: Network, from: string, to: string, criterion: Criterion): RouteResult {
  if (!net.nodeById.has(from) || !net.nodeById.has(to)) throw new Error('Nodo de origen o destino inexistente');
  if (from === to) return emptyResult(criterion, true, [from]);

  type State = { node: string; mode: TransportMode | null };
  const key = (s: State) => `${s.node}|${s.mode ?? '-'}`;
  const dist = new Map<string, [number, number]>();
  const prev = new Map<string, { state: string; edgeId: string } | null>();
  const states = new Map<string, State>();
  const heap = new MinHeap<string>();

  const start: State = { node: from, mode: null };
  const sk = key(start);
  dist.set(sk, [0, 0]);
  prev.set(sk, null);
  states.set(sk, start);
  heap.push([0, 0], sk);
  let goal: string | null = null;

  while (heap.size) {
    const { k, v } = heap.pop()!;
    const best = dist.get(v)!;
    if (k[0] > best[0] + 1e-9 || (Math.abs(k[0] - best[0]) <= 1e-9 && k[1] > best[1])) continue;
    const cur = states.get(v)!;
    if (cur.node === to) {
      goal = v;
      break;
    }
    for (const adj of openNeighbors(net, cur.node)) {
      const edge = net.edgeById.get(adj.edgeId)!;
      const changes = k[1] + (cur.mode !== null && cur.mode !== edge.mode ? 1 : 0);
      const cand: [number, number] = [k[0] + weight(net, adj.edgeId, criterion), changes];
      const ns: State = { node: adj.neighbor, mode: edge.mode };
      const nk = key(ns);
      const old = dist.get(nk);
      if (!old || cand[0] < old[0] - 1e-9 || (Math.abs(cand[0] - old[0]) <= 1e-9 && cand[1] < old[1])) {
        dist.set(nk, cand);
        prev.set(nk, { state: v, edgeId: adj.edgeId });
        states.set(nk, ns);
        heap.push(cand, nk);
      }
    }
  }

  if (!goal) return emptyResult(criterion, false, []);

  const segments: RouteSegment[] = [];
  const nodes: string[] = [];
  let curKey: string | null = goal;
  while (curKey) {
    const st = states.get(curKey)!;
    nodes.push(st.node);
    const p = prev.get(curKey);
    if (!p) break;
    const fromNode = states.get(p.state)!.node;
    const e = net.edgeById.get(p.edgeId)!;
    const s = net.state.get(p.edgeId)!;
    segments.push({
      edgeId: e.id,
      from: fromNode,
      to: st.node,
      mode: e.mode,
      distanceKm: e.distanceKm,
      durationMin: effectiveDuration(net, e.id),
      costPen: e.costPen,
      factor: s.factor,
    });
    curKey = p.state;
  }
  nodes.reverse();
  segments.reverse();

  const modes: TransportMode[] = [];
  let modeChanges = 0;
  segments.forEach((seg, i) => {
    if (!modes.includes(seg.mode)) modes.push(seg.mode);
    if (i > 0 && segments[i - 1].mode !== seg.mode) modeChanges++;
  });
  const sum = (f: (s: RouteSegment) => number) => Math.round(segments.reduce((a, s) => a + f(s), 0) * 100) / 100;

  return {
    reachable: true,
    criterion,
    nodes,
    segments,
    totalDistanceKm: sum((s) => s.distanceKm),
    totalDurationMin: sum((s) => s.durationMin),
    totalCostPen: sum((s) => s.costPen),
    modes,
    modeChanges,
  };
}

/** true si dos rutas recorren exactamente la misma secuencia de conexiones. */
export function sameRoute(a: RouteResult, b: RouteResult): boolean {
  if (a.segments.length !== b.segments.length) return false;
  return a.segments.every((s, i) => s.edgeId === b.segments[i].edgeId);
}
