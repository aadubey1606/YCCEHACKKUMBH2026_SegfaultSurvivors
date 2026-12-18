import React, { useState, useEffect } from 'react';
import { Box, AlignLeft, AlertCircle, ExternalLink } from 'lucide-react';
import { ClinicalCard } from '../common/ClinicalCard';

export default function ProteinRegionVisualizer({
  analysisData,
  selectedRegion,
  onSelectRegion,
}) {
  const structuralData = analysisData?.structuralData;
  const has3D = Boolean(structuralData?.available && structuralData?.pdbId);
  const [viewMode, setViewMode] = useState('1d');

  // Automatically reset to 1D view if switched to an entry without structural data
  useEffect(() => {
    if (!has3D) {
      setViewMode('1d');
    }
  }, [has3D, analysisData?.analysisId]);

  const seqLen = analysisData?.pathogen?.sequenceLength || 1;
  const domains = analysisData?.domains || [];
  const regions = analysisData?.conservedRegions || [];
  const mutations = analysisData?.upstreamMutations || [];

  const toPct = (pos) => Math.max(0, Math.min(100, (pos / seqLen) * 100));

  return (
    <ClinicalCard>
      {/* Header + 1D / 3D Switch */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-clinical-ink">
            Protein Sequence &amp; Domain Visualization
          </h2>
          <p className="text-xs text-clinical-muted">
            {has3D
              ? `Verified 3D reference: ${structuralData.source} ${structuralData.pdbId} (${structuralData.resolution})`
              : 'Verified 1D sequence-region architecture'}
          </p>
        </div>

        <div className="inline-flex rounded-full bg-clinical-canvas p-1 border border-clinical-border self-start">
          <button
            type="button"
            onClick={() => setViewMode('1d')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
              viewMode === '1d'
                ? 'bg-clinical-tealDark text-white shadow-sm'
                : 'text-clinical-muted hover:text-clinical-ink'
            }`}
          >
            <AlignLeft className="h-3.5 w-3.5" />
            1D Sequence
          </button>
          <button
            type="button"
            disabled={!has3D}
            onClick={() => has3D && setViewMode('3d')}
            title={
              has3D
                ? `View verified 3D structure (${structuralData.pdbId})`
                : '3D structure unavailable for this sequence'
            }
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
              !has3D
                ? 'text-clinical-muted/50 cursor-not-allowed'
                : viewMode === '3d'
                ? 'bg-clinical-tealDark text-white shadow-sm'
                : 'text-clinical-muted hover:text-clinical-ink'
            }`}
          >
            <Box className="h-3.5 w-3.5" />
            {has3D ? `3D (${structuralData.pdbId})` : '3D Unavailable'}
          </button>
        </div>
      </div>

      {/* Mode 1: Verified 1D Sequence & Domain Visualizer */}
      {viewMode === '1d' && (
        <div className="mt-4 space-y-4">
          {!has3D && (
            <div className="flex items-start gap-2 rounded-xl bg-amber-50/80 border border-amber-200 px-3 py-2 text-xs text-amber-900">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
              <span>{structuralData?.note}</span>
            </div>
          )}

          {/* Domain Track */}
          <div className="rounded-xl bg-clinical-canvas border border-clinical-border p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-clinical-muted mb-2">
              <span>Functional Domains &amp; Conserved Spans</span>
              <span>1 – {seqLen} aa</span>
            </div>

            {/* Base Sequence Backbone */}
            <div className="relative h-14 w-full flex items-center">
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-2 rounded-full bg-slate-200" />

              {/* Domain Blocks */}
              {domains.map((domain) => {
                const left = toPct(domain.start);
                const width = Math.max(3, toPct(domain.end - domain.start));
                return (
                  <div
                    key={domain.id}
                    style={{ left: `${left}%`, width: `${width}%` }}
                    title={`${domain.name}: ${domain.start}–${domain.end} aa`}
                    className="absolute top-2 h-5 rounded-md bg-clinical-tealDark/15 border border-clinical-tealDark/30 flex items-center justify-center px-1 overflow-hidden"
                  >
                    <span className="text-[11px] font-bold text-clinical-tealDark truncate">
                      {domain.id}
                    </span>
                  </div>
                );
              })}

              {/* Conserved Region Spans on Track */}
              {regions.map((region) => {
                const left = toPct(region.startPos);
                const width = Math.max(2.5, toPct(region.endPos - region.startPos));
                const isSelected = selectedRegion?.id === region.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => onSelectRegion(region.id)}
                    style={{ left: `${left}%`, width: `${width}%` }}
                    title={`${region.id} (${region.startPos}–${region.endPos} aa · ${region.conservationPct}% conserved)`}
                    className={`absolute bottom-1 h-5 rounded-md transition-all flex items-center justify-center text-[11px] font-bold ${
                      isSelected
                        ? 'bg-clinical-tealAccent text-white ring-2 ring-clinical-tealDark z-20 scale-105 shadow-sm'
                        : 'bg-clinical-tealButton/75 text-white hover:bg-clinical-tealDark z-10'
                    }`}
                  >
                    {width > 4 ? region.id : ''}
                  </button>
                );
              })}

              {/* Upstream Mutation Markers */}
              {mutations.map((mut) => (
                <div
                  key={mut.label}
                  style={{ left: `${toPct(mut.position)}%` }}
                  title={`Upstream mutation (Page 3): ${mut.label} at aa ${mut.position}`}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-3 w-1 rounded-full bg-clinical-coral z-30"
                />
              ))}
            </div>

            {/* Legend */}
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-clinical-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-4 rounded-sm bg-clinical-tealDark/20 border border-clinical-tealDark/30" />
                Protein Domain
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-4 rounded-sm bg-clinical-tealAccent" />
                Selected Conserved Region
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-1 rounded-full bg-clinical-coral" />
                Page 3 Mutation Site
              </span>
            </div>
          </div>

          {/* Selected Region Residue Snippet */}
          {selectedRegion && (
            <div className="rounded-xl bg-clinical-tealDark p-3.5 text-white">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-clinical-tealAccent">
                  {selectedRegion.id} · {selectedRegion.startPos}–{selectedRegion.endPos} aa
                </span>
                <span className="text-[#CFE4E2]">
                  {selectedRegion.length} residues · {selectedRegion.conservationPct}% conserved
                </span>
              </div>
              <div className="mt-2 font-mono text-xs tracking-wider break-all rounded-lg bg-black/25 px-3 py-2 text-emerald-100">
                {selectedRegion.sequenceSnippet}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Mode 2: Verified 3D PDB Structure Viewer (only enabled when PDB ID exists) */}
      {viewMode === '3d' && has3D && (
        <div className="mt-4 space-y-3">
          <div className="relative overflow-hidden rounded-xl border border-clinical-border bg-[#0B2D2D]">
            <iframe
              title={`RCSB 3D Structure Viewer ${structuralData.pdbId}`}
              src={`https://www.rcsb.org/3d-view/${encodeURIComponent(structuralData.pdbId)}`}
              className="h-72 w-full border-0"
              loading="lazy"
            />
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-xl bg-clinical-mint/60 border border-clinical-mintStrong/60 px-3.5 py-2.5 text-xs">
            <div>
              <span className="font-bold text-clinical-tealDark">
                Active Region Focus: {selectedRegion?.id} (Chain {structuralData.chain}, aa{' '}
                {selectedRegion?.startPos}–{selectedRegion?.endPos})
              </span>
              <p className="text-clinical-muted mt-0.5">{structuralData.note}</p>
            </div>
            <a
              href={`https://www.rcsb.org/structure/${encodeURIComponent(structuralData.pdbId)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1.5 font-semibold text-clinical-tealDark border border-clinical-border hover:bg-clinical-canvas"
            >
              RCSB Entry {structuralData.pdbId}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      )}
    </ClinicalCard>
  );
}
