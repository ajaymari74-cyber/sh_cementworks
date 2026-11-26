-- ============================================================================
-- SRI HRISH CEMENT WORKS — INITIAL SEED DATA FOR LIVE DATABASE
-- ============================================================================

-- Seed Products (matching Sri Hrish Cement Works core precast catalog)
INSERT INTO products (
  slug, title, category, category_label, menu_tag, grade, spec_badge,
  unit_price, unit_type, gst_percent, subtitle, description,
  specs_json, features_json, highlight_specs_json, sort_order
) VALUES
(
  'readymade-compound-wall',
  'Readymade Precast RCC Compound Wall',
  'walls',
  'Compound Walls',
  'Best Seller • Direct Factory',
  'M25 / M30 High Compaction',
  'Certified IS Standards',
  115.00,
  'Sq Ft',
  18.00,
  'Tongue-and-groove interlocking precast panels with high-tensile carbon steel rebars',
  'Engineered high-density RCC compound walls manufactured using high-speed vibratory compaction and premium M25/M30 grade concrete. Erects 350-500 running feet per day with guaranteed 50+ years life.',
  '[{"name":"Standard Heights","val":"5ft, 6ft, 7ft, 8ft, 10ft"},{"name":"Panel Thickness","val":"50mm, 60mm & 75mm"},{"name":"Steel Reinforcement","val":"4mm / 6mm Carbon Prestressed Steel"},{"name":"Installation Speed","val":"350 - 500 Running Ft / Day"}]'::jsonb,
  '["4x Faster than Traditional Brick Walls","100% Relocatable, Dismantlable & Reusable","Completely Waterproof, Weed & Termite Immune","Zero Plastering, Painting or Annual Maintenance"]'::jsonb,
  '["Heights: 5ft - 10ft","Steel: 4-6mm Carbon","Speed: 400 Ft/Day","50+ Yrs Life"]'::jsonb,
  1
),
(
  'rcc-rings',
  'RCC Well Rings & Septic Tank Drainage Rings',
  'rings',
  'RRC Rings & Drainage',
  'Heavy Civil Infrastructure',
  'M30 Reinforced Spun Concrete',
  'Hydraulic Compacted',
  1450.00,
  'Ring',
  18.00,
  'Dual spiral reinforced spun concrete well rings, soak pits & septic tank liners',
  'Heavy-duty circular precast rings designed for deep agricultural well sinking, groundwater recharge pits, septic tank digestion chambers, and civil storm drainage.',
  '[{"name":"Diameter Sizes","val":"2.5ft, 3ft, 4ft, 5ft, 6ft Internal Diameter"},{"name":"Wall Thickness","val":"75mm to 100mm Solid Rim"},{"name":"Height per Ring","val":"1ft to 1.5ft Interlocking Collar"}]'::jsonb,
  '["High Hydrostatic & Deep Ground Pressure Rated","Interlocking Leak-Proof Rim Collar System","Immune to Soil Acidity, Sulfates & Ground Moisture","Instant Crane or Manual Sinking Ready"]'::jsonb,
  '["Dia: 2.5ft - 6ft","Wall: 75-100mm","M30 Spun Concrete","Spiral Cage Steel"]'::jsonb,
  2
),
(
  'cement-benches',
  'Heavy-Duty Precast Cement Park Benches',
  'benches',
  'Cement Benches',
  'Architectural Seating',
  'M30 Polymer-Infused Concrete',
  'Vandal-Proof 180kg+',
  3800.00,
  'Piece',
  18.00,
  'Ergonomic reinforced concrete seating for parks, institutions, gardens & temples',
  'Vandal-proof, weather-immune precast concrete benches sculpted for institutional campuses, public parks, temple premises, gated communities, and highway waystops.',
  '[{"name":"Seating Length","val":"4ft, 5ft, 6ft Comfort Width"},{"name":"Reinforcement","val":"6mm & 8mm TMT Steel Core"},{"name":"Vandalism Rating","val":"100% Anti-Theft Heavyweight (180kg+)"}]'::jsonb,
  '["100% Weather, Rain & Tropical Sun Proof","Heavyweight Anti-Theft Solid Engineering (180kg+)","Ergonomic Lumbar Support & Smooth Seating Face","Available in Polished Stone & Dual-Tone Accents"]'::jsonb,
  '["Length: 4ft - 6ft","TMT Steel Armature","Anti-Theft 180kg+","All-Weather Proof"]'::jsonb,
  3
),
(
  'cement-design',
  'Architectural Designer & Textured Cement Panels',
  'textured',
  'Designer & Textured',
  'Premium Architectural Aesthetics',
  'Architectural 3D Relief Finish',
  'Deep 3D Patterns',
  140.00,
  'Sq Ft',
  18.00,
  'Decorative brick-pattern, stone-cladding & artistic geometric precast boundary panels',
  'Luxury exterior precast panels replicating the authentic texture of exposed clay brickwork, hand-chiseled slate, and contemporary geometric lines.',
  '[{"name":"Available Textures","val":"Antique Clay Brick, Slate Stone, Geometric Wave"},{"name":"Standard Panel Size","val":"7ft x 1ft / 6ft x 1ft Interlocking"},{"name":"Thickness","val":"50mm - 65mm High-Density Cast"}]'::jsonb,
  '["Authentic 3D Brick & Slate Stone Textures","Zero Exterior Tile Cladding Costs","Integral UV-Stable Iron Oxide Pigments","Interlocking Weather-Sealed Joints"]'::jsonb,
  '["3D Brick & Slate","Integral UV Color","7ft x 1ft Interlock","Zero Tile Cost"]'::jsonb,
  4
)
ON CONFLICT (slug) DO NOTHING;

