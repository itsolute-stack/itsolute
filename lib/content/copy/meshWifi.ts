import {
  Wifi,
  Router,
  Layers,
  Cable,
  Smartphone,
  Home,
  Gauge,
  Signal,
  Trees,
  Network,
} from 'lucide-react'
import type { FAQ } from '@/lib/content/faqs'
import type { EntranceProduct, EntrancePriceRow } from '@/lib/content/copy/entranceAutomation'
import {
  MESH_FLAGS,
  MESH_PRICES_INCLUDE_GST,
  getMeshPackage,
  inr,
  packagePriceLine,
  formatInstallOnly,
  EXTENDER_KEYS,
  GST_SUFFIX,
  kitPriceBounds,
} from '@/lib/content/meshPricing'

/**
 * Mesh WiFi / whole-home WiFi — every word on the /mesh-wifi pages.
 *
 * RULES (read before editing)
 *   - Prices come from lib/content/meshPricing.ts. Never type a figure here.
 *   - Brand names (TP-Link, Deco, Netgear) appear only as
 *     products we supply and install. Every page that names one renders
 *     BRAND_DISCLAIMER.
 *   - Model-dependent features — WiFi 6/7, guest network, parental controls,
 *     Ethernet backhaul ports, app remote management, coverage — always say
 *     "on selected models".
 *   - The Deco M4 is WiFi 5. Never describe the 3-unit package as WiFi 6.
 *   - No coverage figures. Sized by floors and walls at the visit.
 *   - The survey fee is unconfirmed, so nothing here says "free survey" or
 *     "free quote". Copy behind an OWNER_CONFIRM flag renders only when the
 *     flag is on — see the ternaries below.
 *   - Offices and shops belong on /networking. These pages are homes.
 */

export const MESH_BASE = '/mesh-wifi'
export const MESH_CONTACT = '/contact?service=mesh-wifi'

/** Every mesh CTA says this — no survey visit is promised. */
export const MESH_CTA_LABEL = 'Get a written quote'
/** Shown under the CTAs on every mesh page. */
export const MESH_CTA_NOTE =
  'Send photos or a rough floor plan on WhatsApp \u2014 we\u2019ll recommend the right package. A home visit, if needed, is arranged before installation.'

export const BRAND_DISCLAIMER =
  'ITSolute is an independent IT company. Brand names belong to their owners; we are not affiliated with or endorsed by them.'

/** Service schema areaServed: the four districts, as districts. */
export const MESH_AREA_SERVED = ['Kottayam', 'Ernakulam', 'Alappuzha', 'Pathanamthitta'].map(
  (name) => ({ '@type': 'AdministrativeArea', name }),
)

const P3 = getMeshPackage('mesh_3')

/** The highlighted package's price line, e.g. "Deco M4 3-unit kit ₹12,000 incl. GST + installation from ₹1,000". */
export const MESH_HEADLINE_PRICE = packagePriceLine(P3)

/** "a dual-band extender is ₹2,000–₹2,900 incl. GST + installation ₹1,000, or single-band …" */
export const EXTENDER_LINE = (() => {
  const [dual, single] = EXTENDER_KEYS.map(getMeshPackage)
  return `a dual-band extender is ${packagePriceLine(dual)}, or a single-band one ${packagePriceLine(single)}`
})()

/** Short price phrase for meta descriptions: "Deco M4 3-unit kit from ₹12,000 incl. GST". */
const META_PRICE =
  P3.kitFrom === null
    ? 'Quoted from your photos'
    : `Deco M4 3-unit kit from ${inr(P3.kitFrom)} incl. GST`

export const MESH_CHILD_LINKS = [
  {
    slug: 'tp-link-deco',
    label: 'TP-Link Deco mesh',
    blurb: 'The Deco M4 as standard, with WiFi 6 and WiFi 7 models on request.',
  },
  {
    slug: 'wifi-extender',
    label: 'Extender or mesh?',
    blurb: 'When one extender is enough, and when it makes things worse.',
  },
  {
    slug: 'jio-fiber-mesh',
    label: 'Mesh with your ISP router',
    blurb: 'Jio, Kerala Vision, Asianet, BSNL and Airtel, without double NAT.',
  },
  {
    slug: 'multi-floor-home',
    label: 'Multi-floor homes & villas',
    blurb: 'Two and three storeys, the terrace and the sit-out.',
  },
  {
    slug: 'dead-zone-fix',
    label: 'Fix slow WiFi & dead zones',
    blurb: 'Find out whether it is the plan or the WiFi before spending anything.',
  },
] as const

export const MESH_DISTRICT_LINKS = [
  { slug: 'kottayam', label: 'Kottayam' },
  { slug: 'ernakulam', label: 'Kochi' },
  { slug: 'alappuzha', label: 'Alappuzha' },
  { slug: 'pathanamthitta', label: 'Pathanamthitta & Thiruvalla' },
] as const

/** The handover step changes only if the owner confirms a speed check in every room. */
const HANDOVER_STEP = MESH_FLAGS.SPEED_CHECK_EVERY_ROOM
  ? 'We check the speed in every room before we leave, then hand over the network name, the password and the app.'
  : 'We hand over the network name, the password and the app, and show you how to see which devices are connected.'

const VISIT_LINE = MESH_FLAGS.USUALLY_ONE_VISIT
  ? 'Most homes are done in a single visit.'
  : 'We agree a time that suits you.'

const SHARED_PROCESS = [
  {
    index: '01',
    title: 'Tell us about the house',
    body: 'Floors, rough size, which rooms are weak, and who your internet comes from. Send photos or a rough floor plan on WhatsApp and we recommend the package and send a written quote.',
  },
  {
    index: '02',
    title: 'Installation at the house',
    body: `On the day, each unit is placed where the walls and slabs need it, starting from where the connection enters. A home visit before installation is arranged only if the photos leave a question. ${VISIT_LINE}`,
  },
  {
    index: '03',
    title: 'Supply and set-up',
    body: 'The kit is set up with your existing connection — in Access Point or router mode, whichever your ISP router needs — under one network name.',
  },
  {
    index: '04',
    title: 'Handover',
    body: HANDOVER_STEP,
  },
]

/**
 * Offer schema rows: the confirmed 3-unit kit and the two extender ranges
 * (low end as minPrice, high end as maxPrice). Only while prices are
 * GST-inclusive, because productOffersSchema marks valueAddedTaxIncluded.
 */
export const MESH_OFFER_ROWS: EntrancePriceRow[] = MESH_PRICES_INCLUDE_GST
  ? [
      ...(P3.kitFrom !== null
        ? [{ label: 'TP-Link Deco M4 3-unit kit', from: inr(P3.kitFrom), minPrice: P3.kitFrom }]
        : []),
      ...EXTENDER_KEYS.flatMap((key) => {
        const pkg = getMeshPackage(key)
        const b = kitPriceBounds(pkg)
        return b
          ? [
              {
                label: pkg.name,
                from: inr(b.min),
                minPrice: b.min,
                ...(b.max ? { maxPrice: b.max } : {}),
              },
            ]
          : []
      }),
    ]
  : []

function meshPricing(headline: string) {
  return { eyebrow: 'PACKAGES', headline, rows: MESH_OFFER_ROWS, disclaimer: '' }
}

const AFTER_INSTALL_POINTS = [
  'Firmware updates through the app, on systems that support them',
  'Moving a unit when furniture, a room or a family changes',
  'Adding a unit for a new room or an outbuilding',
  'Hardware carries the manufacturer\u2019s warranty; terms vary by model',
  ...(MESH_FLAGS.LABOUR_WARRANTY_MONTHS
    ? [`Our installation work is covered for ${MESH_FLAGS.LABOUR_WARRANTY_MONTHS} months`]
    : []),
]

/* -------------------------------------------------------------------------
 * Hub
 * ---------------------------------------------------------------------- */

