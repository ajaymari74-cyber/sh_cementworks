import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES_DATA = [
  {
    id: 'cement-products',
    image: "/images/sliding images/cement products.webp",
    fallbackImage: "/images/sliding images/cement products.png",
    alt: "Sri Harish Precast Concrete Products - Readymade Compound Walls, RCC Rings & Benches",
  },
  {
    id: 'compound-wall',
    image: "/images/sliding images/output-image.webp",
    fallbackImage: "/images/sliding images/output-image.png",
    alt: "Readymade Precast RCC Compound Wall Rapid Installation",
  },
  {
    id: 'structural-strength',
    image: "/images/sliding images/Gemini_Generated_Image_y1l9uby1l9uby1l9.webp",
    fallbackImage: "/images/sliding images/Gemini_Generated_Image_y1l9uby1l9uby1l9.png",
    alt: "High-Strength Weatherproof Precast Concrete Boundary Wall",
  },
  {
    id: 'turnkey-logistics',
    image: "/images/sliding images/output-image (1).webp",
    fallbackImage: "/images/sliding images/output-image (1).png",
    alt: "Statewide Mobile Crane Delivery & Installation in Tamil Nadu",
  }
];

const SLIDE_DURATION = 5000; // 5 seconds per slide

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const handleNext = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES_DATA.length);
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? SLIDES_DATA.length - 1 : prev - 1));
  }, []);

  // Auto slide: timer advances when line reaches end (5 seconds)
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

  return (
    <section
      id="home"
      className="hero-slider-pure-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Sri Harish Precast Visual Showcase"
    >
      {/* 1. Pure Visual Viewport: Images 100% visible, zero text overlays */}
      <div className="hero-pure-viewport">
        {SLIDES_DATA.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={slide.id}
              className={`hero-pure-slide ${isActive ? 'is-active' : ''}`}
              aria-hidden={!isActive}
            >
              {/* Blurred Ambient Backdrop for seamless edge blending */}
              <div
                className="hero-pure-backdrop"
                style={{ backgroundImage: `url("${slide.fallbackImage}")` }}
                aria-hidden="true"
              />

              {/* Foreground Crisp Image: 100% fully visible without cropping */}
              <picture className="hero-pure-picture">
                <source srcSet={slide.image} type="image/webp" />
                <img
                  src={slide.fallbackImage}
                  alt={slide.alt}
                  className="hero-pure-img"
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </picture>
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
          {SLIDES_DATA.map((_, idx) => (
            <button
              key={idx}
              className={`hero-pure-dot ${idx === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Jump to Slide ${idx + 1}`}
              role="tab"
              aria-selected={idx === currentSlide}
            />
          ))}
        </div>

        {/* LINE PROGRESS BAR: Fills from 0% to 100% across the 5s duration, triggering slide at line end */}
        <div className="hero-pure-progress-track" aria-hidden="true">
          <div
            key={currentSlide}
            className={`hero-pure-progress-fill ${isPaused ? 'is-paused' : ''}`}
            style={{ animationDuration: `${SLIDE_DURATION}ms` }}
          />
        </div>
      </div>
    </section>
  );
}
