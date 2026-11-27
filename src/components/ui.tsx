import { useId, type ReactNode } from 'react';
import { Footprints, Sailboat, Bus } from 'lucide-react';
import type { Network, RouteResult, TransportMode } from '../engine/types';
import { formatKm, formatMinutes, formatPEN, MODE_LABEL } from '../lib/format';

export function NodePicker({ label, value, onChange, net }: { label: string; value: string; onChange: (id: string) => void; net: Network }) {
  const id = useId();
  const sorted = [...net.nodes].sort((a, b) => a.name.localeCompare(b.name, 'es'));
  return (
    <label htmlFor={id} className="block">
      <span className="mb-1 block text-xs font-medium text-muted">{label}</span>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded border border-line bg-white px-2.5 py-2 text-sm">
        {sorted.map((n) => (
          <option key={n.id} value={n.id}>
            {n.name} · {n.province}
          </option>
        ))}
      </select>
    </label>
  );
}

export function ModeIcon({ mode, className = 'h-4 w-4' }: { mode: TransportMode; className?: string }) {
  const Icon = mode === 'lake' ? Sailboat : mode === 'walk' ? Footprints : Bus;
  return <Icon className={className} aria-label={MODE_LABEL[mode]} />;
}

export function Stat({ label, value, hint, tone = 'default' }: { label: string; value: ReactNode; hint?: ReactNode; tone?: 'default' | 'bad' | 'warn' | 'good' }) {
  const color = tone === 'bad' ? 'text-red' : tone === 'warn' ? 'text-amber' : tone === 'good' ? 'text-ok' : 'text-ink';
  return (
    <div className="border-l-2 border-line pl-2.5">
      <div className="text-[11px] text-muted">{label}</div>
      <div className={`num text-lg font-semibold leading-tight ${color}`}>{value}</div>
      {hint && <div className="text-[11px] text-muted">{hint}</div>}
    </div>
  );
}

export function RouteSummary({ route, net, title }: { route: RouteResult; net: Network; title: ReactNode }) {
  if (!route.reachable)
    return (
      <div className="rounded border border-red/40 bg-red/5 p-3 text-sm">
        <div className="font-semibold text-red">Destino inaccesible</div>
        <p className="text-muted">No existe ninguna combinación de conexiones operativas entre el origen y el destino.</p>
      </div>
    );
  const name = (id: string) => net.nodeById.get(id)?.name ?? id;
  return (
    <div className="rounded border border-line bg-white">
      <div className="flex items-baseline justify-between border-b border-line px-3 py-2">
        <div className="text-sm font-semibold text-ink">{title}</div>
        <div className="flex gap-1 text-muted">
          {route.modes.map((m) => (
            <ModeIcon key={m} mode={m} />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 px-3 py-2">
        <Stat label="Duración" value={formatMinutes(route.totalDurationMin)} />
        <Stat label="Costo estimado" value={formatPEN(route.totalCostPen)} />
        <Stat label="Distancia" value={formatKm(route.totalDistanceKm)} />
      </div>
      <div className="px-3 pb-1 text-[11px] text-muted">
        {route.segments.length} etapas · {route.modeChanges} {route.modeChanges === 1 ? 'cambio' : 'cambios'} de modalidad
      </div>
      {route.segments.length > 0 && (
        <ol className="space-y-0 px-3 pb-3 pt-1 text-sm">
          {route.segments.map((s) => (
            <li key={s.edgeId} className="flex items-start gap-2 border-l-2 py-1 pl-2" style={{ borderColor: s.mode === 'lake' ? '#2f8fd0' : s.mode === 'walk' ? '#5b7a74' : '#0f9d8e', borderStyle: s.mode === 'road' ? 'solid' : 'dashed' }}>
              <ModeIcon mode={s.mode} className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted" />
              <div className="min-w-0 flex-1">
                <div className="truncate">
                  {name(s.from)} → {name(s.to)}
                </div>
                <div className="text-[11px] text-muted">
                  {MODE_LABEL[s.mode]} · {formatKm(s.distanceKm)} · {formatMinutes(s.durationMin)}
                  {s.factor > 1 && <span className="text-amber"> (congestión ×{s.factor.toFixed(1)})</span>} · {formatPEN(s.costPen)}
                </div>
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export function Notice({ children, tone = 'info' }: { children: ReactNode; tone?: 'info' | 'warn' | 'bad' | 'good' }) {
  const cls =
    tone === 'warn' ? 'border-amber/50 bg-amber-l/15' : tone === 'bad' ? 'border-red/40 bg-red/5 text-red' : tone === 'good' ? 'border-ok/40 bg-ok/5 text-ok' : 'border-line bg-white';
  return <div className={`rounded border px-3 py-2 text-sm ${cls}`}>{children}</div>;
}

export function Panel({ children }: { children: ReactNode }) {
  return <aside className="flex flex-col gap-3 overflow-y-auto border-line bg-stone p-4 lg:w-[400px] lg:shrink-0 lg:border-r">{children}</aside>;
}

export function MapLayout({ panel, map }: { panel: ReactNode; map: ReactNode }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col-reverse lg:flex-row">
      {panel}
      <div className="h-[55vh] min-h-[320px] lg:h-auto lg:flex-1">{map}</div>
    </div>
  );
}

export function LayerBadge({ layer }: { layer: Network['layer'] }) {
  const label = layer === 'base' ? 'Red base' : layer === 'operational' ? 'Red operativa' : 'Escenario hipotético';
  const cls = layer === 'scenario' ? 'bg-amber-l/30 text-ink border-amber/50' : layer === 'operational' ? 'bg-totora/10 text-totora-d border-totora/40' : 'bg-white text-muted border-line';
  return <span className={`inline-block rounded border px-1.5 py-0.5 text-[11px] font-medium ${cls}`}>{label}</span>;
}
