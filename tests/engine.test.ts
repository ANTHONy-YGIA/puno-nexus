import { describe, expect, it } from 'vitest';
import { buildBaseNetwork, buildOperationalNetwork, buildScenarioNetwork } from '../src/engine/graph';
import { shortestPath } from '../src/engine/dijkstra';
import { connectedComponents, connectivityLoss, globalConnectivity, reachableFrom } from '../src/engine/connectivity';
import { findCriticalElements } from '../src/engine/tarjan';
import type { EngineIncident, TransportEdge, TransportNode } from '../src/engine/types';

const node = (id: string): TransportNode => ({ id, name: id, lat: 0, lng: 0, type: 'town', province: 'X' });
const edge = (id: string, source: string, target: string, min: number, pen: number, mode: TransportEdge['mode'] = 'road'): TransportEdge => ({
  id, source, target, distanceKm: min, durationMin: min, costPen: pen, mode, baseOperational: true, estimated: true,
});

/*
 *   A --10/S5-- B --10/S5-- C        (rápida y cara)
 *   A ------30/S1---------- C        (lenta y barata)
 *   C --5-- D (puente)   E aislado (sin conexiones)
 */
const nodes = ['A', 'B', 'C', 'D', 'E'].map(node);
const edges = [edge('ab', 'A', 'B', 10, 5), edge('bc', 'B', 'C', 10, 5), edge('ac', 'A', 'C', 30, 1, 'lake'), edge('cd', 'C', 'D', 5, 1, 'walk')];
const base = buildBaseNetwork(nodes, edges);
const op = (incs: EngineIncident[] = []) => buildOperationalNetwork(base, incs);
const inc = (id: string, edgeId: string, status: EngineIncident['status'], impactType: EngineIncident['impactType'], f: number | null = null): EngineIncident => ({
  id, edgeId, status, impactType, congestionFactor: f,
});

describe('Dijkstra', () => {
  it('1. encuentra la ruta óptima por tiempo', () => {
    const r = shortestPath(op(), 'A', 'C', 'time');
    expect(r.segments.map((s) => s.edgeId)).toEqual(['ab', 'bc']);
    expect(r.totalDurationMin).toBe(20);
  });
  it('2. encuentra la ruta óptima por costo', () => {
    const r = shortestPath(op(), 'A', 'C', 'cost');
    expect(r.segments.map((s) => s.edgeId)).toEqual(['ac']);
    expect(r.totalCostPen).toBe(1);
  });
  it('3 y 5. una conexión bloqueada no aparece y se elige la alternativa', () => {
    const net = buildScenarioNetwork(op(), [{ edgeId: 'bc', kind: 'blocked' }]);
    const r = shortestPath(net, 'A', 'C', 'time');
    expect(r.segments.map((s) => s.edgeId)).toEqual(['ac']);
  });
  it('4. la congestión multiplica el peso temporal y cambia la ruta', () => {
    const net = buildScenarioNetwork(op(), [{ edgeId: 'ab', kind: 'congestion', factor: 3 }]);
    expect(shortestPath(net, 'A', 'B', 'time').totalDurationMin).toBe(30);
    expect(shortestPath(net, 'A', 'C', 'time').segments.map((s) => s.edgeId)).toEqual(['ac']);
    // el costo no se altera por congestión
    expect(shortestPath(net, 'A', 'B', 'cost').totalCostPen).toBe(5);
  });
  it('6. detecta destino inaccesible y origen = destino', () => {
    expect(shortestPath(op(), 'A', 'E', 'time').reachable).toBe(false);
    const same = shortestPath(op(), 'A', 'A', 'time');
    expect(same.reachable).toBe(true);
    expect(same.totalDurationMin).toBe(0);
  });
  it('cuenta cambios de modalidad sin contar el primer medio', () => {
    const r = shortestPath(op(), 'A', 'D', 'cost');
    expect(r.modes).toEqual(['lake', 'walk']);
    expect(r.modeChanges).toBe(1);
  });
});

