import { describe, expect, it } from 'vitest';
import { EDGES, NODES } from '../src/data/network';
import { SCENARIOS } from '../src/data/scenarios';
import { buildBaseNetwork, buildOperationalNetwork, buildScenarioNetwork } from '../src/engine/graph';
import { shortestPath } from '../src/engine/dijkstra';
import { connectedComponents, connectivityLoss, globalConnectivity } from '../src/engine/connectivity';
import { findCriticalElements } from '../src/engine/tarjan';

const operational = buildOperationalNetwork(buildBaseNetwork(NODES, EDGES), []);
const scen = (id: string) => {
  const s = SCENARIOS.find((x) => x.id === id)!;
  return { s, net: buildScenarioNetwork(operational, s.mods) };
};
const ids = (r: ReturnType<typeof shortestPath>) => r.segments.map((x) => x.edgeId);

describe('Dataset regional', () => {
  it('tiene un tamaño coherente y es conexo en la red base', () => {
    expect(NODES.length).toBeGreaterThanOrEqual(20);
    expect(EDGES.length).toBeGreaterThanOrEqual(30);
    expect(connectedComponents(operational)).toHaveLength(1);
    expect(globalConnectivity(operational)).toBe(100);
  });
});

describe('Escenarios predefinidos', () => {
  it('A: el bloqueo produce una ruta alternativa más larga', () => {
    const { s, net } = scen('A');
    const before = shortestPath(operational, s.origin, s.destination, 'time');
    const after = shortestPath(net, s.origin, s.destination, 'time');
    expect(after.reachable).toBe(true);
    expect(ids(after)).not.toContain('e02');
    expect(after.totalDurationMin).toBeGreaterThan(before.totalDurationMin);
    expect(after.modes).toContain('lake');
  });
  it('B: la conexión bloqueada es un puente y aísla el corredor sur', () => {
    const { s, net } = scen('B');
    expect(findCriticalElements(operational).bridges).toContain('e25');
    expect(shortestPath(net, s.origin, s.destination, 'time').reachable).toBe(false);
    expect(connectedComponents(net)).toHaveLength(2);
    expect(globalConnectivity(net)!).toBeLessThan(100);
    const loss = connectivityLoss(operational, net, 'puno');
    expect(loss.lost.sort()).toEqual(['acora', 'chucuito', 'desaguadero', 'ilave', 'juli', 'pomata', 'yunguyo']);
  });
  it('C: Juliaca → Taquile combina vía terrestre, lacustre y peatonal', () => {
    const r = shortestPath(operational, 'juliaca', 'taquile', 'time');
    expect(r.modes.sort()).toEqual(['lake', 'road', 'walk']);
    const byCost = shortestPath(operational, 'juliaca', 'taquile', 'cost');
    expect(byCost.totalCostPen).toBeLessThan(r.totalCostPen);
  });
  it('D: la congestión aumenta la duración y cambia la ruta óptima', () => {
    const { s, net } = scen('D');
    const before = shortestPath(operational, s.origin, s.destination, 'time');
    const after = shortestPath(net, s.origin, s.destination, 'time');
    expect(ids(before)).toContain('e09');
    expect(ids(after)).not.toContain('e09');
    expect(after.totalDurationMin).toBeGreaterThan(before.totalDurationMin);
  });
});