export const meshHub = {
  metaTitle: 'Mesh WiFi Installation in Kerala | ITSolute Systems',
  metaDescription: `Mesh WiFi supplied and installed across Kottayam, Kochi, Alappuzha & Pathanamthitta. ${META_PRICE} + installation.`,
  hero: {
    eyebrow: 'MESH WIFI \u00b7 KERALA',
    headline: 'Mesh WiFi, installed: strong WiFi on every floor',
    sub: 'We supply the mesh kit, place each unit where your walls and floors need it, and set it up with the internet connection you already have \u2014 across Kottayam, Kochi, Alappuzha and Pathanamthitta.',
    whatsappMessage: 'Hi ITSolute, I want mesh WiFi installed at home.',
  },
  deadZones: {
    eyebrow: 'WHY UPSTAIRS GOES QUIET',
    headline: 'Kerala houses are built to stop WiFi.',
    paragraphs: [
      'Most houses here are reinforced concrete: RCC slabs between floors, concrete or brick walls between rooms. That is exactly what weakens a WiFi signal most, and the 5 GHz band that carries the fast connections drops off faster through it than 2.4 GHz does.',
      'Then there is where the router sits. The fibre usually comes in at the front of the house, so the router lives in a corner of the ground floor \u2014 and the bedrooms are upstairs at the back. One box in the wrong corner, behind a slab, is the whole problem in most homes.',
      'Manufacturer coverage figures assume an open layout with nothing in the way. A Kerala house is the opposite of that, which is why we size mesh by floors and walls at the house, not by square feet on a box.',
    ],
  },
  extenderVsMesh: {
    eyebrow: 'EXTENDER OR MESH',
    headline: 'An extender repeats the problem. Mesh replaces it.',
    rows: [
      {
        label: 'Network name',
        extender: 'Many create a second network name, so phones cling to the weak one.',
        mesh: 'One name across the house; devices move between units on their own.',
      },
      {
        label: 'Speed',
        extender: 'A single-radio extender can roughly halve the usable bandwidth it passes on.',
        mesh: 'Units link to each other wirelessly, with a dedicated band or a cable between them on selected models.',
      },
      {
        label: 'Suits',
        extender: 'One weak room, on the same floor as the router, in a small house.',
        mesh: 'Several weak rooms, a second floor, or anywhere an extender has already failed.',
      },
    ],
  },
  isps: {
    eyebrow: 'WORKS WITH YOUR CONNECTION',
    headline: 'Keep your internet. Fix the WiFi.',
    body: 'Mesh does not replace your internet plan or your ISP. We set it up with the connection you already have \u2014 usually leaving the ISP router in place and running the mesh in Access Point mode so there is no double NAT. Settings vary by router model and by what your ISP allows.',
    providers: ['Jio', 'Kerala Vision', 'Asianet', 'BSNL', 'Airtel'],
  },
  brands: {
    eyebrow: 'WHAT WE SUPPLY',
    headline: 'Mesh systems we install.',
    body: 'TP-Link Deco is our standard, with the Deco M4 in the 3-unit package. We can also supply Netgear mesh systems. WiFi 6 and WiFi 7, guest networks, parental controls, Ethernet backhaul ports and app remote management are on selected models \u2014 we tell you which model has what before anything is ordered.',
  },
  who: {
    eyebrow: 'WHO IT\u2019S FOR',
    headline: 'Homes where the WiFi stops at the stairs.',
    items: [
      'Two- and three-storey houses where the bedrooms upstairs have one bar',
      'Long single-floor houses where the far end has nothing',
      'Homes where an extender made things worse, not better',
      'Families working and studying from different rooms at once',
      'Houses with CCTV that keeps dropping off the network',
      'Homes left empty that someone abroad wants to keep an eye on',
    ],
  },
  process: SHARED_PROCESS,
  faqs: [
    {
      q: 'What is mesh WiFi, in plain terms?',
      a: 'Two or more units that work as one WiFi network. One connects to your internet, the others sit around the house and pass the connection on, all under one network name. Your phone moves between them on its own as you walk around, instead of clinging to a weak signal from the router downstairs.',
    },
    {
      q: 'How much does mesh WiFi cost?',
      a: `${MESH_HEADLINE_PRICE}. That is the package most two-storey homes need. For one weak room on the router\u2019s floor, ${EXTENDER_LINE}. The 2-unit and Large Home & Villa packages are quoted from your photos, because the number of units and whether any cable needs running decide the figure. Prices include GST.`,
    },
    {
      q: 'Do I need to change my internet plan or my ISP?',
      a: 'No. Mesh works with the connection you already have. If the internet is slow right next to the router too, the plan or the line is the issue and mesh will not fix that \u2014 we will tell you so rather than sell you a kit. If it is fast at the router and slow upstairs, that is a WiFi problem, and mesh is the fix.',
    },
    {
      q: 'Will it work with my Jio, Kerala Vision, Asianet, BSNL or Airtel router?',
      a: 'Yes. Usually the ISP router stays where it is and the mesh runs in Access Point mode behind it, so there is only one router handing out addresses and no double NAT. On some connections it makes more sense for the mesh to take over as the router. Which one depends on your router model and what your ISP allows.',
    },
    {
      q: 'How many units does my house need?',
      a: 'It depends on floors and walls far more than on square feet. A small single-floor house is often fine with two; most two-storey homes need three; three storeys, a large villa or coverage out to the sit-out or terrace usually needs more, sometimes with a cable between units. We decide at the house rather than guessing from a floor area.',
    },
    {
      q: 'Is the Deco M4 WiFi 6?',
      a: 'No \u2014 the Deco M4 is WiFi 5 (AC1200), and for most homes on everyday broadband plans it is the sensible standard. WiFi 6 and WiFi 7 models are available as an upgrade on selected models, quoted on request. If your plan or your devices would genuinely benefit, we will say so; if not, we will not push you up.',
    },
    {
      q: 'What about my office or shop?',
      a: 'Mesh kits are built for homes. Offices and shops usually need managed access points, cabling and a business router, which is a different job \u2014 see our Networking & Office WiFi page for that.',
    },
  ] as FAQ[],
}

/* -------------------------------------------------------------------------
 * Child pages — rendered through ProductPage
 * ---------------------------------------------------------------------- */

export type MeshChild = EntranceProduct & {
  /** Two siblings to cross-link, in order. */
  siblings: [string, string]
}

