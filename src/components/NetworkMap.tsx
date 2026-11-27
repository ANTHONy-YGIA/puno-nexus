import { useEffect, useMemo, useState } from 'react';
import { CircleMarker, MapContainer, Polyline, TileLayer, Tooltip, useMap } from 'react-leaflet';
import type { LatLngBoundsExpression, LatLngExpression } from 'leaflet';
import type { Network } from '../engine/types';
import { MODE_LABEL } from '../lib/format';

export type NodeMark = 'origin' | 'destination' | 'lost' | 'unreachable' | 'articulation' | 'focus';

export interface MapRoute {
  edgeIds: string[];
  kind: 'reference' | 'primary' | 'secondary';
}

interface Props {
  net: Network;
  routes?: MapRoute[];
  nodeMarks?: Record<string, NodeMark>;
  emphasizeEdges?: Set<string>;
  selectedEdge?: string | null;
  onEdgeClick?: (edgeId: string) => void;
  onNodeClick?: (nodeId: string) => void;
  focusBounds?: LatLngBoundsExpression | null;
}

const BOUNDS: LatLngBoundsExpression = [
  [-16.65, -70.75],
  [-14.75, -68.95],
];

const ROUTE_STYLE = {
  reference: { color: '#0e2233', weight: 9, opacity: 0.28 },
  primary: { color: '#0f9d8e', weight: 6, opacity: 0.95 },
  secondary: { color: '#7c4dbe', weight: 5, opacity: 0.85 },
} as const;

function FitBounds({ bounds }: { bounds: LatLngBoundsExpression | null | undefined }) {
  const map = useMap();
  useEffect(() => {
    // el contenedor cambia de tamaño tras el primer render (layout flex / móvil)
    const t = window.setTimeout(() => {
      map.invalidateSize();
      if (!bounds) map.fitBounds(BOUNDS, { padding: [10, 10] });
    }, 50);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map]);
  useEffect(() => {
    if (bounds) map.flyToBounds(bounds, { padding: [40, 40], maxZoom: 11, duration: 0.6 });
  }, [bounds, map]);
  return null;
}

function TileWatcher({ onError }: { onError: () => void }) {
  const map = useMap();
  useEffect(() => {
    let errors = 0;
    const h = () => {
      errors++;
      if (errors > 4) onError();
    };
    map.on('tileerror', h);
    return () => {
      map.off('tileerror', h);
    };
  }, [map, onError]);
  return null;
}

