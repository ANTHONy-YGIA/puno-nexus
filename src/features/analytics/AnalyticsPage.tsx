import { useMemo, useState } from 'react';
import { latLngBounds } from 'leaflet';
import { useNetwork } from '../../hooks/useNetwork';
import { computeMetrics, edgeRemovalImpact } from '../../engine/analysis';
import { connectedComponents } from '../../engine/connectivity';
import { NetworkMap, type NodeMark } from '../../components/NetworkMap';
import { LayerBadge, MapLayout, Panel, Stat } from '../../components/ui';
import { formatPct } from '../../lib/format';

export function AnalyticsPage() {
  const { base, operational, nodeName, edgeLabel } = useNetwork();
  const [layer, setLayer] = useState<'base' | 'operational'>('operational');
  const [focus, setFocus] = useState<{ kind: 'edge' | 'node'; id: string } | null>(null);
  const net = layer === 'base' ? base : operational;

  const m = useMemo(() => computeMetrics(net, 'juliaca'), [net]);
  const mBase = useMemo(() => computeMetrics(base, 'juliaca'), [base]);
  const comps = useMemo(() => connectedComponents(net), [net]);
  const impact = useMemo(() => edgeRemovalImpact(net).filter((x) => x.drop > 1e-9).slice(0, 8), [net]);
  const bridges = useMemo(() => new Set(m.bridges), [m.bridges]);

  const marks: Record<string, NodeMark> = {};
  m.articulationPoints.forEach((id) => (marks[id] = 'articulation'));
  if (comps.length > 1) comps.slice(1).flat().forEach((id) => (marks[id] = 'lost'));
  if (focus?.kind === 'node') marks[focus.id] = 'focus';

  const bounds = useMemo(() => {
    if (!focus) return null;
    const ids = focus.kind === 'node' ? [focus.id] : [net.edgeById.get(focus.id)!.source, net.edgeById.get(focus.id)!.target];
    const b = latLngBounds(ids.map((id) => [net.nodeById.get(id)!.lat, net.nodeById.get(id)!.lng]));
    return b.pad(focus.kind === 'node' ? 0.5 : 0.3);
  }, [focus, net]);

  return (
    <MapLayout
      panel={
        <Panel>
          <div className="flex items-center justify-between">
            <h1 className="font-display text-xl font-semibold text-ink">Inteligencia territorial</h1>
            <LayerBadge layer={net.layer} />
          </div>
          <div className="grid grid-cols-2 overflow-hidden rounded border border-line bg-white text-sm" role="radiogroup" aria-label="Red analizada">
            {(['operational', 'base'] as const).map((l) => (
              <button key={l} role="radio" aria-checked={layer === l} onClick={() => setLayer(l)} className={`px-2 py-1.5 ${layer === l ? 'bg-ink text-white' : 'hover:bg-stone-2'}`}>
                {l === 'operational' ? 'Red operativa' : 'Red base'}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Stat label="Conectividad global" value={formatPct(m.connectivity)} tone={m.connectivity !== null && m.connectivity < 100 ? 'bad' : 'good'} hint={layer === 'operational' ? `base: ${formatPct(mBase.connectivity)}` : undefined} />
            <Stat label="Componentes" value={m.components} />
            <Stat label="Alcanzables desde Juliaca" value={`${m.reachableFromOrigin}/${m.totalNodes}`} />
            <Stat label="Conexiones operativas" value={m.operationalEdges} />
            <Stat label="Puentes" value={m.bridges.length} tone="warn" />
            <Stat label="Articulaciones" value={m.articulationPoints.length} tone="warn" />
          </div>
          <p className="text-xs text-muted">
            Conectividad global = porcentaje de pares de localidades que pueden comunicarse: 100·Σnᵢ(nᵢ−1)/(N(N−1)).
          </p>
          {comps.length > 1 && (
            <div className="rounded border border-red/40 bg-red/5 p-2 text-xs">
              <strong className="text-red">Localidades desconectadas del componente principal:</strong> {comps.slice(1).flat().map(nodeName).join(', ')}
            </div>
          )}

          <section className="rounded border border-line bg-white p-3 text-sm">
            <h2 className="font-semibold text-ink">Conexiones críticas (puentes)</h2>
            <p className="mb-2 text-xs text-muted">Una conexión es un puente del grafo cuando su eliminación aumenta el número de componentes conexas.</p>
            <ul className="max-h-48 space-y-0.5 overflow-y-auto">
              {m.bridges.map((id) => (
                <li key={id}>
                  <button onClick={() => setFocus({ kind: 'edge', id })} className={`w-full rounded px-1.5 py-0.5 text-left hover:bg-stone-2 ${focus?.id === id ? 'bg-stone-2 font-semibold' : ''}`}>
                    {edgeLabel(id)}
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded border border-line bg-white p-3 text-sm">
            <h2 className="font-semibold text-ink">Puntos de articulación</h2>
            <p className="mb-2 text-xs text-muted">Localidades cuya caída separaría la red en partes incomunicadas.</p>
            <div className="flex flex-wrap gap-1">
              {m.articulationPoints.map((id) => (
                <button key={id} onClick={() => setFocus({ kind: 'node', id })} className={`rounded border px-1.5 py-0.5 text-xs ${focus?.id === id ? 'border-ink bg-ink text-white' : 'border-amber/50 bg-amber-l/20'}`}>
                  {nodeName(id)}
                </button>
              ))}
            </div>
          </section>

          <section className="rounded border border-line bg-white p-3 text-sm">
            <h2 className="font-semibold text-ink">Impacto de eliminar cada conexión</h2>
            <p className="mb-2 text-xs text-muted">Puntos de conectividad global perdidos al bloquear individualmente cada conexión (criticidad operativa, no solo estructural).</p>
            <ol className="space-y-1">
              {impact.map(({ edgeId, drop }) => (
                <li key={edgeId}>
                  <button onClick={() => setFocus({ kind: 'edge', id: edgeId })} className="w-full text-left">
                    <div className="flex justify-between text-xs">
                      <span>{edgeLabel(edgeId)}</span>
                      <span className="num">−{drop.toFixed(1)} pts</span>
                    </div>
                    <div className="h-1.5 w-full bg-stone-2">
                      <div className="h-1.5 bg-red" style={{ width: `${Math.min(100, drop)}%` }} />
                    </div>
                  </button>
                </li>
              ))}
            </ol>
          </section>
        </Panel>
      }
      map={<NetworkMap net={net} nodeMarks={marks} emphasizeEdges={bridges} selectedEdge={focus?.kind === 'edge' ? focus.id : null} onEdgeClick={(id) => setFocus({ kind: 'edge', id })} focusBounds={bounds} />}
    />
  );
}
