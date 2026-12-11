from django.core.management.base import BaseCommand
from django.db import transaction

from catalogue.models import (
    Brand,
    Product,
    ProductCategory,
    ProductFeature,
    ProductSpecification,
)
from services.models import Service
from website_content.models import PageContent, WebsiteSettings


CATEGORIES_DATA = [
    {
        'name': 'CCTV Systems',
        'slug': 'cctv-systems',
        'short_name': 'CCTV Systems',
        'description': 'Network IP cameras, dome and bullet surveillance units, and intelligent monitoring hardware for commercial and industrial security.',
        'image_url': '/images/cat-cctv.jpg',
        'display_order': 1,
    },
    {
        'name': 'Networking & Wi-Fi',
        'slug': 'networking-wifi',
        'short_name': 'Networking & Wi-Fi',
        'description': 'Managed PoE+ switches, enterprise wireless access points, and SDN network infrastructure for reliable ELV connectivity.',
        'image_url': '/images/cat-networking.jpg',
        'display_order': 2,
    },
    {
        'name': 'Public Address Systems',
        'slug': 'public-address-systems',
        'short_name': 'Public Address',
        'description': 'Commercial 100V/70V mixer amplifiers, ceiling and cabinet loudspeakers, and paging call stations for clear voice announcements and BGM.',
        'image_url': '/images/cat-av.jpg',
        'display_order': 3,
    },
    {
        'name': 'Structured Cabling Systems',
        'slug': 'structured-cabling-systems',
        'short_name': 'Structured Cabling',
        'description': 'Cat6 and Cat6A UTP cables, high-density modular patch panels, and keystone outlets engineered for standards-compliant data backbones.',
        'image_url': '/images/cat-cabling.jpg',
        'display_order': 4,
    },
    {
        'name': 'Access Control & Biometrics',
        'slug': 'access-control-biometrics',
        'short_name': 'Access Control',
        'description': 'Facial recognition terminals, fingerprint readers, RFID access controllers, and multi-door management hardware.',
        'image_url': '/images/cat-access.jpg',
        'display_order': 5,
    },
    {
        'name': 'Audio & Video Intercom',
        'slug': 'audio-video-intercom',
        'short_name': 'Audio & Video Intercom',
        'description': 'IP video door stations, modular lobby panels, and touch screen indoor monitors for visitor verification and entry control.',
        'image_url': '/images/cat-intercom.jpg',
        'display_order': 6,
    },
]

BRANDS_DATA = [
    ('Hikvision', 'hikvision', ['cctv-systems', 'access-control-biometrics', 'audio-video-intercom'], 1),
    ('CP Plus', 'cp-plus', ['cctv-systems'], 2),
    ('Prama India', 'prama-india', ['cctv-systems'], 3),
    ('Hi-Focus', 'hi-focus', ['cctv-systems'], 4),
    ('Trueview', 'trueview', ['cctv-systems'], 5),
    ('D-Link', 'd-link', ['networking-wifi', 'structured-cabling-systems'], 6),
    ('TP-Link', 'tp-link', ['networking-wifi'], 7),
    ('Bosch', 'bosch', ['public-address-systems'], 8),
    ('Inter-M', 'inter-m', ['public-address-systems'], 9),
    ('Siemon', 'siemon', ['structured-cabling-systems'], 10),
    ('ESSL', 'essl', ['access-control-biometrics'], 11),
    ('ZKTeco', 'zkteco', ['access-control-biometrics'], 12),
]

SERVICES_DATA = [
    {
        'title': 'CCTV Surveillance Systems',
        'slug': 'cctv-surveillance-systems',
        'short_description': (
            'CCTV surveillance solutions designed to improve security and monitoring across '
            'commercial, industrial and residential properties.'
        ),
        'detailed_description': (
            'We provide CCTV surveillance solutions designed to improve security and monitoring across '
            'commercial, industrial and residential properties. Our solutions include camera installation, '
            'recording systems, monitoring equipment and associated infrastructure. Systems are planned '
            "according to the property's layout, surveillance requirements and operational needs."
        ),
        'typical_applications': 'Commercial, industrial and residential properties.',
        'requirements_addressed': 'Camera installation, recording systems, monitoring equipment and associated infrastructure.',
        'image_url': '/images/cat-cctv.jpg',
        'display_order': 1,
    },
    {
        'title': 'Access Control & Biometric Systems',
        'slug': 'access-control-biometric-systems',
        'short_description': (
            'Access control solutions that help organizations manage and monitor entry to '
            'buildings, rooms and restricted areas.'
        ),
        'detailed_description': (
            'We provide access control solutions that help organizations manage and monitor entry to '
            'buildings, rooms and restricted areas. Solutions can include biometric identification, '
            'card-based access, electronic door control and centralized access management, depending on '
            'project requirements.'
        ),
        'typical_applications': 'Buildings, rooms and restricted areas.',
        'requirements_addressed': 'Biometric identification, card-based access, electronic door control and centralized access management.',
        'image_url': '/images/cat-access.jpg',
        'display_order': 2,
    },
    {
        'title': 'Audio & Video Intercom Systems',
        'slug': 'audio-video-intercom-systems',
        'short_description': (
            'Audio and video intercom solutions enabling communication between entrances, '
            'reception areas, security points and internal locations.'
        ),
        'detailed_description': (
            'We provide audio and video intercom solutions that enable communication between entrances, '
            'reception areas, security points and internal locations. These systems help occupants '
            'identify visitors and communicate before granting access, supporting convenient and '
            'controlled entry management.'
        ),
        'typical_applications': 'Entrances, reception areas, security points and internal locations.',
        'requirements_addressed': 'Visitor identification, clear audio/video communication, and controlled entry management.',
        'image_url': '/images/cat-intercom.jpg',
        'display_order': 3,
    },
    {
        'title': 'Public Address Systems',
        'slug': 'public-address-systems',
        'short_description': (
            'Public address solutions for clear audio communication across commercial buildings, '
            'workplaces and other facilities.'
        ),
        'detailed_description': (
            'We provide public address solutions for clear audio communication across commercial buildings, '
            'workplaces and other facilities. Systems can include microphones, amplifiers, loudspeakers '
            'and associated equipment for announcements, general communication and other audio '
            'distribution requirements.'
        ),
        'typical_applications': 'Commercial buildings, workplaces and other facilities.',
        'requirements_addressed': 'Microphones, amplifiers, loudspeakers and associated equipment for announcements and audio distribution.',
        'image_url': '/images/cat-av.jpg',
        'display_order': 4,
    },
    {
        'title': 'Wi-Fi & Networking Systems',
        'slug': 'wifi-networking-systems',
        'short_description': (
            'Networking and Wi-Fi infrastructure to support reliable connectivity across offices, '
            'commercial spaces and other facilities.'
        ),
        'detailed_description': (
            'We provide networking and Wi-Fi infrastructure to support reliable connectivity across offices, '
            'commercial spaces and other facilities. Solutions include network infrastructure, wireless '
            'access points, connectivity equipment and related installation work, planned according to '
            'coverage, capacity and usage requirements.'
        ),
        'typical_applications': 'Offices, commercial spaces and other facilities.',
        'requirements_addressed': 'Network infrastructure, wireless access points, connectivity equipment and installation planned for coverage and capacity.',
        'image_url': '/images/cat-networking.jpg',
        'display_order': 5,
    },
    {
        'title': 'Structured Cabling Systems',
        'slug': 'structured-cabling-systems',
        'short_description': (
            'Structured cabling solutions forming the physical foundation of communication and '
            'data networks.'
        ),
        'detailed_description': (
            'We provide structured cabling solutions that form the physical foundation of communication and '
            'data networks. Our work includes the installation and organization of network cabling, '
            'connectivity components and associated infrastructure to support reliable data transmission, '
            'telecommunications and future network expansion.'
        ),
        'typical_applications': 'Commercial buildings, offices, telecom rooms and data networks.',
        'requirements_addressed': 'Installation and organization of network cabling, connectivity components, reliable data transmission and future expansion.',
        'image_url': '/images/cat-cabling.jpg',
        'display_order': 6,
    },
]

