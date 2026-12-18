import React from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { ClinicalCard } from '../../components/common/ClinicalCard';

export default function OrganTransferDiagram({ rates, selectedOrgan, onSelectOrgan }) {
  if (!rates) return null;

  const pathways = [
    {
      organKey: 'lung',
      organName: 'Lung (L)',
      outRate: rates.kBL,
      outLabel: 'k_BL',
      inRate: rates.kLB,
      inLabel: 'k_LB',
      accent: '#0F4C4C',
    },
    {
      organKey: 'liver',
      organName: 'Liver (H)',
      outRate: rates.kBH,
      outLabel: 'k_BH',
      inRate: rates.kHB,
      inLabel: 'k_HB',
      accent: '#E59866',
    },
    {
      organKey: 'kidney',
      organName: 'Kidney (K)',
      outRate: rates.kBK,
      outLabel: 'k_BK',
      inRate: rates.kKB,
      inLabel: 'k_KB',
      accent: '#D96B52',
    },
  ];

  return (
    <ClinicalCard className="flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center gap-2">
          <ArrowLeftRight className="h-4 w-4 text-clinical-tealButton" />
          <h2 className="text-lg font-bold text-clinical-ink">
            Organ-to-Organ Transfer
          </h2>
        </div>
        <p className="mt-0.5 text-xs text-clinical-muted">
          Bidirectional vascular exchange pathways coupled through Bloodstream (B)
        </p>

        {/* Central Hub Badge */}
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => onSelectOrgan('bloodstream')}
            className={`rounded-full px-5 py-2 text-xs font-bold border transition ${
              selectedOrgan === 'bloodstream'
                ? 'bg-clinical-tealAccent text-white border-clinical-tealDark shadow-sm'
                : 'bg-clinical-mint text-clinical-tealDark border-clinical-mintStrong hover:bg-clinical-mintStrong/40'
            }`}
          >
            Central Hub: Bloodstream (B)
          </button>
        </div>

        {/* Directional Transfer Rows */}
        <div className="mt-4 space-y-3">
          {pathways.map((p) => {
            const isSelected = selectedOrgan === p.organKey;
            return (
              <div
                key={p.organKey}
                onClick={() => onSelectOrgan(p.organKey)}
                className={`cursor-pointer rounded-2xl border p-3.5 transition ${
                  isSelected
                    ? 'border-clinical-tealAccent bg-clinical-mint/50 shadow-sm'
                    : 'border-clinical-border bg-clinical-canvas hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold">
                  <span className="text-clinical-tealDark">Bloodstream (B)</span>
                  <span className="text-clinical-tealButton">↔</span>
                  <span style={{ color: p.accent }}>{p.organName}</span>
                </div>

                {/* Bidirectional SVG Arrow & Rates */}
                <div className="mt-2.5 grid grid-cols-2 gap-2 text-[11px]">
                  <div className="rounded-lg bg-white border border-clinical-border px-2.5 py-1.5 flex items-center justify-between">
                    <span className="text-clinical-muted">
                      B → {p.organKey.charAt(0).toUpperCase()} ({p.outLabel})
                    </span>
                    <span className="font-bold text-clinical-ink">
                      {p.outRate} h⁻¹
                    </span>
                  </div>

                  <div className="rounded-lg bg-white border border-clinical-border px-2.5 py-1.5 flex items-center justify-between">
                    <span className="text-clinical-muted">
                      {p.organKey.charAt(0).toUpperCase()} → B ({p.inLabel})
                    </span>
                    <span className="font-bold text-clinical-ink">
                      {p.inRate} h⁻¹
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-clinical-canvas border border-clinical-border p-3 text-[11px] text-clinical-muted leading-relaxed">
        Effective transfer rates dynamically scale when you adjust the{' '}
        <strong className="text-clinical-ink">Organ Transfer Rate (k)</strong>{' '}
        slider and click <strong className="text-clinical-tealDark">Run Simulation</strong>.
      </div>
    </ClinicalCard>
  );
}
