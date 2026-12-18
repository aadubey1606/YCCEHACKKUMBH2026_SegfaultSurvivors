import React from 'react';
import { motion } from 'framer-motion';
import { Dna, Scan, Microscope, CheckCircle2 } from 'lucide-react';
import { ABOUT_HIGHLIGHTS } from '../../data/platformData';

const iconMap = {
  Dna,
  Scan,
  Microscope,
};

export function AboutSection() {
  return (
    <section id="about" className="section-pad" style={{ background: '#FFFFFF' }}>
      <div className="container">
        <div
          className="about-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 0.95fr) minmax(0, 1.05fr)',
            gap: '56px',
            alignItems: 'center',
          }}
        >
          {/* Left: Scientific Molecular Biology Visual */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            style={{
              position: 'relative',
              borderRadius: '28px',
              background: 'linear-gradient(145deg, #075B55 0%, #087F73 100%)',
              padding: '36px',
              color: '#FFFFFF',
              boxShadow: '0 24px 52px -16px rgba(7, 91, 85, 0.28)',
              overflow: 'hidden',
            }}
          >
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '-60px',
                right: '-60px',
                width: '220px',
                height: '220px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(189, 229, 220, 0.22) 0%, transparent 70%)',
              }}
            />

            {/* Crisp Molecular Laboratory SVG Illustration */}
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                borderRadius: '20px',
                border: '1px solid rgba(189, 229, 220, 0.24)',
                padding: '28px',
                display: 'grid',
                placeItems: 'center',
                marginBottom: '24px',
              }}
            >
              <svg
                viewBox="0 0 360 220"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: '100%', maxWidth: '340px', height: 'auto' }}
                aria-label="Molecular biology sequence and cellular receptor diagram"
              >
                {/* Background Grid */}
                <path d="M20 40H340M20 110H340M20 180H340" stroke="rgba(189,229,220,0.14)" strokeDasharray="4 4" />
                <path d="M80 20V200M180 20V200M280 20V200" stroke="rgba(189,229,220,0.14)" strokeDasharray="4 4" />

                {/* Double Helix Wave */}
                <path
                  d="M36 110C68 52 108 52 140 110C172 168 212 168 244 110C276 52 310 52 332 110"
                  stroke="#BDE5DC"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M36 110C68 168 108 168 140 110C172 52 212 52 244 110C276 168 310 168 332 110"
                  stroke="#5EEAD4"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Base Pair Rungs */}
                <line x1="68" y1="68" x2="68" y2="152" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
                <line x1="104" y1="68" x2="104" y2="152" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
                <line x1="176" y1="68" x2="176" y2="152" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
                <line x1="212" y1="68" x2="212" y2="152" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
                <line x1="280" y1="68" x2="280" y2="152" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />

                {/* Molecular Nodes */}
                <circle cx="86" cy="66" r="7" fill="#FFFFFF" />
                <circle cx="194" cy="154" r="7" fill="#BDE5DC" />
                <circle cx="294" cy="66" r="8" fill="#5EEAD4" />
                <circle cx="294" cy="66" r="14" stroke="#BDE5DC" strokeOpacity="0.45" strokeWidth="2" />
              </svg>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '14px',
                  padding: '14px 16px',
                  border: '1px solid rgba(189, 229, 220, 0.2)',
                }}
              >
                <div className="mono-tag" style={{ color: '#BDE5DC', marginBottom: '4px' }}>
                  INTEGRATED SUITE
                </div>
                <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>Sequence + 3D Biology</div>
              </div>
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '14px',
                  padding: '14px 16px',
                  border: '1px solid rgba(189, 229, 220, 0.2)',
                }}
              >
                <div className="mono-tag" style={{ color: '#BDE5DC', marginBottom: '4px' }}>
                  RESEARCH FOCUS
                </div>
                <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>Host-Organ Tropism</div>
              </div>
            </div>
          </motion.div>

          {/* Right: Description & 3 Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow">About PathoPredict</span>
            <h2 className="section-title">
              Integrated Computational Biology for Pathogen Research
            </h2>
            <p
              style={{
                fontSize: '1.06rem',
                color: 'rgba(23, 60, 58, 0.78)',
                lineHeight: 1.75,
                marginBottom: '30px',
              }}
            >
              PathoPredict is a computational research platform designed to explore pathogen
              mutations, host-organ interactions and infection progression. It brings biological
              sequence analysis and visual research tools together in one integrated environment.
            </p>

            <div style={{ display: 'grid', gap: '16px' }}>
              {ABOUT_HIGHLIGHTS.map((item) => {
                const Icon = iconMap[item.icon] || Dna;
                return (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '16px',
                      padding: '18px 20px',
                      borderRadius: '18px',
                      background: '#EAF5F1',
                      border: '1px solid rgba(8, 127, 115, 0.14)',
                    }}
                  >
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '12px',
                        background: '#FFFFFF',
                        color: '#087F73',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                        boxShadow: '0 6px 16px rgba(7, 91, 85, 0.08)',
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <div>
                      <div
                        className="font-display"
                        style={{
                          fontWeight: 700,
                          fontSize: '1.05rem',
                          color: '#173C3A',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                        }}
                      >
                        {item.title}
                        <CheckCircle2 size={16} color="#087F73" />
                      </div>
                      <p
                        style={{
                          fontSize: '0.92rem',
                          color: 'rgba(23, 60, 58, 0.72)',
                          marginTop: '4px',
                          lineHeight: 1.55,
                        }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
      `}</style>
    </section>
  );
}