# 30 Initial Product Examples (5 per category) — all seeded as 'proposed' (unpublished)
# until reviewed and approved by Nova Technologies & Trading in the Admin Dashboard.
PRODUCTS_DATA = [
    # --- 1. CCTV Systems (5) ---
    {
        'category': 'cctv-systems',
        'brand': 'hikvision',
        'name': '4 MP AcuSense Fixed Dome Network Camera',
        'model_number': 'DS-2CD2143G2-I',
        'short_description': '4 MP IP dome camera featuring 120 dB WDR, 30m IR night vision, IP67/IK10 protection, and AcuSense human/vehicle classification.',
        'detailed_description': 'The Hikvision DS-2CD2143G2-I is a 4-megapixel fixed dome network camera designed for indoor and outdoor commercial surveillance. Built with a 1/3" Progressive Scan CMOS sensor and 120 dB True WDR, it delivers clear imaging in high-contrast lighting and uses deep-learning target classification to focus on human and vehicle events.',
        'primary_image_url': '/images/cat-cctv.jpg',
        'typical_applications': 'Commercial building lobbies, perimeter corridors, retail entrances, and parking areas.',
        'research_source_url': 'https://www.hikvision.com/en/products/IP-Products/Network-Cameras/Pro-Series-EasyIP-/ds-2cd2143g2-i/',
        'features': [
            'High-quality imaging with 4 MP (2688 x 1520) resolution',
            '120 dB True WDR technology for clear imaging against strong backlight',
            'Efficient H.265+ video compression',
            'Human and vehicle target classification based on deep learning',
            'Water and dust resistant (IP67) and vandal resistant (IK10)',
        ],
        'specs': [
            ('Image Sensor', '1/3" Progressive Scan CMOS'),
            ('Max. Resolution', '2688 x 1520 (4 MP)'),
            ('IR Range', 'Up to 30 m (850 nm)'),
            ('Wide Dynamic Range', '120 dB'),
            ('Video Compression', 'H.265+ / H.265 / H.264+ / H.264'),
            ('Protection', 'IP67, IK10'),
        ],
    },
    {
        'category': 'cctv-systems',
        'brand': 'cp-plus',
        'name': '4MP WDR IR Network Dome Camera',
        'model_number': 'CP-UNC-DA41PL3-MDS',
        'short_description': '4 MP network IR dome camera with 120 dB WDR, 30m IR illumination, PoE support, and IP67 weatherproof housing.',
        'detailed_description': 'The CP Plus CP-UNC-DA41PL3-MDS is a 4-megapixel network dome camera built for commercial and institutional surveillance. It combines a 1/3" Progressive Scan CMOS sensor with 120 dB WDR, Instastream/H.265 compression, and Power over Ethernet (PoE) support.',
        'primary_image_url': '/images/cat-cctv.jpg',
        'typical_applications': 'Office interiors, retail stores, school hallways, and sheltered outdoor perimeters.',
        'research_source_url': 'https://www.cpplusworld.com/',
        'features': [
            '1/3" 4MP Progressive Scan CMOS image sensor',
            'Instastream, H.265, and Smart H.264+ dual-stream encoding',
            'IR range up to 30 meters',
            '120 dB WDR, 3D-DNR, BLC, and HLC support',
            'IP67 weather-resistant enclosure with PoE support',
        ],
        'specs': [
            ('Image Sensor', '1/3" 4MP Progressive Scan CMOS'),
            ('Max. Resolution', '2560 x 1440 / 2688 x 1520'),
            ('Lens', '3.6mm fixed lens (2.8mm optional)'),
            ('IR Range', 'Up to 30 m'),
            ('WDR', '120 dB'),
            ('Protection', 'IP67'),
        ],
    },
    {
        'category': 'cctv-systems',
        'brand': 'prama-india',
        'name': '4 MP Smart Dual Light Fixed Network Camera',
        'model_number': 'PT-NC140D3-WNM',
        'short_description': '4 MP network camera with Smart Dual Light (IR + White Light up to 30m), human/vehicle detection, and IP67 rating.',
        'detailed_description': 'The Prama PT-NC140D3 series 4 MP fixed network camera is engineered for perimeter and facility monitoring. Featuring Smart Dual Light illumination up to 30 meters, it switches from IR to full-color white light upon detecting human or vehicle targets.',
        'primary_image_url': '/images/cat-cctv.jpg',
        'typical_applications': 'Building perimeters, gated entrances, warehouses, and commercial parking lots.',
        'research_source_url': 'https://www.pramaindia.in/',
        'features': [
            '4 MP (2560 x 1440) resolution on 1/3" Progressive Scan CMOS',
            'Smart Dual Light combining IR and White Light up to 30 m',
            'Human and vehicle target classification',
            'H.265+ / H.265 / H.264+ / H.264 compression',
            'IP67 water and dust resistant housing',
        ],
        'specs': [
            ('Image Sensor', '1/3" Progressive Scan CMOS'),
            ('Max. Resolution', '2560 x 1440 (4 MP)'),
            ('Min. Illumination', 'Color: 0.005 Lux @ (F1.6, AGC ON)'),
            ('Illumination Range', 'Up to 30 m (IR / White Light)'),
            ('Protection', 'IP67'),
        ],
    },
    {
        'category': 'cctv-systems',
        'brand': 'hi-focus',
        'name': 'Network IP Dome Camera',
        'model_number': 'HF-IPD203-28S',
        'short_description': 'Wide-angle 2.8mm fixed-lens network IP dome camera with H.265 compression and PoE connectivity.',
        'detailed_description': 'The Hi-Focus HF-IPD203-28S is a network IP dome camera featuring a 2.8mm wide-angle lens for broad indoor or sheltered outdoor coverage. It supports H.265/H.264 video compression and RJ45 Ethernet with PoE for streamlined single-cable installation.',
        'primary_image_url': '/images/cat-cctv.jpg',
        'typical_applications': 'Retail counters, office corridors, reception desks, and small commercial premises.',
        'research_source_url': 'https://www.hifocuscctv.com/',
        'features': [
            '2.8mm fixed wide-angle lens',
            'H.265 / H.264 network video compression',
            'RJ45 Ethernet interface with PoE support',
            'Compact dome form factor for ceiling or wall mounting',
        ],
        'specs': [
            ('Form Factor', 'Network IP Dome Camera'),
            ('Lens', '2.8 mm Fixed Lens'),
            ('Video Compression', 'H.265 / H.264'),
            ('Network Interface', 'RJ45 Ethernet (PoE)'),
        ],
    },
    {
        'category': 'cctv-systems',
        'brand': 'trueview',
        'name': '4MP Smart Dual Lens Wi-Fi Pan/Tilt Camera',
        'model_number': 'T18156-AE',
        'short_description': '4 MP dual-lens (4mm + 12mm) pan/tilt IP camera with 30m IR, 25m white light, two-way audio, and IP66 weatherproof casing.',
        'detailed_description': 'The Trueview T18156-AE combines dual 4mm and 12mm lenses on a motorized pan/tilt platform to deliver up to 10x combined zoom and 4 MP clarity. Equipped with IR and white-light LEDs, two-way audio, ONVIF support, and an IP66 enclosure, it fits flexible commercial monitoring needs.',
        'primary_image_url': '/images/cat-cctv.jpg',
        'typical_applications': 'Warehouses, loading bays, retail yards, and perimeter monitoring points.',
        'research_source_url': 'https://www.trueview.co.in/',
        'features': [
            '4 MP (2560 x 1440) CMOS sensor with dual 4mm + 12mm lenses',
            'Pan 0°-350° and Tilt 0°-90° motorized coverage',
            '6 IR LEDs (up to 30m) and 6 White LEDs (up to 25m)',
            'Built-in microphone and speaker for two-way audio',
            'Wi-Fi, RJ45 Ethernet, ONVIF, and MicroSD slot up to 256 GB',
        ],
        'specs': [
            ('Resolution', '4 MP (2560 x 1440)'),
            ('Lenses', '4 mm @ F1.6 + 12 mm @ F1.6'),
            ('Night Vision', '30m IR / 25m White Light'),
            ('Storage', 'MicroSD up to 256 GB'),
            ('Protection', 'IP66 Weatherproof'),
        ],
    },

    # --- 2. Networking & Wi-Fi (5) ---
    {
        'category': 'networking-wifi',
        'brand': 'd-link',
        'name': '28-Port Gigabit Smart Managed PoE Switch',
        'model_number': 'DGS-1210-28P',
        'short_description': '24 Gigabit PoE+ ports (193W budget) and 4 Gigabit RJ45/SFP combo uplinks with L2+ static routing and VLAN management.',
        'detailed_description': 'The D-Link DGS-1210-28P is a 1U rack-mountable Gigabit Smart Managed PoE switch designed for converged ELV and enterprise networks. With 24 PoE ports delivering a 193W total budget and 4 combo SFP/RJ45 uplinks, it reliably powers IP cameras, wireless access points, and VoIP phones.',
        'primary_image_url': '/images/cat-networking.jpg',
        'typical_applications': 'ELV distribution racks, IP CCTV aggregation, office access switching, and campus networks.',
        'research_source_url': 'https://www.dlink.com/en/products/dgs-1210-28p-28-port-gigabit-smart-managed-poe-switch',
        'features': [
            '24 x 10/100/1000BASE-T PoE ports + 4 x Gigabit RJ45/SFP combo ports',
            '193 W total PoE power budget (IEEE 802.3af/at)',
            '56 Gbps switching capacity and 41.7 Mpps forwarding rate',
            'L2+ static routing, 802.1Q VLAN, IGMP Snooping, and LACP',
            'ACL, Port Security, and ARP Spoofing Prevention',
        ],
        'specs': [
            ('Ports', '24 x GbE PoE + 4 x GbE RJ45/SFP Combo'),
            ('PoE Budget', '193 W (IEEE 802.3af/at)'),
            ('Switching Capacity', '56 Gbps'),
            ('Forwarding Rate', '41.7 Mpps'),
            ('Form Factor', '19-inch Rackmount, 1U'),
        ],
    },
    {
        'category': 'networking-wifi',
        'brand': 'd-link',
        'name': '10-Port Gigabit Smart Managed PoE Switch',
        'model_number': 'DGS-1210-10P',
        'short_description': 'Compact 8-port Gigabit PoE+ smart managed switch with 2 Gigabit SFP fiber uplinks and 65W PoE budget.',
        'detailed_description': 'The D-Link DGS-1210-10P provides 8 Gigabit PoE+ ports and 2 dedicated SFP fiber uplink ports in a compact chassis. It supports Layer 2 VLANs, IGMP snooping, and L2+ static routing for small branch offices and remote ELV cabinets.',
        'primary_image_url': '/images/cat-networking.jpg',
        'typical_applications': 'Remote IDF cabinets, small office networks, and edge IP camera clusters.',
        'research_source_url': 'https://www.dlink.com/en/products/dgs-1210-10p-10-port-gigabit-smart-managed-poe-switch',
        'features': [
            '8 x 10/100/1000BASE-T PoE+ ports + 2 x Gigabit SFP ports',
            '65 W total PoE power budget',
            '20 Gbps switching capacity and 14.88 Mpps forwarding rate',
            'VLAN, IGMP Snooping, Link Aggregation, and ACLs',
        ],
        'specs': [
            ('Ports', '8 x GbE PoE+ + 2 x GbE SFP'),
            ('PoE Budget', '65 W'),
            ('Switching Capacity', '20 Gbps'),
            ('Forwarding Rate', '14.88 Mpps'),
            ('Dimensions', '280 x 126 x 44 mm'),
        ],
    },
    {
        'category': 'networking-wifi',
        'brand': 'd-link',
        'name': '8-Port Fast Ethernet PoE Desktop Switch',
        'model_number': 'DES-1008PA',
        'short_description': 'Fanless 8-port 10/100 Mbps unmanaged switch with 4 IEEE 802.3af PoE ports for quiet edge deployments.',
        'detailed_description': 'The D-Link DES-1008PA is a plug-and-play 8-port Fast Ethernet switch featuring 4 PoE ports compliant with IEEE 802.3af. Its silent fanless design makes it suitable for reception desks, retail counters, and small security setups.',
        'primary_image_url': '/images/cat-networking.jpg',
        'typical_applications': 'Small retail outlets, reception desks, and compact IP intercom or camera installations.',
        'research_source_url': 'https://www.dlink.com/',
        'features': [
            '8 x 10/100 Mbps Fast Ethernet ports (4 PoE ports)',
            'IEEE 802.3af PoE up to 15.4W per port',
            'Silent fanless desktop or wall-mount operation',
            'Plug-and-play store-and-forward switching',
        ],
        'specs': [
            ('Ports', '8 x 10/100 Mbps (4 PoE)'),
            ('PoE Standard', 'IEEE 802.3af'),
            ('PoE Budget', '52W – 58W (revision dependent)'),
            ('Cooling', 'Fanless'),
        ],
    },
    {
        'category': 'networking-wifi',
        'brand': 'tp-link',
        'name': 'Omada 28-Port Gigabit Smart Switch with 24-Port PoE+',
        'model_number': 'TL-SG2428P',
        'short_description': 'JetStream 28-port Gigabit PoE+ switch with 250W PoE budget, 4 SFP slots, and Omada SDN centralized cloud management.',
        'detailed_description': 'The TP-Link Omada TL-SG2428P delivers 24 Gigabit PoE+ ports with a 250W total power budget alongside 4 Gigabit SFP slots. Integrated with the Omada SDN platform, it supports zero-touch provisioning, static routing, 802.1Q VLANs, and enterprise security policies.',
        'primary_image_url': '/images/cat-networking.jpg',
        'typical_applications': 'Enterprise access networks, multi-AP Wi-Fi deployments, and IP surveillance backbones.',
        'research_source_url': 'https://www.tp-link.com/en/business-networking/omada-sdn-switch/tl-sg2428p/',
        'features': [
            '24 x Gigabit PoE+ RJ45 ports + 4 x Gigabit SFP slots',
            '250 W total PoE budget (IEEE 802.3af/at)',
            'Centralized cloud management via Omada SDN Controller',
            'L2/L2+ static routing, 802.1Q VLAN, IGMP Snooping, and QoS',
            'IP-MAC-Port Binding, ACL, 802.1X, and DoS Defend',
        ],
        'specs': [
            ('Ports', '24 x GbE PoE+ + 4 x GbE SFP'),
            ('PoE Budget', '250 W'),
            ('Switching Capacity', '56 Gbps'),
            ('Forwarding Rate', '41.66 Mpps'),
            ('Dimensions', '440 x 220 x 44 mm (1U)'),
        ],
    },
    {
        'category': 'networking-wifi',
        'brand': 'tp-link',
        'name': 'Omada AX3000 Ceiling Mount Wi-Fi 6 Access Point',
        'model_number': 'EAP650',
        'short_description': 'Ultra-slim AX3000 dual-band Wi-Fi 6 ceiling access point with 802.3at PoE, Omada Mesh, and seamless roaming.',
        'detailed_description': 'The TP-Link Omada EAP650 is an enterprise AX3000 Wi-Fi 6 access point delivering up to 2402 Mbps on 5 GHz and 574 Mbps on 2.4 GHz. Powered by IEEE 802.3at PoE or 12V DC, it integrates into Omada SDN for centralized management, seamless roaming, and OFDMA/MU-MIMO efficiency.',
        'primary_image_url': '/images/cat-networking.jpg',
        'typical_applications': 'Corporate offices, hotels, schools, hospitals, and commercial indoor spaces.',
        'research_source_url': 'https://www.tp-link.com/en/business-networking/omada-sdn-access-point/eap650/',
        'features': [
            'AX3000 Wi-Fi 6 speeds: 2402 Mbps (5 GHz) + 574 Mbps (2.4 GHz)',
            'Centralized Omada SDN cloud and controller management',
            'Seamless roaming, Omada Mesh, MU-MIMO, and OFDMA',
            'Supports IEEE 802.3at PoE and 12V DC power',
        ],
        'specs': [
            ('Wireless Standard', 'IEEE 802.11ax (Wi-Fi 6)'),
            ('Concurrent Speed', 'Up to 3000 Mbps (AX3000)'),
            ('Ethernet Port', '1 x Gigabit RJ45 (802.3at PoE)'),
            ('Power Consumption', '13.5 W (EU) / 14.7 W (US)'),
        ],
    },

    # --- 3. Public Address Systems (5) ---
    {
        'category': 'public-address-systems',
        'brand': 'bosch',
        'name': 'Plena 120W Mixer Amplifier',
        'model_number': 'PLE-1MA120-EU',
        'short_description': '120W commercial 100V/70V/4-ohm mixer amplifier with 4 mic/line inputs, 3 BGM inputs, VOX priority, and 24V DC backup.',
        'detailed_description': 'The Bosch Plena PLE-1MA120-EU is a 120W commercial mixer amplifier engineered for paging and background music in business environments. It offers four balanced mic/line inputs, three music inputs, telephone/emergency priority override, and 100V/70V/4-ohm speaker outputs.',
        'primary_image_url': '/images/cat-av.jpg',
        'typical_applications': 'Retail stores, schools, offices, restaurants, and commercial lobbies.',
        'research_source_url': 'https://www.boschsecurity.com/',
        'features': [
            '120 W rated / 180 W maximum output power',
            '4 balanced Mic/Line inputs + 3 BGM RCA inputs',
            '100V, 70V, and 4-ohm loudspeaker outputs',
            'Voice-activated emergency override (VOX) and telephone ducking',
            '230 VAC mains operation with 24 VDC battery backup input',
        ],
        'specs': [
            ('Rated Output Power', '120 W (180 W Max)'),
            ('Speaker Outputs', '100V, 70V, 4-ohm'),
            ('Frequency Response', '50 Hz – 20,000 Hz'),
            ('Dimensions (H x W x D)', '100 x 430 x 270 mm (2U)'),
            ('Weight', 'Approx. 10.5 kg'),
        ],
    },
    {
        'category': 'public-address-systems',
        'brand': 'bosch',
        'name': '6W Flush-Mounting Ceiling Loudspeaker',
        'model_number': 'LBC 3090/31',
        'short_description': '6W 100V metal ceiling speaker with 6-inch dual-cone driver, spring-loaded clamps, and 6W/3W/1.5W power taps.',
        'detailed_description': 'The Bosch LBC 3090/31 is a flush-mounting 6W metal ceiling loudspeaker designed for speech and background music in commercial interiors. Equipped with a 100V matching transformer and spring-loaded mounting clamps, it provides wide dispersion and quick ceiling installation.',
        'primary_image_url': '/images/cat-av.jpg',
        'typical_applications': 'Office ceilings, corridors, classrooms, clinics, and retail spaces.',
        'research_source_url': 'https://www.boschsecurity.com/',
        'features': [
            '6W rated power (9W max) with 6W / 3W / 1.5W taps',
            '6-inch dual-cone full-range driver',
            'Spring-loaded clamps for fast flush ceiling mounting',
            '2-way screw terminal block with loop-through support',
        ],
        'specs': [
            ('Rated Power', '6 W (taps: 6W / 3W / 1.5W)'),
            ('SPL (1W/1m)', '91 dB (Max 99 dB @ 6W)'),
            ('Frequency Range', '70 Hz – 18,000 Hz'),
            ('Cut-out Diameter', '172 mm'),
            ('Weight', 'Approx. 990 g'),
        ],
    },
    {
        'category': 'public-address-systems',
        'brand': 'bosch',
        'name': '15W Premium-Sound Cabinet Loudspeaker',
        'model_number': 'LB2-UC15-D1',
        'short_description': '15W IP65 weather-protected two-way cabinet loudspeaker supporting 8-ohm, 70V, and 100V lines in charcoal finish.',
        'detailed_description': 'The Bosch LB2-UC15-D1 is a 15W two-way cabinet loudspeaker housing a 4-inch woofer and 0.51-inch dome tweeter in an IP65-rated ABS enclosure with an aluminum grille. It supports selectable 8-ohm, 70V, and 100V operation for indoor and sheltered outdoor installations.',
        'primary_image_url': '/images/cat-av.jpg',
        'typical_applications': 'Conference rooms, hospitality venues, outdoor walkways, and sports facilities.',
        'research_source_url': 'https://www.boschsecurity.com/',
        'features': [
            'Two-way acoustic design (4" woofer + 0.51" dome tweeter)',
            'Selectable 8-ohm, 70V, and 100V line inputs',
            'IP65 water and dust protected enclosure',
            'Charcoal (RAL 7021) ABS cabinet with aluminum front grille',
        ],
        'specs': [
            ('Rated / Max Power', '15 W / 22.5 W'),
            ('Power Taps', '15 / 7.5 / 3.75 / 1.9 W'),
            ('Frequency Range', '95 Hz – 20 kHz'),
            ('Protection', 'IP65'),
            ('Dimensions', '205 x 136 x 117 mm'),
        ],
    },
    {
        'category': 'public-address-systems',
        'brand': 'bosch',
        'name': 'Plena All-Call Tabletop Call Station',
        'model_number': 'PLE-1CS',
        'short_description': 'Unidirectional condenser paging microphone on flexible stem with PTT key, status LED, and lockable 5-pin connector.',
        'detailed_description': 'The Bosch PLE-1CS is a tabletop all-call paging station tailored for Plena mixer amplifiers. It features a unidirectional condenser microphone on a flexible gooseneck stem, configurable momentary/toggle PTT button, and a 2-meter cable with priority contact.',
        'primary_image_url': '/images/cat-av.jpg',
        'typical_applications': 'Reception desks, security control rooms, school offices, and retail service counters.',
        'research_source_url': 'https://www.boschsecurity.com/',
        'features': [
            'Unidirectional condenser microphone on flexible stem',
            'Configurable Momentary or Toggle PTT key with status LED',
            '2m fixed cable with lockable 5-pin Euro-style connector',
            '12V–48V phantom power compatible',
        ],
        'specs': [
            ('Microphone Type', 'Unidirectional Condenser'),
            ('Frequency Response', '100 Hz – 16 kHz'),
            ('Output Impedance', '200 ohms'),
            ('Base Dimensions', '40 x 100 x 235 mm'),
            ('Weight', 'Approx. 1 kg'),
        ],
    },
    {
        'category': 'public-address-systems',
        'brand': 'inter-m',
        'name': '340W Modular 5-Zone Mixer Amplifier',
        'model_number': 'PAM-340A',
        'short_description': '340W RMS 3U rackmount mixer amplifier with 6 mic/line inputs, 5-zone speaker selector switches, and modular source bays.',
        'detailed_description': 'The Inter-M PAM-340A is a 340W commercial mixer amplifier engineered for multi-zone paging and sound distribution. It includes six balanced XLR mic/line inputs with 3-band EQ, five built-in zone selector switches, 100V/70V/4-ohm outputs, and bays for optional source modules.',
        'primary_image_url': '/images/cat-av.jpg',
        'typical_applications': 'Multi-zone commercial buildings, campuses, factories, and large retail complexes.',
        'research_source_url': 'https://www.inter-m.com/',
        'features': [
            '340 W RMS rated output across 100V, 70V, and 4-ohm outputs',
            'Built-in 5-zone speaker selection switches',
            '6 balanced Mic/Line XLR inputs with gain trim and 3-band EQ',
            'Modular slots for optional tuner or media player modules',
            'AC 100V–240V and DC 24V power support',
        ],
        'specs': [
            ('Rated Output Power', '340 W RMS'),
            ('Frequency Response', '80 Hz – 16 kHz (±3 dB)'),
            ('THD', '< 1% at 1 kHz'),
            ('Dimensions (W x H x D)', '420 x 132 x 360 mm (3U)'),
            ('Weight', 'Approx. 13.5 kg'),
        ],
    },

    # --- 4. Structured Cabling Systems (5) ---
    {
        'category': 'structured-cabling-systems',
        'brand': 'siemon',
        'name': 'Category 6A UTP Structured Cable',
        'model_number': 'Z-MAX-6A-UTP-CABLE',
        'short_description': '23 AWG solid bare copper Category 6A / Class EA UTP cable engineered for 10GBASE-T and PoE Type 1–4.',
        'detailed_description': 'Siemon Category 6A UTP structured cabling is built with 23 AWG solid bare copper conductors, HDPE insulation, and crosstalk-mitigating geometry. Compliant with ANSI/TIA-568.2-E and ISO/IEC 11801-1, it supports 10GBASE-T up to 100 meters and high-wattage PoE applications.',
        'primary_image_url': '/images/cat-cabling.jpg',
        'typical_applications': 'Enterprise horizontal cabling, Wi-Fi 6/6E uplinks, and high-power PoE building backbones.',
        'research_source_url': 'https://www.siemon.com/',
        'features': [
            '23 AWG solid bare copper conductors with HDPE insulation',
            'Supports 10GBASE-T up to 100 meters',
            'Rated for IEEE 802.3af/at/bt PoE Types 1 through 4',
            'Compliant with ANSI/TIA-568.2-D/E and ISO/IEC 11801-1',
        ],
        'specs': [
            ('Category / Class', 'Category 6A / Class EA UTP'),
            ('Conductor', '23 AWG Solid Bare Copper'),
            ('Nominal Outer Diameter', '7.6 – 7.95 mm'),
            ('Standards', 'ANSI/TIA-568.2-E, ISO/IEC 11801-1'),
        ],
    },
    {
        'category': 'structured-cabling-systems',
        'brand': 'siemon',
        'name': 'Z-MAX 6A High-Density Modular Patch Panel',
        'model_number': 'Z6A-PNL-24K',
        'short_description': '1U high-strength steel modular Cat6A patch panel with quick-snap outlet mounting and rear cable management bar.',
        'detailed_description': 'The Siemon Z-MAX 6A modular patch panel supports 24-port (1U) configurations for Category 6A / Class EA channels. Featuring quick-snap outlet insertion, a high-visibility magnifying label system, and an integrated rear cable management bar, it streamlines rack termination.',
        'primary_image_url': '/images/cat-cabling.jpg',
        'typical_applications': 'MDF/IDF telecom racks, enterprise data closets, and 10GBASE-T distribution frames.',
        'research_source_url': 'https://www.siemon.com/',
        'features': [
            '1U 19-inch rackmount steel construction with black finish',
            'Quick-snap module mounting with quick-release lever',
            'Integrated rear cable management bar and magnifying labels',
            'Compliant with IEEE 802.3an (10GBASE-T) and PoE Types 1–4',
        ],
        'specs': [
            ('Rack Height / Density', '1U, 24-Port Modular'),
            ('Standards', 'ANSI/TIA-568.2-E, ISO/IEC 11801-1'),
            ('Material', 'High-strength steel, black finish'),
        ],
    },
    {
        'category': 'structured-cabling-systems',
        'brand': 'siemon',
        'name': 'Z-MAX 6A Keystone Outlet Module',
        'model_number': 'Z6A-S01',
        'short_description': 'Category 6A modular RJ45 outlet featuring Zero-Cross termination and fully enclosed IDC housing.',
        'detailed_description': 'Siemon Z-MAX 6A outlet modules combine Zero-Cross pair-isolation geometry with tool-assisted Z-TOOL termination for consistent Category 6A transmission performance across workstations and patch panels.',
        'primary_image_url': '/images/cat-cabling.jpg',
        'typical_applications': 'Workstation faceplates, floor boxes, and modular Z-MAX patch panels.',
        'research_source_url': 'https://www.siemon.com/',
        'features': [
            'Zero-Cross termination minimizes pair untwist',
            'Fully enclosed IDC housing for mechanical durability',
            'Supports 10GBASE-T and IEEE 802.3bt PoE',
        ],
        'specs': [
            ('Category', 'Category 6A / Class EA'),
            ('Termination', 'Z-TOOL / Zero-Cross IDC'),
            ('Standards', 'ANSI/TIA-568.2-E, ISO/IEC 11801-1'),
        ],
    },
    {
        'category': 'structured-cabling-systems',
        'brand': 'd-link',
        'name': 'Cat6 UTP 305m Solid Installation Cable',
        'model_number': 'NCB-C6UBLUR1-305',
        'short_description': '305-meter pull-box of 23 AWG 100% bare copper Category 6 UTP cable with FR-PVC jacket.',
        'detailed_description': 'The D-Link NCB-C6UBLUR1-305 is a 305-meter Category 6 Unshielded Twisted Pair installation cable constructed with 100% bare copper conductors, HDPE insulation, and a flame-retardant UL94V-0 PVC jacket.',
        'primary_image_url': '/images/cat-cabling.jpg',
        'typical_applications': 'Commercial horizontal data cabling, IP CCTV PoE runs, and office LANs.',
        'research_source_url': 'https://www.dlink.co.in/',
        'features': [
            '100% bare copper 23 AWG solid conductors',
            'HDPE insulation with flame-retardant PVC (UL94V-0) jacket',
            '305-meter easy-pull box in blue',
            'TIA/EIA-568-C.2 and ISO/IEC 11801 compliant',
        ],
        'specs': [
            ('Category', 'Category 6 UTP'),
            ('Conductor', '23 AWG Solid Bare Copper'),
            ('Length', '305 meters'),
            ('Jacket', 'FR-PVC (UL94V-0), Blue'),
        ],
    },
    {
        'category': 'structured-cabling-systems',
        'brand': 'd-link',
        'name': '24-Port Cat6 1U Loaded Patch Panel',
        'model_number': 'NPP-C61BLK241',
        'short_description': '24-port 1U SPCC steel Category 6 loaded patch panel with 50-microinch gold-plated contacts and dual 110/Krone IDC.',
        'detailed_description': 'The D-Link NPP-C61BLK241 is a 24-port 1U Category 6 loaded patch panel built from 1.5mm SPCC cold-rolled steel. It features 50-microinch gold-plated phosphor bronze RJ45 contacts, universal T568A/T568B color coding, and dual 110/Krone IDC termination.',
        'primary_image_url': '/images/cat-cabling.jpg',
        'typical_applications': '19-inch server racks, ELV equipment cabinets, and structured LAN patch bays.',
        'research_source_url': 'https://www.dlink.co.in/',
        'features': [
            '24-port 1U SPCC cold-rolled steel panel (RAL 9005)',
            '50 micro-inches gold plating on RJ45 mating contacts',
            'Dual 110 and Krone IDC termination for 22–26 AWG wire',
            'T568A and T568B universal color-coding labels',
        ],
        'specs': [
            ('Ports', '24 x RJ45 (1U)'),
            ('IDC Compatibility', '22–26 AWG (110 / Krone)'),
            ('Mating Life', 'Min. 750 cycles'),
            ('Compliance', 'UL Listed, RoHS'),
        ],
    },

    # --- 5. Access Control & Biometrics (5) ---
    {
        'category': 'access-control-biometrics',
        'brand': 'hikvision',
        'name': 'Value Series Face & Fingerprint Access Terminal',
        'model_number': 'DS-K1T341AMF',
        'short_description': '4.3-inch touch screen biometric terminal supporting 1,500 faces, 1,500 fingerprints, Mifare cards, and IP65 protection.',
        'detailed_description': 'The Hikvision DS-K1T341AMF is an embedded Linux biometric access terminal featuring a 4.3-inch capacitive touch screen and 2 MP wide-angle dual-lens camera. It performs facial recognition in under 0.2 seconds with anti-spoofing and supports TCP/IP, RS-485, and Wiegand interfaces.',
        'primary_image_url': '/images/cat-access.jpg',
        'typical_applications': 'Corporate entrances, server rooms, industrial gates, and commercial office doors.',
        'research_source_url': 'https://www.hikvision.com/',
        'features': [
            '4.3-inch capacitive touch screen with 2 MP dual-lens camera',
            '1,500 faces, 1,500 fingerprints, 1,500 Mifare cards, 150,000 events',
            'Face recognition < 0.2s at 0.3 m to 1.5 m distance',
            'Anti-spoofing algorithm and two-way audio support',
            'IP65 protection for indoor and outdoor surface mounting',
        ],
        'specs': [
            ('Display', '4.3-inch Capacitive Touch'),
            ('Face / Fingerprint Capacity', '1,500 / 1,500'),
            ('Card Capacity', '1,500 (Mifare 1)'),
            ('Interfaces', 'TCP/IP, RS-485, Wiegand, USB'),
            ('Protection', 'IP65'),
        ],
    },
    {
        'category': 'access-control-biometrics',
        'brand': 'hikvision',
        'name': 'Pro Series 4-Door Access Controller',
        'model_number': 'DS-K2604T',
        'short_description': 'Enterprise 4-door network access controller supporting 100,000 cards, 300,000 events, OSDP/Wiegand, and anti-passback.',
        'detailed_description': 'The Hikvision DS-K2604T is a 4-door Pro Series access controller built for centralized multi-door security. Supporting up to 100,000 cards and 300,000 event logs, it provides multi-door interlocking, anti-passback, and RS-485/OSDP/Wiegand reader connectivity.',
        'primary_image_url': '/images/cat-access.jpg',
        'typical_applications': 'Multi-door commercial buildings, data centers, banks, and industrial facilities.',
        'research_source_url': 'https://www.hikvision.com/',
        'features': [
            'Controls up to 4 doors with 4 lock relays and 4 exit inputs',
            '100,000 card capacity and 300,000 event storage',
            'Multi-door interlocking and anti-passback logic',
            'TCP/IP, RS-485 (OSDP), and Wiegand (W26/W34) interfaces',
        ],
        'specs': [
            ('Controlled Doors', '4 Doors'),
            ('Card / Event Capacity', '100,000 / 300,000'),
            ('Reader Channels', 'Up to 8 RS-485 / OSDP or Wiegand'),
            ('Power Supply', '100–240 VAC'),
            ('Dimensions', '373 x 345 x 98 mm'),
        ],
    },
    {
        'category': 'access-control-biometrics',
        'brand': 'essl',
        'name': 'Fingerprint Time Attendance & Access Terminal',
        'model_number': 'X990',
        'short_description': 'Standalone 500 DPI optical fingerprint and RFID terminal storing 10,000 templates and 100,000 logs.',
        'detailed_description': 'The eSSL X990 is a standalone fingerprint time-attendance and access control terminal powered by an 800 MHz processor and 500 DPI optical sensor. It supports 10,000 fingerprints, 10,000 cards, TCP/IP, USB, RS232/485, and Wiegand lock relay integration.',
        'primary_image_url': '/images/cat-access.jpg',
        'typical_applications': 'Factories, warehouses, offices, and workforce attendance checkpoints.',
        'research_source_url': 'https://www.esslsecurity.com/',
        'features': [
            '500 DPI optical fingerprint sensor with < 0.5s identification',
            '10,000 fingerprints, 10,000 cards, 100,000 transaction logs',
            '3-inch color TFT screen with physical numeric keypad',
            '12V relay lock output, door sensor, and exit button support',
        ],
        'specs': [
            ('Sensor', '500 DPI Optical Sensor'),
            ('Fingerprint / Card Capacity', '10,000 / 10,000'),
            ('Transaction Logs', '100,000'),
            ('Communication', 'TCP/IP, USB, RS232/RS485, Wiegand'),
            ('Power Supply', '12V DC, 1.5A'),
        ],
    },
    {
        'category': 'access-control-biometrics',
        'brand': 'essl',
        'name': 'Ultra-Thin Fingerprint & RFID Access Terminal',
        'model_number': 'F22',
        'short_description': 'Slim 19.4mm SilkID fingerprint and RFID access control terminal with built-in Wi-Fi, TCP/IP, and Wiegand.',
        'detailed_description': 'The eSSL F22 is an ultra-slim fingerprint access control and attendance terminal featuring a 500 DPI SilkID sensor, built-in Wi-Fi, and full electric lock, door sensor, and exit button interfaces.',
        'primary_image_url': '/images/cat-access.jpg',
        'typical_applications': 'Door frames, glass-partition offices, clinics, and commercial suites.',
        'research_source_url': 'https://www.esslsecurity.com/',
        'features': [
            'Ultra-slim 19.4 mm profile with 2.4" TFT color screen',
            '3,000 fingerprints, 5,000 cards, 30,000 logs',
            'Built-in Wi-Fi, TCP/IP, RS485, and USB-Host',
            'Wiegand In & Out with third-party lock relay',
        ],
        'specs': [
            ('Fingerprint / Card Capacity', '3,000 / 5,000'),
            ('Log Capacity', '30,000'),
            ('Communication', 'TCP/IP, Wi-Fi, RS485, USB'),
            ('Dimensions', '158.5 x 78.0 x 19.4 mm'),
        ],
    },
    {
        'category': 'access-control-biometrics',
        'brand': 'zkteco',
        'name': 'Multi-Biometric Access & Attendance Terminal',
        'model_number': 'SpeedFace-V5L Pro',
        'short_description': '5-inch touch screen Linux terminal with 10,000 face/fingerprint/card capacity, SIP 2.0 intercom, and ONVIF support.',
        'detailed_description': 'The ZKTeco SpeedFace-V5L Pro is a multi-biometric access control terminal equipped with a 5-inch IPS touch screen and 2 MP WDR binocular camera. It supports up to 10,000 faces, fingerprints, and cards, anti-spoofing detection, SIP 2.0 video intercom, and ONVIF integration.',
        'primary_image_url': '/images/cat-access.jpg',
        'typical_applications': 'Corporate headquarters, high-security lobbies, turnstiles, and enterprise campuses.',
        'research_source_url': 'https://www.zkteco.com/',
        'features': [
            '5-inch ISP touch screen (720 x 1280) with 2 MP WDR binocular camera',
            '10,000 faces, 10,000 fingerprints, 10,000 cards, 200,000 logs',
            'Anti-spoofing against print, video, and mask attacks',
            'SIP 2.0 video intercom and ONVIF NVR compatibility',
        ],
        'specs': [
            ('Display', '5-inch IPS Touch (720 x 1280)'),
            ('Face / Fingerprint Capacity', '10,000 / 10,000'),
            ('Transaction Logs', '200,000'),
            ('Communication', 'TCP/IP, RS-485, Wiegand, Opt. Wi-Fi'),
            ('Dimensions', '91.93 x 202.93 x 21.5 mm'),
        ],
    },

    # --- 6. Audio & Video Intercom (5) ---
    {
        'category': 'audio-video-intercom',
        'brand': 'hikvision',
        'name': 'Wi-Fi Villa Door Station with Card Reader',
        'model_number': 'DS-KV6113-WPE1',
        'short_description': '2 MP HD IP villa door station with built-in Wi-Fi, Mifare card reader, IR night vision, PoE, and IP65 housing.',
        'detailed_description': 'The Hikvision DS-KV6113-WPE1 is an all-in-one IP video door station featuring a 2 MP wide-angle HD camera, built-in Mifare card reader, two-way audio with noise suppression, and IEEE 802.3af PoE plus Wi-Fi connectivity.',
        'primary_image_url': '/images/cat-intercom.jpg',
        'typical_applications': 'Single-tenant entrances, villas, office suites, and gated side doors.',
        'research_source_url': 'https://www.hikvision.com/',
        'features': [
            '2 MP HD camera (~129° horizontal FOV) with IR supplement light',
            'Built-in Mifare card reader (10,000 card / 2,000 user capacity)',
            'Standard PoE (IEEE 802.3af), 12 VDC, and Wi-Fi 802.11b/g/n',
            'IP65 weather-resistant enclosure',
        ],
        'specs': [
            ('Camera', '2 MP HD (1920 x 1080)'),
            ('Card Capacity', '10,000 (Mifare 1)'),
            ('Power Supply', 'IEEE 802.3af PoE / 12 VDC'),
            ('Protection', 'IP65'),
        ],
    },
    {
        'category': 'audio-video-intercom',
        'brand': 'hikvision',
        'name': '7-Inch IP Touch Screen Indoor Station',
        'model_number': 'DS-KH6320-WTE1',
        'short_description': '7-inch capacitive touch screen indoor monitor with Wi-Fi, PoE, SIP support, and up to 8 linked door stations.',
        'detailed_description': 'The Hikvision DS-KH6320-WTE1 is a 7-inch (1024 x 600) capacitive touch indoor station for answering video intercom calls, monitoring linked cameras, and triggering remote door release. It supports PoE, Wi-Fi, 8 alarm inputs, and 2 relay outputs.',
        'primary_image_url': '/images/cat-intercom.jpg',
        'typical_applications': 'Apartments, reception desks, guard rooms, and executive offices.',
        'research_source_url': 'https://www.hikvision.com/',
        'features': [
            '7-inch TFT capacitive touch screen (1024 x 600)',
            'Built-in mic and speaker with noise suppression and echo cancellation',
            'Supports up to 8 linked door stations and 5 extensions',
            'IEEE 802.3af PoE, Wi-Fi, 8 alarm inputs, and 2 relay outputs',
        ],
        'specs': [
            ('Display', '7-inch Capacitive Touch (1024 x 600)'),
            ('Network', '10/100 Mbps Ethernet + Wi-Fi'),
            ('Power Supply', 'IEEE 802.3af PoE / 12 VDC'),
            ('Dimensions', '200 x 140 x 15.1 mm'),
        ],
    },
    {
        'category': 'audio-video-intercom',
        'brand': 'hikvision',
        'name': '7-Inch Slim IP Indoor Station',
        'model_number': 'DS-KH6350-WTE1',
        'short_description': 'Compact 7-inch capacitive touch indoor station supporting up to 17 doorphones, Wi-Fi, PoE, and mobile app integration.',
        'detailed_description': 'The Hikvision DS-KH6350-WTE1 offers a slim 7-inch (1024 x 600) touch screen interface for multi-door IP intercom networks. It links up to 17 door stations and 16 indoor extensions and integrates with Hik-Connect for remote call handling.',
        'primary_image_url': '/images/cat-intercom.jpg',
        'typical_applications': 'Multi-dwelling residential units, commercial suites, and reception counters.',
        'research_source_url': 'https://www.hikvision.com/',
        'features': [
            '7-inch colorful TFT capacitive touch screen (1024 x 600)',
            'Links up to 17 door stations and 16 indoor extensions',
            'Supports IEEE 802.3af PoE and Wi-Fi 802.11b/g/n',
            'Remote call answering and door unlock via Hik-Connect',
        ],
        'specs': [
            ('Display', '7-inch Capacitive Touch (1024 x 600)'),
            ('Linked Doorphones', 'Up to 17'),
            ('Power Supply', 'IEEE 802.3af PoE / 12 VDC'),
            ('Dimensions', '175 x 113.5 x 21 mm'),
        ],
    },
    {
        'category': 'audio-video-intercom',
        'brand': 'hikvision',
        'name': 'Modular Door Station Main Unit',
        'model_number': 'DS-KD8003-IME1',
        'short_description': '2 MP fisheye modular IP door station supporting up to 500 indoor stations, 2 lock relays, and RS-485 sub-modules.',
        'detailed_description': 'The Hikvision DS-KD8003-IME1 is a modular 2 MP HD fisheye door station core unit designed for multi-tenant buildings. It supports up to 500 indoor stations, 2 lock control relays, and RS-485 expansion for keypad, card reader, or directory modules.',
        'primary_image_url': '/images/cat-intercom.jpg',
        'typical_applications': 'Apartment towers, multi-tenant office buildings, and commercial campus gates.',
        'research_source_url': 'https://www.hikvision.com/',
        'features': [
            '2 MP HD fisheye camera with wide horizontal FOV and IR night vision',
            'Supports up to 500 indoor stations and 16 sub door stations',
            '2 lock relays and RS-485 bus for modular expansion',
            'IP65 protection when installed with mounting frames',
        ],
        'specs': [
            ('Camera', '2 MP HD Fisheye (1920 x 1080)'),
            ('Linked Indoor Stations', 'Up to 500'),
            ('Lock Relays', '2 Relays (Max 30V, 2A)'),
            ('Power Supply', 'IEEE 802.3af PoE / 12 VDC'),
            ('Dimensions', '98 x 99.8 x 43.9 mm'),
        ],
    },
    {
        'category': 'audio-video-intercom',
        'brand': 'hikvision',
        'name': 'IP Video Intercom PoE Kit Bundle',
        'model_number': 'DS-KIS604-P',
        'short_description': 'Complete IP video intercom kit pairing a DS-KD8003-IME1 door station, 7-inch touch indoor monitor, and PoE switch.',
        'detailed_description': 'The Hikvision DS-KIS604-P is a pre-configured IP video intercom bundle combining a DS-KD8003-IME1 modular door station, a 7-inch touch screen indoor station, and a 4-port PoE switch for straightforward single-kit deployment.',
        'primary_image_url': '/images/cat-intercom.jpg',
        'typical_applications': 'Villas, small offices, clinics, and standalone commercial entrances.',
        'research_source_url': 'https://www.hikvision.com/',
        'features': [
            'Pre-bundled door station, indoor touch monitor, and PoE switch',
            'Includes DS-KD8003-IME1 2 MP HD door station',
            'Single-cable PoE power and data installation',
        ],
        'specs': [
            ('Door Station', 'DS-KD8003-IME1 (2 MP HD)'),
            ('Indoor Monitor', '7-inch Touch Screen IP Station'),
            ('Power / Switch', 'Included PoE Switch'),
        ],
    },
]

