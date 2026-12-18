import {
  DEFAULT_DEMO_PROFILE_KEY,
  DEMO_PATHOGEN_PROFILES,
} from '../data/demoConservedData';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');
const FORCE_DEMO = String(import.meta.env.VITE_USE_DEMO_DATA || 'true').toLowerCase() === 'true';

/**
 * Fetches conserved region analysis from the backend pipeline if configured,
 * otherwise cleanly serves the explicitly labeled DEMO DATA fixture.
 *
 * Expected API endpoint (when integrated with teammates' backend):
 *   GET ${VITE_API_BASE_URL}/api/v1/conserved-regions?profileId=<id>
 */
export async function fetchConservedAnalysis(profileKey = DEFAULT_DEMO_PROFILE_KEY) {
  if (API_BASE_URL && !FORCE_DEMO) {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/v1/conserved-regions?profileId=${encodeURIComponent(profileKey)}`,
        {
          headers: { Accept: 'application/json' },
        }
      );
      if (!response.ok) {
        throw new Error(`API returned status ${response.status}`);
      }
      const payload = await response.json();
      return {
        ...payload,
        isDemoData: Boolean(payload.isDemoData),
        dataSourceLabel: payload.isDemoData ? 'DEMO DATA' : 'PIPELINE API',
      };
    } catch (error) {
      console.warn(
        '[conservationApi] Falling back to DEMO DATA because backend request failed:',
        error.message
      );
    }
  }

  const demoRecord =
    DEMO_PATHOGEN_PROFILES[profileKey] || DEMO_PATHOGEN_PROFILES[DEFAULT_DEMO_PROFILE_KEY];

  return structuredClone(demoRecord);
}

/**
 * Computes summary KPI metrics directly from the loaded dataset.
 */
export function computeSummaryMetrics(analysisData) {
  const regions = analysisData?.conservedRegions || [];
  const totalRegions = regions.length;

  const avgConservation =
    totalRegions > 0
      ? Number(
          (
            regions.reduce((sum, region) => sum + region.conservationPct, 0) / totalRegions
          ).toFixed(1)
        )
      : 0;

  const lowVariationRegions = regions.filter(
    (region) => region.observedVariationPct < 5.0
  ).length;

  const vulnerabilityCandidates = regions.filter(
    (region) => region.candidateStatus === 'Low-Escape Candidate'
  ).length;

  return {
    totalRegions,
    avgConservation,
    lowVariationRegions,
    vulnerabilityCandidates,
  };
}

/**
 * Returns the conservation tier classification with non-overlapping thresholds.
 */
export function getConservationTier(conservationPct) {
  if (conservationPct >= 90) {
    return {
      key: 'high',
      label: 'High (≥90%)',
      barColor: '#0F4C4C',
      cellBg: '#149E8E',
      badgeClass: 'bg-clinical-mint text-clinical-tealDark border border-clinical-mintStrong/60',
    };
  }
  if (conservationPct >= 70) {
    return {
      key: 'medium',
      label: 'Medium (70–89%)',
      barColor: '#7ED4C8',
      cellBg: '#7ED4C8',
      badgeClass: 'bg-emerald-50 text-clinical-tealMid border border-emerald-200',
    };
  }
  return {
    key: 'low',
    label: 'Low (<70%)',
    barColor: '#D96B52',
    cellBg: '#E59866',
    badgeClass: 'bg-orange-50 text-orange-800 border border-orange-200',
  };
}

/**
 * Exports filtered conserved regions as CSV or JSON for Page 7 or offline review.
 */
export function exportConservedReport({ analysisData, filteredRegions, format = 'json' }) {
  const timestamp = new Date().toISOString().slice(0, 10);
  const safeId = (analysisData?.analysisId || 'conserved').replace(/[^a-zA-Z0-9-_]/g, '');

  if (format === 'csv') {
    const headers = [
      'Region ID',
      'Domain',
      'Start Position (aa)',
      'End Position (aa)',
      'Length (aa)',
      'Conservation (%)',
      'Observed Variation (%)',
      'Evidence Level',
      'Research Candidate Status',
      'Data Provenance',
    ];
    const rows = filteredRegions.map((r) => [
      r.id,
      `"${r.domain}"`,
      r.startPos,
      r.endPos,
      r.length,
      r.conservationPct,
      r.observedVariationPct,
      `"${r.evidenceLevel}"`,
      `"${r.candidateStatus}"`,
      `"${analysisData?.dataSourceLabel || 'DEMO DATA'}"`,
    ]);

    const csvString = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
    triggerDownload(csvString, `MED02_${safeId}_conserved_regions_${timestamp}.csv`, 'text/csv');
    return;
  }

  const jsonPayload = {
    exportedAt: new Date().toISOString(),
    dataProvenance: analysisData?.dataSourceLabel || 'DEMO DATA',
    scientificDisclaimer:
      'Conserved regions represent exploratory computational research candidates, not clinically validated vaccine or drug recommendations.',
    analysisId: analysisData?.analysisId,
    pathogen: analysisData?.pathogen,
    regionCount: filteredRegions.length,
    regions: filteredRegions,
  };

  triggerDownload(
    JSON.stringify(jsonPayload, null, 2),
    `MED02_${safeId}_conserved_regions_${timestamp}.json`,
    'application/json'
  );
}

function triggerDownload(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