export const meshChildren: Record<string, MeshChild> = {
  'tp-link-deco': {
    slug: 'tp-link-deco',
    contactService: 'mesh-wifi',
    metaTitle: 'TP-Link Deco Mesh Installation, Kerala | ITSolute',
    metaDescription: `TP-Link Deco mesh supplied and set up in Kerala homes. ${META_PRICE}; WiFi 6 and WiFi 7 models on request.`,
    serviceName: 'TP-Link Deco Mesh Installation',
    serviceType: 'Mesh WiFi Installation',
    priceLow: '',
    priceHigh: '',
    whatsappMessage: 'Hi ITSolute, I want a TP-Link Deco mesh set up at home.',
    heroSrc: '/images/mesh-wifi/mesh-unit-shelf.jpg',
    heroIntent: 'A white TP-Link Deco unit on a shelf in a Kerala living room',
    heroAlt: 'White mesh WiFi unit on a wooden shelf beside a brass lamp in a Kerala home',
    hero: {
      eyebrow: 'TP-LINK DECO \u00b7 KERALA',
      headline: 'TP-Link Deco mesh, supplied and set up',
      sub: 'The Deco M4 as our standard 3-unit package, with WiFi 6 and WiFi 7 Deco models as upgrades \u2014 placed for your floors and set up with your existing connection.',
    },
    install: {
      eyebrow: 'WHAT WE SET UP',
      headline: 'A Deco system, done properly.',
      items: [
        {
          icon: Wifi,
          title: 'Deco M4 as standard',
          body: 'A WiFi 5 (AC1200) system that covers most two-storey homes on everyday broadband plans. It is the kit in our 3-unit package.',
        },
        {
          icon: Signal,
          title: 'Upgrade models on request',
          body: 'Deco X10, X20 and X55 (WiFi 6) and BE25 (WiFi 7) on selected models, for homes whose plan or devices will actually use them.',
        },
        {
          icon: Router,
          title: 'Router or Access Point mode',
          body: 'Behind an ISP router the Deco usually runs in Access Point mode, so there is no double NAT. Where it makes sense, it takes over as the router instead.',
        },
        {
          icon: Smartphone,
          title: 'Deco app handover',
          body: 'The system is in your name, in your app. You can see what is connected, pause a device, and set up a guest network on selected models.',
        },
      ],
    },
    who: {
      eyebrow: 'WHO IT\u2019S FOR',
      headline: 'Homes that want it to just work.',
      items: [
        'Two-storey homes on everyday broadband plans \u2014 the Deco M4 package',
        'Homes with many devices, or WiFi 6 phones and laptops \u2014 an upgrade model',
        'Anyone who has already bought a Deco and wants it placed and set up properly',
        'Families who want to manage the network from an app, not a router login page',
      ],
    },
    why: {
      eyebrow: 'HOW WE SET IT UP',
      headline: 'Where the units go matters more than which model.',
      points: [
        {
          title: 'Placement for your slabs',
          body: 'A Deco unit needs a reasonable signal from the one before it. Behind an RCC slab that usually means the stairwell, not the bedroom \u2014 we place each unit for the walls it has to get through.',
        },
        {
          title: 'The right mode for your ISP',
          body: 'Two routers in a row \u2014 the ISP\u2019s and the Deco \u2014 is double NAT, which upsets calls and games. We pick Access Point or router mode for your connection.',
        },
        {
          title: 'Cable where it helps',
          body: 'Deco Ethernet backhaul switches on automatically once units are connected by cable, and replaces the wireless link between them. Where a cable can run, it is worth it.',
        },
        {
          title: 'Switches checked first',
          body: 'Some network switches do not pass Deco\u2019s backhaul traffic properly. If there is a switch between units, we check it rather than finding out later.',
        },
      ],
    },
    process: {
      eyebrow: 'HOW IT GOES',
      headline: 'From a message to a working system.',
      steps: SHARED_PROCESS,
    },
    pricing: meshPricing('Deco packages.'),
    amc: {
      eyebrow: 'AFTER INSTALLATION',
      headline: 'It is yours to run, and we are a message away.',
      body: 'The Deco app does most of the day-to-day. When the house changes \u2014 a new room, a moved desk, an outbuilding \u2014 the system often needs a unit moved or added rather than replaced.',
      points: AFTER_INSTALL_POINTS,
    },
    faqs: [
      {
        q: 'Why the Deco M4 and not a WiFi 6 model?',
        a: 'Because for most homes on everyday broadband plans it is enough, and the money is better spent on a third unit than on a faster radio the plan cannot fill. The Deco M4 is WiFi 5 (AC1200). If your plan is fast, your devices are WiFi 6, or there are a lot of them, an X10, X20 or X55 makes sense, and we will say so.',
      },
      {
        q: 'Which Deco model suits my home?',
        a: 'The M4 suits most two-storey homes. The X10 and X20 suit homes with many devices or WiFi 6 phones and laptops; the X55 suits faster fibre plans and homes where we can run cable between units; the BE25 is WiFi 7 for homes with WiFi 7 devices. The table above sets them side by side.',
      },
      {
        q: 'I bought a Deco online. Will you install it?',
        a: `Yes. We place the units, set the mode for your ISP router and hand over the app. Install-only for a kit you already have: ${formatInstallOnly().toLowerCase().startsWith('price') ? 'priced after we know how many units and floors are involved' : formatInstallOnly()}.`,
      },
      {
        q: 'What is Access Point mode?',
        a: 'It means the Deco handles the WiFi and leaves the routing to your ISP\u2019s router. You get one router handing out addresses instead of two in a row, which avoids double NAT \u2014 the cause of a lot of odd problems with calls, gaming and remote access.',
      },
      {
        q: 'Can I add another Deco unit later?',
        a: 'Yes. Deco units join an existing Deco network from the app, so a fourth unit for a new room or an outhouse can be added later. Mixing models is possible within the Deco range, though the system is generally limited by its slowest link \u2014 we will tell you which unit to add.',
      },
      {
        q: 'Do you compare Deco prices with online retailers?',
        a: 'No. We quote what the supplied, placed and configured system costs from us, with GST included. If you would rather buy the kit yourself, we install it for you.',
      },
    ],
    guides: ['choosing-mesh-wifi-kerala-home', 'wifi-6-vs-wifi-5-mesh'],
    siblings: ['wifi-extender', 'multi-floor-home'],
  },

  'wifi-extender': {
    slug: 'wifi-extender',
    contactService: 'mesh-wifi',
    metaTitle: 'WiFi Extender vs Mesh \u2013 Installed in Kerala | ITSolute',
    metaDescription:
      'Extender or mesh? One weak room in a small house may only need an extender. Anything more needs mesh. We install whichever actually fixes it.',
    serviceName: 'WiFi Extender and Mesh Installation',
    serviceType: 'Home WiFi Installation',
    priceLow: '',
    priceHigh: '',
    whatsappMessage: 'Hi ITSolute, I am not sure whether I need an extender or mesh WiFi.',
    heroSrc: '/images/mesh-wifi/extender-vs-mesh.jpg',
    heroIntent: 'A plug-in WiFi extender beside a mesh unit, on a table in a Kerala home',
    heroAlt:
      'Split view: a plug-in WiFi extender in a hallway socket, and a mesh WiFi unit on a bedroom desk',
    hero: {
      eyebrow: 'EXTENDER OR MESH \u00b7 KERALA',
      headline: 'WiFi extender or mesh? Get the right fix installed',
      sub: 'One weak room in a small single-floor house can be fixed with an extender. Anything more \u2014 a second floor, several rooms, a bigger house \u2014 needs mesh. Answer three questions below.',
    },
    install: {
      eyebrow: 'THE DIFFERENCE',
      headline: 'They look similar. They behave very differently.',
      items: [
        {
          icon: Signal,
          title: 'An extender repeats',
          body: 'It listens to the router and rebroadcasts. A single-radio extender has to do both on the same radio, which can roughly halve the usable bandwidth.',
        },
        {
          icon: Wifi,
          title: 'Often a second name',
          body: 'Many extenders create a second network name. Phones stay on whichever they joined first, so you end up on the weak one in the room you are actually in.',
        },
        {
          icon: Layers,
          title: 'Mesh is one network',
          body: 'One name across the house, with devices moving between units on their own. The units link to each other wirelessly, or over cable on selected models.',
        },
        {
          icon: Home,
          title: 'Sized to the house',
          body: 'An extender fixes one room. Mesh is planned for the whole house, floor by floor, which is why it is the answer once more than one room is weak.',
        },
      ],
    },
    who: {
      eyebrow: 'WHEN AN EXTENDER IS ENOUGH',
      headline: 'Only when all three of these are true.',
      items: [
        'Only one room is weak',
        'It is on the same floor as the router',
        'The house is a single floor, up to about 1,500 sq ft',
      ],
    },
    why: {
      eyebrow: 'WHY WE WILL TELL YOU',
      headline: 'Selling mesh to a house that needs an extender helps nobody.',
      points: [
        {
          title: 'We start with the cheapest fix',
          body: 'If an extender genuinely fixes it, that is what we recommend. The One-Room Fix exists for exactly that house.',
        },
        {
          title: 'And stop where it would fail',
          body: 'Behind an RCC slab, an extender has a weak signal to repeat in the first place. Upstairs is where extenders disappoint most.',
        },
        {
          title: 'Placement is the fix',
          body: 'An extender put where the signal is already gone repeats nothing useful. Halfway between the router and the weak room is where it earns its place.',
        },
        {
          title: 'Mesh when you outgrow it',
          body: 'If the house grows or a second room goes weak, mesh is the next step, planned for the whole house rather than another box.',
        },
      ],
    },
    process: {
      eyebrow: 'HOW IT GOES',
      headline: 'The same steps either way.',
      steps: SHARED_PROCESS,
    },
    pricing: meshPricing('Extender or mesh.'),
    amc: {
      eyebrow: 'AFTER INSTALLATION',
      headline: 'If one room becomes two.',
      body: 'Houses change. A study becomes a bedroom, a second floor goes up, someone starts working from the back room. When the WiFi has to reach further, mesh is the step after an extender.',
      points: AFTER_INSTALL_POINTS,
    },
    faqs: [
      {
        q: 'Is an extender ever the right answer?',
        a: 'Yes \u2014 one weak room, on the same floor as the router, in a single-floor house of up to about 1,500 sq ft. That is a small, contained problem, and an extender placed halfway between the router and the room fixes it for less. Outside that, an extender usually moves the problem rather than solving it.',
      },
      {
        q: 'Why does my extender make the internet slower?',
        a: 'A single-radio extender listens to the router and rebroadcasts on the same radio, so it can only do one at a time \u2014 which can roughly halve the usable bandwidth. If it is placed where the signal is already weak, it repeats a weak signal. Both are why extenders often disappoint.',
      },
      {
        q: 'Why does my phone stay on the wrong network?',
        a: 'Because many extenders create a second network name, and phones stay on whichever network they joined first until it fails completely. Mesh avoids this with one name across the house, moving devices between units on their own.',
      },
      {
        q: 'Can mesh use my existing extender?',
        a: 'Generally no \u2014 a mesh system works with its own units. An extender can sometimes find a second life in an outbuilding or a separate corner of the house, away from the mesh.',
      },
      {
        q: 'Does mesh cost much more than an extender?',
        a: `More, because it is more units doing more. ${MESH_HEADLINE_PRICE}. For one room, ${EXTENDER_LINE}. We would rather sell you the cheaper fix that works than the bigger one you do not need.`,
      },
      {
        q: 'What if I am not sure which I need?',
        a: 'Answer the three questions on this page. If all three are yes, an extender may be enough; if any is no, you need mesh. If you are still unsure, send us a WhatsApp with the floors and the weak rooms and we will tell you.',
      },
    ],
    guides: ['wifi-extender-vs-mesh', 'why-wifi-weak-upstairs-kerala'],
    siblings: ['dead-zone-fix', 'tp-link-deco'],
  },

  'jio-fiber-mesh': {
    slug: 'jio-fiber-mesh',
    contactService: 'mesh-wifi',
    metaTitle: 'Jio Fiber + Mesh WiFi Setup, Kerala | ITSolute',
    metaDescription:
      'Mesh WiFi set up with your Jio, Kerala Vision, Asianet, BSNL or Airtel router \u2014 Access Point or bridge mode, no double NAT. Kerala homes.',
    serviceName: 'Mesh WiFi Setup with ISP Routers',
    serviceType: 'Mesh WiFi Installation',
    priceLow: '',
    priceHigh: '',
    whatsappMessage: 'Hi ITSolute, I want mesh WiFi set up with my ISP router.',
    heroSrc: '/images/mesh-wifi/isp-router-mesh.jpg',
    heroIntent:
      'An ISP fibre router on a shelf with a mesh unit connected beside it by a short cable',
    heroAlt:
      'Fibre router with two antennas connected by cable to a white mesh WiFi unit on a wooden cabinet',
    hero: {
      eyebrow: 'MESH WITH YOUR ISP \u00b7 KERALA',
      headline: 'Mesh WiFi with your Jio, Kerala Vision, Asianet or BSNL router',
      sub: 'Keep your connection and your ISP. We set the mesh up behind the router you have \u2014 in the right mode, so there is one router handing out addresses and no double NAT.',
    },
    install: {
      eyebrow: 'WHAT WE DO',
      headline: 'Two boxes that have to agree.',
      items: [
        {
          icon: Router,
          title: 'Keep the ISP router',
          body: 'In most homes the ISP router stays exactly where it is. It handles the connection; the mesh handles the WiFi.',
        },
        {
          icon: Network,
          title: 'Access Point mode',
          body: 'The mesh runs as access points behind the ISP router, so only one device does the routing. That is what avoids double NAT.',
        },
        {
          icon: Cable,
          title: 'Bridge mode where it fits',
          body: 'On some connections the ISP equipment can be put in bridge mode and the mesh becomes the router instead. Whether that works depends on the ISP.',
        },
        {
          icon: Wifi,
          title: 'One network name',
          body: 'Where the ISP router\u2019s own WiFi would compete with the mesh, it can usually be switched off, so your devices see one network.',
        },
      ],
    },
    who: {
      eyebrow: 'WHO IT\u2019S FOR',
      headline: 'Anyone whose ISP router cannot reach upstairs.',
      items: [
        'JioFiber homes where the Jio router sits downstairs by the door',
        'Kerala Vision and Asianet connections where the WiFi stops at the stairs',
        'BSNL FTTH homes with the ONT in a corner of the ground floor',
        'Airtel Xstream homes that want one network instead of two',
      ],
    },
    why: {
      eyebrow: 'WHY IT MATTERS',
      headline: 'Double NAT is the problem nobody mentions.',
      points: [
        {
          title: 'What double NAT is',
          body: 'Every router gives your devices private addresses and translates them to the internet. Put two routers in a row and that happens twice \u2014 that is double NAT.',
        },
        {
          title: 'Why you notice it',
          body: 'Browsing mostly survives it. Video calls, online games, remote access to cameras and some smart-home apps often do not, and the failures look random.',
        },
        {
          title: 'How we avoid it',
          body: 'One router does the routing. Usually that is the ISP router, with the mesh in Access Point mode; sometimes it is the mesh, with the ISP equipment in bridge mode.',
        },
        {
          title: 'Settings vary',
          body: 'Every ISP router model is a little different, and some settings are controlled by the ISP. We work with what your router and your ISP allow.',
        },
      ],
    },
    process: {
      eyebrow: 'HOW IT GOES',
      headline: 'Router first, then the rooms.',
      steps: SHARED_PROCESS,
    },
    pricing: meshPricing('Packages that work with your router.'),
    amc: {
      eyebrow: 'AFTER INSTALLATION',
      headline: 'When the ISP changes the router.',
      body: 'ISPs replace routers \u2014 after a fault, an upgrade or a plan change \u2014 and a new router can undo the mode the mesh depended on. That is a short reconfiguration, not a new system.',
      points: AFTER_INSTALL_POINTS,
    },
    faqs: [
      {
        q: 'Do I have to get rid of my Jio router?',
        a: 'No. With JioFiber the usual set-up keeps the Jio router in place and runs the mesh in Access Point mode behind it, so there is only one router doing the routing. The Jio router\u2019s own WiFi can be switched off so your devices see only the mesh network.',
      },
      {
        q: 'What is double NAT, and should I care?',
        a: 'It happens when two routers are connected one after the other, both translating addresses. Browsing usually survives it, but video calls, online games, remote viewing of cameras and some smart-home apps often misbehave. Setting the mesh up in the right mode avoids it.',
      },
      {
        q: 'Will my ISP mind?',
        a: 'Access Point mode changes nothing on the ISP side \u2014 their router stays and works as before. Bridge mode is different: on some connections it is fine, on some it needs the ISP\u2019s help, and on some it is not available. We use it only where your connection allows it.',
      },
      {
        q: 'What is MAC binding?',
        a: 'Some ISPs tie the connection to the address of the device that first connected. If a new router takes over, the connection can stop until that is updated. Where that applies, we handle it as part of the set-up.',
      },
      {
        q: 'Will it work with my exact router model?',
        a: 'Almost certainly in Access Point mode, which only needs a free network port on the ISP router. Bridge mode and other settings vary by model and by ISP, so we check yours when we see it rather than promising in advance.',
      },
      {
        q: 'Do I need a faster plan as well?',
        a: 'Not necessarily. Test the speed right beside the router: if it is good there and poor upstairs, mesh is the fix. If it is poor even beside the router, the plan or the line is the limit, and mesh cannot change that.',
      },
    ],
    guides: ['jio-fiber-router-tp-link-deco', 'kerala-vision-asianet-bsnl-mesh'],
    siblings: ['tp-link-deco', 'dead-zone-fix'],
  },

  'multi-floor-home': {
    slug: 'multi-floor-home',
    contactService: 'mesh-wifi',
    metaTitle: 'Multi-Floor Home & Villa WiFi, Kerala | ITSolute',
    metaDescription:
      'WiFi for two- and three-storey Kerala homes and villas \u2014 placed for RCC slabs, with Ethernet backhaul on selected models and the sit-out covered.',
    serviceName: 'Multi-Floor Home and Villa WiFi',
    serviceType: 'Mesh WiFi Installation',
    priceLow: '',
    priceHigh: '',
    whatsappMessage: 'Hi ITSolute, I need WiFi across a multi-floor home or villa.',
    heroSrc: '/images/mesh-wifi/ethernet-backhaul.jpg',
    heroIntent:
      'A mesh unit on a stairwell landing of a two-storey Kerala house, with a cable running to it',
    heroAlt:
      'Mesh WiFi unit on the upper landing of a staircase, its cable running down the wall in white conduit',
    hero: {
      eyebrow: 'MULTI-FLOOR HOMES \u00b7 KERALA',
      headline: 'WiFi for two- and three-storey homes and villas',
      sub: 'Every RCC slab between floors costs signal. We place mesh units around the stairwell, run cable between them where it can go, and reach the sit-out and the terrace.',
    },
    install: {
      eyebrow: 'WHAT WE PLAN FOR',
      headline: 'Each floor is its own problem.',
      items: [
        {
          icon: Layers,
          title: 'RCC slabs',
          body: 'A concrete slab is the hardest thing for WiFi to get through. Every floor needs a unit that can still hear the one below it.',
        },
        {
          icon: Home,
          title: 'Stairwell placement',
          body: 'The stairwell is the one open path between floors. Units placed on or near it talk to each other far better than units in rooms off it.',
        },
        {
          icon: Cable,
          title: 'Ethernet backhaul',
          body: 'On selected models, cable between units replaces the wireless link entirely \u2014 the strongest option in a three-storey home, where it can run.',
        },
        {
          icon: Trees,
          title: 'Sit-out and terrace',
          body: 'The sit-out, the terrace and the garden are outside the walls the indoor units are built for. Outdoor coverage is planned separately.',
        },
      ],
    },
    who: {
      eyebrow: 'WHO IT\u2019S FOR',
      headline: 'Houses that go up, or go out.',
      items: [
        'Two-storey homes where the bedrooms upstairs have one bar',
        'Three-storey houses and villas with a terrace room',
        'Homes with a sit-out or garden where people actually sit',
        'Houses with CCTV cameras upstairs or outside that keep dropping',
      ],
    },
    why: {
      eyebrow: 'HOW WE APPROACH IT',
      headline: 'Plan the floors, not the square feet.',
      points: [
        {
          title: 'One unit per floor, minimum',
          body: 'In an RCC house each floor generally needs its own unit, placed where it can still hear the floor below \u2014 usually near the stairs.',
        },
        {
          title: 'Cable where the house allows it',
          body: 'Where a cable can run between floors \u2014 a conduit, a duct, along the stairwell \u2014 Ethernet backhaul on selected models makes the system far more consistent.',
        },
        {
          title: 'Cameras need stable WiFi',
          body: 'A camera that drops off WiFi records nothing. If the house has or will have CCTV, we plan coverage where the cameras are, not just where people sit.',
        },
        {
          title: 'Outside is separate',
          body: 'An indoor unit near a window reaches part of the sit-out. Reliable coverage further out needs an outdoor unit on selected models, priced once we know the house.',
        },
      ],
    },
    process: { eyebrow: 'HOW IT GOES', headline: 'Floor by floor.', steps: SHARED_PROCESS },
    pricing: meshPricing('Packages for bigger houses.'),
    amc: {
      eyebrow: 'AFTER INSTALLATION',
      headline: 'When the house grows.',
      body: 'A terrace room, a new floor or an outhouse is the usual reason a multi-floor system needs another unit. It joins the existing network rather than starting again.',
      points: AFTER_INSTALL_POINTS,
    },
    faqs: [
      {
        q: 'How many units does a three-storey house need?',
        a: 'At least one per floor, and often more where the floor plan is long or the slab is thick. The number comes from your photos or floor plan, because it depends on where the connection comes in, where the stairs are and what the walls are made of rather than on the floor area.',
      },
      {
        q: 'What is Ethernet backhaul?',
        a: 'A cable between mesh units, used instead of the wireless link they normally use to talk to each other. On selected models it switches on automatically once the units are cabled. In a multi-floor RCC house it makes the system far more consistent, wherever a cable can run.',
      },
      {
        q: 'Can you run a cable between floors?',
        a: 'Where there is a route \u2014 an existing conduit, a duct, or along the stairwell \u2014 usually yes. Where there is not, the units use their wireless link instead, placed carefully around the stairs. Cable runs are priced once we know the route.',
      },
      {
        q: 'Will it reach the sit-out and the terrace?',
        a: 'An indoor unit near a door or window often reaches part of the sit-out. For reliable coverage further out \u2014 the garden, the gate, the terrace \u2014 an outdoor unit on selected models is the answer, priced once we know the house.',
      },
      {
        q: 'My cameras keep going offline. Will this help?',
        a: 'If the cameras are on WiFi and the signal where they are mounted is weak, yes \u2014 that is one of the commonest reasons cameras drop off. We plan coverage around where the cameras are. Wired cameras are a separate matter for our CCTV team.',
      },
      {
        q: 'Do I need WiFi 6 for a big house?',
        a: 'Not because the house is big. Bigger houses need more units and better placement. WiFi 6 and WiFi 7 make sense when your plan is fast or you have a lot of newer devices, and they are available on selected models in the villa package.',
      },
    ],
    guides: ['wired-backhaul-mesh-wifi', 'why-wifi-weak-upstairs-kerala'],
    siblings: ['tp-link-deco', 'jio-fiber-mesh'],
  },

  'dead-zone-fix': {
    slug: 'dead-zone-fix',
    contactService: 'mesh-wifi',
    metaTitle: 'Fix WiFi Dead Zones at Home, Kerala | ITSolute',
    metaDescription:
      'Slow WiFi or dead zones at home? Find out whether it is your plan or your WiFi first, then fix it properly \u2014 mesh, placement or cable. Kerala.',
    serviceName: 'Home WiFi Dead Zone Fix',
    serviceType: 'Home WiFi Troubleshooting',
    priceLow: '',
    priceHigh: '',
    whatsappMessage: 'Hi ITSolute, my WiFi has dead zones at home.',
    heroSrc: '/images/mesh-wifi/technician-install.jpg',
    heroIntent: 'A technician placing a mesh unit on a cabinet in a Kerala home',
    heroAlt:
      'Technician setting up a mesh WiFi unit on a stairwell shelf while the homeowner watches',
    hero: {
      eyebrow: 'DEAD ZONES \u00b7 KERALA',
      headline: 'Fix slow WiFi and dead zones at home',
      sub: 'First find out whether it is your plan or your WiFi \u2014 it takes two minutes and a phone. Then fix the right one, instead of buying a box that was never going to help.',
    },
    install: {
      eyebrow: 'WHAT CAUSES IT',
      headline: 'Usually one of five things.',
      items: [
        {
          icon: Router,
          title: 'The router is in a corner',
          body: 'It sits where the fibre comes in, often the front of the ground floor. Everywhere else is a long way through concrete.',
        },
        {
          icon: Layers,
          title: 'Concrete between you and it',
          body: 'RCC slabs and walls weaken WiFi more than anything else in a house, and the faster 5 GHz band suffers most.',
        },
        {
          icon: Signal,
          title: 'An extender in the wrong place',
          body: 'Placed where the signal is already weak, an extender repeats a weak signal \u2014 and a single-radio one can roughly halve the bandwidth.',
        },
        {
          icon: Gauge,
          title: 'The plan, not the WiFi',
          body: 'If it is slow right next to the router too, the internet plan or the line is the limit. No WiFi equipment fixes that.',
        },
      ],
    },
    who: {
      eyebrow: 'SOUND FAMILIAR?',
      headline: 'The usual symptoms.',
      items: [
        'Video calls freeze in one room and work in another',
        'The bedroom upstairs shows one bar, or none',
        'Your phone stays on the extender\u2019s network after you walk away from it',
        'The internet is fine in the morning and crawls in the evening',
        'A CCTV camera keeps going offline',
      ],
    },
    why: {
      eyebrow: 'HOW WE FIX IT',
      headline: 'Diagnose first. Then the cheapest fix that works.',
      points: [
        {
          title: 'Sometimes it is placement',
          body: 'Moving the router a few metres, or out of a cupboard, can be enough. If it is, we will say so before suggesting anything you have to buy.',
        },
        {
          title: 'Sometimes it is one room',
          body: 'One weak room on the router\u2019s floor in a small house is the One-Room Fix. More than that is mesh.',
        },
        {
          title: 'Usually it is the floors',
          body: 'Upstairs in an RCC house is where most homes lose WiFi. Mesh with a unit per floor, placed around the stairs, is the fix.',
        },
        {
          title: 'And sometimes it is the plan',
          body: 'If it is slow beside the router, the plan or the line is the issue. We will tell you, rather than sell you mesh that cannot help.',
        },
      ],
    },
    process: { eyebrow: 'HOW IT GOES', headline: 'Find it, then fix it.', steps: SHARED_PROCESS },
    pricing: meshPricing('When it is the WiFi.'),
    amc: {
      eyebrow: 'AFTER INSTALLATION',
      headline: 'If it comes back.',
      body: 'A dead zone that returns usually means something changed \u2014 a unit unplugged, a new wall, a router swapped by the ISP. Most of the time it is a quick fix, not a new system.',
      points: AFTER_INSTALL_POINTS,
    },
    faqs: [
      {
        q: 'How do I know if it is the plan or the WiFi?',
        a: 'Run a speed test on your phone standing right beside the router, then again in the weak room. If both are slow, the plan or the line is the limit. If it is fast beside the router and slow in the room, the WiFi is not reaching \u2014 and that is fixable.',
      },
      {
        q: 'Will moving the router help?',
        a: 'Sometimes. A router in a cupboard, behind a TV, or on the floor in a corner is often much better on a shelf in the open. But the router can only move as far as the fibre lets it, which is usually not far. If moving it is enough, we will tell you.',
      },
      {
        q: 'Why is WiFi so bad upstairs in my house?',
        a: 'Because there is a reinforced concrete slab between you and the router, and concrete is about the hardest thing for WiFi to pass through \u2014 especially the faster 5 GHz band. The fix is a unit upstairs that can still hear the one downstairs, which is what mesh does.',
      },
      {
        q: 'Why is it slow in the evening?',
        a: 'Often because everyone in the area is online at once, which is the line or the ISP, not your WiFi. Neighbouring WiFi networks crowding the same channels can also slow the 2.4 GHz band. A speed test beside the router in the evening tells you which.',
      },
      {
        q: 'I already have an extender. Is it the problem?',
        a: 'It can be. If it is placed where the signal is already weak, or it creates a second network name your phone clings to, it can make things worse. We look at where it is and whether it is helping at all.',
      },
      {
        q: 'What does fixing it cost?',
        a: `It depends on the fix. If placement solves it, very little. If it needs mesh, ${MESH_HEADLINE_PRICE} for the package most two-storey homes need; other packages are priced once we know the house.`,
      },
    ],
    guides: ['why-wifi-weak-upstairs-kerala', 'wifi-extender-vs-mesh'],
    siblings: ['wifi-extender', 'jio-fiber-mesh'],
  },
}

