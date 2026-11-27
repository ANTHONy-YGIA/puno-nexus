import { useCallback, useEffect, useMemo, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useNetwork } from '../../hooks/useNetwork';
import { Notice, Stat } from '../../components/ui';
import { formatDate, INCIDENT_TYPES, IMPACT, SEVERITY, STATUS } from '../../lib/format';
import { StatusBadge, type ReportRow } from '../incidents/MyReportsPage';

type Filter = 'all' | ReportRow['status'];

function ModerationPanel({ r, onDone }: { r: ReportRow; onDone: (msg: string) => void }) {
  const [impact, setImpact] = useState<'blocked' | 'congestion' | 'informational'>(r.incident_type === 'congestion' ? 'congestion' : r.incident_type === 'road_block' ? 'blocked' : 'informational');
  const [factor, setFactor] = useState(1.8);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const run = async (action: 'validate' | 'reject' | 'resolve') => {
    if (busy) return;
    const label = action === 'validate' ? `validar con impacto «${IMPACT[impact]}»` : action === 'reject' ? 'rechazar' : 'marcar como resuelto';
    if (!window.confirm(`¿Confirmas ${label} este reporte?`)) return;
    setBusy(true);
    setErr(null);
    const res =
      action === 'validate'
        ? await supabase!.rpc('validate_incident', { p_id: r.id, p_impact: impact, p_factor: impact === 'congestion' ? factor : null, p_note: note || null })
        : action === 'reject'
          ? await supabase!.rpc('reject_incident', { p_id: r.id, p_note: note || null })
          : await supabase!.rpc('resolve_incident', { p_id: r.id, p_note: note || null });
    setBusy(false);
    if (res.error) setErr(res.error.message);
    else onDone(action === 'validate' ? 'Reporte validado: ya forma parte de la red operativa.' : action === 'reject' ? 'Reporte rechazado.' : 'Incidente resuelto: la conexión se recalcula con los demás incidentes activos.');
  };

  if (r.status !== 'pending' && r.status !== 'validated') return null;
  return (
    <div className="mt-2 space-y-2 border-t border-line pt-2 text-xs">
      {r.status === 'pending' && (
        <div className="flex flex-wrap items-end gap-2">
          <label>
            <span className="mb-0.5 block text-muted">Impacto operativo</span>
            <select value={impact} onChange={(e) => setImpact(e.target.value as typeof impact)} className="rounded border border-line px-1.5 py-1">
              <option value="blocked">Bloqueo (excluye la conexión)</option>
              <option value="congestion">Congestión (multiplica el tiempo)</option>
              <option value="informational">Informativo (sin efecto en rutas)</option>
            </select>
          </label>
          {impact === 'congestion' && (
            <label>
              <span className="mb-0.5 block text-muted">Factor ×{factor.toFixed(1)}</span>
              <input type="range" min={1.1} max={3} step={0.1} value={factor} onChange={(e) => setFactor(Number(e.target.value))} className="accent-[#b77f00]" />
            </label>
          )}
        </div>
      )}
      <label className="block">
        <span className="mb-0.5 block text-muted">Observación de moderación (visible para el autor del reporte)</span>
        <input value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} className="w-full rounded border border-line px-1.5 py-1" />
      </label>
      {err && <Notice tone="bad">{err}</Notice>}
      <div className="flex gap-2">
        {r.status === 'pending' ? (
          <>
            <button disabled={busy} onClick={() => void run('validate')} className="rounded bg-totora-d px-2.5 py-1.5 font-semibold text-white disabled:opacity-50">Validar</button>
            <button disabled={busy} onClick={() => void run('reject')} className="rounded border border-red px-2.5 py-1.5 font-semibold text-red disabled:opacity-50">Rechazar</button>
          </>
        ) : (
          <button disabled={busy} onClick={() => void run('resolve')} className="rounded bg-ink px-2.5 py-1.5 font-semibold text-white disabled:opacity-50">Marcar como resuelto</button>
        )}
      </div>
    </div>
  );
}

