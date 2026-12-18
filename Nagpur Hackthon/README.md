# MED-02 — Conserved Vulnerability Advisor (Standalone Integration-Ready Module)

HackKumbh 2026 · Problem Statement **MED-02**: *"Predictive pathogen escape, host-entry and in-body tropism simulator."*

This repository implements **Page 6 – Conserved Vulnerability Advisor** in a clean, standalone **React + Vite + Tailwind CSS + React Router** setup designed for straightforward GitHub merge into the full 7-page team application.

## Implemented Scope
- **Page 6 (`/conserved-advisor`):** Full interactive implementation:
  - Clinical-teal theme matching the team design reference (`#0F4C4C`, `#165B5B`, `#1CB5A3`, `#F4F7F8`, `#FFFFFF`)
  - Context header banner with pathogen switcher (`SARS-CoV-2 Spike · PDB 6VXX` and `MPXV F13L · 1D Fallback Only`), Analysis ID, status, timestamp, `DEMO DATA` badge, and CSV/JSON export
  - 4 KPI summary cards with circular teal ring gauges computed directly from active data
  - Interactive Protein Sequence Conservation Heatmap with domain zoom filters, non-overlapping thresholds (`High ≥90%`, `Medium 70–89%`, `Low <70%`), upstream mutation markers, and click-to-select synchronization
  - Searchable, filterable, sortable Conserved Regions Table
  - Vulnerability Candidate Analysis panel with scientific accuracy guardrails (research candidates only, not confirmed clinical advice)
  - Protein Sequence & Domain Visualization with verified 1D architecture and optional 3D RCSB PDB viewer when structural data is present (automatic 1D fallback when unavailable)
  - Supporting Evidence inspection modal
- **Pages 1–5 (`/overview`, `/sequence-analysis`, `/mutation-analysis`, `/organ-tropism`, `/organ-simulator`):** Honest integration placeholders awaiting teammates' GitHub modules.
- **Page 7 (`/evaluation-reports`):** Reserved Phase 2 placeholder (to be built next).

## Quick Start

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Environment Variables (`.env`)

```env
VITE_API_BASE_URL=
VITE_USE_DEMO_DATA=true
VITE_APP_NAME=MED-02 Pathogen Advisor
```

When integrating with the backend pipeline (`GET ${VITE_API_BASE_URL}/api/v1/conserved-regions?profileId=<id>`), set `VITE_API_BASE_URL` and `VITE_USE_DEMO_DATA=false` in `.env`.
