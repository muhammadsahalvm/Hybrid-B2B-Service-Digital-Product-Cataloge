import React from 'react';
import { ArrowDownRight, ArrowRight, Check, Compass, Network, ShieldCheck, Sparkles, Target, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRANDS, CATEGORIES, COMPANY_CONFIG, PRODUCTS } from '../data/catalog';
import { VALUE_PROPOSITIONS } from '../data/company';

const valueIcons = [ShieldCheck, Network, Target, Wrench];

export const About: React.FC = () => (
  <div className="overflow-hidden bg-[#F4F6FB] text-[#171923]">
    <section className="px-4 pb-12 pt-7 sm:px-6 sm:pb-16 lg:px-8 lg:pt-10">
      <div className="mx-auto max-w-[1120px] rounded-[26px] border border-[#E7EAF2] bg-white p-5 shadow-[0_18px_60px_rgba(28,39,74,0.07)] sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-semibold text-[#687083]">About Nova</p>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-[#E7EAF2] px-4 py-2 text-xs font-semibold text-[#31364A] transition-colors hover:border-[#3747B8] hover:text-[#3747B8]">
            Talk to our team <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mt-7 grid items-end gap-6 md:grid-cols-[1fr_0.85fr]">
          <h1 className="max-w-[570px] text-4xl font-extrabold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-[62px]">
            Our Story, Vision,<br />and <span className="text-[#3747B8]">Values</span>
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-[#697184] sm:pb-1 sm:text-base">
            We bring dependable technology and thoughtful integration together to help modern spaces work better.
          </p>
        </div>
        <div className="relative mt-7 overflow-hidden rounded-2xl bg-[#E9ECF2]">
          <img src="/images/about-engineering.jpg" alt="Technology infrastructure planning and engineering" className="h-[210px] w-full object-cover grayscale-[35%] sm:h-[300px] lg:h-[360px]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#11182A]/25 via-transparent to-transparent" />
          <a href="#our-story" aria-label="Read our story" className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#3747B8] text-white shadow-lg transition-colors hover:bg-[#26358F] sm:bottom-6 sm:right-6 sm:h-14 sm:w-14">
            <ArrowDownRight className="h-6 w-6" />
          </a>
        </div>
      </div>
    </section>

    <section id="our-story" className="px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto grid max-w-[1120px] gap-5 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative isolate overflow-hidden rounded-[22px] bg-[#0B1F3A] p-6 text-white sm:p-8">
          <img src="/images/cat-cctv.jpg" alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0B1F3A]/90 via-[#243D7A]/65 to-[#3747B8]/45" />
          <div className="absolute -right-14 -top-16 h-48 w-48 rounded-full border-[30px] border-white/[0.06]" />
          <div className="relative">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white"><Sparkles className="h-5 w-5" /></span>
            <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/90 [text-shadow:0_1px_3px_rgba(0,0,0,0.65)]">Our story</p>
            <p className="mt-2 max-w-xl text-sm font-medium leading-relaxed text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.75)] sm:text-base">
              Nova focuses on supplying, installing and integrating security, communication and networking systems. We listen to customer requirements, select suitable technology and coordinate solutions that support secure, connected day-to-day operations.
            </p>
          </div>
        </div>
        <div className="rounded-[22px] bg-white p-6 sm:p-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3747B8]">Who we are</p>
          <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">Practical technology, thoughtfully connected.</h2>
          <p className="mt-4 text-sm leading-relaxed text-[#697184]">{COMPANY_CONFIG.heroDescription}</p>
          <p className="mt-3 text-sm leading-relaxed text-[#697184]">We work across surveillance, access, communications and networking—helping customers bring the right systems together for their buildings and operations.</p>
          <Link to="/products" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#3747B8] hover:text-[#26358F]">
            Explore our solutions <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>

    <section aria-label="Nova at a glance" className="px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 overflow-hidden rounded-2xl border border-[#DCE1ED] bg-white sm:grid-cols-3">
        {[
          { value: `${BRANDS.length}+`, label: 'Brands represented' },
          { value: `${PRODUCTS.length}+`, label: 'Products in our catalog' },
          { value: `${CATEGORIES.length}+`, label: 'Technology categories' },
        ].map((stat, index) => (
          <div key={stat.label} className={`flex items-center gap-4 px-6 py-5 sm:justify-center sm:py-6 ${index > 0 ? 'border-t border-[#E8EAF1] sm:border-l sm:border-t-0' : ''}`}>
            <p className="text-3xl font-extrabold tracking-tight text-[#3747B8] sm:text-4xl">{stat.value}</p>
            <p className="max-w-[110px] text-xs font-medium leading-snug text-[#697184]">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="px-4 py-7 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto grid max-w-[1120px] gap-4 md:grid-cols-2">
        <article className="rounded-[22px] border border-[#E7EAF2] bg-white p-6 sm:p-8">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EEF0FF] text-[#3747B8]"><Compass className="h-5 w-5" /></span>
          <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#3747B8]">Our vision</p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight">A trusted technology partner for every space.</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#697184]">To earn lasting trust through quality, reliability and customer-focused service—supporting safer, more connected environments.</p>
        </article>
        <article className="relative min-h-[230px] overflow-hidden rounded-[22px] bg-[#DDE2EA]">
          <img src="/images/studio-networking.jpg" alt="Network infrastructure that connects modern spaces" loading="lazy" className="absolute inset-0 h-full w-full object-cover grayscale-[25%]" />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0B1F3A]/90 via-[#243D7A]/55 to-[#3747B8]/15" />
          <div className="absolute bottom-0 left-0 p-6 text-white sm:p-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">Our mission</p>
            <h2 className="mt-2 max-w-md text-2xl font-extrabold leading-tight text-white">Dependable systems for the way people live and work.</h2>
          </div>
        </article>
      </div>
    </section>

    <section className="px-4 py-7 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto max-w-[1120px]">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight">WHAT GUIDES US</h2>
          <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#3747B8]">OUR VALUES</p>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PROPOSITIONS.map((item, index) => {
            const Icon = valueIcons[index % valueIcons.length];
            return (
              <article key={item.id} className="rounded-2xl border border-[#E7EAF2] bg-white p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EEF0FF] text-[#3747B8]"><Icon className="h-4 w-4" /></span>
                  <span className="h-2 w-2 rounded-full bg-[#3747B8]" />
                </div>
                <h3 className="mt-5 text-base font-bold">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#697184]">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>

    <section className="px-4 pb-12 pt-7 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-6 overflow-hidden rounded-[24px] bg-[#0B1F3A] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-9">
        <div className="max-w-xl">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/65">Let’s connect</p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Have a project in mind?</h2>
          <p className="mt-2 text-sm leading-relaxed text-white/75">Tell us what you’re looking to build. Our team can help you explore a suitable solution.</p>
        </div>
        <Link to="/contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#3545B2] transition-colors hover:bg-[#EEF0FF]">
          Join our community <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  </div>
);
