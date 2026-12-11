export interface ApiCategory {
  id: number;
  name: string;
  slug: string;
  short_name: string;
  description: string;
  image_resolved: string;
  display_order: number;
  published_product_count?: number;
  is_published?: boolean;
  total_product_count?: number;
}

export interface ApiBrand {
  id: number;
  name: string;
  slug: string;
  description: string;
  logo_resolved: string;
  website_url: string;
  category_slugs?: string[];
  category_ids?: number[];
  is_visible?: boolean;
  display_order: number;
}

export interface ApiProductFeature {
  id?: number;
  text: string;
  display_order: number;
}

export interface ApiProductSpec {
  id?: number;
  label: string;
  value: string;
  display_order: number;
}

export interface ApiProductDatasheet {
  id?: number;
  title: string;
  external_url: string;
  url_resolved?: string;
}

export interface ApiProductListItem {
  id: number;
  name: string;
  slug: string;
  model_number: string;
  category_name: string;
  category_slug: string;
  brand_name: string;
  brand_slug: string;
  short_description: string;
  primary_image_resolved: string;
  is_featured: boolean;
  display_order: number;
  status?: string;
  category?: number;
  brand?: number;
}

export interface ApiProductDetail extends ApiProductListItem {
  detailed_description: string;
  typical_applications: string;
  features: ApiProductFeature[];
  specifications: ApiProductSpec[];
  gallery_images: { id: number; image_resolved: string; alt_text: string }[];
  datasheets: ApiProductDatasheet[];
  related_products: ApiProductListItem[];
}

export interface ApiService {
  id: number;
  title: string;
  slug: string;
  short_description: string;
  detailed_description: string;
  typical_applications: string;
  requirements_addressed: string;
  image_resolved: string;
  status?: string;
  display_order: number;
}

export interface ApiWebsiteSettings {
  id: number;
  company_name: string;
  tagline: string;
  hero_headline: string;
  hero_subheadline: string;
  hero_primary_cta_label: string;
  hero_secondary_cta_label: string;
  hero_image_url: string;
  contact_email: string;
  contact_phone: string;
  contact_address: string;
  business_hours: string;
  contact_is_placeholder: boolean;
  footer_description: string;
  linkedin_url: string;
  facebook_url: string;
  instagram_url: string;
  whatsapp_fallback_number: string;
}

export interface ApiPageContent {
  id: number;
  page_key: string;
  section_key: string;
  title: string;
  subtitle: string;
  body: string;
  is_draft: boolean;
  display_order: number;
}

export interface ApiEnquiry {
  id: number;
  reference_number: string;
  full_name: string;
  company_name: string;
  business_email: string;
  phone_number: string;
  enquiry_type: string;
  enquiry_type_display: string;
  product_category: string;
  product_name: string;
  quantity: string;
  project_location: string;
  project_description: string;
  additional_requirements: string;
  consent_to_contact: boolean;
  status: string;
  status_display: string;
  latest_whatsapp_status: string;
  attachments: { id: number; original_filename: string; file_size: number; content_type: string }[];
  notes: { id: number; author_username: string; note: string; created_at: string }[];
  whatsapp_logs: {
    id: number;
    recipient_number_masked: string;
    status: string;
    attempt_count: number;
    provider_message_id: string;
    error_code: string;
    error_message: string;
    sent_at: string | null;
    created_at: string;
  }[];
  created_at: string;
}

function getCookie(name: string): string {
  const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
  return match ? decodeURIComponent(match[2]) : '';
}

async function ensureCsrfToken(): Promise<string> {
  let token = getCookie('csrftoken');
  if (!token) {
    const res = await fetch('/api/auth/csrf/', { credentials: 'include' });
    if (res.ok) {
      const data = await res.json();
      token = data.csrfToken || getCookie('csrftoken');
    }
  }
  return token;
}

