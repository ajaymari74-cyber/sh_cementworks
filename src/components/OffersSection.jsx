import React, { useState } from 'react';
import { Tag, ArrowRight, Sparkles, Copy, Check } from 'lucide-react';
import '../styles/components/OffersSection.css';

/**
 * Displays ONLY when active offers exist in the database (managed by Admin CRM).
 * Zero default/hardcoded offers. Hides cleanly when database has 0 active offers.
 */
export default function OffersSection({ offers = [], onApplyOffer }) {
  const [copiedCode, setCopiedCode] = useState('');
  const activeOffers = (offers || []).filter((o) => o.isActive);
  if (!activeOffers.length) return null;

  const handleCopy = (code) => {
    try {
      navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(''), 2000);
    } catch {
      // Clipboard fallback
    }
  };

  return (
    <section id="offers" className="offers-showcase-section" aria-label="Active Factory Offers">
      <div className="container">
        <div className="offers-header-row">
          <div>
            <div className="section-tag">
              <Sparkles size={14} />
              <span>Verified Factory Offers</span>
            </div>
            <h2 className="section-title" style={{ textAlign: 'left', margin: '8px 0 6px' }}>
              Active Direct-Yard Promotions
            </h2>
            <p className="section-subtitle" style={{ textAlign: 'left', margin: 0 }}>
              Live discounts published by Sri Hrish Cement Works. Apply any active code at online checkout.
            </p>
          </div>
        </div>

        <div className="offers-showcase-grid">
          {activeOffers.map((offer) => (
            <div key={offer.id} className="offer-promo-card">
              <div>
                <div className="offer-badge-row">
                  <button
                    type="button"
                    className="offer-code-pill"
                    onClick={() => handleCopy(offer.code)}
                    title="Click to copy promo code"
                    style={{ cursor: 'pointer' }}
                  >
                    <Tag size={13} />
                    <span>{offer.code}</span>
                    {copiedCode === offer.code ? <Check size={13} color="#059669" /> : <Copy size={12} />}
                  </button>
                  <span className="offer-discount-val">
                    {offer.discountType === 'PERCENT'
                      ? `${offer.discountValue}% OFF`
                      : `₹${Number(offer.discountValue).toLocaleString('en-IN')} OFF`}
                  </span>
                </div>
                <h3 className="offer-card-title">{offer.title}</h3>
                <p className="offer-card-desc">{offer.bannerText}</p>
              </div>

              <div className="offer-card-footer">
                <span className="offer-min-note">
                  {offer.minOrderAmount > 0
                    ? `Min order: ₹${Number(offer.minOrderAmount).toLocaleString('en-IN')}`
                    : 'Valid on all online orders'}
                </span>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onApplyOffer && onApplyOffer(offer.code)}
                >
                  <span>Apply at Checkout</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
