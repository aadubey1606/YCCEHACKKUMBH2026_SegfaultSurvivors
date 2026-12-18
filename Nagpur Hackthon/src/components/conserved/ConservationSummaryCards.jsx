import React from 'react';
import { ClinicalCard } from '../common/ClinicalCard';

function CircularRingBadge({ valueText, percent = 100 }) {
  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percent));
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative h-14 w-14 shrink-0 flex items-center justify-center">
      <svg className="h-14 w-14 -rotate-90" viewBox="0 0 52 52" aria-hidden="true">
        <circle
          cx="26"
          cy="26"
          r={radius}
          fill="none"
          stroke="#EAF4F3"
          strokeWidth="5"
        />
        <circle
          cx="26"
          cy="26"
          r={radius}
          fill="none"
          stroke="#1CB5A3"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-500"
        />
      </svg>
      <span className="absolute text-xs font-bold text-clinical-tealDark">
        {valueText}
      </span>
    </div>
  );
}

export default function ConservationSummaryCards({ metrics, isDemoData }) {
  const cards = [
    {
      label: 'Conserved Regions Identified',
      value: metrics.totalRegions,
      sublabel: 'Regions ≥ 90% mean identity',
      ringText: `${metrics.totalRegions}`,
      ringPercent: Math.min(100, metrics.totalRegions * 10),
    },
    {
      label: 'Avg Sequence Conservation',
      value: `${metrics.avgConservation}%`,
      sublabel: 'Mean across identified spans',
      ringText: `${Math.round(metrics.avgConservation)}%`,
      ringPercent: metrics.avgConservation,
    },
    {
      label: 'Low-Variation Regions',
      value: metrics.lowVariationRegions,
      sublabel: 'Observed variation < 5.0%',
      ringText: `${metrics.lowVariationRegions}`,
      ringPercent:
        metrics.totalRegions > 0
          ? (metrics.lowVariationRegions / metrics.totalRegions) * 100
          : 0,
    },
    {
      label: 'Vulnerability Candidates',
      value: metrics.vulnerabilityCandidates,
      sublabel: 'Exploratory research candidates only',
      ringText: `${metrics.vulnerabilityCandidates}`,
      ringPercent:
        metrics.totalRegions > 0
          ? (metrics.vulnerabilityCandidates / metrics.totalRegions) * 100
          : 0,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <ClinicalCard
          key={card.label}
          className="transition duration-200 hover:shadow-clinicalHover"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-clinical-muted truncate">
                  {card.label}
                </p>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold tracking-tight text-clinical-ink">
                  {card.value}
                </span>
              </div>
              <p className="mt-1 text-xs text-clinical-muted">{card.sublabel}</p>
            </div>

            <CircularRingBadge
              valueText={card.ringText}
              percent={card.ringPercent}
            />
          </div>
        </ClinicalCard>
      ))}
    </div>
  );
}
