import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import IntegrationPlaceholderPage from './components/placeholders/IntegrationPlaceholderPage';
import ConservedVulnerabilityAdvisorPage from './pages/ConservedVulnerabilityAdvisorPage';
import EvaluationReportsPlaceholderPage from './pages/EvaluationReportsPlaceholderPage';

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/conserved-advisor" replace />} />

          <Route
            path="/overview"
            element={
              <IntegrationPlaceholderPage
                pageNumber={1}
                title="Project Overview"
                description="Overview dashboard summarizing uploaded pathogen sequences, escape risk indicators, and pipeline status."
                upstreamContract="Owned by teammate. Supplies active pathogen selection and global analysis context."
              />
            }
          />

          <Route
            path="/sequence-analysis"
            element={
              <IntegrationPlaceholderPage
                pageNumber={2}
                title="Sequence Analysis"
                description="FASTA sequence ingestion, reference alignment, and protein coordinate indexing."
                upstreamContract="Supplies aligned protein sequence length, domains, and sequence conservation profile to Page 6."
              />
            }
          />

          <Route
            path="/mutation-analysis"
            element={
              <IntegrationPlaceholderPage
                pageNumber={3}
                title="Mutation Analysis"
                description="Predictive antibody escape, antimicrobial resistance (AMR), and mutation viability modeling."
                upstreamContract="Supplies flagged variant positions for overlap comparison inside Page 6 conserved regions."
              />
            }
          />

          <Route
            path="/organ-tropism"
            element={
              <IntegrationPlaceholderPage
                pageNumber={4}
                title="Organ Tropism"
                description="Host-receptor expression mapping to estimate tissue and organ tropism risk."
                upstreamContract="Owned by teammate. Results feed into Page 7 evaluation summaries."
              />
            }
          />

          <Route
            path="/organ-simulator"
            element={
              <IntegrationPlaceholderPage
                pageNumber={5}
                title="Organ Simulator"
                description="Mathematical ODE simulation of within-host pathogen load across organ compartments."
                upstreamContract="Owned by teammate. Simulation outputs feed into Page 7 evaluation reports."
              />
            }
          />

          {/* Page 6: Conserved Vulnerability Advisor */}
          <Route
            path="/conserved-advisor"
            element={<ConservedVulnerabilityAdvisorPage />}
          />

          {/* Page 7: Evaluation & Reports (Phase 2 — built after Page 6) */}
          <Route
            path="/evaluation-reports"
            element={<EvaluationReportsPlaceholderPage />}
          />

          <Route path="*" element={<Navigate to="/conserved-advisor" replace />} />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  );
}
