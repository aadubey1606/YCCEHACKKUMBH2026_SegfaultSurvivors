import React from 'react';

export function ClinicalCard({ children, className = '', padding = 'p-5' }) {
  return (
    <section
      className={`bg-clinical-surface border border-clinical-border rounded-card shadow-clinical ${padding} ${className}`}
    >
      {children}
    </section>
  );
}

export function DemoDataBadge({ isDemoData = true, label, dark = false }) {
  if (!isDemoData) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
          dark
            ? 'bg-emerald-400/20 text-emerald-100 border border-emerald-300/40'
            : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        {label || 'PIPELINE LIVE'}
      </span>
    );
  }

  return (
    <span
      title="Sample demonstration data — replace via VITE_API_BASE_URL when backend pipeline is connected"
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${
        dark
          ? 'bg-white/15 text-white border border-white/30 backdrop-blur-sm'
          : 'bg-clinical-mint text-clinical-tealDark border border-clinical-tealAccent/40'
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-clinical-tealAccent" />
      {label || 'DEMO DATA'}
    </span>
  );
}

export function CandidateStatusBadge({ status }) {
  const styles = {
    'Low-Escape Candidate':
      'bg-clinical-tealButton text-white border border-clinical-tealButton',
    'Structural Constraint':
      'bg-clinical-mint text-clinical-tealDark border border-clinical-mintStrong',
    'Monitor Only':
      'bg-slate-100 text-clinical-muted border border-slate-200',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${
        styles[status] || styles['Monitor Only']
      }`}
    >
      {status}
    </span>
  );
}
