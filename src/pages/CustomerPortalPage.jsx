import React, { useState, useEffect } from 'react';
import {
  User,
  Package,
  Download,
  LogOut,
  ShieldCheck,
  KeyRound,
  Save,
  ArrowLeft,
} from 'lucide-react';
import '../styles/pages/CustomerPortal.css';
import {
  apiUrl,
  customerApi,
  getCustomerToken,
  setCustomerToken,
} from '../services/api';

export default function CustomerPortalPage({ initialTab = 'profile', onNavigate, onAuthChange }) {
  const [token, setTokenState] = useState(getCustomerToken);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register' | 'otp'
  const [tabOverride, setTabOverride] = useState(null);
  const tab = tabOverride || initialTab;
  const setTab = (nextTab) => setTabOverride(nextTab);

  const [loginForm, setLoginForm] = useState({ phone: '', password: '' });
  const [regForm, setRegForm] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    address: '',
    district: 'Tenkasi',
    state: 'Tamil Nadu',
  });
  const [otpState, setOtpState] = useState({ phone: '', otp: '', sent: false, demoHint: '' });
  const [authError, setAuthError] = useState('');

  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    (async () => {
      try {
        const [profRes, ordRes] = await Promise.all([
          customerApi.getProfile(),
          customerApi.getMyOrders(),
        ]);
        if (!cancelled) {
          setProfile(profRes.customer);
          setOrders(ordRes);
        }
      } catch {
        if (!cancelled) {
          setCustomerToken('');
          setTokenState('');
          if (onAuthChange) onAuthChange(null);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token, onAuthChange]);

  const finishAuth = (res) => {
    setCustomerToken(res.token);
    setTokenState(res.token);
    setProfile(res.customer);
    if (onAuthChange) onAuthChange(res.customer);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await customerApi.login(loginForm.phone, loginForm.password);
      finishAuth(res);
    } catch (err) {
      setAuthError(err.message);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await customerApi.register(regForm);
      finishAuth(res);
    } catch (err) {
      setAuthError(err.message);
    }
  };

  const handleSendOtp = async () => {
    setAuthError('');
    try {
      const res = await customerApi.sendOtp(otpState.phone);
      setOtpState((p) => ({ ...p, sent: true, demoHint: res.demoOtp || '' }));
    } catch (err) {
      setAuthError(err.message);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await customerApi.verifyOtp(otpState.phone, otpState.otp);
      finishAuth(res);
    } catch (err) {
      setAuthError(err.message);
    }
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setStatusMsg('');
    try {
      const res = await customerApi.updateProfile(profile);
      setProfile(res.customer);
      setStatusMsg('Profile saved cleanly.');
      if (onAuthChange) onAuthChange(res.customer);
    } catch (err) {
      setStatusMsg(err.message);
    }
  };

  if (!token) {
    return (
      <section className="customer-portal-section">
        <div className="container">
          <div className="customer-auth-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#4e3f6e', fontWeight: 700, fontSize: '0.88rem' }}>
                <ShieldCheck size={17} /> Customer Account
              </span>
              <button type="button" onClick={() => onNavigate('home')} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '0.84rem' }}>
                <ArrowLeft size={14} style={{ verticalAlign: 'middle' }} /> Home
              </button>
            </div>

            <h1 style={{ margin: 0, fontSize: '1.55rem', color: '#07031a' }}>
              {authMode === 'register' ? 'Create Customer Account' : 'Customer Login'}
            </h1>
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#64748b' }}>
              Track your precast orders, download verified Invoice PDFs, and save delivery addresses.
            </p>

            <div className="customer-auth-tabs">
              <button type="button" className={`customer-auth-tab ${authMode === 'login' ? 'active' : ''}`} onClick={() => { setAuthMode('login'); setAuthError(''); }}>Password Login</button>
              <button type="button" className={`customer-auth-tab ${authMode === 'otp' ? 'active' : ''}`} onClick={() => { setAuthMode('otp'); setAuthError(''); }}>OTP Login</button>
              <button type="button" className={`customer-auth-tab ${authMode === 'register' ? 'active' : ''}`} onClick={() => { setAuthMode('register'); setAuthError(''); }}>New Sign Up</button>
            </div>

            {authMode === 'login' && (
              <form onSubmit={handleLogin} style={{ display: 'grid', gap: 12 }}>
                <input className="customer-input" required type="tel" placeholder="10-Digit Mobile Number *" value={loginForm.phone} onChange={(e) => setLoginForm({ ...loginForm, phone: e.target.value })} />
                <input className="customer-input" required type="password" placeholder="Password *" value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} />
                {authError && <div style={{ color: '#b91c1c', fontSize: '0.84rem' }}>{authError}</div>}
                <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>
                  <KeyRound size={16} /> Log In
                </button>
              </form>
            )}

            {authMode === 'otp' && (
              <form onSubmit={handleVerifyOtp} style={{ display: 'grid', gap: 12 }}>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input className="customer-input" required type="tel" placeholder="10-Digit Mobile Number *" value={otpState.phone} onChange={(e) => setOtpState({ ...otpState, phone: e.target.value })} />
                  <button type="button" className="btn btn-outline btn-sm" onClick={handleSendOtp}>Send OTP</button>
                </div>
                {otpState.sent && (
                  <>
                    <input className="customer-input" required type="text" placeholder="Enter 6-Digit OTP *" value={otpState.otp} onChange={(e) => setOtpState({ ...otpState, otp: e.target.value })} />
                    {otpState.demoHint && (
                      <div style={{ fontSize: '0.82rem', background: '#ecfdf5', color: '#065f46', padding: '8px 10px', borderRadius: 8 }}>
                        Demo Verification OTP: <strong>{otpState.demoHint}</strong>
                      </div>
                    )}
                    <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>Verify OTP & Log In</button>
                  </>
                )}
                {authError && <div style={{ color: '#b91c1c', fontSize: '0.84rem' }}>{authError}</div>}
              </form>
            )}

            {authMode === 'register' && (
              <form onSubmit={handleRegister} style={{ display: 'grid', gap: 11 }}>
                <input className="customer-input" required placeholder="Full Name *" value={regForm.name} onChange={(e) => setRegForm({ ...regForm, name: e.target.value })} />
                <input className="customer-input" required type="tel" placeholder="10-Digit Mobile Number *" value={regForm.phone} onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })} />
                <input className="customer-input" type="email" placeholder="Email (optional)" value={regForm.email} onChange={(e) => setRegForm({ ...regForm, email: e.target.value })} />
                <input className="customer-input" required type="password" placeholder="Create Password (min 6 chars) *" value={regForm.password} onChange={(e) => setRegForm({ ...regForm, password: e.target.value })} />
                <input className="customer-input" placeholder="Site / Home Address" value={regForm.address} onChange={(e) => setRegForm({ ...regForm, address: e.target.value })} />
                {authError && <div style={{ color: '#b91c1c', fontSize: '0.84rem' }}>{authError}</div>}
                <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>Create Account</button>
              </form>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="customer-portal-section">
      <div className="container" style={{ maxWidth: '940px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '1.75rem', color: '#07031a' }}>
              Welcome, {profile?.name || 'Customer'}
            </h1>
            <span style={{ color: '#64748b', fontSize: '0.88rem' }}>
              Phone: {profile?.phone} • Total Orders: {profile?.totalOrders || 0} • Lifetime Value: ₹{Number(profile?.totalSpent || 0).toLocaleString('en-IN')}
            </span>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className={`btn btn-sm ${tab === 'profile' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setTab('profile')}>
              <User size={15} /> Profile
            </button>
            <button type="button" className={`btn btn-sm ${tab === 'orders' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setTab('orders')}>
              <Package size={15} /> My Orders ({orders.length})
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setCustomerToken('');
                setTokenState('');
                setProfile(null);
                if (onAuthChange) onAuthChange(null);
              }}
            >
              <LogOut size={15} /> Logout
            </button>
          </div>
        </div>

        {tab === 'profile' && profile && (
          <form onSubmit={handleProfileSave} className="customer-portal-card" style={{ display: 'grid', gap: 14 }}>
            <h2 style={{ margin: 0, fontSize: '1.2rem' }}>My Profile & Delivery Details</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
              <label style={{ display: 'grid', gap: 4, fontSize: '0.84rem', color: '#475569' }}>
                Full Name
                <input className="customer-input" value={profile.name || ''} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
              </label>
              <label style={{ display: 'grid', gap: 4, fontSize: '0.84rem', color: '#475569' }}>
                Email Address
                <input className="customer-input" type="email" value={profile.email || ''} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
              </label>
              <label style={{ display: 'grid', gap: 4, fontSize: '0.84rem', color: '#475569' }}>
                State
                <input className="customer-input" value={profile.state || ''} onChange={(e) => setProfile({ ...profile, state: e.target.value })} />
              </label>
              <label style={{ display: 'grid', gap: 4, fontSize: '0.84rem', color: '#475569' }}>
                District
                <input className="customer-input" value={profile.district || ''} onChange={(e) => setProfile({ ...profile, district: e.target.value })} />
              </label>
              <label style={{ display: 'grid', gap: 4, fontSize: '0.84rem', color: '#475569' }}>
                GSTIN (Optional)
                <input className="customer-input" value={profile.gstin || ''} onChange={(e) => setProfile({ ...profile, gstin: e.target.value })} />
              </label>
            </div>
            <label style={{ display: 'grid', gap: 4, fontSize: '0.84rem', color: '#475569' }}>
              Site / Home Delivery Address
              <textarea rows={2} className="customer-input" value={profile.address || ''} onChange={(e) => setProfile({ ...profile, address: e.target.value })} />
            </label>
            {statusMsg && <div style={{ color: '#059669', fontSize: '0.88rem', fontWeight: 600 }}>{statusMsg}</div>}
            <button type="submit" className="btn btn-primary" style={{ width: 'fit-content' }}>
              <Save size={16} /> Save Profile Changes
            </button>
          </form>
        )}

        {tab === 'orders' && (
          <div className="customer-portal-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <h2 style={{ margin: 0, fontSize: '1.2rem' }}>My Orders & Invoices</h2>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onNavigate('checkout')}>
                Place New Order
              </button>
            </div>

            {orders.length === 0 ? (
              <p style={{ color: '#64748b', marginTop: 18 }}>
                You haven&apos;t placed an online order yet. Click &quot;Place New Order&quot; to calculate state shipping and order precast products!
              </p>
            ) : (
              <div className="customer-orders-list">
                {orders.map((ord) => (
                  <div key={ord.id} className="customer-order-card">
                    <div className="customer-order-top">
                      <div>
                        <strong style={{ fontSize: '1.02rem', color: '#07031a' }}>{ord.orderNumber}</strong>
                        <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                          {new Date(ord.createdAt).toLocaleString('en-IN')} • {ord.shippingDistrict}, {ord.shippingState}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <span className={`status-pill ${ord.paymentStatus === 'PAID' ? 'paid' : 'pending'}`}>
                          {ord.paymentStatus}
                        </span>
                        <span className="status-pill pending" style={{ background: '#ede9fe', color: '#4e3f6e' }}>
                          {ord.orderStatus}
                        </span>
                      </div>
                    </div>

                    <div style={{ fontSize: '0.88rem', color: '#334155' }}>
                      {ord.items.map((it) => `${it.productTitle} (${it.quantity} ${it.unitType})`).join(' • ')}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: 10 }}>
                      <strong style={{ fontSize: '1rem', color: '#07031a' }}>
                        Total: ₹{Number(ord.totalAmount).toLocaleString('en-IN')}
                      </strong>
                      {ord.invoiceDownloadUrl && (
                        <a
                          href={apiUrl(ord.invoiceDownloadUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-outline btn-sm"
                        >
                          <Download size={15} /> Download Invoice PDF ({ord.invoiceNumber || 'PDF'})
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
