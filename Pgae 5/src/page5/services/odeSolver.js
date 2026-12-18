/**
 * Coupled ODE Compartment Solver (4th-Order Runge-Kutta / RK4)
 * Page 5 — Within-Host Infection Simulation (MED-02)
 *
 * Compartments:
 *   L(t) = Lung pathogen load (copies/mL equiv.)
 *   H(t) = Liver pathogen load (copies/mL equiv.)
 *   K(t) = Kidney pathogen load (copies/mL equiv.)
 *   B(t) = Bloodstream pathogen load (copies/mL equiv.)
 *
 * Model Assumptions:
 * 1. Logistic carrying capacity K_max = 1.0e7 copies/mL prevents unbounded growth.
 * 2. Smooth adaptive immune clearance factor alpha(t) = 0.35 + 0.95 * (t^2 / (t^2 + 64^2))
 *    models early replication growth followed by adaptive host response.
 * 3. Tissue-specific tropism multipliers scale replication and exchange rates across
 *    Lung, Liver, Kidney, and Bloodstream based on the active pathogen profile.
 */

const CARRYING_CAPACITY = 1e7;
const INTEGRATION_DT = 0.25; // hours per RK4 step

function adaptiveClearanceFactor(t) {
  const t2 = t * t;
  return 0.35 + 0.95 * (t2 / (t2 + 64 * 64));
}

export function deriveRateCoefficients(params, presetId = 'sars-cov-2') {
  const r = Number(params.replicationRate) || 0.24;
  const c = Number(params.clearanceRate) || 0.22;
  const k = Number(params.transferRate) || 0.08;

  const isRespiratory = presetId === 'sars-cov-2';

  return {
    rL: Number((r * (isRespiratory ? 1.15 : 0.85)).toFixed(4)),
    rB: Number((r * (isRespiratory ? 0.55 : 1.05)).toFixed(4)),
    rH: Number((r * (isRespiratory ? 0.42 : 0.78)).toFixed(4)),
    rK: Number((r * (isRespiratory ? 0.34 : 0.65)).toFixed(4)),

    cL: Number((c * 0.92).toFixed(4)),
    cB: Number((c * 1.08).toFixed(4)),
    cH: Number((c * 1.18).toFixed(4)),
    cK: Number((c * 1.24).toFixed(4)),

    // Bloodstream <-> Organ transfer rates (h^-1)
    kBL: Number((k * 0.85).toFixed(4)),
    kLB: Number((k * 1.05).toFixed(4)),
    kBH: Number((k * 0.72).toFixed(4)),
    kHB: Number((k * 0.62).toFixed(4)),
    kBK: Number((k * 0.55).toFixed(4)),
    kKB: Number((k * 0.58).toFixed(4)),
  };
}

function computeDerivatives(t, state, rates) {
  const L = Math.max(0, state.lung);
  const H = Math.max(0, state.liver);
  const K = Math.max(0, state.kidney);
  const B = Math.max(0, state.bloodstream);

  const alpha = adaptiveClearanceFactor(t);

  const dL =
    rates.rL * L * (1 - L / CARRYING_CAPACITY) -
    rates.cL * alpha * L +
    rates.kBL * B -
    rates.kLB * L;

  const dH =
    rates.rH * H * (1 - H / CARRYING_CAPACITY) -
    rates.cH * alpha * H +
    rates.kBH * B -
    rates.kHB * H;

  const dK =
    rates.rK * K * (1 - K / CARRYING_CAPACITY) -
    rates.cK * alpha * K +
    rates.kBK * B -
    rates.kKB * K;

  const dB =
    rates.rB * B * (1 - B / CARRYING_CAPACITY) -
    rates.cB * alpha * B -
    (rates.kBL + rates.kBH + rates.kBK) * B +
    (rates.kLB * L + rates.kHB * H + rates.kKB * K);

  return { lung: dL, liver: dH, kidney: dK, bloodstream: dB };
}

function rk4Step(t, state, dt, rates) {
  const k1 = computeDerivatives(t, state, rates);

  const s2 = {
    lung: state.lung + 0.5 * dt * k1.lung,
    liver: state.liver + 0.5 * dt * k1.liver,
    kidney: state.kidney + 0.5 * dt * k1.kidney,
    bloodstream: state.bloodstream + 0.5 * dt * k1.bloodstream,
  };
  const k2 = computeDerivatives(t + 0.5 * dt, s2, rates);

  const s3 = {
    lung: state.lung + 0.5 * dt * k2.lung,
    liver: state.liver + 0.5 * dt * k2.liver,
    kidney: state.kidney + 0.5 * dt * k2.kidney,
    bloodstream: state.bloodstream + 0.5 * dt * k2.bloodstream,
  };
  const k3 = computeDerivatives(t + 0.5 * dt, s3, rates);

  const s4 = {
    lung: state.lung + dt * k3.lung,
    liver: state.liver + dt * k3.liver,
    kidney: state.kidney + dt * k3.kidney,
    bloodstream: state.bloodstream + dt * k3.bloodstream,
  };
  const k4 = computeDerivatives(t + dt, s4, rates);

  return {
    lung: Math.max(0, state.lung + (dt / 6) * (k1.lung + 2 * k2.lung + 2 * k3.lung + k4.lung)),
    liver: Math.max(0, state.liver + (dt / 6) * (k1.liver + 2 * k2.liver + 2 * k3.liver + k4.liver)),
    kidney: Math.max(0, state.kidney + (dt / 6) * (k1.kidney + 2 * k2.kidney + 2 * k3.kidney + k4.kidney)),
    bloodstream: Math.max(
      0,
      state.bloodstream + (dt / 6) * (k1.bloodstream + 2 * k2.bloodstream + 2 * k3.bloodstream + k4.bloodstream)
    ),
  };
}

