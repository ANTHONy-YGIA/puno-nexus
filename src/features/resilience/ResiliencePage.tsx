import { useMemo, useState } from 'react';
import { FlaskConical, RotateCcw, X } from 'lucide-react';
import { useNetwork } from '../../hooks/useNetwork';
import { buildScenarioNetwork } from '../../engine/graph';
import { shortestPath } from '../../engine/dijkstra';
import { connectivityLoss } from '../../engine/connectivity';
import { compareRoutes, computeMetrics, type Delta } from '../../engine/analysis';
import type { Criterion, ScenarioMod } from '../../engine/types';
import { SCENARIOS } from '../../data/scenarios';
import { NetworkMap, type MapRoute, type NodeMark } from '../../components/NetworkMap';
import { MapLayout, NodePicker, Notice, Panel, RouteSummary } from '../../components/ui';
import { formatKm, formatMinutes, formatPct, formatPEN, MODE_LABEL, signed } from '../../lib/format';

function DeltaRow({ label, d, fmt }: { label: string; d: Delta | null; fmt: (n: number) => string }) {
  if (!d) return null;
  const worse = d.abs > 1e-9;
  return (
    <tr className="border-t border-line">
      <td className="py-1 pr-2 text-muted">{label}</td>
      <td className="num py-1 pr-2">{fmt(d.before)}</td>
      <td className="num py-1 pr-2">{fmt(d.after)}</td>
      <td className={`num py-1 ${worse ? 'text-red' : d.abs < -1e-9 ? 'text-ok' : 'text-muted'}`}>
        {signed(d.abs, fmt)}
        {d.pct !== null && Math.abs(d.abs) > 1e-9 ? ` (${d.pct > 0 ? '+' : ''}${d.pct.toFixed(0)} %)` : ''}
      </td>
    </tr>
  );
}

