/**
 * DEMO DATA pathogen presets and parameter metadata for Page 5 —
 * Within-Host Infection Simulation (MED-02).
 *
 * Scientific Notice:
 * - Parameter presets are illustrative DEMO DATA for mathematical ODE
 *   exploration, not calibrated clinical patient forecasts.
 */

export const COMPARTMENT_META = {
  lung: {
    key: 'lung',
    symbol: 'L',
    name: 'Lung',
    color: '#0F4C4C',
    role: 'Primary respiratory mucosal site',
    equation: 'dL/dt = r_L·L·(1 - L/K) - c_L·α(t)·L + k_BL·B - k_LB·L',
  },
  bloodstream: {
    key: 'bloodstream',
    symbol: 'B',
    name: 'Bloodstream',
    color: '#1CB5A3',
    role: 'Systemic vascular circulation hub',
    equation:
      'dB/dt = r_B·B·(1 - B/K) - c_B·α(t)·B - (k_BL+k_BH+k_BK)·B + (k_LB·L+k_HB·H+k_KB·K)',
  },
  liver: {
    key: 'liver',
    symbol: 'H',
    name: 'Liver',
    color: '#E59866',
    role: 'Hepatic reticuloendothelial compartment',
    equation: 'dH/dt = r_H·H·(1 - H/K) - c_H·α(t)·H + k_BH·B - k_HB·H',
  },
  kidney: {
    key: 'kidney',
    symbol: 'K',
    name: 'Kidney',
    color: '#D96B52',
    role: 'Renal filtration & vascular compartment',
    equation: 'dK/dt = r_K·K·(1 - K/K) - c_K·α(t)·K + k_BK·B - k_KB·K',
  },
};

export const DEMO_PATHOGEN_PRESETS = {
  'sars-cov-2': {
    id: 'sars-cov-2',
    isDemoData: true,
    dataSourceLabel: 'DEMO DATA',
    pathogenName: 'SARS-CoV-2 (Demo Profile)',
    tropismNote: 'Respiratory-dominant replication with secondary systemic spillover',
    params: {
      initialLungLoad: 2500,
      initialBloodLoad: 350,
      replicationRate: 0.24,
      clearanceRate: 0.22,
      transferRate: 0.08,
      durationHours: 168,
    },
  },
  'systemic-viremia': {
    id: 'systemic-viremia',
    isDemoData: true,
    dataSourceLabel: 'DEMO DATA',
    pathogenName: 'Systemic Viremia (Demo Profile)',
    tropismNote: 'Elevated vascular replication and multi-organ dissemination',
    params: {
      initialLungLoad: 1200,
      initialBloodLoad: 2000,
      replicationRate: 0.27,
      clearanceRate: 0.2,
      transferRate: 0.14,
      durationHours: 168,
    },
  },
};

export const DEFAULT_PRESET_KEY = 'sars-cov-2';

export const PARAMETER_CONTROLS_CONFIG = [
  {
    key: 'initialLungLoad',
    label: 'Initial Lung Load (L₀)',
    unit: 'copies/mL',
    min: 100,
    max: 20000,
    step: 100,
    description: 'Initial pathogen burden seeded in the respiratory compartment at t = 0 h.',
  },
  {
    key: 'initialBloodLoad',
    label: 'Initial Bloodstream Load (B₀)',
    unit: 'copies/mL',
    min: 50,
    max: 15000,
    step: 50,
    description: 'Starting systemic circulating load entering vascular exchange.',
  },
  {
    key: 'replicationRate',
    label: 'Replication Rate (r)',
    unit: 'h⁻¹',
    min: 0.05,
    max: 0.45,
    step: 0.01,
    description: 'Baseline exponential growth rate before saturation and clearance.',
  },
  {
    key: 'clearanceRate',
    label: 'Immune Clearance Rate (c)',
    unit: 'h⁻¹',
    min: 0.05,
    max: 0.45,
    step: 0.01,
    description: 'Host innate and adaptive immune clearance pressure.',
  },
  {
    key: 'transferRate',
    label: 'Organ Transfer Rate (k)',
    unit: 'h⁻¹',
    min: 0.01,
    max: 0.25,
    step: 0.01,
    description: 'Bidirectional exchange coefficient scaling bloodstream ↔ organ transfer.',
  },
  {
    key: 'durationHours',
    label: 'Simulation Duration',
    unit: 'hours',
    min: 24,
    max: 336,
    step: 12,
    description: 'Total ODE integration window (24 h = 1 day up to 336 h = 14 days).',
  },
];
