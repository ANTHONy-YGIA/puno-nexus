export type TransportMode = 'road' | 'lake' | 'walk';
export type NodeType = 'city' | 'town' | 'port' | 'island' | 'junction';
export type Criterion = 'time' | 'cost' | 'distance';
export type NetworkLayer = 'base' | 'operational' | 'scenario';

export interface TransportNode {
  id: string;
  name: string;
  lat: number;
  lng: number;
  type: NodeType;
  province: string;
}

export interface TransportEdge {
  id: string;
  source: string;
  target: string;
  distanceKm: number;
  durationMin: number;
  costPen: number;
  mode: TransportMode;
  baseOperational: boolean;
  estimated: boolean;
}

/** Origen de una modificación sobre la red. */
export type ModOrigin = 'base' | 'incident' | 'scenario';

export interface EdgeState {
  blocked: boolean;
  /** Factor de congestión aplicado al tiempo base (1.0 = sin congestión). */
  factor: number;
  blockedBy: ModOrigin | null;
  congestedBy: ModOrigin | null;
}

export interface Adjacent {
  edgeId: string;
  neighbor: string;
}

export interface Network {
  layer: NetworkLayer;
  nodes: readonly TransportNode[];
  edges: readonly TransportEdge[];
  nodeById: ReadonlyMap<string, TransportNode>;
  edgeById: ReadonlyMap<string, TransportEdge>;
  adjacency: ReadonlyMap<string, readonly Adjacent[]>;
  state: ReadonlyMap<string, EdgeState>;
}

export type IncidentStatus = 'pending' | 'validated' | 'rejected' | 'resolved';
export type ImpactType = 'blocked' | 'congestion' | 'informational';

/** Incidente tal como lo necesita el motor (independiente de Supabase). */
export interface EngineIncident {
  id: string;
  edgeId: string;
  status: IncidentStatus;
  impactType: ImpactType | null;
  congestionFactor: number | null;
}

export interface ScenarioMod {
  edgeId: string;
  kind: 'blocked' | 'congestion';
  factor?: number;
}

export interface RouteSegment {
  edgeId: string;
  from: string;
  to: string;
  mode: TransportMode;
  distanceKm: number;
  durationMin: number;
  costPen: number;
  factor: number;
}

export interface RouteResult {
  reachable: boolean;
  criterion: Criterion;
  nodes: string[];
  segments: RouteSegment[];
  totalDistanceKm: number;
  totalDurationMin: number;
  totalCostPen: number;
  modes: TransportMode[];
  modeChanges: number;
}
