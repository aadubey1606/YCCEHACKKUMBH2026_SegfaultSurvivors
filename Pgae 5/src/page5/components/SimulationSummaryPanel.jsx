import React from 'react';
import { Download, AlertCircle, CheckCircle2 } from 'lucide-react';
import { COMPARTMENT_META } from '../data/demoSimulationProfiles';
import { formatSciLoad } from '../services/odeSolver';
import { ClinicalCard, DemoDataBadge } from '../../components/common/ClinicalCard';

export default function SimulationSummaryPanel({
  simResult,
  isDemoData,
  dataSourceLabel,
  onExportCsv,
}) {
  const summary = simResult?.summary;
  if (!summary) return null;

  const peakMeta = COMPARTMENT_META[summary.peakOrganKey] || COMPARTMENT_META.lung;

  return (
    <ClinicalCard className="flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-clinical-ink">
            Simulation Summary
          </h2>
          <DemoDataBadge isDemoData={isDemoData} label={dataSourceLabel} />
        </div>
        <p className="mt-0.5 text-xs text-clinical-muted">
          Computed metrics and mathematical assumptions from the RK4 solver
        </p>

        {/* Key Summary Metrics */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
          <div className="rounded-xl bg-clinical-canvas border border-clinical-border p-3">
            <div className="text-clinical-muted">Highest Pathogen Burden</div>
            <div className="mt-1 text-base font-bold text-clinical-tealDark">
              {formatSciLoad(summary.highestBurden)}
            </div>
            <div className="text-[11px] text-clinical-muted">copies/mL equiv.</div>
          </div>

          <div className="rounded-xl bg-clinical-canvas border border-clinical-border p-3">
            <div className="text-clinical-muted">Peak Burden Organ</div>
            <div className="mt-1 text-base font-bold text-clinical-ink">
              {peakMeta.name} ({peakMeta.symbol})
            </div>
            <div className="text-[11px] text-clinical-muted">
              At t = {summary.timeOfPeakHours} h
            </div>
          </div>

          <div className="rounded-xl bg-clinical-canvas border border-clinical-border p-3">
            <div className="text-clinical-muted">Post-Peak Reduction</div>
            <div className="mt-1 text-base font-bold text-clinical-tealButton">
              {summary.clearancePercent}%
            </div>
            <div className="text-[11px] text-clinical-muted">
              By t = {summary.durationHours} h
            </div>
          </div>

          <div className="rounded-xl bg-clinical-canvas border border-clinical-border p-3">
            <div className="text-clinical-muted">Numerical Method</div>
            <div className="mt-1 text-base font-bold text-clinical-ink">RK4</div>
            <div className="text-[11px] text-clinical-muted">Δt = 0.25 h step</div>
          </div>
        </div>

        {/* Overall Trend & Assumptions */}
        <div className="mt-3 rounded-xl border border-clinical-border bg-white p-3 text-xs space-y-2">
          <div className="flex items-start gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-clinical-tealButton shrink-0 mt-0.5" />
            <div>
              <strong className="text-clinical-ink">Overall Simulated Trend:</strong>{' '}
              <span className="text-clinical-muted">{summary.overallTrend}.</span>
            </div>
          </div>

          <div className="text-[11px] text-clinical-muted leading-relaxed border-t border-clinical-border pt-2">
            <strong className="text-clinical-ink">Model Assumptions:</strong>{' '}
            Well-mixed compartments, logistic carrying capacity{' '}
            <code>K = 1e7</code>, smooth adaptive immune clearance ramp{' '}
            <code>α(t)</code>, and linear bloodstream-mediated exchange.
          </div>
        </div>

        {/* Scientific Disclaimer */}
        <div className="mt-3 flex items-start gap-2 rounded-xl bg-amber-50/90 border border-amber-200 px-3 py-2.5 text-xs text-amber-900">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
          <span>
            <strong>Computational Estimates Only:</strong> Outputs are simplified
            mathematical ODE simulations using {isDemoData ? 'DEMO DATA ' : ''}
            parameters — not actual measurements from a human patient.
          </span>
        </div>
      </div>

      {/* Prominent Export CSV CTA */}
      <div className="mt-4 pt-3 border-t border-clinical-border">
        <button
          type="button"
          onClick={onExportCsv}
          className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-clinical-tealButton bg-clinical-mint/60 px-4 py-2.5 text-xs font-bold text-clinical-tealDark transition hover:bg-clinical-tealDark hover:text-white"
        >
          <Download className="h-4 w-4" />
          Export Simulation CSV (Time, L, H, K, B &amp; Params)
        </button>
      </div>
    </ClinicalCard>
  );
}
