import React, { useState, useEffect, useRef, useCallback } from 'react';

export default function SplashLoader({ onComplete }) {
  // phase: 'loading' | 'opening' | 'done'
  const [phase, setPhase] = useState('loading');
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [snapshotSrc, setSnapshotSrc] = useState('/images/splashloading/freeze_frame.jpg');
  const videoRef = useRef(null);

  const captureFrame = useCallback(() => {
    if (!videoRef.current) return;
    try {
      const video = videoRef.current;
      if (video.videoWidth && video.videoHeight) {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.95);
        if (dataUrl && dataUrl.length > 100) {
          setSnapshotSrc(dataUrl);
        }
      }
    } catch {
      // Fallback to pre-extracted freeze_frame.jpg
    }
  }, []);

  const triggerOpening = useCallback(() => {
    if (phase !== 'loading') return;

    captureFrame();
    setProgress(100);
    setPhase('opening');

    // Diagonal opening animation runs for 950ms, then cleanly unmount
    setTimeout(() => {
      setPhase('done');
      if (onComplete) onComplete();
    }, 1000);
  }, [phase, captureFrame, onComplete]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    // Reliable video autoplay
    if (videoRef.current) {
      videoRef.current.play().then(() => {
        setVideoLoaded(true);
      }).catch(() => {
        // Fallback displays seamlessly
      });
    }

    // High-precision smooth progress animation over 3.2 seconds
    const startTime = performance.now();
    const duration = 3200;
    let animFrame;

    const updateProgress = (now) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);
      if (elapsed < duration) {
        animFrame = requestAnimationFrame(updateProgress);
      } else {
        triggerOpening();
      }
    };

    animFrame = requestAnimationFrame(updateProgress);

    return () => {
      cancelAnimationFrame(animFrame);
      document.body.style.overflow = '';
    };
  }, [triggerOpening]);

  if (phase === 'done') return null;

  const isOpening = phase === 'opening';

  return (
    <div
      className={`splash-master-portal ${isOpening ? 'portal-opening' : ''}`}
      onClick={triggerOpening}
      title="Click anywhere to enter"
      role="button"
      tabIndex={0}
      aria-label="Sri Harish Cement Works"
    >
      {/* Background Architectural Blueprint Grid & Ambient Refraction */}
      <div className="splash-ambient-canvas">
        <div className="splash-blueprint-grid" />
        <div className="splash-radial-pulse" />
        <div className="splash-radar-ring ring-1" />
        <div className="splash-radar-ring ring-2" />
      </div>

      {/* Engineering Precision Corner Reticles */}
      <div className="splash-corner-reticle reticle-tl" aria-hidden="true" />
      <div className="splash-corner-reticle reticle-tr" aria-hidden="true" />
      <div className="splash-corner-reticle reticle-bl" aria-hidden="true" />
      <div className="splash-corner-reticle reticle-br" aria-hidden="true" />

      {/* =========================================================================
          LOADING PHASE: ONLY FULLSCREEN VIDEO (ZERO TEXT)
          Corporate 3D logo video presentation on exact #EDEDED background
          ========================================================================= */}
      {!isOpening && (
        <div className="splash-video-fullscreen-stage">
          <video
            ref={videoRef}
            src="/images/splashloading/Logo_animation_loop_on_white_f2c84785.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
            className="fullscreen-logo-video"
            onCanPlay={() => setVideoLoaded(true)}
            onPlaying={() => setVideoLoaded(true)}
            onEnded={triggerOpening}
          />

          {!videoLoaded && (
            <div className="fullscreen-fallback-wrap">
              <img
                src="/images/splashloading/freeze_frame.jpg"
                alt="Sri Harish Cement Works"
                className="fullscreen-fallback-img"
              />
            </div>
          )}

          {/* Wonderful Architectural Loading Progress Beam (Zero Text) */}
          <div className="splash-loading-indicator-wrap" aria-hidden="true">
            <div className="splash-progress-track">
              <div
                className="splash-progress-bar"
                style={{ width: `${progress}%` }}
              >
                <div className="splash-progress-sparkle" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          OPENING REVEAL: LEFT-BOTTOM & RIGHT-TOP DIAGONAL SPLIT
          The screen splits into two diagonal halves sliding towards Right-Top
          and Left-Bottom to dramatically unveil the website. (Zero text)
          ========================================================================= */}
      {isOpening && (
        <>
          {/* DIAGONAL SHUTTER LAYER 1: RIGHT-TOP PANEL */}
          <div className="splash-shutter shutter-top-right slide-right-top">
            <div className="shutter-inner-media">
              <img
                src={snapshotSrc}
                alt=""
                className="fullscreen-shutter-img"
              />
            </div>
            <div className="shutter-blueprint-grid" />
            <div className="shutter-radial-ambient" />
          </div>

          {/* DIAGONAL SHUTTER LAYER 2: LEFT-BOTTOM PANEL */}
          <div className="splash-shutter shutter-bottom-left slide-left-bottom">
            <div className="shutter-inner-media">
              <img
                src={snapshotSrc}
                alt=""
                className="fullscreen-shutter-img"
              />
            </div>
            <div className="shutter-blueprint-grid" />
            <div className="shutter-radial-ambient" />
          </div>

          {/* DIAGONAL LASER CUT SEAM (Top-Left to Bottom-Right) */}
          <svg
            className="splash-laser-svg"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="laserGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
                <stop offset="100%" stopColor="#0A21C0" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            <line
              x1="0"
              y1="0"
              x2="100"
              y2="100"
              stroke="url(#laserGrad)"
              strokeWidth="3.5"
              vectorEffect="non-scaling-stroke"
              className="laser-line-pulse"
            />
          </svg>
        </>
      )}
    </div>
  );
}
