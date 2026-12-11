import React, { useCallback, useEffect, useState } from 'react';
import {
  Lock,
  LogOut,
  Package,
  MessageSquare,
  Globe,
  Layers,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Download,
  ExternalLink,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  adminApi,
  ApiBrand,
  ApiCategory,
  ApiEnquiry,
  ApiPageContent,
  ApiProductListItem,
  ApiService,
  ApiWebsiteSettings,
} from '../services/api';
import { Button } from '../components/Button';

type TabKey = 'enquiries' | 'products' | 'taxonomy' | 'content';

export const AdminDashboard: React.FC = () => {
  const [user, setUser] = useState<{ id: number; username: string; email: string } | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState<TabKey>('enquiries');

  // Data states
  const [enquiries, setEnquiries] = useState<ApiEnquiry[]>([]);
  const [selectedEnquiry, setSelectedEnquiry] = useState<ApiEnquiry | null>(null);
  const [noteInput, setNoteInput] = useState('');
  const [enquiryFilter, setEnquiryFilter] = useState('all');

  const [products, setProducts] = useState<ApiProductListItem[]>([]);
  const [productStatusFilter, setProductStatusFilter] = useState('all');
  const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]);
  const [showNewProduct, setShowNewProduct] = useState(false);

  const [categories, setCategories] = useState<ApiCategory[]>([]);
  const [brands, setBrands] = useState<ApiBrand[]>([]);
  const [services, setServices] = useState<ApiService[]>([]);
  const [settings, setSettings] = useState<ApiWebsiteSettings | null>(null);
  const [pages, setPages] = useState<ApiPageContent[]>([]);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [newProd, setNewProd] = useState({
    name: '',
    model_number: '',
    category: '',
    brand: '',
    short_description: '',
    detailed_description: '',
    primary_image_url: '/images/cat-cctv.jpg',
    status: 'draft',
  });

  const notify = (type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => setToast(null), 4000);
  };

  const loadAllData = useCallback(async () => {
    try {
      const [enqData, prodData, catData, brandData, svcData, setData, pageData] =
        await Promise.all([
          adminApi.listEnquiries({ status: enquiryFilter }),
          adminApi.listProducts({ status: productStatusFilter }),
          adminApi.listCategories(),
          adminApi.listBrands(),
          adminApi.listServices(),
          adminApi.getSettings(),
          adminApi.listPageContents(),
        ]);
      setEnquiries(enqData);
      setProducts(prodData);
      setCategories(catData);
      setBrands(brandData);
      setServices(svcData);
      setSettings(setData);
      setPages(pageData);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to load admin data.');
    }
  }, [enquiryFilter, productStatusFilter]);

  useEffect(() => {
    adminApi
      .me()
      .then((u) => setUser(u))
      .catch(() => setUser(null))
      .finally(() => setCheckingAuth(false));
  }, []);

  useEffect(() => {
    if (user) loadAllData();
  }, [user, loadAllData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await adminApi.login(username, password);
      setUser(res.user);
      setPassword('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Login failed.');
    }
  };

  const handleLogout = async () => {
    await adminApi.logout();
    setUser(null);
  };

  if (checkingAuth) {
    return (
      <div className="max-w-[1240px] mx-auto px-4 py-20 text-center text-sm text-[#687586]">
        Checking administrator session...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-[#F4F6F8]">
        <div className="w-full max-w-md bg-white border border-[#DDE3EA] rounded-xl p-8 shadow-sm">
          <div className="w-11 h-11 rounded-lg bg-[#0B1F3A] text-[#AAB6C4] flex items-center justify-center mb-4">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="text-2xl font-bold text-[#0B1F3A]">Nova Admin Portal</h1>
          <p className="mt-1 text-sm text-[#687586]">
            Sign in with your administrator credentials to manage products, enquiries, and website content.
          </p>

          {authError && (
            <div className="mt-4 p-3 rounded-md bg-[#D64545]/10 border border-[#D64545]/30 text-xs text-[#D64545]">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">Username</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#DDE3EA] bg-[#F4F6F8] focus:bg-white focus:border-[#0B1F3A] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#DDE3EA] bg-[#F4F6F8] focus:bg-white focus:border-[#0B1F3A] focus:outline-none"
              />
            </div>
            <Button type="submit" variant="primary" size="lg" className="w-full">
              Sign In
            </Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F4F6F8] min-h-screen py-8">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="bg-[#0B1F3A] text-white rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#AAB6C4]">
              Nova Technologies &amp; Trading
            </div>
            <h1 className="text-2xl font-bold mt-0.5">Administration Dashboard</h1>
            <p className="text-xs text-white/70 mt-1">Signed in as {user.username}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/admin/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-white/20 text-xs font-semibold text-white hover:bg-white/10"
            >
              Django Admin
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-white/10 text-xs font-semibold text-white hover:bg-[#D64545] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {toast && (
          <div
            className={`mb-5 p-4 rounded-lg border flex items-center gap-2.5 text-sm ${
              toast.type === 'success'
                ? 'bg-[#1E9E6A]/10 border-[#1E9E6A]/30 text-[#1E9E6A]'
                : 'bg-[#D64545]/10 border-[#D64545]/30 text-[#D64545]'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{toast.text}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { key: 'enquiries' as TabKey, label: `Enquiries (${enquiries.length})`, icon: MessageSquare },
            { key: 'products' as TabKey, label: `Products (${products.length})`, icon: Package },
            { key: 'taxonomy' as TabKey, label: 'Categories, Brands & Services', icon: Layers },
            { key: 'content' as TabKey, label: 'Website & Contact Content', icon: Globe },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  tab === item.key
                    ? 'bg-[#0B1F3A] text-white'
                    : 'bg-white text-[#20272E] border border-[#DDE3EA] hover:border-[#0B1F3A]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: ENQUIRIES */}
        {tab === 'enquiries' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white border border-[#DDE3EA] rounded-xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <select
                  value={enquiryFilter}
                  onChange={(e) => setEnquiryFilter(e.target.value)}
                  className="px-3 py-2 text-xs rounded-md border border-[#DDE3EA] bg-[#F4F6F8]"
                >
                  <option value="all">All Statuses</option>
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="archived">Archived</option>
                </select>
                <a
                  href="/api/admin/enquiries/export-csv/"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#DDE3EA] text-xs font-semibold text-[#0B1F3A] hover:border-[#0B1F3A]"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export CSV
                </a>
              </div>

              <div className="divide-y divide-[#DDE3EA]">
                {enquiries.length === 0 ? (
                  <p className="py-10 text-center text-sm text-[#687586]">No enquiries found.</p>
                ) : (
                  enquiries.map((enq) => (
                    <button
                      key={enq.id}
                      type="button"
                      onClick={() => setSelectedEnquiry(enq)}
                      className={`w-full text-left py-3.5 px-3 rounded-lg transition-colors cursor-pointer ${
                        selectedEnquiry?.id === enq.id ? 'bg-[#F4F6F8]' : 'hover:bg-[#F4F6F8]/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-[#0B1F3A]">
                          {enq.reference_number}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-[#0B1F3A]/10 text-[#0B1F3A]">
                            {enq.status_display}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                              enq.latest_whatsapp_status === 'sent'
                                ? 'bg-[#1E9E6A]/15 text-[#1E9E6A]'
                                : enq.latest_whatsapp_status === 'failed'
                                ? 'bg-[#D64545]/15 text-[#D64545]'
                                : 'bg-[#E3E7EC] text-[#687586]'
                            }`}
                          >
                            WA: {enq.latest_whatsapp_status}
                          </span>
                        </div>
                      </div>
                      <div className="mt-1 text-sm font-semibold text-[#20272E]">
                        {enq.full_name} {enq.company_name ? `• ${enq.company_name}` : ''}
                      </div>
                      <div className="text-xs text-[#687586] mt-0.5">
                        {enq.enquiry_type_display} • {new Date(enq.created_at).toLocaleString()}
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#DDE3EA] rounded-xl p-5">
              {selectedEnquiry ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[#DDE3EA] pb-3">
                    <div>
                      <div className="font-mono text-xs text-[#0B1F3A] font-bold">
                        {selectedEnquiry.reference_number}
                      </div>
                      <h2 className="text-lg font-bold text-[#0B1F3A]">
                        {selectedEnquiry.full_name}
                      </h2>
                    </div>
                    <select
                      value={selectedEnquiry.status}
                      onChange={async (e) => {
                        const updated = await adminApi.updateEnquiryStatus(
                          selectedEnquiry.id,
                          e.target.value
                        );
                        setSelectedEnquiry(updated);
                        loadAllData();
                        notify('success', 'Enquiry status updated.');
                      }}
                      className="px-2.5 py-1.5 text-xs rounded-md border border-[#DDE3EA] bg-[#F4F6F8]"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>

                  <div className="text-xs space-y-1.5 text-[#20272E]">
                    <div><strong>Email:</strong> {selectedEnquiry.business_email}</div>
                    <div><strong>Phone:</strong> {selectedEnquiry.phone_number}</div>
                    <div><strong>Company:</strong> {selectedEnquiry.company_name || '—'}</div>
                    <div><strong>Type:</strong> {selectedEnquiry.enquiry_type_display}</div>
                    <div><strong>Category:</strong> {selectedEnquiry.product_category || '—'}</div>
                    <div><strong>Product/Model:</strong> {selectedEnquiry.product_name || '—'}</div>
                    <div><strong>Quantity:</strong> {selectedEnquiry.quantity || '—'}</div>
                    <div><strong>Location:</strong> {selectedEnquiry.project_location || '—'}</div>
                  </div>

                  <div className="p-3 rounded-md bg-[#F4F6F8] border border-[#DDE3EA] text-xs">
                    <div className="font-semibold text-[#0B1F3A] mb-1">Requirement</div>
                    <p className="whitespace-pre-line text-[#20272E]">
                      {selectedEnquiry.project_description}
                    </p>
                  </div>

                  {selectedEnquiry.attachments.length > 0 && (
                    <div>
                      <div className="text-xs font-semibold text-[#0B1F3A] mb-1.5">Attachments</div>
                      {selectedEnquiry.attachments.map((att) => (
                        <a
                          key={att.id}
                          href={`/api/admin/enquiries/${selectedEnquiry.id}/attachments/${att.id}/download/`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#DDE3EA] text-xs font-medium text-[#0B1F3A] hover:border-[#0B1F3A]"
                        >
                          <Download className="w-3.5 h-3.5" />
                          {att.original_filename}
                        </a>
                      ))}
                    </div>
                  )}

                  {/* WhatsApp Logs & Retry */}
                  <div className="pt-3 border-t border-[#DDE3EA]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-[#0B1F3A]">
                        WhatsApp Notification Log
                      </span>
                      {selectedEnquiry.latest_whatsapp_status !== 'sent' && (
                        <button
                          type="button"
                          onClick={async () => {
                            await adminApi.retryEnquiryWhatsApp(selectedEnquiry.id);
                            await loadAllData();
                            const refreshed = enquiries.find((x) => x.id === selectedEnquiry.id);
                            if (refreshed) setSelectedEnquiry(refreshed);
                            notify('success', 'WhatsApp notification retry attempted.');
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#0B1F3A] text-white text-[11px] font-semibold hover:bg-[#081529] cursor-pointer"
                        >
                          <RefreshCw className="w-3 h-3" />
                          Retry WhatsApp
                        </button>
                      )}
                    </div>
                    <div className="space-y-1.5 text-xs">
                      {selectedEnquiry.whatsapp_logs.map((log) => (
                        <div key={log.id} className="p-2 rounded bg-[#F4F6F8] border border-[#DDE3EA]">
                          <div className="flex justify-between font-semibold">
                            <span>Status: {log.status}</span>
                            <span>Attempts: {log.attempt_count}</span>
                          </div>
                          {log.error_message && (
                            <p className="text-[#D64545] mt-1">{log.error_message}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Internal Notes */}
                  <div className="pt-3 border-t border-[#DDE3EA]">
                    <div className="text-xs font-semibold text-[#0B1F3A] mb-2">Internal Notes</div>
                    <div className="flex gap-2 mb-3">
                      <input
                        type="text"
                        value={noteInput}
                        onChange={(e) => setNoteInput(e.target.value)}
                        placeholder="Add an internal note..."
                        className="flex-1 px-3 py-1.5 text-xs rounded border border-[#DDE3EA]"
                      />
                      <button
                        type="button"
                        onClick={async () => {
                          if (!noteInput.trim()) return;
                          await adminApi.addEnquiryNote(selectedEnquiry.id, noteInput.trim());
                          setNoteInput('');
                          loadAllData();
                          notify('success', 'Note added.');
                        }}
                        className="px-3 py-1.5 rounded bg-[#0B1F3A] text-white text-xs font-semibold cursor-pointer"
                      >
                        Add
                      </button>
                    </div>
                    <div className="space-y-1.5 max-h-32 overflow-y-auto">
                      {selectedEnquiry.notes.map((n) => (
                        <div key={n.id} className="text-xs p-2 rounded bg-[#F4F6F8]">
                          <span className="font-semibold">{n.author_username || 'Admin'}: </span>
                          {n.note}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <p className="py-12 text-center text-sm text-[#687586]">
                  Select an enquiry from the list to inspect details, download attachments, or retry WhatsApp delivery.
                </p>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCTS */}
        {tab === 'products' && (
          <div className="bg-white border border-[#DDE3EA] rounded-xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  value={productStatusFilter}
                  onChange={(e) => setProductStatusFilter(e.target.value)}
                  className="px-3 py-2 text-xs rounded-md border border-[#DDE3EA] bg-[#F4F6F8]"
                >
                  <option value="all">All Statuses</option>
                  <option value="proposed">Proposed (Unpublished)</option>
                  <option value="draft">Draft</option>
                  <option value="approved">Approved</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
                {selectedProductIds.length > 0 && (
                  <>
                    <button
                      type="button"
                      onClick={async () => {
                        await adminApi.bulkProductStatus(selectedProductIds, 'published');
                        setSelectedProductIds([]);
                        loadAllData();
                        notify('success', 'Selected products published.');
                      }}
                      className="px-3 py-2 rounded-md bg-[#1E9E6A] text-white text-xs font-semibold cursor-pointer"
                    >
                      Publish Selected ({selectedProductIds.length})
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await adminApi.bulkProductStatus(selectedProductIds, 'archived');
                        setSelectedProductIds([]);
                        loadAllData();
                        notify('success', 'Selected products archived.');
                      }}
                      className="px-3 py-2 rounded-md bg-[#687586] text-white text-xs font-semibold cursor-pointer"
                    >
                      Archive Selected
                    </button>
                  </>
                )}
              </div>
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => setShowNewProduct((p) => !p)}
              >
                <Plus className="w-4 h-4" />
                Add Product
              </Button>
            </div>

            {showNewProduct && (
              <div className="p-5 rounded-lg bg-[#F4F6F8] border border-[#DDE3EA] grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  placeholder="Product Name"
                  value={newProd.name}
                  onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                  className="px-3 py-2 text-sm rounded border border-[#DDE3EA] bg-white"
                />
                <input
                  placeholder="Model Number"
                  value={newProd.model_number}
                  onChange={(e) => setNewProd({ ...newProd, model_number: e.target.value })}
                  className="px-3 py-2 text-sm rounded border border-[#DDE3EA] bg-white"
                />
                <select
                  value={newProd.category}
                  onChange={(e) => setNewProd({ ...newProd, category: e.target.value })}
                  className="px-3 py-2 text-sm rounded border border-[#DDE3EA] bg-white"
                >
                  <option value="">Select Category</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                <select
                  value={newProd.brand}
                  onChange={(e) => setNewProd({ ...newProd, brand: e.target.value })}
                  className="px-3 py-2 text-sm rounded border border-[#DDE3EA] bg-white"
                >
                  <option value="">Select Brand</option>
                  {brands.map((b) => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
                <input
                  placeholder="Short Description"
                  value={newProd.short_description}
                  onChange={(e) => setNewProd({ ...newProd, short_description: e.target.value })}
                  className="sm:col-span-2 px-3 py-2 text-sm rounded border border-[#DDE3EA] bg-white"
                />
                <textarea
                  placeholder="Detailed Description"
                  rows={2}
                  value={newProd.detailed_description}
                  onChange={(e) => setNewProd({ ...newProd, detailed_description: e.target.value })}
                  className="sm:col-span-2 px-3 py-2 text-sm rounded border border-[#DDE3EA] bg-white"
                />
                <div className="sm:col-span-2 flex gap-2">
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={async () => {
                      try {
                        await adminApi.createProduct({
                          ...newProd,
                          category: Number(newProd.category),
                          brand: Number(newProd.brand),
                        });
                        setShowNewProduct(false);
                        loadAllData();
                        notify('success', 'Product created.');
                      } catch (err) {
                        notify('error', err instanceof Error ? err.message : 'Failed to create product.');
                      }
                    }}
                  >
                    Save Product
                  </Button>
                </div>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F4F6F8] text-[#687586] uppercase">
                  <tr>
                    <th className="p-3">
                      <input
                        type="checkbox"
                        checked={products.length > 0 && selectedProductIds.length === products.length}
                        onChange={(e) =>
                          setSelectedProductIds(e.target.checked ? products.map((p) => p.id) : [])
                        }
                      />
                    </th>
                    <th className="p-3">Model</th>
                    <th className="p-3">Name</th>
                    <th className="p-3">Brand</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDE3EA]">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-[#F4F6F8]/50">
                      <td className="p-3">
                        <input
                          type="checkbox"
                          checked={selectedProductIds.includes(p.id)}
                          onChange={(e) =>
                            setSelectedProductIds((prev) =>
                              e.target.checked ? [...prev, p.id] : prev.filter((id) => id !== p.id)
                            )
                          }
                        />
                      </td>
                      <td className="p-3 font-mono font-semibold text-[#0B1F3A]">{p.model_number}</td>
                      <td className="p-3 font-medium">{p.name}</td>
                      <td className="p-3">{p.brand_name}</td>
                      <td className="p-3">{p.category_name}</td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded font-semibold uppercase text-[10px] ${
                            p.status === 'published' || p.status === 'approved'
                              ? 'bg-[#1E9E6A]/15 text-[#1E9E6A]'
                              : p.status === 'proposed'
                              ? 'bg-[#0B1F3A]/15 text-[#0B1F3A]'
                              : 'bg-[#E3E7EC] text-[#687586]'
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-2">
                        {p.status !== 'published' && (
                          <button
                            type="button"
                            onClick={async () => {
                              await adminApi.publishProduct(p.id);
                              loadAllData();
                              notify('success', `${p.model_number} published.`);
                            }}
                            className="px-2.5 py-1 rounded bg-[#1E9E6A] text-white font-semibold cursor-pointer"
                          >
                            Approve &amp; Publish
                          </button>
                        )}
                        {p.status !== 'archived' && (
                          <button
                            type="button"
                            onClick={async () => {
                              await adminApi.archiveProduct(p.id);
                              loadAllData();
                              notify('success', `${p.model_number} archived.`);
                            }}
                            className="px-2.5 py-1 rounded border border-[#DDE3EA] text-[#687586] cursor-pointer"
                          >
                            Archive
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={async () => {
                            await adminApi.deleteProduct(p.id);
                            loadAllData();
                            notify('success', `${p.model_number} deleted.`);
                          }}
                          aria-label={`Delete ${p.name}`}
                          className="p-1 text-[#D64545] hover:bg-[#D64545]/10 rounded cursor-pointer align-middle"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: CATEGORIES, BRANDS & SERVICES */}
        {tab === 'taxonomy' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white border border-[#DDE3EA] rounded-xl p-5">
              <h2 className="text-base font-bold text-[#0B1F3A] mb-3">Categories</h2>
              <div className="divide-y divide-[#DDE3EA] text-xs">
                {categories.map((c) => (
                  <div key={c.id} className="py-2.5 flex items-center justify-between gap-2">
                    <span className="font-medium">{c.name}</span>
                    <button
                      type="button"
                      onClick={async () => {
                        await adminApi.updateCategory(c.id, { is_published: !c.is_published });
                        loadAllData();
                      }}
                      className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                        c.is_published ? 'bg-[#1E9E6A]/15 text-[#1E9E6A]' : 'bg-[#E3E7EC] text-[#687586]'
                      }`}
                    >
                      {c.is_published ? 'Published' : 'Hidden'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#DDE3EA] rounded-xl p-5">
              <h2 className="text-base font-bold text-[#0B1F3A] mb-3">Brands</h2>
              <div className="divide-y divide-[#DDE3EA] text-xs">
                {brands.map((b) => (
                  <div key={b.id} className="py-2.5 flex items-center justify-between gap-2">
                    <span className="font-medium">{b.name}</span>
                    <button
                      type="button"
                      onClick={async () => {
                        await adminApi.updateBrand(b.id, { is_visible: !b.is_visible });
                        loadAllData();
                      }}
                      className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                        b.is_visible ? 'bg-[#1E9E6A]/15 text-[#1E9E6A]' : 'bg-[#E3E7EC] text-[#687586]'
                      }`}
                    >
                      {b.is_visible ? 'Visible' : 'Hidden'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#DDE3EA] rounded-xl p-5">
              <h2 className="text-base font-bold text-[#0B1F3A] mb-3">Services</h2>
              <div className="divide-y divide-[#DDE3EA] text-xs">
                {services.map((s) => (
                  <div key={s.id} className="py-2.5 flex items-center justify-between gap-2">
                    <span className="font-medium">{s.title}</span>
                    <button
                      type="button"
                      onClick={async () => {
                        const next = s.status === 'published' ? 'draft' : 'published';
                        await adminApi.updateService(s.id, { status: next });
                        loadAllData();
                      }}
                      className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                        s.status === 'published'
                          ? 'bg-[#1E9E6A]/15 text-[#1E9E6A]'
                          : 'bg-[#E3E7EC] text-[#687586]'
                      }`}
                    >
                      {s.status}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: WEBSITE & CONTACT CONTENT */}
        {tab === 'content' && settings && (
          <div className="space-y-6">
            <div className="bg-white border border-[#DDE3EA] rounded-xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#0B1F3A]">
                Homepage Hero &amp; Contact Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <label className="block text-xs font-semibold mb-1">Hero Headline</label>
                  <input
                    value={settings.hero_headline}
                    onChange={(e) => setSettings({ ...settings, hero_headline: e.target.value })}
                    className="w-full px-3 py-2 rounded border border-[#DDE3EA]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Contact Email</label>
                  <input
                    value={settings.contact_email}
                    onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
                    className="w-full px-3 py-2 rounded border border-[#DDE3EA]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Contact Phone</label>
                  <input
                    value={settings.contact_phone}
                    onChange={(e) => setSettings({ ...settings, contact_phone: e.target.value })}
                    className="w-full px-3 py-2 rounded border border-[#DDE3EA]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Business Hours</label>
                  <input
                    value={settings.business_hours}
                    onChange={(e) => setSettings({ ...settings, business_hours: e.target.value })}
                    className="w-full px-3 py-2 rounded border border-[#DDE3EA]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1">Office Address</label>
                  <input
                    value={settings.contact_address}
                    onChange={(e) => setSettings({ ...settings, contact_address: e.target.value })}
                    className="w-full px-3 py-2 rounded border border-[#DDE3EA]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.contact_is_placeholder}
                      onChange={(e) =>
                        setSettings({ ...settings, contact_is_placeholder: e.target.checked })
                      }
                    />
                    Display placeholder notice on Contact page
                  </label>
                </div>
              </div>
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={async () => {
                  const updated = await adminApi.updateSettings(settings);
                  setSettings(updated);
                  notify('success', 'Website settings saved.');
                }}
              >
                Save Website Settings
              </Button>
            </div>

            <div className="bg-white border border-[#DDE3EA] rounded-xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#0B1F3A]">About Page Sections</h2>
              {pages.map((pg, idx) => (
                <div key={pg.id} className="p-4 rounded-lg bg-[#F4F6F8] border border-[#DDE3EA] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#0B1F3A]">
                      {pg.page_key}.{pg.section_key}
                    </span>
                    <label className="text-xs flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={pg.is_draft}
                        onChange={(e) => {
                          const next = [...pages];
                          next[idx] = { ...pg, is_draft: e.target.checked };
                          setPages(next);
                        }}
                      />
                      Draft
                    </label>
                  </div>
                  <input
                    value={pg.title}
                    onChange={(e) => {
                      const next = [...pages];
                      next[idx] = { ...pg, title: e.target.value };
                      setPages(next);
                    }}
                    className="w-full px-3 py-1.5 text-sm font-semibold rounded border border-[#DDE3EA] bg-white"
                  />
                  <textarea
                    rows={3}
                    value={pg.body}
                    onChange={(e) => {
                      const next = [...pages];
                      next[idx] = { ...pg, body: e.target.value };
                      setPages(next);
                    }}
                    className="w-full px-3 py-1.5 text-sm rounded border border-[#DDE3EA] bg-white"
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      await adminApi.updatePageContent(pg.id, pages[idx]);
                      notify('success', `Saved ${pg.section_key}.`);
                    }}
                    className="px-3 py-1.5 rounded bg-[#0B1F3A] text-white text-xs font-semibold cursor-pointer"
                  >
                    Save Section
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
