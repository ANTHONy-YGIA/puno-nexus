import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../auth/AuthContext';
import { useNetwork } from '../../hooks/useNetwork';
import { Notice } from '../../components/ui';
import { formatDate, IMPACT, INCIDENT_TYPES, STATUS } from '../../lib/format';

export interface ReportRow {
  id: string;
  reporter_id: string;
  edge_id: string;
  incident_type: string;
  description: string;
  severity: string;
  status: 'pending' | 'validated' | 'rejected' | 'resolved';
  impact_type: string | null;
  congestion_factor: number | null;
  created_at: string;
  reviewed_at: string | null;
  moderation_note: string | null;
  resolved_at: string | null;
}

export const STATUS_STYLE: Record<ReportRow['status'], string> = {
  pending: 'border-ink/40 bg-white text-ink',
  validated: 'border-totora bg-totora/10 text-totora-d',
  rejected: 'border-red/50 bg-red/5 text-red',
  resolved: 'border-ok/50 bg-ok/5 text-ok',
};
export const STATUS_MARK: Record<ReportRow['status'], string> = { pending: '◷', validated: '●', rejected: '✕', resolved: '✓' };

export function StatusBadge({ status }: { status: ReportRow['status'] }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[11px] font-semibold ${STATUS_STYLE[status]}`}>
      <span aria-hidden>{STATUS_MARK[status]}</span> {STATUS[status]}
    </span>
  );
}

export function MyReportsPage() {
  const { session } = useAuth();
  const { edgeLabel } = useNetwork();
  const [rows, setRows] = useState<ReportRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    const { data, error } = await supabase!
      .from('incident_reports')
      .select('id,reporter_id,edge_id,incident_type,description,severity,status,impact_type,congestion_factor,created_at,reviewed_at,moderation_note,resolved_at')
      .eq('reporter_id', session!.user.id)
      .order('created_at', { ascending: false });
    if (error) setError(error.message);
    else setRows(data as ReportRow[]);
  }, [session]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6">
      <div className="flex items-baseline justify-between">
        <h1 className="font-display text-2xl font-semibold text-ink">Mis reportes</h1>
        <Link to="/incidentes" className="text-sm text-totora-d underline underline-offset-2">Crear un reporte</Link>
      </div>
      {error && <Notice tone="bad">No se pudieron cargar tus reportes: {error}</Notice>}
      {!rows && !error && <p className="mt-4 text-sm text-muted">Cargando…</p>}
      {rows && rows.length === 0 && <p className="mt-4 text-sm text-muted">Aún no has enviado reportes. Reporta un incidente desde la sección Incidentes.</p>}
      <ul className="mt-4 space-y-2">
        {rows?.map((r) => (
          <li key={r.id} className="rounded border border-line bg-white p-3 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold">{edgeLabel(r.edge_id)}</span>
              <StatusBadge status={r.status} />
            </div>
            <div className="text-xs text-muted">
              {INCIDENT_TYPES[r.incident_type]} · enviado {formatDate(r.created_at)}
              {r.reviewed_at && ` · revisado ${formatDate(r.reviewed_at)}`}
              {r.resolved_at && ` · resuelto ${formatDate(r.resolved_at)}`}
            </div>
            <p className="mt-1">{r.description}</p>
            {r.impact_type && (
              <p className="mt-1 text-xs">
                Impacto operativo asignado: <strong>{IMPACT[r.impact_type]}</strong>
                {r.congestion_factor ? ` ×${Number(r.congestion_factor).toFixed(1)}` : ''}
              </p>
            )}
            {r.moderation_note && <p className="mt-1 rounded bg-stone px-2 py-1 text-xs">Observación de moderación: {r.moderation_note}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
