export const COMPANY_INFO = {
  name: 'Nova Technologies and Trading',
  shortName: 'NOVA',
  subtitle: 'TECHNOLOGIES & TRADING',
  tagline: 'Powering Connections. Securing Possibilities.',
  description:
    'Nova Technologies and Trading is a B2B electronics and low-voltage (ELV) technology supplier delivering dependable infrastructure, security, and connectivity systems for modern commercial and institutional environments.',
  demoNotice:
    'Demonstration Website: All company contact details, product specifications, and enquiry submissions on this site are fictional demo data for presentation purposes.',
  contact: {
    email: 'enquiries@novatech-demo.example',
    phone: '+971 4 555 0148 (Demo)',
    whatsapp: '+971 50 555 0148',
    whatsappUrl: 'https://wa.me/971505550148',
    address: 'Demo Business Park, Building 4, Suite 210, Tech District (Fictional Demo Address)',
    hours: 'Monday – Friday: 8:30 AM – 6:00 PM | Saturday: 9:00 AM – 2:00 PM',
  },
};

export const VALUE_PROPOSITIONS = [
  {
    id: 'quality',
    title: 'Quality-Focused Products',
    description:
      'Carefully sourced electronics and low-voltage hardware engineered for continuous operation in demanding commercial environments.',
    icon: 'ShieldCheck',
  },
  {
    id: 'technical',
    title: 'Reliable Technical Solutions',
    description:
      'Interoperable systems spanning surveillance, access control, networking, and structured cabling designed to work seamlessly together.',
    icon: 'Cpu',
  },
  {
    id: 'customer',
    title: 'Customer-Centric Approach',
    description:
      'Consultative product selection tailored to project specifications, site constraints, and long-term operational requirements.',
    icon: 'Users',
  },
  {
    id: 'support',
    title: 'Responsive Business Support',
    description:
      'Dedicated commercial coordination, timely quotation turnaround, and structured documentation support from specification to supply.',
    icon: 'Headset',
  },
] as const;

export const OUR_APPROACH_STEPS = [
  {
    step: '01',
    title: 'Understand Requirements',
    description:
      'We review project blueprints, site conditions, compliance expectations, and operational goals before recommending any hardware.',
  },
  {
    step: '02',
    title: 'Identify Suitable Products',
    description:
      'Our specialists match your bill of quantities with dependable, compatible ELV and networking components across our catalog.',
  },
  {
    step: '03',
    title: 'Deliver the Right Solution',
    description:
      'Coordinated procurement and structured supply schedules ensure equipment arrives ready for smooth on-site deployment.',
  },
  {
    step: '04',
    title: 'Provide Responsive Support',
    description:
      'Ongoing technical guidance, datasheet access, and post-supply assistance keep your systems performing reliably.',
  },
] as const;

export const TARGET_INDUSTRIES = [
  {
    id: 'commercial',
    name: 'Commercial Buildings',
    description: 'Integrated IP surveillance, access control, and backbone networking for corporate towers and offices.',
    image: '/images/ind-commercial.jpg',
  },
  {
    id: 'residential',
    name: 'Residential Developments',
    description: 'IP video intercoms, perimeter security, and fiber-to-the-unit cabling for modern multi-dwelling properties.',
    image: '/images/cat-intercom.jpg',
  },
  {
    id: 'hospitality',
    name: 'Hospitality',
    description: 'Guest-ready Wi-Fi distribution, smart door access, and high-clarity audio visual installations.',
    image: '/images/cat-av.jpg',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    description: 'Dependable life-safety, nurse-call-ready communications, and secure restricted-area access control.',
    image: '/images/hero-infrastructure.jpg',
  },
  {
    id: 'education',
    name: 'Education',
    description: 'Campus-wide structured cabling, classroom AV systems, and centralized security monitoring.',
    image: '/images/cat-networking.jpg',
  },
  {
    id: 'industrial',
    name: 'Industrial Facilities',
    description: 'Ruggedized perimeter surveillance, industrial DIN-rail power electronics, and high-uptime switching.',
    image: '/images/hero-infrastructure.jpg',
  },
  {
    id: 'retail',
    name: 'Retail',
    description: 'High-definition store surveillance, PoS network connectivity, and commercial background audio systems.',
    image: '/images/cat-cctv.jpg',
  },
] as const;
