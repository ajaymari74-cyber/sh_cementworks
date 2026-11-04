import React, { useState, useEffect, useRef, useCallback } from 'react';

/**
 * TRENDING 2026 PROFESSIONAL BUSINESS LOADING ANIMATION
 * Ultra-Clean, Corporate Luxury UI/UX for Sri Harish Cement Works
 * - Fast & Non-Intrusive (~2.0s duration)
 * - Elegant Brand Floating Monogram with Subtle Ambient Bloom
 * - Architectural Precast Precision Line & Percentage Counter
 * - Smooth Vertical Curtain Reveal into Website
 * - Instant Skip on Click or Keypress
 */

export default function SplashLoader({ onComplete }) {
  const [phase, setPhase] = useState('loading'); // 'loading' | 'opening' | 'done'
  const [progress, setProgress] = useState(0);
  const animFrameRef = useRef(null);

  // Derive elegant business status text directly from progress
  let businessStatus = 'Preparing Official Catalog...';
  if (progress >= 85) {
    businessStatus = 'Welcome to Sri Harish Cement Works';
  } else if (progress >= 50) {
    businessStatus = 'Human Craftsmanship Supervised by BS. Kannan...';
  } else if (progress >= 20) {
    businessStatus = 'High-Strength Precast RCC Solutions...';
  }

  // Smooth curtain slide-up reveal
  const triggerOpening = useCallback(() => {
    if (phase !== 'loading') return;
    setProgress(100);
    setPhase('opening');

    // Smooth 750ms vertical curtain reveal, then cleanly unmount
    setTimeout(() => {
      setPhase('done');
      if (onComplete) onComplete();
    }, 780);
  }, [phase, onComplete]);

  // High-precision smooth progress counter (2.0 seconds duration)
  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const startTime = performance.now();
    const duration = 2000; // 2 seconds: snappy, professional & confident

    const animateProgress = (now) => {
      const elapsed = now - startTime;
      const linearPct = Math.min(100, (elapsed / duration) * 100);

      // Smooth modern cubic ease-out
      const t = linearPct / 100;
      const easeVal = 1 - Math.pow(1 - t, 3);
      const pct = Math.min(100, Math.round(easeVal * 100));

      setProgress(pct);

      if (elapsed < duration) {
        animFrameRef.current = requestAnimationFrame(animateProgress);
      } else {
        triggerOpening();
      }
    };

    animFrameRef.current = requestAnimationFrame(animateProgress);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
      document.body.style.overflow = '';
    };
  }, [triggerOpening]);

  // Click or Press any key to skip immediately
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        triggerOpening();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [triggerOpening]);

  if (phase === 'done') return null;

  const isOpening = phase === 'opening';

  return (
    <div
      className={`business-splash-curtain ${isOpening ? 'curtain-slide-up' : ''}`}
      onClick={triggerOpening}
      role="button"
      tabIndex={0}
      title="Click anywhere to enter"
      aria-label="Sri Harish Cement Works - Site Loading"
    >
      {/* 1. Atmospheric Ambient Mesh & Subtle Geometric Grid */}
      <div className="splash-ambient-backdrop" aria-hidden="true">
        <div className="splash-subtle-grid" />
        <div className="splash-ambient-glow" />
      </div>

      {/* 2. Central Corporate Brand Showcase */}
      <div className="splash-center-content">
        {/* Brand Logo with Soft Frosted Pedestal */}
        <div className="splash-logo-container">
          <div className="splash-logo-halo" />
          <div className="splash-logo-card">
            <img
              src="/images/logo/logoforbody.png"
              alt="Sri Harish Cement Works"
              className="splash-logo-img"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/images/logo/Sri Harish url logo (1).png";
              }}
            />
          </div>
        </div>

        {/* Corporate Identity & Heritage */}
        <div className="splash-brand-identity">
          <span className="splash-kicker-tag">
            ESTD. 2021 • FACTORY DIRECT PRECAST RCC
          </span>
          <h1 className="splash-brand-title">
            SRI HARISH CEMENT WORKS
          </h1>
          <p className="splash-brand-tagline">
            M20 / M25 High-Strength Precast Compound Walls & Boundary Infrastructure
          </p>
        </div>

        {/* Professional Minimalist Progress Bar & Percentage */}
        <div className="splash-progress-section">
          {/* Status Label & Percentage Counter */}
          <div className="splash-status-row">
            <span className="splash-status-text">{businessStatus}</span>
            <span className="splash-pct-display">{progress}%</span>
          </div>

          {/* Hairline Progress Track with Glowing Edge */}
          <div className="splash-hairline-track">
            <div
              className="splash-hairline-fill"
              style={{ width: `${progress}%` }}
            >
              <div className="splash-sparkle-dot" />
            </div>
          </div>

          {/* Reassuring Business Footer Subtext */}
          <div className="splash-quick-hint">
            <span>Click anywhere to enter instantly</span>
            <span>•</span>
            <span>Tenkasi, Tamil Nadu</span>
          </div>
        </div>
      </div>
    </div>
  );
}
