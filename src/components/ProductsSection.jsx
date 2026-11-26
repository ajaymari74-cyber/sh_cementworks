import React, { useState } from 'react';
import '../styles/components/ProductsSection.css';
import { 
  Layers, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Info, 
  Sparkles, 
  X, 
  MessageSquare, 
  Ruler,
  Award
} from 'lucide-react';

const PRODUCTS = [
  {
    id: 'readymade-compound-wall',
    title: 'Readymade Precast RCC Compound Wall',
    category: 'walls',
    categoryLabel: 'Compound Walls',
    menuTag: "Best Seller • Direct Factory",
    grade: 'M25 / M30 High Compaction',
    specBadge: 'Certified IS Standards',
    quoteType: 'Custom Site Quotation',
    image: '/images/products/readymade compound wall.webp',
    fallbackImage: '/images/products/readymade compound wall.png',
    subtitle: 'Tongue-and-groove interlocking precast panels with high-tensile carbon steel rebars',
    desc: 'Engineered high-density RCC compound walls manufactured using high-speed vibratory compaction and premium M25/M30 grade concrete. Completely eliminates bricklaying, curing delays, and mortar plastering. Erects 350-500 running feet per day with guaranteed 50+ years life.',
    specs: [
      { name: 'Standard Heights', val: '5ft, 6ft, 7ft, 8ft, 10ft' },
      { name: 'Panel Thickness', val: '50mm, 60mm & 75mm' },
      { name: 'Steel Reinforcement', val: '4mm / 6mm Carbon Prestressed Steel' },
      { name: 'Installation Speed', val: '350 - 500 Running Ft / Day' },
      { name: 'Concrete Grade', val: 'M25 / M30 Hydraulic Mix' },
      { name: 'Durability', val: '50+ Years (Zero Plastering)' }
    ],
    features: [
      '4x Faster than Traditional Brick Walls',
      '100% Relocatable, Dismantlable & Reusable',
      'Completely Waterproof, Weed & Termite Immune',
      'Zero Plastering, Painting or Annual Maintenance'
    ],
    highlightSpecs: ['Heights: 5ft - 10ft', 'Steel: 4-6mm Carbon', 'Speed: 400 Ft/Day', '50+ Yrs Life']
  },
  {
    id: 'rcc-rings',
    title: 'RCC Well Rings & Septic Tank Drainage Rings',
    category: 'rings',
    categoryLabel: 'RRC Rings & Drainage',
    menuTag: 'Heavy Civil Infrastructure',
    grade: 'M30 Reinforced Spun Concrete',
    specBadge: 'Hydraulic Compacted',
    quoteType: 'Custom Size Quotation',
    image: '/images/products/rrc rings.webp',
    fallbackImage: '/images/products/rrc rings.png',
    subtitle: 'Dual spiral reinforced spun concrete well rings, soak pits & septic tank liners',
    desc: 'Heavy-duty circular precast rings designed for deep agricultural well sinking, groundwater recharge pits, septic tank digestion chambers, and civil storm drainage. Cast with dense hydraulic concrete to resist soil compaction and hydrostatic pressure.',
    specs: [
      { name: 'Diameter Sizes', val: '2.5ft, 3ft, 4ft, 5ft, 6ft Internal Diameter' },
      { name: 'Wall Thickness', val: '75mm to 100mm Solid Rim' },
      { name: 'Height per Ring', val: '1ft to 1.5ft Interlocking Collar' },
      { name: 'Steel Cage', val: 'Welded Spiral Carbon Steel Rebar' },
      { name: 'Concrete Grade', val: 'M30 Hydraulic-Grade Concrete' },
      { name: 'Compressive Load', val: '> 35 N/mm² Heavy Earth Rated' }
    ],
    features: [
      'High Hydrostatic & Deep Ground Pressure Rated',
      'Interlocking Leak-Proof Rim Collar System',
      'Immune to Soil Acidity, Sulfates & Ground Moisture',
      'Instant Crane or Manual Sinking Ready'
    ],
    highlightSpecs: ['Dia: 2.5ft - 6ft', 'Wall: 75-100mm', 'M30 Spun Concrete', 'Spiral Cage Steel']
  },
  {
    id: 'cement-benches',
    title: 'Heavy-Duty Precast Cement Park Benches',
    category: 'benches',
    categoryLabel: 'Cement Benches',
    menuTag: 'Architectural Seating',
    grade: 'M30 Polymer-Infused Concrete',
    specBadge: 'Vandal-Proof 180kg+',
    quoteType: 'Bulk Delivery Quotation',
    image: '/images/products/cement benches.webp',
    fallbackImage: '/images/products/cement benches.png',
    subtitle: 'Ergonomic reinforced concrete seating for parks, institutions, gardens & temples',
    desc: 'Vandal-proof, weather-immune precast concrete benches sculpted for institutional campuses, public parks, temple premises, gated communities, and highway waystops. Manufactured with internal 8mm steel armature and stone-polished seating surface.',
    specs: [
      { name: 'Seating Length', val: '4ft, 5ft, 6ft Comfort Width (3 to 4 Person)' },
      { name: 'Backrest Style', val: 'Ergonomic Curved / Plain Flat Backrest' },
      { name: 'Concrete Grade', val: 'M30 Polymer-Infused Smooth Finish' },
      { name: 'Reinforcement', val: '6mm & 8mm TMT Steel Core' },
      { name: 'Surface Finish', val: 'Smooth Terrazzo / Polyurethane Coated' },
      { name: 'Vandalism Rating', val: '100% Anti-Theft Heavyweight (180kg+)' }
    ],
    features: [
      '100% Weather, Rain & Tropical Sun Proof',
      'Heavyweight Anti-Theft Solid Engineering (180kg+)',
      'Ergonomic Lumbar Support & Smooth Seating Face',
      'Available in Polished Stone & Dual-Tone Accents'
    ],
    highlightSpecs: ['Length: 4ft - 6ft', 'TMT Steel Armature', 'Anti-Theft 180kg+', 'All-Weather Proof']
  },
  {
    id: 'cement-design',
    title: 'Architectural Designer & Textured Cement Panels',
    category: 'textured',
    categoryLabel: 'Designer & Textured',
    menuTag: 'Premium Architectural Aesthetics',
    grade: 'Architectural 3D Relief Finish',
    specBadge: 'Deep 3D Patterns',
    quoteType: 'Custom Facade Quotation',
    image: '/images/products/cement design.webp',
    fallbackImage: '/images/products/cement design.png',
    subtitle: 'Decorative brick-pattern, stone-cladding & artistic geometric precast boundary panels',
    desc: 'Luxury exterior precast panels replicating the authentic texture of exposed clay brickwork, hand-chiseled slate, and contemporary geometric lines. Eliminates the cost of exterior tile cladding and painting while providing lifetime thermal insulation.',
    specs: [
      { name: 'Available Textures', val: 'Antique Clay Brick, Slate Stone, Geometric Wave' },
      { name: 'Standard Panel Size', val: '7ft x 1ft / 6ft x 1ft Interlocking' },
      { name: 'Thickness', val: '50mm - 65mm High-Density Cast' },
      { name: 'Pigment Technology', val: 'Integral Iron Oxide UV-Stable Color' },
      { name: 'Absorption', val: '< 2.5% Non-Porous Hydrophobic' },
      { name: 'Maintenance', val: 'Zero Wash & Plaster-Free' }
    ],
    features: [
      'Architectural Luxury Aesthetics for Front Facades',
      'Authentic 3D Deep Relief Texture & Natural Stone Feel',
      'Never Requires Painting, Plastering or Retouching',
      'UV Fade Stable & Immune to Tropical Monsoons'
    ],
    highlightSpecs: ['Brick & Stone 3D Textures', 'No Tile Cost Needed', 'UV-Stable Pigments', 'Zero Maintenance']
  }
];

