import type {
  Adjacent,
  EdgeState,
  EngineIncident,
  Network,
  NetworkLayer,
  ScenarioMod,
  TransportEdge,
  TransportNode,
} from './types';

export const MIN_FACTOR = 1;
export const MAX_FACTOR = 3;

export function clampFactor(f: number): number {
  if (!Number.isFinite(f)) return MIN_FACTOR;
  return Math.min(MAX_FACTOR, Math.max(MIN_FACTOR, f));
}

/**
 * Capa 1 — Red base. Valida identificadores y construye listas de adyacencia
 * (grafo no dirigido: cada arista se registra en ambos extremos).
 */
export function buildBaseNetwork(nodes: readonly TransportNode[], edges: readonly TransportEdge[]): Network {
  const nodeById = new Map<string, TransportNode>();
  for (const n of nodes) {
    if (nodeById.has(n.id)) throw new Error(`Nodo duplicado: ${n.id}`);
    nodeById.set(n.id, n);
  }
  const edgeById = new Map<string, TransportEdge>();
  const adjacency = new Map<string, Adjacent[]>();
  for (const n of nodes) adjacency.set(n.id, []);
  const state = new Map<string, EdgeState>();
  for (const e of edges) {
    if (edgeById.has(e.id)) throw new Error(`Conexión duplicada: ${e.id}`);
    if (!nodeById.has(e.source) || !nodeById.has(e.target)) throw new Error(`Conexión ${e.id} con nodo inexistente`);
    if (e.source === e.target) throw new Error(`Conexión ${e.id} une un nodo consigo mismo`);
    edgeById.set(e.id, e);
    adjacency.get(e.source)!.push({ edgeId: e.id, neighbor: e.target });
    adjacency.get(e.target)!.push({ edgeId: e.id, neighbor: e.source });
    state.set(e.id, {
      blocked: !e.baseOperational,
      factor: 1,
      blockedBy: e.baseOperational ? null : 'base',
      congestedBy: null,
    });
  }
  return { layer: 'base', nodes, edges, nodeById, edgeById, adjacency, state };
}

function derive(net: Network, layer: NetworkLayer, state: Map<string, EdgeState>): Network {
  return { ...net, layer, state };
}

function cloneState(net: Network): Map<string, EdgeState> {
  const s = new Map<string, EdgeState>();
  for (const [k, v] of net.state) s.set(k, { ...v });
  return s;
}

/**
 * Capa 2 — Red operativa. Se reconstruye siempre desde la red base aplicando
 * únicamente incidentes `validated`. Reglas:
 *  - pending / rejected / resolved: sin efecto.
 *  - informational: sin efecto sobre pesos.
 *  - blocked prevalece sobre congestion.
 *  - con varios factores de congestión activos se usa el mayor.
 */
export function buildOperationalNetwork(base: Network, incidents: readonly EngineIncident[]): Network {
  if (base.layer !== 'base') throw new Error('La red operativa debe derivarse de la red base');
  const state = cloneState(base);
  for (const inc of incidents) {
    if (inc.status !== 'validated') continue;
    const s = state.get(inc.edgeId);
    if (!s) continue;
    if (inc.impactType === 'blocked') {
      s.blocked = true;
      if (s.blockedBy !== 'base') s.blockedBy = 'incident';
    } else if (inc.impactType === 'congestion') {
      const f = clampFactor(inc.congestionFactor ?? 1);
      if (f > s.factor) {
        s.factor = f;
        s.congestedBy = 'incident';
      }
    }
  }
  return derive(base, 'operational', state);
}

/**
 * Capa 3 — Escenario hipotético sobre una copia de la red operativa.
 * Una simulación nunca puede restablecer una conexión bloqueada por un incidente.
 */
export function buildScenarioNetwork(operational: Network, mods: readonly ScenarioMod[]): Network {
  if (operational.layer !== 'operational') throw new Error('El escenario debe derivarse de la red operativa');
  const state = cloneState(operational);
  for (const m of mods) {
    const s = state.get(m.edgeId);
    if (!s) continue;
    if (m.kind === 'blocked') {
      if (!s.blocked) {
        s.blocked = true;
        s.blockedBy = 'scenario';
      }
    } else {
      const f = clampFactor(m.factor ?? 1);
      if (f > s.factor) {
        s.factor = f;
        s.congestedBy = 'scenario';
      }
    }
  }
  return derive(operational, 'scenario', state);
}

export function effectiveDuration(net: Network, edgeId: string): number {
  const e = net.edgeById.get(edgeId)!;
  const s = net.state.get(edgeId)!;
  return e.durationMin * s.factor;
}

export function isOperational(net: Network, edgeId: string): boolean {
  return !net.state.get(edgeId)?.blocked;
}

/** Vecinos accesibles (excluye conexiones bloqueadas). */
export function openNeighbors(net: Network, nodeId: string): Adjacent[] {
  return (net.adjacency.get(nodeId) ?? []).filter((a) => isOperational(net, a.edgeId));
}
