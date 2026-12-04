export interface Category {
  id: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  featuredSize?: 'large' | 'standard';
}

export const CATEGORIES: Category[] = [
  {
    id: 'cctv-surveillance',
    name: 'CCTV & Surveillance Systems',
    shortName: 'CCTV & Surveillance',
    description:
      'High-resolution IP cameras, network video recorders, and intelligent perimeter monitoring hardware for 24/7 facility visibility.',
    image: '/images/cat-cctv.jpg',
    featuredSize: 'large',
  },
  {
    id: 'access-control',
    name: 'Access Control Systems',
    shortName: 'Access Control',
    description:
      'RFID card readers, biometric terminals, magnetic locks, and multi-door controllers engineered for secure entry management.',
    image: '/images/cat-access.jpg',
    featuredSize: 'standard',
  },
  {
    id: 'structured-cabling',
    name: 'Structured Cabling',
    shortName: 'Structured Cabling',
    description:
      'Cat6A copper cabling, single-mode and multi-mode fiber optics, patch panels, and rack enclosures for resilient infrastructure.',
    image: '/images/cat-cabling.jpg',
    featuredSize: 'standard',
  },
  {
    id: 'networking-equipment',
    name: 'Networking Equipment',
    shortName: 'Networking Equipment',
    description:
      'Managed PoE+ switches, fiber aggregation cores, and enterprise wireless access points built for high-availability ELV networks.',
    image: '/images/cat-networking.jpg',
    featuredSize: 'large',
  },
  {
    id: 'audio-visual',
    name: 'Audio Visual Systems',
    shortName: 'Audio Visual',
    description:
      'Commercial conferencing displays, matrix switchers, ceiling speaker arrays, and public address amplifiers for modern spaces.',
    image: '/images/cat-av.jpg',
    featuredSize: 'standard',
  },
  {
    id: 'intercom-systems',
    name: 'Intercom & Communication Systems',
    shortName: 'Intercom Systems',
    description:
      'IP video door stations, indoor touch monitors, and SIP-compatible lobby communication terminals for seamless visitor management.',
    image: '/images/cat-intercom.jpg',
    featuredSize: 'standard',
  },
  {
    id: 'fire-alarm-safety',
    name: 'Fire Alarm & Safety Systems',
    shortName: 'Fire Alarm Systems',
    description:
      'Addressable fire alarm control panels, optical smoke detectors, manual call points, and notification sounders.',
    image: '/images/about-engineering.jpg',
    featuredSize: 'standard',
  },
  {
    id: 'electronics-accessories',
    name: 'Electronics & Accessories',
    shortName: 'Electronics & Accessories',
    description:
      'Industrial DIN-rail DC power supplies, rackmount PDUs, surge protection modules, and essential ELV installation hardware.',
    image: '/images/cat-electronics.jpg',
    featuredSize: 'standard',
  },
];