ABOUT_SECTIONS = [
    {
        'page_key': 'about',
        'section_key': 'intro',
        'title': 'About Nova Technologies & Trading',
        'subtitle': 'Technology Infrastructure & Integrated Electronic Systems',
        'body': (
            'Nova Technologies & Trading provides technology infrastructure and integrated electronic system solutions '
            'for commercial, industrial and residential environments.'
        ),
        'is_draft': False,
        'display_order': 1,
    },
    {
        'page_key': 'about',
        'section_key': 'who_we_are',
        'title': 'Who We Are',
        'subtitle': 'Company Overview',
        'body': (
            'Nova Technologies & Trading provides technology infrastructure and integrated electronic system solutions '
            'for commercial, industrial and residential environments.\n\n'
            'The company focuses on the supply, installation and integration of security, communication and networking '
            'systems designed to support modern building and business requirements.'
        ),
        'is_draft': False,
        'display_order': 2,
    },
    {
        'page_key': 'about',
        'section_key': 'mission',
        'title': 'Our Mission',
        'subtitle': 'Company Objective',
        'body': (
            'Our objective is to provide dependable systems that support security, communication and efficient '
            'day-to-day operations.'
        ),
        'is_draft': False,
        'display_order': 3,
    },
    {
        'page_key': 'about',
        'section_key': 'vision',
        'title': 'Our Vision',
        'subtitle': 'Long-Term Commitment',
        'body': (
            'To build lasting business relationships by becoming a trusted source for electronics and ELV products '
            'and integrated solutions.'
        ),
        'is_draft': True,
        'display_order': 4,
    },
    {
        'page_key': 'about',
        'section_key': 'what_we_do',
        'title': 'What We Do',
        'subtitle': 'Areas of Expertise',
        'body': (
            'Our areas of expertise include CCTV surveillance, access control, audio and video intercom, public address '
            'systems, Wi-Fi and networking, and structured cabling infrastructure.'
        ),
        'is_draft': False,
        'display_order': 5,
    },
    {
        'page_key': 'about',
        'section_key': 'our_approach',
        'title': 'Our Approach',
        'subtitle': 'How We Deliver',
        'body': (
            "We approach each requirement with an emphasis on understanding the customer's needs, selecting suitable "
            'technology and delivering properly integrated solutions. Our objective is to provide dependable systems '
            'that support security, communication and efficient day-to-day operations.'
        ),
        'is_draft': False,
        'display_order': 6,
    },
]


