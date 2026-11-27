import type { TransportMode } from '../engine/types';

const pen = new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN', minimumFractionDigits: 2 });
export const formatPEN = (v: number) => pen.format(v);
export const formatKm = (v: number) => `${v.toLocaleString('es-PE', { maximumFractionDigits: 1 })} km`;
export function formatMinutes(v: number) {
  const m = Math.round(v);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `${h} h ${r} min` : `${h} h`;
}
export const formatPct = (v: number | null) => (v === null ? '—' : `${v.toLocaleString('es-PE', { maximumFractionDigits: 1 })} %`);
export const formatDate = (iso: string) =>
  new Date(iso).toLocaleString('es-PE', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Lima' });

export const MODE_LABEL: Record<TransportMode, string> = { road: 'Terrestre', lake: 'Lacustre', walk: 'Peatonal' };

export const INCIDENT_TYPES: Record<string, string> = {
  road_block: 'Bloqueo vial',
  congestion: 'Congestión',
  accident: 'Accidente',
  roadworks: 'Obras',
  weather: 'Condiciones climáticas',
  lake_disruption: 'Interrupción lacustre',
  other: 'Otro incidente de transporte',
};
export const SEVERITY: Record<string, string> = { low: 'Baja', medium: 'Media', high: 'Alta' };
export const STATUS: Record<string, string> = { pending: 'Pendiente', validated: 'Validado', rejected: 'Rechazado', resolved: 'Resuelto' };
export const IMPACT: Record<string, string> = { blocked: 'Bloqueo', congestion: 'Congestión', informational: 'Informativo' };

export function signed(v: number, fmt: (n: number) => string) {
  if (Math.abs(v) < 1e-9) return 'sin cambio';
  return `${v > 0 ? '+' : '−'}${fmt(Math.abs(v))}`;
}
