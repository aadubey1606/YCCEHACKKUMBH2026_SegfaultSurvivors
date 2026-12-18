import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FileCode2,
  Dna,
  Activity,
  HeartPulse,
  ShieldCheck,
  ClipboardCheck,
  X,
} from 'lucide-react';

export const NAV_ITEMS = [
  {
    path: '/overview',
    label: 'Project Overview',
    pageNumber: 1,
    icon: LayoutDashboard,
    badge: 'Placeholder',
    isPlaceholder: true,
    owner: 'Teammate Module',
    description:
      'Platform summary dashboard aggregating sequence run status, high-risk mutations, and pandemic readiness alerts.',
  },
  {
    path: '/sequence-analysis',
    label: 'Sequence Analysis',
    pageNumber: 2,
    icon: FileCode2,
    badge: 'Placeholder',
    isPlaceholder: true,
    owner: 'Teammate Module',
    description:
      'FASTA sequence upload, alignment against reference strains, and upstream mutation extraction.',
  },
  {
    path: '/mutation-analysis',
    label: 'Mutation Analysis',
    pageNumber: 3,
    icon: Dna,
    badge: 'Placeholder',
    isPlaceholder: true,
    owner: 'Teammate Module',
    description:
      'Antibody escape forecasting, antimicrobial resistance (AMR) scoring, and mutation viability estimates.',
  },
  {
    path: '/organ-tropism',
    label: 'Organ Tropism',
    pageNumber: 4,
    icon: Activity,
    badge: 'Placeholder',
    isPlaceholder: true,
    owner: 'Teammate Module',
    description:
      'Host-receptor expression profiling to estimate tissue and organ tropism affinity.',
  },
  {
    path: '/organ-simulator',
    label: 'Organ Simulator',
    pageNumber: 5,
    icon: HeartPulse,
    badge: 'Placeholder',
    isPlaceholder: true,
    owner: 'Teammate Module',
    description:
      'Mathematical ODE compartmental simulation of within-host pathogen load over time.',
  },
  {
    path: '/conserved-advisor',
    label: 'Conserved Vulnerability Advisor',
    pageNumber: 6,
    icon: ShieldCheck,
    badge: null,
    isPlaceholder: false,
    owner: 'My Page (Page 6)',
  },
  {
    path: '/evaluation-reports',
    label: 'Evaluation & Reports',
    pageNumber: 7,
    icon: ClipboardCheck,
    badge: 'Page 7',
    isPlaceholder: false,
    owner: 'My Page (Next Phase)',
  },
];

export default function Sidebar({ mobileOpen, onClose }) {
  const navContent = (
    <div className="flex h-full flex-col justify-between bg-gradient-to-b from-clinical-tealDark via-[#125353] to-clinical-tealMid text-white">
      <div>
        {/* Brand Header */}
        <div className="flex items-center justify-between px-5 py-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 border border-white/20 shadow-sm">
              <Dna className="h-5 w-5 text-clinical-tealAccent" />
            </div>
            <div>
              <div className="text-base font-bold tracking-tight text-white">
                MED-02
              </div>
              <div className="text-xs font-medium text-[#CFE4E2]">
                Pathogen Advisor
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-white/80 hover:bg-white/10 lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="px-3 py-5 space-y-1.5" aria-label="Primary Navigation">
          <div className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-white/55">
            Analysis Pipeline
          </div>

          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `group flex items-center justify-between gap-2 rounded-full px-3.5 py-2.5 text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-white text-clinical-tealDark shadow-md font-semibold'
                      : item.isPlaceholder
                      ? 'text-white/75 hover:bg-white/10 hover:text-white'
                      : 'text-white/95 hover:bg-white/15 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
                          isActive
                            ? 'bg-clinical-tealAccent'
                            : 'bg-transparent group-hover:bg-white/30'
                        }`}
                      />
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? 'text-clinical-tealDark' : 'text-[#CFE4E2]'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>

                    {item.badge && (
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
                          isActive
                            ? 'bg-clinical-mint text-clinical-tealDark'
                            : 'bg-white/12 text-white/75 border border-white/15'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Standalone Integration Footer */}
      <div className="m-3 rounded-2xl bg-white/10 border border-white/15 p-3.5">
        <div className="text-xs font-semibold text-white">
          HackKumbh 2026 · MED-02
        </div>
        <p className="mt-1 text-xs leading-relaxed text-[#CFE4E2]">
          Standalone module for Pages 6 &amp; 7. Pages 1–5 are integration placeholders for team merge.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block lg:w-72 lg:shrink-0">
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-clinical-tealDark/50 backdrop-blur-xs"
            onClick={onClose}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
