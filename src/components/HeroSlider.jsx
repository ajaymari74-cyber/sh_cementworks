import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import '../styles/components/HeroSlider.css';

// Name-wise ordered slides: sliding-img1.png -> sliding-img2.png -> sliding-img3.png -> sliding-img4.png
// 100% pure visual presentation with ZERO text overlays on the images
const SLIDES_DATA = [
  {
    id: 'sliding-img1',
    fileName: 'sliding-img1.png',
    image: '/images/sliding images/sliding-img1.png',
    alt: 'Sri Hrish Precasting - Project Installation 1',
  },
  {
    id: 'sliding-img2',
    fileName: 'sliding-img2.png',
    image: '/images/sliding images/sliding-img2.png',
    alt: 'Sri Hrish Precasting - Project Installation 2',
  },
  {
    id: 'sliding-img3',
    fileName: 'sliding-img3.png',
    image: '/images/sliding images/sliding-img3.png',
    alt: 'Sri Hrish Precasting - Project Installation 3',
  },
  {
    id: 'sliding-img4',
    fileName: 'sliding-img4.png',
    image: '/images/sliding images/sliding-img4.png',
    alt: 'Sri Hrish Precasting - Project Installation 4',
  }
];

const SLIDE_DURATION = 5000; // 5 seconds per slide

export default function HeroSlider({ slides }) {
  const activeSlides = slides?.length
    ? slides.map((s) => ({ id: s.id, image: s.imageUrl || s.image, alt: s.altText || s.alt || s.title }))
    : SLIDES_DATA;

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const safeIdx = currentSlide >= activeSlides.length ? 0 : currentSlide;

  const handleNext = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % activeSlides.length);
  }, [activeSlides.length]);

  const handlePrev = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? activeSlides.length - 1 : prev - 1));
  }, [activeSlides.length]);

  // Auto slide: timer advances when progress reaches duration (5s) unless paused
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(handleNext, SLIDE_DURATION);
    return () => clearInterval(interval);
  }, [isPaused, handleNext, currentSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrev, handleNext]);

  // Touch Swipe Handlers for mobile
  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 45) {
      handleNext();
    } else if (diff < -45) {
      handlePrev();
    }
  };

  return (
    <section
      id="home"
      className="hero-slider-pure-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-label="Sri Hrish Precasting Visual Showcase"
    >
      {/* Pure Visual Viewport: Images 100% visible, zero text overlays */}
      <div className="hero-pure-viewport">
        {activeSlides.map((slide, index) => {
          const isActive = index === safeIdx;
          return (
            <div
              key={slide.id}
              className={`hero-pure-slide ${isActive ? 'is-active' : ''}`}
              aria-hidden={!isActive}
            >
              {/* Blurred Ambient Backdrop for seamless edge blending */}
              <div
                className="hero-pure-backdrop"
                style={{ backgroundImage: `url("${slide.image}")` }}
                aria-hidden="true"
              />

              {/* Foreground Crisp Image: 100% fully visible without text obstruction */}
              <div className="hero-pure-picture">
                <img
                  src={slide.image}
                  alt={slide.alt}
                  className="hero-pure-img"
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </div>
            </div>
          );
        })}

        {/* Floating Edge Navigation Arrows */}
        <button
          className="hero-pure-arrow arrow-left"
          onClick={handlePrev}
          aria-label="Previous Slide"
          title="Previous Image"
        >
          <ChevronLeft size={26} />
        </button>

        <button
          className="hero-pure-arrow arrow-right"
          onClick={handleNext}
          aria-label="Next Slide"
          title="Next Image"
        >
          <ChevronRight size={26} />
        </button>

        {/* Clean Modern Dot Indicators Centered at Bottom of Slider */}
        <div className="hero-pure-dots-wrapper" role="tablist" aria-label="Slide Indicators">
          {activeSlides.map((_, idx) => (
            <button
              key={idx}
              className={`hero-pure-dot ${idx === safeIdx ? 'active' : ''}`}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Jump to Slide ${idx + 1}`}
              role="tab"
              aria-selected={idx === safeIdx}
            />
          ))}
        </div>

        {/* LINE PROGRESS BAR: Fills from 0% to 100% across the 5s duration, triggering slide at line end */}
        <div className="hero-pure-progress-track" aria-hidden="true">
          <div
            key={safeIdx}
            className={`hero-pure-progress-fill ${isPaused ? 'is-paused' : ''}`}
            style={{ animationDuration: `${SLIDE_DURATION}ms` }}
          />
        </div>
      </div>
    </section>
  );
}
