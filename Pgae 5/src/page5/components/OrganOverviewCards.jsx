import React from 'react';
import { COMPARTMENT_META } from '../data/demoSimulationProfiles';
import { formatSciLoad } from '../services/odeSolver';
import { ClinicalCard, DemoDataBadge } from '../../components/common/ClinicalCard';

function CircularLoadRing({ percent, color }) {
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(4, Math.min(100, percent));
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative h-12 w-12 shrink-0 flex items-center justify-center">
      <svg className="h-12 w-12 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="#EAF4F3"
          strokeWidth="4.5"
        />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-500"
        />
      </svg>
      <span className="absolute text-[10px] font-bold text-clinical-ink">
        {Math.round(clamped)}%
      </span>
    </div>
  );
}

export default function OrganOverviewCards({
  simResult,
  activePoint,
  selectedOrgan,
  onSelectOrgan,
  isDemoData,
}) {
  const order = ['lung', 'bloodstream', 'liver', 'kidney'];
  const maxOverallPeak = Math.max(1, simResult?.summary?.highestBurden || 1);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {order.map((key) => {
        const meta = COMPARTMENT_META[key];
        const comp = simResult?.compartments?.[key] || {
          peakLoad: 0,
          peakHour: 0,
          finalLoad: 0,
          trend: 'Stable',
        };
        const currentLoad = activePoint ? activePoint[key] : comp.finalLoad;
        const ringPct = (comp.peakLoad / maxOverallPeak) * 100;
        const isSelected = selectedOrgan === key;

        const trendBadgeClass =
          comp.trend === 'Rising'
            ? 'bg-orange-50 text-clinical-coral border-orange-200'
            : comp.trend === 'Cleared'
            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
            : 'bg-clinical-mint text-clinical-tealDark border-clinical-mintStrong';

        return (
          <button
            key={key}
            type="button"
            onClick={() => onSelectOrgan(key)}
            className="text-left focus:outline-none"
          >
            <ClinicalCard
              className={`h-full transition duration-200 hover:shadow-clinicalHover ${
                isSelected
                  ? 'ring-2 ring-clinical-tealAccent border-clinical-tealAccent'
                  : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: meta.color }}
                    />
                    <span className="text-sm font-bold text-clinical-ink">
                      {meta.name} ({meta.symbol})
                    </span>
                    <DemoDataBadge isDemoData={isDemoData} />
                  </div>

                  <div className="mt-2.5 flex items-baseline gap-1.5">
                    <span className="text-2xl font-bold tracking-tight text-clinical-ink">
                      {formatSciLoad(currentLoad)}
                    </span>
                    <span className="text-xs text-clinical-muted">copies/mL</span>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 font-semibold ${trendBadgeClass}`}
                    >
                      {comp.trend}
                    </span>
                    <span className="text-clinical-muted">
                      Peak: <strong className="text-clinical-ink">{formatSciLoad(comp.peakLoad)}</strong>
                    </span>
                  </div>
                </div>

                <CircularLoadRing percent={ringPct} color={meta.color} />
              </div>
            </ClinicalCard>
          </button>
        );
      })}
    </div>
  );
}
