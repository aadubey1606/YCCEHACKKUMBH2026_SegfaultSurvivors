import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, GitMerge } from 'lucide-react';
import { ClinicalCard } from '../common/ClinicalCard';

export default function IntegrationPlaceholderPage({
  pageNumber,
  title,
  description,
  upstreamContract,
}) {
  return (
    <div className="space-y-6">
      <div className="rounded-card bg-gradient-to-r from-clinical-tealDark to-clinical-tealMid p-6 text-white shadow-clinical">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold border border-white/20">
          <Layers className="h-3.5 w-3.5 text-clinical-tealAccent" />
          Page {pageNumber} · Teammate Integration Placeholder
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight">{title}</h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[#CFE4E2]">{description}</p>
      </div>

      <ClinicalCard>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-clinical-mint px-3 py-1 text-xs font-semibold text-clinical-tealDark">
              <GitMerge className="h-3.5 w-3.5 text-clinical-tealButton" />
              Awaiting Team Repository Integration
            </div>
            <h2 className="text-lg font-bold text-clinical-ink">
              Placeholder Module — Not Implemented Here
            </h2>
            <p className="text-sm leading-relaxed text-clinical-muted">
              This route is intentionally reserved as a clean integration placeholder so
              navigation stays consistent with the 7-page MED-02 platform. It does not
              simulate completed teammate functionality.
            </p>
            {upstreamContract && (
              <div className="rounded-xl bg-clinical-canvas border border-clinical-border p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-clinical-tealDark">
                  Integration Contract
                </div>
                <p className="mt-1 text-sm text-clinical-muted">{upstreamContract}</p>
              </div>
            )}
          </div>

          <Link
            to="/conserved-advisor"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-clinical-tealDark px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-clinical-tealMid"
          >
            Go to Page 6: Conserved Advisor
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </ClinicalCard>
    </div>
  );
}