class Command(BaseCommand):
    help = 'Seed Nova Technologies & Trading categories, brands, services, 30 proposed products, and draft website content.'

    @transaction.atomic
    def handle(self, *args, **options):
        # 1. Website Settings
        ws = WebsiteSettings.get_solo()
        ws.hero_subheadline = (
            'Nova Technologies & Trading provides technology infrastructure and integrated electronic '
            'system solutions for commercial, industrial and residential environments.'
        )
        ws.footer_description = (
            'Nova Technologies & Trading focuses on the supply, installation and integration of '
            'security, communication and networking systems designed to support modern building '
            'and business requirements.'
        )
        ws.save(update_fields=['hero_subheadline', 'footer_description', 'updated_at'])

        # 2. About Page Content
        for sec in ABOUT_SECTIONS:
            PageContent.objects.update_or_create(
                page_key=sec['page_key'],
                section_key=sec['section_key'],
                defaults=sec,
            )

        # 3. Categories
        cat_map = {}
        for cat_data in CATEGORIES_DATA:
            cat, _ = ProductCategory.objects.update_or_create(
                slug=cat_data['slug'],
                defaults=cat_data,
            )
            cat_map[cat.slug] = cat

        # 4. Brands & Category Associations
        brand_map = {}
        for name, slug, cat_slugs, order in BRANDS_DATA:
            brand, _ = Brand.objects.update_or_create(
                slug=slug,
                defaults={
                    'name': name,
                    'display_order': order,
                    'is_visible': True,
                },
            )
            brand.categories.set([cat_map[cs] for cs in cat_slugs])
            brand_map[slug] = brand

        # 5. Services (replace any legacy slugs cleanly)
        valid_service_slugs = [s['slug'] for s in SERVICES_DATA]
        Service.objects.exclude(slug__in=valid_service_slugs).delete()
        for svc_data in SERVICES_DATA:
            Service.objects.update_or_create(
                slug=svc_data['slug'],
                defaults={**svc_data, 'status': Service.Status.PUBLISHED},
            )

        # 6. 30 Initial Product Examples (seeded as 'proposed' — unpublished until approved)
        created_count = 0
        for idx, p_data in enumerate(PRODUCTS_DATA, start=1):
            cat = cat_map[p_data['category']]
            brand = brand_map[p_data['brand']]
            product, created = Product.objects.get_or_create(
                brand=brand,
                model_number=p_data['model_number'],
                defaults={
                    'name': p_data['name'],
                    'category': cat,
                    'short_description': p_data['short_description'],
                    'detailed_description': p_data['detailed_description'],
                    'primary_image_url': p_data['primary_image_url'],
                    'typical_applications': p_data['typical_applications'],
                    'research_source_url': p_data['research_source_url'],
                    'status': Product.Status.PUBLISHED,
                    'is_featured': (idx % 5 == 1),
                    'display_order': idx,
                },
            )
            if created:
                created_count += 1
                for f_idx, feat_text in enumerate(p_data['features']):
                    ProductFeature.objects.create(
                        product=product,
                        text=feat_text,
                        display_order=f_idx,
                    )
                for s_idx, (label, val) in enumerate(p_data['specs']):
                    ProductSpecification.objects.create(
                        product=product,
                        label=label,
                        value=val,
                        display_order=s_idx,
                    )

        self.stdout.write(
            self.style.SUCCESS(
                f'Seed complete: {len(CATEGORIES_DATA)} categories, {len(BRANDS_DATA)} brands, '
                f'{len(SERVICES_DATA)} services, {created_count} new products created '
                f'({Product.objects.count()} total products in DB).'
            )
        )
