import React, { useState, useEffect, useRef, useCallback } from 'react';
import '../styles/components/SplashLoader.css';

/**
 * ULTRA-LUXURY BRAND PRELOADER FOR SRI HRISH CEMENT WORKS
 * - Clean & Minimal: Logo + Brand Title only (strictly no unwanted paragraphs/status text)
 * - Deep Pure Obsidian Black Background (#000000)
 * - Hypnotic Dual Counter-Rotating Cyber-Orbital Neon Rings
 * - Floating Brand Logo with Dynamic Shimmer & Breathing Aura
 * - High-Precision Neon Laser Progress Line & Percentage Counter
 * - Smooth 60fps Vertical Curtain Slide-Up Reveal
 * - Instant Skip on Click or Keyboard Press (Enter / Space / Escape)
 */

export default function SplashLoader({ onComplete }) {
  const [phase, setPhase] = useState('loading'); // 'loading' | 'opening' | 'done'
  const [progress, setProgress] = useState(0);
  const animFrameRef = useRef(null);

  // Trigger smooth curtain slide-up reveal
  const triggerOpening = useCallback(() => {
    if (phase !== 'loading') return;
    setProgress(100);
    setPhase('opening');

    // Smooth 700ms vertical curtain reveal, then cleanly unmount
    setTimeout(() => {
      setPhase('done');
      if (onComplete) onComplete();
    }, 720);
  }, [phase, onComplete]);

  // Smooth, snappy 1.9s progress counter
  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const startTime = performance.now();
    const duration = 1900; // 1.9 seconds: ultra-fast, premium, confident

    const animateProgress = (now) => {
      const elapsed = now - startTime;
      const linearPct = Math.min(100, (elapsed / duration) * 100);

      // Snappy cubic ease-out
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

  // Instant skip on Enter, Space, or Escape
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
      title="Click anywhere to enter instantly"
      aria-label="Sri Hrish Cement Works - Site Loading"
    >
      {/* 1. Deep Galactic Starfield & Ambient Glow Backdrop */}
      <div className="splash-ambient-backdrop" aria-hidden="true">
        <div className="splash-stars-sparkles" />
        <div className="splash-ambient-glow" />
      </div>

      {/* 2. Central High-End Brand Stage */}
      <div className={`splash-center-stage ${isOpening ? 'stage-exit' : ''}`}>
        {/* Orbital Counter-Rotating Neon Rings behind the logo */}
        <div className="splash-rings-system" aria-hidden="true">
          <div className="splash-ring-outer" />
          <div className="splash-ring-inner" />
          <div className="splash-ring-core-pulse" />
        </div>

        {/* Floating Brand Logo with Ambient Shadow */}
        <div className="splash-logo-container">
          <img
            src="/images/logo/logoforbody.png"
            alt="Sri Hrish Cement Works"
            className="splash-brand-logo-img"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "/images/logo/Sri Hrish url logo (1).png";
            }}
          />
        </div>

        {/* Clean Brand Title (Strictly Logo Text Only - Zero Extra Text) */}
        <h1 className="splash-brand-title">
          SRI HRISH CEMENT WORKS
        </h1>

        {/* Precision Laser Loading Line & Percentage Counter */}
        <div className="splash-progress-section">
          <div className="splash-laser-track">
            <div
              className="splash-laser-fill"
              style={{ width: `${progress}%` }}
            >
              <div className="splash-laser-sparkle" />
            </div>
          </div>

          <div className="splash-pct-row">
            <span className="splash-pct-display">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
