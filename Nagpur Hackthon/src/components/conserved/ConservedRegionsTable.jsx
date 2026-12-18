import React from 'react';
import { Search, ArrowUpDown, Eye } from 'lucide-react';
import {
  ClinicalCard,
  CandidateStatusBadge,
} from '../common/ClinicalCard';

export default function ConservedRegionsTable({
  regions,
  selectedRegionId,
  onSelectRegion,
  onOpenEvidence,
  searchQuery,
  onSearchChange,
  minConservation,
  onMinConservationChange,
  statusFilter,
  onStatusFilterChange,
  sortBy,
  sortDirection,
  onSortChange,
  searchInputRef,
  isDemoData,
}) {
  const sortOptions = [
    { value: 'conservationPct', label: 'Conservation %' },
    { value: 'startPos', label: 'Protein Position' },
    { value: 'observedVariationPct', label: 'Observed Variation' },
    { value: 'id', label: 'Region ID' },
  ];

  return (
    <ClinicalCard className="flex flex-col h-full">
      {/* Header & Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <h2 className="text-lg font-bold text-clinical-ink">
            Conserved Regions Table
          </h2>
        </div>
        <span className="text-xs font-medium text-clinical-muted">
          Showing {regions.length} matching region{regions.length === 1 ? '' : 's'}
        </span>
      </div>

      {/* Filter & Sort Toolbar */}
      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-clinical-muted" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search ID, domain, pos..."
            aria-label="Search conserved regions"
            className="w-full rounded-full border border-clinical-border bg-clinical-canvas pl-9 pr-3 py-2 text-xs text-clinical-ink placeholder:text-clinical-muted focus:border-clinical-tealButton focus:bg-white focus:outline-none"
          />
        </div>

        <select
          value={minConservation}
          onChange={(e) => onMinConservationChange(Number(e.target.value))}
          aria-label="Filter by minimum conservation"
          className="rounded-full border border-clinical-border bg-clinical-canvas px-3.5 py-2 text-xs font-medium text-clinical-ink focus:border-clinical-tealButton focus:bg-white focus:outline-none"
        >
          <option value={0}>All Conservation Tiers</option>
          <option value={90}>Min ≥ 90% (High)</option>
          <option value={95}>Min ≥ 95% (Ultra-Conserved)</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value)}
          aria-label="Filter by candidate status"
          className="rounded-full border border-clinical-border bg-clinical-canvas px-3.5 py-2 text-xs font-medium text-clinical-ink focus:border-clinical-tealButton focus:bg-white focus:outline-none"
        >
          <option value="ALL">All Candidate Statuses</option>
          <option value="Low-Escape Candidate">Low-Escape Candidate</option>
          <option value="Structural Constraint">Structural Constraint</option>
          <option value="Monitor Only">Monitor Only</option>
        </select>

        <div className="flex items-center gap-1.5">
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sort conserved regions"
            className="flex-1 rounded-full border border-clinical-border bg-clinical-canvas px-3.5 py-2 text-xs font-medium text-clinical-ink focus:border-clinical-tealButton focus:bg-white focus:outline-none"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                Sort: {opt.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => onSortChange(sortBy, true)}
            title={`Direction: ${sortDirection === 'asc' ? 'Ascending' : 'Descending'}`}
            aria-label="Toggle sort direction"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-clinical-border bg-clinical-canvas text-clinical-tealDark hover:bg-clinical-mint"
          >
            <ArrowUpDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Responsive Table */}
      <div className="mt-4 overflow-x-auto rounded-xl border border-clinical-border">
        <table className="min-w-full divide-y divide-clinical-border text-left text-xs">
          <thead className="bg-clinical-canvas text-clinical-muted uppercase tracking-wider">
            <tr>
              <th className="px-3.5 py-3 font-semibold">Region ID</th>
              <th className="px-3.5 py-3 font-semibold">Protein Position</th>
              <th className="px-3.5 py-3 font-semibold">Conservation %</th>
              <th className="px-3.5 py-3 font-semibold">Observed Variation</th>
              <th className="px-3.5 py-3 font-semibold">Evidence / Confidence</th>
              <th className="px-3.5 py-3 font-semibold">Research Candidate Status</th>
              <th className="px-3.5 py-3 font-semibold text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-clinical-border bg-white">
            {regions.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-8 text-center text-sm text-clinical-muted"
                >
                  No conserved regions match the current filters. Try lowering the
                  minimum conservation threshold.
                </td>
              </tr>
            ) : (
              regions.map((region) => {
                const isSelected = region.id === selectedRegionId;
                return (
                  <tr
                    key={region.id}
                    onClick={() => onSelectRegion(region.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-clinical-mint/65'
                        : 'hover:bg-clinical-canvas/80'
                    }`}
                  >
                    <td className="px-3.5 py-3 font-bold text-clinical-tealDark whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        {isSelected && (
                          <span className="h-2 w-2 rounded-full bg-clinical-tealAccent" />
                        )}
                        {region.id}
                      </span>
                    </td>
                    <td className="px-3.5 py-3 whitespace-nowrap">
                      <div className="font-semibold text-clinical-ink">
                        {region.startPos}–{region.endPos} aa
                      </div>
                      <div className="text-clinical-muted">{region.domain}</div>
                    </td>
                    <td className="px-3.5 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-clinical-ink w-11">
                          {region.conservationPct}%
                        </span>
                        <div className="h-2 w-16 rounded-full bg-clinical-mint overflow-hidden">
                          <div
                            className="h-full rounded-full bg-clinical-tealButton"
                            style={{ width: `${region.conservationPct}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-3.5 py-3 whitespace-nowrap text-clinical-ink">
                      <span className="font-semibold">{region.observedVariationPct}%</span>
                      <span className="text-clinical-muted ml-1">
                        ({region.rareSubstitutions} rare)
                      </span>
                    </td>
                    <td className="px-3.5 py-3 whitespace-nowrap">
                      <span className="font-semibold text-clinical-ink">
                        {region.evidenceLevel}
                      </span>
                    </td>
                    <td className="px-3.5 py-3 whitespace-nowrap">
                      <CandidateStatusBadge status={region.candidateStatus} />
                    </td>
                    <td className="px-3.5 py-3 whitespace-nowrap text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectRegion(region.id);
                          onOpenEvidence();
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-clinical-tealButton/60 px-2.5 py-1 text-xs font-semibold text-clinical-tealDark transition hover:bg-clinical-tealDark hover:text-white"
                      >
                        <Eye className="h-3 w-3" />
                        Inspect
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </ClinicalCard>
  );
}
