/**
 * DEMO DATA fixtures for Page 6 — Conserved Vulnerability Advisor (MED-02).
 *
 * Scientific Notice:
 * - All metrics, alignments, and region records in this file are explicitly
 *   marked as DEMO DATA for standalone frontend development and demonstration.
 * - Conserved regions represent exploratory computational research candidates,
 *   NOT clinically validated vaccine or drug targets.
 * - In production, this module is bypassed whenever live analysis results
 *   are returned by `conservationApi.js` (via VITE_API_BASE_URL).
 */

export const DEMO_PATHOGEN_PROFILES = {
  'sars-cov-2-spike': {
    isDemoData: true,
    dataSourceLabel: 'DEMO DATA',
    analysisId: 'ANL-2026-048',
    status: 'Standalone Demo Mode',
    lastAnalyzedAt: '2026-12-18T11:30:00Z',
    pathogen: {
      name: 'SARS-CoV-2 Spike Glycoprotein',
      strain: 'Reference Wuhan-Hu-1 (UniProt P0DTC2)',
      sequenceLength: 1273,
      referenceSequenceCount: 1240,
      alignmentMethod: 'MAFFT MSA + Shannon Entropy Sliding Window (DEMO)',
    },
    structuralData: {
      available: true,
      source: 'RCSB PDB',
      pdbId: '6VXX',
      chain: 'A',
      resolution: '2.80 Å (Cryo-EM)',
      note: 'Verified trimeric Spike ectodomain reference structure (residues 27–1147).',
    },
    domains: [
      { id: 'NTD', name: 'N-Terminal Domain', start: 14, end: 305 },
      { id: 'RBD', name: 'Receptor-Binding Domain', start: 319, end: 541 },
      { id: 'SD', name: 'Subdomains 1 & 2', start: 542, end: 685 },
      { id: 'FP', name: 'Fusion Peptide', start: 788, end: 806 },
      { id: 'HR1', name: 'Heptad Repeat 1', start: 912, end: 984 },
      { id: 'HR2', name: 'Heptad Repeat 2', start: 1163, end: 1213 },
    ],
    // Upstream mutations simulated from Page 3 for overlap inspection
    upstreamMutations: [
      { position: 69, label: 'H69del', escapeRisk: 'Moderate' },
      { position: 417, label: 'K417N', escapeRisk: 'High' },
      { position: 452, label: 'L452R', escapeRisk: 'High' },
      { position: 484, label: 'E484K', escapeRisk: 'High' },
      { position: 501, label: 'N501Y', escapeRisk: 'High' },
      { position: 614, label: 'D614G', escapeRisk: 'Moderate' },
      { position: 681, label: 'P681R', escapeRisk: 'Moderate' },
    ],
    // 64 binned windows across 1–1273 aa (~20 aa per bin) for the full-protein heatmap
    conservationProfile: [
      { binIndex: 0, start: 1, end: 20, conservation: 84.2, variation: 15.8, regionId: null },
      { binIndex: 1, start: 21, end: 40, conservation: 86.5, variation: 13.5, regionId: null },
      { binIndex: 2, start: 41, end: 60, conservation: 79.4, variation: 20.6, regionId: null },
      { binIndex: 3, start: 61, end: 80, conservation: 62.1, variation: 37.9, regionId: null },
      { binIndex: 4, start: 81, end: 100, conservation: 74.8, variation: 25.2, regionId: null },
      { binIndex: 5, start: 101, end: 120, conservation: 82.0, variation: 18.0, regionId: null },
      { binIndex: 6, start: 121, end: 140, conservation: 71.5, variation: 28.5, regionId: null },
      { binIndex: 7, start: 141, end: 160, conservation: 58.3, variation: 41.7, regionId: null },
      { binIndex: 8, start: 161, end: 180, conservation: 77.9, variation: 22.1, regionId: null },
      { binIndex: 9, start: 181, end: 200, conservation: 83.4, variation: 16.6, regionId: null },
      { binIndex: 10, start: 201, end: 220, conservation: 80.1, variation: 19.9, regionId: null },
      { binIndex: 11, start: 221, end: 240, conservation: 87.2, variation: 12.8, regionId: null },
      { binIndex: 12, start: 241, end: 260, conservation: 76.4, variation: 23.6, regionId: null },
      { binIndex: 13, start: 261, end: 280, conservation: 94.1, variation: 5.9, regionId: 'CR-01' },
      { binIndex: 14, start: 281, end: 300, conservation: 96.3, variation: 3.7, regionId: 'CR-01' },
      { binIndex: 15, start: 301, end: 320, conservation: 93.8, variation: 6.2, regionId: 'CR-01' },
      { binIndex: 16, start: 321, end: 340, conservation: 89.2, variation: 10.8, regionId: null },
      { binIndex: 17, start: 341, end: 360, conservation: 85.0, variation: 15.0, regionId: null },
      { binIndex: 18, start: 361, end: 380, conservation: 91.4, variation: 8.6, regionId: null },
      { binIndex: 19, start: 381, end: 400, conservation: 95.1, variation: 4.9, regionId: 'CR-02' },
      { binIndex: 20, start: 401, end: 420, conservation: 68.7, variation: 31.3, regionId: null },
      { binIndex: 21, start: 421, end: 440, conservation: 72.3, variation: 27.7, regionId: null },
      { binIndex: 22, start: 441, end: 460, conservation: 54.6, variation: 45.4, regionId: null },
      { binIndex: 23, start: 461, end: 480, conservation: 61.9, variation: 38.1, regionId: null },
      { binIndex: 24, start: 481, end: 500, conservation: 49.2, variation: 50.8, regionId: null },
      { binIndex: 25, start: 501, end: 520, conservation: 63.8, variation: 36.2, regionId: null },
      { binIndex: 26, start: 521, end: 540, conservation: 88.9, variation: 11.1, regionId: null },
      { binIndex: 27, start: 541, end: 560, conservation: 92.6, variation: 7.4, regionId: 'CR-03' },
      { binIndex: 28, start: 561, end: 580, conservation: 93.1, variation: 6.9, regionId: 'CR-03' },
      { binIndex: 29, start: 581, end: 600, conservation: 90.8, variation: 9.2, regionId: null },
      { binIndex: 30, start: 601, end: 620, conservation: 66.4, variation: 33.6, regionId: null },
      { binIndex: 31, start: 621, end: 640, conservation: 84.5, variation: 15.5, regionId: null },
      { binIndex: 32, start: 641, end: 660, conservation: 86.7, variation: 13.3, regionId: null },
      { binIndex: 33, start: 661, end: 680, conservation: 74.0, variation: 26.0, regionId: null },
      { binIndex: 34, start: 681, end: 700, conservation: 59.5, variation: 40.5, regionId: null },
      { binIndex: 35, start: 701, end: 720, conservation: 88.1, variation: 11.9, regionId: null },
      { binIndex: 36, start: 721, end: 740, conservation: 91.6, variation: 8.4, regionId: null },
      { binIndex: 37, start: 741, end: 760, conservation: 92.9, variation: 7.1, regionId: null },
      { binIndex: 38, start: 761, end: 780, conservation: 96.4, variation: 3.6, regionId: 'CR-04' },
      { binIndex: 39, start: 781, end: 800, conservation: 98.7, variation: 1.3, regionId: 'CR-04' },
      { binIndex: 40, start: 801, end: 820, conservation: 98.2, variation: 1.8, regionId: 'CR-04' },
      { binIndex: 41, start: 821, end: 840, conservation: 97.6, variation: 2.4, regionId: 'CR-04' },
      { binIndex: 42, start: 841, end: 860, conservation: 89.4, variation: 10.6, regionId: null },
      { binIndex: 43, start: 861, end: 880, conservation: 87.2, variation: 12.8, regionId: null },
      { binIndex: 44, start: 881, end: 900, conservation: 91.0, variation: 9.0, regionId: null },
      { binIndex: 45, start: 901, end: 920, conservation: 95.8, variation: 4.2, regionId: 'CR-05' },
      { binIndex: 46, start: 921, end: 940, conservation: 96.5, variation: 3.5, regionId: 'CR-05' },
      { binIndex: 47, start: 941, end: 960, conservation: 95.2, variation: 4.8, regionId: 'CR-05' },
      { binIndex: 48, start: 961, end: 980, conservation: 86.3, variation: 13.7, regionId: null },
      { binIndex: 49, start: 981, end: 1000, conservation: 93.4, variation: 6.6, regionId: null },
      { binIndex: 50, start: 1001, end: 1020, conservation: 94.7, variation: 5.3, regionId: null },
      { binIndex: 51, start: 1021, end: 1040, conservation: 91.9, variation: 8.1, regionId: null },
      { binIndex: 52, start: 1041, end: 1060, conservation: 90.2, variation: 9.8, regionId: null },
      { binIndex: 53, start: 1061, end: 1080, conservation: 88.6, variation: 11.4, regionId: null },
      { binIndex: 54, start: 1081, end: 1100, conservation: 92.4, variation: 7.6, regionId: 'CR-06' },
      { binIndex: 55, start: 1101, end: 1120, conservation: 91.5, variation: 8.5, regionId: 'CR-06' },
      { binIndex: 56, start: 1121, end: 1140, conservation: 85.8, variation: 14.2, regionId: null },
      { binIndex: 57, start: 1141, end: 1160, conservation: 89.1, variation: 10.9, regionId: null },
      { binIndex: 58, start: 1161, end: 1180, conservation: 94.8, variation: 5.2, regionId: 'CR-07' },
      { binIndex: 59, start: 1181, end: 1200, conservation: 95.3, variation: 4.7, regionId: 'CR-07' },
      { binIndex: 60, start: 1201, end: 1220, conservation: 92.0, variation: 8.0, regionId: 'CR-07' },
      { binIndex: 61, start: 1221, end: 1240, conservation: 81.2, variation: 18.8, regionId: null },
      { binIndex: 62, start: 1241, end: 1260, conservation: 78.5, variation: 21.5, regionId: null },
      { binIndex: 63, start: 1261, end: 1273, conservation: 83.0, variation: 17.0, regionId: null },
    ],
    conservedRegions: [
      {
        id: 'CR-04',
        domain: 'Fusion Peptide & S2 Core',
        startPos: 780,
        endPos: 825,
        length: 46,
        conservationPct: 98.4,
        observedVariationPct: 1.6,
        rareSubstitutions: 2,
        meanEntropy: 0.09,
        evidenceLevel: 'Very High',
        evidenceBasis: '1,240 aligned sequences · 99.8% coverage (DEMO)',
        candidateStatus: 'Low-Escape Candidate',
        whyConserved:
          'Spans the fusion-peptide-proximal core required for membrane fusion conformational mechanics; substitutions here typically impose severe fitness penalties.',
        supportingEvidence:
          'Maintains 98.4% residue identity across the simulated reference panel with zero overlap against high-risk antibody escape mutations flagged in Page 3.',
        durableEpitopeRelevance:
          'High sequence stability makes this span a priority candidate for computational broad-spectrum epitope accessibility screening.',
        drugCombinationRelevance:
          'Candidate secondary anchor site for fusion-inhibitor combination hypotheses paired with RBD-targeted agents to evaluate resistance barriers.',
        sequenceSnippet: 'KQIYKTPPIKDFGGFNFSQILPDPSKPSKRSFIEDLLFNKVTLAD',
      },
      {
        id: 'CR-05',
        domain: 'HR1 Coiled-Coil Core',
        startPos: 905,
        endPos: 960,
        length: 56,
        conservationPct: 96.1,
        observedVariationPct: 3.9,
        rareSubstitutions: 4,
        meanEntropy: 0.14,
        evidenceLevel: 'High',
        evidenceBasis: '1,240 aligned sequences · 99.4% coverage (DEMO)',
        candidateStatus: 'Low-Escape Candidate',
        whyConserved:
          'Forms the central trimeric heptad-repeat coiled-coil bundle essential for post-fusion six-helix bundle assembly.',
        supportingEvidence:
          '96.1% mean conservation with low Shannon entropy (0.14 bits) and minimal steric tolerance for bulky residue substitutions.',
        durableEpitopeRelevance:
          'Transiently exposed during pre-hairpin intermediate states; suitable for exploratory cryptic-epitope modeling.',
        drugCombinationRelevance:
          'Frequently studied in peptide-mimetic and small-molecule fusion blockade combination research.',
        sequenceSnippet: 'QMAYRFNGIGVTQNVLYENQKLIANQFNSAIGKIQDSLSSTASALGKLQDVVNQNA',
      },
      {
        id: 'CR-01',
        domain: 'NTD–RBD Linker Core',
        startPos: 265,
        endPos: 318,
        length: 54,
        conservationPct: 94.9,
        observedVariationPct: 5.1,
        rareSubstitutions: 5,
        meanEntropy: 0.19,
        evidenceLevel: 'High',
        evidenceBasis: '1,218 aligned sequences · 98.2% coverage (DEMO)',
        candidateStatus: 'Structural Constraint',
        whyConserved:
          'Stabilizes the hinge interface bridging the N-terminal domain and receptor-binding domain.',
        supportingEvidence:
          'Shows 94.9% conservation across simulated clades despite heavy variation immediately upstream in NTD loops.',
        durableEpitopeRelevance:
          'Partially buried interface; lower surface exposure may limit direct neutralizing antibody accessibility without conformational opening.',
        drugCombinationRelevance:
          'Potential allosteric hinge-stabilization research region to lock RBD down-state transitions.',
        sequenceSnippet: 'PRTFLLKYNENGTITDAVDCALDPLSETKCTLKSFTVEKGIYQTSNFRVQPTES',
      },
      {
        id: 'CR-02',
        domain: 'RBD Conserved Core',
        startPos: 380,
        endPos: 405,
        length: 26,
        conservationPct: 95.1,
        observedVariationPct: 4.9,
        rareSubstitutions: 3,
        meanEntropy: 0.16,
        evidenceLevel: 'High',
        evidenceBasis: '1,240 aligned sequences · 100% coverage (DEMO)',
        candidateStatus: 'Low-Escape Candidate',
        whyConserved:
          'Buried beta-sheet scaffold supporting the receptor-binding domain fold and disulfide-stabilized core.',
        supportingEvidence:
          '95.1% conservation standing in sharp contrast to neighboring RBM escape hotspots (positions 417–501).',
        durableEpitopeRelevance:
          'Known cryptic RBD class IV-like conservation zone; relevant for cross-sarbecovirus breadth research.',
        drugCombinationRelevance:
          'May complement variable RBM binders in dual-epitope cocktail hypotheses to suppress single-point escape.',
        sequenceSnippet: 'YGVSPTKLNDLCFTNVYADSFVIRGD',
      },
      {
        id: 'CR-07',
        domain: 'HR2 Stem Helix',
        startPos: 1160,
        endPos: 1215,
        length: 56,
        conservationPct: 94.0,
        observedVariationPct: 6.0,
        rareSubstitutions: 6,
        meanEntropy: 0.21,
        evidenceLevel: 'High',
        evidenceBasis: '1,195 aligned sequences · 96.4% coverage (DEMO)',
        candidateStatus: 'Low-Escape Candidate',
        whyConserved:
          'Stem helix and HR2 amphipathic segment required for membrane-proximal refolding.',
        supportingEvidence:
          'Maintains 94.0% conservation with conserved hydrophobic heptad periodicity.',
        durableEpitopeRelevance:
          'Well-characterized candidate locus for stem-helix broad-neutralization research.',
        drugCombinationRelevance:
          'Target region for HR1/HR2 competitive peptide combination experiments.',
        sequenceSnippet: 'SPDVDLGDISGINASVVNIQKEIDRLNEVAKNLNESLIDLQELGKYEQYIKWPWYI',
      },
      {
        id: 'CR-03',
        domain: 'Subdomain 1 (SD1)',
        startPos: 542,
        endPos: 582,
        length: 41,
        conservationPct: 92.8,
        observedVariationPct: 7.2,
        rareSubstitutions: 7,
        meanEntropy: 0.24,
        evidenceLevel: 'Moderate',
        evidenceBasis: '1,240 aligned sequences · 99.1% coverage (DEMO)',
        candidateStatus: 'Monitor Only',
        whyConserved:
          'Acts as a relay lever transmitting RBD up/down conformational signals toward the S2 cleavage machinery.',
        supportingEvidence:
          '92.8% conservation with occasional lineage-specific compensatory substitutions near position 570.',
        durableEpitopeRelevance:
          'Emerging research interest as a relay-locking site, though moderate variation requires ongoing surveillance.',
        drugCombinationRelevance:
          'Insufficient standalone conservation threshold for primary combination prioritization; monitor in new variants.',
        sequenceSnippet: 'NFNGLTGTGVLTESNKKFLPFQQFGRDIADTTDAVRDPQTL',
      },
      {
        id: 'CR-06',
        domain: 'S2 Connector Domain',
        startPos: 1080,
        endPos: 1122,
        length: 43,
        conservationPct: 91.9,
        observedVariationPct: 8.1,
        rareSubstitutions: 8,
        meanEntropy: 0.27,
        evidenceLevel: 'Moderate',
        evidenceBasis: '1,210 aligned sequences · 97.6% coverage (DEMO)',
        candidateStatus: 'Monitor Only',
        whyConserved:
          'Structural beta-sandwich connector stabilizing the S2 trimer base.',
        supportingEvidence:
          '91.9% identity across reference alignments with moderate surface loop drift.',
        durableEpitopeRelevance:
          'Glycan shielding limits antibody engagement in this region; primarily of structural reference interest.',
        drugCombinationRelevance:
          'Low priority for small-molecule combination screening due to shallow surface pockets.',
        sequenceSnippet: 'AICHDGKAHFPREGVFVSNGTHWFVTQRNFYEPQIITTDNTFV',
      },
    ],
  },

  'mpox-f13l-fallback': {
    isDemoData: true,
    dataSourceLabel: 'DEMO DATA',
    analysisId: 'ANL-2026-051',
    status: 'Standalone Demo Mode (1D Fallback)',
    lastAnalyzedAt: '2026-12-18T11:45:00Z',
    pathogen: {
      name: 'Orthopoxvirus Envelope Phospholipase F13L',
      strain: 'MPXV Clade IIb Reference (DEMO)',
      sequenceLength: 372,
      referenceSequenceCount: 410,
      alignmentMethod: 'ClustalO MSA + Residue Conservation Index (DEMO)',
    },
    structuralData: {
      available: false,
      source: null,
      pdbId: null,
      chain: null,
      resolution: null,
      note: 'No verified experimental PDB/AlphaFold coordinate record attached for this query — displaying verified 1D sequence-region architecture.',
    },
    domains: [
      { id: 'N-TERM', name: 'N-Terminal Lipidation Motif', start: 1, end: 60 },
      { id: 'HKD-1', name: 'Catalytic HKD Motif I', start: 130, end: 185 },
      { id: 'HKD-2', name: 'Catalytic HKD Motif II', start: 295, end: 350 },
    ],
    upstreamMutations: [
      { position: 267, label: 'I267L', escapeRisk: 'Moderate' },
      { position: 290, label: 'A290V', escapeRisk: 'High' },
    ],
    conservationProfile: Array.from({ length: 37 }, (_, i) => {
      const start = i * 10 + 1;
      const end = Math.min(372, (i + 1) * 10);
      const isCR1 = start >= 131 && end <= 180;
      const isCR2 = start >= 301 && end <= 350;
      const isVar = start >= 251 && end <= 295;
      const conservation = isCR1 ? 97.6 : isCR2 ? 96.4 : isVar ? 66.2 : 84.5 + ((i * 3) % 7);
      return {
        binIndex: i,
        start,
        end,
        conservation: Number(conservation.toFixed(1)),
        variation: Number((100 - conservation).toFixed(1)),
        regionId: isCR1 ? 'MPX-CR1' : isCR2 ? 'MPX-CR2' : null,
      };
    }),
    conservedRegions: [
      {
        id: 'MPX-CR1',
        domain: 'Catalytic HKD Motif I',
        startPos: 130,
        endPos: 182,
        length: 53,
        conservationPct: 97.6,
        observedVariationPct: 2.4,
        rareSubstitutions: 2,
        meanEntropy: 0.11,
        evidenceLevel: 'Very High',
        evidenceBasis: '410 aligned orthopoxvirus genomes (DEMO)',
        candidateStatus: 'Low-Escape Candidate',
        whyConserved:
          'Contains the invariant HxKxxxxD phospholipase active-site triad required for viral wrapping.',
        supportingEvidence:
          '97.6% residue conservation across 410 reference sequences with zero overlap against known tecovirimat resistance mutations.',
        durableEpitopeRelevance:
          'Intracellular/envelope-associated catalytic pocket; primarily relevant to small-molecule pocket conservation research.',
        drugCombinationRelevance:
          'Candidate complementary pocket region for combination antiviral evaluation alongside resistance-prone sites (aa 267–290).',
        sequenceSnippet: 'VLIHGTKGCDHGSKTFDQLQRLVGKDSIVLLNVDSKTSY',
      },
      {
        id: 'MPX-CR2',
        domain: 'Catalytic HKD Motif II',
        startPos: 300,
        endPos: 348,
        length: 49,
        conservationPct: 96.4,
        observedVariationPct: 3.6,
        rareSubstitutions: 3,
        meanEntropy: 0.15,
        evidenceLevel: 'High',
        evidenceBasis: '410 aligned orthopoxvirus genomes (DEMO)',
        candidateStatus: 'Low-Escape Candidate',
        whyConserved:
          'Second essential HKD motif completing the dimeric catalytic active center.',
        supportingEvidence:
          '96.4% mean sequence identity; high evolutionary constraint against catalytic-site disruption.',
        durableEpitopeRelevance:
          'Secondary structural conservation reference; limited external antibody accessibility.',
        drugCombinationRelevance:
          'Supports dual-motif pharmacophore modeling in drug-combination research.',
        sequenceSnippet: 'YVGHTKLDATIVLDNLAAKIKKFGVNVKFLVSYD',
      },
    ],
  },
};

export const DEFAULT_DEMO_PROFILE_KEY = 'sars-cov-2-spike';