export function getMeshChild(slug: string): MeshChild | null {
  return meshChildren[slug] ?? null
}

export function getAllMeshChildSlugs(): string[] {
  return Object.keys(meshChildren)
}

/* -------------------------------------------------------------------------
 * Child-page extras
 * ---------------------------------------------------------------------- */

export const DECO_MODELS = [
  {
    model: 'Deco M4',
    wifi: 'WiFi 5',
    cls: 'AC1200',
    role: 'Our standard 3-unit package',
    price:
      P3.kitFrom === null
        ? 'Quoted from your photos'
        : `${inr(P3.kitFrom)} ${GST_SUFFIX}, 3-unit kit`,
    suits: 'Most two-storey homes on everyday broadband plans',
  },
  {
    model: 'Deco X10',
    wifi: 'WiFi 6',
    cls: 'AX1500',
    role: 'Upgrade option',
    price: 'Quoted on request',
    suits: 'Homes with many devices, or WiFi 6 phones and laptops',
  },
  {
    model: 'Deco X20',
    wifi: 'WiFi 6',
    cls: 'AX1800',
    role: 'Upgrade option',
    price: 'Quoted on request',
    suits: 'Busier homes that want more headroom than the X10',
  },
  {
    model: 'Deco X55',
    wifi: 'WiFi 6',
    cls: 'AX3000',
    role: 'Upgrade option',
    price: 'Quoted on request',
    suits: 'Faster fibre plans, and homes where cable can run between units',
  },
  {
    model: 'Deco BE25',
    wifi: 'WiFi 7',
    cls: 'BE5000',
    role: 'Upgrade option',
    price: 'Quoted on request',
    suits: 'Homes with WiFi 7 devices, or a system meant to last',
  },
]

