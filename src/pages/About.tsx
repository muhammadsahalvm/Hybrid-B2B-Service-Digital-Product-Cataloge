import React from 'react';
import { Target, Compass, ShieldCheck, Cpu, Users, Headset, ArrowRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { CTASection } from '../components/CTASection';
import { Button } from '../components/Button';
import { OUR_APPROACH_STEPS, VALUE_PROPOSITIONS } from '../data/company';

const VALUE_ICON_MAP = {
  ShieldCheck,
  Cpu,
  Users,
  Headset,
};

export const About: React.FC = () => {
  return (
    <div>
      {/* SECTION 1 – PAGE HERO */}
      <section className="relative bg-[#14171C] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/ind-commercial.jpg"
            alt="Modern commercial building infrastructure"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, rgba(11,31,58,0.93) 0%, rgba(11,31,58,0.82) 55%, rgba(11,31,58,0.55) 100%)',
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-2xl animate-fade-up">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="h-[2px] w-5 bg-[#F95715]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F95715]">
                About Us
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.15]">
              Building Better Connections Through Technology.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#C6D3E3] leading-relaxed">
              Dedicated to supplying dependable electronics and low-voltage systems for modern
              commercial, institutional, and industrial spaces.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2 – COMPANY OVERVIEW (Two-column layout) */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#E6ECF2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Company Overview"
                title="Focused on Electronics & Low-Voltage Excellence."
              />
              <div className="mt-6 rounded-lg overflow-hidden border border-[#E2E8F0] aspect-[4/3] bg-[#ECEEF0]">
                <img
                  src="/images/about-engineering.jpg"
                  alt="ELV distribution systems and technical planning"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 lg:pt-8 space-y-5 text-base text-[#181B20] leading-relaxed">
              <p>
                <strong className="text-[#14171C]">Nova Technologies and Trading</strong> operates
                as a specialized B2B supplier of electronics and Extra-Low Voltage (ELV) technology
                products. We bridge the gap between system specifications and dependable field
                hardware for contractors, integrators, and facility operators.
              </p>
              <p className="text-[#5F6672]">
                Modern buildings rely on an interconnected backbone of IP surveillance, access
                control, structured copper and fiber cabling, active networking, audio visual
                communication, and life-safety electronics. Selecting compatible, durable
                components across these disciplines is essential to project longevity.
              </p>
              <p className="text-[#5F6672]">
                Our approach emphasizes clarity, product quality, and responsive commercial
                coordination—helping project teams source the right hardware efficiently without
                unnecessary complexity.
              </p>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-[#ECEEF0] border border-[#E2E8F0]">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#F95715]">
                    Core Focus
                  </div>
                  <div className="mt-1 font-bold text-[#14171C]">
                    ELV &amp; Infrastructure Supply
                  </div>
                  <p className="mt-1 text-xs text-[#5F6672]">
                    Surveillance, Access, Cabling, Switching, AV, Intercom &amp; Safety.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-[#ECEEF0] border border-[#E2E8F0]">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#F95715]">
                    Business Model
                  </div>
                  <div className="mt-1 font-bold text-[#14171C]">
                    B2B Commercial Partner
                  </div>
                  <p className="mt-1 text-xs text-[#5F6672]">
                    Tailored quotations, project BOQ alignment, and technical support.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 – MISSION AND VISION */}
      <section className="py-16 lg:py-24 bg-[#ECEEF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Purpose & Direction"
            title="Our Mission & Vision"
            align="center"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Mission */}
            <div className="bg-white border border-[#E2E8F0] rounded-lg p-8 lg:p-10 flex flex-col justify-between shadow-2xs">
              <div>
                <div className="w-12 h-12 rounded-md bg-[#F95715]/10 text-[#F95715] flex items-center justify-center mb-6">
                  <Target className="w-6 h-6" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F95715]">
                  Our Mission
                </span>
                <h3 className="mt-2 text-2xl font-bold text-[#14171C] leading-snug">
                  “To provide dependable technology products and solutions that support modern
                  infrastructure and business needs.”
                </h3>
              </div>
              <div className="mt-8 pt-5 border-t border-[#F0F3F7] text-sm text-[#5F6672]">
                Grounded in practical engineering compatibility and consistent product availability.
              </div>
            </div>

            {/* Vision */}
            <div className="bg-[#14171C] text-white border border-[#14171C] rounded-lg p-8 lg:p-10 flex flex-col justify-between shadow-sm">
              <div>
                <div className="w-12 h-12 rounded-md bg-white/10 text-[#F95715] flex items-center justify-center mb-6">
                  <Compass className="w-6 h-6" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F95715]">
                  Our Vision
                </span>
                <h3 className="mt-2 text-2xl font-bold text-white leading-snug">
                  “To become a trusted technology partner through quality, reliability and
                  customer-focused service.”
                </h3>
              </div>
              <div className="mt-8 pt-5 border-t border-white/12 text-sm text-[#B8C6D8]">
                Built on transparent B2B relationships and long-term operational trust.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 – OUR APPROACH (Horizontal 4-Step Timeline) */}
      <section className="py-16 lg:py-24 bg-white border-y border-[#E6ECF2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How We Work"
            title="Our Approach"
            description="A structured four-step workflow designed to take projects smoothly from technical enquiry to delivery."
            className="mb-12"
          />

          <div className="relative">
            {/* Connecting horizontal line on desktop */}
            <div
              className="hidden lg:block absolute top-8 left-8 right-8 h-[2px] bg-[#E2E8F0]"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {OUR_APPROACH_STEPS.map((item) => (
                <div key={item.step} className="relative flex flex-col">
                  <div className="relative z-10 w-16 h-16 rounded-lg bg-[#14171C] text-white flex items-center justify-center font-bold text-lg tracking-wider shadow-xs border-4 border-white mb-5">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-[#14171C]">{item.title}</h3>
                  <p className="mt-2.5 text-sm text-[#5F6672] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 – WHY NOVA */}
      <section className="py-16 lg:py-24 bg-[#ECEEF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Value Propositions"
                title="Why Nova Technologies & Trading"
                description="We align technical product knowledge with dependable B2B service so your team can specify and procure with confidence."
              />
              <div className="mt-8">
                <Button to="/products" variant="primary" size="lg">
                  Explore Product Catalog
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {VALUE_PROPOSITIONS.map((item) => {
                const Icon = VALUE_ICON_MAP[item.icon];
                return (
                  <div
                    key={item.id}
                    className="bg-white p-6 rounded-lg border border-[#E2E8F0] shadow-2xs"
                  >
                    <div className="w-10 h-10 rounded-md bg-[#F95715]/10 text-[#F95715] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#14171C]">{item.title}</h3>
                    <p className="mt-2 text-sm text-[#5F6672] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 – CTA */}
      <CTASection
        eyebrow="Partner With Us"
        headline="Let's Build Something Connected."
        description="Speak with our team to discuss product availability, project specifications, or quotation requests."
        buttonLabel="Contact Our Team"
        buttonTo="/contact"
      />
    </div>
  );
};
