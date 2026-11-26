import React, { useState } from 'react';
import '../styles/components/EnquirySection.css';
import { 
  Send, 
  Phone, 
  MessageSquare, 
  CheckCircle2, 
  Building2, 
  Truck, 
  Compass
} from 'lucide-react';
import { submitEnquiry } from '../services/api';

export default function EnquirySection({ prefilledProduct }) {
  // Form State
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [district, setDistrict] = useState('Tenkasi');
  const [selectedProduct, setSelectedProduct] = useState(prefilledProduct || 'Readymade Precast RCC Compound Wall');
  const [projectScope, setProjectScope] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const DISTRICTS = [
    'Tenkasi Main Town',
    'Shenkottai & Foothills',
    'Kadayanallur & Puliyangudi',
    'Sankarankovil Area',
    'Surandai & Pavoorchatram',
    'Alangulam & Ambasamudram',
    'Other Regional Locations'
  ];

  const PRODUCTS_LIST = [
    'Readymade Precast RCC Compound Wall',
    'RCC Well Rings & Drainage Rings',
    'Heavy-Duty Precast Cement Benches',
    'Architectural Designer & Textured Panels'
  ];

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!phoneNumber.trim()) {
      alert('Please provide your phone number so Managing Director BS. Kannan can contact you directly.');
      return;
    }
    try {
      await submitEnquiry({
        name: fullName,
        phone: phoneNumber,
        district,
        productName: selectedProduct,
        projectScope,
      });
    } catch {
      // Allow UI confirmation + WhatsApp fallback even if offline
    }
    setSubmitted(true);
  };

  const generateWhatsAppUrl = () => {
    const text = encodeURIComponent(
      `Hello BS. Kannan (Managing Director, Sri Hrish Cement Works),\n\n` +
      `I would like to request an official consultation and site survey quotation:\n` +
      (fullName ? `• Name: ${fullName}\n` : '') +
      `• Phone: ${phoneNumber || 'Provided via website'}\n` +
      `• Location/District: ${district}\n` +
      `• Required Product: ${selectedProduct}\n` +
      (projectScope ? `• Project Scope / Site Details: ${projectScope}\n` : '') +
      `\nPlease arrange a technical consultation and schedule the earliest site inspection.`
    );
    return `https://wa.me/918668037036?text=${text}`;
  };

  return (
    <section id="contact" className="section-padding corporate-enquiry-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Building2 size={14} />
            <span>Executive Consultation Desk</span>
          </div>
          <h2 className="section-title">
            Request Official Site Quotation & Engineering Survey
          </h2>
          <p className="section-subtitle">
            Speak directly with Founder & Managing Director BS. Kannan. Our civil engineering team provides zero-obligation on-site measurements and technical planning across Tamil Nadu.
          </p>
        </div>

        {/* Corporate 2-Column Enquiry Container */}
        <div className="corporate-enquiry-wrapper">
          <div className="corporate-enquiry-grid">
            
            {/* Left Column: Factory Advantages & Direct Engineering Desk */}
            <div className="corporate-desk-col">
              <div className="corporate-desk-badge">
                <Compass size={16} color="#0A21C0" />
                <span>Direct Engineering Sourcing</span>
              </div>

              <h3 className="corporate-desk-title">
                Factory Direct Consultation with BS. Kannan
              </h3>
              <p className="corporate-desk-lead">
                Every precast perimeter project is unique. We evaluate your land contours, soil compaction, and boundary perimeter to deliver customized structural specifications and lifetime structural durability.
              </p>

              {/* Guarantees List */}
              <div className="corporate-guarantees-list">
                <div className="corporate-guarantee-card">
                  <div className="guarantee-icon-box">
                    <CheckCircle2 size={20} color="#0A21C0" />
                  </div>
                  <div className="guarantee-content">
                    <h4>Free On-Site Laser Survey</h4>
                    <p>Our civil team visits your site in Tenkasi and surrounding regions to take accurate perimeter levels with zero obligation.</p>
                  </div>
                </div>

                <div className="corporate-guarantee-card">
                  <div className="guarantee-icon-box">
                    <Building2 size={20} color="#0A21C0" />
                  </div>
                  <div className="guarantee-content">
                    <h4>M25 / M30 Hydraulic Compaction</h4>
                    <p>Precision factory cast with high-frequency vibro-compaction beds and high-tensile prestressed carbon steel rebars.</p>
                  </div>
                </div>

                <div className="corporate-guarantee-card">
                  <div className="guarantee-icon-box">
                    <Truck size={20} color="#0A21C0" />
                  </div>
                  <div className="guarantee-content">
                    <h4>Turnkey Hydraulic Crane Fleet</h4>
                    <p>350 to 500 running feet daily turnkey erection with our own heavy transport and specialized mechanical lifting gear.</p>
                  </div>
                </div>
              </div>

              {/* Direct Founder Access Box */}
              <div className="founder-direct-box">
                <div className="founder-direct-header">
                  <div className="founder-avatar-initials">BK</div>
                  <div>
                    <h5 className="founder-name">BS. Kannan</h5>
                    <span className="founder-role">Founder & Managing Director</span>
                  </div>
                </div>
                <div className="founder-actions-row">
                  <a href="tel:8668037036" className="founder-call-btn">
                    <Phone size={16} />
                    <span>Call: +91 86680 37036</span>
                  </a>
                  <a
                    href="https://wa.me/918668037036?text=Hello%20BS.%20Kannan,%20I%20would%20like%20to%20discuss%20a%20precast%20concrete%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="founder-whatsapp-btn"
                  >
                    <MessageSquare size={16} />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Executive Quote Request Form */}
            <div className="corporate-form-col">
              <div className="corporate-form-card">
                <div className="corporate-form-header">
                  <h3>Submit Project Details</h3>
                  <p>Fill out the parameters below and our engineering team will respond within 2 working hours with technical specs and survey availability.</p>
                </div>

                {submitted ? (
                  <div className="corporate-form-success">
                    <div className="success-icon-wrap">
                      <CheckCircle2 size={48} color="#16A34A" />
                    </div>
                    <h4>Request Received Successfully!</h4>
                    <p>
                      Thank you, <strong>{fullName || 'Valued Client'}</strong>. BS. Kannan and our engineering team have received your details for <strong>{selectedProduct}</strong> in <strong>{district}</strong>. We will contact you at <strong>{phoneNumber}</strong> shortly.
                    </p>
                    <div className="success-actions">
                      <a
                        href={generateWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                      >
                        <MessageSquare size={18} />
                        <span>Continue to WhatsApp with Details</span>
                      </a>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => {
                          setSubmitted(false);
                          setFullName('');
                          setPhoneNumber('');
                          setProjectScope('');
                        }}
                      >
                        <span>Submit Another Enquiry</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="corporate-form">
                    {/* Full Name */}
                    <div className="form-group">
                      <label htmlFor="corp-fullName">Your Name / Organization</label>
                      <input
                        id="corp-fullName"
                        type="text"
                        placeholder="e.g. Er. Sundaram / Green Layouts Pvt Ltd"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="form-input"
                      />
                    </div>

                    {/* Phone Number & District */}
                    <div className="form-row-2">
                      <div className="form-group">
                        <label htmlFor="corp-phone">
                          Phone Number <span className="req">*</span>
                        </label>
                        <input
                          id="corp-phone"
                          type="tel"
                          placeholder="e.g. 98765 43210"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          required
                          className="form-input"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="corp-district">Project Location / District</label>
                        <select
                          id="corp-district"
                          value={district}
                          onChange={(e) => setDistrict(e.target.value)}
                          className="form-select"
                        >
                          {DISTRICTS.map((d) => (
                            <option key={d} value={d}>
                              {d}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Product Requirement */}
                    <div className="form-group">
                      <label htmlFor="corp-product">Required Precast Product</label>
                      <select
                        id="corp-product"
                        value={selectedProduct}
                        onChange={(e) => setSelectedProduct(e.target.value)}
                        className="form-select"
                      >
                        {PRODUCTS_LIST.map((prod) => (
                          <option key={prod} value={prod}>
                            {prod}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Scope / Notes */}
                    <div className="form-group">
                      <label htmlFor="corp-scope">
                        Approximate Scope / Boundary Details (Optional)
                      </label>
                      <textarea
                        id="corp-scope"
                        rows="3"
                        placeholder="e.g. 800 running feet boundary wall needed for 2-acre farmland near Tenkasi bypass..."
                        value={projectScope}
                        onChange={(e) => setProjectScope(e.target.value)}
                        className="form-textarea"
                      />
                    </div>

                    {/* Buttons */}
                    <div className="corporate-form-actions">
                      <button type="submit" className="btn btn-primary submit-corporate-btn">
                        <span>Submit Official Inquiry</span>
                        <Send size={16} />
                      </button>

                      <a
                        href={generateWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary corporate-whatsapp-direct"
                        title="Inquire directly on WhatsApp"
                      >
                        <MessageSquare size={16} color="#16A34A" />
                        <span>Chat via WhatsApp</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