export const DECO_MODES = [
  {
    title: 'Access Point mode',
    body: 'The ISP router keeps doing the routing and the Deco does the WiFi. One router, no double NAT \u2014 the usual set-up behind JioFiber, Airtel and most ISP routers.',
  },
  {
    title: 'Router mode',
    body: 'The Deco does the routing itself, with the ISP equipment in bridge mode. It gives the Deco app more control, and suits connections where the ISP allows bridge mode.',
  },
]

export const INSTALL_ONLY = {
  eyebrow: 'BOUGHT ONLINE?',
  headline: 'We install kits you already have.',
  body: `If you have bought a Deco or another mesh kit yourself, we place the units for your floors, set the right mode for your ISP router and hand over the app. Install-only: ${formatInstallOnly()}.`,
}

export const ISP_GUIDE = [
  {
    isp: 'Jio (JioFiber)',
    body: 'Keep the Jio router in place and run the mesh in Access Point mode behind it, so only the Jio router does the routing \u2014 no double NAT. The Jio router\u2019s own WiFi can be turned off so devices see one network.',
  },
  {
    isp: 'Kerala Vision',
    body: 'Either put the ONT in bridge mode so the mesh becomes the router \u2014 with any MAC binding on the connection handled \u2014 or keep the existing router and run the mesh in Access Point mode. Which suits depends on the equipment you have.',
  },
  {
    isp: 'Asianet',
    body: 'Usually the mesh runs in Access Point mode behind the Asianet router. Where the connection allows the mesh to log in directly, it can take over as the router instead.',
  },
  {
    isp: 'BSNL (FTTH)',
    body: 'The ONT or router may have come from a local franchise. The mesh can run in Access Point mode behind it, or as the router with the ONT in bridge mode and your connection login entered on the mesh.',
  },
  {
    isp: 'Airtel (Xstream)',
    body: 'Keep the Airtel router and run the mesh in Access Point mode behind it, with the Airtel WiFi switched off where that is possible, so there is one network name.',
  },
]

