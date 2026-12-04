import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  Upload,
  FileText,
  X,
  Loader2,
  Send,
  RotateCcw,
  Info,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { CATEGORIES } from '../data/categories';
import { Product } from '../data/products';
import { Button } from '../components/Button';

const ENQUIRY_TYPES = [
  'Product Enquiry',
  'Project Requirement',
  'Bulk Purchase',
  'Technical Information',
  'General Enquiry',
] as const;

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  enquiryType: string;
  productCategory: string;
  productName: string;
  brandPreference: string;
  quantity: string;
  projectLocation: string;
  projectDescription: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  enquiryType: 'Product Enquiry',
  productCategory: '',
  productName: '',
  brandPreference: '',
  quantity: '',
  projectLocation: '',
  projectDescription: '',
};

export const Contact: React.FC = () => {
  const location = useLocation();
  const preselectedProduct = (location.state as { product?: Product } | null)?.product;

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [prefilledName, setPrefilledName] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedProduct) {
      setForm((prev) => ({
        ...prev,
        enquiryType: 'Product Enquiry',
        productCategory: preselectedProduct.categoryName,
        productName: `${preselectedProduct.name} (${preselectedProduct.modelNumber})`,
        brandPreference: preselectedProduct.brand,
      }));
      setPrefilledName(preselectedProduct.name);
      setStatus('idle');
    }
  }, [preselectedProduct]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'error') setStatus('idle');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setSelectedFile(file);
  };

  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};

    if (!form.fullName.trim()) {
      newErrors.fullName = 'Full name is required.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      newErrors.email = 'Business email is required.';
    } else if (!emailRegex.test(form.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    const phoneDigits = form.phone.replace(/[^\d+]/g, '');
    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (phoneDigits.length < 7) {
      newErrors.phone = 'Please enter a valid phone number (at least 7 digits).';
    }

    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      return;
    }

    setErrors({});
    setStatus('submitting');

    // Frontend-only demonstration simulation (no backend/network request)
    window.setTimeout(() => {
      setStatus('success');
    }, 850);
  };

  const handleClear = () => {
    setForm(INITIAL_FORM);
    setSelectedFile(null);
    setErrors({});
    setStatus('idle');
    setPrefilledName(null);
  };

  const inputBaseClass =
    'w-full px-3.5 py-2.5 text-sm bg-white border rounded-md text-[#181B20] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#F95715]/20 transition-colors';

  return (
    <div>
      {/* SECTION 1 – HERO */}
      <section className="bg-[#14171C] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-2xl animate-fade-up">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-[2px] w-5 bg-[#F95715]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F95715]">
                Contact &amp; Request for Quote
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              Let&apos;s Discuss Your Requirements.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#C6D3E3] leading-relaxed">
              Have a product enquiry or project requirement? Get in touch with our team.
            </p>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT: CONTACT INFO + RFQ FORM */}
      <section className="py-12 lg:py-16 bg-[#ECEEF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* SECTION 2 – CONTACT INFORMATION */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-7 shadow-2xs">
                <div className="flex items-center justify-between gap-2 mb-5">
                  <h2 className="text-lg font-bold text-[#14171C]">Contact Information</h2>
                  <span className="px-2 py-0.5 rounded bg-[#ECEEF0] border border-[#DCE3EB] text-[10px] font-semibold uppercase tracking-wider text-[#5F6672]">
                    Demo Details
                  </span>
                </div>

                <ul className="space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-md bg-[#F95715]/10 text-[#F95715] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#5F6672]">
                        Business Email (Demo)
                      </div>
                      <a
                        href={`mailto:${COMPANY_INFO.contact.email}`}
                        className="mt-0.5 block font-medium text-[#14171C] hover:text-[#F95715] break-all"
                      >
                        {COMPANY_INFO.contact.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-md bg-[#F95715]/10 text-[#F95715] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#5F6672]">
                        Phone Number (Demo)
                      </div>
                      <div className="mt-0.5 font-medium text-[#14171C]">
                        {COMPANY_INFO.contact.phone}
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-md bg-[#F95715]/10 text-[#F95715] flex items-center justify-center shrink-0">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#5F6672]">
                        WhatsApp (Demo)
                      </div>
                      <a
                        href={COMPANY_INFO.contact.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block font-medium text-[#F95715] hover:underline"
                      >
                        {COMPANY_INFO.contact.whatsapp}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-md bg-[#F95715]/10 text-[#F95715] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#5F6672]">
                        Office Address (Demo)
                      </div>
                      <div className="mt-0.5 font-medium text-[#14171C] leading-relaxed">
                        {COMPANY_INFO.contact.address}
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-md bg-[#F95715]/10 text-[#F95715] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#5F6672]">
                        Business Hours (Demo)
                      </div>
                      <div className="mt-0.5 font-medium text-[#14171C] leading-relaxed">
                        {COMPANY_INFO.contact.hours}
                      </div>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-[#14171C] text-white rounded-lg p-6 border border-[#14171C]">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-[#F95715] shrink-0 mt-0.5" />
                  <div className="text-xs text-[#C6D3E3] leading-relaxed">
                    <strong className="text-white block mb-1">Frontend Demonstration Mode</strong>
                    {COMPANY_INFO.demoNotice}
                  </div>
                </div>
              </div>
            </aside>

            {/* SECTION 3 – RFQ FORM */}
            <div className="lg:col-span-8">
              <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 lg:p-10 shadow-2xs">
                <div className="mb-7 pb-5 border-b border-[#E6ECF2]">
                  <h2 className="text-2xl font-bold text-[#14171C]">
                    Request for Quote (RFQ) Form
                  </h2>
                  <p className="mt-1.5 text-sm text-[#5F6672]">
                    Complete the details below. Fields marked with{' '}
                    <span className="text-red-600 font-semibold">*</span> are required.
                  </p>
                </div>

                {prefilledName && status !== 'success' && (
                  <div className="mb-6 p-4 rounded-md bg-[#F95715]/8 border border-[#F95715]/25 flex items-start gap-3 text-sm text-[#14171C]">
                    <CheckCircle2 className="w-4 h-4 text-[#F95715] shrink-0 mt-0.5" />
                    <div>
                      Product details pre-populated for{' '}
                      <span className="font-semibold">{prefilledName}</span>.
                    </div>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    role="alert"
                    className="mb-6 p-4 rounded-md bg-red-50 border border-red-200 flex items-start gap-3 text-sm text-red-800"
                  >
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-semibold block">
                        Please review the highlighted fields
                      </strong>
                      <span>
                        Ensure your full name, valid business email, and phone number are provided.
                      </span>
                    </div>
                  </div>
                )}

                {status === 'success' ? (
                  <div className="py-10 px-4 sm:px-8 text-center bg-[#ECEEF0] border border-[#DCE3EB] rounded-lg">
                    <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold text-[#14171C]">
                      Demo Enquiry Validated
                    </h3>
                    <p className="mt-2.5 text-sm text-[#181B20] max-w-lg mx-auto leading-relaxed">
                      Thank you, <span className="font-semibold">{form.fullName}</span>. Your
                      request has been validated in this frontend demonstration.
                    </p>
                    <div className="mt-4 p-3.5 rounded-md bg-white border border-[#DCE3EB] text-xs text-[#5F6672] max-w-lg mx-auto">
                      <strong className="text-[#14171C]">Demonstration Notice:</strong> Because this
                      is a frontend-only demonstration website, no data was transmitted, delivered,
                      or stored on a server.
                    </div>
                    <div className="mt-7">
                      <Button type="button" variant="primary" size="md" onClick={handleClear}>
                        <RotateCcw className="w-4 h-4" />
                        Submit Another Demo Request
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-8">
                    {/* Customer Information */}
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F95715] mb-4">
                        1. Customer Information
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="fullName"
                            className="block text-sm font-medium text-[#181B20] mb-1.5"
                          >
                            Full Name <span className="text-red-600">*</span>
                          </label>
                          <input
                            id="fullName"
                            name="fullName"
                            type="text"
                            required
                            value={form.fullName}
                            onChange={handleChange}
                            placeholder="e.g. Tariq Al Mansoor"
                            className={`${inputBaseClass} ${
                              errors.fullName
                                ? 'border-red-500 focus:border-red-500'
                                : 'border-[#CBD5E1] focus:border-[#F95715]'
                            }`}
                          />
                          {errors.fullName && (
                            <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="companyName"
                            className="block text-sm font-medium text-[#181B20] mb-1.5"
                          >
                            Company Name
                          </label>
                          <input
                            id="companyName"
                            name="companyName"
                            type="text"
                            value={form.companyName}
                            onChange={handleChange}
                            placeholder="e.g. Horizon MEP Contracting"
                            className={`${inputBaseClass} border-[#CBD5E1] focus:border-[#F95715]`}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="email"
                            className="block text-sm font-medium text-[#181B20] mb-1.5"
                          >
                            Business Email <span className="text-red-600">*</span>
                          </label>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={form.email}
                            onChange={handleChange}
                            placeholder="name@company.com"
                            className={`${inputBaseClass} ${
                              errors.email
                                ? 'border-red-500 focus:border-red-500'
                                : 'border-[#CBD5E1] focus:border-[#F95715]'
                            }`}
                          />
                          {errors.email && (
                            <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="phone"
                            className="block text-sm font-medium text-[#181B20] mb-1.5"
                          >
                            Phone Number <span className="text-red-600">*</span>
                          </label>
                          <input
                            id="phone"
                            name="phone"
                            type="tel"
                            required
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="+971 50 000 0000"
                            className={`${inputBaseClass} ${
                              errors.phone
                                ? 'border-red-500 focus:border-red-500'
                                : 'border-[#CBD5E1] focus:border-[#F95715]'
                            }`}
                          />
                          {errors.phone && (
                            <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Enquiry Information */}
                    <div className="pt-6 border-t border-[#E6ECF2]">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F95715] mb-4">
                        2. Enquiry Information
                      </h3>
                      <div>
                        <label
                          htmlFor="enquiryType"
                          className="block text-sm font-medium text-[#181B20] mb-1.5"
                        >
                          Enquiry Type
                        </label>
                        <select
                          id="enquiryType"
                          name="enquiryType"
                          value={form.enquiryType}
                          onChange={handleChange}
                          className={`${inputBaseClass} border-[#CBD5E1] focus:border-[#F95715]`}
                        >
                          {ENQUIRY_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Product Information */}
                    <div className="pt-6 border-t border-[#E6ECF2]">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F95715] mb-4">
                        3. Product Information
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="productCategory"
                            className="block text-sm font-medium text-[#181B20] mb-1.5"
                          >
                            Product Category
                          </label>
                          <select
                            id="productCategory"
                            name="productCategory"
                            value={form.productCategory}
                            onChange={handleChange}
                            className={`${inputBaseClass} border-[#CBD5E1] focus:border-[#F95715]`}
                          >
                            <option value="">Select a category (Optional)</option>
                            {CATEGORIES.map((cat) => (
                              <option key={cat.id} value={cat.name}>
                                {cat.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="productName"
                            className="block text-sm font-medium text-[#181B20] mb-1.5"
                          >
                            Product Name / Model
                          </label>
                          <input
                            id="productName"
                            name="productName"
                            type="text"
                            value={form.productName}
                            onChange={handleChange}
                            placeholder="e.g. 4K PoE+ Dome IP Camera"
                            className={`${inputBaseClass} border-[#CBD5E1] focus:border-[#F95715]`}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="brandPreference"
                            className="block text-sm font-medium text-[#181B20] mb-1.5"
                          >
                            Brand Preference
                          </label>
                          <input
                            id="brandPreference"
                            name="brandPreference"
                            type="text"
                            value={form.brandPreference}
                            onChange={handleChange}
                            placeholder="Optional brand preference"
                            className={`${inputBaseClass} border-[#CBD5E1] focus:border-[#F95715]`}
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label
                              htmlFor="quantity"
                              className="block text-sm font-medium text-[#181B20] mb-1.5"
                            >
                              Quantity
                            </label>
                            <input
                              id="quantity"
                              name="quantity"
                              type="text"
                              value={form.quantity}
                              onChange={handleChange}
                              placeholder="e.g. 25 units"
                              className={`${inputBaseClass} border-[#CBD5E1] focus:border-[#F95715]`}
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="projectLocation"
                              className="block text-sm font-medium text-[#181B20] mb-1.5"
                            >
                              Project Location
                            </label>
                            <input
                              id="projectLocation"
                              name="projectLocation"
                              type="text"
                              value={form.projectLocation}
                              onChange={handleChange}
                              placeholder="City / Site"
                              className={`${inputBaseClass} border-[#CBD5E1] focus:border-[#F95715]`}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Additional Information */}
                    <div className="pt-6 border-t border-[#E6ECF2]">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F95715] mb-4">
                        4. Additional Information
                      </h3>
                      <div className="space-y-5">
                        <div>
                          <label
                            htmlFor="projectDescription"
                            className="block text-sm font-medium text-[#181B20] mb-1.5"
                          >
                            Project Description / Notes
                          </label>
                          <textarea
                            id="projectDescription"
                            name="projectDescription"
                            rows={4}
                            value={form.projectDescription}
                            onChange={handleChange}
                            placeholder="Share project timeline, technical requirements, or BOQ notes..."
                            className={`${inputBaseClass} border-[#CBD5E1] focus:border-[#F95715]`}
                          />
                        </div>

                        {/* File Selection UI */}
                        <div>
                          <span className="block text-sm font-medium text-[#181B20] mb-1.5">
                            Optional File Upload (BOQ / Spec Sheet)
                          </span>
                          {!selectedFile ? (
                            <label
                              htmlFor="rfq-file"
                              className="flex flex-col items-center justify-center px-6 py-6 border-2 border-dashed border-[#CBD5E1] rounded-lg bg-[#F9FAFB] hover:bg-[#ECEEF0] hover:border-[#F95715] transition-colors cursor-pointer text-center"
                            >
                              <Upload className="w-5 h-5 text-[#F95715] mb-2" />
                              <span className="text-sm font-medium text-[#14171C]">
                                Click to select a file
                              </span>
                              <span className="mt-1 text-xs text-[#5F6672]">
                                PDF, XLSX, DOCX, or PNG (Demo UI only — not uploaded)
                              </span>
                              <input
                                id="rfq-file"
                                type="file"
                                onChange={handleFileChange}
                                className="sr-only"
                              />
                            </label>
                          ) : (
                            <div className="flex items-center justify-between px-4 py-3 rounded-lg border border-[#CBD5E1] bg-[#ECEEF0]">
                              <div className="flex items-center gap-3 min-w-0">
                                <FileText className="w-5 h-5 text-[#F95715] shrink-0" />
                                <div className="min-w-0">
                                  <div className="text-sm font-medium text-[#14171C] truncate">
                                    {selectedFile.name}
                                  </div>
                                  <div className="text-xs text-[#5F6672]">
                                    {(selectedFile.size / 1024).toFixed(1)} KB
                                  </div>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => setSelectedFile(null)}
                                aria-label="Remove selected file"
                                className="p-1.5 rounded text-[#5F6672] hover:text-red-600 hover:bg-white transition-colors cursor-pointer"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-6 border-t border-[#E6ECF2] flex flex-wrap items-center justify-between gap-4">
                      <Button
                        type="button"
                        variant="outline"
                        size="lg"
                        onClick={handleClear}
                        disabled={status === 'submitting'}
                      >
                        <RotateCcw className="w-4 h-4" />
                        Clear Form
                      </Button>

                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        disabled={status === 'submitting'}
                      >
                        {status === 'submitting' ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Submitting Demo Request...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Submit Request
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
