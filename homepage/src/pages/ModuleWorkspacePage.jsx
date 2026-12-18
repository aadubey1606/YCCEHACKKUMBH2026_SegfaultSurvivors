import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Play, Info, CheckCircle2, Dna, Scan, Activity, Box, ShieldCheck } from 'lucide-react';
import { PLATFORM_MODULES, SCIENTIFIC_ORGANS } from '../data/platformData';
import { Canvas3DWrapper } from '../components/three/Canvas3DWrapper';
import { ProteinStructureScene } from '../components/three/ProteinStructureScene';
import { AnatomicalOrganScene } from '../components/three/AnatomicalOrganScene';
import { HeroFallbackSVG } from '../components/three/HeroFallbackSVG';

const DEFAULT_FASTA =
  '>Pathogen_Sample_RBD_Reference\nNITNLCPFGEVFNATRFASVYAWNRKRISNCVADYSVLYNSASFSTFKCYGVSPTKLNDLCFTNVYADSFVIRGDEVRQIAPGQTGKIADYNYKLPDDFTGCVIAWNSNNLDSKVGGNYNYLYRLFRKSNLKPFERDISTEIYQAGSTPCNGVEGFNCYFPLQSYGFQPTNGVGYQPYRVVVLSFELLHAPATVCGPKKSTNLVKNKCVNF';

const moduleIcons = {
  Dna,
  Scan,
  Activity,
  Box,
  ShieldCheck,
};

