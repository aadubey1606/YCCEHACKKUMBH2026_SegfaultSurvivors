import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Sparkles } from 'lucide-react';
import { Canvas3DWrapper } from '../three/Canvas3DWrapper';
import { HeroAnatomyScene } from '../three/HeroAnatomyScene';
import { HeroFallbackSVG } from '../three/HeroFallbackSVG';

export function HeroSection() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background:
          'radial-gradient(circle at 75% 40%, rgba(8, 127, 115, 0.48) 0%, #075B55 62%, #05443F 100%)',
        color: '#FFFFFF',
        padding: '64px 0 96px',
        minHeight: 'calc(100vh - 74px)',
        display: 'flex',
        alignItems: 'center',
        borderBottomLeftRadius: '44px',
        borderBottomRightRadius: '44px',
      }}
    >
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-130px',
          left: '-110px',
          width: '420px',
          height: '420px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(189, 229, 220, 0.14) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '-160px',
          right: '6%',
          width: '480px',
          height: '480px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(8, 127, 115, 0.28) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container">
        <div
          className="hero-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.02fr) minmax(0, 1fr)',
            gap: '44px',
            alignItems: 'center',
          }}
        >
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            style={{ position: 'relative', zIndex: 2 }}
          >
            <span className="eyebrow eyebrow-dark">
              <Sparkles size={14} />
              Computational Pathogen Research
            </span>

            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(2.35rem, 4.5vw, 3.7rem)',
                lineHeight: 1.08,
                fontWeight: 800,
                marginTop: '20px',
                marginBottom: '22px',
                color: '#FFFFFF',
              }}
            >
              Understanding Pathogens.{' '}
              <span
                style={{
                  background: 'linear-gradient(120deg, #BDE5DC 0%, #FFFFFF 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Exploring What&apos;s Within.
              </span>
            </h1>

            <p
              style={{
                fontSize: 'clamp(1.02rem, 1.3vw, 1.14rem)',
                color: 'rgba(234, 245, 241, 0.88)',
                lineHeight: 1.72,
                maxWidth: '560px',
                marginBottom: '34px',
              }}
            >
              PathoPredict integrates genomic sequence analysis and interactive biological
              visualisation to explore pathogen mutations, host organ susceptibility, and
              infection progression.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
              <Link to="/platform" className="btn btn-mint">
                Explore Platform
                <ArrowRight size={17} />
              </Link>
              <button
                type="button"
                onClick={() => scrollToSection('platform')}
                className="btn btn-outline-light"
              >
                <Compass size={17} />
                Explore Capabilities
              </button>
            </div>
          </motion.div>

          {/* Right 3D Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: 'easeOut', delay: 0.1 }}
            style={{
              position: 'relative',
              height: '520px',
              borderRadius: '32px',
              background:
                'radial-gradient(circle at 50% 45%, rgba(189, 229, 220, 0.14) 0%, rgba(7, 91, 85, 0.36) 70%, rgba(5, 68, 63, 0.6) 100%)',
              border: '1px solid rgba(189, 229, 220, 0.24)',
              boxShadow: '0 28px 64px rgba(4, 34, 30, 0.42)',
              overflow: 'hidden',
            }}
          >
            <Canvas3DWrapper
              camera={{ position: [0, 0.35, 5.2], fov: 42 }}
              fallback={<HeroFallbackSVG />}
              style={{ width: '100%', height: '100%' }}
            >
              <HeroAnatomyScene />
            </Canvas3DWrapper>

            <div
              className="mono-tag"
              style={{
                position: 'absolute',
                bottom: '16px',
                left: '50%',
                transform: 'translateX(-50%)',
                padding: '6px 14px',
                borderRadius: '999px',
                background: 'rgba(7, 91, 85, 0.72)',
                border: '1px solid rgba(189, 229, 220, 0.25)',
                color: '#BDE5DC',
                pointerEvents: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              Interactive 360° Biological Viewport · Drag to Rotate
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
      `}</style>
    </section>
  );
}
