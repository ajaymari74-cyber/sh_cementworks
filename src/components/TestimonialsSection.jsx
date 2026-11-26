import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, MessageSquarePlus, X } from 'lucide-react';
import '../styles/components/TestimonialsSection.css';
import { submitReview } from '../services/api';

/* --------------------------------------------------------------------------
   CELESTIAL CONSTELLATION TESTIMONIALS (MATCHING REFERENCE DESIGN)
   - Deep pure black background (#000000, matching logo black)
   - Reduced section height for a compact, elegant, high-impact viewport
   - Significantly enlarged client profile picture sizes (center ~156px)
   - 5 dedicated outer satellite orbital slots so NO image ever overlaps center (50%, 50%)
   - Self-contained dark glass review card with quotation marks, 5 stars, author & pagination dots inside
   - Smooth auto-slide carousel with hover pause, touch swipe & arrow navigation
   -------------------------------------------------------------------------- */

const CLIENTS_DATA = [
  {
    id: 'ajay',
    name: 'Ajay M',
    location: 'Tenkasi',
    role: 'Commercial Plot Developer',
    image: '/images/testimonila/client_ajay_m.jpg',
    stars: 5,
    quote: 'Sri Hrish Cement Works supplied high-grade precast compound walls for our layout in Tenkasi. BS. Kannan supervised the entire vertical alignment and the installation was completed in just 2 days. Heavy-duty quality with zero mortar mess!'
  },
  {
    id: 'kannan',
    name: 'Kannan',
    location: 'Kerala',
    role: 'Estate & Drainage Project Owner',
    image: '/images/testimonila/client_kannan.jpg',
    stars: 5,
    quote: 'Ordered heavy-duty RCC well rings and septic tank drainage rings from their Tenkasi yard. Dense, void-free concrete with exceptional curing. BS. Kannan’s team delivered on time with perfect crane offloading.'
  },
  {
    id: 'manoj',
    name: 'Manoj P',
    location: 'Keelakalangal, Tenkasi',
    role: 'Agricultural Farmland Owner',
    image: '/images/testimonila/client_manoj_p.jpg',
    stars: 5,
    quote: 'Secured our 5-acre agricultural farmland with their readymade compound wall. 100% human-crafted with zero mortar mess, perfectly straight alignment, and 40% cost savings compared to traditional brick boundary.'
  },
  {
    id: 'mathubalan',
    name: 'Mathubalan',
    location: 'Manur, Tirunelveli',
    role: 'Civil Project Contractor',
    image: '/images/testimonila/client_mathubalan.jpg',
    stars: 5,
    quote: 'Installed their architectural textured precast wall panels and heavy-duty cement park benches. Outstanding finish, smooth concrete contours, and extreme weather resilience against heavy rains.'
  },
  {
    id: 'dhamotharan',
    name: 'S. Dhamotharan',
    location: 'Sankarankovil',
    role: 'Farm Plantation Developer',
    image: '/images/testimonila/client_dhamotharan.jpg',
    stars: 5,
    quote: 'Direct factory pricing with honest estimates and zero hidden costs. BS. Kannan personally inspected our site and his skilled human masons erected 400 running feet of boundary in a single weekend.'
  },
  {
    id: 'simiyon',
    name: 'Simiyon B',
    location: 'Reddiarpatti, Tirunelveli',
    role: 'Residential Layout Secretary',
    image: '/images/testimonila/client_simiyon_b.jpg',
    stars: 5,
    quote: 'Exceptional structural strength with M25 high-grade concrete pillars. Withstood seasonal monsoons without any tilt or crack. Sri Hrish Cement Works is the top choice for permanent plot security.'
  }
];

// 5 Dedicated orbital satellite positions surrounding the active center spotlight.
// Calibrated with wide margins so no satellite ever collides with center (50%, 50%) or another satellite.
const SATELLITE_SLOTS = [
  { left: '10%', top: '22%', size: 78, delay: '0s' },    // Top-left outer
  { left: '25%', top: '32%', size: 82, delay: '0.8s' },  // Mid-left inner
  { left: '12%', top: '66%', size: 76, delay: '1.6s' },  // Bottom-left outer
  { left: '90%', top: '22%', size: 82, delay: '2.4s' },  // Top-right outer
  { left: '91%', top: '56%', size: 80, delay: '3.2s' },  // Mid-right outer
];

