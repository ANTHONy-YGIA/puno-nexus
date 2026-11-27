import { supabase } from '../lib/supabase';
import { EDGES, NODES } from '../data/network';
import type { EngineIncident, ImpactType, TransportEdge, TransportNode } from '../engine/types';

export interface PublicIncident extends EngineIncident {
  incidentType: string;
  severity: string;
  description: string;
  validatedAt: string;
}

export async function fetchNetwork(): Promise<{ nodes: TransportNode[]; edges: TransportEdge[]; source: 'supabase' | 'local' }> {
  if (!supabase) return { nodes: NODES, edges: EDGES, source: 'local' };
  try {
    const [n, e] = await Promise.all([
      supabase.from('transport_nodes').select('id,name,latitude,longitude,node_type,province'),
      supabase.from('transport_edges').select('id,source_node_id,target_node_id,distance_km,base_duration_minutes,base_cost_pen,transport_mode,base_operational,is_estimated'),
    ]);
    if (n.error || e.error || !n.data?.length || !e.data?.length) throw n.error ?? e.error ?? new Error('Red vacía');
    return {
      source: 'supabase',
      nodes: n.data.map((r) => ({ id: r.id, name: r.name, lat: r.latitude, lng: r.longitude, type: r.node_type, province: r.province })),
      edges: e.data
        .map((r) => ({
          id: r.id,
          source: r.source_node_id,
          target: r.target_node_id,
          distanceKm: Number(r.distance_km),
          durationMin: Number(r.base_duration_minutes),
          costPen: Number(r.base_cost_pen),
          mode: r.transport_mode,
          baseOperational: r.base_operational,
          estimated: r.is_estimated,
        }))
        .sort((a, b) => a.id.localeCompare(b.id)),
    };
  } catch {
    return { nodes: NODES, edges: EDGES, source: 'local' };
  }
}

export async function fetchActiveIncidents(): Promise<PublicIncident[]> {
  if (!supabase) throw new Error('Sin conexión con Supabase');
  const { data, error } = await supabase.rpc('get_active_incidents');
  if (error) throw error;
  return (data ?? []).map((r: Record<string, unknown>) => ({
    id: r.id as string,
    edgeId: r.edge_id as string,
    status: 'validated' as const,
    impactType: r.impact_type as ImpactType,
    congestionFactor: r.congestion_factor === null ? null : Number(r.congestion_factor),
    incidentType: r.incident_type as string,
    severity: r.severity as string,
    description: r.description as string,
    validatedAt: r.validated_at as string,
  }));
}

/** Suscripción a la señal pública network_events: provoca una nueva consulta autorizada. */
export function subscribeNetworkEvents(onChange: () => void, onStatus: (s: string) => void) {
  if (!supabase) return () => {};
  const client = supabase;
  const channel = client
    .channel('network-events')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'network_events' }, () => onChange())
    .subscribe((status) => onStatus(status));
  return () => {
    void client.removeChannel(channel);
  };
}
