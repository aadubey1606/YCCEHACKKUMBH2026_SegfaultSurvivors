import {
  DEFAULT_PRESET_KEY,
  DEMO_PATHOGEN_PRESETS,
} from '../data/demoSimulationProfiles';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');
const FORCE_DEMO = String(import.meta.env.VITE_USE_DEMO_DATA || 'true').toLowerCase() === 'true';

/**
 * Loads initial pathogen simulation preset parameters from backend API if
 * configured, otherwise cleanly returns the labeled DEMO DATA preset.
 */
export async function fetchSimulationPreset(presetKey = DEFAULT_PRESET_KEY) {
  if (API_BASE_URL && !FORCE_DEMO) {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/v1/simulation/presets/${encodeURIComponent(presetKey)}`,
        { headers: { Accept: 'application/json' } }
      );
      if (!response.ok) {
        throw new Error(`Simulation preset API returned ${response.status}`);
      }
      const payload = await response.json();
      return {
        ...payload,
        isDemoData: Boolean(payload.isDemoData),
        dataSourceLabel: payload.isDemoData ? 'DEMO DATA' : 'PIPELINE LIVE',
      };
    } catch (error) {
      console.warn('[simulationApi] Falling back to DEMO DATA preset:', error.message);
    }
  }

  return structuredClone(
    DEMO_PATHOGEN_PRESETS[presetKey] || DEMO_PATHOGEN_PRESETS[DEFAULT_PRESET_KEY]
  );
}
