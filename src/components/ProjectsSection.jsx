import React, { useState, useEffect, useCallback, useRef } from 'react';
import '../styles/components/ProjectsSection.css';
import { 
  Camera, 
  Maximize2, 
  X, 
  ChevronLeft, 
  ChevronRight,
  LayoutGrid,
  BookOpen
} from 'lucide-react';

const GALLERY_IMAGES = [
  { id: 1, src: '/images/IMG_20260214_153436.jpg', alt: 'Precast compound wall installation photo 1' },
  { id: 2, src: '/images/IMG_20240922_125201.jpg', alt: 'Precast compound wall installation photo 2' },
  { id: 3, src: '/images/IMG_20240922_125137.jpg', alt: 'Precast compound wall installation photo 3' },
  { id: 4, src: '/images/IMG_20230517_102927.jpg', alt: 'Precast compound wall installation photo 4' },
  { id: 5, src: '/images/IMG_20230417_125414.jpg', alt: 'Precast compound wall installation photo 5' },
  { id: 6, src: '/images/IMG_20260701_084851.jpg', alt: 'Precast compound wall installation photo 6' },
  { id: 7, src: '/images/IMG_20260705_131547.jpg', alt: 'Precast compound wall installation photo 7' },
  { id: 8, src: '/images/IMG_20260711_174500.jpg', alt: 'Precast compound wall installation photo 8' },
  { id: 9, src: '/images/IMG-20230501-WA0000.jpg', alt: 'Precast compound wall installation photo 9' },
  { id: 10, src: '/images/IMG-20261028-WA0003.jpg', alt: 'Precast compound wall installation photo 10' },
  { id: 11, src: '/images/IMG-20261028-WA0004.jpg', alt: 'Precast compound wall installation photo 11' },
  { id: 12, src: '/images/IMG-20261028-WA0008.jpg', alt: 'Precast compound wall installation photo 12' },
  { id: 13, src: '/images/tn_farm_compound_wall_1792641295907.jpg', alt: 'Precast compound wall installation photo 13' },
  { id: 14, src: '/images/tn_highway_compound_wall_1792641968836.jpg', alt: 'Precast compound wall installation photo 14' },
  { id: 15, src: '/images/tn_plot_layout_compound_1792642029020.jpg', alt: 'Precast compound wall installation photo 15' },
];