export function ModuleWorkspacePage() {
  const { moduleId } = useParams();
  const activeModule =
    PLATFORM_MODULES.find((m) => m.slug === moduleId) || PLATFORM_MODULES[0];

  const [sequence, setSequence] = useState(DEFAULT_FASTA);
  const [selectedOrganIdx, setSelectedOrganIdx] = useState(0);
  const [analyzed, setAnalyzed] = useState(false);

  // Illustrative kinetic simulation parameters for Infection Spread Simulation
  const [replicationRate, setReplicationRate] = useState(1.4);
  const [clearanceRate, setClearanceRate] = useState(0.75);

  const residueSummary = useMemo(() => {
    const clean = sequence
      .split('\n')
      .filter((line) => !line.startsWith('>'))
      .join('')
      .replace(/[^A-Za-z]/g, '')
      .toUpperCase();
    const header =
      sequence.split('\n').find((line) => line.startsWith('>'))?.slice(1) ||
      'Unlabeled Sequence';
    return {
      header,
      length: clean.length,
      cysteineCount: (clean.match(/C/g) || []).length,
      aromaticCount: (clean.match(/[FYW]/g) || []).length,
      chargedCount: (clean.match(/[DEKRH]/g) || []).length,
    };
  }, [sequence]);

  const kineticPoints = useMemo(() => {
    const points = [];
    let load = 12;
    for (let day = 0; day <= 14; day++) {
      const x = 30 + (day / 14) * 340;
      const y = 160 - Math.min(130, Math.max(8, load * 1.15));
      points.push(`${x},${y.toFixed(1)}`);
      const growth = load * (replicationRate - clearanceRate) * 0.35;
      load = Math.max(4, Math.min(110, load + growth - day * 1.4));
    }
    return points.join(' ');
  }, [replicationRate, clearanceRate]);

  const activeOrgan = SCIENTIFIC_ORGANS[selectedOrganIdx];
  const ActiveIcon = moduleIcons[activeModule.icon] || Dna;

  return (
    <main
      style={{
        minHeight: 'calc(100vh - 74px)',
        background: 'linear-gradient(180deg, #075B55 0%, #087F73 250px, #EAF5F1 250px, #EAF5F1 100%)',
        padding: '36px 0 84px',
      }}
    >
      <div className="container">
        <div style={{ marginBottom: '22px' }}>
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: '#BDE5DC',
              fontSize: '0.92rem',
              fontWeight: 500,
            }}
          >
            <ArrowLeft size={16} />
            Back to Homepage
          </Link>
        </div>

        {/* Workspace Header */}
        <div
          className="glass-dark"
          style={{
            borderRadius: '24px',
            padding: '28px 32px',
            color: '#FFFFFF',
            marginBottom: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '20px',
          }}
        >
          <div style={{ maxWidth: '720px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <ActiveIcon size={18} color="#BDE5DC" />
              <span className="mono-tag" style={{ color: '#BDE5DC', fontWeight: 600 }}>
                {activeModule.tag}
              </span>
            </div>
            <h1 className="font-display" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.3rem)', fontWeight: 700 }}>
              {activeModule.title}
            </h1>
            <p style={{ color: 'rgba(234, 245, 241, 0.86)', marginTop: '8px', fontSize: '0.98rem', lineHeight: 1.6 }}>
              {activeModule.description}
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 16px',
              borderRadius: '14px',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(189, 229, 220, 0.25)',
              fontSize: '0.84rem',
              color: '#EAF5F1',
            }}
          >
            <Info size={16} color="#BDE5DC" />
            <span>Illustrative Computational Model</span>
          </div>
        </div>

        {/* Module Switcher Tabs */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            marginBottom: '28px',
          }}
        >
          {PLATFORM_MODULES.map((mod) => {
            const isCurrent = mod.slug === activeModule.slug;
            return (
              <Link
                key={mod.slug}
                to={`/modules/${mod.slug}`}
                style={{
                  padding: '10px 18px',
                  borderRadius: '999px',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  background: isCurrent ? '#075B55' : '#FFFFFF',
                  color: isCurrent ? '#FFFFFF' : '#173C3A',
                  border: isCurrent
                    ? '1px solid #075B55'
                    : '1px solid rgba(8, 127, 115, 0.2)',
                  boxShadow: isCurrent ? '0 8px 20px rgba(7, 91, 85, 0.22)' : 'none',
                  transition: 'all 0.2s ease',
                }}
              >
                {mod.title}
              </Link>
            );
          })}
        </div>

        {/* Main Workspace Grid */}
        <div
          className="workspace-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.15fr)',
            gap: '24px',
            alignItems: 'start',
          }}
        >
          {/* Left Panel: Sequence Input & Module Controls */}
          <div className="card-elevated" style={{ padding: '28px', background: '#FFFFFF' }}>
            <h2 className="font-display" style={{ fontSize: '1.22rem', color: '#173C3A', marginBottom: '8px' }}>
              Sequence &amp; Parameter Input
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'rgba(23, 60, 58, 0.7)', marginBottom: '16px' }}>
              Paste a FASTA amino-acid sequence or use the reference template to inspect residue
              composition and module outputs.
            </p>

            <label
              htmlFor="fasta-input"
              className="mono-tag"
              style={{ display: 'block', color: '#087F73', fontWeight: 600, marginBottom: '6px' }}
            >
              FASTA SEQUENCE
            </label>
            <textarea
              id="fasta-input"
              rows={6}
              value={sequence}
              onChange={(e) => {
                setSequence(e.target.value);
                setAnalyzed(false);
              }}
              className="input-field"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.82rem',
                lineHeight: 1.55,
                resize: 'vertical',
                marginBottom: '16px',
              }}
            />

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '22px' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setAnalyzed(true)}
              >
                <Play size={16} />
                Run Computational Parse
              </button>
              <button
                type="button"
                className="btn btn-outline-dark"
                onClick={() => {
                  setSequence(DEFAULT_FASTA);
                  setAnalyzed(true);
                }}
              >
                Reset Reference
              </button>
            </div>

            {/* Residue Summary */}
            <div
              style={{
                background: '#EAF5F1',
                borderRadius: '16px',
                padding: '18px',
                border: '1px solid rgba(8, 127, 115, 0.16)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span className="font-display" style={{ fontWeight: 700, color: '#173C3A', fontSize: '0.98rem' }}>
                  Sequence Metrics
                </span>
                {analyzed && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#087F73', fontSize: '0.82rem', fontWeight: 600 }}>
                    <CheckCircle2 size={15} />
                    Parsed
                  </span>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', fontSize: '0.86rem' }}>
                <div style={{ background: '#FFFFFF', padding: '10px 12px', borderRadius: '10px' }}>
                  <div style={{ color: 'rgba(23, 60, 58, 0.65)', fontSize: '0.78rem' }}>Sequence Length</div>
                  <div className="font-display" style={{ fontWeight: 700, color: '#075B55', fontSize: '1.08rem' }}>
                    {residueSummary.length} aa
                  </div>
                </div>
                <div style={{ background: '#FFFFFF', padding: '10px 12px', borderRadius: '10px' }}>
                  <div style={{ color: 'rgba(23, 60, 58, 0.65)', fontSize: '0.78rem' }}>Cysteine Bridges (C)</div>
                  <div className="font-display" style={{ fontWeight: 700, color: '#075B55', fontSize: '1.08rem' }}>
                    {residueSummary.cysteineCount}
                  </div>
                </div>
                <div style={{ background: '#FFFFFF', padding: '10px 12px', borderRadius: '10px' }}>
                  <div style={{ color: 'rgba(23, 60, 58, 0.65)', fontSize: '0.78rem' }}>Aromatic (F, Y, W)</div>
                  <div className="font-display" style={{ fontWeight: 700, color: '#075B55', fontSize: '1.08rem' }}>
                    {residueSummary.aromaticCount}
                  </div>
                </div>
                <div style={{ background: '#FFFFFF', padding: '10px 12px', borderRadius: '10px' }}>
                  <div style={{ color: 'rgba(23, 60, 58, 0.65)', fontSize: '0.78rem' }}>Charged Residues</div>
                  <div className="font-display" style={{ fontWeight: 700, color: '#075B55', fontSize: '1.08rem' }}>
                    {residueSummary.chargedCount}
                  </div>
                </div>
              </div>
            </div>

            {/* Module-Specific Capabilities List */}
            <div style={{ marginTop: '22px' }}>
              <div className="font-display" style={{ fontWeight: 700, color: '#173C3A', fontSize: '0.96rem', marginBottom: '10px' }}>
                Module Capabilities
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '8px' }}>
                {activeModule.capabilities.map((cap) => (
                  <li
                    key={cap}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '0.88rem',
                      color: 'rgba(23, 60, 58, 0.78)',
                    }}
                  >
                    <CheckCircle2 size={15} color="#087F73" />
                    {cap}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Panel: Interactive Visualisation */}
          <div className="card-elevated" style={{ padding: '28px', background: '#FFFFFF' }}>
            {activeModule.slug === 'organ-tropism-mapping' ? (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                  <div>
                    <h2 className="font-display" style={{ fontSize: '1.22rem', color: '#173C3A' }}>
                      3D Organ Tropism Explorer
                    </h2>
                    <p style={{ fontSize: '0.88rem', color: 'rgba(23, 60, 58, 0.7)' }}>
                      Select an anatomical system to inspect receptor context.
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
                  {SCIENTIFIC_ORGANS.map((organ, idx) => (
                    <button
                      key={organ.id}
                      type="button"
                      onClick={() => setSelectedOrganIdx(idx)}
                      style={{
                        padding: '7px 14px',
                        borderRadius: '999px',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        border: '1px solid rgba(8, 127, 115, 0.24)',
                        background: selectedOrganIdx === idx ? '#087F73' : '#EAF5F1',
                        color: selectedOrganIdx === idx ? '#FFFFFF' : '#173C3A',
                      }}
                    >
                      {organ.name}
                    </button>
                  ))}
                </div>

                <div
                  style={{
                    height: '360px',
                    borderRadius: '20px',
                    background: 'radial-gradient(circle at 50% 45%, #087F73 0%, #075B55 100%)',
                    overflow: 'hidden',
                    marginBottom: '16px',
                  }}
                >
                  <Canvas3DWrapper camera={{ position: [0, 0.2, 4.2], fov: 42 }} fallback={<HeroFallbackSVG />}>
                    <AnatomicalOrganScene selectedOrgan={activeOrgan} />
                  </Canvas3DWrapper>
                </div>

                <div style={{ background: '#EAF5F1', padding: '16px', borderRadius: '14px' }}>
                  <div className="mono-tag" style={{ color: '#087F73', fontWeight: 600 }}>
                    {activeOrgan.receptor} · {activeOrgan.mutationFocus}
                  </div>
                  <p style={{ fontSize: '0.9rem', color: '#173C3A', marginTop: '6px' }}>
                    {activeOrgan.summary}
                  </p>
                </div>
              </>
            ) : activeModule.slug === 'infection-spread-simulation' ? (
              <>
                <h2 className="font-display" style={{ fontSize: '1.22rem', color: '#173C3A', marginBottom: '6px' }}>
                  Compartmental Kinetic Simulation (Illustrative)
                </h2>
                <p style={{ fontSize: '0.88rem', color: 'rgba(23, 60, 58, 0.7)', marginBottom: '18px' }}>
                  Adjust hypothetical replication and host clearance parameters to observe relative
                  trajectory shape over a 14-day window.
                </p>

                <div
                  style={{
                    background: '#075B55',
                    borderRadius: '20px',
                    padding: '22px',
                    marginBottom: '18px',
                  }}
                >
                  <svg viewBox="0 0 400 185" style={{ width: '100%', height: 'auto' }}>
                    <line x1="30" y1="20" x2="30" y2="160" stroke="rgba(189,229,220,0.35)" strokeWidth="1.5" />
                    <line x1="30" y1="160" x2="375" y2="160" stroke="rgba(189,229,220,0.35)" strokeWidth="1.5" />
                    <polyline
                      fill="none"
                      stroke="#BDE5DC"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={kineticPoints}
                    />
                    <text x="32" y="175" fill="#BDE5DC" fontSize="10">Day 0</text>
                    <text x="342" y="175" fill="#BDE5DC" fontSize="10">Day 14</text>
                  </svg>
                </div>

                <div style={{ display: 'grid', gap: '14px' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 600, color: '#173C3A', marginBottom: '4px' }}>
                      <span>Relative Replication Factor</span>
                      <span>{replicationRate.toFixed(2)}</span>
                    </div>
                    <input
                      type="range"
                      min="0.8"
                      max="2.2"
                      step="0.05"
                      value={replicationRate}
                      onChange={(e) => setReplicationRate(parseFloat(e.target.value))}
                      style={{ width: '100%', accentColor: '#087F73' }}
                    />
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 600, color: '#173C3A', marginBottom: '4px' }}>
                      <span>Immune Clearance Factor</span>
                      <span>{clearanceRate.toFixed(2)}</span>
                    </div>
                    <input
                      type="range"
                      min="0.4"
                      max="1.6"
                      step="0.05"
                      value={clearanceRate}
                      onChange={(e) => setClearanceRate(parseFloat(e.target.value))}
                      style={{ width: '100%', accentColor: '#087F73' }}
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                <h2 className="font-display" style={{ fontSize: '1.22rem', color: '#173C3A', marginBottom: '6px' }}>
                  3D Protein Structure &amp; Domain Viewport
                </h2>
                <p style={{ fontSize: '0.88rem', color: 'rgba(23, 60, 58, 0.7)', marginBottom: '16px' }}>
                  Drag to rotate the 3D glycoprotein fold and inspect highlighted receptor-binding
                  and conserved domain regions.
                </p>
                <div
                  style={{
                    height: '400px',
                    borderRadius: '20px',
                    background: 'radial-gradient(circle at 50% 45%, #087F73 0%, #075B55 100%)',
                    overflow: 'hidden',
                  }}
                >
                  <Canvas3DWrapper camera={{ position: [0, 0.2, 4.4], fov: 42 }} fallback={<HeroFallbackSVG />}>
                    <ProteinStructureScene />
                  </Canvas3DWrapper>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .workspace-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </main>
  );
}
