import React from 'react';
import { Play, RotateCcw, Sliders } from 'lucide-react';
import { PARAMETER_CONTROLS_CONFIG } from '../data/demoSimulationProfiles';
import { ClinicalCard } from '../../components/common/ClinicalCard';

export default function SimulationParametersPanel({
  draftParams,
  onParamChange,
  hasPendingChanges,
  onRunSimulation,
  onResetParameters,
}) {
  return (
    <ClinicalCard className="flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sliders className="h-4 w-4 text-clinical-tealButton" />
            <h2 className="text-lg font-bold text-clinical-ink">
              Simulation Parameters
            </h2>
          </div>
          {hasPendingChanges && (
            <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
              Pending Run
            </span>
          )}
        </div>
        <p className="mt-0.5 text-xs text-clinical-muted">
          Adjust biological rates and click Run Simulation to re-integrate the ODEs
        </p>

        <div className="mt-4 space-y-3.5">
          {PARAMETER_CONTROLS_CONFIG.map((cfg) => {
            const val = draftParams[cfg.key] ?? cfg.min;
            return (
              <div
                key={cfg.key}
                className="rounded-xl bg-clinical-canvas border border-clinical-border p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor={`param-${cfg.key}`}
                    className="text-xs font-bold text-clinical-ink"
                  >
                    {cfg.label}
                  </label>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      min={cfg.min}
                      max={cfg.max}
                      step={cfg.step}
                      value={val}
                      onChange={(e) => onParamChange(cfg.key, Number(e.target.value))}
                      aria-label={`${cfg.label} numeric input`}
                      className="w-20 rounded-lg border border-clinical-border bg-white px-2 py-1 text-right text-xs font-bold text-clinical-tealDark focus:border-clinical-tealButton focus:outline-none"
                    />
                    <span className="text-[11px] font-medium text-clinical-muted w-14">
                      {cfg.unit}
                    </span>
                  </div>
                </div>

                <input
                  id={`param-${cfg.key}`}
                  type="range"
                  min={cfg.min}
                  max={cfg.max}
                  step={cfg.step}
                  value={val}
                  onChange={(e) => onParamChange(cfg.key, Number(e.target.value))}
                  className="mt-2 w-full accent-clinical-tealButton cursor-pointer"
                />
                <p className="mt-1 text-[11px] text-clinical-muted">{cfg.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls Footer */}
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={onRunSimulation}
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-clinical-tealDark px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-clinical-tealMid"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          Run Simulation
        </button>
        <button
          type="button"
          onClick={onResetParameters}
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-clinical-border bg-white px-4 py-2.5 text-xs font-semibold text-clinical-ink transition hover:bg-clinical-canvas"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>
    </ClinicalCard>
  );
}