export function AdminPage() {
  const { edgeLabel, refresh } = useNetwork();
  const [rows, setRows] = useState<(ReportRow & { profiles: { display_name: string } | null })[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>('pending');
  const [typeFilter, setTypeFilter] = useState('all');
  const [open, setOpen] = useState<string | null>(null);
  const [flash, setFlash] = useState<string | null>(null);

  const load = useCallback(async () => {
    const { data, error } = await supabase!
      .from('incident_reports')
      .select('id,reporter_id,edge_id,incident_type,description,severity,status,impact_type,congestion_factor,created_at,reviewed_at,moderation_note,resolved_at,profiles!incident_reports_reporter_id_fkey(display_name)')
      .order('created_at', { ascending: false })
      .limit(200);
    if (error) setError(error.message);
    else {
      setError(null);
      setRows(data as never);
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  const counts = useMemo(() => {
    const c = { pending: 0, validated: 0, rejected: 0, resolved: 0 };
    rows?.forEach((r) => c[r.status]++);
    return c;
  }, [rows]);
  const visible = rows?.filter((r) => (filter === 'all' || r.status === filter) && (typeFilter === 'all' || r.incident_type === typeFilter)) ?? [];

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-6">
      <h1 className="font-display text-2xl font-semibold text-ink">Moderación de reportes</h1>
      <p className="text-sm text-muted">Valida, rechaza o resuelve reportes ciudadanos. Cada acción se ejecuta mediante una operación protegida en PostgreSQL.</p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Pendientes" value={counts.pending} />
        <Stat label="Incidentes activos" value={counts.validated} tone="warn" />
        <Stat label="Rechazados" value={counts.rejected} />
        <Stat label="Resueltos" value={counts.resolved} tone="good" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        <select value={filter} onChange={(e) => setFilter(e.target.value as Filter)} className="rounded border border-line bg-white px-2 py-1.5" aria-label="Filtrar por estado">
          <option value="all">Todos los estados</option>
          {Object.entries(STATUS).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="rounded border border-line bg-white px-2 py-1.5" aria-label="Filtrar por tipo">
          <option value="all">Todos los tipos</option>
          {Object.entries(INCIDENT_TYPES).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
        <button onClick={() => void load()} className="rounded border border-line bg-white px-2 py-1.5">Actualizar</button>
      </div>
      {flash && <div className="mt-3"><Notice tone="good">{flash}</Notice></div>}
      {error && <div className="mt-3"><Notice tone="bad">{error}</Notice></div>}
      {!rows && !error && <p className="mt-4 text-sm text-muted">Cargando…</p>}
      {rows && visible.length === 0 && <p className="mt-4 text-sm text-muted">No hay reportes con estos filtros.</p>}
      <ul className="mt-3 space-y-2">
        {visible.map((r) => (
          <li key={r.id} className="rounded border border-line bg-white p-3 text-sm">
            <button className="w-full text-left" onClick={() => setOpen(open === r.id ? null : r.id)} aria-expanded={open === r.id}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold">{edgeLabel(r.edge_id)} <span className="text-xs font-normal text-muted">({r.edge_id})</span></span>
                <StatusBadge status={r.status} />
              </div>
              <div className="text-xs text-muted">
                {INCIDENT_TYPES[r.incident_type]} · severidad {SEVERITY[r.severity].toLowerCase()} · {formatDate(r.created_at)} · por {r.profiles?.display_name ?? 'usuario'}
              </div>
            </button>
            {open === r.id && (
              <>
                <p className="mt-2">{r.description}</p>
                {r.impact_type && <p className="mt-1 text-xs">Impacto: {IMPACT[r.impact_type]}{r.congestion_factor ? ` ×${Number(r.congestion_factor).toFixed(1)}` : ''}</p>}
                {r.moderation_note && <p className="mt-1 text-xs text-muted">Observación: {r.moderation_note}</p>}
                <ModerationPanel
                  r={r}
                  onDone={(m) => {
                    setFlash(m);
                    setOpen(null);
                    void load();
                    void refresh();
                  }}
                />
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
