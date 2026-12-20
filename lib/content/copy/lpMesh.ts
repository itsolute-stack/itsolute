import {
  MESH_FLAGS,
  MESH_INSTALL_FROM,
  getMeshPackage,
  inr,
  packagePriceLine,
  type PickerFloors,
  type PickerSize,
  type PickerWeakArea,
} from '@/lib/content/meshPricing'
import { MESH_CTA_NOTE } from '@/lib/content/copy/meshWifi'

/**
 * Google Ads landing page — mesh WiFi. /lp/mesh-wifi
 *
 * Paid traffic only: noindex, not in the sitemap, no site navigation. The
 * SEO pages for this service are under /mesh-wifi.
 *
 * Every price comes from lib/content/meshPricing.ts. Nothing here promises a
 * survey visit: the quote comes from photos or a floor plan on WhatsApp, and
 * a home visit, if one is needed, is arranged before installation.
 */

/* ------------------------------ Districts ------------------------------ */

/** The mesh LP runs in four Kerala districts. Anything else reads "Kerala". */
export const LP_MESH_DISTRICTS = {
  kottayam: 'Kottayam',
  ernakulam: 'Ernakulam',
  alappuzha: 'Alappuzha',
  pathanamthitta: 'Pathanamthitta',
} as const

export type LpMeshDistrictSlug = keyof typeof LP_MESH_DISTRICTS

/** Whitelist only — the raw ?d= value is never rendered. */
export function resolveMeshDistrict(raw?: string | string[]): {
  slug: LpMeshDistrictSlug | null
  name: string
} {
  const key = (Array.isArray(raw) ? raw[0] : raw)?.toLowerCase().trim()
  if (key && key in LP_MESH_DISTRICTS) {
    const slug = key as LpMeshDistrictSlug
    return { slug, name: LP_MESH_DISTRICTS[slug] }
  }
  return { slug: null, name: 'Kerala' }
}

/* ------------------------------- Intents ------------------------------- */

export const LP_MESH_INTENTS = ['mesh', 'deco', 'extender', 'jio', 'villa'] as const
export type LpMeshIntent = (typeof LP_MESH_INTENTS)[number]

/** Whitelist only; anything else is the default, mesh. */
export function resolveMeshIntent(raw?: string | string[]): LpMeshIntent {
  const key = (Array.isArray(raw) ? raw[0] : raw)?.toLowerCase().trim()
  return (LP_MESH_INTENTS as readonly string[]).includes(key ?? '') ? (key as LpMeshIntent) : 'mesh'
}

const DEFAULT_SUB =
  'We supply the mesh kit, place each unit where your walls and floors need it, and set it up with your existing internet connection.'

/** ?intent= swaps only these two lines. `{district}` is filled server-side. */
export const LP_MESH_HERO: Record<LpMeshIntent, { h1: string; sub: string }> = {
  mesh: {
    h1: 'Strong WiFi on every floor of your {district} home',
    sub: DEFAULT_SUB,
  },
  extender: {
    h1: 'Extender or mesh? Get the right WiFi fix installed in {district}',
    sub: 'One weak room in a small single-floor home can take an extender. Anything more needs mesh. We tell you which, supply it and set it up with your existing internet connection.',
  },
  deco: {
    h1: 'TP-Link Deco mesh, supplied and installed in {district}',
    sub: 'The Deco M4 as standard, with WiFi 6 and WiFi 7 Deco models on request. Each unit placed where your walls and floors need it, and set up with your existing internet connection.',
  },
  jio: {
    h1: 'Mesh WiFi that works with your Jio Fiber router',
    sub: 'Keep your Jio router. The mesh is set up behind it in Access Point mode, so you get one network across the house and no double NAT.',
  },
  villa: {
    h1: 'Whole-villa WiFi, including upstairs and the sit-out',
    sub: 'Mesh units placed floor by floor, with wired backhaul on selected models where a cable can run, set up with your existing internet connection.',
  },
}

/* ------------------------------ Shared copy ---------------------------- */

const M3 = getMeshPackage('mesh_3')

export const LP_MESH = {
  title: 'Mesh WiFi Installed at Home – {district} | ITSolute',
  description:
    'Mesh WiFi supplied, placed and set up with your existing connection. Deco M4 3-unit kit ₹12,000 incl. GST + installation from ₹1,000.',
  eyebrow: 'MESH WIFI · {DISTRICT}',
  priceChip: packagePriceLine(M3),
  priceChipNote: `Extenders for one room from ${inr(getMeshPackage('extender_single_band').kitRange![0])} incl. GST. Other packages are quoted from your photos.`,
  ctaNote: MESH_CTA_NOTE,
  whatsappMessage:
    'Hi ITSolute, I would like mesh WiFi for my home in {district}. I can send photos of the router and the weak rooms.',
  source: 'lp-mesh',
  formName: 'lp_mesh_quote',
  leadService: 'mesh-wifi',
  subjectPrefix: 'Mesh WiFi lead',
  heroImage: {
    desktop: '/images/lp/lp-mesh-hero.jpg',
    mobile: '/images/lp/lp-mesh-hero-mobile.jpg',
    alt: 'Family using a tablet, laptop and TV in a Kerala living room, with a mesh WiFi unit on the shelf',
  },
}

