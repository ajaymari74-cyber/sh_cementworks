import React, { useState, useEffect, useCallback } from 'react';
import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  Package,
  Camera,
  Image,
  Tag,
  Truck,
  Star,
  FileText,
  Briefcase,
  Wallet,
  Receipt,
  BarChart3,
  Bell,
  LogOut,
  Download,
  Check,
  X,
  Plus,
  Trash2,
  Upload,
  Lock,
  RotateCcw,
  ShieldAlert,
  FolderKanban,
  Menu,
  Factory,
  HardHat,
  Edit3,
} from 'lucide-react';
import '../styles/pages/AdminDashboardPage.css';
import {
  adminLogin,
  apiUrl,
  crmApi,
  getAdminToken,
  setAdminToken,
  uploadMediaFile,
} from '../services/api';

const TABS = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'products', label: 'Products & Prices', icon: Package },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'orders', label: 'Orders', icon: ShoppingCart },
  { id: 'transactions', label: 'Transactions & Invoices', icon: Receipt },
  { id: 'employees', label: 'Employees (Factory / Site)', icon: Briefcase },
  { id: 'expenses', label: 'Employee Expenses', icon: Wallet },
  { id: 'crm-projects', label: 'Projects (Crew & Profit)', icon: FolderKanban },
  { id: 'gallery', label: 'Project Photos', icon: Camera },
  { id: 'reviews', label: 'Customer Reviews', icon: Star },
  { id: 'shipping', label: 'State Shipping Rates', icon: Truck },
  { id: 'slides', label: 'Sliders & Site Assets', icon: Image },
  { id: 'offers', label: 'Offers & Banners', icon: Tag },
  { id: 'brochures', label: 'Brochures & Enquiries', icon: FileText },
  { id: 'reports', label: 'Sales & Reports', icon: BarChart3 },
  { id: 'recovery', label: 'Recovery & Backup', icon: ShieldAlert },
];

