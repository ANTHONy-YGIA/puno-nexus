import { useMemo, useState } from 'react';
import { ArrowDownUp, MapPin } from 'lucide-react';
import { latLngBounds } from 'leaflet';
import { useNetwork } from '../../hooks/useNetwork';
import { sameRoute, shortestPath } from '../../engine/dijkstra';
import type { Criterion } from '../../engine/types';
import { NetworkMap, type MapRoute, type NodeMark } from '../../components/NetworkMap';
import { LayerBadge, MapLayout, NodePicker, Notice, Panel, RouteSummary } from '../../components/ui';
import { formatMinutes, formatPEN, IMPACT } from '../../lib/format';

const CRITERIA: { id: Criterion; label: string }[] = [
  { id: 'time', label: 'Menor tiempo' },
  { id: 'cost', label: 'Menor costo' },
  { id: 'distance', label: 'Menor distancia' },
];

export function MobilityPage() {
  const { operational, incidents, edgeLabel } = useNetwork();
  const [origin, setOrigin] = useState('juliaca');
  const [dest, setDest] = useState('taquile');
  const [criterion, setCriterion] = useState<Criterion>('time');
  const [pickNext, setPickNext] = useState<'origin' | 'destination'>('origin');

  const valid = operational.nodeById.has(origin) && operational.nodeById.has(dest);
  const routes = useMemo(() => {
    if (!valid) return null;
    return {
      time: shortestPath(operational, origin, dest, 'time'),
      cost: shortestPath(operational, origin, dest, 'cost'),
      selected: shortestPath(operational, origin, dest, criterion),
    };
  }, [operational, origin, dest, criterion, valid]);

  const coincide = routes && routes.time.reachable && sameRoute(routes.time, routes.cost);
  const other = criterion === 'cost' ? routes?.time : routes?.cost;
  const mapRoutes: MapRoute[] = [];
  if (routes?.selected.reachable) {
    if (other && !sameRoute(other, routes.selected)) mapRoutes.push({ edgeIds: other.segments.map((s) => s.edgeId), kind: 'secondary' });
    mapRoutes.push({ edgeIds: routes.selected.segments.map((s) => s.edgeId), kind: 'primary' });
  }
  const marks: Record<string, NodeMark> = { [origin]: 'origin', [dest]: 'destination' };
  const bounds = useMemo(() => {
    if (!routes?.selected.reachable || routes.selected.nodes.length < 2) return null;
    return latLngBounds(routes.selected.nodes.map((id) => [operational.nodeById.get(id)!.lat, operational.nodeById.get(id)!.lng]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routes?.selected.nodes.join()]);

  const onNodeClick = (id: string) => {
    if (pickNext === 'origin') {
      setOrigin(id);
      setPickNext('destination');
    } else {
      setDest(id);
      setPickNext('origin');
    }
  };
  const routeIncidents = incidents.filter((i) => routes?.selected.segments.some((s) => s.edgeId === i.edgeId));

  return (
    <MapLayout
      panel={
        <Panel>
          <div className="flex items-center justify-between">
            <h1 className="font-display text-xl font-semibold text-ink">Planificar viaje</h1>
            <LayerBadge layer={operational.layer} />
          </div>
          <div className="grid grid-cols-[1fr_auto] items-end gap-2">
            <div className="space-y-2">
              <NodePicker label="Origen" value={origin} onChange={setOrigin} net={operational} />
              <NodePicker label="Destino" value={dest} onChange={setDest} net={operational} />
            </div>
            <button
              type="button"
              onClick={() => {
                setOrigin(dest);
                setDest(origin);
              }}
              className="mb-1 rounded border border-line bg-white p-2 hover:bg-stone-2"
              aria-label="Intercambiar origen y destino"
              title="Intercambiar origen y destino"
            >
              <ArrowDownUp className="h-4 w-4" />
            </button>
          </div>
          <p className="flex items-center gap-1.5 text-xs text-muted">
            <MapPin className="h-3.5 w-3.5" /> Clic en el mapa para elegir el {pickNext === 'origin' ? 'origen' : 'destino'}.
          </p>
          <fieldset>
            <legend className="mb-1 text-xs font-medium text-muted">Optimizar por</legend>
            <div className="grid grid-cols-3 overflow-hidden rounded border border-line bg-white text-sm">
              {CRITERIA.map((c) => (
                <label key={c.id} className={`cursor-pointer px-2 py-1.5 text-center ${criterion === c.id ? 'bg-ink text-white' : 'hover:bg-stone-2'}`}>
                  <input type="radio" name="criterion" value={c.id} checked={criterion === c.id} onChange={() => setCriterion(c.id)} className="sr-only" />
                  {c.label}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="text-muted">Ejemplos:</span>
            <button className="underline decoration-totora underline-offset-2" onClick={() => { setOrigin('juliaca'); setDest('taquile'); }}>
              Juliaca → Taquile
            </button>
            <button className="underline decoration-totora underline-offset-2" onClick={() => { setOrigin('puno'); setDest('desaguadero'); }}>
              Puno → Desaguadero
            </button>
            <button className="underline decoration-totora underline-offset-2" onClick={() => { setOrigin('juliaca'); setDest('uros'); }}>
              Juliaca → Uros
            </button>
          </div>

          {routes && (
            <>
              {origin === dest ? (
                <Notice>Origen y destino coinciden: no hay desplazamiento que calcular.</Notice>
              ) : (
                <RouteSummary route={routes.selected} net={operational} title={CRITERIA.find((c) => c.id === criterion)!.label} />
              )}
              {origin !== dest && routes.time.reachable && (
                <div className="rounded border border-line bg-white p-3 text-sm">
                  <div className="mb-2 font-semibold text-ink">Comparación tiempo vs. costo</div>
                  {coincide ? (
                    <p className="text-muted">Ambos criterios producen el mismo recorrido: es a la vez la opción más rápida y la más económica.</p>
                  ) : (
                    <table className="w-full text-left text-sm">
                      <thead className="text-[11px] text-muted">
                        <tr>
                          <th className="font-normal">Itinerario</th>
                          <th className="font-normal">Duración</th>
                          <th className="font-normal">Costo</th>
                        </tr>
                      </thead>
                      <tbody className="num">
                        <tr>
                          <td className="font-sans">Más rápido</td>
                          <td>{formatMinutes(routes.time.totalDurationMin)}</td>
                          <td>{formatPEN(routes.time.totalCostPen)}</td>
                        </tr>
                        <tr>
                          <td className="font-sans">Más económico</td>
                          <td>{formatMinutes(routes.cost.totalDurationMin)}</td>
                          <td>{formatPEN(routes.cost.totalCostPen)}</td>
                        </tr>
                      </tbody>
                    </table>
                  )}
                  {!coincide && <p className="mt-2 text-[11px] text-muted">En el mapa, la alternativa del otro criterio se dibuja en violeta.</p>}
                </div>
              )}
              {routeIncidents.length > 0 && (
                <Notice tone="warn">
                  La ruta atraviesa {routeIncidents.length} incidente(s) validado(s):{' '}
                  {routeIncidents.map((i) => `${edgeLabel(i.edgeId)} (${IMPACT[i.impactType ?? 'informational']})`).join('; ')}.
                </Notice>
              )}
            </>
          )}
        </Panel>
      }
      map={<NetworkMap net={operational} routes={mapRoutes} nodeMarks={marks} onNodeClick={onNodeClick} focusBounds={bounds} />}
    />
  );
}