export const DOUBLE_NAT = {
  eyebrow: 'DOUBLE NAT, IN PLAIN ENGLISH',
  headline: 'Two routers in a row is one too many.',
  body: 'Your router gives every device a private address and translates it to the internet. Plug a second router in behind the first and that translation happens twice. Browsing mostly survives; video calls, games, remote camera viewing and some smart-home apps often do not. Setting the mesh up in Access Point mode \u2014 or putting the ISP equipment in bridge mode \u2014 leaves one router doing the job.',
  note: 'Settings vary by router model and by what your ISP allows.',
}

export const DIAGNOSE_STEPS = [
  {
    title: 'Beside the router',
    body: 'Run a speed test on your phone standing right next to the router.',
  },
  {
    title: 'In the weak room',
    body: 'Run the same test in the room where it is bad, ideally at the same time of day.',
  },
  {
    title: 'Slow in both?',
    body: 'It is the plan or the line. Talk to your ISP first \u2014 mesh will not fix it.',
  },
  {
    title: 'Fast beside the router, slow in the room?',
    body: 'It is the WiFi. That is what placement, an extender or mesh fixes.',
  },
]

export const EXTENDER_UPGRADE_CREDIT = MESH_FLAGS.EXTENDER_UPGRADE_CREDIT
  ? {
      eyebrow: 'ALREADY BOUGHT THE ONE-ROOM FIX?',
      headline: 'Upgrade to mesh later.',
      body: 'If the house outgrows the One-Room Fix, what you paid for it counts towards a mesh package.',
    }
  : null

/* -------------------------------------------------------------------------
 * District pages
 * ---------------------------------------------------------------------- */

export type MeshDistrict = {
  slug: string
  district: string
  metaTitle: string
  metaDescription: string
  heroImage: { src: string; alt: string; intent: string }
  hero: { eyebrow: string; headline: string; sub: string }
  whatsappMessage: string
  local: { eyebrow: string; headline: string; paragraphs: string[] }
  homes: { eyebrow: string; headline: string; items: { title: string; body: string }[] }
  towns: { eyebrow: string; headline: string; names: string[]; note: string }
  /** Which package tends to fit here, and why — shown above the package cards. */
  packagesNote: string
  howHere: { eyebrow: string; headline: string; steps: { title: string; body: string }[] }
  faqs: FAQ[]
  finalCta: { headline: string; sub: string }
  /** Towns for Service schema areaServed, alongside the district. */
  schemaTowns: string[]
}

const DEMO_LINE = MESH_FLAGS.DEMO_UNITS_AT_WORKSHOP
  ? ' There are mesh units at the workshop you can see before deciding.'
  : ''

