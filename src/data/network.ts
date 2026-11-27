import type { TransportEdge, TransportMode, TransportNode } from '../engine/types';

/**
 * Dataset regional de Puno Nexus (fuente común para Supabase y respaldo local).
 * Coordenadas: aproximadas a partir de la ubicación de cada localidad en OpenStreetMap.
 * Distancias, duraciones y tarifas: ESTIMADAS (ver docs/DATASET.md). Geometrías esquemáticas
 * (línea recta entre nodos), no trazados reales de carretera.
 */
export const NODES: TransportNode[] = [
  { id: 'puno', name: 'Puno', lat: -15.8402, lng: -70.0219, type: 'city', province: 'Puno' },
  { id: 'puno_port', name: 'Puerto de Puno', lat: -15.8358, lng: -70.0128, type: 'port', province: 'Puno' },
  { id: 'juliaca', name: 'Juliaca', lat: -15.4997, lng: -70.1333, type: 'city', province: 'San Román' },
  { id: 'paucarcolla', name: 'Paucarcolla (desvío a Capachica)', lat: -15.735, lng: -70.055, type: 'junction', province: 'Puno' },
  { id: 'lampa', name: 'Lampa', lat: -15.3636, lng: -70.3656, type: 'town', province: 'Lampa' },
  { id: 'cabanillas', name: 'Cabanillas', lat: -15.6411, lng: -70.3478, type: 'town', province: 'San Román' },
  { id: 'santa_lucia', name: 'Santa Lucía', lat: -15.6983, lng: -70.6083, type: 'town', province: 'Lampa' },
  { id: 'vilque', name: 'Vilque', lat: -15.765, lng: -70.26, type: 'town', province: 'Puno' },
  { id: 'manazo', name: 'Mañazo', lat: -15.803, lng: -70.343, type: 'town', province: 'Puno' },
  { id: 'pucara', name: 'Pucará', lat: -15.045, lng: -70.37, type: 'town', province: 'Lampa' },
  { id: 'ayaviri', name: 'Ayaviri', lat: -14.8817, lng: -70.59, type: 'city', province: 'Melgar' },
  { id: 'azangaro', name: 'Azángaro', lat: -14.9083, lng: -70.1961, type: 'city', province: 'Azángaro' },
  { id: 'huancane', name: 'Huancané', lat: -15.2025, lng: -69.7608, type: 'town', province: 'Huancané' },
  { id: 'putina', name: 'Putina', lat: -14.9142, lng: -69.8686, type: 'town', province: 'San Antonio de Putina' },
  { id: 'capachica', name: 'Capachica', lat: -15.642, lng: -69.832, type: 'town', province: 'Puno' },
  { id: 'llachon', name: 'Puerto de Llachón', lat: -15.722, lng: -69.745, type: 'port', province: 'Puno' },
  { id: 'chucuito', name: 'Chucuito', lat: -15.895, lng: -69.89, type: 'town', province: 'Puno' },
  { id: 'acora', name: 'Acora', lat: -15.9733, lng: -69.7972, type: 'town', province: 'Puno' },
  { id: 'ilave', name: 'Ilave', lat: -16.0872, lng: -69.6386, type: 'city', province: 'El Collao' },
  { id: 'juli', name: 'Juli', lat: -16.2131, lng: -69.4597, type: 'town', province: 'Chucuito' },
  { id: 'pomata', name: 'Pomata', lat: -16.2733, lng: -69.2928, type: 'town', province: 'Chucuito' },
  { id: 'yunguyo', name: 'Yunguyo', lat: -16.245, lng: -69.092, type: 'town', province: 'Yunguyo' },
  { id: 'desaguadero', name: 'Desaguadero', lat: -16.565, lng: -69.04, type: 'town', province: 'Chucuito' },
  { id: 'uros', name: 'Islas de los Uros', lat: -15.817, lng: -69.97, type: 'island', province: 'Puno' },
  { id: 'taquile_port', name: 'Muelle de Taquile', lat: -15.776, lng: -69.678, type: 'port', province: 'Puno' },
  { id: 'taquile', name: 'Taquile (plaza)', lat: -15.7705, lng: -69.6855, type: 'island', province: 'Puno' },
  { id: 'amantani', name: 'Amantaní', lat: -15.66, lng: -69.715, type: 'island', province: 'Puno' },
];

