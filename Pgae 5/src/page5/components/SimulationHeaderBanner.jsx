import React from 'react';
import { Play, Pause, RotateCcw, Download, ChevronDown, Activity } from 'lucide-react';
import { DemoDataBadge } from '../../components/common/ClinicalCard';

export default function SimulationHeaderBanner({
  presetKey,
  onPresetChange,
  isDemoData,
  dataSourceLabel,
  hasPendingChanges,
  isPlaying,
  onTogglePlay,
  onRunSimulation,
  onResetParameters,
  onExportCsv,
}) {
  const statusText = isPlaying
    ? 'Playing'
    : hasPendingChanges
    ? 'Parameters Updated'
    : 'Ready';

  return (
    <header className="w-full rounded-card bg-gradient-to-br from-clinical-tealDark via-[#125353] to-clinical-tealMid px-6 py-5 text-white shadow-clinical">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        {/* Left: Title & Short Scientific Description */}
        <div className="min-w-0 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white sm:whitespace-nowrap">
            Within-Host Infection Simulation
          </h1>
          <p className="mt-1 text-sm text-[#CFE4E2]">
            Coupled ODE compartment model simulating within-host pathogen load
            trajectories across lung, liver, kidney, and systemic bloodstream
          </p>
        </div>

        {/* Right: Context Pills & Functional Controls */}
        <div className="flex flex-col gap-2.5 xl:items-end">
          <div className="flex flex-wrap items-center gap-2">
            {/* Pathogen Selector */}
            <label className="relative inline-flex items-center rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white border border-white/25 backdrop-blur-sm transition hover:bg-white/20">
              <span className="text-[#CFE4E2] mr-1.5">Pathogen:</span>
              <select
                value={presetKey}
                onChange={(e) => onPresetChange(e.target.value)}
                aria-label="Select pathogen simulation preset"
                className="appearance-none bg-transparent pr-5 font-semibold text-white focus:outline-none cursor-pointer [&>option]:text-clinical-ink"
              >
                <option value="sars-cov-2">SARS-CoV-2 (Demo Profile)</option>
                <option value="systemic-viremia">Systemic Viremia (Demo Profile)</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 h-3.5 w-3.5 text-[#CFE4E2]" />
            </label>

            {/* Model Type */}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-medium text-[#CFE4E2] border border-white/25">
              <Activity className="h-3.5 w-3.5 text-clinical-tealAccent" />
              Model: <strong className="text-white">Coupled ODE (RK4)</strong>
            </span>

            {/* Simulation Status */}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white border border-white/25">
              <span
                className={`h-2 w-2 rounded-full ${
                  hasPendingChanges
                    ? 'bg-amber-300'
                    : isPlaying
                    ? 'bg-emerald-300 animate-pulse'
                    : 'bg-clinical-tealAccent'
                }`}
              />
              Status: {statusText}
            </span>

            <DemoDataBadge isDemoData={isDemoData} label={dataSourceLabel} dark />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onResetParameters}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white border border-white/30 transition hover:bg-white/25"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Parameters
            </button>

            <button
              type="button"
              onClick={onTogglePlay}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white border border-white/30 transition hover:bg-white/25"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Resume Playback
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onExportCsv}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white border border-white/30 transition hover:bg-white/25"
            >
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </button>

            <button
              type="button"
              onClick={onRunSimulation}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-clinical-tealDark shadow-sm transition hover:bg-clinical-mint"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              {hasPendingChanges ? 'Run Updated Simulation' : 'Run Simulation'}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
