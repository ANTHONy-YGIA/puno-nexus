import { useMemo, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useNetwork } from '../../hooks/useNetwork';
import { useAuth } from '../auth/AuthContext';
import { supabase } from '../../lib/supabase';
import { NetworkMap } from '../../components/NetworkMap';
import { MapLayout, Notice, Panel } from '../../components/ui';
import { formatDate, IMPACT, INCIDENT_TYPES, SEVERITY } from '../../lib/format';

function ReportForm({ edgeId, setEdgeId }: { edgeId: string; setEdgeId: (id: string) => void }) {
  const { operational, edgeLabel } = useNetwork();
  const [type, setType] = useState('road_block');
  const [severity, setSeverity] = useState('medium');
  const [description, setDescription] = useState('');
  const [busy, setBusy] = useState(false);
  const sending = useRef(false);
  const [msg, setMsg] = useState<{ tone: 'good' | 'bad'; text: string } | null>(null);
  const edges = useMemo(() => [...operational.edges].sort((a, b) => edgeLabel(a.id).localeCompare(edgeLabel(b.id), 'es')), [operational, edgeLabel]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending.current) return;
    setMsg(null);
    const d = description.trim();
    if (!operational.edgeById.has(edgeId)) return setMsg({ tone: 'bad', text: 'Selecciona una conexión existente.' });
    if (d.length < 10 || d.length > 500) return setMsg({ tone: 'bad', text: 'La descripción debe tener entre 10 y 500 caracteres.' });
    if (!window.confirm(`¿Enviar reporte sobre «${edgeLabel(edgeId)}»?`)) return;
    sending.current = true;
    setBusy(true);
    const { error } = await supabase!.from('incident_reports').insert({ edge_id: edgeId, incident_type: type, severity, description: d });
    sending.current = false;
    setBusy(false);
    if (error) return setMsg({ tone: 'bad', text: `No se pudo registrar el reporte: ${error.message}` });
    setDescription('');
    setMsg({ tone: 'good', text: 'Reporte registrado como pendiente. Puedes seguir su estado en «Mis reportes».' });
  };

  return (
    <form onSubmit={submit} className="space-y-2 rounded border border-line bg-white p-3 text-sm" noValidate>
      <h2 className="font-semibold text-ink">Reportar un incidente</h2>
      <label className="block">
        <span className="mb-1 block text-xs text-muted">Conexión afectada (o haz clic en el mapa)</span>
        <select value={edgeId} onChange={(e) => setEdgeId(e.target.value)} className="w-full rounded border border-line px-2 py-1.5" required>
          {edges.map((e) => (
            <option key={e.id} value={e.id}>
              {edgeLabel(e.id)}
            </option>
          ))}
        </select>
      </label>
      <div className="grid grid-cols-2 gap-2">
        <label className="block">
          <span className="mb-1 block text-xs text-muted">Tipo</span>
          <select value={type} onChange={(e) => setType(e.target.value)} className="w-full rounded border border-line px-2 py-1.5">
            {Object.entries(INCIDENT_TYPES).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-xs text-muted">Severidad orientativa</span>
          <select value={severity} onChange={(e) => setSeverity(e.target.value)} className="w-full rounded border border-line px-2 py-1.5">
            {Object.entries(SEVERITY).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="block">
        <span className="mb-1 block text-xs text-muted">Descripción ({description.trim().length}/500). No incluyas datos personales.</span>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} maxLength={500} rows={3} className="w-full rounded border border-line px-2 py-1.5" required />
      </label>
      <p className="text-xs text-muted">Tu reporte será revisado antes de afectar las rutas públicas.</p>
      {msg && <Notice tone={msg.tone}>{msg.text}</Notice>}
      <button disabled={busy} className="w-full rounded bg-ink px-3 py-2 font-semibold text-white disabled:opacity-50">
        {busy ? 'Enviando…' : 'Enviar reporte'}
      </button>
    </form>
  );
}

export function IncidentsPage() {
  const { operational, incidents, incidentsError, edgeLabel, source } = useNetwork();
  const { session } = useAuth();
  const [edgeId, setEdgeId] = useState('e01');

  return (
    <MapLayout
      panel={
        <Panel>
          <h1 className="font-display text-xl font-semibold text-ink">Incidentes activos</h1>
          <p className="text-xs text-muted">Reportes ciudadanos validados por la moderación de la plataforma. No constituyen información oficial de una autoridad de transporte.</p>
          {incidentsError ? (
            <Notice tone="warn">{incidentsError}</Notice>
          ) : incidents.length === 0 ? (
            <Notice>No hay incidentes validados activos. Toda la red opera con sus valores base.</Notice>
          ) : (
            <ul className="space-y-2">
              {incidents.map((i) => (
                <li key={i.id} className={`rounded border-l-4 bg-white p-2 text-sm ${i.impactType === 'blocked' ? 'border-red' : i.impactType === 'congestion' ? 'border-amber' : 'border-lake'}`}>
                  <button className="w-full text-left" onClick={() => setEdgeId(i.edgeId)}>
                    <div className="font-semibold">{edgeLabel(i.edgeId)}</div>
                    <div className="text-xs text-muted">
                      {INCIDENT_TYPES[i.incidentType]} · Impacto: {IMPACT[i.impactType ?? 'informational']}
                      {i.impactType === 'congestion' && i.congestionFactor ? ` ×${i.congestionFactor.toFixed(1)}` : ''} · validado {formatDate(i.validatedAt)}
                    </div>
                    <p className="mt-1 text-xs">{i.description}</p>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {source === 'supabase' &&
            (session ? (
              <ReportForm edgeId={edgeId} setEdgeId={setEdgeId} />
            ) : (
              <Notice>
                <Link to="/acceso" state={{ from: '/incidentes' }} className="font-semibold text-totora-d underline">Inicia sesión</Link> para reportar un incidente.
              </Notice>
            ))}
        </Panel>
      }
      map={<NetworkMap net={operational} selectedEdge={edgeId} onEdgeClick={setEdgeId} />}
    />
  );
}
