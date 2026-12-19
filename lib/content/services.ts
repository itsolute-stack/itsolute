import {
  Router,
  Laptop,
  AppWindow,
  Wrench,
  Wifi,
  Workflow,
  Headphones,
  Cctv,
  Fence,
  House,
  MapPin,
  RectangleHorizontal,
  type LucideIcon,
} from 'lucide-react'

export type Service = {
  slug: string
  title: string
  tagline: string
  description: string
  icon: LucideIcon
  features: string[]
  href: string
  featured?: boolean
  startingPrice?: string
}

/**
 * Order matters — this is the commercial priority order, surfaced in the
 * bento, navbar, footer, and sitemap priority. Hardware leads. AMC is last
 * because it's the relationship upsell, not the cold-visitor pitch.
 */
export const services: Service[] = [
  {
    slug: 'hardware',
    title: 'Computer Hardware',
    tagline: 'Laptops, desktops, and the gear that runs your business.',
    description:
      'New and refurbished laptops, desktops, and peripherals for home and business — plus servers and networking. Bulk pricing, GST invoicing, Kerala-wide delivery.',
    icon: Laptop,
    features: [
      'Business laptops (new + refurbished)',
      'Bulk supply for offices & schools',
      'Servers, NAS, peripherals',
      'GST invoicing & onsite setup',
    ],
    href: '/hardware',
    featured: true,
  },
  {
    slug: 'software',
    title: 'Software & Licensing',
    tagline: 'Microsoft 365, Google Workspace, Tally — set up properly.',
    description:
      'Licensing, migration, and configuration done properly — not just a key emailed to you.',
    icon: AppWindow,
    features: [
      'Microsoft 365 & Google Workspace',
      'Tally licensing & support',
      'Antivirus & endpoint protection',
    ],
    href: '/software',
  },
  {
    slug: 'laptop-care',
    title: 'Laptop Care & Repair',
    tagline: 'Screen, keyboard, battery, data recovery — fixed, not guessed.',
    description:
      'Genuine parts, no-obligation diagnosis, everything in writing. Most repairs ready in 24–72 hours. Walk in or drop off.',
    icon: Wrench,
    features: [
      'Screen, keyboard, battery repair',
      'SSD & RAM upgrades',
      'Data recovery & virus cleanup',
      'OS reinstall & migration',
    ],
    href: '/laptop-care',
  },
  {
    slug: 'networking',
    title: 'Networking & Office WiFi',
    tagline: "WiFi that works in every corner. Networks that don’t quietly fail.",
    description:
      'Office WiFi, structured LAN cabling, firewalls, point-to-point links, and network maintenance for businesses across Kerala.',
    icon: Wifi,
    features: [
      'Office WiFi with no dead zones',
      'Cat6 structured cabling',
      'Business routers and firewalls',
      'Point-to-point inter-branch links',
      'CCTV network integration',
      'Site survey before quoting',
    ],
    href: '/networking',
    startingPrice: '₹15,000',
  },  {
    slug: 'mesh-wifi',
    title: 'Mesh WiFi / Whole-Home WiFi',
    tagline: 'Strong WiFi on every floor of your home.',
    description:
      'Mesh WiFi supplied, placed and set up for Kerala homes \u2014 two- and three-storey houses, long single-floor homes, flats and villas \u2014 with your existing internet connection.',
    icon: Router,
    features: [
      'Mesh kits supplied and placed',
      'Set up with Jio, Kerala Vision, Asianet, BSNL or Airtel',
      'Multi-floor homes and villas',
      'Extender or mesh, whichever fixes it',
    ],
    href: '/mesh-wifi',
  },

  {
    slug: 'automation',
    title: 'Automation & Custom Tools',
    tagline: 'Stop doing IT work that software should do for you.',
    description:
      'WhatsApp flows, lead capture, dashboards, custom workflows. Built by a team that has been deploying these systems across Kerala for years.',
    icon: Workflow,
    features: [
      'WhatsApp & CRM flows',
      'Multi-branch dashboards',
      'API integrations',
    ],
    href: '/automation',
    featured: true,
  },
  {
    slug: 'amc',
    title: 'AMC Contracts',
    tagline: 'The IT team your business needs, without hiring one.',
    description:
      'Monthly retainers covering hardware, software, networks, backups. The natural next step after your first project with us.',
    icon: Headphones,
    features: [
      'Onsite + remote support',
      'Hardware & software covered',
      'Written SLA, no surprises',
      'Monthly health reports',
    ],
    href: '/amc',
  },
  {
    slug: 'cctv',
    title: 'CCTV & Surveillance',
    tagline: 'Business CCTV that actually records when you need the footage.',
    description:
      'IP and HD camera installation, recording, mobile viewing, and night vision — set up on an isolated network and backed by AMC. Free site survey.',
    icon: Cctv,
    features: [
      'IP & HD camera installation',
      'Mobile & remote viewing',
      'Night vision & recording',
      'CCTV AMC & maintenance',
    ],
    href: '/cctv',
  },
  {
    slug: 'entrance-automation',
    title: 'Entrance Automation',
    tagline: 'Automatic gates and boom barriers, installed and maintained.',
    description:
      'Automatic sliding/swing gate and boom barrier installation across Kerala — safety sensors, remote control access, and AMC. For homes, apartments, and commercial sites.',
    icon: Fence,
    features: [
      'Automatic gates (sliding & swing)',
      'Boom barriers (arm up to 5 m)',
      'Safety sensors & remote control',
      'Entrance automation AMC',
    ],
    href: '/entrance-automation',
  },
  {
    slug: 'shutter-automation',
    title: 'Rolling Shutter Automation',
    tagline: 'Windows, car porches, garages and balconies.',
    description:
      'Motorised rolling shutters for Kerala homes \u2014 windows, car porches, garages, balconies and sit-outs, closed on a remote. Shops and showrooms too.',
    icon: RectangleHorizontal,
    features: [
      'Window rolling shutters',
      'Car porch and garage shutters',
      'Balcony and sit-out shutters',
      'Motorising shutters you already have',
    ],
    href: '/shutter-automation',
  },
  {
    slug: 'karnataka',
    title: 'Bangalore & Karnataka',
    tagline: 'Gate automation from our Bengaluru office.',
    description:
      'Automatic gates, boom barriers, video door phones and smart locks across Bengaluru and Karnataka, run from the Bellandur office.',
    icon: MapPin,
    features: [
      'Automatic gates and boom barriers',
      'Bengaluru areas and Karnataka cities',
      'Karnataka pricing, incl. GST',
      'Site survey on request outside Bengaluru',
    ],
    href: '/karnataka',
  },
  {
    slug: 'home-automation',
    title: 'Home Automation',
    tagline: 'Gates, door phones, locks and curtains that work together.',
    description:
      'Automating the parts of a home you use every day \u2014 the gate, the door, and the curtains \u2014 across Kerala. Each piece works on its own, and they join up if you want them to.',
    icon: House,
    features: [
      'Motorised curtains & blinds',
      'Video door phones & smart locks',
      'App and voice control on selected models',
      'Home automation AMC',
    ],
    href: '/home-automation',
  },
]
