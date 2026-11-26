const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

export function apiUrl(path) {
  return `${API_BASE}${path}`;
}

export function getAdminToken() {
  return localStorage.getItem('sh_admin_token') || '';
}

export function setAdminToken(token) {
  if (token) localStorage.setItem('sh_admin_token', token);
  else localStorage.removeItem('sh_admin_token');
}

export function getCustomerToken() {
  return localStorage.getItem('sh_customer_token') || '';
}

export function setCustomerToken(token) {
  if (token) localStorage.setItem('sh_customer_token', token);
  else localStorage.removeItem('sh_customer_token');
}

async function request(path, options = {}, authMode = 'none') {
  const headers = new Headers(options.headers || {});
  if (!(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (authMode === 'admin' || authMode === true) {
    const token = getAdminToken();
    if (token) headers.set('Authorization', `Bearer ${token}`);
  } else if (authMode === 'customer') {
    const token = getCustomerToken();
    if (token) headers.set('Authorization', `Bearer ${token}`);
  }

  const res = await fetch(apiUrl(path), { ...options, headers });
  const contentType = res.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await res.json() : null;
  if (!res.ok) {
    throw new Error(data?.error || `Request failed (${res.status})`);
  }
  return data;
}

// --- Public Website APIs ---
export async function fetchPublicBootstrap() {
  return request('/api/public/bootstrap');
}

export async function trackVisit() {
  try {
    let visitorId = localStorage.getItem('sh_visitor_id');
    if (!visitorId) {
      visitorId = `v_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem('sh_visitor_id', visitorId);
    }
    return await request('/api/public/track-visit', {
      method: 'POST',
      body: JSON.stringify({ visitorId }),
    });
  } catch {
    return null;
  }
}

export async function calculateQuote(payload) {
  return request('/api/public/quote', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function createCheckoutOrder(payload) {
  return request('/api/public/orders/checkout', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function verifyCheckoutPayment(payload) {
  return request('/api/public/payments/verify', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function submitEnquiry(payload) {
  return request('/api/public/enquiries', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function submitBrochureLead(payload) {
  return request('/api/public/brochure-leads', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function submitReview(payload) {
  return request('/api/public/reviews', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

// --- Customer Auth, Profile & MyOrders APIs ---
export const customerApi = {
  register: (payload) =>
    request('/api/public/customers/register', { method: 'POST', body: JSON.stringify(payload) }),
  login: (phone, password) =>
    request('/api/public/customers/login', { method: 'POST', body: JSON.stringify({ phone, password }) }),
  sendOtp: (phone) =>
    request('/api/public/customers/send-otp', { method: 'POST', body: JSON.stringify({ phone }) }),
  verifyOtp: (phone, otp) =>
    request('/api/public/customers/verify-otp', { method: 'POST', body: JSON.stringify({ phone, otp }) }),
  getProfile: () => request('/api/public/customers/me', {}, 'customer'),
  updateProfile: (payload) =>
    request('/api/public/customers/me', { method: 'PUT', body: JSON.stringify(payload) }, 'customer'),
  getMyOrders: () => request('/api/public/customers/my-orders', {}, 'customer'),
};

// --- Admin CRM APIs ---
export async function adminLogin(email, password) {
  return request('/api/admin/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export async function uploadMediaFile(file, folder = 'media') {
  const formData = new FormData();
  formData.append('file', file);
  return request(`/api/admin/upload?folder=${encodeURIComponent(folder)}`, {
    method: 'POST',
    body: formData,
  }, 'admin');
}

export const crmApi = {
  getDashboard: () => request('/api/admin/dashboard', {}, 'admin'),
  getAssets: () => request('/api/admin/assets', {}, 'admin'),
  updateAsset: (id, payload) =>
    request(`/api/admin/assets/${id}`, { method: 'PUT', body: JSON.stringify(payload) }, 'admin'),
  getOrders: () => request('/api/admin/orders', {}, 'admin'),
  createManualOrder: (payload) =>
    request('/api/admin/orders', { method: 'POST', body: JSON.stringify(payload) }, 'admin'),
  updateOrderStatus: (id, orderStatus) =>
    request(`/api/admin/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ orderStatus }) }, 'admin'),
  markOrderPaid: (id, gateway = 'CASH', reference = '') =>
    request(`/api/admin/orders/${id}/mark-paid`, { method: 'POST', body: JSON.stringify({ gateway, reference }) }, 'admin'),
  getCustomers: () => request('/api/admin/customers', {}, 'admin'),
  getProducts: () => request('/api/admin/products', {}, 'admin'),
  createProduct: (payload) =>
    request('/api/admin/products', { method: 'POST', body: JSON.stringify(payload) }, 'admin'),
  updateProduct: (id, payload) =>
    request(`/api/admin/products/${id}`, { method: 'PUT', body: JSON.stringify(payload) }, 'admin'),
  deleteProduct: (id) => request(`/api/admin/products/${id}`, { method: 'DELETE' }, 'admin'),
  getSlides: () => request('/api/admin/slides', {}, 'admin'),
  createSlide: (payload) =>
    request('/api/admin/slides', { method: 'POST', body: JSON.stringify(payload) }, 'admin'),
  updateSlide: (id, payload) =>
    request(`/api/admin/slides/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }, 'admin'),
  deleteSlide: (id) => request(`/api/admin/slides/${id}`, { method: 'DELETE' }, 'admin'),
  getCrmProjects: () => request('/api/admin/crm-projects', {}, 'admin'),
  createCrmProject: (payload) =>
    request('/api/admin/crm-projects', { method: 'POST', body: JSON.stringify(payload) }, 'admin'),
  updateCrmProject: (id, payload) =>
    request(`/api/admin/crm-projects/${id}`, { method: 'PUT', body: JSON.stringify(payload) }, 'admin'),
  deleteCrmProject: (id) => request(`/api/admin/crm-projects/${id}`, { method: 'DELETE' }, 'admin'),
  getProjects: () => request('/api/admin/projects', {}, 'admin'),
  createProject: (payload) =>
    request('/api/admin/projects', { method: 'POST', body: JSON.stringify(payload) }, 'admin'),
  deleteProject: (id) => request(`/api/admin/projects/${id}`, { method: 'DELETE' }, 'admin'),
  getReviews: () => request('/api/admin/reviews', {}, 'admin'),
  updateReviewStatus: (id, status) =>
    request(`/api/admin/reviews/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }, 'admin'),
  deleteReview: (id) => request(`/api/admin/reviews/${id}`, { method: 'DELETE' }, 'admin'),
  getOffers: () => request('/api/admin/offers', {}, 'admin'),
  createOffer: (payload) =>
    request('/api/admin/offers', { method: 'POST', body: JSON.stringify(payload) }, 'admin'),
  updateOffer: (id, payload) =>
    request(`/api/admin/offers/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }, 'admin'),
  deleteOffer: (id) => request(`/api/admin/offers/${id}`, { method: 'DELETE' }, 'admin'),
  getShipping: () => request('/api/admin/shipping', {}, 'admin'),
  createShipping: (payload) =>
    request('/api/admin/shipping', { method: 'POST', body: JSON.stringify(payload) }, 'admin'),
  deleteShipping: (id) => request(`/api/admin/shipping/${id}`, { method: 'DELETE' }, 'admin'),
  getBrochures: () => request('/api/admin/brochures', {}, 'admin'),
  createBrochure: (payload) =>
    request('/api/admin/brochures', { method: 'POST', body: JSON.stringify(payload) }, 'admin'),
  getEnquiries: () => request('/api/admin/enquiries', {}, 'admin'),
  updateEnquiryStatus: (id, status) =>
    request(`/api/admin/enquiries/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }, 'admin'),
  getEmployeesSummary: () => request('/api/admin/employees/summary', {}, 'admin'),
  createEmployee: (payload) =>
    request('/api/admin/employees', { method: 'POST', body: JSON.stringify(payload) }, 'admin'),
  updateEmployee: (id, payload) =>
    request(`/api/admin/employees/${id}`, { method: 'PUT', body: JSON.stringify(payload) }, 'admin'),
  deleteEmployee: (id) => request(`/api/admin/employees/${id}`, { method: 'DELETE' }, 'admin'),
  createEmployeeWork: (payload) =>
    request('/api/admin/employee-work', { method: 'POST', body: JSON.stringify(payload) }, 'admin'),
  createEmployeeExpense: (payload) =>
    request('/api/admin/employee-expenses', { method: 'POST', body: JSON.stringify(payload) }, 'admin'),
  approveExpense: (id, approvalStatus) =>
    request(`/api/admin/employee-expenses/${id}/approve`, { method: 'PATCH', body: JSON.stringify({ approvalStatus }) }, 'admin'),
  payEmployeeSalary: (payload) =>
    request('/api/admin/employee-salary-payments', { method: 'POST', body: JSON.stringify(payload) }, 'admin'),
  getTransactions: () => request('/api/admin/transactions', {}, 'admin'),
  getInvoices: () => request('/api/admin/invoices', {}, 'admin'),
  getNotifications: () => request('/api/admin/notifications', {}, 'admin'),
  markNotificationRead: (id) => request(`/api/admin/notifications/${id}/read`, { method: 'PATCH' }, 'admin'),
  markAllNotificationsRead: () => request('/api/admin/notifications/read-all', { method: 'POST' }, 'admin'),
  getActivityLogs: () => request('/api/admin/activity-logs', {}, 'admin'),
  getRecovery: () => request('/api/admin/recovery', {}, 'admin'),
  restoreDeletedRecord: (id) => request(`/api/admin/recovery/${id}/restore`, { method: 'POST' }, 'admin'),
  purgeDeletedRecord: (id) => request(`/api/admin/recovery/${id}`, { method: 'DELETE' }, 'admin'),
  restoreBackupJson: (data) =>
    request('/api/admin/backup/restore', { method: 'POST', body: JSON.stringify({ data }) }, 'admin'),
  getBackupExportUrl: () => {
    const token = encodeURIComponent(getAdminToken());
    return apiUrl(`/api/admin/backup/export?token=${token}`);
  },
  getReportUrl: (type, format, from = '', to = '') => {
    const token = encodeURIComponent(getAdminToken());
    const qs = new URLSearchParams({ type, format, token });
    if (from) qs.set('from', from);
    if (to) qs.set('to', to);
    return apiUrl(`/api/admin/reports/export?${qs.toString()}`);
  },
  getInvoicePdfUrl: (invoiceNumber) => {
    const token = encodeURIComponent(getAdminToken());
    return apiUrl(`/api/admin/invoices/${encodeURIComponent(invoiceNumber)}/pdf?token=${token}`);
  },
};