// Abstract decorative client pin icons (white rounded silhouette markers matching screenshot)
const DECORATIVE_PINS = [
  { left: '33%', top: '56%', size: 28 }, // Between lower-left & center
  { left: '78%', top: '32%', size: 28 }, // Between center & top-right
  { left: '74%', top: '72%', size: 26 }  // Lower right space
];

export default function TestimonialsSection({ reviews }) {
  const activeReviews = reviews?.length ? reviews : CLIENTS_DATA;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewForm, setReviewForm] = useState({ name: '', location: '', role: '', stars: 5, quote: '' });
  const [reviewStatus, setReviewStatus] = useState('');
  const timerRef = useRef(null);

  const safeIdx = currentIndex >= activeReviews.length ? 0 : currentIndex;
  const activeClient = activeReviews[safeIdx];

  // The other clients to populate the 5 perimeter satellite slots
  const orbitingClients = activeReviews
    .map((client, originalIdx) => ({ client, originalIdx }))
    .filter(({ originalIdx }) => originalIdx !== safeIdx)
    .slice(0, SATELLITE_SLOTS.length);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % activeReviews.length);
  }, [activeReviews.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + activeReviews.length) % activeReviews.length);
  }, [activeReviews.length]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await submitReview(reviewForm);
      setReviewStatus(res.message || 'Review submitted for approval!');
      setReviewForm({ name: '', location: '', role: '', stars: 5, quote: '' });
    } catch (err) {
      setReviewStatus(err.message || 'Could not submit review right now.');
    }
  };

  // Auto-advance carousel every 5 seconds unless paused
  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(handleNext, 5000);
    return () => clearInterval(timerRef.current);
  }, [handleNext, isPaused]);

  // Touch Swipe for mobile viewports
  const touchStartX = useRef(null);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 45) handleNext();
    else if (diff < -45) handlePrev();
    touchStartX.current = null;
  };

  return (
    <section
      className="celestial-testimonials-section"
      aria-label="Client Testimonials and Reviews"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* 1. Deep Pure Black Canvas / Galactic Starfield Backdrop */}
      <div className="celestial-starfield-backdrop" aria-hidden="true">
        <div className="celestial-stars-layer-1" />
        <div className="celestial-stars-layer-2" />
        <div className="celestial-stars-layer-3" />
        <div className="celestial-radial-nebula" />
      </div>

      <div className="container celestial-container">
        {/* 2. Compact Section Header matching Screenshot */}
        <div className="celestial-header-block">
          <h2 className="celestial-main-title">
            What Our <span className="celestial-gradient-word">Clients</span> Say
          </h2>
          <p className="celestial-subtitle">
            Our Clients send us a bunch of smiles with our services and we love them
          </p>
        </div>

        {/* 3. Floating Constellation Stage with Larger Profile Pictures */}
        <div className="celestial-constellation-stage">
          {/* Central Active Avatar Spotlight (Large 156px frame with Glowing Purple Ring) */}
          <div
            className="celestial-center-spotlight"
            key={activeClient.id}
            title={`${activeClient.name} • ${activeClient.location}`}
          >
            <div className="celestial-center-glow-aura" />
            <div className="celestial-center-avatar-frame">
              <img
                src={activeClient.image}
                alt={activeClient.name}
                className="celestial-center-avatar-img"
              />
            </div>
          </div>

          {/* 5 Dedicated Orbiting Satellites (Each occupying its own collision-free slot) */}
          {orbitingClients.map(({ client, originalIdx }, slotIdx) => {
            const slot = SATELLITE_SLOTS[slotIdx];
            return (
              <button
                key={client.id}
                type="button"
                className="celestial-orbit-avatar"
                style={{
                  left: slot.left,
                  top: slot.top,
                  width: `${slot.size}px`,
                  height: `${slot.size}px`,
                  animationDelay: slot.delay,
                }}
                onClick={() => setCurrentIndex(originalIdx)}
                aria-label={`View review from ${client.name} in ${client.location}`}
                title={`${client.name} (${client.location})`}
              >
                <img
                  src={client.image}
                  alt={client.name}
                  className="celestial-orbit-img"
                />
                <span className="celestial-avatar-tooltip">
                  <strong>{client.name}</strong>
                  <span>{client.location}</span>
                </span>
              </button>
            );
          })}

          {/* Abstract Decorative White User Silhouette Pins from Screenshot */}
          {DECORATIVE_PINS.map((pin, i) => (
            <div
              key={i}
              className="celestial-decor-pin"
              style={{
                left: pin.left,
                top: pin.top,
                width: `${pin.size}px`,
                height: `${pin.size}px`,
                animationDelay: `${i * 1.2}s`,
              }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="8" r="4.2" />
                <path d="M12 14c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z" />
              </svg>
            </div>
          ))}
        </div>

        {/* 4. Compact Testimonial Speech Card Box matching Screenshot */}
        <div className="celestial-review-card-wrapper">
          <div className="celestial-review-card">
            {/* Top Left Quotation Mark */}
            <span className="celestial-quote-symbol quote-start" aria-hidden="true">
              “
            </span>

            {/* Review Quote Body */}
            <p className="celestial-quote-text">
              {activeClient.quote}
            </p>

            {/* 5 Gold Star Rating */}
            <div className="celestial-stars-rating" aria-label="5 out of 5 stars">
              {'★'.repeat(activeClient.stars)}
            </div>

            {/* Author Attribution with Location */}
            <div className="celestial-author-attribution">
              <span className="author-dash">-</span>
              <strong className="author-name">{activeClient.name}</strong>
              <span className="author-location"> • {activeClient.location}</span>
            </div>

            {/* Carousel Pagination Dots inside Card matching Screenshot */}
            <div className="celestial-pagination-dots" role="tablist" aria-label="Client reviews pagination">
              {activeReviews.map((client, dotIdx) => (
                <button
                  key={client.id}
                  type="button"
                  role="tab"
                  aria-selected={safeIdx === dotIdx}
                  aria-label={`Show testimonial from ${client.name}`}
                  className={`celestial-dot-btn ${safeIdx === dotIdx ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(dotIdx)}
                />
              ))}
            </div>

            {/* Bottom Right Quotation Mark */}
            <span className="celestial-quote-symbol quote-end" aria-hidden="true">
              ”
            </span>

            {/* Carousel Side Navigation Arrow Buttons */}
            <button
              type="button"
              className="celestial-nav-arrow arrow-left"
              onClick={handlePrev}
              aria-label="Previous client review"
              title="Previous Review"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              className="celestial-nav-arrow arrow-right"
              onClick={handleNext}
              aria-label="Next client review"
              title="Next Review"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Share Review CTA */}
        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <button
            type="button"
            className="btn btn-outline"
            style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.28)', background: 'rgba(255,255,255,0.06)' }}
            onClick={() => {
              setReviewStatus('');
              setReviewModalOpen(true);
            }}
          >
            <MessageSquarePlus size={16} />
            <span>Write a Customer Review</span>
          </button>
        </div>
      </div>

      {reviewModalOpen && (
        <div className="modal-backdrop" onClick={() => setReviewModalOpen(false)}>
          <div
            className="modal-content-card"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '520px', padding: '28px', background: '#fff', color: '#0f172a' }}
          >
            <button className="modal-close-btn" onClick={() => setReviewModalOpen(false)} aria-label="Close">
              <X size={20} />
            </button>
            <h3 style={{ margin: '0 0 6px', fontSize: '1.35rem' }}>Share Your Experience</h3>
            <p style={{ margin: '0 0 18px', fontSize: '0.9rem', color: '#64748b' }}>
              Your review helps property owners across Tamil Nadu & Kerala choose Sri Hrish Cement Works.
            </p>
            <form onSubmit={handleReviewSubmit} style={{ display: 'grid', gap: '12px' }}>
              <input
                type="text"
                required
                placeholder="Your Full Name *"
                value={reviewForm.name}
                onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <input
                  type="text"
                  required
                  placeholder="Town / District *"
                  value={reviewForm.location}
                  onChange={(e) => setReviewForm({ ...reviewForm, location: e.target.value })}
                  style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                />
                <select
                  value={reviewForm.stars}
                  onChange={(e) => setReviewForm({ ...reviewForm, stars: Number(e.target.value) })}
                  style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                >
                  <option value={5}>5 Stars ★★★★★</option>
                  <option value={4}>4 Stars ★★★★</option>
                  <option value={3}>3 Stars ★★★</option>
                </select>
              </div>
              <textarea
                rows={3}
                required
                placeholder="Write your feedback about our precast wall / ring / service *"
                value={reviewForm.quote}
                onChange={(e) => setReviewForm({ ...reviewForm, quote: e.target.value })}
                style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', resize: 'vertical' }}
              />
              {reviewStatus && (
                <div style={{ padding: '10px', borderRadius: '8px', background: '#ecfdf5', color: '#065f46', fontSize: '0.88rem' }}>
                  {reviewStatus}
                </div>
              )}
              <button type="submit" className="btn btn-primary">Submit Review</button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