describe('Conectividad', () => {
  it('7. BFS identifica nodos alcanzables', () => {
    expect([...reachableFrom(op(), 'A')].sort()).toEqual(['A', 'B', 'C', 'D']);
  });
  it('8. calcula componentes conexas', () => {
    expect(connectedComponents(op()).map((c) => c.length)).toEqual([4, 1]);
  });
  it('12. calcula la conectividad global', () => {
    // componentes 4 y 1 → 4·3 / (5·4) = 60 %
    expect(globalConnectivity(op())).toBeCloseTo(60);
    expect(globalConnectivity(buildBaseNetwork([], []))).toBeNull();
    expect(globalConnectivity(buildBaseNetwork([node('X')], []))).toBe(100);
  });
  it('distingue nodos que pierden conectividad de los ya desconectados', () => {
    const after = buildScenarioNetwork(op(), [{ edgeId: 'cd', kind: 'blocked' }]);
    const loss = connectivityLoss(op(), after, 'A');
    expect(loss.lost).toEqual(['D']);
    expect(loss.previouslyDisconnected).toEqual(['E']);
  });
});

describe('Tarjan', () => {
  it('9 y 11. identifica puentes y no marca aristas de ciclos', () => {
    const { bridges } = findCriticalElements(op());
    expect(bridges).toEqual(['cd']);
  });
  it('10. identifica puntos de articulación', () => {
    expect(findCriticalElements(op()).articulationPoints).toEqual(['C']);
  });
  it('conexiones paralelas no son puentes', () => {
    const net = buildOperationalNetwork(buildBaseNetwork([node('P'), node('Q')], [edge('p1', 'P', 'Q', 1, 1), edge('p2', 'P', 'Q', 2, 1)]), []);
    expect(findCriticalElements(net).bridges).toEqual([]);
  });
  it('recalcula al cambiar la red: bloquear un ciclo crea puentes', () => {
    const net = buildScenarioNetwork(op(), [{ edgeId: 'ac', kind: 'blocked' }]);
    expect(findCriticalElements(net).bridges.sort()).toEqual(['ab', 'bc', 'cd']);
  });
});

describe('Capas de red e incidentes', () => {
  it('13 y 14. reiniciar el escenario recupera la red operativa y la base no cambia', () => {
    const operational = op([inc('i1', 'ab', 'validated', 'congestion', 2)]);
    const scen = buildScenarioNetwork(operational, [{ edgeId: 'bc', kind: 'blocked' }]);
    expect(scen.state.get('bc')!.blocked).toBe(true);
    expect(operational.state.get('bc')!.blocked).toBe(false);
    expect(base.state.get('ab')!.factor).toBe(1);
    const reset = buildScenarioNetwork(operational, []);
    expect([...reset.state.entries()]).toEqual([...operational.state.entries()]);
  });
  it('15. pendientes, rechazados, resueltos e informativos no modifican la red', () => {
    const net = op([
      inc('i1', 'ab', 'pending', 'blocked'),
      inc('i2', 'bc', 'rejected', 'blocked'),
      inc('i3', 'ac', 'resolved', 'blocked'),
      inc('i4', 'cd', 'validated', 'informational'),
    ]);
    for (const e of edges) expect(net.state.get(e.id)).toEqual(base.state.get(e.id));
  });
  it('16. incidentes validados modifican la red según su impacto', () => {
    const net = op([inc('i1', 'ab', 'validated', 'blocked'), inc('i2', 'bc', 'validated', 'congestion', 2.5)]);
    expect(net.state.get('ab')!.blocked).toBe(true);
    expect(net.state.get('bc')!.factor).toBe(2.5);
  });
  it('17 y 18. resolver elimina su impacto pero no el de otros incidentes activos', () => {
    const active = [inc('i1', 'ab', 'validated', 'blocked'), inc('i2', 'ab', 'validated', 'congestion', 2), inc('i3', 'ab', 'validated', 'congestion', 1.5)];
    expect(op(active).state.get('ab')!.blocked).toBe(true);
    const afterResolve = op([{ ...active[0], status: 'resolved' }, active[1], active[2]]);
    expect(afterResolve.state.get('ab')!.blocked).toBe(false);
    expect(afterResolve.state.get('ab')!.factor).toBe(2); // mayor factor activo
    const allResolved = op(active.map((a) => ({ ...a, status: 'resolved' as const })));
    expect(allResolved.state.get('ab')).toEqual(base.state.get('ab'));
  });
  it('una simulación no puede restablecer un bloqueo operativo', () => {
    const operational = op([inc('i1', 'ab', 'validated', 'blocked')]);
    const scen = buildScenarioNetwork(operational, [{ edgeId: 'ab', kind: 'congestion', factor: 1 }]);
    expect(scen.state.get('ab')!.blocked).toBe(true);
    expect(scen.state.get('ab')!.blockedBy).toBe('incident');
  });
});
