import React from 'react';
import { 
  Printer, 
  FileText,
  CheckCircle2,
  X
} from 'lucide-react';

export default function BrochureModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div 
        className="modal-content-card" 
        onClick={(e) => e.stopPropagation()} 
        style={{ maxWidth: '840px', padding: '36px', background: '#FFFFFF', color: 'var(--c-text-primary)' }}
      >
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {/* Brochure Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', borderBottom: '2px solid var(--c-border)', paddingBottom: '18px', marginBottom: '22px' }}>
          <div>
            <div className="section-tag" style={{ marginBottom: '8px' }}>
              <FileText size={14} />
              <span>Official 2026 Product Brochure</span>
            </div>
            <h2 style={{ fontSize: '1.8rem', color: 'var(--c-navy)', margin: 0 }}>
              SriHarish Cement Works
            </h2>
            <p style={{ color: 'var(--c-blue)', fontSize: '0.92rem', marginTop: '4px', fontWeight: 600 }}>
              High-Strength Precast RCC Compound Walls & Solutions • Founder: BS. Kannan
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <img
              src="/images/logo/logoforbody.png"
              alt="SriHarish Logo"
              style={{ height: '46px', width: 'auto', objectFit: 'contain' }}
            />
            <button
              className="btn btn-primary"
              onClick={handlePrint}
              style={{ padding: '9px 18px', fontSize: '0.86rem' }}
            >
              <Printer size={16} />
              <span>Print / Save as PDF</span>
            </button>
          </div>
        </div>

        {/* Brochure Core Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          {/* Executive Overview */}
          <div style={{ background: '#F8FAFC', padding: '18px 22px', borderRadius: '14px', border: '1.5px solid var(--c-border)' }}>
            <h4 style={{ fontSize: '0.98rem', color: 'var(--c-navy)', marginBottom: '8px', fontWeight: 700 }}>
              Executive Product Portfolio Summary
            </h4>
            <p style={{ color: 'var(--c-text-secondary)', fontSize: '0.9rem', lineHeight: 1.65 }}>
              SriHarish Cement Works manufactures certified M20 and M25 precast RCC compound walls using precision steel vibrator molds and high-tensile carbon steel reinforcement bars. Our modular boundary systems provide permanent boundary protection for factories, warehouses, agricultural acreages, gated residential townships, and highway infrastructure with 40% time and cost savings.
            </p>
          </div>

          {/* Technical Specifications Table */}
          <div>
            <h4 style={{ fontSize: '1.05rem', color: 'var(--c-navy)', marginBottom: '12px', fontWeight: 700 }}>
              Technical Specifications & Matrix
            </h4>
            <div style={{ overflowX: 'auto', border: '1px solid var(--c-border)', borderRadius: '12px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem', textAlign: 'left' }}>
                <thead>
                  <tr style={{ background: '#F1F5F9', borderBottom: '1.5px solid var(--c-border)' }}>
                    <th style={{ padding: '12px 14px', color: 'var(--c-navy)' }}>Component</th>
                    <th style={{ padding: '12px 14px', color: 'var(--c-navy)' }}>Dimensions / Grade</th>
                    <th style={{ padding: '12px 14px', color: 'var(--c-navy)' }}>Reinforcement</th>
                    <th style={{ padding: '12px 14px', color: 'var(--c-navy)' }}>Application</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--c-border)' }}>
                    <td style={{ padding: '11px 14px', color: 'var(--c-navy)', fontWeight: 700 }}>RCC Precast Panel</td>
                    <td style={{ padding: '11px 14px', color: 'var(--c-text-secondary)' }}>7ft Length x 1ft Height x 50/65mm</td>
                    <td style={{ padding: '11px 14px', color: 'var(--c-blue)', fontWeight: 600 }}>4mm / 6mm High Tensile Steel</td>
                    <td style={{ padding: '11px 14px', color: 'var(--c-text-muted)' }}>Commercial & Residential</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--c-border)' }}>
                    <td style={{ padding: '11px 14px', color: 'var(--c-navy)', fontWeight: 700 }}>Notched H-Column</td>
                    <td style={{ padding: '11px 14px', color: 'var(--c-text-secondary)' }}>150mm x 150mm (Heights up to 14ft)</td>
                    <td style={{ padding: '11px 14px', color: 'var(--c-blue)', fontWeight: 600 }}>4 Nos 8mm/10mm TMT Bars</td>
                    <td style={{ padding: '11px 14px', color: 'var(--c-text-muted)' }}>Ground Anchorage Foundation</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--c-border)' }}>
                    <td style={{ padding: '11px 14px', color: 'var(--c-navy)', fontWeight: 700 }}>Textured Brick Panel</td>
                    <td style={{ padding: '11px 14px', color: 'var(--c-text-secondary)' }}>Molded Brick Texture / Integral Color</td>
                    <td style={{ padding: '11px 14px', color: 'var(--c-blue)', fontWeight: 600 }}>High Tensile Carbon Rebars</td>
                    <td style={{ padding: '11px 14px', color: 'var(--c-text-muted)' }}>Gated Layouts & Villas</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '11px 14px', color: 'var(--c-navy)', fontWeight: 700 }}>Industrial High Security</td>
                    <td style={{ padding: '11px 14px', color: 'var(--c-text-secondary)' }}>Heights up to 10ft + Barbed Y-Arm</td>
                    <td style={{ padding: '11px 14px', color: 'var(--c-blue)', fontWeight: 600 }}>Heavy Structural Mesh</td>
                    <td style={{ padding: '11px 14px', color: 'var(--c-text-muted)' }}>Highways, Ports, Substations</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Key Benefits Checklist */}
          <div>
            <h4 style={{ fontSize: '1.05rem', color: 'var(--c-navy)', marginBottom: '12px', fontWeight: 700 }}>
              Why Clients Choose SriHarish Precast Systems
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '0.86rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--c-text-secondary)' }}>
                <CheckCircle2 size={16} color="#059669" />
                <span>M20 / M25 High Structural Concrete</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--c-text-secondary)' }}>
                <CheckCircle2 size={16} color="#059669" />
                <span>Zero Paint Fading ("No Fainting")</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--c-text-secondary)' }}>
                <CheckCircle2 size={16} color="#059669" />
                <span>Installed in Days (Not Months)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--c-text-secondary)' }}>
                <CheckCircle2 size={16} color="#059669" />
                <span>35% - 40% Lower Project Cost</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--c-text-secondary)' }}>
                <CheckCircle2 size={16} color="#059669" />
                <span>Pest, Termite & Fire Proof</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--c-text-secondary)' }}>
                <CheckCircle2 size={16} color="#059669" />
                <span>100% Relocatable & Reusable</span>
              </div>
            </div>
          </div>

          {/* Official Contact Footnote */}
          <div style={{ background: '#F1F5F9', padding: '16px 20px', borderRadius: '12px', border: '1px solid var(--c-border)', fontSize: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <strong style={{ color: 'var(--c-navy)' }}>SriHarish Cement Works</strong><br />
                <span style={{ color: 'var(--c-text-muted)' }}>123/ 36D, Kottai Madan Kovil Street, Vivekananthar Colony, Azath Nagar, Tenkasi - 627811, Ambai Main road.</span>
              </div>
              <div>
                <strong style={{ color: 'var(--c-navy)' }}>Direct Founder Helpline:</strong><br />
                <span style={{ color: 'var(--c-blue)', fontWeight: 700 }}>866 803 7036 | 84893 33976</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