export default function AdminDashboardPage({ siteLogo = '/images/logo/logoforbody.png', onNavigate }) {
  const [token, setTokenState] = useState(getAdminToken);
  const [loginEmail, setLoginEmail] = useState('admin@srihrishcementworks.com');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [overviewPeriod, setOverviewPeriod] = useState('week');

  const [dashboard, setDashboard] = useState(null);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [crmProjects, setCrmProjects] = useState([]);
  const [galleryPhotos, setGalleryPhotos] = useState([]);
  const [slides, setSlides] = useState([]);
  const [offers, setOffers] = useState([]);
  const [shipping, setShipping] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [brochuresData, setBrochuresData] = useState({ brochures: [], leads: [] });
  const [enquiries, setEnquiries] = useState([]);
  const [employeesSummary, setEmployeesSummary] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [activityLogs, setActivityLogs] = useState([]);
  const [deletedRecords, setDeletedRecords] = useState([]);
  const [siteAssets, setSiteAssets] = useState([]);
  const [toast, setToast] = useState('');

  // Search & Filter states
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('ALL');
  const [productSearch, setProductSearch] = useState('');
  const [customerSearch, setCustomerSearch] = useState('');
  const [shippingSearch, setShippingSearch] = useState('');

  // Modal states
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [offerModalOpen, setOfferModalOpen] = useState(false);
  const [slideModalOpen, setSlideModalOpen] = useState(false);
  const [shippingModalOpen, setShippingModalOpen] = useState(false);
  const [employeeModalOpen, setEmployeeModalOpen] = useState(false);

  // Forms
  const [productForm, setProductForm] = useState({
    title: '',
    category: 'walls',
    categoryLabel: 'Compound Walls',
    unitPrice: 120,
    factoryMakingPrice: 35,
    unitType: 'Post',
    image: '/images/products/readymade compound wall.webp',
    desc: '',
    stockStatus: 'IN_STOCK',
    isActive: true,
  });

  const [manualOrderForm, setManualOrderForm] = useState({
    customerName: '',
    customerPhone: '',
    shippingState: 'Tamil Nadu',
    shippingDistrict: 'Tenkasi',
    shippingAddress: '',
    productId: '',
    quantity: 100,
  });

  const [newGalleryPhoto, setNewGalleryPhoto] = useState({
    title: '',
    location: 'Tenkasi',
    imageUrl: '/images/IMG_20260214_153436.jpg',
    stageLabel: 'COMPLETED',
    caption: '',
  });
  const [newSlide, setNewSlide] = useState({
    title: '',
    imageUrl: '/images/sliding images/sliding-img1.png',
    altText: '',
  });
  const [newOffer, setNewOffer] = useState({
    code: '',
    title: '',
    bannerText: '',
    discountType: 'PERCENT',
    discountValue: 5,
    minOrderAmount: 10000,
    showInBanner: true,
  });
  const [newShipping, setNewShipping] = useState({
    stateName: '',
    districtName: 'All Districts',
    baseCharge: 5000,
    freeAboveAmount: 100000,
    estimatedDays: '3-5 Days',
  });
  const [newBrochure, setNewBrochure] = useState({
    title: '',
    version: '2026.2',
    fileUrl: '/api/public/brochure/default-pdf',
  });

  // Employee & Factory/Field Work States
  const [newEmployee, setNewEmployee] = useState({
    fullName: '',
    phone: '',
    role: 'Precast Mason',
    dailyWage: 900,
    gpayNumber: '',
  });
  const [selectedEmployeeId, setSelectedEmployeeId] = useState('');
  const [newWork, setNewWork] = useState(() => ({
    employeeId: '',
    projectId: '',
    workDate: new Date().toISOString().slice(0, 10),
    workType: 'FACTORY',
    productId: '',
    quantityMade: 20,
    unitMakingPrice: '',
    taskDescription: '',
    hoursWorked: 8,
    attendanceStatus: 'PRESENT',
    siteLocation: 'Tenkasi Factory Yard',
  }));
  const [newExpense, setNewExpense] = useState(() => ({
    employeeId: '',
    projectId: '',
    expenseDate: new Date().toISOString().slice(0, 10),
    category: 'FUEL',
    amount: '',
    description: '',
  }));
  const [salaryPay, setSalaryPay] = useState({
    employeeId: '',
    paymentMethod: 'GPAY',
    netPaid: '',
    referenceNote: '',
  });

  const [newCrmProject, setNewCrmProject] = useState(() => ({
    title: '',
    location: 'Tenkasi',
    clientName: '',
    status: 'ONGOING',
    startDate: new Date().toISOString().slice(0, 10),
    endDate: '',
    assignedEmployeeIds: [],
    materialName: 'Precast Panels & Pillars',
    materialQty: 100,
    materialUnit: 'Nos',
    materialCost: 0,
    totalRevenue: 0,
    runningFeet: 0,
  }));

  const [reportDates, setReportDates] = useState({ from: '', to: '' });

  const showNotice = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const loadAllData = useCallback(async () => {
    if (!token) return;
    try {
      const [
        dash,
        ord,
        cust,
        prod,
        cProj,
        gal,
        sld,
        off,
        ship,
        rev,
        broch,
        enq,
        empSum,
        exp,
        txn,
        inv,
        notif,
        act,
        rec,
        assets,
      ] = await Promise.all([
        crmApi.getDashboard(),
        crmApi.getOrders(),
        crmApi.getCustomers(),
        crmApi.getProducts(),
        crmApi.getCrmProjects(),
        crmApi.getProjects(),
        crmApi.getSlides(),
        crmApi.getOffers(),
        crmApi.getShipping(),
        crmApi.getReviews(),
        crmApi.getBrochures(),
        crmApi.getEnquiries(),
        crmApi.getEmployeesSummary(),
        crmApi.getEmployeeExpenses(),
        crmApi.getTransactions(),
        crmApi.getInvoices(),
        crmApi.getNotifications(),
        crmApi.getActivityLogs(),
        crmApi.getRecovery(),
        crmApi.getAssets(),
      ]);
      setDashboard(dash);
      setOrders(ord);
      setCustomers(cust);
      setProducts(prod);
      setCrmProjects(cProj);
      setGalleryPhotos(gal);
      setSlides(sld);
      setOffers(off);
      setShipping(ship);
      setReviews(rev);
      setBrochuresData(broch);
      setEnquiries(enq);
      setEmployeesSummary(empSum);
      setExpenses(exp);
      setTransactions(txn);
      setInvoices(inv);
      setNotifications(notif);
      setActivityLogs(act);
      setDeletedRecords(rec);
      setSiteAssets(assets);
      if (prod.length) {
        setManualOrderForm((p) => (p.productId ? p : { ...p, productId: prod[0].id }));
        setNewWork((p) =>
          p.productId
            ? p
            : { ...p, productId: prod[0].id, unitMakingPrice: String(prod[0].factoryMakingPrice || 0) }
        );
      }
      if (empSum.length) {
        setSelectedEmployeeId((prev) => prev || empSum[0].id);
        setNewWork((p) => (p.employeeId ? p : { ...p, employeeId: empSum[0].id }));
        setNewExpense((p) => (p.employeeId ? p : { ...p, employeeId: empSum[0].id }));
        setSalaryPay((p) => (p.employeeId ? p : { ...p, employeeId: empSum[0].id }));
      }
    } catch (err) {
      if (err.message.toLowerCase().includes('token') || err.message.includes('401')) {
        setAdminToken('');
        setTokenState('');
      }
    }
  }, [token]);

  useEffect(() => {
    const id = setTimeout(() => {
      loadAllData();
    }, 0);
    return () => clearTimeout(id);
  }, [loadAllData]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await adminLogin(loginEmail, loginPassword);
      setAdminToken(res.token);
      setTokenState(res.token);
    } catch (err) {
      setLoginError(err.message);
    }
  };

  const handleUploadHelper = async (file, folder, onUrl) => {
    if (!file) return;
    try {
      const res = await uploadMediaFile(file, folder);
      onUrl(res.url);
      showNotice('File uploaded to server');
    } catch (err) {
      showNotice(err.message);
    }
  };

  if (!token) {
    return (
      <div className="crm-login-screen">
        <form onSubmit={handleLogin} className="crm-login-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src={siteLogo} alt="Sri Hrish Logo" className="crm-brand-logo" style={{ border: '1px solid #e2e8f0' }} />
            <div>
              <strong style={{ display: 'block', fontSize: '1.05rem', color: '#07031a' }}>Sri Hrish Cement Works</strong>
              <span style={{ fontSize: '0.8rem', color: '#5b4686', fontWeight: 600 }}>Enterprise Business CRM</span>
            </div>
          </div>
          <h1 style={{ fontSize: '1.45rem', margin: '6px 0 0', color: '#07031a' }}>
            <Lock size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Admin Portal Sign In
          </h1>
          <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>
            Sign in to manage orders, factory & site employee salaries, projects, offers, shipping & backups.
          </p>
          <input
            type="email"
            required
            className="crm-input"
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
            placeholder="Admin Email"
          />
          <input
            type="password"
            required
            className="crm-input"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
            placeholder="Password"
          />
          {loginError && <div style={{ color: '#dc2626', fontSize: '0.84rem' }}>{loginError}</div>}
          <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>
            Sign In to CRM
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '0.84rem' }}
          >
            ← Back to Public Website
          </button>
        </form>
      </div>
    );
  }

  const activeEmployee = employeesSummary.find((e) => e.id === selectedEmployeeId) || employeesSummary[0] || null;
  const selectedWorkEmp = employeesSummary.find((e) => e.id === newWork.employeeId) || employeesSummary[0];
  const selectedWorkProd = products.find((p) => p.id === newWork.productId) || products[0];

  const previewWorkWage =
    newWork.workType === 'FACTORY'
      ? Math.round(
          Number(newWork.quantityMade || 0) *
            Number(
              newWork.unitMakingPrice !== ''
                ? newWork.unitMakingPrice
                : selectedWorkProd?.factoryMakingPrice || 0
            )
        )
      : Math.round(
          Number(selectedWorkEmp?.dailyWage || 0) *
            (newWork.attendanceStatus === 'PRESENT' ? 1 : newWork.attendanceStatus === 'HALF_DAY' ? 0.5 : 0)
        );

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  // Filtered Datasets
  const filteredOrders = orders.filter((o) => {
    const q = orderSearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      o.orderNumber.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.customerPhone.includes(q);
    const matchesStatus = orderStatusFilter === 'ALL' || o.orderStatus === orderStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredProducts = products.filter((p) => {
    const q = productSearch.trim().toLowerCase();
    return !q || p.title.toLowerCase().includes(q) || p.categoryLabel.toLowerCase().includes(q);
  });

  const filteredCustomers = customers.filter((c) => {
    const q = customerSearch.trim().toLowerCase();
    return !q || c.name.toLowerCase().includes(q) || c.phone.includes(q);
  });

  const filteredShipping = shipping.filter((s) => {
    const q = shippingSearch.trim().toLowerCase();
    return !q || s.stateName.toLowerCase().includes(q) || s.districtName.toLowerCase().includes(q);
  });

  // Top Customers for Overview
  const topCustomers = [...customers].sort((a, b) => b.totalSpent - a.totalSpent).slice(0, 5);
  const maxBarRev = Math.max(1, ...(dashboard?.series || []).map((s) => s.grossRevenue || 0));

  // Today Factory vs Site workers summary
  const todayStr = dashboard?.today?.date || '';
  const todayFactoryWork = employeesSummary.flatMap((e) =>
    e.workLogs.filter((w) => w.workDate === todayStr && w.workType === 'FACTORY')
  );
  const todaySiteWork = employeesSummary.flatMap((e) =>
    e.workLogs.filter((w) => w.workDate === todayStr && w.workType !== 'FACTORY')
  );

  // Reviews stats
  const approvedRevCount = reviews.filter((r) => r.status === 'APPROVED').length;
  const pendingRevCount = reviews.filter((r) => r.status === 'PENDING').length;
  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.stars, 0) / reviews.length).toFixed(1)
    : '0.0';

  // Sales by product
  const productSalesMap = {};
  orders
    .filter((o) => o.paymentStatus === 'PAID')
    .forEach((o) => {
      o.items.forEach((it) => {
        if (!productSalesMap[it.productTitle]) productSalesMap[it.productTitle] = { units: 0, revenue: 0 };
        productSalesMap[it.productTitle].units += it.quantity;
        productSalesMap[it.productTitle].revenue += it.lineTotal;
      });
    });
  const topProductSales = Object.entries(productSalesMap).sort((a, b) => b[1].revenue - a[1].revenue);
  const maxProductRev = Math.max(1, ...topProductSales.map(([, v]) => v.revenue));

  return (
    <div className="crm-shell">
      {/* Floating Rounded Sidebar */}
      <div className={`crm-sidebar-wrap ${mobileNavOpen ? 'mobile-open' : ''}`}>
        <aside className="crm-sidebar">
          <div className="crm-brand-box">
            <img src={siteLogo} alt="Sri Hrish Cement Works" className="crm-brand-logo" />
            <div className="crm-brand-meta">
              <strong>Sri Hrish CRM</strong>
              <span>BS. Kannan • Tenkasi</span>
            </div>
          </div>

          <nav className="crm-nav-list" aria-label="CRM Navigation">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  className={`crm-nav-btn ${active ? 'active' : ''}`}
                  onClick={() => {
                    setActiveTab(t.id);
                    setMobileNavOpen(false);
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                    <Icon size={16} />
                    <span>{t.label}</span>
                  </span>
                  {t.id === 'recovery' && deletedRecords.length > 0 && (
                    <span className="crm-nav-badge">{deletedRecords.length}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>
      </div>

      {/* Main Content */}
      <main className="crm-main">
        {/* Floating Top Header Card */}
        <header className="crm-topbar">
          <div className="crm-topbar-left">
            <button
              type="button"
              className="crm-mobile-menu-btn"
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              aria-label="Toggle CRM Menu"
            >
              <Menu size={20} />
            </button>
            <div>
              <h1 style={{ fontSize: '1.3rem', margin: 0, color: '#0f172a' }}>
                {TABS.find((t) => t.id === activeTab)?.label}
              </h1>
              <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                Live database metrics & operations for Sri Hrish Cement Works
              </span>
            </div>
          </div>

          <div className="crm-topbar-actions">
            {toast && <span className="crm-toast">{toast}</span>}

            <button
              type="button"
              className="crm-bell-btn"
              onClick={() => setNotifOpen(!notifOpen)}
              title="Notifications"
            >
              <Bell size={18} />
              {unreadCount > 0 && <span className="crm-bell-count">{unreadCount > 9 ? '9+' : unreadCount}</span>}
            </button>

            <div className="crm-store-chip">
              <span className="crm-store-initials">SH</span>
              <span>Sri Hrish Cement</span>
            </div>

            <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('home')}>
              Website
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setAdminToken('');
                setTokenState('');
              }}
            >
              <LogOut size={15} />
            </button>
          </div>

          {notifOpen && (
            <div className="crm-notif-popover">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <strong>Notifications ({unreadCount} unread)</strong>
                <button
                  type="button"
                  onClick={async () => {
                    await crmApi.markAllNotificationsRead();
                    loadAllData();
                  }}
                  style={{ background: 'none', border: 'none', color: '#4e3f6e', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}
                >
                  Mark all read
                </button>
              </div>
              {notifications.length === 0 ? (
                <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0 }}>No alerts yet.</p>
              ) : (
                notifications.slice(0, 12).map((n) => (
                  <div
                    key={n.id}
                    style={{
                      padding: '8px 10px',
                      borderRadius: 10,
                      marginBottom: 6,
                      background: n.isRead ? '#f8f7f2' : '#f3effb',
                      fontSize: '0.8rem',
                    }}
                  >
                    <strong style={{ display: 'block', color: '#0f172a' }}>{n.title}</strong>
                    <span style={{ color: '#475569' }}>{n.message}</span>
                  </div>
                ))
              )}
            </div>
          )}
        </header>

        {/* ===================== TAB 1: DASHBOARD OVERVIEW ===================== */}
        {activeTab === 'overview' && dashboard && (
          <>
            <div className="crm-toolbar">
              <div />
              <div className="crm-filter-pills">
                {[
                  { id: 'today', label: 'Today' },
                  { id: 'week', label: 'This Week' },
                  { id: 'month', label: 'This Month' },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`crm-pill-btn ${overviewPeriod === p.id ? 'active' : ''}`}
                    onClick={() => setOverviewPeriod(p.id)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="crm-kpi-grid">
              <div className="crm-kpi-card">
                <div>
                  <div className="crm-kpi-label">Total Revenue</div>
                  <div className="crm-kpi-value">
                    ₹{Number(overviewPeriod === 'today' ? dashboard.today.revenue : dashboard.totals.totalRevenue).toLocaleString('en-IN')}
                  </div>
                  <div className="crm-kpi-sub">+₹{Number(dashboard.today.revenue).toLocaleString('en-IN')} today</div>
                </div>
                <span className="crm-kpi-icon"><Receipt size={18} /></span>
              </div>

              <div className="crm-kpi-card">
                <div>
                  <div className="crm-kpi-label">Total Orders</div>
                  <div className="crm-kpi-value">
                    {overviewPeriod === 'today' ? dashboard.today.orderCount : dashboard.totals.orders}
                  </div>
                  <div className="crm-kpi-sub">+{dashboard.today.orderCount} today | Paid: {dashboard.totals.paidOrders}</div>
                </div>
                <span className="crm-kpi-icon"><ShoppingCart size={18} /></span>
              </div>

              <div className="crm-kpi-card">
                <div>
                  <div className="crm-kpi-label">Total Customers</div>
                  <div className="crm-kpi-value">{dashboard.totals.customers}</div>
                  <div className="crm-kpi-sub">Today Visits: {dashboard.today.visitCount} ({dashboard.today.uniqueVisitors} unique)</div>
                </div>
                <span className="crm-kpi-icon"><Users size={18} /></span>
              </div>

              <div className="crm-kpi-card">
                <div>
                  <div className="crm-kpi-label">Active Products & Net</div>
                  <div className="crm-kpi-value">{dashboard.totals.products}</div>
                  <div className="crm-kpi-sub">Net Cashflow: ₹{Number(dashboard.totals.netCashflow).toLocaleString('en-IN')}</div>
                </div>
                <span className="crm-kpi-icon"><Package size={18} /></span>
              </div>
            </div>

            {/* Revenue & Orders Chart */}
            <div className="crm-card">
              <div className="crm-toolbar" style={{ marginBottom: 10 }}>
                <h2 style={{ margin: 0, fontSize: '1.05rem' }}>Revenue & Orders Trend</h2>
                <div style={{ display: 'flex', gap: 14, fontSize: '0.8rem', color: '#475569' }}>
                  <span><strong style={{ color: '#5b4686' }}>■</strong> Revenue</span>
                  <span><strong style={{ color: '#9f8ec7' }}>■</strong> Orders</span>
                </div>
              </div>
              {dashboard.series.length === 0 ? (
                <p style={{ color: '#64748b', margin: '12px 0' }}>
                  Zero dummy records: real chart bars will populate automatically as customers visit and place orders!
                </p>
              ) : (
                <div className="crm-bar-chart">
                  {dashboard.series.slice(-7).map((d) => {
                    const revH = Math.max(6, Math.round((d.grossRevenue / maxBarRev) * 145));
                    const ordH = Math.max(6, Math.min(145, d.orderCount * 22));
                    return (
                      <div key={d.statDate} className="crm-bar-col">
                        <div className="crm-bar-pair">
                          <div className="crm-bar-fill" style={{ height: revH }} title={`Revenue: ₹${d.grossRevenue}`} />
                          <div className="crm-bar-fill secondary" style={{ height: ordH }} title={`Orders: ${d.orderCount}`} />
                        </div>
                        <span style={{ fontSize: '0.74rem', color: '#64748b' }}>{d.statDate.slice(5)}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Top Customers & Recent Activity */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 16 }}>
              <div className="crm-card">
                <div className="crm-toolbar" style={{ marginBottom: 12 }}>
                  <h3 style={{ margin: 0, fontSize: '1rem' }}>Top Customers</h3>
                  <button type="button" className="crm-pill-btn" onClick={() => setActiveTab('customers')}>View All</button>
                </div>
                {topCustomers.length === 0 ? (
                  <p style={{ color: '#64748b', fontSize: '0.86rem', margin: 0 }}>No customers yet.</p>
                ) : (
                  topCustomers.map((c, idx) => (
                    <div key={c.id} className="crm-subbox" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{ fontWeight: 700, color: '#64748b', width: 14 }}>{idx + 1}</span>
                        <span className="crm-avatar-circle">{c.name.slice(0, 2).toUpperCase()}</span>
                        <div>
                          <strong style={{ fontSize: '0.88rem' }}>{c.name}</strong>
                          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{c.totalOrders} orders • {c.district}</div>
                        </div>
                      </div>
                      <strong>₹{Number(c.totalSpent).toLocaleString('en-IN')}</strong>
                    </div>
                  ))
                )}
              </div>

              <div className="crm-card">
                <h3 style={{ margin: '0 0 12px', fontSize: '1rem' }}>Recent Activity History</h3>
                {activityLogs.length === 0 ? (
                  <p style={{ color: '#64748b', fontSize: '0.86rem', margin: 0 }}>Activity trail starts as soon as you add or update records.</p>
                ) : (
                  activityLogs.slice(0, 6).map((act) => (
                    <div key={act.id} style={{ padding: '7px 0', borderBottom: '1px solid #f1f5f9', fontSize: '0.82rem' }}>
                      <strong>{act.actorName}</strong> [{act.action}] — {act.summary}
                    </div>
                  ))
                )}
              </div>
            </div>
          </>
        )}

        {/* ===================== TAB 2: PRODUCTS & FACTORY MAKING PRICES ===================== */}
        {activeTab === 'products' && (
          <>
            <div className="crm-toolbar">
              <input
                className="crm-search-input"
                placeholder="Search products..."
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
              />
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setEditingProductId(null);
                  setProductForm({
                    title: '',
                    category: 'walls',
                    categoryLabel: 'Compound Walls',
                    unitPrice: 120,
                    factoryMakingPrice: 35,
                    unitType: 'Post',
                    image: '/images/products/readymade compound wall.webp',
                    desc: '',
                    stockStatus: 'IN_STOCK',
                    isActive: true,
                  });
                  setProductModalOpen(true);
                }}
              >
                <Plus size={15} /> Add Product
              </button>
            </div>

            <div className="crm-table-wrap">
              <table className="crm-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Customer Price</th>
                    <th>Factory Making Rate</th>
                    <th>Stock</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <img src={p.image} alt={p.title} style={{ width: 46, height: 46, borderRadius: 10, objectFit: 'cover' }} />
                          <div>
                            <strong>{p.title}</strong>
                            <div style={{ fontSize: '0.76rem', color: '#64748b' }}>{p.categoryLabel} • Unit: {p.unitType}</div>
                          </div>
                        </div>
                      </td>
                      <td><strong>₹{Number(p.unitPrice).toLocaleString('en-IN')}</strong> / {p.unitType}</td>
                      <td>
                        <span className="crm-badge purple">
                          ₹{Number(p.factoryMakingPrice || 0).toLocaleString('en-IN')} / {p.unitType}
                        </span>
                      </td>
                      <td>
                        <span className={`crm-badge ${p.stockStatus === 'OUT_OF_STOCK' ? 'danger' : 'success'}`}>
                          {p.stockStatus}
                        </span>
                      </td>
                      <td>{p.isActive ? 'Live' : 'Hidden'}</td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => {
                              setEditingProductId(p.id);
                              setProductForm({
                                title: p.title,
                                category: p.category,
                                categoryLabel: p.categoryLabel,
                                unitPrice: p.unitPrice,
                                factoryMakingPrice: p.factoryMakingPrice || 0,
                                unitType: p.unitType,
                                image: p.image,
                                desc: p.desc,
                                stockStatus: p.stockStatus,
                                isActive: p.isActive,
                              });
                              setProductModalOpen(true);
                            }}
                            title="Edit Product & Making Price"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            style={{ color: '#dc2626' }}
                            onClick={async () => {
                              await crmApi.deleteProduct(p.id);
                              showNotice('Moved to Recovery Bin');
                              loadAllData();
                            }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {productModalOpen && (
              <div className="crm-modal-backdrop" onClick={() => setProductModalOpen(false)}>
                <form
                  className="crm-modal-card"
                  onClick={(e) => e.stopPropagation()}
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const payload = {
                      ...productForm,
                      unitPrice: Number(productForm.unitPrice),
                      factoryMakingPrice: Number(productForm.factoryMakingPrice),
                    };
                    if (editingProductId) {
                      await crmApi.updateProduct(editingProductId, payload);
                      showNotice('Product updated');
                    } else {
                      await crmApi.createProduct(payload);
                      showNotice('New product added to Catalog & Factory Dropdown');
                    }
                    setProductModalOpen(false);
                    loadAllData();
                  }}
                >
                  <div className="crm-toolbar">
                    <h2 style={{ margin: 0 }}>{editingProductId ? 'Edit Product & Making Price' : 'Add New Product'}</h2>
                    <button type="button" onClick={() => setProductModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={20} /></button>
                  </div>

                  <div className="crm-form-grid">
                    <label style={{ fontSize: '0.8rem', color: '#475569' }}>
                      Product Name *
                      <input className="crm-input" required value={productForm.title} onChange={(e) => setProductForm({ ...productForm, title: e.target.value })} />
                    </label>
                    <label style={{ fontSize: '0.8rem', color: '#475569' }}>
                      Category Label *
                      <input className="crm-input" required value={productForm.categoryLabel} onChange={(e) => setProductForm({ ...productForm, categoryLabel: e.target.value })} />
                    </label>
                    <label style={{ fontSize: '0.8rem', color: '#475569' }}>
                      Unit (Post / Slab / Sq Ft / Ring) *
                      <input className="crm-input" required value={productForm.unitType} onChange={(e) => setProductForm({ ...productForm, unitType: e.target.value })} />
                    </label>
                    <label style={{ fontSize: '0.8rem', color: '#475569' }}>
                      Customer Selling Price (₹) *
                      <input className="crm-input" type="number" required value={productForm.unitPrice} onChange={(e) => setProductForm({ ...productForm, unitPrice: e.target.value })} />
                    </label>
                    <label style={{ fontSize: '0.8rem', color: '#4e3f6e', fontWeight: 700 }}>
                      Factory Employee Making Price (₹/unit) *
                      <input className="crm-input" type="number" required value={productForm.factoryMakingPrice} onChange={(e) => setProductForm({ ...productForm, factoryMakingPrice: e.target.value })} />
                    </label>
                    <label style={{ fontSize: '0.8rem', color: '#475569' }}>
                      Stock Status
                      <select className="crm-input" value={productForm.stockStatus} onChange={(e) => setProductForm({ ...productForm, stockStatus: e.target.value })}>
                        <option value="IN_STOCK">IN_STOCK</option>
                        <option value="MADE_TO_ORDER">MADE_TO_ORDER</option>
                        <option value="OUT_OF_STOCK">OUT_OF_STOCK</option>
                      </select>
                    </label>
                  </div>

                  <label style={{ fontSize: '0.8rem', color: '#475569' }}>
                    Product Photo Upload
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 4 }}>
                      <label className="btn btn-outline btn-sm" style={{ cursor: 'pointer' }}>
                        <Upload size={14} /> Choose Image
                        <input type="file" accept="image/*" hidden onChange={(e) => handleUploadHelper(e.target.files?.[0], 'products', (url) => setProductForm((p) => ({ ...p, image: url })))} />
                      </label>
                      <span style={{ fontSize: '0.78rem', color: '#64748b' }}>{productForm.image}</span>
                    </div>
                  </label>

                  <label style={{ fontSize: '0.8rem', color: '#475569' }}>
                    Description *
                    <textarea rows={3} required className="crm-input" value={productForm.desc} onChange={(e) => setProductForm({ ...productForm, desc: e.target.value })} />
                  </label>

                  <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>
                    {editingProductId ? 'Update Product' : 'Save & Publish Product'}
                  </button>
                </form>
              </div>
            )}
          </>
        )}

        {/* ===================== TAB 3: CUSTOMERS ===================== */}
        {activeTab === 'customers' && (
          <>
            <div className="crm-toolbar">
              <input
                className="crm-search-input"
                placeholder="Search customers by name or phone..."
                value={customerSearch}
                onChange={(e) => setCustomerSearch(e.target.value)}
              />
              <span className="crm-badge purple">Total Customers: {customers.length}</span>
            </div>
            <div className="crm-table-wrap">
              <table className="crm-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Contact</th>
                    <th>State / District</th>
                    <th>Total Orders</th>
                    <th>Total Spent</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.length === 0 ? (
                    <tr><td colSpan={6} style={{ textAlign: 'center', color: '#64748b', padding: 24 }}>No customers recorded yet.</td></tr>
                  ) : (
                    filteredCustomers.map((c) => (
                      <tr key={c.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <span className="crm-avatar-circle">{c.name.slice(0, 2).toUpperCase()}</span>
                            <div>
                              <strong>{c.name}</strong>
                              <div style={{ fontSize: '0.76rem', color: '#64748b' }}>{c.email || 'No email'}</div>
                            </div>
                          </div>
                        </td>
                        <td>{c.phone}</td>
                        <td>{c.district}, {c.state}</td>
                        <td>{c.totalOrders}</td>
                        <td><strong>₹{Number(c.totalSpent).toLocaleString('en-IN')}</strong></td>
                        <td><span className="crm-badge success">Active</span></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ===================== TAB 4: ORDERS ===================== */}
        {activeTab === 'orders' && (
          <>
            <div className="crm-toolbar">
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <input
                  className="crm-search-input"
                  placeholder="Search by ID, name, or phone..."
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                />
                <select className="crm-input" style={{ width: 'auto' }} value={orderStatusFilter} onChange={(e) => setOrderStatusFilter(e.target.value)}>
                  <option value="ALL">All Orders ({orders.length})</option>
                  {['PENDING_PAYMENT', 'CONFIRMED', 'IN_PRODUCTION', 'DISPATCHED', 'DELIVERED', 'CANCELLED'].map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <a href={crmApi.getReportUrl('orders', 'csv')} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                  <Download size={14} /> Export
                </a>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => setOrderModalOpen(true)}>
                  <Plus size={15} /> Add Order
                </button>
              </div>
            </div>

            <div className="crm-table-wrap">
              <table className="crm-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Date & Time</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Payment</th>
                    <th>Order Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.length === 0 ? (
                    <tr><td colSpan={8} style={{ textAlign: 'center', color: '#64748b', padding: 24 }}>No orders placed yet.</td></tr>
                  ) : (
                    filteredOrders.map((ord) => (
                      <tr key={ord.id}>
                        <td><span className="crm-badge purple">{ord.orderNumber}</span></td>
                        <td><strong>{ord.customerName}</strong><br /><span style={{ fontSize: '0.76rem', color: '#64748b' }}>{ord.customerPhone}</span></td>
                        <td style={{ fontSize: '0.78rem', color: '#64748b' }}>{new Date(ord.createdAt).toLocaleString('en-IN')}</td>
                        <td style={{ fontSize: '0.8rem' }}>{ord.items.map((i) => `${i.productTitle} (${i.quantity})`).join(', ')}</td>
                        <td><strong>₹{Number(ord.totalAmount).toLocaleString('en-IN')}</strong></td>
                        <td>
                          <span className={`crm-badge ${ord.paymentStatus === 'PAID' ? 'success' : ord.paymentStatus === 'FAILED' ? 'danger' : 'warning'}`}>
                            {ord.paymentStatus === 'PAID' ? 'Success' : ord.paymentStatus}
                          </span>
                        </td>
                        <td>
                          <select
                            className="crm-input"
                            style={{ width: 'auto', padding: '5px 8px', fontSize: '0.78rem' }}
                            value={ord.orderStatus}
                            onChange={async (e) => {
                              await crmApi.updateOrderStatus(ord.id, e.target.value);
                              showNotice('Order status updated');
                              loadAllData();
                            }}
                          >
                            {['PENDING_PAYMENT', 'CONFIRMED', 'IN_PRODUCTION', 'DISPATCHED', 'DELIVERED', 'CANCELLED'].map((st) => (
                              <option key={st} value={st}>{st}</option>
                            ))}
                          </select>
                        </td>
                        <td>
                          {ord.paymentStatus !== 'PAID' ? (
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={async () => {
                                await crmApi.markOrderPaid(ord.id, 'CASH');
                                showNotice('Order paid & Invoice PDF generated');
                                loadAllData();
                              }}
                            >
                              Mark Paid
                            </button>
                          ) : (
                            <a
                              href={apiUrl(`/api/public/orders/${ord.orderNumber}/invoice?token=${ord.accessToken}`)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-outline btn-sm"
                            >
                              <Download size={14} /> Invoice
                            </a>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {orderModalOpen && (
              <div className="crm-modal-backdrop" onClick={() => setOrderModalOpen(false)}>
                <form
                  className="crm-modal-card"
                  onClick={(e) => e.stopPropagation()}
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await crmApi.createManualOrder({ ...manualOrderForm, quantity: Number(manualOrderForm.quantity) });
                    setOrderModalOpen(false);
                    showNotice('Manual order created');
                    loadAllData();
                  }}
                >
                  <div className="crm-toolbar">
                    <h2 style={{ margin: 0 }}>Create Direct Yard Order</h2>
                    <button type="button" onClick={() => setOrderModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={20} /></button>
                  </div>
                  <div className="crm-form-grid">
                    <input className="crm-input" required placeholder="Customer Name *" value={manualOrderForm.customerName} onChange={(e) => setManualOrderForm({ ...manualOrderForm, customerName: e.target.value })} />
                    <input className="crm-input" required placeholder="10-Digit Mobile *" value={manualOrderForm.customerPhone} onChange={(e) => setManualOrderForm({ ...manualOrderForm, customerPhone: e.target.value })} />
                    <input className="crm-input" required placeholder="State" value={manualOrderForm.shippingState} onChange={(e) => setManualOrderForm({ ...manualOrderForm, shippingState: e.target.value })} />
                    <input className="crm-input" required placeholder="District" value={manualOrderForm.shippingDistrict} onChange={(e) => setManualOrderForm({ ...manualOrderForm, shippingDistrict: e.target.value })} />
                  </div>
                  <select className="crm-input" value={manualOrderForm.productId} onChange={(e) => setManualOrderForm({ ...manualOrderForm, productId: e.target.value })}>
                    {products.map((p) => <option key={p.id} value={p.id}>{p.title} (₹{p.unitPrice}/{p.unitType})</option>)}
                  </select>
                  <input className="crm-input" type="number" min={1} required placeholder="Quantity" value={manualOrderForm.quantity} onChange={(e) => setManualOrderForm({ ...manualOrderForm, quantity: e.target.value })} />
                  <textarea className="crm-input" rows={2} required placeholder="Delivery Address *" value={manualOrderForm.shippingAddress} onChange={(e) => setManualOrderForm({ ...manualOrderForm, shippingAddress: e.target.value })} />
                  <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>Create Order</button>
                </form>
              </div>
            )}
          </>
        )}

        {/* ===================== TAB 5: TRANSACTIONS & INVOICES ===================== */}
        {activeTab === 'transactions' && (
          <div style={{ display: 'grid', gap: 18 }}>
            <div className="crm-table-wrap">
              <table className="crm-table">
                <thead>
                  <tr>
                    <th>Order No</th>
                    <th>Customer</th>
                    <th>Gateway / Method</th>
                    <th>Payment ID</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.length === 0 ? (
                    <tr><td colSpan={7} style={{ textAlign: 'center', color: '#64748b', padding: 24 }}>No payment transactions yet.</td></tr>
                  ) : (
                    transactions.map((t) => (
                      <tr key={t.id}>
                        <td><span className="crm-badge purple">{t.orderNumber}</span></td>
                        <td>{t.customerName}</td>
                        <td>{t.gateway} ({(t.method || '-').toUpperCase()})</td>
                        <td style={{ fontSize: '0.78rem', color: '#64748b' }}>{t.gatewayPaymentId || t.gatewayOrderId || '-'}</td>
                        <td><strong>₹{Number(t.amount).toLocaleString('en-IN')}</strong></td>
                        <td><span className={`crm-badge ${t.status === 'CAPTURED' ? 'success' : t.status === 'FAILED' ? 'danger' : 'warning'}`}>{t.status}</span></td>
                        <td style={{ fontSize: '0.78rem', color: '#64748b' }}>{new Date(t.createdAt).toLocaleString('en-IN')}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="crm-card">
              <h3 style={{ margin: '0 0 12px' }}>Generated Customer Invoice PDFs ({invoices.length})</h3>
              {invoices.length === 0 ? (
                <p style={{ color: '#64748b', margin: 0 }}>Invoices are automatically generated on every successful payment.</p>
              ) : (
                invoices.map((inv) => (
                  <div key={inv.id} className="crm-subbox" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span><strong>{inv.invoiceNumber}</strong> • {inv.orderNumber} • {inv.customerName} — ₹{Number(inv.totalAmount).toLocaleString('en-IN')}</span>
                    <a href={crmApi.getInvoicePdfUrl(inv.invoiceNumber)} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                      <Download size={14} /> Download PDF
                    </a>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ===================== TAB 6: EMPLOYEES (FACTORY PIECE-RATE + SITE PER-DAY + SALARY) ===================== */}
        {activeTab === 'employees' && (
          <div style={{ display: 'grid', gap: 18 }}>
            <div className="crm-toolbar">
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <span className="crm-badge purple">Total Employees: {employeesSummary.length}</span>
                <span className="crm-badge success">Today Factory Entries: {todayFactoryWork.length}</span>
                <span className="crm-badge warning">Today Site Entries: {todaySiteWork.length}</span>
              </div>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setEmployeeModalOpen(true)}>
                <Plus size={15} /> Add Employee
              </button>
            </div>

            {employeesSummary.length === 0 ? (
              <div className="crm-card" style={{ textAlign: 'center', padding: 36 }}>
                <p style={{ color: '#64748b', marginBottom: 14 }}>No employees added yet. Click &quot;Add Employee&quot; to add factory makers and field/site crew.</p>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => setEmployeeModalOpen(true)}>
                  <Plus size={15} /> Add First Employee
                </button>
              </div>
            ) : (
              <>
                {/* Log Daily Work: Factory Making (Post / Slab / Any Product) vs Field Per-Day Salary */}
                <form
                  className="crm-card"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    try {
                      await crmApi.createEmployeeWork({
                        ...newWork,
                        hoursWorked: Number(newWork.hoursWorked),
                        quantityMade: newWork.workType === 'FACTORY' ? Number(newWork.quantityMade) : 0,
                        unitMakingPrice:
                          newWork.workType === 'FACTORY' && newWork.unitMakingPrice !== ''
                            ? Number(newWork.unitMakingPrice)
                            : undefined,
                      });
                      setNewWork((p) => ({ ...p, taskDescription: '' }));
                      showNotice(`Saved ${newWork.workType} work & calculated salary (₹${previewWorkWage})`);
                      loadAllData();
                    } catch (err) {
                      showNotice(err.message);
                    }
                  }}
                >
                  <div className="crm-toolbar" style={{ marginBottom: 14 }}>
                    <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Daily Work Entry & Automatic Salary Calculation</h2>
                    <div className="crm-filter-pills">
                      <button
                        type="button"
                        className={`crm-pill-btn ${newWork.workType === 'FACTORY' ? 'active' : ''}`}
                        onClick={() => setNewWork((p) => ({ ...p, workType: 'FACTORY', siteLocation: 'Tenkasi Factory Yard' }))}
                      >
                        <Factory size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                        Factory Making (Piece Rate)
                      </button>
                      <button
                        type="button"
                        className={`crm-pill-btn ${newWork.workType === 'FIELD' ? 'active' : ''}`}
                        onClick={() => setNewWork((p) => ({ ...p, workType: 'FIELD', siteLocation: 'Client Site' }))}
                      >
                        <HardHat size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                        Site / Field Work (Per-Day)
                      </button>
                    </div>
                  </div>

                  <div className="crm-form-grid">
                    <label style={{ fontSize: '0.78rem', color: '#475569' }}>
                      Select Employee *
                      <select className="crm-input" value={newWork.employeeId} onChange={(e) => setNewWork({ ...newWork, employeeId: e.target.value })}>
                        {employeesSummary.map((emp) => (
                          <option key={emp.id} value={emp.id}>
                            {emp.fullName} (Field: ₹{emp.dailyWage}/day)
                          </option>
                        ))}
                      </select>
                    </label>

                    <label style={{ fontSize: '0.78rem', color: '#475569' }}>
                      Date of Working *
                      <input className="crm-input" type="date" required value={newWork.workDate} onChange={(e) => setNewWork({ ...newWork, workDate: e.target.value })} />
                    </label>

                    {newWork.workType === 'FACTORY' ? (
                      <>
                        <label style={{ fontSize: '0.78rem', color: '#475569' }}>
                          Product Made (Post / Slab / All Products) *
                          <select
                            className="crm-input"
                            value={newWork.productId}
                            onChange={(e) => {
                              const prod = products.find((p) => p.id === e.target.value);
                              setNewWork({
                                ...newWork,
                                productId: e.target.value,
                                unitMakingPrice: String(prod?.factoryMakingPrice ?? 0),
                              });
                            }}
                          >
                            {products.map((p) => (
                              <option key={p.id} value={p.id}>
                                {p.title} (₹{p.factoryMakingPrice || 0}/{p.unitType})
                              </option>
                            ))}
                          </select>
                        </label>
                        <label style={{ fontSize: '0.78rem', color: '#475569' }}>
                          Total Units Made *
                          <input className="crm-input" type="number" min={1} required value={newWork.quantityMade} onChange={(e) => setNewWork({ ...newWork, quantityMade: e.target.value })} />
                        </label>
                        <label style={{ fontSize: '0.78rem', color: '#475569' }}>
                          Making Price / Unit (₹ Admin Price)
                          <input className="crm-input" type="number" min={0} required value={newWork.unitMakingPrice} onChange={(e) => setNewWork({ ...newWork, unitMakingPrice: e.target.value })} />
                        </label>
                      </>
                    ) : (
                      <>
                        <label style={{ fontSize: '0.78rem', color: '#475569' }}>
                          Attendance Status *
                          <select className="crm-input" value={newWork.attendanceStatus} onChange={(e) => setNewWork({ ...newWork, attendanceStatus: e.target.value })}>
                            <option value="PRESENT">Full Day (100% of ₹{selectedWorkEmp?.dailyWage || 0})</option>
                            <option value="HALF_DAY">Half Day (50% of ₹{selectedWorkEmp?.dailyWage || 0})</option>
                            <option value="ABSENT">Absent (₹0)</option>
                          </select>
                        </label>
                        <label style={{ fontSize: '0.78rem', color: '#475569' }}>
                          Link Site Project (Optional)
                          <select className="crm-input" value={newWork.projectId} onChange={(e) => setNewWork({ ...newWork, projectId: e.target.value })}>
                            <option value="">-- General Site --</option>
                            {crmProjects.map((pr) => <option key={pr.id} value={pr.id}>{pr.title}</option>)}
                          </select>
                        </label>
                        <label style={{ fontSize: '0.78rem', color: '#475569' }}>
                          Site Location
                          <input className="crm-input" value={newWork.siteLocation} onChange={(e) => setNewWork({ ...newWork, siteLocation: e.target.value })} />
                        </label>
                      </>
                    )}

                    <label style={{ fontSize: '0.78rem', color: '#475569' }}>
                      Hours Worked
                      <input className="crm-input" type="number" step="0.5" min={0.5} value={newWork.hoursWorked} onChange={(e) => setNewWork({ ...newWork, hoursWorked: e.target.value })} />
                    </label>
                    <label style={{ fontSize: '0.78rem', color: '#475569' }}>
                      Notes / Task Details
                      <input className="crm-input" placeholder="Optional note" value={newWork.taskDescription} onChange={(e) => setNewWork({ ...newWork, taskDescription: e.target.value })} />
                    </label>
                  </div>

                  <div className="crm-subbox" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, flexWrap: 'wrap', gap: 10 }}>
                    <div>
                      <span style={{ fontSize: '0.84rem', color: '#475569' }}>Calculated Day Salary ({newWork.workType}): </span>
                      <strong style={{ fontSize: '1.15rem', color: '#059669' }}>₹{previewWorkWage.toLocaleString('en-IN')}</strong>
                    </div>
                    <button type="submit" className="btn btn-primary btn-sm">Save Work & Add to Salary</button>
                  </div>
                </form>

                {/* Today's Factory vs Site Working Summary */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 16 }}>
                  <div className="crm-card">
                    <h3 style={{ margin: '0 0 10px', fontSize: '1rem' }}>Today&apos;s Factory Working Employees ({todayFactoryWork.length})</h3>
                    {todayFactoryWork.length === 0 ? (
                      <p style={{ fontSize: '0.84rem', color: '#64748b', margin: 0 }}>No factory production logged for today ({todayStr}).</p>
                    ) : (
                      todayFactoryWork.map((w) => (
                        <div key={w.id} className="crm-subbox" style={{ marginBottom: 8, fontSize: '0.83rem' }}>
                          <strong>{w.employeeName}</strong> — {w.quantityMade} × {w.productTitle} @ ₹{w.unitMakingPrice} = <strong style={{ color: '#059669' }}>₹{w.dailySalaryEarned}</strong>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="crm-card">
                    <h3 style={{ margin: '0 0 10px', fontSize: '1rem' }}>Today&apos;s Site / Field Working Employees ({todaySiteWork.length})</h3>
                    {todaySiteWork.length === 0 ? (
                      <p style={{ fontSize: '0.84rem', color: '#64748b', margin: 0 }}>No field site attendance logged for today ({todayStr}).</p>
                    ) : (
                      todaySiteWork.map((w) => (
                        <div key={w.id} className="crm-subbox" style={{ marginBottom: 8, fontSize: '0.83rem' }}>
                          <strong>{w.employeeName}</strong> — {w.siteLocation} ({w.attendanceStatus}) = <strong style={{ color: '#059669' }}>₹{w.dailySalaryEarned}</strong>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Employee Full Account: Work Dates, Expenses, GPay/Cash Salary Payouts */}
                <div className="crm-card">
                  <div className="crm-toolbar" style={{ marginBottom: 14 }}>
                    <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Employee Account, Salary & GPay/Cash Settlement</h2>
                    <select
                      className="crm-input"
                      style={{ width: 'auto', minWidth: 240 }}
                      value={selectedEmployeeId}
                      onChange={(e) => {
                        setSelectedEmployeeId(e.target.value);
                        setSalaryPay((p) => ({ ...p, employeeId: e.target.value }));
                      }}
                    >
                      {employeesSummary.map((emp) => (
                        <option key={emp.id} value={emp.id}>
                          {emp.fullName} ({emp.role})
                        </option>
                      ))}
                    </select>
                  </div>

                  {activeEmployee && (
                    <div style={{ display: 'grid', gap: 16 }}>
                      <div className="crm-kpi-grid">
                        <div className="crm-subbox">
                          <div style={{ fontSize: '0.76rem', color: '#64748b' }}>Factory Making Earnings</div>
                          <strong style={{ fontSize: '1.2rem' }}>₹{activeEmployee.factoryEarnings.toLocaleString('en-IN')}</strong>
                          <div style={{ fontSize: '0.75rem', color: '#475569' }}>{activeEmployee.factoryDays} factory days</div>
                        </div>
                        <div className="crm-subbox">
                          <div style={{ fontSize: '0.76rem', color: '#64748b' }}>Field Site Earnings (₹{activeEmployee.dailyWage}/day)</div>
                          <strong style={{ fontSize: '1.2rem' }}>₹{activeEmployee.fieldEarnings.toLocaleString('en-IN')}</strong>
                          <div style={{ fontSize: '0.75rem', color: '#475569' }}>{activeEmployee.fieldDays} field days</div>
                        </div>
                        <div className="crm-subbox">
                          <div style={{ fontSize: '0.76rem', color: '#64748b' }}>Approved Expenses</div>
                          <strong style={{ fontSize: '1.2rem' }}>₹{activeEmployee.approvedExpenses.toLocaleString('en-IN')}</strong>
                        </div>
                        <div className="crm-subbox">
                          <div style={{ fontSize: '0.76rem', color: '#64748b' }}>Paid (GPay ₹{activeEmployee.gpayPaid} | Cash ₹{activeEmployee.cashPaid})</div>
                          <strong style={{ fontSize: '1.2rem', color: '#059669' }}>₹{activeEmployee.totalPaid.toLocaleString('en-IN')}</strong>
                        </div>
                        <div className="crm-subbox">
                          <div style={{ fontSize: '0.76rem', color: '#64748b' }}>Net Balance Salary Due</div>
                          <strong style={{ fontSize: '1.2rem', color: activeEmployee.balanceDue > 0 ? '#dc2626' : '#059669' }}>
                            ₹{activeEmployee.balanceDue.toLocaleString('en-IN')}
                          </strong>
                        </div>
                      </div>

                      <form
                        className="crm-subbox"
                        onSubmit={async (e) => {
                          e.preventDefault();
                          await crmApi.payEmployeeSalary({
                            employeeId: activeEmployee.id,
                            daysPaid: activeEmployee.daysWorked,
                            grossWage: activeEmployee.earnedWage,
                            expenseReimbursement: activeEmployee.approvedExpenses,
                            netPaid: Number(salaryPay.netPaid),
                            paymentMethod: salaryPay.paymentMethod,
                            referenceNote: salaryPay.referenceNote,
                          });
                          setSalaryPay((p) => ({ ...p, netPaid: '', referenceNote: '' }));
                          showNotice(`Salary paid via ${salaryPay.paymentMethod}`);
                          loadAllData();
                        }}
                      >
                        <div className="crm-toolbar" style={{ marginBottom: 10 }}>
                          <strong>Pay Salary — {activeEmployee.fullName} (GPay: {activeEmployee.gpayNumber || activeEmployee.phone})</strong>
                          <div style={{ display: 'flex', gap: 8 }}>
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              onClick={async () => {
                                const nextWage = window.prompt(`Update Field Per-Day Salary (₹) for ${activeEmployee.fullName}:`, String(activeEmployee.dailyWage));
                                if (nextWage && Number(nextWage) >= 0) {
                                  await crmApi.updateEmployee(activeEmployee.id, { dailyWage: Number(nextWage) });
                                  showNotice('Field per-day salary updated');
                                  loadAllData();
                                }
                              }}
                            >
                              Edit Field Per-Day Rate
                            </button>
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              style={{ color: '#dc2626' }}
                              onClick={async () => {
                                await crmApi.deleteEmployee(activeEmployee.id);
                                showNotice('Employee moved to Recovery Bin');
                                loadAllData();
                              }}
                            >
                              <Trash2 size={14} /> Move to Trash
                            </button>
                          </div>
                        </div>

                        <div className="crm-form-grid">
                          <select className="crm-input" value={salaryPay.paymentMethod} onChange={(e) => setSalaryPay({ ...salaryPay, paymentMethod: e.target.value })}>
                            <option value="GPAY">GPay / UPI</option>
                            <option value="CASH">Cash</option>
                            <option value="BANK_TRANSFER">Bank Transfer</option>
                          </select>
                          <input className="crm-input" required type="number" placeholder={`Pay Amount ₹ (Due: ${activeEmployee.balanceDue})`} value={salaryPay.netPaid} onChange={(e) => setSalaryPay({ ...salaryPay, netPaid: e.target.value })} />
                          <input className="crm-input" placeholder="GPay Reference / Note" value={salaryPay.referenceNote} onChange={(e) => setSalaryPay({ ...salaryPay, referenceNote: e.target.value })} />
                          <button type="submit" className="btn btn-primary btn-sm">Pay & Settle</button>
                        </div>
                      </form>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
                        <div className="crm-subbox">
                          <strong style={{ display: 'block', marginBottom: 8 }}>Dates of Working ({activeEmployee.workLogs.length})</strong>
                          {activeEmployee.workLogs.map((w) => (
                            <div key={w.id} style={{ fontSize: '0.8rem', padding: '6px 0', borderBottom: '1px solid #e2e8f0' }}>
                              <strong>{w.workDate}</strong> [{w.workType}] • {w.taskDescription} — <strong style={{ color: '#059669' }}>₹{w.dailySalaryEarned}</strong>
                            </div>
                          ))}
                        </div>

                        <div className="crm-subbox">
                          <strong style={{ display: 'block', marginBottom: 8 }}>Employee Expenses ({activeEmployee.expenses.length})</strong>
                          {activeEmployee.expenses.map((ex) => (
                            <div key={ex.id} style={{ fontSize: '0.8rem', padding: '6px 0', borderBottom: '1px solid #e2e8f0' }}>
                              <strong>{ex.expenseDate}</strong> • {ex.category}: ₹{ex.amount} ({ex.approvalStatus})
                            </div>
                          ))}
                        </div>

                        <div className="crm-subbox">
                          <strong style={{ display: 'block', marginBottom: 8 }}>Salary Payouts ({activeEmployee.salaryPayments.length})</strong>
                          {activeEmployee.salaryPayments.map((sp) => (
                            <div key={sp.id} style={{ fontSize: '0.8rem', padding: '6px 0', borderBottom: '1px solid #e2e8f0' }}>
                              <strong>{sp.paymentDate}</strong> • ₹{sp.netPaid} via <strong>{sp.paymentMethod}</strong> {sp.referenceNote ? `(${sp.referenceNote})` : ''}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}

            {employeeModalOpen && (
              <div className="crm-modal-backdrop" onClick={() => setEmployeeModalOpen(false)}>
                <form
                  className="crm-modal-card"
                  onClick={(e) => e.stopPropagation()}
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await crmApi.createEmployee({ ...newEmployee, dailyWage: Number(newEmployee.dailyWage) });
                    setNewEmployee({ fullName: '', phone: '', role: 'Precast Mason', dailyWage: 900, gpayNumber: '' });
                    setEmployeeModalOpen(false);
                    showNotice('Employee added');
                    loadAllData();
                  }}
                >
                  <div className="crm-toolbar">
                    <h2 style={{ margin: 0 }}>Add Company Employee</h2>
                    <button type="button" onClick={() => setEmployeeModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={20} /></button>
                  </div>
                  <div className="crm-form-grid">
                    <input className="crm-input" required placeholder="Full Name *" value={newEmployee.fullName} onChange={(e) => setNewEmployee({ ...newEmployee, fullName: e.target.value })} />
                    <input className="crm-input" required placeholder="Phone Number *" value={newEmployee.phone} onChange={(e) => setNewEmployee({ ...newEmployee, phone: e.target.value })} />
                    <input className="crm-input" required placeholder="Role (Mason / Driver / Yard)" value={newEmployee.role} onChange={(e) => setNewEmployee({ ...newEmployee, role: e.target.value })} />
                    <input className="crm-input" required type="number" placeholder="Field Per-Day Salary ₹ *" value={newEmployee.dailyWage} onChange={(e) => setNewEmployee({ ...newEmployee, dailyWage: e.target.value })} />
                  </div>
                  <input className="crm-input" placeholder="GPay UPI Mobile Number (optional)" value={newEmployee.gpayNumber} onChange={(e) => setNewEmployee({ ...newEmployee, gpayNumber: e.target.value })} />
                  <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>Save Employee</button>
                </form>
              </div>
            )}
          </div>
        )}

        {/* ===================== TAB 7: EMPLOYEE EXPENSES ===================== */}
        {activeTab === 'expenses' && (
          <div style={{ display: 'grid', gap: 16 }}>
            <form
              className="crm-card"
              onSubmit={async (e) => {
                e.preventDefault();
                await crmApi.createEmployeeExpense({ ...newExpense, amount: Number(newExpense.amount) });
                setNewExpense((p) => ({ ...p, amount: '', description: '' }));
                showNotice('Expense recorded');
                loadAllData();
              }}
            >
              <h2 style={{ margin: '0 0 12px', fontSize: '1.1rem' }}>Log Employee / Site Expense</h2>
              <div className="crm-form-grid">
                <select className="crm-input" required value={newExpense.employeeId} onChange={(e) => setNewExpense({ ...newExpense, employeeId: e.target.value })}>
                  <option value="">-- Select Employee --</option>
                  {employeesSummary.map((emp) => <option key={emp.id} value={emp.id}>{emp.fullName}</option>)}
                </select>
                <select className="crm-input" value={newExpense.projectId} onChange={(e) => setNewExpense({ ...newExpense, projectId: e.target.value })}>
                  <option value="">-- Link Project (Optional) --</option>
                  {crmProjects.map((pr) => <option key={pr.id} value={pr.id}>{pr.title}</option>)}
                </select>
                <input className="crm-input" type="date" value={newExpense.expenseDate} onChange={(e) => setNewExpense({ ...newExpense, expenseDate: e.target.value })} />
                <select className="crm-input" value={newExpense.category} onChange={(e) => setNewExpense({ ...newExpense, category: e.target.value })}>
                  {['FUEL', 'CRANE_RENT', 'FOOD', 'RAW_MATERIAL', 'REPAIR', 'TRANSPORT', 'OTHER'].map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <input className="crm-input" required type="number" placeholder="Amount ₹ *" value={newExpense.amount} onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })} />
                <input className="crm-input" required placeholder="Description *" value={newExpense.description} onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })} />
                <button type="submit" className="btn btn-primary btn-sm"><Plus size={15} /> Add Expense</button>
              </div>
            </form>

            <div className="crm-table-wrap">
              <table className="crm-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Employee</th>
                    <th>Category</th>
                    <th>Description</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {expenses.length === 0 ? (
                    <tr><td colSpan={7} style={{ textAlign: 'center', color: '#64748b', padding: 24 }}>No expenses recorded yet.</td></tr>
                  ) : (
                    expenses.map((ex) => (
                      <tr key={ex.id}>
                        <td>{ex.expenseDate}</td>
                        <td><strong>{ex.employeeName}</strong></td>
                        <td>{ex.category}</td>
                        <td>{ex.description}</td>
                        <td><strong>₹{ex.amount}</strong></td>
                        <td><span className={`crm-badge ${ex.approvalStatus === 'APPROVED' ? 'success' : ex.approvalStatus === 'REJECTED' ? 'danger' : 'warning'}`}>{ex.approvalStatus}</span></td>
                        <td>
                          {ex.approvalStatus === 'PENDING' && (
                            <button type="button" className="btn btn-primary btn-sm" onClick={async () => { await crmApi.approveExpense(ex.id, 'APPROVED'); loadAllData(); }}>Approve</button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ===================== TAB 8: PROJECTS (CREW, MATERIALS, DAYS, PROFIT) ===================== */}
        {activeTab === 'crm-projects' && (
          <div style={{ display: 'grid', gap: 18 }}>
            <form
              className="crm-card"
              onSubmit={async (e) => {
                e.preventDefault();
                await crmApi.createCrmProject({
                  title: newCrmProject.title,
                  location: newCrmProject.location,
                  clientName: newCrmProject.clientName,
                  status: newCrmProject.status,
                  startDate: newCrmProject.startDate,
                  endDate: newCrmProject.endDate || undefined,
                  assignedEmployeeIds: newCrmProject.assignedEmployeeIds,
                  materialsUsed: [
                    {
                      name: newCrmProject.materialName,
                      quantity: Number(newCrmProject.materialQty),
                      unit: newCrmProject.materialUnit,
                      cost: Number(newCrmProject.materialCost),
                    },
                  ],
                  totalRevenue: Number(newCrmProject.totalRevenue),
                  runningFeet: Number(newCrmProject.runningFeet),
                });
                setNewCrmProject({
                  title: '',
                  location: 'Tenkasi',
                  clientName: '',
                  status: 'ONGOING',
                  startDate: new Date().toISOString().slice(0, 10),
                  endDate: '',
                  assignedEmployeeIds: [],
                  materialName: 'Precast Panels & Pillars',
                  materialQty: 100,
                  materialUnit: 'Nos',
                  materialCost: 0,
                  totalRevenue: 0,
                  runningFeet: 0,
                });
                showNotice('Project created');
                loadAllData();
              }}
            >
              <h2 style={{ margin: '0 0 12px', fontSize: '1.1rem' }}>Create Site Project (Employees, Materials Count, Days, Expenses & Revenue)</h2>
              <div className="crm-form-grid">
                <input className="crm-input" required placeholder="Project Title *" value={newCrmProject.title} onChange={(e) => setNewCrmProject({ ...newCrmProject, title: e.target.value })} />
                <input className="crm-input" required placeholder="Location *" value={newCrmProject.location} onChange={(e) => setNewCrmProject({ ...newCrmProject, location: e.target.value })} />
                <input className="crm-input" placeholder="Client Name" value={newCrmProject.clientName} onChange={(e) => setNewCrmProject({ ...newCrmProject, clientName: e.target.value })} />
                <select className="crm-input" value={newCrmProject.status} onChange={(e) => setNewCrmProject({ ...newCrmProject, status: e.target.value })}>
                  <option value="ONGOING">ONGOING</option>
                  <option value="COMPLETED">COMPLETED</option>
                </select>
                <input className="crm-input" type="date" value={newCrmProject.startDate} onChange={(e) => setNewCrmProject({ ...newCrmProject, startDate: e.target.value })} />
                <input className="crm-input" placeholder="Material Name" value={newCrmProject.materialName} onChange={(e) => setNewCrmProject({ ...newCrmProject, materialName: e.target.value })} />
                <input className="crm-input" type="number" placeholder="Materials Count" value={newCrmProject.materialQty} onChange={(e) => setNewCrmProject({ ...newCrmProject, materialQty: e.target.value })} />
                <input className="crm-input" type="number" placeholder="Materials / Site Expense ₹" value={newCrmProject.materialCost} onChange={(e) => setNewCrmProject({ ...newCrmProject, materialCost: e.target.value })} />
                <input className="crm-input" type="number" placeholder="Total Revenue ₹" value={newCrmProject.totalRevenue} onChange={(e) => setNewCrmProject({ ...newCrmProject, totalRevenue: e.target.value })} />
              </div>

              {employeesSummary.length > 0 && (
                <div style={{ marginTop: 10, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', fontSize: '0.84rem' }}>
                  <strong>Assign Working Employees:</strong>
                  {employeesSummary.map((emp) => {
                    const checked = newCrmProject.assignedEmployeeIds.includes(emp.id);
                    return (
                      <label key={emp.id} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            setNewCrmProject((p) => ({
                              ...p,
                              assignedEmployeeIds: checked
                                ? p.assignedEmployeeIds.filter((id) => id !== emp.id)
                                : [...p.assignedEmployeeIds, emp.id],
                            }));
                          }}
                        />
                        {emp.fullName}
                      </label>
                    );
                  })}
                </div>
              )}

              <button type="submit" className="btn btn-primary btn-sm" style={{ marginTop: 12 }}>
                <Plus size={15} /> Save Project
              </button>
            </form>

            {crmProjects.map((pr) => (
              <div key={pr.id} className="crm-card">
                <div className="crm-toolbar">
                  <div>
                    <strong style={{ fontSize: '1.1rem' }}>{pr.title}</strong> — {pr.location} ({pr.status})
                    <div style={{ fontSize: '0.82rem', color: '#64748b' }}>
                      Start: {pr.startDate} • Days Working: <strong>{pr.daysOfWorking}</strong> ({pr.workDates.join(', ')})
                    </div>
                  </div>
                  <button type="button" className="btn btn-outline btn-sm" onClick={async () => { await crmApi.deleteCrmProject(pr.id); showNotice('Moved to Recovery Bin'); loadAllData(); }}>
                    <Trash2 size={14} /> Trash
                  </button>
                </div>

                <div className="crm-kpi-grid" style={{ marginTop: 12 }}>
                  <div className="crm-subbox">
                    <div style={{ fontSize: '0.76rem', color: '#64748b' }}>Working Employees</div>
                    <strong>{pr.assignedEmployees?.length ? pr.assignedEmployees.map((e) => e.fullName).join(', ') : 'None assigned'}</strong>
                  </div>
                  <div className="crm-subbox">
                    <div style={{ fontSize: '0.76rem', color: '#64748b' }}>Materials Count</div>
                    <strong>{pr.totalMaterialsCount} items</strong>
                  </div>
                  <div className="crm-subbox">
                    <div style={{ fontSize: '0.76rem', color: '#64748b' }}>Total Expenses</div>
                    <strong style={{ color: '#b45309' }}>₹{Number(pr.computedTotalExpenses).toLocaleString('en-IN')}</strong>
                  </div>
                  <div className="crm-subbox">
                    <div style={{ fontSize: '0.76rem', color: '#64748b' }}>Revenue & Net Profit</div>
                    <strong style={{ color: '#059669' }}>
                      Rev ₹{Number(pr.totalRevenue).toLocaleString('en-IN')} | Net ₹{Number(pr.netProfit).toLocaleString('en-IN')}
                    </strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ===================== TAB 9: PROJECT COMPLETION GALLERY ===================== */}
        {activeTab === 'gallery' && (
          <div style={{ display: 'grid', gap: 16 }}>
            <form
              className="crm-card"
              onSubmit={async (e) => {
                e.preventDefault();
                await crmApi.createProject(newGalleryPhoto);
                setNewGalleryPhoto({ title: '', location: 'Tenkasi', imageUrl: '/images/IMG_20260214_153436.jpg', stageLabel: 'COMPLETED', caption: '' });
                showNotice('Project photo uploaded');
                loadAllData();
              }}
            >
              <h2 style={{ margin: '0 0 12px', fontSize: '1.1rem' }}>Upload Project / Completion Photo</h2>
              <div className="crm-form-grid">
                <input className="crm-input" required placeholder="Photo Title *" value={newGalleryPhoto.title} onChange={(e) => setNewGalleryPhoto({ ...newGalleryPhoto, title: e.target.value })} />
                <input className="crm-input" required placeholder="Location *" value={newGalleryPhoto.location} onChange={(e) => setNewGalleryPhoto({ ...newGalleryPhoto, location: e.target.value })} />
                <select className="crm-input" value={newGalleryPhoto.stageLabel} onChange={(e) => setNewGalleryPhoto({ ...newGalleryPhoto, stageLabel: e.target.value })}>
                  <option value="COMPLETED">COMPLETED</option>
                  <option value="IN_PROGRESS">IN_PROGRESS</option>
                  <option value="BEFORE_AFTER">BEFORE_AFTER</option>
                </select>
                <label className="crm-input" style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                  <Upload size={15} /> Choose Photo
                  <input type="file" accept="image/*" hidden onChange={(e) => handleUploadHelper(e.target.files?.[0], 'projects', (url) => setNewGalleryPhoto((p) => ({ ...p, imageUrl: url })))} />
                </label>
                <button type="submit" className="btn btn-primary btn-sm"><Plus size={15} /> Add Photo</button>
              </div>
            </form>
            <div className="crm-card" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: 14 }}>
              {galleryPhotos.map((p) => (
                <div key={p.id} style={{ border: '1px solid #e2e8f0', borderRadius: 14, overflow: 'hidden', background: '#fff' }}>
                  <img src={p.imageUrl} alt={p.title} style={{ width: '100%', height: 130, objectFit: 'cover' }} />
                  <div style={{ padding: 10 }}>
                    <strong style={{ fontSize: '0.86rem' }}>{p.title}</strong>
                    <div style={{ fontSize: '0.76rem', color: '#64748b', margin: '4px 0' }}>{p.location}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="crm-badge success">{p.stageLabel}</span>
                      <button type="button" onClick={async () => { await crmApi.deleteProject(p.id); loadAllData(); }} style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer' }}><Trash2 size={15} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================== TAB 10: CUSTOMER REVIEWS (MATCHING REFERENCE KPI TILES) ===================== */}
        {activeTab === 'reviews' && (
          <div style={{ display: 'grid', gap: 18 }}>
            <div className="crm-kpi-grid">
              <div className="crm-accent-kpi"><strong>{reviews.length}</strong><span>Total Reviews</span></div>
              <div className="crm-accent-kpi"><strong>{approvedRevCount}</strong><span>Approved</span></div>
              <div className="crm-accent-kpi"><strong>{pendingRevCount}</strong><span>Pending</span></div>
              <div className="crm-accent-kpi"><strong>{avgRating} ★</strong><span>Avg Rating</span></div>
            </div>

            <div className="crm-table-wrap">
              <table className="crm-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Location</th>
                    <th>Rating</th>
                    <th>Comment</th>
                    <th>Status</th>
                    <th>Approve / Hide</th>
                  </tr>
                </thead>
                <tbody>
                  {reviews.map((r) => (
                    <tr key={r.id}>
                      <td><strong>{r.name}</strong></td>
                      <td>{r.location}</td>
                      <td style={{ color: '#f59e0b' }}>{'★'.repeat(r.stars)}</td>
                      <td style={{ maxWidth: 360 }}>{r.quote}</td>
                      <td><span className={`crm-badge ${r.status === 'APPROVED' ? 'success' : r.status === 'PENDING' ? 'warning' : 'danger'}`}>{r.status}</span></td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          {r.status !== 'APPROVED' && (
                            <button type="button" className="btn btn-primary btn-sm" onClick={async () => { await crmApi.updateReviewStatus(r.id, 'APPROVED'); loadAllData(); }}><Check size={14} /></button>
                          )}
                          {r.status !== 'HIDDEN' && (
                            <button type="button" className="btn btn-outline btn-sm" onClick={async () => { await crmApi.updateReviewStatus(r.id, 'HIDDEN'); loadAllData(); }}><X size={14} /></button>
                          )}
                          <button type="button" className="btn btn-outline btn-sm" style={{ color: '#dc2626' }} onClick={async () => { await crmApi.deleteReview(r.id); loadAllData(); }}><Trash2 size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ===================== TAB 11: STATE SHIPPING RATES ===================== */}
        {activeTab === 'shipping' && (
          <>
            <div className="crm-toolbar">
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span className="crm-badge purple">Total Routes: {shipping.length}</span>
                <input
                  className="crm-search-input"
                  placeholder="Search state or district..."
                  value={shippingSearch}
                  onChange={(e) => setShippingSearch(e.target.value)}
                />
              </div>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setShippingModalOpen(true)}>
                <Plus size={15} /> Add New State Route
              </button>
            </div>

            <div className="crm-table-wrap">
              <table className="crm-table">
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>State Name</th>
                    <th>District</th>
                    <th>Shipping (₹)</th>
                    <th>Free Above (₹)</th>
                    <th>Est. Delivery</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredShipping.map((s, idx) => (
                    <tr key={s.id}>
                      <td>{idx + 1}</td>
                      <td><strong>{s.stateName}</strong></td>
                      <td>{s.districtName}</td>
                      <td>₹{Number(s.baseCharge).toLocaleString('en-IN')}</td>
                      <td>₹{Number(s.freeAboveAmount).toLocaleString('en-IN')}</td>
                      <td>{s.estimatedDays}</td>
                      <td>
                        <button type="button" className="btn btn-outline btn-sm" style={{ color: '#dc2626' }} onClick={async () => { await crmApi.deleteShipping(s.id); loadAllData(); }}>
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {shippingModalOpen && (
              <div className="crm-modal-backdrop" onClick={() => setShippingModalOpen(false)}>
                <form
                  className="crm-modal-card"
                  onClick={(e) => e.stopPropagation()}
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await crmApi.createShipping({ ...newShipping, baseCharge: Number(newShipping.baseCharge), freeAboveAmount: Number(newShipping.freeAboveAmount) });
                    setShippingModalOpen(false);
                    showNotice('State shipping route added');
                    loadAllData();
                  }}
                >
                  <div className="crm-toolbar">
                    <h2 style={{ margin: 0 }}>Add State Shipping Rate</h2>
                    <button type="button" onClick={() => setShippingModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={20} /></button>
                  </div>
                  <div className="crm-form-grid">
                    <input className="crm-input" required placeholder="State Name *" value={newShipping.stateName} onChange={(e) => setNewShipping({ ...newShipping, stateName: e.target.value })} />
                    <input className="crm-input" required placeholder="District Name *" value={newShipping.districtName} onChange={(e) => setNewShipping({ ...newShipping, districtName: e.target.value })} />
                    <input className="crm-input" required type="number" placeholder="Base Charge ₹ *" value={newShipping.baseCharge} onChange={(e) => setNewShipping({ ...newShipping, baseCharge: e.target.value })} />
                    <input className="crm-input" required type="number" placeholder="Free Above ₹" value={newShipping.freeAboveAmount} onChange={(e) => setNewShipping({ ...newShipping, freeAboveAmount: e.target.value })} />
                  </div>
                  <input className="crm-input" required placeholder="Estimated Delivery (e.g. 2-4 Days)" value={newShipping.estimatedDays} onChange={(e) => setNewShipping({ ...newShipping, estimatedDays: e.target.value })} />
                  <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>Save Route</button>
                </form>
              </div>
            )}
          </>
        )}

        {/* ===================== TAB 12: SLIDERS & SITE ASSETS ===================== */}
        {activeTab === 'slides' && (
          <div style={{ display: 'grid', gap: 18 }}>
            <div className="crm-toolbar">
              <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Website Hero Sliders ({slides.length})</h2>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setSlideModalOpen(true)}>
                <Plus size={15} /> Add Slider Image
              </button>
            </div>

            <div className="crm-card" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
              {slides.map((s) => (
                <div key={s.id} style={{ border: '1px solid #e2e8f0', borderRadius: 16, overflow: 'hidden', background: '#fff' }}>
                  <img src={s.imageUrl} alt={s.altText} style={{ width: '100%', height: 140, objectFit: 'cover' }} />
                  <div style={{ padding: 12, display: 'grid', gap: 8 }}>
                    <strong>{s.title}</strong>
                    <span className="crm-badge success" style={{ width: 'fit-content' }}>● Live on Website</span>
                    <button type="button" className="btn btn-outline btn-sm" style={{ color: '#dc2626', justifyContent: 'center' }} onClick={async () => { await crmApi.deleteSlide(s.id); loadAllData(); }}>
                      <Trash2 size={14} /> Delete Banner
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="crm-card">
              <h3 style={{ margin: '0 0 12px' }}>Database Logos & Media Assets ({siteAssets.length})</h3>
              {siteAssets.map((a) => (
                <div key={a.id} className="crm-subbox" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap', gap: 10 }}>
                  <span><strong>{a.assetKey}</strong> — {a.title} ({a.assetUrl})</span>
                  <label className="btn btn-outline btn-sm" style={{ cursor: 'pointer' }}>
                    <Upload size={14} /> Replace Asset
                    <input type="file" hidden onChange={(e) => handleUploadHelper(e.target.files?.[0], 'assets', async (url) => { await crmApi.updateAsset(a.id, { assetUrl: url }); loadAllData(); })} />
                  </label>
                </div>
              ))}
            </div>

            {slideModalOpen && (
              <div className="crm-modal-backdrop" onClick={() => setSlideModalOpen(false)}>
                <form
                  className="crm-modal-card"
                  onClick={(e) => e.stopPropagation()}
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await crmApi.createSlide(newSlide);
                    setSlideModalOpen(false);
                    showNotice('Slider image added');
                    loadAllData();
                  }}
                >
                  <div className="crm-toolbar">
                    <h2 style={{ margin: 0 }}>New Hero Slider Banner</h2>
                    <button type="button" onClick={() => setSlideModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={20} /></button>
                  </div>
                  <input className="crm-input" required placeholder="Slide Title *" value={newSlide.title} onChange={(e) => setNewSlide({ ...newSlide, title: e.target.value })} />
                  <label className="btn btn-outline btn-sm" style={{ cursor: 'pointer', width: 'fit-content' }}>
                    <Upload size={14} /> Choose Banner Image
                    <input type="file" accept="image/*" hidden onChange={(e) => handleUploadHelper(e.target.files?.[0], 'slides', (url) => setNewSlide((p) => ({ ...p, imageUrl: url })))} />
                  </label>
                  <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>Save & Sync to Website</button>
                </form>
              </div>
            )}
          </div>
        )}

        {/* ===================== TAB 13: OFFERS & BANNERS (STRICTLY DB-ONLY) ===================== */}
        {activeTab === 'offers' && (
          <div style={{ display: 'grid', gap: 16 }}>
            <div className="crm-toolbar">
              <p style={{ margin: 0, fontSize: '0.86rem', color: '#64748b' }}>
                Zero hardcoded offers: ONLY active offers listed here are displayed on your public website.
              </p>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setOfferModalOpen(true)}>
                <Plus size={15} /> Create Offer
              </button>
            </div>

            {offers.length === 0 ? (
              <div className="crm-card" style={{ textAlign: 'center', padding: 36 }}>
                <p style={{ color: '#64748b', marginBottom: 14 }}>No offers in database right now. Public Offers section is cleanly hidden until you create an offer.</p>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => setOfferModalOpen(true)}>
                  <Plus size={15} /> Create First Offer
                </button>
              </div>
            ) : (
              <div className="crm-card" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: 16 }}>
                {offers.map((o) => (
                  <div key={o.id} className="crm-subbox" style={{ display: 'grid', gap: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="crm-badge purple">{o.code}</span>
                      <span className={`crm-badge ${o.isActive ? 'success' : 'warning'}`}>{o.isActive ? 'Live on Website' : 'Disabled'}</span>
                    </div>
                    <strong>{o.title}</strong>
                    <div style={{ fontSize: '0.84rem', color: '#475569' }}>{o.bannerText}</div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button type="button" className="btn btn-outline btn-sm" onClick={async () => { await crmApi.updateOffer(o.id, { isActive: !o.isActive }); loadAllData(); }}>
                        {o.isActive ? 'Disable' : 'Enable'}
                      </button>
                      <button type="button" className="btn btn-outline btn-sm" style={{ color: '#dc2626' }} onClick={async () => { await crmApi.deleteOffer(o.id); loadAllData(); }}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {offerModalOpen && (
              <div className="crm-modal-backdrop" onClick={() => setOfferModalOpen(false)}>
                <form
                  className="crm-modal-card"
                  onClick={(e) => e.stopPropagation()}
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await crmApi.createOffer({ ...newOffer, discountValue: Number(newOffer.discountValue), minOrderAmount: Number(newOffer.minOrderAmount) });
                    setNewOffer({ code: '', title: '', bannerText: '', discountType: 'PERCENT', discountValue: 5, minOrderAmount: 10000, showInBanner: true });
                    setOfferModalOpen(false);
                    showNotice('Offer published to website');
                    loadAllData();
                  }}
                >
                  <div className="crm-toolbar">
                    <h2 style={{ margin: 0 }}>New Website Offer</h2>
                    <button type="button" onClick={() => setOfferModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={20} /></button>
                  </div>
                  <div className="crm-form-grid">
                    <input className="crm-input" required placeholder="Promo Code (e.g. FEST10) *" value={newOffer.code} onChange={(e) => setNewOffer({ ...newOffer, code: e.target.value.toUpperCase() })} />
                    <input className="crm-input" required placeholder="Offer Title *" value={newOffer.title} onChange={(e) => setNewOffer({ ...newOffer, title: e.target.value })} />
                    <select className="crm-input" value={newOffer.discountType} onChange={(e) => setNewOffer({ ...newOffer, discountType: e.target.value })}>
                      <option value="PERCENT">Percent %</option>
                      <option value="FLAT">Flat ₹</option>
                    </select>
                    <input className="crm-input" required type="number" placeholder="Discount Value *" value={newOffer.discountValue} onChange={(e) => setNewOffer({ ...newOffer, discountValue: e.target.value })} />
                    <input className="crm-input" type="number" placeholder="Min Order ₹" value={newOffer.minOrderAmount} onChange={(e) => setNewOffer({ ...newOffer, minOrderAmount: e.target.value })} />
                  </div>
                  <input className="crm-input" placeholder="Banner Text shown on website" value={newOffer.bannerText} onChange={(e) => setNewOffer({ ...newOffer, bannerText: e.target.value })} />
                  <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>Save & Sync Offer to Website</button>
                </form>
              </div>
            )}
          </div>
        )}

        {/* ===================== TAB 14: BROCHURES & ENQUIRIES ===================== */}
        {activeTab === 'brochures' && (
          <div style={{ display: 'grid', gap: 16 }}>
            <form
              className="crm-card"
              onSubmit={async (e) => {
                e.preventDefault();
                await crmApi.createBrochure(newBrochure);
                showNotice('Brochure published');
                loadAllData();
              }}
            >
              <h2 style={{ margin: '0 0 12px', fontSize: '1.1rem' }}>Publish Product Brochure PDF</h2>
              <div className="crm-form-grid">
                <input className="crm-input" required placeholder="Brochure Title *" value={newBrochure.title} onChange={(e) => setNewBrochure({ ...newBrochure, title: e.target.value })} />
                <input className="crm-input" required placeholder="Version" value={newBrochure.version} onChange={(e) => setNewBrochure({ ...newBrochure, version: e.target.value })} />
                <label className="crm-input" style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                  <Upload size={15} /> Upload PDF
                  <input type="file" accept="application/pdf" hidden onChange={(e) => handleUploadHelper(e.target.files?.[0], 'brochures', (url) => setNewBrochure((p) => ({ ...p, fileUrl: url })))} />
                </label>
                <button type="submit" className="btn btn-primary btn-sm">Publish Brochure</button>
              </div>
            </form>

            <div className="crm-card">
              <h3 style={{ margin: '0 0 10px' }}>Site Enquiries ({enquiries.length}) & Brochure Leads ({brochuresData.leads.length})</h3>
              {enquiries.length === 0 ? (
                <p style={{ color: '#64748b', margin: 0 }}>No website enquiries yet.</p>
              ) : (
                enquiries.map((eq) => (
                  <div key={eq.id} className="crm-subbox" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, fontSize: '0.86rem' }}>
                    <span><strong>{eq.name}</strong> ({eq.phone}) • {eq.district} • {eq.productName}</span>
                    <select className="crm-input" style={{ width: 'auto' }} value={eq.status} onChange={async (e) => { await crmApi.updateEnquiryStatus(eq.id, e.target.value); loadAllData(); }}>
                      {['NEW', 'CONTACTED', 'QUOTED', 'CONVERTED', 'CLOSED'].map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ===================== TAB 15: SALES & REPORTS GENERATOR ===================== */}
        {activeTab === 'reports' && (
          <div style={{ display: 'grid', gap: 18 }}>
            <div className="crm-card">
              <h2 style={{ margin: '0 0 12px', fontSize: '1.1rem' }}>Top Products by Revenue</h2>
              {topProductSales.length === 0 ? (
                <p style={{ color: '#64748b', margin: 0 }}>Product sales breakdown populates after paid customer orders.</p>
              ) : (
                topProductSales.map(([title, stats]) => (
                  <div key={title} className="crm-progress-row">
                    <strong>{title}</strong>
                    <div className="crm-progress-track">
                      <div className="crm-progress-fill" style={{ width: `${Math.round((stats.revenue / maxProductRev) * 100)}%` }} />
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <strong>₹{stats.revenue.toLocaleString('en-IN')}</strong>
                      <div style={{ fontSize: '0.74rem', color: '#64748b' }}>{stats.units} units</div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="crm-card">
              <h2 style={{ margin: '0 0 12px', fontSize: '1.1rem' }}>Export CSV / PDF Business Reports</h2>
              <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
                <label style={{ fontSize: '0.85rem' }}>From: <input type="date" className="crm-input" style={{ width: 'auto' }} value={reportDates.from} onChange={(e) => setReportDates({ ...reportDates, from: e.target.value })} /></label>
                <label style={{ fontSize: '0.85rem' }}>To: <input type="date" className="crm-input" style={{ width: 'auto' }} value={reportDates.to} onChange={(e) => setReportDates({ ...reportDates, to: e.target.value })} /></label>
              </div>
              <div className="crm-kpi-grid">
                {[
                  { type: 'payments', title: 'Verified Payment Transactions' },
                  { type: 'orders', title: 'Customer Orders & Shipping' },
                  { type: 'revenue', title: 'Daily Visits & Revenue' },
                  { type: 'expenses', title: 'Employee Site Expenses' },
                ].map((rep) => (
                  <div key={rep.type} className="crm-subbox">
                    <strong style={{ display: 'block', marginBottom: 10, fontSize: '0.9rem' }}>{rep.title}</strong>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <a href={crmApi.getReportUrl(rep.type, 'pdf', reportDates.from, reportDates.to)} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                        <Download size={14} /> PDF
                      </a>
                      <a href={crmApi.getReportUrl(rep.type, 'csv', reportDates.from, reportDates.to)} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                        <Download size={14} /> CSV
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===================== TAB 16: RECOVERY & BACKUP ===================== */}
        {activeTab === 'recovery' && (
          <div style={{ display: 'grid', gap: 16 }}>
            <div className="crm-card">
              <h2 style={{ margin: '0 0 8px' }}>Safety Backup & Restore</h2>
              <p style={{ fontSize: '0.86rem', color: '#64748b', marginTop: 0 }}>
                Export a complete JSON safety snapshot of your CRM or restore from a saved backup file.
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a href={crmApi.getBackupExportUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                  <Download size={15} /> Download Full Safety Backup (.json)
                </a>
                <label className="btn btn-outline btn-sm" style={{ cursor: 'pointer' }}>
                  <Upload size={15} /> Restore From Backup
                  <input
                    type="file"
                    accept="application/json"
                    hidden
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      try {
                        const text = await file.text();
                        const parsed = JSON.parse(text);
                        await crmApi.restoreBackupJson(parsed.data || parsed);
                        showNotice('Backup restored successfully');
                        loadAllData();
                      } catch (err) {
                        showNotice(err.message || 'Invalid backup file');
                      }
                    }}
                  />
                </label>
              </div>
            </div>

            <div className="crm-card">
              <h3 style={{ margin: '0 0 12px' }}>Soft-Deleted Recovery Bin ({deletedRecords.length})</h3>
              {deletedRecords.length === 0 ? (
                <p style={{ color: '#64748b', margin: 0 }}>Recovery bin is empty.</p>
              ) : (
                deletedRecords.map((rec) => (
                  <div key={rec.id} className="crm-subbox" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, gap: 12 }}>
                    <div>
                      <strong>[{rec.entityType}] {rec.label}</strong>
                      <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                        Deleted by {rec.deletedBy} on {new Date(rec.deletedAt).toLocaleString('en-IN')}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button type="button" className="btn btn-primary btn-sm" onClick={async () => { await crmApi.restoreDeletedRecord(rec.id); showNotice(`Restored ${rec.label}`); loadAllData(); }}>
                        <RotateCcw size={14} /> Restore
                      </button>
                      <button type="button" className="btn btn-outline btn-sm" onClick={async () => { await crmApi.purgeDeletedRecord(rec.id); loadAllData(); }}>
                        Purge
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
