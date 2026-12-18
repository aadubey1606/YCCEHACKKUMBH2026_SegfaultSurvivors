import React from 'react';
import { COMPARTMENT_META } from '../data/demoSimulationProfiles';
import { formatSciLoad } from '../services/odeSolver';
import { ClinicalCard, DemoDataBadge } from '../../components/common/ClinicalCard';

export default function HumanOrganVisualizer({
  selectedOrgan,
  onSelectOrgan,
  simResult,
  activePoint,
  isDemoData,
}) {
  const activeKey = selectedOrgan || 'lung';
  const meta = COMPARTMENT_META[activeKey];
  const comp = simResult?.compartments?.[activeKey] || {
    peakLoad: 0,
    peakHour: 0,
    finalLoad: 0,
    trend: 'Stable',
  };
  const currentLoad = activePoint ? activePoint[activeKey] : comp.finalLoad;

  const isActive = (key) => activeKey === key;

  return (
    <ClinicalCard className="flex flex-col justify-between h-full">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-clinical-ink">
            Human Organ Visualization
          </h2>
          <p className="text-xs text-clinical-muted mt-0.5">
            Click a compartment to inspect simulated ODE dynamics
          </p>
        </div>
        <DemoDataBadge isDemoData={isDemoData} />
      </div>

      {/* Schematic Scientific Anatomical Diagram (SVG) */}
      <div className="my-3 flex items-center justify-center rounded-2xl bg-clinical-canvas border border-clinical-border p-3">
        <svg
          viewBox="0 0 260 280"
          className="h-56 w-auto select-none"
          role="img"
          aria-label="Schematic human body compartments: lungs, liver, kidneys, and systemic bloodstream"
        >
          {/* Minimalist Torso Outline */}
          <path
            d="M108 18 C108 6 152 6 152 18 C152 30 144 38 144 46 L186 58 C202 64 210 82 206 112 L198 180 L184 265 L76 265 L62 180 L54 112 C50 82 58 64 74 58 L116 46 C116 38 108 30 108 18 Z"
            fill="#FFFFFF"
            stroke="#C4D9D7"
            strokeWidth="2.5"
          />

          {/* Systemic Bloodstream Circulation Lines (Clickable) */}
          <g
            onClick={() => onSelectOrgan('bloodstream')}
            className="cursor-pointer transition-opacity"
          >
            <path
              d="M130 50 L130 232 M130 88 L96 96 M130 88 L164 96 M130 148 L152 148 M130 184 L102 184 M130 184 L158 184"
              fill="none"
              stroke={isActive('bloodstream') ? '#1CB5A3' : '#7ED4C8'}
              strokeWidth={isActive('bloodstream') ? '5.5' : '3.5'}
              strokeLinecap="round"
            />
            <circle
              cx="130"
              cy="115"
              r={isActive('bloodstream') ? '10' : '8'}
              fill={isActive('bloodstream') ? '#1CB5A3' : '#EAF4F3'}
              stroke="#0F4C4C"
              strokeWidth="2"
            />
            <text
              x="130"
              y="119"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill={isActive('bloodstream') ? '#FFFFFF' : '#0F4C4C'}
            >
              B
            </text>
          </g>

          {/* Left & Right Lungs */}
          <g
            onClick={() => onSelectOrgan('lung')}
            className="cursor-pointer"
          >
            <path
              d="M122 72 C102 64 82 78 78 106 C76 122 86 130 106 128 C118 126 122 114 122 72 Z"
              fill={isActive('lung') ? '#1CB5A3' : '#D5ECE9'}
              stroke={isActive('lung') ? '#0F4C4C' : '#149E8E'}
              strokeWidth={isActive('lung') ? '2.5' : '1.8'}
            />
            <path
              d="M138 72 C158 64 178 78 182 106 C184 122 174 130 154 128 C142 126 138 114 138 72 Z"
              fill={isActive('lung') ? '#1CB5A3' : '#D5ECE9'}
              stroke={isActive('lung') ? '#0F4C4C' : '#149E8E'}
              strokeWidth={isActive('lung') ? '2.5' : '1.8'}
            />
            <text
              x="99"
              y="104"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill={isActive('lung') ? '#FFFFFF' : '#0F4C4C'}
            >
              Lung
            </text>
          </g>

          {/* Liver (Anatomical Right / Viewer Left-Upper Abdomen) */}
          <g
            onClick={() => onSelectOrgan('liver')}
            className="cursor-pointer"
          >
            <path
              d="M84 140 C84 134 118 134 126 142 C132 148 114 166 94 164 C84 162 82 150 84 140 Z"
              fill={isActive('liver') ? '#E59866' : '#F8E3D4'}
              stroke={isActive('liver') ? '#9C5123' : '#E59866'}
              strokeWidth={isActive('liver') ? '2.5' : '1.8'}
            />
            <text
              x="104"
              y="153"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill={isActive('liver') ? '#FFFFFF' : '#7A3E18'}
            >
              Liver
            </text>
          </g>

          {/* Left & Right Kidneys */}
          <g
            onClick={() => onSelectOrgan('kidney')}
            className="cursor-pointer"
          >
            <ellipse
              cx="102"
              cy="192"
              rx="13"
              ry="18"
              fill={isActive('kidney') ? '#D96B52' : '#F7DDD7'}
              stroke={isActive('kidney') ? '#8F3623' : '#D96B52'}
              strokeWidth={isActive('kidney') ? '2.5' : '1.8'}
            />
            <ellipse
              cx="158"
              cy="192"
              rx="13"
              ry="18"
              fill={isActive('kidney') ? '#D96B52' : '#F7DDD7'}
              stroke={isActive('kidney') ? '#8F3623' : '#D96B52'}
              strokeWidth={isActive('kidney') ? '2.5' : '1.8'}
            />
            <text
              x="158"
              y="195"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill={isActive('kidney') ? '#FFFFFF' : '#8F3623'}
            >
              Kidney
            </text>
          </g>
        </svg>
      </div>

      {/* Selected Compartment Details Box */}
      <div className="rounded-xl border border-clinical-border bg-clinical-mint/60 p-3.5 text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="font-bold text-clinical-tealDark text-sm">
            {meta.name} ({meta.symbol})
          </span>
          <span className="rounded-full bg-white px-2.5 py-0.5 font-semibold text-clinical-tealDark border border-clinical-border">
            {comp.trend}
          </span>
        </div>
        <p className="mt-1 text-clinical-muted">{meta.role}</p>

        <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg bg-white p-2 border border-clinical-border">
            <div className="text-[11px] text-clinical-muted">Active Load</div>
            <div className="font-bold text-clinical-ink mt-0.5">
              {formatSciLoad(currentLoad)}
            </div>
          </div>
          <div className="rounded-lg bg-white p-2 border border-clinical-border">
            <div className="text-[11px] text-clinical-muted">Peak Load</div>
            <div className="font-bold text-clinical-tealDark mt-0.5">
              {formatSciLoad(comp.peakLoad)}
            </div>
          </div>
          <div className="rounded-lg bg-white p-2 border border-clinical-border">
            <div className="text-[11px] text-clinical-muted">Peak Time</div>
            <div className="font-bold text-clinical-ink mt-0.5">
              {comp.peakHour} h
            </div>
          </div>
        </div>

        <div className="mt-2.5 font-mono text-[11px] rounded-lg bg-clinical-tealDark/95 px-2.5 py-1.5 text-[#CFE4E2] break-all">
          {meta.equation}
        </div>
      </div>
    </ClinicalCard>
  );
}
