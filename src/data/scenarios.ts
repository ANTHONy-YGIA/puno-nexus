import type { ScenarioMod } from '../engine/types';

export interface PresetScenario {
  id: string;
  title: string;
  summary: string;
  origin: string;
  destination: string;
  mods: ScenarioMod[];
}

/** Escenarios hipotéticos predefinidos. Sus efectos se verifican en tests/scenarios.test.ts. */
export const SCENARIOS: PresetScenario[] = [
  {
    id: 'A',
    title: 'Corte del acceso norte a Puno',
    summary: 'Bloqueo Paucarcolla–Puno. Juliaca → Puno solo es posible combinando la península de Capachica y el lago.',
    origin: 'juliaca',
    destination: 'puno',
    mods: [{ edgeId: 'e02', kind: 'blocked' }],
  },
  {
    id: 'B',
    title: 'Aislamiento del corredor sur',
    summary: 'Bloqueo Puno–Chucuito, un puente del grafo: el corredor hacia Desaguadero queda separado del resto.',
    origin: 'puno',
    destination: 'desaguadero',
    mods: [{ edgeId: 'e25', kind: 'blocked' }],
  },
  {
    id: 'C',
    title: 'Juliaca → Taquile multimodal',
    summary: 'Sin interrupciones: viaje terrestre, lacustre y peatonal hacia la isla de Taquile.',
    origin: 'juliaca',
    destination: 'taquile',
    mods: [],
  },
  {
    id: 'D',
    title: 'Congestión en la vía a Capachica',
    summary: 'Factor ×2.5 en Paucarcolla–Capachica: la ruta más rápida a Taquile cambia al embarque desde Puno.',
    origin: 'juliaca',
    destination: 'taquile',
    mods: [{ edgeId: 'e09', kind: 'congestion', factor: 2.5 }],
  },
];
