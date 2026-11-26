import React, { useState } from 'react';
import '../styles/components/BrochureModal.css';
import { 
  FileText, 
  Download, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Layers, 
  CheckCircle2, 
  Printer, 
  MessageSquare, 
  X,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { apiUrl, submitBrochureLead } from '../services/api';

export default function BrochureModal({ isOpen, onClose }) {
  // Step: 'form' | 'success'
  const [step, setStep] = useState('form');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    product: 'Readymade Precast RCC Compound Wall',
    location: '',
    boundaryLength: '500 - 1,500 Running Feet',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showTechnicalSpecs, setShowTechnicalSpecs] = useState(false);
  const [brochurePdfUrl, setBrochurePdfUrl] = useState('/api/public/brochure/default-pdf');

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your full name';
    }
    const cleanPhone = formData.phone.replace(/[\s-]/g, '');
    if (!cleanPhone) {
      newErrors.phone = 'Please enter your phone number';
    } else if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      newErrors.phone = 'Please enter a valid 10-digit Indian mobile number';
    }
    if (formData.email.trim() && !/\S+@\S+\.\S+/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Save lead to localStorage AND sync to CRM backend
    try {
      const existingLeads = JSON.parse(localStorage.getItem('sh_brochure_leads') || '[]');
      existingLeads.push({
        ...formData,
        date: new Date().toISOString(),
      });
      localStorage.setItem('sh_brochure_leads', JSON.stringify(existingLeads));
    } catch {
      // Storage fallback
    }

    try {
      const res = await submitBrochureLead(formData);
      if (res?.brochureUrl) {
        setBrochurePdfUrl(res.brochureUrl);
      }
    } catch {
      // Offline fallback keeps working
    }

    setIsSubmitting(false);
    setStep('success');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleWhatsAppChat = () => {
    const msg = encodeURIComponent(
      `Hello BS. Kannan, I am ${formData.name || 'interested client'}. I just downloaded the brochure for ${formData.product} (Location: ${formData.location || 'Tamil Nadu'}). Please share quotation and installation details.`
    );
    window.open(`https://wa.me/918668037036?text=${msg}`, '_blank');
  };

  const handleResetAndClose = () => {
    setStep('form');
    setShowTechnicalSpecs(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleResetAndClose}>
      <div 
        className="modal-content-card brochure-modal-card" 
        onClick={(e) => e.stopPropagation()} 
      >
        {/* Close Button */}
        <button 
          className="modal-close-btn" 
          onClick={handleResetAndClose} 
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div className="brochure-modal-header">
          <div className="brochure-badge-row">
            <span className="brochure-kicker-pill">
              <FileText size={14} />
              <span>Official 2026 Product Brochure & Price Guide</span>
            </span>
          </div>

          <h2 className="brochure-modal-title">
            {step === 'form' 
              ? 'Download Sri Hrish Precast Catalog' 
              : 'Brochure Ready for Download!'}
          </h2>
          <p className="brochure-modal-subtitle">
            {step === 'form'
              ? 'Please provide your details below to instantly download technical specifications and factory-direct pricing.'
              : `Thank you, ${formData.name}! Your official technical catalog and pricing guide is ready.`}
          </p>
        </div>

        {/* STEP 1: CLIENT DETAILS LEAD FORM */}
        {step === 'form' && (
          <form className="brochure-lead-form" onSubmit={handleSubmit} noValidate>
            <div className="brochure-form-grid">
              {/* Full Name */}
              <div className="brochure-form-group">
                <label className="brochure-form-label" htmlFor="brochure-name">
                  <User size={15} />
                  <span>Full Name *</span>
                </label>
                <input
                  type="text"
                  id="brochure-name"
                  name="name"
                  className={`brochure-form-input ${errors.name ? 'has-error' : ''}`}
                  placeholder="e.g. BS. Kannan / Rajesh Kumar"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                {errors.name && <span className="brochure-field-error">{errors.name}</span>}
              </div>

              {/* Phone Number */}
              <div className="brochure-form-group">
                <label className="brochure-form-label" htmlFor="brochure-phone">
                  <Phone size={15} />
                  <span>Phone Number *</span>
                </label>
                <div className="brochure-phone-input-wrap">
                  <span className="brochure-phone-prefix">+91</span>
                  <input
                    type="tel"
                    id="brochure-phone"
                    name="phone"
                    className={`brochure-form-input ${errors.phone ? 'has-error' : ''}`}
                    placeholder="98765 43210"
                    maxLength={10}
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
                {errors.phone && <span className="brochure-field-error">{errors.phone}</span>}
              </div>

              {/* Email Address */}
              <div className="brochure-form-group">
                <label className="brochure-form-label" htmlFor="brochure-email">
                  <Mail size={15} />
                  <span>Email Address (Optional)</span>
                </label>
                <input
                  type="email"
                  id="brochure-email"
                  name="email"
                  className={`brochure-form-input ${errors.email ? 'has-error' : ''}`}
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && <span className="brochure-field-error">{errors.email}</span>}
              </div>

              {/* Product Requirement */}
              <div className="brochure-form-group">
                <label className="brochure-form-label" htmlFor="brochure-product">
                  <Layers size={15} />
                  <span>Product of Interest</span>
                </label>
                <select
                  id="brochure-product"
                  name="product"
                  className="brochure-form-select"
                  value={formData.product}
                  onChange={handleChange}
                >
                  <option value="Readymade Precast RCC Compound Wall">Readymade Precast RCC Compound Wall</option>
                  <option value="RCC Well Rings & Septic Tank Drainage Rings">RCC Well Rings & Septic Tank Drainage Rings</option>
                  <option value="Heavy-Duty Precast Cement Park Benches">Heavy-Duty Precast Cement Park Benches</option>
                  <option value="Architectural Designer & Textured Cement Panels">Architectural Designer & Textured Cement Panels</option>
                  <option value="Complete Product Catalog / Multiple Products">Complete Product Catalog / Multiple Products</option>
                </select>
              </div>

              {/* Site Location */}
              <div className="brochure-form-group">
                <label className="brochure-form-label" htmlFor="brochure-location">
                  <MapPin size={15} />
                  <span>Project Site / City</span>
                </label>
                <input
                  type="text"
                  id="brochure-location"
                  name="location"
                  className="brochure-form-input"
                  placeholder="e.g. Tenkasi, Tirunelveli, Madurai, etc."
                  value={formData.location}
                  onChange={handleChange}
                />
              </div>

              {/* Boundary Length Selector */}
              <div className="brochure-form-group">
                <label className="brochure-form-label" htmlFor="brochure-length">
                  <ShieldCheck size={15} />
                  <span>Estimated Project Size</span>
                </label>
                <select
                  id="brochure-length"
                  name="boundaryLength"
                  className="brochure-form-select"
                  value={formData.boundaryLength}
                  onChange={handleChange}
                >
                  <option value="Below 500 Running Feet">Below 500 Running Feet</option>
                  <option value="500 - 1,500 Running Feet">500 - 1,500 Running Feet (Standard Plot)</option>
                  <option value="1,500 - 3,500 Running Feet">1,500 - 3,500 Running Feet (Farmland/Factory)</option>
                  <option value="Above 3,500 Running Feet">Above 3,500 Running Feet (Large Layout)</option>
                  <option value="Need Free On-Site Land Survey">Need Free On-Site Land Survey First</option>
                </select>
              </div>
            </div>

            {/* Privacy & Trust Assurance */}
            <div className="brochure-trust-note">
              <ShieldCheck size={16} color="#059669" />
              <span>Direct factory pricing with zero spam. BS. Kannan directly verifies all requests.</span>
            </div>

            {/* Submit Button */}
            <div className="brochure-actions-row">
              <button
                type="submit"
                className="btn btn-primary brochure-submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span>Generating Brochure...</span>
                ) : (
                  <>
                    <Download size={18} />
                    <span>Download Official Brochure Now</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: DOWNLOAD SUCCESS & WHATSAPP ACTION */}
        {step === 'success' && (
          <div className="brochure-success-stage">
            <div className="brochure-success-icon-wrap">
              <CheckCircle2 size={54} color="#10B981" />
            </div>

            <div className="brochure-success-details">
              <h3>Catalog & Technical Matrix Ready</h3>
              <p>
                Your brochure has been generated for <strong>{formData.name}</strong> ({formData.phone}).
                If the print/save prompt did not appear automatically, click below to save as PDF.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="brochure-success-actions">
              <a
                className="btn btn-primary brochure-action-btn"
                href={apiUrl(brochurePdfUrl)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={18} />
                <span>Download Official PDF Catalog</span>
              </a>

              <button
                className="btn btn-secondary brochure-action-btn"
                onClick={handlePrint}
              >
                <Printer size={18} />
                <span>Print Summary</span>
              </button>

              <button
                className="btn brochure-whatsapp-btn"
                onClick={handleWhatsAppChat}
              >
                <MessageSquare size={18} />
                <span>Get Instant Quote on WhatsApp</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary brochure-specs-toggle-btn"
                onClick={() => setShowTechnicalSpecs(!showTechnicalSpecs)}
              >
                <FileText size={16} />
                <span>{showTechnicalSpecs ? 'Hide Technical Table' : 'View Technical Specifications Table'}</span>
              </button>
            </div>

            {/* Technical Specifications Preview Table */}
            {showTechnicalSpecs && (
              <div className="brochure-specs-table-wrap">
                <h4 className="brochure-table-title">Certified M20/M25 Precast Specifications</h4>
                <table className="brochure-specs-table">
                  <thead>
                    <tr>
                      <th>Component</th>
                      <th>Dimensions / Grade</th>
                      <th>Reinforcement</th>
                      <th>Application</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>RCC Precast Panel</strong></td>
                      <td>7ft Length x 1ft Height x 50/65mm</td>
                      <td>4mm / 6mm Carbon Rebars</td>
                      <td>Commercial & Residential</td>
                    </tr>
                    <tr>
                      <td><strong>Notched H-Column</strong></td>
                      <td>150mm x 150mm (Heights to 14ft)</td>
                      <td>4 Nos 8mm/10mm TMT</td>
                      <td>Ground Foundation</td>
                    </tr>
                    <tr>
                      <td><strong>Textured Designer Panel</strong></td>
                      <td>Molded Brick / Integral Stone</td>
                      <td>High Tensile Steel Mesh</td>
                      <td>Gated Layouts & Villas</td>
                    </tr>
                    <tr>
                      <td><strong>Heavy Well & Septic Ring</strong></td>
                      <td>3ft to 5ft Diameter x 1ft Height</td>
                      <td>Reinforced Concrete Ring</td>
                      <td>Farms & Drainage Wells</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
