import React, { useState, useEffect } from 'react';
import '../styles/pages/CheckoutPage.css';
import {
  ShoppingBag,
  Truck,
  Tag,
  ShieldCheck,
  CheckCircle2,
  Download,
  ArrowLeft,
  Plus,
  Minus,
  Trash2,
  CreditCard,
} from 'lucide-react';
import {
  apiUrl,
  calculateQuote,
  createCheckoutOrder,
  verifyCheckoutPayment,
} from '../services/api';

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function CheckoutPage({
  products = [],
  shippingRules = [],
  offers = [],
  initialProduct,
  initialOfferCode = '',
  loggedInCustomer = null,
  onNavigate,
}) {
  const activeProducts = products.length
    ? products
    : [
        {
          id: 'readymade-compound-wall',
          title: 'Readymade Precast RCC Compound Wall',
          unitPrice: 115,
          unitType: 'Sq Ft',
          image: '/images/products/readymade compound wall.webp',
        },
        {
          id: 'rcc-rings',
          title: 'RCC Well Rings & Septic Tank Drainage Rings',
          unitPrice: 1450,
          unitType: 'Ring',
          image: '/images/products/rrc rings.webp',
        },
        {
          id: 'cement-benches',
          title: 'Heavy-Duty Precast Cement Park Benches',
          unitPrice: 3800,
          unitType: 'Piece',
          image: '/images/products/cement benches.webp',
        },
      ];

  const rules = shippingRules.length
    ? shippingRules
    : [
        { stateName: 'Tamil Nadu', districtName: 'Tenkasi', baseCharge: 1500, freeAboveAmount: 45000, estimatedDays: 'Same Day - 1 Day' },
        { stateName: 'Tamil Nadu', districtName: 'Tirunelveli', baseCharge: 2500, freeAboveAmount: 60000, estimatedDays: '1-2 Days' },
        { stateName: 'Kerala', districtName: 'All Districts', baseCharge: 5500, freeAboveAmount: 120000, estimatedDays: '2-4 Days' },
      ];

  const states = [...new Set(rules.map((r) => r.stateName))];

  const [cart, setCart] = useState(() => {
    const first = initialProduct || activeProducts[0];
    return first ? [{ productId: first.id, quantity: first.unitType === 'Sq Ft' ? 250 : 5 }] : [];
  });

  const [form, setForm] = useState(() => ({
    customerName: loggedInCustomer?.name || '',
    customerPhone: loggedInCustomer?.phone || '',
    customerEmail: loggedInCustomer?.email || '',
    shippingState: loggedInCustomer?.state || states[0] || 'Tamil Nadu',
    shippingDistrict: loggedInCustomer?.district || rules[0]?.districtName || 'Tenkasi',
    shippingAddress: loggedInCustomer?.address || '',
    orderNotes: '',
    offerCode: initialOfferCode || '',
  }));

  const [quote, setQuote] = useState(null);
  const [quoteError, setQuoteError] = useState('');
  const [loadingPay, setLoadingPay] = useState(false);
  const [payError, setPayError] = useState('');
  const [paidResult, setPaidResult] = useState(null);

  const districtsForState = rules.filter((r) => r.stateName === form.shippingState);

  useEffect(() => {
    if (!cart.length) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await calculateQuote({
          items: cart,
          shippingState: form.shippingState,
          shippingDistrict: form.shippingDistrict,
          offerCode: form.offerCode,
        });
        if (!cancelled) {
          setQuote(res);
          setQuoteError('');
        }
      } catch (err) {
        if (!cancelled) {
          setQuoteError(err.message);
          if (form.offerCode) {
            try {
              const baseRes = await calculateQuote({
                items: cart,
                shippingState: form.shippingState,
                shippingDistrict: form.shippingDistrict,
              });
              if (!cancelled) setQuote(baseRes);
            } catch {
              // ignore
            }
          }
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [cart, form.shippingState, form.shippingDistrict, form.offerCode]);

  const activeQuote = cart.length ? quote : null;

  const addProductToCart = (productId) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      if (existing) {
        return prev.map((i) => (i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i));
      }
      const p = activeProducts.find((item) => item.id === productId);
      return [...prev, { productId, quantity: p?.unitType === 'Sq Ft' ? 100 : 1 }];
    });
  };

  const updateQty = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.productId === productId ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i))
    );
  };

  const setExactQty = (productId, val) => {
    const qty = Number(val);
    if (!Number.isFinite(qty) || qty < 1) return;
    setCart((prev) => prev.map((i) => (i.productId === productId ? { ...i, quantity: qty } : i)));
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  };

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    setPayError('');
    if (!cart.length) {
      setPayError('Please add at least one product to your order.');
      return;
    }

    setLoadingPay(true);
    try {
      const checkout = await createCheckoutOrder({
        ...form,
        items: cart,
      });

      if (checkout.demoMode) {
        const verified = await verifyCheckoutPayment({
          orderId: checkout.orderId,
          razorpayOrderId: checkout.razorpayOrderId,
          razorpayPaymentId: `pay_demo_${Date.now()}`,
          razorpaySignature: `demo_sig_${checkout.razorpayOrderId}`,
          method: 'upi',
        });
        setPaidResult(verified);
        setLoadingPay(false);
        return;
      }

      const loaded = await loadRazorpayScript();
      if (!loaded) {
        throw new Error('Could not load Razorpay Checkout. Please check your internet connection.');
      }

      const rzp = new window.Razorpay({
        key: checkout.razorpayKeyId,
        amount: checkout.amountInPaise,
        currency: checkout.currency,
        name: 'Sri Hrish Cement Works',
        description: `Order ${checkout.orderNumber}`,
        order_id: checkout.razorpayOrderId,
        prefill: {
          name: form.customerName,
          contact: form.customerPhone,
          email: form.customerEmail || undefined,
        },
        theme: { color: '#4e3f6e' },
        handler: async (response) => {
          try {
            const verified = await verifyCheckoutPayment({
              orderId: checkout.orderId,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              method: 'razorpay',
            });
            setPaidResult(verified);
          } catch (err) {
            setPayError(err.message);
          } finally {
            setLoadingPay(false);
          }
        },
        modal: {
          ondismiss: () => setLoadingPay(false),
        },
      });
      rzp.open();
    } catch (err) {
      setPayError(err.message || 'Checkout failed');
      setLoadingPay(false);
    }
  };

  if (paidResult) {
    return (
      <section className="section-padding" style={{ minHeight: '78vh', paddingTop: '115px', background: '#f8fafc' }}>
        <div className="container" style={{ maxWidth: '720px' }}>
          <div style={{ background: '#fff', borderRadius: '20px', padding: '36px', border: '1px solid #e2e8f0', textAlign: 'center', boxShadow: '0 20px 50px rgba(7,3,26,0.08)' }}>
            <CheckCircle2 size={64} color="#10b981" style={{ margin: '0 auto 14px' }} />
            <h1 style={{ fontSize: '1.8rem', color: '#07031a', marginBottom: '8px' }}>
              Payment Successful & Order Confirmed!
            </h1>
            <p style={{ color: '#475569', marginBottom: '22px' }}>
              Order <strong>{paidResult.order.orderNumber}</strong> • Invoice <strong>{paidResult.invoice.invoiceNumber}</strong> • Paid <strong>₹{Number(paidResult.order.totalAmount).toLocaleString('en-IN')}</strong>
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <a
                href={apiUrl(paidResult.invoiceDownloadUrl)}
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={18} />
                <span>Download Customer Invoice PDF</span>
              </a>
              <button type="button" className="btn btn-outline" onClick={() => onNavigate('home')}>
                Back to Website
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding" style={{ paddingTop: '112px', background: '#f8fafc', minHeight: '85vh' }}>
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <button type="button" onClick={() => onNavigate('products')} style={{ background: 'none', border: 'none', color: '#4e3f6e', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer', padding: 0, marginBottom: '6px' }}>
              <ArrowLeft size={16} /> Back to Products
            </button>
            <h1 style={{ fontSize: '1.9rem', color: '#07031a', margin: 0 }}>
              Online Order, State Shipping & Secure Checkout
            </h1>
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#ecfdf5', color: '#065f46', padding: '8px 14px', borderRadius: '999px', fontSize: '0.85rem', fontWeight: 600 }}>
            <ShieldCheck size={16} /> Razorpay Encrypted • Instant Invoice PDF
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', alignItems: 'start' }}>
          {/* Left: Product Selector & Cart */}
          <div style={{ display: 'grid', gap: '18px' }}>
            <div style={{ background: '#fff', borderRadius: '16px', padding: '22px', border: '1px solid #e2e8f0' }}>
              <h2 style={{ fontSize: '1.15rem', margin: '0 0 14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShoppingBag size={18} color="#4e3f6e" /> 1. Select Precast Products & Quantity
              </h2>
              <div style={{ display: 'grid', gap: '10px', marginBottom: '18px' }}>
                {activeProducts.map((p) => (
                  <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', gap: '10px' }}>
                    <div>
                      <strong style={{ fontSize: '0.94rem', color: '#0f172a' }}>{p.title}</strong>
                      <div style={{ fontSize: '0.82rem', color: '#64748b' }}>₹{Number(p.unitPrice).toLocaleString('en-IN')} / {p.unitType}</div>
                    </div>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => addProductToCart(p.id)}>
                      <Plus size={14} /> Add
                    </button>
                  </div>
                ))}
              </div>

              {cart.length > 0 && (
                <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '14px', display: 'grid', gap: '10px' }}>
                  <strong style={{ fontSize: '0.9rem', color: '#334155' }}>Your Order Items:</strong>
                  {cart.map((item) => {
                    const prod = activeProducts.find((p) => p.id === item.productId);
                    if (!prod) return null;
                    return (
                      <div key={item.productId} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#f8fafc', padding: '10px 12px', borderRadius: '10px', gap: '8px', flexWrap: 'wrap' }}>
                        <div style={{ flex: '1 1 160px' }}>
                          <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{prod.title}</div>
                          <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                            ₹{Number(prod.unitPrice).toLocaleString('en-IN')} × {item.quantity} {prod.unitType}
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <button type="button" onClick={() => updateQty(item.productId, -1)} style={{ width: 28, height: 28, borderRadius: 6, border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer' }}><Minus size={13} /></button>
                          <input
                            type="number"
                            min={1}
                            value={item.quantity}
                            onChange={(e) => setExactQty(item.productId, e.target.value)}
                            style={{ width: '68px', textAlign: 'center', padding: '4px', borderRadius: 6, border: '1px solid #cbd5e1' }}
                          />
                          <button type="button" onClick={() => updateQty(item.productId, 1)} style={{ width: 28, height: 28, borderRadius: 6, border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer' }}><Plus size={13} /></button>
                          <button type="button" onClick={() => removeFromCart(item.productId)} style={{ marginLeft: 4, background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }} title="Remove"><Trash2 size={15} /></button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right: Delivery State + Offer + Summary + Pay */}
          <form onSubmit={handleCheckoutSubmit} style={{ background: '#fff', borderRadius: '16px', padding: '22px', border: '1px solid #e2e8f0', display: 'grid', gap: '14px' }}>
            <h2 style={{ fontSize: '1.15rem', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Truck size={18} color="#4e3f6e" /> 2. Customer, State Shipping & Payment
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <input
                type="text"
                required
                placeholder="Full Name *"
                value={form.customerName}
                onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              />
              <input
                type="tel"
                required
                placeholder="10-Digit Mobile *"
                value={form.customerPhone}
                onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              />
            </div>

            <input
              type="email"
              placeholder="Email (for Invoice PDF copy - optional)"
              value={form.customerEmail}
              onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
              style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <select
                value={form.shippingState}
                onChange={(e) => {
                  const nextState = e.target.value;
                  const nextDistricts = rules.filter((r) => r.stateName === nextState);
                  setForm({
                    ...form,
                    shippingState: nextState,
                    shippingDistrict: nextDistricts[0]?.districtName || 'All Districts',
                  });
                }}
                style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              >
                {states.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <select
                value={form.shippingDistrict}
                onChange={(e) => setForm({ ...form, shippingDistrict: e.target.value })}
                style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              >
                {districtsForState.map((d) => (
                  <option key={d.districtName} value={d.districtName}>{d.districtName}</option>
                ))}
              </select>
            </div>

            <textarea
              rows={2}
              required
              placeholder="Site / Delivery Full Address *"
              value={form.shippingAddress}
              onChange={(e) => setForm({ ...form, shippingAddress: e.target.value })}
              style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />

            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <Tag size={16} color="#4e3f6e" />
              <input
                type="text"
                placeholder="Enter active promo code (if any)"
                value={form.offerCode}
                onChange={(e) => setForm({ ...form, offerCode: e.target.value.toUpperCase() })}
                style={{ flex: 1, padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              />
            </div>

            {offers.some((o) => o.isActive) && (
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center', fontSize: '0.78rem', color: '#475569' }}>
                <span>Active Offers:</span>
                {offers
                  .filter((o) => o.isActive)
                  .map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => setForm((p) => ({ ...p, offerCode: o.code }))}
                      style={{
                        padding: '3px 9px',
                        borderRadius: '999px',
                        border: '1px dashed #7c3aed',
                        background: form.offerCode === o.code ? '#4e3f6e' : '#f5f3ff',
                        color: form.offerCode === o.code ? '#fff' : '#4e3f6e',
                        cursor: 'pointer',
                        fontWeight: 700,
                      }}
                    >
                      {o.code}
                    </button>
                  ))}
              </div>
            )}

            {quoteError && (
              <div style={{ fontSize: '0.82rem', color: '#b45309', background: '#fffbeb', padding: '8px 10px', borderRadius: '8px' }}>
                {quoteError}
              </div>
            )}

            {activeQuote && (
              <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'grid', gap: '6px', fontSize: '0.92rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Subtotal</span>
                  <strong>₹{Number(activeQuote.subtotal).toLocaleString('en-IN')}</strong>
                </div>
                {activeQuote.discountAmount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#059669' }}>
                    <span>Offer Discount ({activeQuote.appliedOfferCode})</span>
                    <strong>- ₹{Number(activeQuote.discountAmount).toLocaleString('en-IN')}</strong>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>State Shipping ({activeQuote.estimatedDays})</span>
                  <strong>{activeQuote.shippingAmount === 0 ? 'FREE' : `₹${Number(activeQuote.shippingAmount).toLocaleString('en-IN')}`}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #cbd5e1', paddingTop: '8px', marginTop: '4px', fontSize: '1.1rem', color: '#07031a' }}>
                  <strong>Total Payable</strong>
                  <strong>₹{Number(activeQuote.totalAmount).toLocaleString('en-IN')}</strong>
                </div>
              </div>
            )}

            {payError && (
              <div style={{ fontSize: '0.86rem', color: '#b91c1c', background: '#fef2f2', padding: '10px', borderRadius: '8px' }}>
                {payError}
              </div>
            )}

            <button type="submit" className="btn btn-primary" disabled={loadingPay || !activeQuote} style={{ justifyContent: 'center', padding: '13px' }}>
              <CreditCard size={18} />
              <span>{loadingPay ? 'Processing Secure Payment...' : `Pay ₹${activeQuote ? Number(activeQuote.totalAmount).toLocaleString('en-IN') : '0'} & Get Invoice PDF`}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
