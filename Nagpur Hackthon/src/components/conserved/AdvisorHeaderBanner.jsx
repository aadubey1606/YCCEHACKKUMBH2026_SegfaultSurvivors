import React from 'react';
import { SlidersHorizontal, FileText, Download, ChevronDown } from 'lucide-react';

export default function AdvisorHeaderBanner({
  analysisData,
  profileKey,
  onProfileChange,
  onFocusFilters,
  onOpenEvidence,
  onExport,
}) {
  return (
    <header className="w-full rounded-card bg-gradient-to-br from-clinical-tealDark via-[#125353] to-clinical-tealMid px-6 py-5 text-white shadow-clinical">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        {/* Left: Main Title & Subtitle inside unified blue-green card */}
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white sm:whitespace-nowrap">
            Conserved Vulnerability Advisor
          </h1>
          <p className="mt-1 text-sm text-[#CFE4E2]">
            Low-variation protein regions &amp; potential low-escape vulnerability candidates
          </p>
        </div>

        {/* Right: Context Pills & Top Page Action Buttons inside the same blue-green card */}
        <div className="flex flex-col gap-2.5 xl:items-end">
          <div className="flex flex-wrap items-center gap-2">
            {/* Pathogen Selector */}
            <label className="relative inline-flex items-center rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white border border-white/25 backdrop-blur-sm transition hover:bg-white/20">
              <select
                value={profileKey}
                onChange={(e) => onProfileChange(e.target.value)}
                aria-label="Select pathogen analysis dataset"
                className="appearance-none bg-transparent pr-5 font-semibold text-white focus:outline-none cursor-pointer [&>option]:text-clinical-ink"
              >
                <option value="sars-cov-2-spike">SARS-CoV-2 Spike (PDB 6VXX)</option>
                <option value="mpox-f13l-fallback">MPXV F13L (1D Fallback)</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 h-3.5 w-3.5 text-[#CFE4E2]" />
            </label>

            {/* Analysis ID */}
            <span className="inline-flex items-center rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-medium text-[#CFE4E2] border border-white/25">
              Analysis ID:
              <span className="ml-1 font-semibold text-white">
                #{analysisData?.analysisId}
              </span>
            </span>

            {/* Ready Status */}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white border border-white/25">
              <span className="h-2 w-2 rounded-full bg-clinical-tealAccent" />
              Ready
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onFocusFilters}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white border border-white/30 transition hover:bg-white/25"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filter Regions
            </button>

            <button
              type="button"
              onClick={onOpenEvidence}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white border border-white/30 transition hover:bg-white/25"
            >
              <FileText className="h-3.5 w-3.5" />
              View Evidence
            </button>

            <button
              type="button"
              onClick={() => onExport('csv')}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-clinical-tealDark shadow-sm transition hover:bg-clinical-mint"
            >
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </button>

            <button
              type="button"
              onClick={() => onExport('json')}
              className="inline-flex items-center gap-1.5 rounded-full bg-clinical-tealAccent px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-clinical-tealButton"
            >
              <Download className="h-3.5 w-3.5" />
              Export JSON
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
