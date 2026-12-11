import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Boxes, ChevronLeft, ChevronRight, ClipboardCheck, Headset, Wrench } from 'lucide-react';
import { BRANDS, PRODUCTS, SERVICES } from '../data/catalog';
import { BrandLogo } from '../components/BrandLogo';
import { CTASection } from '../components/CTASection';
import { ProductCard } from '../components/ProductCard';
import { SectionHeading } from '../components/SectionHeading';

export const Home: React.FC = () => {
  const featuredProducts = PRODUCTS.filter((product) => product.is_featured).slice(0, 6);
  const [activeSlide, setActiveSlide] = useState(0);
  const productTrackRef = useRef<HTMLDivElement>(null);
  const [productScroll, setProductScroll] = useState({ canGoBack: false, canGoForward: true });
  const heroSlides = [
    {
      eyebrow: 'Connectivity / Infrastructure',
      title: 'Enterprise Networking, Wi-Fi & Structured Cabling',
      description: 'Managed switching, commercial wireless coverage, and Cat6/Cat6A and fiber optic cabling infrastructure built for dependable facility connectivity.',
      image: '/images/hero-networking.jpg',
      alt: 'Network equipment and structured cabling in a data center',
      link: '/products?category=networking-wifi',
      action: 'Explore Networking',
      service: 'Wi-Fi & Networking Systems',
    },
    {
      eyebrow: 'Security / Surveillance',
      title: 'Integrated CCTV for Safer, Smarter Spaces',
      description: 'Commercial surveillance systems planned around your property, monitoring needs and day-to-day operations.',
      image: '/images/hero-infrastructure.jpg',
      alt: 'Secure technology infrastructure in a modern facility',
      link: '/products?category=cctv-systems',
      action: 'Explore Security',
      service: 'CCTV Surveillance Systems',
    },
    {
      eyebrow: 'Technology / Facilities',
      title: 'Connected Systems for Modern Buildings',
      description: 'Bring security, communication and building connectivity together with coordinated supply and integration.',
      image: '/images/ind-commercial.jpg',
      alt: 'Modern commercial building with integrated technology infrastructure',
      link: '/products',
      action: 'Explore Solutions',
      service: 'Integrated Electronic Systems',
    },
  ];

  useEffect(() => {
    const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % heroSlides.length), 8000);
    return () => window.clearInterval(timer);
  }, [heroSlides.length]);
  const slide = heroSlides[activeSlide];
  const updateProductScroll = () => {
    const track = productTrackRef.current;
    if (!track) return;
    setProductScroll({
      canGoBack: track.scrollLeft > 4,
      canGoForward: track.scrollLeft + track.clientWidth < track.scrollWidth - 4,
    });
  };
  const moveProductTrack = (direction: -1 | 1) => {
    const track = productTrackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 20;
    track.scrollBy({ left: direction * ((firstCard?.getBoundingClientRect().width ?? track.clientWidth / 4) + gap), behavior: 'smooth' });
  };

  return (
    <div className="bg-white text-[#111111]">
      {/* Rotating connectivity hero */}
      <section className="relative isolate min-h-[430px] overflow-hidden bg-[#081529] sm:min-h-[490px] lg:min-h-[540px]">
        <img
          key={slide.image}
          src={slide.image}
          alt={slide.alt}
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center transition-opacity duration-700"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,17,32,0.93)_0%,rgba(7,25,46,0.82)_50%,rgba(7,25,46,0.42)_100%)]" />

        <div className="mx-auto flex min-h-[430px] max-w-[1240px] items-center px-4 py-16 sm:min-h-[490px] sm:px-6 lg:min-h-[540px] lg:px-8">
          <div className="max-w-2xl text-white">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.24em] text-white/70 sm:text-xs">
              {slide.eyebrow}
            </p>
            <h1 key={slide.title} className="animate-fade-slide-up text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {slide.title}
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              {slide.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to={slide.link}
                className="inline-flex items-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#081529]"
              >
                {slide.action}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                state={{ serviceTitle: slide.service }}
                className="inline-flex items-center gap-2 rounded-md border border-white/55 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#0B1F3A]"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-7 flex items-center gap-2" aria-label="Choose hero slide">
              {heroSlides.map((item, index) => (
                <button key={item.eyebrow} type="button" onClick={() => setActiveSlide(index)} aria-label={`Show slide ${index + 1}: ${item.eyebrow}`} aria-current={activeSlide === index} className={`h-1.5 rounded-full transition-all ${activeSlide === index ? 'w-8 bg-white' : 'w-4 bg-white/40 hover:bg-white/70'}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Brand strip */}
      <section className="overflow-hidden border-b border-[#E5E7EB] bg-white" aria-label="Brands we supply">
        <div className="brand-marquee-track mx-auto flex w-max items-stretch">
          {[...BRANDS, ...BRANDS].map((brand, index) => (
            <Link key={`${brand.slug}-${index}`} to={`/products?brand=${brand.slug}`} tabIndex={index >= BRANDS.length ? -1 : undefined} aria-hidden={index >= BRANDS.length} className="group flex h-[68px] min-w-[160px] items-center justify-center gap-3 px-5 py-3 transition-opacity hover:opacity-100 sm:min-w-[185px]">
              <BrandLogo brandSlug={brand.slug} brandName={brand.name} className="h-7 w-8 opacity-65 grayscale transition-all group-hover:opacity-100 group-hover:grayscale-0" />
              <span className="whitespace-nowrap text-[11px] font-semibold tracking-wide text-[#98A2B3] transition-colors group-hover:text-[#555E6B]">{brand.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* About and reasons to choose Nova */}
      <section id="about-company" className="border-b border-[#E5E7EB] bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="grid h-[320px] grid-cols-6 grid-rows-2 gap-3 sm:h-[390px]">
            <div className="col-span-6 row-span-1 overflow-hidden rounded-lg">
              <img src="/images/about-engineering.jpg" alt="Engineer working with building technology infrastructure" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="col-span-2 overflow-hidden rounded-lg"><img src="/images/studio-cctv.jpg" alt="CCTV camera equipment" loading="lazy" className="h-full w-full object-cover" /></div>
            <div className="col-span-2 overflow-hidden rounded-lg"><img src="/images/studio-networking.jpg" alt="Networking equipment" loading="lazy" className="h-full w-full object-cover" /></div>
            <div className="col-span-2 overflow-hidden rounded-lg"><img src="/images/studio-intercom.jpg" alt="Video intercom system" loading="lazy" className="h-full w-full object-cover" /></div>
          </div>

          <div className="max-w-xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#667085]">About Nova Technologies &amp; Trading</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#111111] sm:text-4xl">We make modern spaces more connected and secure.</h2>
            <p className="mt-4 text-sm leading-relaxed text-[#667085] sm:text-base">
              Nova Technologies &amp; Trading supplies and integrates security, communication and networking systems for commercial, industrial and residential spaces.
            </p>
            <Link to="/about" className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#081529]">
              More About Nova <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-[#F7F8FA] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading title="Our Services" />
            <Link to="/products#services" className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-[#0B1F3A] hover:text-[#081529]">
              All Services <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group relative h-[190px] overflow-hidden rounded-lg bg-[#081529] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:h-[205px]"
              >
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071629] via-[#071629]/35 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                  <h3 className="text-sm font-bold leading-snug text-white">
                    {service.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-white/80">
                    {service.short_description}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold text-white">
                    Learn More
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="relative mb-9 flex flex-col items-center gap-4">
            <SectionHeading
              align="center"
              eyebrow="Hardware Showcase"
              title="Popular Products"
              description="Selected models across surveillance, networking, public address, cabling, access control, and intercom."
            />
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1F3A] hover:text-[#081529] sm:absolute sm:right-0 sm:top-2"
            >
              View Full Catalogue
              <ArrowRight className="h-4 w-4" />
            </Link>
            <div className="flex items-center gap-2 sm:absolute sm:bottom-0 sm:right-0">
              <button type="button" onClick={() => moveProductTrack(-1)} disabled={!productScroll.canGoBack} aria-label="Previous products" className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D7DEE8] bg-white text-[#0B1F3A] transition hover:bg-[#F3F6FA] disabled:cursor-not-allowed disabled:opacity-35">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => moveProductTrack(1)} disabled={!productScroll.canGoForward} aria-label="Next products" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1F3A] text-white transition hover:bg-[#081529] disabled:cursor-not-allowed disabled:opacity-35">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div ref={productTrackRef} onScroll={updateProductScroll} className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {featuredProducts.map((product) => (
              <div key={product.id} className="home-product-slide snap-start">
                <ProductCard product={product} showFeatures />
              </div>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-2 overflow-hidden rounded-xl border border-[#E3E8EF] bg-[#F3F6FA] sm:grid-cols-4">
            {[
              { title: 'Product selection', Icon: Boxes },
              { title: 'System planning', Icon: ClipboardCheck },
              { title: 'Supply & installation', Icon: Wrench },
              { title: 'Integration support', Icon: Headset },
            ].map(({ title, Icon }) => (
              <div key={title} className="flex min-h-[88px] items-center gap-3 border-b border-r border-[#E3E8EF] px-4 py-4 sm:min-h-[100px] sm:justify-center sm:border-b-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E2E8F0] text-[#0B1F3A]"><Icon className="h-5 w-5" /></span>
                <span className="text-xs font-bold text-[#253349] sm:text-sm">{title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All brands */}
      <section className="border-t border-[#E5E7EB] bg-white py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1240px] items-center gap-7 px-4 sm:px-6 lg:grid-cols-[220px_1fr] lg:px-8">
          <h2 className="max-w-[190px] text-xl font-extrabold leading-snug text-[#111111]">Trusted by our customers &amp; partners</h2>
          <div className="grid grid-cols-3 border-l border-[#E5E7EB] sm:grid-cols-4">
            {BRANDS.map((brand) => (
              <Link
                key={brand.slug}
                to={`/products?brand=${brand.slug}`}
                className="flex min-h-[84px] flex-col items-center justify-center gap-2 border-b border-r border-[#E5E7EB] px-2 py-3 text-center transition-colors hover:bg-[#F7F8FA] sm:min-h-[94px]"
              >
                <BrandLogo brandSlug={brand.slug} brandName={brand.name} className="h-7 w-8" />
                <span className="text-[10px] font-bold tracking-wide text-[#374151] sm:text-xs">{brand.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Nova Technologies & Trading"
        headline="Ready to secure what matters most?"
        description="Talk with our team about the right systems for your space."
        buttonLabel="Get in Touch"
        buttonTo="/contact"
        image="/images/ind-commercial.jpg"
      />
    </div>
  );
};