/** Trust strip. Flag-gated items appear only once the owner confirms them. */
export const LP_MESH_TRUST: string[] = [
  'Written quote before anything is ordered',
  'Works with your existing internet',
  'Manufacturer warranty on every unit',
  'Local Kottayam workshop',
  ...(MESH_FLAGS.PAY_AFTER_INSTALL ? ['Pay after installation'] : []),
]

export const LP_MESH_STEPS = [
  {
    title: 'Send photos or a floor plan',
    body: 'On WhatsApp or the form below: the router, the stairs and the rooms where the WiFi is weak.',
  },
  {
    title: 'Get a written quote',
    body: 'We recommend the package and send a written quote. A home visit, if needed, is arranged before installation.',
  },
  {
    title: 'Installed and set up',
    body: `Each unit placed for your walls and floors, set up with your existing connection under one network name, and the app handed over on selected models.${
      MESH_FLAGS.SPEED_CHECK_EVERY_ROOM ? ' We check the speed in every room before we leave.' : ''
    }`,
  },
]

export const LP_MESH_PACKAGES_NOTE = `Mesh installation & configuration from ${inr(MESH_INSTALL_FROM)} incl. GST. Extra units, cable runs for wired backhaul and outdoor units are priced once we know the house. WiFi 6 and WiFi 7, guest networks, parental controls and app remote management are on selected models.`

/* ------------------------------ Picker + form -------------------------- */

export const FLOOR_OPTIONS: { value: PickerFloors; label: string }[] = [
  { value: '1', label: '1 floor' },
  { value: '2', label: '2 floors' },
  { value: '3+', label: '3 or more' },
]

export const SIZE_OPTIONS: { value: PickerSize; label: string }[] = [
  { value: 'upto1500', label: 'Up to 1,500 sq ft' },
  { value: '1500to3000', label: '1,500–3,000 sq ft' },
  { value: 'over3000', label: 'Over 3,000 sq ft' },
]

export const WEAK_AREA_OPTIONS: { value: PickerWeakArea; label: string }[] = [
  { value: 'one_room', label: 'One room' },
  { value: 'upstairs', label: 'Upstairs' },
  { value: 'several_rooms', label: 'Several rooms' },
  { value: 'outside', label: 'Outside / sit-out' },
]

export const ISP_OPTIONS = ['Jio', 'Kerala Vision', 'Asianet', 'BSNL', 'Airtel', 'Other'] as const

export const FORM_DISTRICT_OPTIONS = [...Object.values(LP_MESH_DISTRICTS), 'Other'] as const

/* ---------------------------------- FAQ -------------------------------- */

export const LP_MESH_FAQS = [
  {
    q: 'How much does mesh WiFi cost?',
    a: `The Deco M4 3-unit kit is ₹12,000 including GST, and installation and configuration start from ${inr(MESH_INSTALL_FROM)}. Other packages, extra units and cable runs are priced once we know the floors and walls, and you get a written quote before anything is ordered.`,
  },
  {
    q: 'Do you need to visit before you can quote?',
    a: 'Usually not. Photos of the router, the stairs and the weak rooms, or a rough floor plan, sent on WhatsApp are normally enough to recommend a package. If something needs a look in person, a home visit is arranged before installation.',
  },
  {
    q: 'Do I have to change my internet provider or router?',
    a: 'No. The mesh is set up with the connection you already have, whether that is Jio, Kerala Vision, Asianet, BSNL or Airtel. In most homes it runs in Access Point mode behind the ISP router, which avoids double NAT.',
  },
  {
    q: 'Would an extender be enough?',
    a: 'Only for one weak room in a small single-floor home. An extender repeats the router’s signal, and a single-radio one can roughly halve usable bandwidth. With a second floor, several weak rooms or a bigger house, mesh is the fix.',
  },
  {
    q: 'How many units will my home need?',
    a: 'Usually at least one per floor, and more where the house is long or the slab is thick. It depends on where the connection comes in, where the stairs are and what the walls are made of, which is why it is decided from your photos rather than from the floor area.',
  },
  {
    q: 'Will it work in a concrete house?',
    a: 'Yes, that is what it is for. Reinforced concrete weakens WiFi strongly, more so at 5 GHz, so units are placed to work around the slabs and walls. Where a cable can run between floors, wired backhaul on selected models makes it more consistent.',
  },
  {
    q: 'Is the Deco M4 WiFi 6?',
    a: 'No, the Deco M4 is WiFi 5 (AC1200), and for most homes on everyday broadband plans it is the sensible standard. WiFi 6 and WiFi 7 models are available on selected models, quoted on request.',
  },
  {
    q: 'What warranty do the units have?',
    a: 'Mesh units carry the manufacturer’s warranty. The period depends on the brand and the model, and we tell you what applies before you order.',
  },
]
