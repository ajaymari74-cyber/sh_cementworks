import React, { useState } from 'react';
import EnquirySection from '../components/EnquirySection';
import { 
  Phone, 
  MapPin, 
  Clock, 
  MessageSquare, 
  HelpCircle, 
  ChevronDown,
  Navigation
} from 'lucide-react';

export default function ContactPage({ onNavigate, prefilledProduct }) {
  const [openFaq, setOpenFaq] = useState(0);

  const FAQS = [
    {
      q: 'How fast can a precast compound wall be installed on my plot?',
      a: 'A standard Sri Harish Precasting installation crew erects between 350 to 500 running feet of compound wall per day. For example, a typical 2,000 sq.ft. residential plot perimeter (approx. 180 running feet) is fully completed in less than one working day!'
    },
    {
      q: 'Does a precast concrete wall require plastering or annual painting?',
      a: 'No plastering or painting is ever required! Our panels and columns are manufactured using high-frequency vibration compaction, creating an ultra-smooth, non-porous concrete surface that is immune to efflorescence, moss, rainwater penetration, and weathering.'
    },
    {
      q: 'Can the precast compound wall be dismantled and reinstalled if I buy adjacent land?',
      a: 'Yes, 100%! One of the greatest advantages of our modular tongue-and-groove slide-in system is that panels and columns can be cleanly lifted, transported, and re-erected at your new boundary with zero material waste.'
    },
    {
      q: 'Do you deliver and erect compound walls across all districts in Tamil Nadu?',
      a: 'Yes, we operate our own fleet of specialized hydraulic crane trucks and mobile erection teams covering Tenkasi, Tirunelveli, Tuticorin, Madurai, Virudhunagar, Kanyakumari, Ramanathapuram, Theni, Dindigul, and the Kerala border regions.'
    },
    {
      q: 'What type of foundation and ground preparation is required?',
      a: 'Our engineering crew handles all pit excavations. We excavate foundation holes 3ft to 4ft deep at 7ft intervals, plumb the vertical notched columns, and anchor them with M20 grade concrete footing. The panels then slide securely between the vertical channels.'
    },
    {
      q: 'How do I get an exact quotation and site estimate?',
      a: 'You can submit the official enquiry form on this page, call founder BS. Kannan directly at 86680 37036, or message us on WhatsApp. We provide zero-obligation, free on-site engineering surveys where our team visits your land with laser levels to take exact perimeter measurements.'
    }
  ];

  return (
    <div className="contact-page-view">
      {/* 1. Page Hero Banner with Breadcrumbs */}
      <section className="page-hero-banner">
        <div className="container">
          <div className="page-breadcrumb">
            <span onClick={() => onNavigate('home')} className="crumb-link">Home</span>
            <span className="crumb-sep">/</span>
            <span className="crumb-current">Contact Us</span>
          </div>
          <h1 className="page-hero-title">
            Contact Sri Harish Cement Works & Factory Yard
          </h1>
          <p className="page-hero-subtitle">
            Get in touch directly with Managing Director BS. Kannan and our engineering team for instant quotations, site survey bookings, or technical precast consultations.
          </p>
        </div>
      </section>

      {/* 2. Direct Contact Cards Grid */}
      <section className="section-padding contact-cards-section">
        <div className="container">
          <div className="contact-info-cards-grid">
            {/* Card 1: Direct Phone */}
            <div className="contact-card">
              <div className="contact-card-icon phone-icon">
                <Phone size={26} color="#0A21C0" />
              </div>
              <h4 className="contact-card-title">Direct Calling</h4>
              <p className="contact-card-desc">Speak directly with BS. Kannan for technical consultation & project scheduling</p>
              <div className="contact-card-links">
                <a href="tel:8668037036" className="contact-link highlight">
                  +91 86680 37036
                </a>
                <a href="tel:9486237036" className="contact-link">
                  +91 94862 37036
                </a>
              </div>
            </div>

            {/* Card 2: Instant WhatsApp */}
            <div className="contact-card">
              <div className="contact-card-icon whatsapp-icon">
                <MessageSquare size={26} color="#16A34A" />
              </div>
              <h4 className="contact-card-title">WhatsApp Consultation</h4>
              <p className="contact-card-desc">Send your plot sketches or boundary measurements for a fast estimate</p>
              <div className="contact-card-links">
                <a
                  href="https://wa.me/918668037036?text=Hello%20BS.%20Kannan,%20I%20am%20contacting%20you%20from%20your%20website%20for%20a%20precast%20compound%20wall%20quote."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link whatsapp-text"
                >
                  Chat: +91 86680 37036
                </a>
                <span className="contact-sub-badge">Online & Quick Reply</span>
              </div>
            </div>

            {/* Card 3: Factory Location */}
            <div className="contact-card">
              <div className="contact-card-icon location-icon">
                <MapPin size={26} color="#0A21C0" />
              </div>
              <h4 className="contact-card-title">Tenkasi Factory Yard</h4>
              <p className="contact-card-desc">Main casting plant, prestressing beds & central dispatch yard</p>
              <address className="contact-address-text">
                Shencottai Road, Tenkasi Industrial Corridor,<br />
                Tenkasi District, Tamil Nadu — 627811
              </address>
            </div>

            {/* Card 4: Working Hours */}
            <div className="contact-card">
              <div className="contact-card-icon hours-icon">
                <Clock size={26} color="#0A21C0" />
              </div>
              <h4 className="contact-card-title">Factory Operating Hours</h4>
              <p className="contact-card-desc">Yard visits, loading, dispatch & client consultations</p>
              <div className="contact-hours-list">
                <div className="hour-row">
                  <span>Mon – Sat:</span>
                  <strong>8:00 AM – 7:30 PM</strong>
                </div>
                <div className="hour-row">
                  <span>Sunday:</span>
                  <strong>9:00 AM – 2:00 PM (By Appt.)</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Official Enquiry Form & Interactive Cost Calculator */}
      <EnquirySection prefilledProduct={prefilledProduct} />

      {/* 4. Google Maps & Driving Directions */}
      <section className="section-padding contact-map-section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">
              <Navigation size={14} />
              <span>Plant Directions</span>
            </div>
            <h2 className="section-title">
              Visit Our Factory in Tenkasi
            </h2>
            <p className="section-subtitle">
              Located on the major industrial highway corridor in Tenkasi with direct accessibility for heavy trailers and visitor parking.
            </p>
          </div>

          <div className="map-embed-wrapper">
            <div className="map-responsive-frame">
              <iframe
                title="Sri Harish Cement Works Tenkasi Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63133.40742188172!2d77.26252156828552!3d8.961022204780826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0429c0f5f7f3cb%3A0x67db23a54b41ad77!2sTenkasi%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1714000000000!5m2!1sen!2sin"
                width="100%"
                height="420"
                style={{ border: 0, borderRadius: '16px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            
            <div className="map-directions-bar">
              <div className="map-directions-info">
                <strong>Sri Harish Cement Works & Precasting Yard</strong>
                <span>Tenkasi Industrial Belt, Tamil Nadu 627811</span>
              </div>
              <a
                href="https://maps.google.com/?q=Tenkasi,Tamil+Nadu"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Navigation size={16} />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Frequently Asked Questions (FAQ Accordion) */}
      <section className="section-padding contact-faq-section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">
              <HelpCircle size={14} />
              <span>Customer Inquiries</span>
            </div>
            <h2 className="section-title">
              Frequently Asked Questions
            </h2>
            <p className="section-subtitle">
              Everything you need to know about our precast concrete boundary systems, site preparation, and project execution.
            </p>
          </div>

          <div className="faq-accordion-container">
            {FAQS.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className={`faq-accordion-item ${isOpen ? 'active' : ''}`}
                >
                  <button
                    className="faq-question-btn"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span className="faq-question-text">{item.q}</span>
                    <ChevronDown
                      size={20}
                      className={`faq-chevron ${isOpen ? 'rotated' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="faq-answer-panel">
                      <p>{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