export function NetworkMap({ net, routes = [], nodeMarks = {}, emphasizeEdges, selectedEdge, onEdgeClick, onNodeClick, focusBounds }: Props) {
  const [tilesFailed, setTilesFailed] = useState(false);
  const pos = (id: string): LatLngExpression => {
    const n = net.nodeById.get(id)!;
    return [n.lat, n.lng];
  };

  const edgeStyles = useMemo(
    () =>
      net.edges.map((e) => {
        const s = net.state.get(e.id)!;
        let color = e.mode === 'lake' ? '#2f8fd0' : e.mode === 'walk' ? '#5b7a74' : '#0f9d8e';
        let dashArray: string | undefined = e.mode === 'lake' ? '8 7' : e.mode === 'walk' ? '2 6' : undefined;
        let weight = 3;
        let status = 'Operativa';
        if (s.blocked) {
          color = '#c43a32';
          weight = 4;
          dashArray = s.blockedBy === 'scenario' ? '4 6' : undefined;
          status = s.blockedBy === 'scenario' ? 'Bloqueo hipotético' : 'Bloqueada por incidente activo';
        } else if (s.factor > 1) {
          color = '#e0a100';
          weight = 4;
          status = `Congestión ×${s.factor.toFixed(1)}${s.congestedBy === 'scenario' ? ' (hipotética)' : ''}`;
        }
        if (emphasizeEdges?.has(e.id)) weight += 2;
        if (selectedEdge === e.id) weight += 3;
        return { e, color, dashArray, weight, status };
      }),
    [net, emphasizeEdges, selectedEdge],
  );

  return (
    <div className="relative h-full w-full">
      <MapContainer bounds={BOUNDS} className="h-full w-full" zoomControl scrollWheelZoom preferCanvas={false} attributionControl>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">colaboradores de OpenStreetMap</a>'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={18}
        />
        <TileWatcher onError={() => setTilesFailed(true)} />
        <FitBounds bounds={focusBounds} />
        {routes
          .filter((r) => r.kind === 'reference')
          .flatMap((r) => r.edgeIds)
          .map((id) => {
            const e = net.edgeById.get(id)!;
            return <Polyline key={`ref-${id}`} positions={[pos(e.source), pos(e.target)]} pathOptions={{ ...ROUTE_STYLE.reference, lineCap: 'round' }} interactive={false} />;
          })}
        {edgeStyles.map(({ e, color, dashArray, weight, status }) => (
          <Polyline
            key={e.id}
            positions={[pos(e.source), pos(e.target)]}
            pathOptions={{ color, dashArray, weight, opacity: 0.9 }}
            eventHandlers={onEdgeClick ? { click: () => onEdgeClick(e.id) } : undefined}
          >
            <Tooltip sticky>
              <strong>
                {net.nodeById.get(e.source)!.name} – {net.nodeById.get(e.target)!.name}
              </strong>
              <br />
              {MODE_LABEL[e.mode]} · {status}
              {onEdgeClick ? <><br />Clic para seleccionar</> : null}
            </Tooltip>
          </Polyline>
        ))}
        {routes
          .filter((r) => r.kind !== 'reference')
          .flatMap((r) => r.edgeIds.map((id) => ({ id, kind: r.kind })))
          .map(({ id, kind }) => {
            const e = net.edgeById.get(id)!;
            return (
              <Polyline
                key={`${kind}-${id}`}
                positions={[pos(e.source), pos(e.target)]}
                pathOptions={{ ...ROUTE_STYLE[kind], dashArray: e.mode === 'lake' ? '10 6' : e.mode === 'walk' ? '2 7' : undefined, lineCap: 'round' }}
                interactive={false}
              />
            );
          })}
        {onEdgeClick &&
          net.edges.map((e) => (
            <Polyline
              key={`hit-${e.id}`}
              positions={[pos(e.source), pos(e.target)]}
              pathOptions={{ weight: 16, opacity: 0 }}
              eventHandlers={{ click: () => onEdgeClick(e.id) }}
            />
          ))}
        {net.nodes.map((n) => {
          const mark = nodeMarks[n.id];
          const fill =
            mark === 'origin' ? '#0e2233' : mark === 'destination' ? '#0f9d8e' : mark === 'lost' ? '#c43a32' : mark === 'unreachable' ? '#8a969c' : mark === 'articulation' ? '#e0a100' : '#ffffff';
          const big = n.type === 'city' || !!mark;
          return (
            <CircleMarker
              key={n.id}
              center={[n.lat, n.lng]}
              radius={big ? 7 : 5}
              pathOptions={{ color: '#0e2233', weight: mark ? 2.5 : 1.5, fillColor: fill, fillOpacity: 1 }}
              eventHandlers={onNodeClick ? { click: () => onNodeClick(n.id) } : undefined}
            >
              <Tooltip direction="right" offset={[8, 0]} permanent={n.type === 'city' || (!!mark && mark !== 'articulation' && mark !== 'unreachable')} className="node-label">
                {n.name}
                {mark === 'lost' ? ' · sin conexión' : mark === 'articulation' ? ' · articulación' : ''}
              </Tooltip>
            </CircleMarker>
          );
        })}
      </MapContainer>
      {tilesFailed && (
        <div role="status" className="absolute top-2 left-1/2 z-[500] -translate-x-1/2 rounded bg-white px-3 py-1.5 text-xs text-muted shadow">
          No se pudo cargar la cartografía base. La red y los cálculos siguen disponibles.
        </div>
      )}
      <MapLegend />
    </div>
  );
}

function MapLegend() {
  const [open, setOpen] = useState(() => typeof window === 'undefined' || window.innerWidth >= 1024);
  return (
    <div className="absolute bottom-6 left-2 z-[500] max-w-[15rem] rounded border border-line bg-white/95 text-xs">
      <button className="flex w-full items-center justify-between px-2.5 py-1.5 font-semibold text-ink" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        Leyenda <span aria-hidden>{open ? '−' : '+'}</span>
      </button>
      {open && (
        <ul className="space-y-1 px-2.5 pb-2">
          <LegendLine color="#0f9d8e" label="Terrestre operativa" />
          <LegendLine color="#2f8fd0" dash="6 5" label="Lacustre operativa" />
          <LegendLine color="#5b7a74" dash="2 4" label="Peatonal" />
          <LegendLine color="#e0a100" label="Congestionada" />
          <LegendLine color="#c43a32" label="Bloqueo por incidente activo" />
          <LegendLine color="#c43a32" dash="3 4" label="Bloqueo hipotético" />
          <LegendLine color="#0e2233" opacity={0.3} width={7} label="Ruta de referencia" />
          <LegendLine color="#0f9d8e" width={5} label="Ruta calculada" />
          <li className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-full border-2 border-ink bg-red" /> Localidad sin conexión
          </li>
        </ul>
      )}
    </div>
  );
}

function LegendLine({ color, dash, label, opacity = 1, width = 3 }: { color: string; dash?: string; label: string; opacity?: number; width?: number }) {
  return (
    <li className="flex items-center gap-2">
      <svg width="28" height="8" aria-hidden>
        <line x1="1" y1="4" x2="27" y2="4" stroke={color} strokeWidth={width} strokeDasharray={dash} strokeOpacity={opacity} strokeLinecap="round" />
      </svg>
      {label}
    </li>
  );
}
