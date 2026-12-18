import React, { useState, useMemo } from 'react';
import { ClinicalCard } from '../common/ClinicalCard';
import { getConservationTier } from '../../services/conservationApi';

export default function ConservationHeatmap({
  analysisData,
  selectedRegionId,
  onSelectRegion,
}) {
  const [hoveredBin, setHoveredBin] = useState(null);
  const [domainFilter, setDomainFilter] = useState('ALL');

  const profile = analysisData?.conservationProfile || [];
  const domains = analysisData?.domains || [];
  const regions = analysisData?.conservedRegions || [];
  const mutations = analysisData?.upstreamMutations || [];
  const seqLen = analysisData?.pathogen?.sequenceLength || 1;

  const activeDomain = useMemo(
    () => domains.find((d) => d.id === domainFilter) || null,
    [domains, domainFilter]
  );

  const visibleBins = useMemo(() => {
    if (!activeDomain) return profile;
    return profile.filter(
      (bin) => bin.end >= activeDomain.start && bin.start <= activeDomain.end
    );
  }, [profile, activeDomain]);

  const selectedRegion = regions.find((r) => r.id === selectedRegionId) || null;

  // Build evenly spaced axis ticks across currently visible span
  const axisStart = visibleBins.length ? visibleBins[0].start : 1;
  const axisEnd = visibleBins.length ? visibleBins[visibleBins.length - 1].end : seqLen;
  const tickCount = 6;
  const ticks = Array.from({ length: tickCount }, (_, idx) =>
    Math.round(axisStart + ((axisEnd - axisStart) * idx) / (tickCount - 1))
  );

  const handleBinClick = (bin) => {
    if (bin.regionId) {
      onSelectRegion(bin.regionId);
      return;
    }
    // Otherwise find closest overlapping conserved region if any
    const overlapping = regions.find(
      (r) => bin.end >= r.startPos && bin.start <= r.endPos
    );
    if (overlapping) {
      onSelectRegion(overlapping.id);
    }
  };

  return (
    <ClinicalCard>
      {/* Header Row */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <h2 className="text-lg font-bold text-clinical-ink">
            Protein Sequence Conservation Heatmap (Positions {axisStart}–{axisEnd} aa)
          </h2>
        </div>

        {/* Non-overlapping Legend */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-clinical-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-clinical-tealDark" />
            High (≥90%)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-clinical-mintStrong" />
            Medium (70–89%)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-clinical-amber" />
            Low (&lt;70%)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-clinical-coral ring-2 ring-orange-200" />
            Page 3 Mutation
          </span>
        </div>
      </div>

      {/* Domain Zoom Filter Pills */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-clinical-muted mr-1">
          Zoom Region:
        </span>
        <button
          type="button"
          onClick={() => setDomainFilter('ALL')}
          className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
            domainFilter === 'ALL'
              ? 'bg-clinical-tealDark text-white'
              : 'bg-clinical-canvas text-clinical-muted hover:bg-clinical-mint hover:text-clinical-tealDark'
          }`}
        >
          Full Protein (1–{seqLen} aa)
        </button>
        {domains.map((domain) => (
          <button
            key={domain.id}
            type="button"
            onClick={() => setDomainFilter(domain.id)}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              domainFilter === domain.id
                ? 'bg-clinical-tealDark text-white'
                : 'bg-clinical-canvas text-clinical-muted hover:bg-clinical-mint hover:text-clinical-tealDark'
            }`}
          >
            {domain.id} ({domain.start}–{domain.end})
          </button>
        ))}
      </div>

      {/* Interactive Heatmap Track */}
      <div className="mt-5 relative">
        {/* Selected Region Callout */}
        {selectedRegion && (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-clinical-mint/70 border border-clinical-mintStrong/60 px-3.5 py-2 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-clinical-tealDark px-2.5 py-0.5 font-bold text-white">
                Selected: {selectedRegion.id}
              </span>
              <span className="font-semibold text-clinical-ink">
                {selectedRegion.domain} ({selectedRegion.startPos}–{selectedRegion.endPos} aa)
              </span>
              <span className="text-clinical-tealDark font-semibold">
                {selectedRegion.conservationPct}% Conserved · {selectedRegion.observedVariationPct}% Variation
              </span>
            </div>
            <span className="text-clinical-muted">
              Click any highlighted block below to switch selected region
            </span>
          </div>
        )}

        {/* Segmented Heatmap Matrix */}
        <div
          className="flex w-full gap-0.5 rounded-xl bg-clinical-canvas p-2 border border-clinical-border overflow-hidden"
          role="group"
          aria-label="Protein sequence conservation bins"
        >
          {visibleBins.map((bin) => {
            const tier = getConservationTier(bin.conservation);
            const isSelected =
              selectedRegion &&
              bin.end >= selectedRegion.startPos &&
              bin.start <= selectedRegion.endPos;
            const binMutations = mutations.filter(
              (m) => m.position >= bin.start && m.position <= bin.end
            );
            const isClickable = Boolean(bin.regionId);

            // Distinct shade for >=95% vs 90-94% for richer visual gradient
            const cellColor =
              bin.conservation >= 95
                ? '#0F4C4C'
                : bin.conservation >= 90
                ? '#149E8E'
                : tier.cellBg;

            return (
              <button
                key={bin.binIndex}
                type="button"
                onClick={() => handleBinClick(bin)}
                onMouseEnter={() => setHoveredBin({ ...bin, binMutations })}
                onMouseLeave={() => setHoveredBin(null)}
                className={`relative flex-1 h-12 min-w-[6px] rounded-[4px] transition-transform focus:outline-none ${
                  isClickable ? 'cursor-pointer hover:scale-y-110' : 'cursor-default'
                } ${
                  isSelected
                    ? 'ring-2 ring-clinical-tealAccent ring-offset-1 z-10 scale-y-105'
                    : ''
                }`}
                style={{ backgroundColor: cellColor }}
                title={`${bin.start}–${bin.end} aa: ${bin.conservation}% conserved`}
                aria-label={`Positions ${bin.start} to ${bin.end}, ${bin.conservation}% conserved`}
              >
                {/* Mutation marker dot */}
                {binMutations.length > 0 && (
                  <span
                    className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-clinical-coral ring-2 ring-white"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Axis Ruler */}
        <div className="mt-2 flex items-center justify-between text-xs font-medium text-clinical-muted px-1">
          {ticks.map((tick, i) => (
            <span key={`${tick}-${i}`}>
              {i === ticks.length - 1 ? `${tick} aa` : tick}
            </span>
          ))}
        </div>

        {/* Hover Inspector Bar (Stable layout height, no jitter) */}
        <div className="mt-3 min-h-[38px] flex flex-wrap items-center justify-between gap-2 rounded-xl bg-clinical-canvas border border-clinical-border px-3.5 py-2 text-xs">
          {hoveredBin ? (
            <>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-bold text-clinical-ink">
                  Window {hoveredBin.start}–{hoveredBin.end} aa
                </span>
                <span className="font-semibold text-clinical-tealDark">
                  Conservation: {hoveredBin.conservation}%
                </span>
                <span className="text-clinical-muted">
                  Observed Variation: {hoveredBin.variation}%
                </span>
                {hoveredBin.regionId && (
                  <span className="rounded-full bg-clinical-mint px-2.5 py-0.5 font-semibold text-clinical-tealDark">
                    Region {hoveredBin.regionId} (click to inspect)
                  </span>
                )}
              </div>
              {hoveredBin.binMutations.length > 0 && (
                <span className="font-semibold text-clinical-coral">
                  Page 3 Mutations:{' '}
                  {hoveredBin.binMutations.map((m) => m.label).join(', ')}
                </span>
              )}
            </>
          ) : (
            <span className="text-clinical-muted">
              Hover over any heatmap segment to inspect exact residue conservation,
              variation rate, and upstream mutation overlap.
            </span>
          )}
        </div>
      </div>
    </ClinicalCard>
  );
}