export default function ProjectsSection({ projectImages }) {
  const galleryList = projectImages?.length
    ? projectImages.map((p) => ({
        id: p.id,
        src: p.imageUrl || p.src,
        alt: p.caption || p.title || 'Precast installation photo',
        stageLabel: p.stageLabel,
        location: p.location,
      }))
    : GALLERY_IMAGES;

  // Mode state: 'album' (one-by-one scrolling showcase) or 'all' (grid photo wall)
  const [viewMode, setViewMode] = useState('album');
  // Current active index in album carousel
  const [currentAlbumIdx, setCurrentAlbumIdx] = useState(0);
  // Fullscreen Lightbox modal index (null when closed)
  const [activePhotoIdx, setActivePhotoIdx] = useState(null);
  // Auto-play state for album
  const [isPaused, setIsPaused] = useState(false);
  const albumTimerRef = useRef(null);

  const totalPhotos = galleryList.length;
  const safeAlbumIdx = currentAlbumIdx >= totalPhotos ? 0 : currentAlbumIdx;
  const activeImage = galleryList[safeAlbumIdx];

  const handleAlbumNext = useCallback(() => {
    setCurrentAlbumIdx((prev) => (prev + 1) % totalPhotos);
  }, [totalPhotos]);

  const handleAlbumPrev = useCallback(() => {
    setCurrentAlbumIdx((prev) => (prev - 1 + totalPhotos) % totalPhotos);
  }, [totalPhotos]);

  // Auto-advance album every 4.8s unless paused or modal is open
  useEffect(() => {
    if (viewMode !== 'album' || isPaused || activePhotoIdx !== null) return;
    albumTimerRef.current = setInterval(handleAlbumNext, 4800);
    return () => clearInterval(albumTimerRef.current);
  }, [viewMode, isPaused, activePhotoIdx, handleAlbumNext]);

  // Lightbox navigation
  const handleLightboxPrev = useCallback(() => {
    setActivePhotoIdx((prev) => 
      prev === null ? null : (prev === 0 ? totalPhotos - 1 : prev - 1)
    );
  }, [totalPhotos]);

  const handleLightboxNext = useCallback(() => {
    setActivePhotoIdx((prev) => 
      prev === null ? null : (prev === totalPhotos - 1 ? 0 : prev + 1)
    );
  }, [totalPhotos]);

  const handleCloseLightbox = useCallback(() => {
    setActivePhotoIdx(null);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activePhotoIdx !== null) {
        if (e.key === 'Escape') handleCloseLightbox();
        if (e.key === 'ArrowLeft') handleLightboxPrev();
        if (e.key === 'ArrowRight') handleLightboxNext();
      } else if (viewMode === 'album') {
        if (e.key === 'ArrowLeft') handleAlbumPrev();
        if (e.key === 'ArrowRight') handleAlbumNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIdx, viewMode, handleCloseLightbox, handleLightboxPrev, handleLightboxNext, handleAlbumPrev, handleAlbumNext]);

  // Touch swipe support for album mode
  const touchStartX = useRef(null);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 45) handleAlbumNext();
    else if (diff < -45) handleAlbumPrev();
    touchStartX.current = null;
  };

  return (
    <section id="projects" className="section-padding projects-gallery-section" aria-label="On-Site Photo Gallery">
      <div className="container">
        {/* Section Header with Mode Toggle Button */}
        <div className="gallery-header-row">
          <div className="section-header gallery-title-header">
            <div className="section-tag">
              <Camera size={14} />
              <span>Real Site Photo Album</span>
            </div>
            <h2 className="section-title">
              On-Site Engineering Photo Gallery
            </h2>
            <p className="section-subtitle">
              Authentic on-site photographs from our executed precast compound wall installations and manufacturing casting yard.
            </p>
          </div>

          {/* Toggle View Mode Button: "Album View" vs "View All (15 Photos)" */}
          <div className="gallery-actions-toolbar">
            <button
              type="button"
              className={`gallery-view-mode-btn ${viewMode === 'all' ? 'active-grid-btn' : ''}`}
              onClick={() => setViewMode((prev) => (prev === 'album' ? 'all' : 'album'))}
              aria-label={viewMode === 'album' ? 'View all gallery photos on page' : 'Switch to one-by-one album scroll view'}
            >
              {viewMode === 'album' ? (
                <>
                  <LayoutGrid size={17} />
                  <span>View All ({totalPhotos} Photos)</span>
                </>
              ) : (
                <>
                  <BookOpen size={17} />
                  <span>Album Scroll View</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* ====================================================================
            MODE 1: ALBUM STYLE (ONE-BY-ONE SCROLLING CAROUSEL - PURE IMAGE ONLY)
            ==================================================================== */}
        {viewMode === 'album' && (
          <div 
            className="gallery-album-container"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Top Showcase Stage: Active Large Photo Card */}
            <div className="album-showcase-stage">
              {/* Previous Button */}
              <button
                type="button"
                className="album-nav-arrow-btn left-arrow"
                onClick={handleAlbumPrev}
                aria-label="Previous album photo"
                title="Previous Photo"
              >
                <ChevronLeft size={26} />
              </button>

              {/* Central Active Photo Card (Pure Image Only) */}
              <div 
                className="album-active-photo-card"
                onClick={() => setActivePhotoIdx(safeAlbumIdx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setActivePhotoIdx(safeAlbumIdx)}
                aria-label="Open full size photo preview"
              >
                <div className="album-photo-frame">
                  <img
                    src={activeImage.src}
                    alt={activeImage.alt}
                    className="album-main-image"
                  />
                  <div className="album-hover-vignette">
                    <div className="album-expand-pill">
                      <Maximize2 size={16} />
                      <span>Click to Enlarge</span>
                    </div>
                  </div>
                </div>

                {/* Minimal Counter Strip */}
                <div className="album-card-caption-bar minimal-bar">
                  <div className="album-counter-badge">
                    <span className="cur-idx">Photo {String(safeAlbumIdx + 1).padStart(2, '0')}</span>
                    <span className="sep">/</span>
                    <span className="total-idx">{String(totalPhotos).padStart(2, '0')}</span>
                  </div>
                </div>
              </div>

              {/* Next Button */}
              <button
                type="button"
                className="album-nav-arrow-btn right-arrow"
                onClick={handleAlbumNext}
                aria-label="Next album photo"
                title="Next Photo"
              >
                <ChevronRight size={26} />
              </button>
            </div>

            {/* Bottom Filmstrip Thumbnails */}
            <div className="album-filmstrip-strip">
              <div className="album-filmstrip-track">
                {galleryList.map((imgItem, idx) => (
                  <button
                    key={imgItem.id}
                    type="button"
                    className={`album-thumb-card ${idx === safeAlbumIdx ? 'active-thumb' : ''}`}
                    onClick={() => setCurrentAlbumIdx(idx)}
                    aria-label={`Select photo ${idx + 1}`}
                  >
                    <img
                      src={imgItem.src}
                      alt={imgItem.alt}
                      className="album-thumb-img"
                      loading="lazy"
                    />
                    <span className="thumb-idx-pill">{idx + 1}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Hint */}
            <div className="album-footer-hint">
              <span>Use arrows or swipe to browse one-by-one • Click &quot;View All&quot; above to expand full photo wall</span>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODE 2: VIEW ALL PHOTOS GRID (PURE IMAGES ONLY - NO PLACE NAMES)
            ==================================================================== */}
        {viewMode === 'all' && (
          <div className="gallery-all-grid-wrapper">
            <div className="projects-pure-gallery-grid">
              {galleryList.map((imgItem, idx) => (
                <div
                  key={imgItem.id}
                  className="gallery-photo-card pure-image-card"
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
                    />
                    <div className="gallery-photo-hover-veil">
                      <div className="gallery-expand-icon-wrap">
                        <Maximize2 size={20} color="#FFFFFF" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Button to Collapse Back to Album Mode */}
            <div className="gallery-collapse-bottom-wrap">
              <button
                type="button"
                className="btn btn-outline gallery-collapse-btn"
                onClick={() => {
                  setViewMode('album');
                  window.scrollTo({
                    top: document.getElementById('projects')?.offsetTop ? document.getElementById('projects').offsetTop - 80 : 0,
                    behavior: 'smooth'
                  });
                }}
              >
                <BookOpen size={17} />
                <span>Switch Back to One-by-One Album View</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ====================================================================
          FULLSCREEN LIGHTBOX MODAL (PURE IMAGE ONLY)
          ==================================================================== */}
      {activePhotoIdx !== null && (
        <div 
          className="gallery-lightbox-backdrop" 
          onClick={handleCloseLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Photo Lightbox"
        >
          {/* Top Bar: Counter & Close */}
          <div className="lightbox-top-bar" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-counter-pill">
              <span>Photo {activePhotoIdx + 1}</span>
              <span className="counter-sep">/</span>
              <span>{totalPhotos}</span>
            </div>

            <button 
              type="button"
              className="lightbox-close-btn"
              onClick={handleCloseLightbox}
              aria-label="Close photo preview"
            >
              <X size={22} />
            </button>
          </div>

          {/* Center Stage Image */}
          <div className="lightbox-stage-container" onClick={(e) => e.stopPropagation()}>
            <img
              src={galleryList[activePhotoIdx]?.src}
              alt={galleryList[activePhotoIdx]?.alt}
              className="lightbox-main-img"
            />
          </div>

          {/* Navigation Controls */}
          <button
            type="button"
            className="lightbox-nav-btn prev-btn"
            onClick={(e) => {
              e.stopPropagation();
              handleLightboxPrev();
            }}
            aria-label="Previous photo"
          >
            <ChevronLeft size={28} />
          </button>

          <button
            type="button"
            className="lightbox-nav-btn next-btn"
            onClick={(e) => {
              e.stopPropagation();
              handleLightboxNext();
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
