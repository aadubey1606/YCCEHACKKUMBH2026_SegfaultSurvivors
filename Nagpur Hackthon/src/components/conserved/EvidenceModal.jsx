import React from 'react';
import { X, Download, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { DemoDataBadge, CandidateStatusBadge } from '../common/ClinicalCard';

export default function EvidenceModal({
  isOpen,
  onClose,
  analysisData,
  region,
  onExportJson,
}) {
  if (!isOpen || !region) return null;

  const overlappingMutations = (analysisData?.upstreamMutations || []).filter(
    (m) => m.position >= region.startPos && m.position <= region.endPos
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-clinical-tealDark/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="evidence-modal-title"
    >
      <div className="w-full max-w-2xl rounded-card bg-white border border-clinical-border shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 bg-gradient-to-r from-clinical-tealDark to-clinical-tealMid px-6 py-4 text-white">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#CFE4E2]">
                Supporting Conservation Evidence
              </span>
              <DemoDataBadge
                isDemoData={analysisData?.isDemoData}
                label={analysisData?.dataSourceLabel}
                dark
              />
            </div>
            <h3 id="evidence-modal-title" className="mt-1 text-xl font-bold">
              {region.id} · {region.domain} ({region.startPos}–{region.endPos} aa)
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-white/80 hover:bg-white/15 hover:text-white"
            aria-label="Close evidence dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-clinical-canvas border border-clinical-border p-3.5">
            <div>
              <div className="text-xs text-clinical-muted">Alignment Method</div>
              <div className="text-xs font-semibold text-clinical-ink">
                {analysisData?.pathogen?.alignmentMethod}
              </div>
            </div>
            <CandidateStatusBadge status={region.candidateStatus} />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
            <div className="rounded-xl border border-clinical-border p-3">
              <div className="text-clinical-muted">Conservation</div>
              <div className="mt-1 text-lg font-bold text-clinical-tealDark">
                {region.conservationPct}%
              </div>
            </div>
            <div className="rounded-xl border border-clinical-border p-3">
              <div className="text-clinical-muted">Variation</div>
              <div className="mt-1 text-lg font-bold text-clinical-ink">
                {region.observedVariationPct}%
              </div>
            </div>
            <div className="rounded-xl border border-clinical-border p-3">
              <div className="text-clinical-muted">Entropy</div>
              <div className="mt-1 text-lg font-bold text-clinical-ink">
                {region.meanEntropy} bits
              </div>
            </div>
            <div className="rounded-xl border border-clinical-border p-3">
              <div className="text-clinical-muted">Evidence</div>
              <div className="mt-1 text-lg font-bold text-clinical-ink">
                {region.evidenceLevel}
              </div>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="font-bold text-clinical-ink">
              Upstream Mutation Overlap Check (Page 3 Integration)
            </div>
            {overlappingMutations.length === 0 ? (
              <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2.5 text-emerald-900">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                Zero high-escape mutations from the upstream mutation panel map inside{' '}
                {region.startPos}–{region.endPos} aa.
              </div>
            ) : (
              <div className="rounded-xl bg-orange-50 border border-orange-200 px-3 py-2.5 text-orange-900">
                Overlapping upstream variants:{' '}
                {overlappingMutations.map((m) => `${m.label} (${m.escapeRisk})`).join(', ')}
              </div>
            )}
          </div>

          <div className="space-y-1.5 text-xs">
            <div className="font-bold text-clinical-ink">Reference Evidence Summary</div>
            <p className="leading-relaxed text-clinical-muted">{region.supportingEvidence}</p>
            <p className="leading-relaxed text-clinical-muted">
              <strong>Basis:</strong> {region.evidenceBasis}
            </p>
          </div>

          <div className="flex items-start gap-2 rounded-xl bg-clinical-mint/80 border border-clinical-mintStrong/60 p-3 text-xs text-clinical-tealDark">
            <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-clinical-tealButton" />
            <span>
              Exploratory research candidate output only. Experimental assays and
              structural accessibility validation are required before therapeutic or
              vaccine conclusions.
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-clinical-border bg-clinical-canvas px-6 py-3.5">
          <button
            type="button"
            onClick={onExportJson}
            className="inline-flex items-center gap-1.5 rounded-full border border-clinical-tealButton px-4 py-2 text-xs font-semibold text-clinical-tealDark hover:bg-clinical-mint"
          >
            <Download className="h-3.5 w-3.5" />
            Export Evidence JSON
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-clinical-tealDark px-5 py-2 text-xs font-semibold text-white hover:bg-clinical-tealMid"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