export function ResiliencePage() {
  const { operational, nodeName, edgeLabel } = useNetwork();
  const [mods, setMods] = useState<ScenarioMod[]>([]);
  const [origin, setOrigin] = useState('juliaca');
  const [dest, setDest] = useState('puno');
  const [criterion] = useState<Criterion>('time');
  const [selected, setSelected] = useState<string | null>(null);
  const [activePreset, setActivePreset] = useState<string | null>(null);

  const scenario = useMemo(() => buildScenarioNetwork(operational, mods), [operational, mods]);
  const ref = useMemo(() => shortestPath(operational, origin, dest, criterion), [operational, origin, dest, criterion]);
  const alt = useMemo(() => shortestPath(scenario, origin, dest, criterion), [scenario, origin, dest, criterion]);
  const cmp = compareRoutes(ref, alt);
  const mBefore = useMemo(() => computeMetrics(operational, origin), [operational, origin]);
  const mAfter = useMemo(() => computeMetrics(scenario, origin), [scenario, origin]);
  const loss = useMemo(() => connectivityLoss(operational, scenario, origin), [operational, scenario, origin]);

  const setMod = (edgeId: string, mod: ScenarioMod | null) => {
    setActivePreset(null);
    setMods((prev) => {
      const rest = prev.filter((m) => m.edgeId !== edgeId);
      return mod ? [...rest, mod] : rest;
    });
  };
  const applyPreset = (id: string) => {
    const p = SCENARIOS.find((s) => s.id === id)!;
    setMods(p.mods);
    setOrigin(p.origin);
    setDest(p.destination);
    setSelected(p.mods[0]?.edgeId ?? null);
    setActivePreset(id);
  };
  const reset = () => {
    setMods([]);
    setActivePreset(null);
  };

  const marks: Record<string, NodeMark> = {};
  loss.lost.forEach((id) => (marks[id] = 'lost'));
  loss.previouslyDisconnected.forEach((id) => (marks[id] = 'unreachable'));
  marks[origin] = 'origin';
  if (dest !== origin) marks[dest] = loss.lost.includes(dest) ? 'lost' : 'destination';

  const routes: MapRoute[] = [];
  if (ref.reachable) routes.push({ edgeIds: ref.segments.map((s) => s.edgeId), kind: 'reference' });
  if (alt.reachable) routes.push({ edgeIds: alt.segments.map((s) => s.edgeId), kind: 'primary' });

  const selEdge = selected ? operational.edgeById.get(selected) : null;
  const selOpState = selected ? operational.state.get(selected) : null;
  const selMod = mods.find((m) => m.edgeId === selected);
  const simulating = mods.length > 0;

  return (
    <MapLayout
      panel={
        <Panel>
          <div className="flex items-center justify-between">
            <h1 className="font-display text-xl font-semibold text-ink">Simulador de resiliencia</h1>
            {simulating ? (
              <span className="flex items-center gap-1 rounded bg-amber-l px-2 py-0.5 text-xs font-semibold text-ink" role="status">
                <FlaskConical className="h-3.5 w-3.5" /> Modo simulación
              </span>
            ) : (
              <span className="text-xs text-muted">Sin modificaciones</span>
            )}
          </div>
          <p className="text-xs text-muted">
            Compara la <strong>red operativa</strong> (incidentes validados) con un <strong>escenario hipotético</strong>. Las simulaciones no crean reportes, no se guardan y no afectan a otros usuarios.
          </p>

          <div>
            <div className="mb-1 text-xs font-medium text-muted">Escenarios predefinidos</div>
            <div className="grid grid-cols-2 gap-1.5">
              {SCENARIOS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => applyPreset(s.id)}
                  className={`rounded border px-2 py-1.5 text-left text-xs ${activePreset === s.id ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:bg-stone-2'}`}
                  title={s.summary}
                >
                  <span className="font-semibold">{s.id}.</span> {s.title}
                </button>
              ))}
            </div>
            {activePreset && <p className="mt-1.5 text-xs text-muted">{SCENARIOS.find((s) => s.id === activePreset)!.summary}</p>}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <NodePicker label="Origen" value={origin} onChange={setOrigin} net={operational} />
            <NodePicker label="Destino" value={dest} onChange={setDest} net={operational} />
          </div>

          <div className="rounded border border-line bg-white p-3 text-sm">
            {!selEdge ? (
              <p className="text-muted">Selecciona una conexión en el mapa para bloquearla o congestionarla.</p>
            ) : (
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-semibold text-ink">{edgeLabel(selEdge.id)}</div>
                    <div className="text-xs text-muted">
                      {MODE_LABEL[selEdge.mode]} · {formatKm(selEdge.distanceKm)} · {formatMinutes(selEdge.durationMin)} base · {formatPEN(selEdge.costPen)} · {selEdge.id}
                    </div>
                  </div>
                  <button onClick={() => setSelected(null)} aria-label="Cerrar selección" className="text-muted">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                {selOpState?.blocked ? (
                  <Notice tone="bad">Bloqueada por un incidente operativo activo. La simulación no puede restablecerla.</Notice>
                ) : (
                  <>
                    {selOpState && selOpState.factor > 1 && <p className="text-xs text-amber">Congestión operativa vigente ×{selOpState.factor.toFixed(1)}.</p>}
                    <div className="flex gap-2">
                      <button
                        onClick={() => setMod(selEdge.id, selMod?.kind === 'blocked' ? null : { edgeId: selEdge.id, kind: 'blocked' })}
                        className={`flex-1 rounded px-2 py-1.5 text-xs font-semibold ${selMod?.kind === 'blocked' ? 'border border-line bg-white text-ink' : 'bg-red text-white'}`}
                      >
                        {selMod?.kind === 'blocked' ? 'Restablecer conexión' : 'Simular bloqueo'}
                      </button>
                    </div>
                    <label className="block text-xs">
                      <span className="text-muted">
                        Factor de congestión hipotético: <strong className="num text-ink">×{(selMod?.kind === 'congestion' ? selMod.factor ?? 1 : 1).toFixed(1)}</strong>
                      </span>
                      <input
                        type="range"
                        min={1}
                        max={3}
                        step={0.1}
                        value={selMod?.kind === 'congestion' ? selMod.factor ?? 1 : 1}
                        disabled={selMod?.kind === 'blocked'}
                        onChange={(e) => {
                          const f = Number(e.target.value);
                          setMod(selEdge.id, f <= 1 ? null : { edgeId: selEdge.id, kind: 'congestion', factor: f });
                        }}
                        className="w-full accent-[#b77f00]"
                      />
                    </label>
                  </>
                )}
              </div>
            )}
          </div>

          {mods.length > 0 && (
            <div className="text-xs">
              <div className="mb-1 flex items-center justify-between">
                <span className="font-medium text-muted">Modificaciones hipotéticas ({mods.length})</span>
                <button onClick={reset} className="flex items-center gap-1 text-ink underline underline-offset-2">
                  <RotateCcw className="h-3 w-3" /> Reiniciar escenario
                </button>
              </div>
              <ul className="space-y-1">
                {mods.map((m) => (
                  <li key={m.edgeId} className="flex items-center justify-between rounded border border-line bg-white px-2 py-1">
                    <button className="text-left" onClick={() => setSelected(m.edgeId)}>
                      <span className={m.kind === 'blocked' ? 'text-red' : 'text-amber'}>{m.kind === 'blocked' ? 'Bloqueo' : `Congestión ×${(m.factor ?? 1).toFixed(1)}`}</span> · {edgeLabel(m.edgeId)}
                    </button>
                    <button onClick={() => setMod(m.edgeId, null)} aria-label={`Quitar modificación de ${edgeLabel(m.edgeId)}`}>
                      <X className="h-3.5 w-3.5 text-muted" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded border border-line bg-white p-3 text-sm">
            <div className="mb-1 font-semibold text-ink">
              {nodeName(origin)} → {nodeName(dest)} <span className="text-xs font-normal text-muted">(menor tiempo)</span>
            </div>
            {cmp.status === 'both' && (
              <>
                <p className="mb-1 text-xs text-muted">{cmp.changed ? 'La ruta óptima cambió en el escenario.' : 'La ruta óptima no cambia.'}</p>
                <table className="w-full text-left text-xs">
                  <thead className="text-muted">
                    <tr>
                      <th className="font-normal" />
                      <th className="font-normal">Red operativa</th>
                      <th className="font-normal">Escenario</th>
                      <th className="font-normal">Variación</th>
                    </tr>
                  </thead>
                  <tbody>
                    <DeltaRow label="Tiempo" d={cmp.time} fmt={formatMinutes} />
                    <DeltaRow label="Costo" d={cmp.cost} fmt={formatPEN} />
                    <DeltaRow label="Distancia" d={cmp.distance} fmt={formatKm} />
                  </tbody>
                </table>
              </>
            )}
            {cmp.status === 'lost' && <Notice tone="bad">Sin conexión: el destino queda inaccesible en el escenario (antes: {formatMinutes(ref.totalDurationMin)}).</Notice>}
            {cmp.status === 'none' && <Notice tone="bad">Destino inaccesible ya en la red operativa.</Notice>}
          </div>

          <div className="rounded border border-line bg-white p-3 text-sm">
            <div className="mb-2 font-semibold text-ink">Indicadores de red: operativa → escenario</div>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
              {(
                [
                  ['Conectividad global', formatPct(mBefore.connectivity), formatPct(mAfter.connectivity)],
                  ['Componentes conexas', mBefore.components, mAfter.components],
                  ['Alcanzables desde origen', `${mBefore.reachableFromOrigin}/${mBefore.totalNodes}`, `${mAfter.reachableFromOrigin}/${mAfter.totalNodes}`],
                  ['Conexiones operativas', mBefore.operationalEdges, mAfter.operationalEdges],
                  ['Bloqueadas', mBefore.blockedEdges, mAfter.blockedEdges],
                  ['Congestionadas', mBefore.congestedEdges, mAfter.congestedEdges],
                  ['Puentes', mBefore.bridges.length, mAfter.bridges.length],
                  ['Puntos de articulación', mBefore.articulationPoints.length, mAfter.articulationPoints.length],
                ] as const
              ).map(([k, a, b]) => (
                <div key={k} className="contents">
                  <dt className="text-muted">{k}</dt>
                  <dd className={`num text-right ${String(a) !== String(b) ? 'font-semibold text-red' : ''}`}>
                    {a} → {b}
                  </dd>
                </div>
              ))}
            </dl>
            {loss.lost.length > 0 && (
              <div className="mt-2 text-xs">
                <span className="font-semibold text-red">Pierden conectividad con {nodeName(origin)} ({loss.lost.length}):</span> {loss.lost.map(nodeName).join(', ')}
              </div>
            )}
            {loss.previouslyDisconnected.length > 0 && (
              <div className="mt-1 text-xs text-muted">Ya desconectadas en la red operativa: {loss.previouslyDisconnected.map(nodeName).join(', ')}</div>
            )}
          </div>
          {alt.reachable && cmp.changed && <RouteSummary route={alt} net={scenario} title="Ruta alternativa en el escenario" />}
        </Panel>
      }
      map={<NetworkMap net={scenario} routes={routes} nodeMarks={marks} selectedEdge={selected} onEdgeClick={setSelected} />}
    />
  );
}