export const meshDistricts: Record<string, MeshDistrict> = {
  kottayam: {
    slug: 'kottayam',
    district: 'Kottayam',
    metaTitle: 'Mesh WiFi Installation in Kottayam | ITSolute',
    metaDescription: `Mesh WiFi installed in Kottayam, Pala, Changanassery and Ettumanoor, from our Parthas Lane workshop. ${META_PRICE}.`,
    heroImage: {
      src: '/images/mesh-wifi/kottayam-home.jpg',
      alt: 'Two-storey Kottayam house with a tiled roof and a laterite compound wall, among tall trees',
      intent: 'A two-storey RCC house in Kottayam with a sit-out, late afternoon',
    },
    hero: {
      eyebrow: 'MESH WIFI \u00b7 KOTTAYAM',
      headline: 'Mesh WiFi installation in Kottayam',
      sub: `Walk in to our workshop on Parthas Lane, or message us from home \u2014 Kottayam town, Pala, Changanassery and Ettumanoor.${DEMO_LINE}`,
    },
    whatsappMessage: 'Hi ITSolute, I want mesh WiFi at my home in Kottayam.',
    local: {
      eyebrow: 'WHY KOTTAYAM IS EASY',
      headline: 'The workshop is down the road from your router.',
      paragraphs: [
        'ITSolute works out of a workshop on Parthas Lane, Kottayam 686001, and walk-ins are welcome. If you would rather talk it through in person than over WhatsApp \u2014 bring the floor plan, a photo of where the router sits, or just the question \u2014 you can.',
        'Kottayam houses are a mix. Older homes with thick walls and a long verandah sit next to newer two- and three-storey RCC houses, and both lose WiFi in different ways: the old house through the walls, the new one through the slabs. We see both, and plan for the one you have.',
        'Being close also means the small things are simple afterwards. A unit that needs moving when a room changes use, or a mode that needs resetting after the ISP swaps the router, is a short trip rather than a long one.',
      ],
    },
    homes: {
      eyebrow: 'HOMES WE SEE HERE',
      headline: 'Three Kottayam houses, three different fixes.',
      items: [
        {
          title: 'The new two-storey in town',
          body: 'Router by the front door, bedrooms upstairs at the back, an RCC slab in between. A unit near the stairs on each floor usually solves it.',
        },
        {
          title: 'The older house with thick walls',
          body: 'One floor, but walls that stop WiFi room by room. Units spread along the length of the house rather than up it.',
        },
        {
          title: 'The plot near Pala with an outbuilding',
          body: 'The main house is fine; the office or the outhouse across the yard is not. That is a separate unit, sometimes with a cable run, planned on its own.',
        },
      ],
    },
    towns: {
      eyebrow: 'WHERE WE GO',
      headline: 'Kottayam town and around.',
      names: ['Kottayam town', 'Pala', 'Changanassery', 'Ettumanoor'],
      note: 'Elsewhere in Kottayam district too \u2014 ask.',
    },
    packagesNote:
      'In Kottayam the newer two-storey town houses mostly land on the 3-unit package, one unit per floor and one on the stairs. Older single-floor houses with thick walls often manage with two, spaced along the house, and a plot with an office or outhouse across the yard adds a unit for that building.',
    howHere: {
      eyebrow: 'HOW IT WORKS IN KOTTAYAM',
      headline: 'Start whichever way suits you.',
      steps: [
        {
          title: 'Walk in, or message',
          body: 'Come to Parthas Lane, Monday to Saturday, or send a WhatsApp with the floors and the weak rooms.',
        },
        {
          title: 'We come to the house',
          body: 'We look at where the connection comes in and where each unit needs to go, and give you a written quote.',
        },
        {
          title: 'Set up and handed over',
          body: 'The kit is set up with your connection, and you get the network, the password and the app.',
        },
      ],
    },
    faqs: [
      {
        q: 'Can I walk in to talk about it?',
        a: 'Yes. The workshop is on Parthas Lane, Kottayam 686001, and walk-ins are welcome Monday to Saturday, 9 AM to 7 PM. Bring a photo of where your router sits and, if you have it, a rough floor plan \u2014 that is usually enough to tell you which package you are looking at.',
      },
      {
        q: 'Do you cover Pala, Changanassery and Ettumanoor?',
        a: 'Yes, along with Kottayam town and the rest of the district. Being based in Kottayam means these are the places we reach most easily.',
      },
      {
        q: 'My house is old with very thick walls. Will mesh work?',
        a: 'Yes, but it is planned differently. Thick walls stop WiFi room by room rather than floor by floor, so the units go along the house rather than up it. We decide how many when we see the walls.',
      },
      {
        q: 'Can you reach an outhouse or office across the yard?',
        a: 'Usually, with its own unit. If the gap is short and clear, a wireless link may do it; if not, a cable run to that building is more reliable. Either way it is planned separately from the main house and priced once we know the distance.',
      },
      {
        q: 'What if something needs changing later?',
        a: 'Message us. Moving a unit, adding one for a new room, or resetting the mode after your ISP changes the router are all short jobs, and from Kottayam they are short trips.',
      },
    ],
    finalCta: {
      headline: 'Bring the question to Parthas Lane.',
      sub: 'Or send it on WhatsApp. Either way, a written quote before anything is ordered.',
    },
    schemaTowns: ['Kottayam', 'Pala', 'Changanassery', 'Ettumanoor'],
  },

  ernakulam: {
    slug: 'ernakulam',
    district: 'Ernakulam',
    metaTitle: 'Mesh WiFi Installation in Kochi | ITSolute',
    metaDescription: `Mesh WiFi for Kochi flats and villas in Kakkanad, Edappally, Aluva and Tripunithura, placed for concrete walls. ${META_PRICE}.`,
    heroImage: {
      src: '/images/mesh-wifi/kochi-flat.jpg',
      alt: 'Living room and corridor of a Kochi flat, with a mesh WiFi unit on a console table',
      intent: 'The long corridor of a Kochi apartment, router visible at the far end by the door',
    },
    hero: {
      eyebrow: 'MESH WIFI \u00b7 KOCHI',
      headline: 'Mesh WiFi for Kochi flats and villas',
      sub: 'Concrete walls, long corridors and a router by the front door \u2014 the Kochi flat in one sentence. We place mesh for that, installed on a day you are home.',
    },
    whatsappMessage: 'Hi ITSolute, I want mesh WiFi at my home in Kochi.',
    local: {
      eyebrow: 'WHY KOCHI FLATS STRUGGLE',
      headline: 'The router is at one end. You live at the other.',
      paragraphs: [
        'In most Kochi apartments the fibre comes in by the front door, so the router lives there too. The bedrooms are down a corridor, through two or three concrete walls, and that is where the WiFi gives up.',
        'Flats here are built with concrete walls between rooms as well as between floors, which is harder on WiFi than the brick partitions many people imagine. A unit halfway down the corridor and one in the far bedroom is the usual answer, rather than a more powerful router in the same spot.',
        'Villas in the newer layouts are the other half of the work: two or three floors, a home office, and a family on video calls in different rooms at once.',
      ],
    },
    homes: {
      eyebrow: 'HOMES WE SEE HERE',
      headline: 'Flats, and the villas around them.',
      items: [
        {
          title: 'The 3BHK with a long corridor',
          body: 'Router by the door, bedrooms at the far end. Two or three units along the corridor, with nothing drilled or run through the walls.',
        },
        {
          title: 'The villa with a home office',
          body: 'Two floors and someone on video calls all day upstairs. A unit per floor, placed by the stairs, and cable between them where it can go.',
        },
        {
          title: 'The rented flat',
          body: 'Mesh needs no wiring and no holes, so it leaves with you when you move. The landlord\u2019s walls stay as they were.',
        },
      ],
    },
    towns: {
      eyebrow: 'WHERE WE GO',
      headline: 'Across Kochi.',
      names: ['Kakkanad', 'Edappally', 'Aluva', 'Tripunithura'],
      note: 'And the rest of Ernakulam district \u2014 ask.',
    },
    packagesNote:
      'Most Kochi flats fit the 2-unit or 3-unit package depending on how long the corridor is and how many concrete walls sit between the door and the far bedroom. Villas with a home office upstairs are usually 3-unit, with cable between floors if a route exists.',
    howHere: {
      eyebrow: 'HOW IT WORKS IN KOCHI',
      headline: 'Scheduled, so someone is home.',
      steps: [
        {
          title: 'Message us first',
          body: 'Send the flat or villa layout, a photo of the router and the rooms that are weak. We recommend the package and send a written quote from that.',
        },
        {
          title: 'Installation at a fixed time',
          body: 'Our workshop is in Kottayam, so Kochi installations are scheduled. We agree a time that suits you, including the gate and lift access in your building.',
        },
        {
          title: 'Set up in your flat',
          body: 'Units placed, set up with your connection, and handed over with the app.',
        },
      ],
    },
    faqs: [
      {
        q: 'Do I need to drill or run cables in my flat?',
        a: 'No. Mesh units talk to each other wirelessly and only need a power socket, so in most flats nothing is drilled or run. Cable between units is an option where a route already exists, not a requirement.',
      },
      {
        q: 'I rent. Can I take it with me when I move?',
        a: 'Yes. Mesh units unplug and go with you, and set up again in the next home. Nothing is fixed to the landlord\u2019s walls.',
      },
      {
        q: 'How does a Kochi installation work if you are in Kottayam?',
        a: 'The package and the quote are sorted on WhatsApp first; the installation is then scheduled. We agree a date and time with you in advance, so someone is home and building access is sorted. Kakkanad, Edappally, Aluva and Tripunithura are all covered.',
      },
      {
        q: 'My building\u2019s WiFi is crowded with neighbours. Does that matter?',
        a: 'It can, especially on the 2.4 GHz band, where dozens of neighbouring networks compete for the same channels. Mesh units use the 5 GHz band between themselves where they can, and placement matters more than power in a crowded building.',
      },
      {
        q: 'Will it work with the ISP my building uses?',
        a: 'Yes. Whether the building has JioFiber, Kerala Vision, Asianet, BSNL or Airtel, the mesh is usually set up in Access Point mode behind the ISP router you already have, so nothing changes on the ISP side.',
      },
    ],
    finalCta: {
      headline: 'Get the far bedroom online.',
      sub: 'Send us the layout on WhatsApp. We recommend a package, and schedule the installation for when you are home.',
    },
    schemaTowns: ['Kochi', 'Kakkanad', 'Edappally', 'Aluva', 'Tripunithura'],
  },

  alappuzha: {
    slug: 'alappuzha',
    district: 'Alappuzha',
    metaTitle: 'Mesh WiFi Installation in Alappuzha | ITSolute',
    metaDescription: `Mesh WiFi for long Alappuzha homes, outhouses and homestays in Cherthala, Kayamkulam, Mavelikara and Haripad. ${META_PRICE}.`,
    heroImage: {
      src: '/images/mesh-wifi/alappuzha-home.jpg',
      alt: 'Tiled-roof home on the bank of a backwater in Alappuzha, coconut palms along the water',
      intent:
        'A long single-storey house in Alappuzha with an outhouse beside it and coconut palms',
    },
    hero: {
      eyebrow: 'MESH WIFI \u00b7 ALAPPUZHA',
      headline: 'Mesh WiFi for Alappuzha homes, outhouses and homestays',
      sub: 'Long single-floor houses lose WiFi along their length, not up it. We place units end to end, reach the outhouse, and keep guests on their own network on selected models.',
    },
    whatsappMessage: 'Hi ITSolute, I want mesh WiFi at my home in Alappuzha.',
    local: {
      eyebrow: 'WHY ALAPPUZHA IS DIFFERENT',
      headline: 'Here the problem runs sideways.',
      paragraphs: [
        'Many Alappuzha homes are long and on one floor, with rooms one after another and an outhouse or a separate kitchen block beside them. There is no slab to get through, but there is distance and wall after wall, and the far end of the house ends up with nothing.',
        'That changes the plan. Instead of a unit per floor, the units go along the length of the house, each within reach of the one before. The outhouse is usually a unit of its own.',
        'Homestays add one more need: guests want good WiFi, and the family does not want guests on the same network as their own devices. On selected models a separate guest network does exactly that.',
      ],
    },
    homes: {
      eyebrow: 'HOMES WE SEE HERE',
      headline: 'Long, low and spread out.',
      items: [
        {
          title: 'The long single-floor house',
          body: 'Router at one end, bedrooms at the other. Two or three units spaced along the house usually covers it.',
        },
        {
          title: 'The house with an outhouse',
          body: 'A separate block for a kitchen, a store or a room for family. It gets its own unit, with a cable run where the gap is too far for a wireless link.',
        },
        {
          title: 'The homestay',
          body: 'Guest rooms need coverage too, and on selected models a separate guest network keeps visitors off the family\u2019s network.',
        },
      ],
    },
    towns: {
      eyebrow: 'WHERE WE GO',
      headline: 'Across Alappuzha district.',
      names: ['Alappuzha town', 'Cherthala', 'Kayamkulam', 'Mavelikara', 'Haripad'],
      note: 'Other parts of the district too \u2014 ask.',
    },
    packagesNote:
      'Long single-floor Alappuzha homes are usually a 2-unit or 3-unit job, decided by the length of the house rather than its floor area. An outhouse is normally a unit of its own, and homestays that want a separate guest network need a model that supports it.',
    howHere: {
      eyebrow: 'HOW IT WORKS IN ALAPPUZHA',
      headline: 'Measured along the house.',
      steps: [
        {
          title: 'Tell us the layout',
          body: 'A WhatsApp with the length of the house, where the router is, and whether there is an outhouse or guest rooms.',
        },
        {
          title: 'Placement along the house',
          body: 'We place units end to end, plan the outhouse separately and, for homestays, set up the guest network on selected models.',
        },
        {
          title: 'Handover',
          body: 'Family network and guest network explained, with the app handed to you.',
        },
      ],
    },
    faqs: [
      {
        q: 'My house is all on one floor. Do I still need mesh?',
        a: 'If it is long, often yes. A single-floor house loses WiFi along its length \u2014 distance and wall after wall \u2014 so the far rooms end up as weak as an upstairs bedroom would be. A small single-floor house with one weak room may only need the One-Room Fix.',
      },
      {
        q: 'Can mesh reach a separate outhouse?',
        a: 'Usually, with a unit of its own. If the outhouse is close with a clear line from the house, a wireless link may be enough; if it is further or blocked, a cable run is more reliable. That is planned and priced separately.',
      },
      {
        q: 'Can guests at my homestay have their own network?',
        a: 'On selected models, yes. A guest network gives visitors internet access while keeping them off the network your own phones, laptops and cameras use. We set it up and show you how to change its password between guests.',
      },
      {
        q: 'What happens to the WiFi in a power cut?',
        a: 'Mesh units need power like any router, so they go off in a cut and come back on their own when power returns. Tip: keep the router and mesh units on your inverter or UPS so WiFi stays up in power cuts.',
      },
      {
        q: 'Do you cover Cherthala, Kayamkulam, Mavelikara and Haripad?',
        a: 'Yes, along with Alappuzha town and the rest of the district. Installations are scheduled in advance.',
      },
    ],
    finalCta: {
      headline: 'WiFi from one end of the house to the other.',
      sub: 'Send us the layout on WhatsApp, outhouse and guest rooms included.',
    },
    schemaTowns: ['Alappuzha', 'Cherthala', 'Kayamkulam', 'Mavelikara', 'Haripad'],
  },

  pathanamthitta: {
    slug: 'pathanamthitta',
    district: 'Pathanamthitta',
    metaTitle: 'Mesh WiFi in Pathanamthitta & Thiruvalla | ITSolute',
    metaDescription: `Mesh WiFi for Thiruvalla, Adoor, Kozhencherry and Ranni homes, set up over WhatsApp for families abroad. ${META_PRICE}.`,
    heroImage: {
      src: '/images/mesh-wifi/pathanamthitta-home.jpg',
      alt: 'Large house with a gated driveway, wet after rain, in Pathanamthitta',
      intent: 'A large two-storey family house in Thiruvalla with closed windows, gate in front',
    },
    hero: {
      eyebrow: 'MESH WIFI \u00b7 PATHANAMTHITTA',
      headline: 'Mesh WiFi for Pathanamthitta and Thiruvalla homes',
      sub: 'Many homes here belong to families working abroad. We arrange everything over WhatsApp, set the WiFi up with whoever looks after the house, and hand the app to you on selected models.',
    },
    whatsappMessage: 'Hi ITSolute, I want mesh WiFi at our home in Pathanamthitta.',
    local: {
      eyebrow: 'HOMES RUN FROM ABROAD',
      headline: 'You are in Dubai. The router is in Thiruvalla.',
      paragraphs: [
        'A great many houses in Pathanamthitta and Thiruvalla are large family homes whose owners live and work abroad. Parents may live there, a caretaker may look in, and the family comes home for a few weeks a year.',
        'That shapes what WiFi needs to do. It has to reach every floor for whoever lives there, keep the cameras online, and let the owner see what is happening from wherever they are \u2014 on selected models, the mesh app shows which devices are connected and whether the network is up.',
        'It also shapes how the work is arranged. The decisions are made over WhatsApp with you; the installation is arranged with whoever is at the house.',
      ],
    },
    homes: {
      eyebrow: 'HOMES WE SEE HERE',
      headline: 'Big houses, often half empty.',
      items: [
        {
          title: 'Parents at home, children abroad',
          body: 'Two floors, video calls to the family every evening, and a router that does not reach the room the calls happen in.',
        },
        {
          title: 'The house with a caretaker',
          body: 'Empty most of the year, with cameras that need to stay online so the family can check in.',
        },
        {
          title: 'The house being got ready',
          body: 'The family is coming home for the season and wants the WiFi working on every floor before they land.',
        },
      ],
    },
    towns: {
      eyebrow: 'WHERE WE GO',
      headline: 'Across Pathanamthitta district.',
      names: ['Thiruvalla', 'Pathanamthitta town', 'Adoor', 'Kozhencherry', 'Ranni'],
      note: 'Other parts of the district too \u2014 ask.',
    },
    packagesNote:
      'The big family houses around Thiruvalla and Pathanamthitta are mostly 3-unit or villa jobs: two floors or more, cameras to keep online, and an owner abroad who wants the app. Tip: keep the router and mesh units on your inverter or UPS so WiFi stays up in power cuts.',
    howHere: {
      eyebrow: 'HOW IT WORKS FROM ABROAD',
      headline: 'All of it on WhatsApp.',
      steps: [
        {
          title: 'You message us from wherever you are',
          body: 'Tell us the floors, the weak rooms and who is at the house. Photos from them help.',
        },
        {
          title: 'You approve, we install',
          body: 'From the photos we send you the recommended package and a written quote. Once you approve, parents, a relative or a caretaker lets us in on the day.',
        },
        {
          title: 'The app comes to you',
          body: 'On selected models, the mesh app is set up so you can see the network from abroad, and the people at the house are shown the basics.',
        },
      ],
    },
    faqs: [
      {
        q: 'Can the whole thing be arranged while we are abroad?',
        a: 'Yes. You tell us what you need on WhatsApp, with photos from whoever is at the house, we send you a recommended package and a written quote, you approve it from wherever you are, and someone at the house lets us in for the installation. You do not need to be in Kerala for any of it.',
      },
      {
        q: 'Can I check the WiFi from abroad?',
        a: 'On selected models, yes. The mesh app shows whether the network is up and which devices are connected \u2014 useful for knowing whether the cameras are online. It depends on the model, so we confirm it before ordering.',
      },
      {
        q: 'Who holds the admin login?',
        a: 'You do. The system is set up in the owner\u2019s name and the admin access is handed to you. Whoever lives at the house can use the WiFi without being able to change the settings, unless you want them to.',
      },
      {
        q: 'What happens after a power cut when nobody is home?',
        a: 'Mesh units come back on by themselves when power returns, like any router. Tip: keep the router and mesh units on your inverter or UPS so WiFi stays up in power cuts.',
      },
      {
        q: 'Do you cover Thiruvalla, Adoor, Kozhencherry and Ranni?',
        a: 'Yes, along with Pathanamthitta town and the rest of the district. Installations are scheduled with whoever will be at the house.',
      },
    ],
    finalCta: {
      headline: 'Sort the WiFi before you fly home.',
      sub: 'Message us from wherever you are. We arrange the rest with whoever is at the house.',
    },
    schemaTowns: ['Pathanamthitta', 'Thiruvalla', 'Adoor', 'Kozhencherry', 'Ranni'],
  },
}

export function getMeshDistrict(slug: string): MeshDistrict | null {
  return meshDistricts[slug] ?? null
}

export function getAllMeshDistrictSlugs(): string[] {
  return Object.keys(meshDistricts)
}