type Row = [id: string, a: string, b: string, km: number, min: number, pen: number, mode: TransportMode, estimated?: boolean];

const ROWS: Row[] = [
  // Corredor principal PE-3S y accesos
  ['e01', 'juliaca', 'paucarcolla', 30, 35, 3, 'road'],
  ['e02', 'paucarcolla', 'puno', 15, 20, 2, 'road'],
  ['e03', 'puno', 'puno_port', 1.5, 20, 0, 'walk'],
  // Lago Titicaca
  ['e04', 'puno_port', 'uros', 5, 25, 10, 'lake'],
  ['e05', 'puno_port', 'taquile_port', 35, 165, 25, 'lake'],
  ['e06', 'puno_port', 'amantani', 38, 180, 25, 'lake'],
  ['e07', 'amantani', 'taquile_port', 12, 60, 15, 'lake'],
  ['e08', 'taquile_port', 'taquile', 1.2, 35, 0, 'walk'],
  // Península de Capachica
  ['e09', 'paucarcolla', 'capachica', 47, 60, 5, 'road'],
  ['e10', 'capachica', 'llachon', 16, 30, 3, 'road'],
  ['e11', 'llachon', 'amantani', 10, 50, 30, 'lake'],
  ['e12', 'llachon', 'taquile_port', 14, 75, 35, 'lake'],
  ['e32', 'puno_port', 'llachon', 32, 150, 20, 'lake'],
  // Norte y oeste de Juliaca
  ['e13', 'juliaca', 'lampa', 34, 40, 5, 'road'],
  ['e14', 'juliaca', 'cabanillas', 42, 45, 5, 'road'],
  ['e15', 'cabanillas', 'santa_lucia', 38, 40, 6, 'road'],
  ['e16', 'puno', 'vilque', 32, 50, 5, 'road', true],
  ['e17', 'vilque', 'manazo', 14, 25, 3, 'road', true],
  ['e18', 'juliaca', 'pucara', 61, 60, 6, 'road'],
  ['e19', 'pucara', 'ayaviri', 38, 35, 4, 'road'],
  ['e20', 'juliaca', 'azangaro', 77, 80, 8, 'road'],
  ['e21', 'ayaviri', 'azangaro', 70, 80, 8, 'road', true],
  ['e22', 'juliaca', 'huancane', 55, 60, 6, 'road'],
  ['e23', 'huancane', 'putina', 42, 50, 6, 'road'],
  ['e24', 'azangaro', 'putina', 62, 90, 10, 'road', true],
  // Corredor sur hacia la frontera con Bolivia
  ['e25', 'puno', 'chucuito', 18, 20, 2, 'road'],
  ['e26', 'chucuito', 'acora', 17, 20, 2, 'road'],
  ['e27', 'acora', 'ilave', 24, 25, 3, 'road'],
  ['e28', 'ilave', 'juli', 30, 30, 3, 'road'],
  ['e29', 'juli', 'pomata', 21, 20, 3, 'road'],
  ['e30', 'pomata', 'yunguyo', 26, 30, 4, 'road'],
  ['e31', 'pomata', 'desaguadero', 46, 50, 6, 'road'],
];

/** Todos los valores de distancia, duración y tarifa son estimaciones (is_estimated = true). */
export const EDGES: TransportEdge[] = ROWS.map(([id, source, target, distanceKm, durationMin, costPen, mode]) => ({
  id,
  source,
  target,
  distanceKm,
  durationMin,
  costPen,
  mode,
  baseOperational: true,
  estimated: true,
}));

/** Conexiones con existencia de vía menos documentada (trazado aproximado). */
export const LOW_CONFIDENCE_EDGES = new Set(ROWS.filter((r) => r[7]).map((r) => r[0]));