/**
 * Executes the coupled RK4 ODE model across [0, durationHours] and produces
 * hourly time-series points, peak diagnostics, and overall simulation summary.
 */
export function runCoupledOdeSimulation(params, presetId = 'sars-cov-2') {
  const durationHours = Math.max(12, Math.min(336, Math.round(Number(params.durationHours) || 168)));
  const rates = deriveRateCoefficients(params, presetId);

  let state = {
    lung: Math.max(0, Number(params.initialLungLoad) || 0),
    bloodstream: Math.max(0, Number(params.initialBloodLoad) || 0),
    liver: 0,
    kidney: 0,
  };

  const series = [];
  const totalSteps = Math.round(durationHours / INTEGRATION_DT);
  const stepsPerHour = Math.round(1 / INTEGRATION_DT);

  for (let step = 0; step <= totalSteps; step += 1) {
    const t = step * INTEGRATION_DT;
    if (step % stepsPerHour === 0) {
      series.push({
        timeHours: Math.round(t),
        timeDays: Number((t / 24).toFixed(2)),
        lung: Math.round(state.lung),
        bloodstream: Math.round(state.bloodstream),
        liver: Math.round(state.liver),
        kidney: Math.round(state.kidney),
      });
    }
    if (step < totalSteps) {
      state = rk4Step(t, state, INTEGRATION_DT, rates);
    }
  }

  // Compute per-compartment summary metrics
  const compartmentKeys = ['lung', 'bloodstream', 'liver', 'kidney'];
  const compartments = {};

  let highestBurden = -1;
  let peakOrganKey = 'lung';
  let timeOfPeakHours = 0;

  for (const key of compartmentKeys) {
    let peakLoad = 0;
    let peakHour = 0;
    for (const pt of series) {
      if (pt[key] > peakLoad) {
        peakLoad = pt[key];
        peakHour = pt.timeHours;
      }
    }
    if (peakLoad > highestBurden) {
      highestBurden = peakLoad;
      peakOrganKey = key;
      timeOfPeakHours = peakHour;
    }

    const finalLoad = series[series.length - 1]?.[key] ?? 0;
    const prevLoad = series[Math.max(0, series.length - 4)]?.[key] ?? finalLoad;

    let trend = 'Stable';
    if (finalLoad < 50 && peakLoad > 200) trend = 'Cleared';
    else if (finalLoad > prevLoad * 1.04) trend = 'Rising';
    else if (finalLoad < prevLoad * 0.96) trend = 'Declining';
    else if (peakLoad > 0 && Math.abs(finalLoad - peakLoad) / peakLoad < 0.08) trend = 'Peaking';

    compartments[key] = {
      peakLoad,
      peakHour,
      finalLoad,
      trend,
    };
  }

  const peakTotalLoad = Math.max(1, highestBurden);
  const peakOrganFinal = compartments[peakOrganKey].finalLoad;
  const clearanceFraction = Math.max(
    0,
    Math.min(100, ((peakTotalLoad - peakOrganFinal) / peakTotalLoad) * 100)
  );

  let overallTrend = 'Peak followed by gradual immune clearance';
  if (compartments[peakOrganKey].trend === 'Rising') {
    overallTrend = 'Sustained growth within simulated window (consider extending duration or clearance)';
  } else if (clearanceFraction > 75) {
    overallTrend = 'Sharp early expansion followed by strong immune clearance';
  }

  return {
    series,
    rates,
    compartments,
    summary: {
      highestBurden,
      peakOrganKey,
      timeOfPeakHours,
      overallTrend,
      clearancePercent: Number(clearanceFraction.toFixed(1)),
      durationHours,
    },
  };
}

export function formatSciLoad(value) {
  const num = Number(value) || 0;
  if (num === 0) return '0';
  if (num < 1000) return num.toLocaleString();
  if (num < 100000) return `${(num / 1000).toFixed(1)}k`;
  return num.toExponential(2).replace('+', '');
}

export function exportSimulationCsv({ pathogenName, params, rates, series, isDemoData }) {
  const headerComments = [
    `# MED-02 Within-Host Infection Simulation (RK4 Coupled ODE)`,
    `# Data Provenance: ${isDemoData ? 'DEMO DATA (Computational Estimate Only)' : 'PIPELINE LIVE'}`,
    `# Pathogen Profile: ${pathogenName}`,
    `# Initial Lung Load (L0): ${params.initialLungLoad} copies/mL | Initial Blood Load (B0): ${params.initialBloodLoad} copies/mL`,
    `# Replication Rate (r): ${params.replicationRate} h^-1 | Clearance Rate (c): ${params.clearanceRate} h^-1 | Transfer Rate (k): ${params.transferRate} h^-1 | Duration: ${params.durationHours} h`,
    `# Effective Transfer Rates (h^-1): kBL=${rates.kBL}, kLB=${rates.kLB}, kBH=${rates.kBH}, kHB=${rates.kHB}, kBK=${rates.kBK}, kKB=${rates.kKB}`,
  ];

  const columns = [
    'Time_Hours',
    'Time_Days',
    'Lung_Load',
    'Liver_Load',
    'Kidney_Load',
    'Bloodstream_Load',
  ];

  const rows = series.map((pt) =>
    [pt.timeHours, pt.timeDays, pt.lung, pt.liver, pt.kidney, pt.bloodstream].join(',')
  );

  const csvContent = [...headerComments, columns.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `MED02_within_host_simulation_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
