import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Cpu,
  Layers,
  Users,
  Headset,
  ArrowUpRight,
} from 'lucide-react';
import { ProductDetails } from '../components/ProductDetails';
import { PixelGrid, Starburst } from '../components/BrandMotifs';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS, Product } from '../data/products';

const CAPABILITY_TICKER = [
  'SURVEILLANCE & ACCESS',
  'STRUCTURED CABLING',
  'ENTERPRISE NETWORKING',
  'AUDIO VISUAL SYSTEMS',
  'LIFE SAFETY & ELV',
];

const RELIABILITY_POINTS = [
  {
    title: 'Reduced system downtime',
    detail: 'Industrial-grade ELV hardware vetted for continuous 24/7 commercial operation.',
    icon: ShieldCheck,
  },
  {
    title: 'Seamless multi-system compatibility',
    detail: 'Interoperable IP surveillance, access control, switching, and cabling standards.',
    icon: Cpu,
  },
  {
    title: 'Specification-led product selection',
    detail: 'Hardware matched directly to your project BOQ, blueprints, and compliance needs.',
    icon: Layers,
  },
  {
    title: 'Consultative B2B coordination',
    detail: 'Dedicated procurement support for contractors, integrators, and facility teams.',
    icon: Users,
  },
  {
    title: 'Responsive technical support',
    detail: 'Fast quotation turnaround, datasheet access, and post-supply guidance.',
    icon: Headset,
  },
];

const TESTIMONIALS = [
  {
    quote:
      '“Nova streamlined our entire ELV hardware procurement across three commercial towers. Their technical team matched every switch, camera, and cabling spec with zero delays.”',
    name: 'Tariq Al-Mansoor',
    role: 'ELV Project Director, Horizon Integrators (Demo)',
    initials: 'TA',
  },
  {
    quote:
      '“Consistent stock availability, clear datasheets, and responsive B2B coordination. Nova has become our go-to supplier for structured cabling and enterprise PoE+ switching.”',
    name: 'Elena Rostova',
    role: 'Infrastructure Lead, Apex Facilities Group (Demo)',
    initials: 'ER',
  },
  {
    quote:
      '“From access control panels to fiber aggregation cores, every shipment arrived on schedule and ready for commissioning. Dependable partner for tight site timelines.”',
    name: 'Marcus Chen',
    role: 'Senior Systems Engineer, MetroBuild (Demo)',
    initials: 'MC',
  },
];

