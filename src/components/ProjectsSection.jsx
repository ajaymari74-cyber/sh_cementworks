import React, { useState, useEffect, useCallback } from 'react';
import { 
  Camera, 
  Maximize2, 
  X, 
  ChevronLeft, 
  ChevronRight
} from 'lucide-react';

const GALLERY_IMAGES = [
  { id: 1, src: '/images/IMG_20260214_153436.jpg', alt: 'Precast compound wall installation site photo 1' },
  { id: 2, src: '/images/IMG_20240922_125201.jpg', alt: 'Precast compound wall installation site photo 2' },
  { id: 3, src: '/images/IMG_20240922_125137.jpg', alt: 'Precast compound wall installation site photo 3' },
  { id: 4, src: '/images/IMG_20230517_102927.jpg', alt: 'Precast compound wall installation site photo 4' },
  { id: 5, src: '/images/IMG_20230417_125414.jpg', alt: 'Precast compound wall installation site photo 5' },
  { id: 6, src: '/images/IMG_20260701_084851.jpg', alt: 'Precast compound wall installation site photo 6' },
  { id: 7, src: '/images/IMG_20260705_131547.jpg', alt: 'Precast compound wall installation site photo 7' },
  { id: 8, src: '/images/IMG_20260711_174500.jpg', alt: 'Precast compound wall installation site photo 8' },
  { id: 9, src: '/images/IMG-20230501-WA0000.jpg', alt: 'Precast compound wall installation site photo 9' },
  { id: 10, src: '/images/IMG-20261028-WA0003.jpg', alt: 'Precast compound wall installation site photo 10' },
  { id: 11, src: '/images/IMG-20261028-WA0004.jpg', alt: 'Precast compound wall installation site photo 11' },
  { id: 12, src: '/images/IMG-20261028-WA0008.jpg', alt: 'Precast compound wall installation site photo 12' },
  { id: 13, src: '/images/tn_farm_compound_wall_1792641295907.jpg', alt: 'Precast compound wall installation site photo 13' },
  { id: 14, src: '/images/tn_highway_compound_wall_1792641968836.jpg', alt: 'Precast compound wall installation site photo 14' },
  { id: 15, src: '/images/tn_plot_layout_compound_1792642029020.jpg', alt: 'Precast compound wall installation site photo 15' },
];

export default function ProjectsSection() {
  const [activePhotoIdx, setActivePhotoIdx] = useState(null);

  const handlePrev = useCallback(() => {
    setActivePhotoIdx((prev) => 
      prev === null ? null : (prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1)
    );
  }, []);

  const handleNext = useCallback(() => {
    setActivePhotoIdx((prev) => 
      prev === null ? null : (prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1)
    );
  }, []);

  const handleClose = useCallback(() => {
    setActivePhotoIdx(null);
  }, []);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (activePhotoIdx === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIdx, handlePrev, handleNext, handleClose]);

  return (
    <section id="projects" className="section-padding projects-gallery-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Camera size={14} />
            <span>Real Site Installations</span>
          </div>
          <h2 className="section-title">
            On-Site Engineering Photo Gallery
          </h2>
          <p className="section-subtitle">
            Authentic on-site photographs from our executed precast compound wall projects, factory dispatch yard, and civil installations across Tamil Nadu.
          </p>
        </div>

        {/* Pure Image-Focused Gallery Grid (Zero Text Overlays) */}
        <div className="projects-pure-gallery-grid">
          {GALLERY_IMAGES.map((imgItem, idx) => (
            <div
              key={imgItem.id}
              className="gallery-photo-card"
              onClick={() => setActivePhotoIdx(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setActivePhotoIdx(idx)}
              aria-label={`View photo ${idx + 1} full size`}
            >
              <div className="gallery-photo-frame">
                <img
                  src={imgItem.src}
                  alt={imgItem.alt}
                  className="gallery-photo-img"
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/images/compound-wall-hero.jpg';
                  }}
                />
                
                {/* Modern Hover Micro-interaction Vignette & Center Expand Icon */}
                <div className="gallery-photo-hover-veil">
                  <div className="gallery-expand-icon-wrap">
                    <Maximize2 size={20} color="#FFFFFF" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modern 2026 Fullscreen Lightbox Modal (Clean, No Clutter, Direct Image) */}
      {activePhotoIdx !== null && (
        <div 
          className="gallery-lightbox-backdrop" 
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-label="Photo Lightbox"
        >
          {/* Top Bar: Counter & Close */}
          <div className="lightbox-top-bar" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-counter-pill">
              <span>{activePhotoIdx + 1}</span>
              <span className="counter-sep">/</span>
              <span>{GALLERY_IMAGES.length}</span>
            </div>

            <button 
              className="lightbox-close-btn"
              onClick={handleClose}
              aria-label="Close photo preview"
            >
              <X size={22} />
            </button>
          </div>

          {/* Center Stage Image */}
          <div className="lightbox-stage-container" onClick={(e) => e.stopPropagation()}>
            <img
              src={GALLERY_IMAGES[activePhotoIdx].src}
              alt={GALLERY_IMAGES[activePhotoIdx].alt}
              className="lightbox-main-img"
            />
          </div>

          {/* Navigation Controls */}
          <button
            className="lightbox-nav-btn prev-btn"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous photo"
          >
            <ChevronLeft size={28} />
          </button>

          <button
            className="lightbox-nav-btn next-btn"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next photo"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </section>
  );
}
