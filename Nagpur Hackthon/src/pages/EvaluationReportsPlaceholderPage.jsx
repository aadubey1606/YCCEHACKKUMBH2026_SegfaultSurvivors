import React from 'react';
import { Link } from 'react-router-dom';
import { ClipboardCheck, ArrowLeft } from 'lucide-react';
import { ClinicalCard } from '../components/common/ClinicalCard';

export default function EvaluationReportsPlaceholderPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-card bg-gradient-to-r from-clinical-tealDark to-clinical-tealMid p-6 text-white shadow-clinical">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold border border-white/20">
          <ClipboardCheck className="h-3.5 w-3.5 text-clinical-tealAccent" />
          Page 7 · Scheduled Next Phase
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight">Evaluation &amp; Reports</h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[#CFE4E2]">
          Model evaluation benchmarks, calibration diagnostics, and downloadable scientific
          summary reports will be built here after Page 6 is finalized.
        </p>
      </div>

      <ClinicalCard>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-clinical-ink">
              Phase 2 Development Pending
            </h2>
            <p className="mt-1 text-sm text-clinical-muted">
              Per the project plan, Page 7 is deferred until Page 6 (Conserved Vulnerability
              Advisor) is reviewed, tested, and completed.
            </p>
          </div>
          <Link
            to="/conserved-advisor"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-clinical-tealButton px-5 py-2.5 text-sm font-semibold text-clinical-tealDark transition hover:bg-clinical-mint"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Page 6
          </Link>
        </div>
      </ClinicalCard>
    </div>
  );
}
