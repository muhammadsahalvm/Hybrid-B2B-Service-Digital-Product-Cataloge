import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { CATEGORIES, PRODUCTS, SERVICES } from '../data/catalog';
import { Button } from '../components/Button';
import { ProductCard } from '../components/ProductCard';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((item) => item.slug === slug);
  const category = service ? CATEGORIES.find((item) => item.slug === service.category_slug) : undefined;
  const relatedProducts = service ? PRODUCTS.filter((product) => product.category_slug === service.category_slug) : [];
  const relatedTrackRef = useRef<HTMLDivElement>(null);
  const [relatedScroll, setRelatedScroll] = useState({ canGoBack: false, canGoForward: true });

  const updateRelatedScroll = () => {
    const track = relatedTrackRef.current;
    if (!track) return;
    setRelatedScroll({
      canGoBack: track.scrollLeft > 4,
      canGoForward: track.scrollLeft + track.clientWidth < track.scrollWidth - 4,
    });
  };

  const moveRelatedProducts = (direction: -1 | 1) => {
    const track = relatedTrackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 20;
    track.scrollBy({
      left: direction * ((firstCard?.getBoundingClientRect().width ?? track.clientWidth / 4) + gap),
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    const track = relatedTrackRef.current;
    if (!track) return;
    updateRelatedScroll();
    window.addEventListener('resize', updateRelatedScroll);
    return () => window.removeEventListener('resize', updateRelatedScroll);
  }, [relatedProducts.length]);

  if (!service) {
    return (
      <div className="mx-auto max-w-[1240px] px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="text-2xl font-extrabold text-[#111111]">Service Not Found</h1>
        <p className="mt-2 text-sm text-[#667085]">The requested service could not be located.</p>
        <Button to="/products#services" variant="primary" size="md" className="mt-6">
          <ArrowLeft className="h-4 w-4" /> Back to Services
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-white py-10 text-[#111111] lg:py-14">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#667085]">
          <Link to="/products#services" className="inline-flex items-center gap-1 font-medium hover:text-[#0B1F3A]">
            <ArrowLeft className="h-3.5 w-3.5" /> Products &amp; Services
          </Link>
          <span aria-hidden="true">/</span>
          {category && <><Link to={`/products?category=${category.slug}`} className="hover:text-[#0B1F3A]">{category.name}</Link><span aria-hidden="true">/</span></>}
          <span aria-current="page" className="font-semibold text-[#111111]">{service.title}</span>
        </nav>

        <section className="grid grid-cols-1 gap-7 rounded-3xl border border-[#E5E7EB] bg-[#F7F8FA] p-5 sm:p-7 lg:grid-cols-12 lg:gap-10 lg:p-10">
          <div className="lg:col-span-5">
            <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
              <img src={service.image} alt={service.title} className="h-full w-full object-cover" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-[#111111]">Service</span>
              {category && <span className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-[#111111]">{category.name}</span>}
            </div>
            <h1 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">{service.title}</h1>
            <p className="mt-3 text-sm font-medium leading-relaxed text-[#344054] sm:text-base">{service.short_description}</p>
            <p className="mt-4 text-sm leading-relaxed text-[#667085] sm:text-base">{service.detailed_description}</p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#111111]">Typical Applications</h2>
                <p className="mt-1 text-sm leading-relaxed text-[#667085]">{service.typical_applications}</p>
              </div>
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#111111]">Service Scope</h2>
                <p className="mt-1 text-sm leading-relaxed text-[#667085]">{service.requirements_addressed}</p>
              </div>
            </div>

            <div className="mt-7 border-t border-[#E5E7EB] pt-6">
              <Button to="/contact" state={{ serviceTitle: service.title }} variant="primary" size="lg">
                Enquire about this service <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>

        <section className="mt-12 lg:mt-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#3747B8]">Related catalogue</p>
              <h2 className="mt-2 text-xl font-extrabold sm:text-2xl">Products for this service</h2>
              <p className="mt-2 text-sm text-[#667085]">Products from the matching {category?.short_name ?? 'service'} category.</p>
            </div>
            <div className="flex shrink-0 items-center gap-3 self-start sm:self-auto">
              <Link to={`/products?category=${service.category_slug}`} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B1F3A] hover:text-[#3747B8]">
                View category <ArrowRight className="h-4 w-4" />
              </Link>
              {relatedProducts.length > 1 && (
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => moveRelatedProducts(-1)} disabled={!relatedScroll.canGoBack} aria-label="Previous related products" className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D7DEE8] bg-white text-[#0B1F3A] transition hover:bg-[#F3F6FA] disabled:cursor-not-allowed disabled:opacity-35">
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={() => moveRelatedProducts(1)} disabled={!relatedScroll.canGoForward} aria-label="Next related products" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1F3A] text-white transition hover:bg-[#081529] disabled:cursor-not-allowed disabled:opacity-35">
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {relatedProducts.length > 0 ? (
            <div ref={relatedTrackRef} onScroll={updateRelatedScroll} className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {relatedProducts.map((product) => (
                <div key={product.id} className="home-product-slide snap-start">
                  <ProductCard product={product} showFeatures />
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-[#F7F8FA] p-8 text-center">
              <CheckCircle2 className="mx-auto h-7 w-7 text-[#3747B8]" />
              <p className="mt-3 text-sm font-semibold text-[#344054]">Contact us to discuss products for this service.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
