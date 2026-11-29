import { clampInputs, SolarInputs } from './solarEngine';

const SCENARIOS_KEY = 'roofsolarcue_saved_scenarios_v1';
const NOTES_KEY = 'roofsolarcue_workspace_notes_v1';

export interface SavedScenario {
  id: string;
  name: string;
  notes: string;
  createdAt: string;
  inputs: SolarInputs;
}

export function loadSavedScenarios(): SavedScenario[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SCENARIOS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && typeof item === 'object' && item.inputs)
      .map((item) => ({
        id: String(item.id || `${Date.now()}-${Math.random()}`),
        name: String(item.name || 'Solar Scenario').slice(0, 80),
        notes: String(item.notes || '').slice(0, 500),
        createdAt: String(item.createdAt || new Date().toISOString()),
        inputs: clampInputs(item.inputs),
      }));
  } catch {
    return [];
  }
}

export function persistSavedScenarios(scenarios: SavedScenario[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SCENARIOS_KEY, JSON.stringify(scenarios));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadWorkspaceNotes(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem(NOTES_KEY) || '';
  } catch {
    return '';
  }
}

export function persistWorkspaceNotes(notes: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(NOTES_KEY, notes.slice(0, 2000));
  } catch {
    // Ignore
  }
}

export interface ExportBundle {
  app: 'RoofSolarCue';
  version: 1;
  exportedAt: string;
  activeInputs: SolarInputs;
  notes: string;
  scenarios: SavedScenario[];
}

export function exportBundleToJson(
  activeInputs: SolarInputs,
  notes: string,
  scenarios: SavedScenario[]
): string {
  const bundle: ExportBundle = {
    app: 'RoofSolarCue',
    version: 1,
    exportedAt: new Date().toISOString(),
    activeInputs: clampInputs(activeInputs),
    notes,
    scenarios,
  };
  return JSON.stringify(bundle, null, 2);
}

export function parseImportedBundle(rawJson: string): {
  activeInputs?: SolarInputs;
  notes?: string;
  scenarios: SavedScenario[];
} {
  const parsed = JSON.parse(rawJson) as Partial<ExportBundle>;
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid JSON structure');
  }
  const scenarios: SavedScenario[] = Array.isArray(parsed.scenarios)
    ? parsed.scenarios
        .filter((s) => s && typeof s === 'object' && s.inputs)
        .map((s) => ({
          id: String(s.id || `${Date.now()}-${Math.random()}`),
          name: String(s.name || 'Imported Scenario').slice(0, 80),
          notes: String(s.notes || '').slice(0, 500),
          createdAt: String(s.createdAt || new Date().toISOString()),
          inputs: clampInputs(s.inputs),
        }))
    : [];

  return {
    activeInputs: parsed.activeInputs ? clampInputs(parsed.activeInputs) : undefined,
    notes: typeof parsed.notes === 'string' ? parsed.notes.slice(0, 2000) : undefined,
    scenarios,
  };
}