export default function ProductsSection({ products, onSelectProductForEnquiry, onOrderProduct }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const catalog = products?.length ? products : PRODUCTS;

  return (
    <section id="products" className="section-padding products-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Layers size={14} />
            <span>Factory Direct Product Catalog</span>
          </div>
          <h2 className="section-title">
            Precast Concrete Offerings & Technical Specifications
          </h2>
          <p className="section-subtitle">
            Explore our industrial-grade precast solutions manufactured in Tenkasi with vibration compaction and certified M25/M30 concrete. Customized site specifications, heavy civil engineering, and fast dispatch across Tenkasi and surrounding regions.
          </p>
        </div>

        {/* Corporate Product Catalog Cards */}
        <div className="products-menu-container">
          {catalog.map((prod) => (
            <div key={prod.id} className="product-menu-card">
              {/* Product Image Column */}
              <div className="product-menu-image-wrap">
                <img
                  src={prod.image}
                  alt={prod.title}
                  className="product-menu-img"
                  loading="lazy"
                  onError={(e) => {
                    if (e.target.src !== prod.fallbackImage) {
                      e.target.src = prod.fallbackImage;
                    }
                  }}
                />
                {/* Floating Grade & Feature Badges */}
                <span className="product-menu-tag">
                  <Sparkles size={12} />
                  <span>{prod.menuTag}</span>
                </span>
                <span className="product-menu-grade-tag">
                  <ShieldCheck size={12} />
                  <span>{prod.grade}</span>
                </span>
              </div>

              {/* Product Content Column */}
              <div className="product-menu-content">
                {/* Top Line: Item Title + Dotted Menu Leader + Custom Quote Tag */}
                <div className="product-menu-header-row">
                  <h3 className="product-menu-title">
                    {prod.title}
                  </h3>
                  <div className="product-menu-dots-leader" aria-hidden="true" />
                  <div className="product-menu-spec-pill" title={prod.quoteType || 'Factory Direct Price'}>
                    <span className="spec-tag-value">
                      {prod.unitPrice ? `₹${Number(prod.unitPrice).toLocaleString('en-IN')} / ${prod.unitType}` : 'Custom Quote'}
                    </span>
                  </div>
                </div>

                {/* Subtitle / Engineering Description */}
                <div className="product-menu-subtitle">
                  <Award size={14} color="#0A21C0" />
                  <span>{prod.subtitle}</span>
                </div>

                {/* Description Paragraph */}
                <p className="product-menu-desc">
                  {prod.desc}
                </p>

                {/* Technical Specifications Chips */}
                <div className="product-menu-specs-row">
                  {prod.highlightSpecs.map((hs, hIdx) => (
                    <span key={hIdx} className="product-menu-spec-chip">
                      <CheckCircle2 size={12} color="#0A21C0" />
                      <span>{hs}</span>
                    </span>
                  ))}
                </div>

                {/* Footer Action Buttons */}
                <div className="product-menu-actions">
                  {onOrderProduct && (
                    <button
                      className="product-enquire-btn"
                      style={{ background: '#059669' }}
                      onClick={() => onOrderProduct(prod)}
                    >
                      <span>Order Online</span>
                      <ArrowRight size={15} />
                    </button>
                  )}

                  <button
                    className="product-enquire-btn"
                    onClick={() => onSelectProductForEnquiry(prod.title)}
                  >
                    <span>Get Instant Quotation</span>
                    <ArrowRight size={15} />
                  </button>

                  <button
                    className="product-menu-detail-btn"
                    onClick={() => setSelectedProduct(prod)}
                    title="View Complete Technical Data Sheet"
                    aria-label={`View full specifications for ${prod.title}`}
                  >
                    <Info size={16} />
                    <span>Technical Specs</span>
                  </button>

                  <a
                    href={`https://wa.me/918668037036?text=${encodeURIComponent(`Hello BS. Kannan, I would like to inquire about ${prod.title}. Please provide product specifications and site quotation.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="product-whatsapp-quick-btn"
                    title="WhatsApp Order Enquiry"
                  >
                    <MessageSquare size={15} />
                    <span>WhatsApp Order</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* =========================================================================
          PRODUCT DETAIL MODAL (TECHNICAL SHEET & SPECIFICATIONS)
          ========================================================================= */}
      {selectedProduct && (
        <div 
          className="product-modal-backdrop" 
          onClick={() => setSelectedProduct(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
        >
          <div className="product-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              className="product-modal-close-btn"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product specifications modal"
            >
              <X size={20} />
            </button>

            <div className="product-modal-layout">
              <div className="product-modal-image-col">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  className="product-modal-img"
                  onError={(e) => {
                    e.target.src = selectedProduct.fallbackImage;
                  }}
                />
                <div className="product-modal-grade-tag">
                  <ShieldCheck size={14} />
                  <span>{selectedProduct.grade}</span>
                </div>
                <div className="product-modal-quote-box">
                  <span className="modal-quote-label">Factory Direct Engineering</span>
                  <strong className="modal-quote-val">Site-Specific Quotation</strong>
                  <span className="modal-quote-sub">Free On-Site Survey Across Tenkasi & Region</span>
                </div>
              </div>

              <div className="product-modal-content-col">
                <div className="modal-category-badge-row">
                  <span className="section-tag" style={{ margin: 0 }}>
                    {selectedProduct.categoryLabel}
                  </span>
                  <span className="modal-menu-tag">
                    {selectedProduct.menuTag}
                  </span>
                </div>

                <h3 id="modal-product-title" className="product-modal-title">
                  {selectedProduct.title}
                </h3>
                <p className="product-modal-subtitle">
                  {selectedProduct.subtitle}
                </p>
                <p className="product-modal-desc">
                  {selectedProduct.desc}
                </p>

                {/* Complete Specifications Table */}
                <div className="product-modal-specs-box">
                  <h4 className="modal-specs-heading">
                    <Ruler size={16} />
                    <span>Technical Dimensions & Engineering Data</span>
                  </h4>
                  <div className="modal-specs-table">
                    {selectedProduct.specs.map((sp, i) => (
                      <div key={i} className="modal-spec-row">
                        <span className="modal-spec-name">{sp.name}</span>
                        <strong className="modal-spec-val">{sp.val}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Benefits List */}
                <div className="modal-benefits-list">
                  <h4 className="modal-specs-heading" style={{ marginBottom: '8px' }}>
                    <ShieldCheck size={16} />
                    <span>Core Advantages & Guarantees</span>
                  </h4>
                  {selectedProduct.features.map((feat, i) => (
                    <div key={i} className="modal-benefit-item">
                      <CheckCircle2 size={16} color="#16A34A" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Modal Action Buttons */}
                <div className="modal-actions-row">
                  <button
                    className="btn btn-primary"
                    style={{ flexGrow: 1 }}
                    onClick={() => {
                      const prodName = selectedProduct.title;
                      setSelectedProduct(null);
                      onSelectProductForEnquiry(prodName);
                    }}
                  >
                    <span>Request Quotation for this Product</span>
                    <ArrowRight size={16} />
                  </button>
                  <a
                    href={`https://wa.me/918668037036?text=${encodeURIComponent(`Hello BS. Kannan, I would like to inquire about ${selectedProduct.title}. Please provide technical specifications and customized site quotation.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary whatsapp-modal-btn"
                    title="Direct WhatsApp Consultation"
                  >
                    <MessageSquare size={17} color="#16A34A" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
