import React from 'react';
import { 
  Building2, 
  Phone, 
  Factory,
  MapPin,
  ArrowRight,
  X
} from 'lucide-react';

export default function AboutUsModal({ isOpen, onClose, onOpenEnquiry }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div 
        className="modal-content-card" 
        onClick={(e) => e.stopPropagation()} 
        style={{ maxWidth: '880px', padding: '38px', background: '#FFFFFF', color: 'var(--c-text-primary)' }}
      >
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '24px', borderBottom: '1px solid var(--c-border)', paddingBottom: '18px' }}>
          <div>
            <div className="section-tag" style={{ marginBottom: '8px' }}>
              <Building2 size={14} />
              <span>Official Corporate Profile</span>
            </div>
            <h2 style={{ fontSize: '1.9rem', color: 'var(--c-navy)', margin: 0 }}>
              About SriHarish Cement Works
            </h2>
            <p style={{ color: 'var(--c-blue)', fontSize: '0.94rem', fontWeight: 600, marginTop: '4px' }}>
              Founded & Guided by BS. Kannan • Ambai Main Road, Tenkasi, Tamil Nadu
            </p>
          </div>
          <img
            src="/images/logo/logoforbody.png"
            alt="SriHarish Logo"
            style={{ height: '48px', width: 'auto', objectFit: 'contain' }}
          />
        </div>

        {/* Story Section */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '28px', marginBottom: '28px' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', color: 'var(--c-navy)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Factory size={20} color="#4e3f6e" />
              Our Handcrafted Precasting Heritage
            </h3>
            <p style={{ color: 'var(--c-text-secondary)', fontSize: '0.94rem', lineHeight: 1.7, marginBottom: '12px' }}>
              SriHarish Cement Works was established 5 years ago in Tenkasi with a clear, ambitious mission: delivering permanent, high-strength precast compound walls through professional human craftsmanship and personal quality oversight.
            </p>
            <p style={{ color: 'var(--c-text-secondary)', fontSize: '0.94rem', lineHeight: 1.7 }}>
              Spearheaded and closely monitored by founder <strong>BS. Kannan</strong>, our factory is powered entirely by skilled professional human workers and experienced masons. Every single casting mold, steel cage alignment, and water curing cycle is personally inspected by BS. Kannan on-site to guarantee zero-defect M20 and M25 structural engineering compliance.
            </p>
          </div>

          <div style={{ background: '#F8FAFC', padding: '20px', borderRadius: '16px', border: '1.5px solid var(--c-border)' }}>
            <h4 style={{ fontSize: '0.92rem', color: 'var(--c-navy)', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>
              Key Operational Stats
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--c-text-muted)' }}>Leadership:</span>
                <strong style={{ color: 'var(--c-navy)' }}>BS. Kannan (Founder & MD)</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--c-text-muted)' }}>Facility:</span>
                <strong style={{ color: 'var(--c-navy)' }}>Tenkasi, Tamil Nadu</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--c-text-muted)' }}>Daily Capacity:</span>
                <strong style={{ color: 'var(--c-navy)' }}>800+ Running Ft / Day</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--c-text-muted)' }}>Quality Matrix:</span>
                <strong style={{ color: 'var(--c-success)' }}>M20 / M25 Concrete</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--c-text-muted)' }}>Projects Completed:</span>
                <strong style={{ color: 'var(--c-blue)' }}>50+ Sites Delivered</strong>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Step Manufacturing & Installation Process */}
        <div style={{ marginBottom: '28px' }}>
          <h3 style={{ fontSize: '1.15rem', color: 'var(--c-navy)', marginBottom: '14px' }}>
            Our Precision 4-Step Erection Methodology
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
            <div style={{ background: '#F8FAFC', padding: '16px', borderRadius: '12px', border: '1px solid var(--c-border)' }}>
              <div style={{ color: 'var(--c-blue)', fontWeight: 800, fontSize: '1.2rem', marginBottom: '4px' }}>01</div>
              <h5 style={{ color: 'var(--c-navy)', fontSize: '0.9rem', marginBottom: '6px' }}>Site Survey & Pits</h5>
              <p style={{ color: 'var(--c-text-muted)', fontSize: '0.8rem', lineHeight: 1.45 }}>Mechanical excavation of 3-4ft anchor pits spaced at exact intervals.</p>
            </div>
            <div style={{ background: '#F8FAFC', padding: '16px', borderRadius: '12px', border: '1px solid var(--c-border)' }}>
              <div style={{ color: 'var(--c-blue)', fontWeight: 800, fontSize: '1.2rem', marginBottom: '4px' }}>02</div>
              <h5 style={{ color: 'var(--c-navy)', fontSize: '0.9rem', marginBottom: '6px' }}>Column Erection</h5>
              <p style={{ color: 'var(--c-text-muted)', fontSize: '0.8rem', lineHeight: 1.45 }}>Vertical placement of notched H-pillars plumbed and grouted with concrete.</p>
            </div>
            <div style={{ background: '#F8FAFC', padding: '16px', borderRadius: '12px', border: '1px solid var(--c-border)' }}>
              <div style={{ color: 'var(--c-blue)', fontWeight: 800, fontSize: '1.2rem', marginBottom: '4px' }}>03</div>
              <h5 style={{ color: 'var(--c-navy)', fontSize: '0.9rem', marginBottom: '6px' }}>Slide-In Panels</h5>
              <p style={{ color: 'var(--c-text-muted)', fontSize: '0.8rem', lineHeight: 1.45 }}>Precast reinforced slabs smoothly slid into precision vertical column grooves.</p>
            </div>
            <div style={{ background: '#F8FAFC', padding: '16px', borderRadius: '12px', border: '1px solid var(--c-border)' }}>
              <div style={{ color: 'var(--c-blue)', fontWeight: 800, fontSize: '1.2rem', marginBottom: '4px' }}>04</div>
              <h5 style={{ color: 'var(--c-navy)', fontSize: '0.9rem', marginBottom: '6px' }}>Joint Lock & Handover</h5>
              <p style={{ color: 'var(--c-text-muted)', fontSize: '0.8rem', lineHeight: 1.45 }}>Joint sealing, optional barbed-wire Y-arm fitting, and immediate client handover.</p>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', paddingTop: '18px', borderTop: '1px solid var(--c-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MapPin size={18} color="#0A21C0" />
            <span style={{ fontSize: '0.86rem', color: 'var(--c-text-muted)' }}>
              Plant: 123/ 36D, Kottai Madan Kovil St, Azath Nagar, Tenkasi
            </span>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <a href="tel:8668037036" className="btn btn-secondary" style={{ padding: '10px 18px', fontSize: '0.88rem' }}>
              <Phone size={15} />
              <span>Call BS. Kannan</span>
            </a>
            <button
              className="btn btn-primary"
              style={{ padding: '10px 20px', fontSize: '0.88rem' }}
              onClick={() => {
                onClose();
                onOpenEnquiry();
              }}
            >
              <span>Get Immediate Quote</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