export const Home: React.FC = () => {
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const featuredProducts = PRODUCTS.filter((p) => p.featured);
  const activeCategory = CATEGORIES[activeCategoryIdx];
  const secondaryCategory = CATEGORIES[(activeCategoryIdx + 1) % CATEGORIES.length];

  const getCarouselItem = (offset: number) => {
    const idx = (carouselIdx + offset + featuredProducts.length) % featuredProducts.length;
    return featuredProducts[idx];
  };

  const leftProduct = getCarouselItem(0);
  const centerProduct = getCarouselItem(1);
  const rightProduct = getCarouselItem(2);

  const firstTestimonial = TESTIMONIALS[testimonialIdx % TESTIMONIALS.length];
  const secondTestimonial = TESTIMONIALS[(testimonialIdx + 1) % TESTIMONIALS.length];

  return (
    <div className="bg-[#ECEEF0] text-[#181B20]">
      {/* SECTION 1 – FULL-BLEED INDUSTRIAL HERO */}
      <section className="relative bg-[#14171C] text-white min-h-[600px] lg:min-h-[680px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-infrastructure.jpg"
            alt="Enterprise network infrastructure and low-voltage systems"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(100deg, rgba(16,19,24,0.94) 0%, rgba(16,19,24,0.78) 46%, rgba(16,19,24,0.38) 100%)',
            }}
          />
        </div>

        {/* Subtle corner pixel grid */}
        <PixelGrid tone="dark" className="absolute bottom-4 left-12 opacity-80" />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 lg:pt-36 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 animate-fade-up">
              <div className="inline-flex items-center gap-2 mb-5">
                <span className="w-2 h-2 bg-[#F95715]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75">
                  Electronics &amp; Low Voltage (ELV) Systems
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-bold uppercase text-white leading-[0.98] tracking-tight">
                SMARTER
                <br />
                ELV &amp; TECH
                <br />
                <span className="text-[#F95715]">INFRASTRUCTURE.</span>
              </h1>

              {/* Split White + Orange CTA */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link to="/products" className="inline-flex items-stretch group shadow-lg">
                  <span className="px-6 py-3.5 bg-white text-[#181B20] text-xs sm:text-sm font-semibold tracking-wide group-hover:bg-[#F3F4F6] transition-colors">
                    Explore Solutions
                  </span>
                  <span className="px-4 py-3.5 bg-[#F95715] text-white flex items-center justify-center group-hover:bg-[#E0480B] transition-colors chamfer-br-sm">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>

                <Link
                  to="/contact"
                  className="px-5 py-3.5 border border-white/25 bg-white/5 text-white text-xs sm:text-sm font-semibold tracking-wide hover:bg-white/15 transition-colors"
                >
                  Request a Quote
                </Link>
              </div>
            </div>

            {/* Bottom-right frosted glassmorphic card */}
            <div className="lg:col-span-5 flex lg:justify-end animate-fade-up-delay-1">
              <div className="bg-[#14171C]/65 backdrop-blur-md border border-white/15 p-5 sm:p-6 max-w-sm chamfer-br">
                <div className="flex items-center gap-2 mb-2">
                  <Starburst className="w-4 h-4" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70">
                    B2B Supply Partner
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#D1D5DB] leading-relaxed">
                  Delivering dependable electronics, IP surveillance, structured cabling, and
                  low-voltage hardware designed to connect, protect, and empower modern spaces.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 – CAPABILITIES TICKER BAR */}
      <section className="bg-[#F5F6F8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#181B20]">
            {CAPABILITY_TICKER.map((item, idx) => (
              <React.Fragment key={item}>
                <span className="whitespace-nowrap">{item}</span>
                {idx < CAPABILITY_TICKER.length - 1 && (
                  <Starburst className="w-3.5 h-3.5 hidden sm:block shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 – ABOUT / STAGGERED STAT CARDS */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <PixelGrid tone="light" className="absolute bottom-6 right-8 opacity-90" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-3">
              <div className="inline-flex items-center gap-2">
                <span className="w-2 h-2 bg-[#F95715]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5F6672]">
                  About Nova
                </span>
              </div>
            </div>

            <div className="lg:col-span-9">
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold uppercase text-[#181B20] leading-[1.06] max-w-2xl">
                Engineering Infrastructure That Moves Industry Forward
              </h2>
            </div>
          </div>

          <div className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Image */}
            <div className="lg:col-span-4">
              <div className="overflow-hidden bg-[#D9DDE2] chamfer-br shadow-sm aspect-[4/3]">
                <img
                  src="/images/about-engineering.jpg"
                  alt="Commercial ELV control room and structured cabling infrastructure"
                  className="w-full h-full object-cover"
                />
              </div>
              <Link
                to="/about"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#181B20] hover:text-[#F95715] transition-colors"
              >
                <span>Explore About Us</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Right Editorial Copy + 3 Staggered Chamfered Stat Cards */}
            <div className="lg:col-span-8">
              <p className="text-sm sm:text-base text-[#5F6672] leading-relaxed max-w-xl lg:ml-16">
                Nova Technologies and Trading is a B2B electronics and low-voltage supplier serving
                commercial developments, system integrators, contractors, and institutional
                facilities with specification-led hardware and responsive procurement support.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5 items-start">
                {/* Stat 1: White */}
                <div className="bg-white p-6 chamfer-br shadow-xs border border-black/5">
                  <div className="text-3xl sm:text-4xl font-bold text-[#181B20] font-heading">
                    250+
                  </div>
                  <div className="mt-2 text-xs font-medium text-[#5F6672] uppercase tracking-wider">
                    Projects Supplied
                  </div>
                </div>

                {/* Stat 2: Obsidian Dark */}
                <div className="bg-[#181B20] text-white p-6 chamfer-br shadow-sm sm:mt-8">
                  <div className="text-3xl sm:text-4xl font-bold text-white font-heading">
                    40+
                  </div>
                  <div className="mt-2 text-xs font-medium text-white/70 uppercase tracking-wider">
                    Hardware Lines
                  </div>
                </div>

                {/* Stat 3: Safety Orange */}
                <div className="bg-[#F95715] text-white p-6 chamfer-br shadow-sm sm:mt-16">
                  <div className="text-3xl sm:text-4xl font-bold text-white font-heading">
                    15+
                  </div>
                  <div className="mt-2 text-xs font-medium text-white/85 uppercase tracking-wider">
                    Industry Sectors
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 – INTERACTIVE SOLUTIONS / CATEGORIES SHOWCASE */}
      <section className="py-16 lg:py-24 bg-[#ECEEF0] border-t border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold uppercase text-[#181B20] leading-[1.06] max-w-md">
              Solutions Built For Modern Industry
            </h2>
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#5F6672]">
              [ 08 Core Categories ]
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Interactive Category List */}
            <div className="lg:col-span-4 divide-y divide-black/10 border-t border-b border-black/10">
              {CATEGORIES.map((category, idx) => {
                const isActive = idx === activeCategoryIdx;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveCategoryIdx(idx)}
                    className={`w-full text-left py-3.5 px-1 flex items-center gap-3 transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#181B20] font-semibold'
                        : 'text-[#5F6672] hover:text-[#181B20]'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 shrink-0 transition-colors ${
                        isActive ? 'bg-[#F95715]' : 'bg-transparent'
                      }`}
                    />
                    <span className="text-sm">{category.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Center Featured Orange-Framed Category Card */}
            <div className="lg:col-span-5">
              <Link
                to={`/products?category=${activeCategory.id}`}
                className="group block bg-[#F95715] p-1.5 chamfer-br shadow-md transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#181B20]">
                  <img
                    src={activeCategory.image}
                    alt={activeCategory.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5 flex items-center justify-between gap-4 text-white">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/80">
                      Active Category
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold leading-snug">
                      {activeCategory.shortName}
                    </h3>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-[#181B20] text-white flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-[#181B20] transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </div>

            {/* Right Description + Secondary Preview Thumbnail */}
            <div className="lg:col-span-3 flex flex-col justify-between h-full gap-6">
              <div>
                <p className="text-sm text-[#5F6672] leading-relaxed">
                  {activeCategory.description}
                </p>
                <Link
                  to={`/products?category=${activeCategory.id}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F95715] hover:text-[#181B20] transition-colors"
                >
                  <span>View Products</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <button
                type="button"
                onClick={() => setActiveCategoryIdx((activeCategoryIdx + 1) % CATEGORIES.length)}
                className="relative group text-left overflow-hidden bg-white p-1 border border-black/10 chamfer-br-sm cursor-pointer"
                aria-label={`Switch to ${secondaryCategory.shortName}`}
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#D9DDE2]">
                  <img
                    src={secondaryCategory.image}
                    alt={secondaryCategory.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute top-2.5 right-2.5">
                  <Starburst className="w-5 h-5" />
                </div>
                <div className="px-2.5 py-2 flex items-center justify-between text-xs font-semibold text-[#181B20]">
                  <span className="truncate">Next: {secondaryCategory.shortName}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#F95715] shrink-0" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 – DARK SHOWCASE CAROUSEL ("REAL SOLUTIONS. MEASURABLE IMPACT.") */}
      <section className="py-10 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#14171C] text-white px-5 sm:px-10 lg:px-14 py-14 lg:py-20 chamfer-both shadow-xl">
            <div className="text-center max-w-xl mx-auto">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-2 h-2 bg-[#F95715]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
                  Featured Hardware
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold uppercase text-white leading-[1.08]">
                Real Solutions.
                <br />
                Measurable Impact.
              </h2>
            </div>

            {/* 3-Card Showcase */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
              {/* Left Card */}
              <div
                onClick={() => setSelectedProduct(leftProduct)}
                className="md:col-span-3 relative group overflow-hidden bg-[#1D2128] min-h-[260px] cursor-pointer chamfer-bl"
              >
                <img
                  src={leftProduct.image}
                  alt={leftProduct.name}
                  className="w-full h-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14171C] via-[#14171C]/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#F95715]">
                    {leftProduct.modelNumber}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-white leading-snug line-clamp-2">
                    {leftProduct.name}
                  </h3>
                </div>
              </div>

              {/* Center Highlighted Card */}
              <div
                onClick={() => setSelectedProduct(centerProduct)}
                className="md:col-span-6 relative group overflow-hidden bg-[#1D2128] min-h-[300px] cursor-pointer chamfer-br border border-white/10"
              >
                <img
                  src={centerProduct.image}
                  alt={centerProduct.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14171C] via-[#14171C]/40 to-transparent" />
                <div className="absolute top-4 left-4">
                  <Starburst className="w-6 h-6" />
                </div>
                <div className="absolute top-4 right-4 px-3 py-1 bg-[#14171C]/80 backdrop-blur-xs text-[10px] font-semibold uppercase tracking-wider text-white border border-white/15">
                  {centerProduct.categoryName}
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono text-[#F95715]">
                      {centerProduct.brand} &bull; {centerProduct.modelNumber}
                    </span>
                    <h3 className="mt-1 text-xl sm:text-2xl font-bold text-white leading-snug">
                      {centerProduct.name}
                    </h3>
                  </div>
                  <span className="w-10 h-10 bg-white text-[#181B20] flex items-center justify-center shrink-0 group-hover:bg-[#F95715] group-hover:text-white transition-colors chamfer-br-sm">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>

              {/* Right Card */}
              <div
                onClick={() => setSelectedProduct(rightProduct)}
                className="md:col-span-3 relative group overflow-hidden bg-[#1D2128] min-h-[260px] cursor-pointer chamfer-br"
              >
                <img
                  src={rightProduct.image}
                  alt={rightProduct.name}
                  className="w-full h-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14171C] via-[#14171C]/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#F95715]">
                    {rightProduct.modelNumber}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-white leading-snug line-clamp-2">
                    {rightProduct.name}
                  </h3>
                </div>
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="mt-8 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setCarouselIdx(
                    (prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length
                  )
                }
                aria-label="Previous featured product"
                className="w-9 h-9 bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setCarouselIdx((prev) => (prev + 1) % featuredProducts.length)
                }
                aria-label="Next featured product"
                className="w-9 h-9 bg-[#F95715] text-white hover:bg-[#E0480B] flex items-center justify-center transition-colors cursor-pointer chamfer-br-sm"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 – BUILT FOR PERFORMANCE. ENGINEERED FOR RELIABILITY. */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <PixelGrid tone="light" className="absolute top-6 right-8 opacity-80" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Image */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 mb-5">
                <span className="w-2 h-2 bg-[#F95715]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5F6672]">
                  Why Nova
                </span>
              </div>
              <div className="overflow-hidden bg-[#D9DDE2] chamfer-br shadow-sm aspect-[4/5]">
                <img
                  src="/images/cat-networking.jpg"
                  alt="Enterprise PoE+ switching and rack infrastructure"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Heading + 5 Horizontal Performance Rows */}
            <div className="lg:col-span-7">
              <h2 className="text-3xl sm:text-4xl font-bold uppercase text-[#181B20] leading-[1.08] mb-8">
                Built For Performance.
                <br />
                Engineered For Reliability.
              </h2>

              <div className="divide-y divide-black/10 border-t border-b border-black/10">
                {RELIABILITY_POINTS.map((point) => {
                  const Icon = point.icon;
                  return (
                    <div key={point.title} className="py-4 sm:py-5 flex items-start gap-4">
                      <span className="w-9 h-9 rounded-full border border-[#F95715]/35 bg-[#F95715]/10 text-[#F95715] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </span>
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-[#181B20]">
                          {point.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-[#5F6672] leading-relaxed">
                          {point.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 – CLIENT TESTIMONIALS */}
      <section className="relative py-16 lg:py-24 border-t border-black/8 overflow-hidden">
        <PixelGrid tone="light" className="absolute bottom-8 left-8 opacity-80" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-2 h-2 bg-[#F95715]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5F6672]">
                  Client Feedback (Demo)
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold uppercase text-[#181B20] leading-[1.08] max-w-lg">
                Trusted By Teams That Keep Industry Moving
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setTestimonialIdx(
                    (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                  )
                }
                aria-label="Previous testimonial"
                className="w-9 h-9 bg-white border border-black/10 text-[#181B20] hover:border-[#F95715] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)
                }
                aria-label="Next testimonial"
                className="w-9 h-9 bg-[#F95715] text-white hover:bg-[#E0480B] flex items-center justify-center transition-colors cursor-pointer chamfer-br-sm"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-start">
            {[firstTestimonial, secondTestimonial].map((item, idx) => (
              <div
                key={item.name}
                className={`relative bg-white p-7 sm:p-8 chamfer-br border border-black/6 shadow-xs ${
                  idx === 1 ? 'md:mt-10' : ''
                }`}
              >
                <p className="text-sm sm:text-base text-[#181B20] leading-relaxed font-medium">
                  {item.quote}
                </p>

                <div className="mt-7 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#181B20] text-white text-xs font-bold flex items-center justify-center chamfer-br-sm">
                      {item.initials}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#181B20]">{item.name}</div>
                      <div className="text-xs text-[#5F6672]">{item.role}</div>
                    </div>
                  </div>

                  <Starburst className="w-7 h-7 opacity-40" color="#D1D5DB" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Details Modal */}
      <ProductDetails product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
};