-- Seed Hero Slides
INSERT INTO hero_slides (title, image_url, alt_text, sort_order, is_active) VALUES
('Precast Project Showcase 1', '/images/sliding images/sliding-img1.png', 'Sri Hrish Precasting - Project Installation 1', 1, TRUE),
('Precast Project Showcase 2', '/images/sliding images/sliding-img2.png', 'Sri Hrish Precasting - Project Installation 2', 2, TRUE),
('Precast Project Showcase 3', '/images/sliding images/sliding-img3.png', 'Sri Hrish Precasting - Project Installation 3', 3, TRUE),
('Precast Project Showcase 4', '/images/sliding images/sliding-img4.png', 'Sri Hrish Precasting - Project Installation 4', 4, TRUE);

-- Seed State & District Shipping Rules (Tamil Nadu, Kerala, Karnataka, Andhra)
INSERT INTO state_shipping_rules (state_name, district_name, base_charge, per_unit_charge, free_above_amount, estimated_days, is_serviceable) VALUES
('Tamil Nadu', 'Tenkasi', 1500.00, 0.00, 45000.00, 'Same Day - 1 Day', TRUE),
('Tamil Nadu', 'Tirunelveli', 2500.00, 0.00, 60000.00, '1-2 Days', TRUE),
('Tamil Nadu', 'Thoothukudi', 3500.00, 0.00, 75000.00, '2-3 Days', TRUE),
('Tamil Nadu', 'Madurai & Virudhunagar', 4500.00, 0.00, 90000.00, '2-4 Days', TRUE),
('Tamil Nadu', 'Other Districts', 6500.00, 0.00, 150000.00, '3-5 Days', TRUE),
('Kerala', 'All Districts', 5500.00, 0.00, 120000.00, '2-4 Days', TRUE),
('Karnataka', 'All Districts', 9500.00, 0.00, 200000.00, '4-7 Days', TRUE),
('Andhra Pradesh', 'All Districts', 9500.00, 0.00, 200000.00, '4-7 Days', TRUE)
ON CONFLICT (state_name, district_name) DO NOTHING;

-- Note: Offers are NOT seeded by default; Admin creates and manages live offers directly in CRM.

-- Seed Approved Reviews
INSERT INTO reviews (customer_name, location, role, rating, quote, photo_url, status) VALUES
('Ajay M', 'Tenkasi', 'Commercial Plot Developer', 5, 'Sri Hrish Cement Works supplied high-grade precast compound walls for our layout in Tenkasi. BS. Kannan supervised the entire vertical alignment and the installation was completed in just 2 days. Heavy-duty quality with zero mortar mess!', '/images/testimonila/client_ajay_m.jpg', 'APPROVED'),
('Kannan', 'Kerala', 'Estate & Drainage Project Owner', 5, 'Ordered heavy-duty RCC well rings and septic tank drainage rings from their Tenkasi yard. Dense, void-free concrete with exceptional curing. BS. Kannan’s team delivered on time with perfect crane offloading.', '/images/testimonila/client_kannan.jpg', 'APPROVED'),
('Manoj P', 'Keelakalangal, Tenkasi', 'Agricultural Farmland Owner', 5, 'Secured our 5-acre agricultural farmland with their readymade compound wall. 100% human-crafted with zero mortar mess, perfectly straight alignment, and 40% cost savings compared to traditional brick boundary.', '/images/testimonila/client_manoj_p.jpg', 'APPROVED'),
('Mathubalan', 'Manur, Tirunelveli', 'Civil Project Contractor', 5, 'Installed their architectural textured precast wall panels and heavy-duty cement park benches. Outstanding finish, smooth concrete contours, and extreme weather resilience against heavy rains.', '/images/testimonila/client_mathubalan.jpg', 'APPROVED'),
('S. Dhamotharan', 'Sankarankovil', 'Farm Plantation Developer', 5, 'Direct factory pricing with honest estimates and zero hidden costs. BS. Kannan personally inspected our site and his skilled human masons erected 400 running feet of boundary in a single weekend.', '/images/testimonila/client_dhamotharan.jpg', 'APPROVED'),
('Simiyon B', 'Reddiarpatti, Tirunelveli', 'Residential Layout Secretary', 5, 'Exceptional structural strength with M25 high-grade concrete pillars. Withstood seasonal monsoons without any tilt or crack. Sri Hrish Cement Works is the top choice for permanent plot security.', '/images/testimonila/client_simiyon_b.jpg', 'APPROVED');
