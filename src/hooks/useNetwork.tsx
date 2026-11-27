import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { buildBaseNetwork, buildOperationalNetwork } from '../engine/graph';
import type { Network } from '../engine/types';
import { EDGES, NODES } from '../data/network';
import { fetchActiveIncidents, fetchNetwork, subscribeNetworkEvents, type PublicIncident } from '../services/networkService';

interface NetworkCtx {
  base: Network;
  operational: Network;
  incidents: PublicIncident[];
  source: 'supabase' | 'local' | 'loading';
  incidentsError: string | null;
  lastSync: Date | null;
  realtime: 'conectado' | 'conectando' | 'no disponible';
  refresh: () => Promise<void>;
  nodeName: (id: string) => string;
  edgeLabel: (id: string) => string;
}

const Ctx = createContext<NetworkCtx | null>(null);
const POLL_MS = 60_000;

export function NetworkProvider({ children }: { children: ReactNode }) {
  const [base, setBase] = useState<Network>(() => buildBaseNetwork(NODES, EDGES));
  const [source, setSource] = useState<NetworkCtx['source']>('loading');
  const [incidents, setIncidents] = useState<PublicIncident[]>([]);
  const [incidentsError, setIncidentsError] = useState<string | null>(null);
  const [lastSync, setLastSync] = useState<Date | null>(null);
  const [realtime, setRealtime] = useState<NetworkCtx['realtime']>('conectando');
  const busy = useRef(false);

  const refresh = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    try {
      const list = await fetchActiveIncidents();
      setIncidents(list);
      setIncidentsError(null);
      setLastSync(new Date());
    } catch (e) {
      setIncidentsError(e instanceof Error ? e.message : 'No se pudieron consultar los incidentes');
      setIncidents([]); // nunca mostrar incidentes desactualizados como vigentes
    } finally {
      busy.current = false;
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetchNetwork().then((r) => {
      if (cancelled) return;
      setBase(buildBaseNetwork(r.nodes, r.edges));
      setSource(r.source);
      if (r.source === 'supabase') void refresh();
      else {
        setIncidentsError('Modo respaldo local: incidentes no disponibles');
        setRealtime('no disponible');
      }
    });
    return () => {
      cancelled = true;
    };
  }, [refresh]);

  useEffect(() => {
    if (source !== 'supabase') return;
    const unsub = subscribeNetworkEvents(
      () => void refresh(),
      (s) => setRealtime(s === 'SUBSCRIBED' ? 'conectado' : s === 'CHANNEL_ERROR' || s === 'TIMED_OUT' || s === 'CLOSED' ? 'no disponible' : 'conectando'),
    );
    const onFocus = () => void refresh();
    window.addEventListener('focus', onFocus);
    const t = window.setInterval(() => void refresh(), POLL_MS);
    return () => {
      unsub();
      window.removeEventListener('focus', onFocus);
      window.clearInterval(t);
    };
  }, [source, refresh]);

  const operational = useMemo(() => buildOperationalNetwork(base, incidents), [base, incidents]);

  const value = useMemo<NetworkCtx>(() => {
    const nodeName = (id: string) => base.nodeById.get(id)?.name ?? id;
    return {
      base,
      operational,
      incidents,
      source,
      incidentsError,
      lastSync,
      realtime,
      refresh,
      nodeName,
      edgeLabel: (id: string) => {
        const e = base.edgeById.get(id);
        return e ? `${nodeName(e.source)} – ${nodeName(e.target)}` : id;
      },
    };
  }, [base, operational, incidents, source, incidentsError, lastSync, realtime, refresh]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useNetwork() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useNetwork fuera de NetworkProvider');
  return c;
}