async function apiRequest<T>(url: string, options: RequestInit = {}): Promise<T> {
  const method = (options.method || 'GET').toUpperCase();
  const headers = new Headers(options.headers || {});
  if (method !== 'GET' && method !== 'HEAD') {
    const csrf = await ensureCsrfToken();
    if (csrf) headers.set('X-CSRFToken', csrf);
  }
  if (!(options.body instanceof FormData) && !headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }

  const res = await fetch(url, {
    ...options,
    headers,
    credentials: 'include',
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const err = await res.json();
      if (err.detail) {
        message = err.detail;
      } else if (typeof err === 'object') {
        const firstKey = Object.keys(err)[0];
        const firstVal = err[firstKey];
        message = Array.isArray(firstVal) ? `${firstKey}: ${firstVal[0]}` : String(firstVal);
      }
    } catch {
      // ignore json parse error
    }
    throw new Error(message);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

export const publicApi = {
  getSettings: () => apiRequest<ApiWebsiteSettings>('/api/content/settings/'),
  getPageContent: (pageKey: string) =>
    apiRequest<ApiPageContent[]>(`/api/content/pages/?page_key=${encodeURIComponent(pageKey)}`),
  getCategories: () => apiRequest<ApiCategory[]>('/api/catalogue/categories/'),
  getBrands: (categorySlug?: string) =>
    apiRequest<ApiBrand[]>(
      categorySlug && categorySlug !== 'all'
        ? `/api/catalogue/brands/?category=${encodeURIComponent(categorySlug)}`
        : '/api/catalogue/brands/'
    ),
  getProducts: async (params: { category?: string; brand?: string; search?: string } = {}) => {
    const qs = new URLSearchParams();
    if (params.category && params.category !== 'all') qs.set('category', params.category);
    if (params.brand && params.brand !== 'all') qs.set('brand', params.brand);
    if (params.search?.trim()) qs.set('search', params.search.trim());
    const data = await apiRequest<{ results: ApiProductListItem[] } | ApiProductListItem[]>(
      `/api/catalogue/products/${qs.toString() ? `?${qs.toString()}` : ''}`
    );
    return Array.isArray(data) ? data : data.results;
  },
  getProductDetail: (slug: string) =>
    apiRequest<ApiProductDetail>(`/api/catalogue/products/${encodeURIComponent(slug)}/`),
  getServices: () => apiRequest<ApiService[]>('/api/services/'),
  submitEnquiry: (formData: FormData) =>
    apiRequest<{
      reference_number: string;
      status: string;
      whatsapp_notification_status: string;
      message: string;
    }>('/api/enquiries/submit/', {
      method: 'POST',
      body: formData,
    }),
};

export const adminApi = {
  me: () => apiRequest<{ id: number; username: string; email: string }>('/api/auth/me/'),
  login: (username: string, password: string) =>
    apiRequest<{ user: { id: number; username: string; email: string } }>('/api/auth/login/', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  logout: () => apiRequest<{ detail: string }>('/api/auth/logout/', { method: 'POST' }),

  // Products
  listProducts: async (params: { status?: string; category?: string; search?: string } = {}) => {
    const qs = new URLSearchParams();
    if (params.status && params.status !== 'all') qs.set('status', params.status);
    if (params.category && params.category !== 'all') qs.set('category', params.category);
    if (params.search?.trim()) qs.set('search', params.search.trim());
    const data = await apiRequest<{ results: ApiProductListItem[] } | ApiProductListItem[]>(
      `/api/admin/catalogue/products/${qs.toString() ? `?${qs.toString()}` : ''}`
    );
    return Array.isArray(data) ? data : data.results;
  },
  getProduct: (id: number) => apiRequest<any>(`/api/admin/catalogue/products/${id}/`),
  createProduct: (payload: any) =>
    apiRequest<any>('/api/admin/catalogue/products/', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateProduct: (id: number, payload: any) =>
    apiRequest<any>(`/api/admin/catalogue/products/${id}/`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  deleteProduct: (id: number) =>
    apiRequest<void>(`/api/admin/catalogue/products/${id}/`, { method: 'DELETE' }),
  publishProduct: (id: number) =>
    apiRequest<any>(`/api/admin/catalogue/products/${id}/publish/`, { method: 'POST' }),
  archiveProduct: (id: number) =>
    apiRequest<any>(`/api/admin/catalogue/products/${id}/archive/`, { method: 'POST' }),
  bulkProductStatus: (ids: number[], status: string) =>
    apiRequest<{ updated: number }>('/api/admin/catalogue/products/bulk-status/', {
      method: 'POST',
      body: JSON.stringify({ ids, status }),
    }),

  // Categories & Brands & Services
  listCategories: () => apiRequest<ApiCategory[]>('/api/admin/catalogue/categories/'),
  updateCategory: (id: number, payload: Partial<ApiCategory>) =>
    apiRequest<ApiCategory>(`/api/admin/catalogue/categories/${id}/`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  listBrands: () => apiRequest<ApiBrand[]>('/api/admin/catalogue/brands/'),
  updateBrand: (id: number, payload: Partial<ApiBrand>) =>
    apiRequest<ApiBrand>(`/api/admin/catalogue/brands/${id}/`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  listServices: () => apiRequest<ApiService[]>('/api/admin/services/'),
  updateService: (id: number, payload: Partial<ApiService>) =>
    apiRequest<ApiService>(`/api/admin/services/${id}/`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  // Enquiries
  listEnquiries: async (params: { status?: string; search?: string } = {}) => {
    const qs = new URLSearchParams();
    if (params.status && params.status !== 'all') qs.set('status', params.status);
    if (params.search?.trim()) qs.set('search', params.search.trim());
    const data = await apiRequest<{ results: ApiEnquiry[] } | ApiEnquiry[]>(
      `/api/admin/enquiries/${qs.toString() ? `?${qs.toString()}` : ''}`
    );
    return Array.isArray(data) ? data : data.results;
  },
  updateEnquiryStatus: (id: number, status: string) =>
    apiRequest<ApiEnquiry>(`/api/admin/enquiries/${id}/`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  addEnquiryNote: (id: number, note: string) =>
    apiRequest<any>(`/api/admin/enquiries/${id}/add-note/`, {
      method: 'POST',
      body: JSON.stringify({ note }),
    }),
  retryEnquiryWhatsApp: (id: number) =>
    apiRequest<any>(`/api/admin/enquiries/${id}/retry-whatsapp/`, { method: 'POST' }),

  // Website Content
  getSettings: () => apiRequest<ApiWebsiteSettings>('/api/admin/content/settings/'),
  updateSettings: (payload: Partial<ApiWebsiteSettings>) =>
    apiRequest<ApiWebsiteSettings>('/api/admin/content/settings/', {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  listPageContents: () => apiRequest<ApiPageContent[]>('/api/admin/content/pages/'),
  updatePageContent: (id: number, payload: Partial<ApiPageContent>) =>
    apiRequest<ApiPageContent>(`/api/admin/content/pages/${id}/`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
};
