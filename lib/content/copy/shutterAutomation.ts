import {
  RectangleHorizontal,
  Settings,
  RadioTower,
  ShieldCheck,
  BatteryCharging,
  Store,
  Car,
  Ruler,
  Gauge,
  Hand,
  Smartphone,
} from 'lucide-react'
import type { FAQ } from '@/lib/content/faqs'
import type { EntranceProduct } from '@/lib/content/copy/entranceAutomation'
import { regionShutterPrices, SHUTTER_NO_PRICE_NOTE } from '@/lib/content/entrancePricing'

/**
 * Rolling shutter automation — motors fitted to new or existing rolling
 * shutters.
 *
 * Scope is narrow on purpose and the copy keeps it that way: ROLLING shutters
 * only. Not window shutters, not storm or hurricane shutters, not fire
 * shutters, not plantation shutters, not sectional garage doors. Those are
 * different products from different trades, and a page that blurs the line
 * buys enquiries we have to turn away.
 *
 * Nothing here publishes a price. All three slots in entrancePricing.ts are
 * empty, so every page renders SHUTTER_NO_PRICE_NOTE and emits no Offer
 * schema until a slot is filled.
 */

const PRICE_DISCLAIMER =
  'Installation is quoted after the free site survey, because it depends on the shutter and the site. Civil or structural work, if any is needed, is the customer’s scope. Warranty is the manufacturer’s and varies by brand.'

/** The two motor types, described once so every page says the same thing. */
export const SHUTTER_MOTOR_TYPES = [
  {
    title: 'Side motor',
    body: 'Mounts to the side of the shutter and drives the barrel from there. Common where there is little room above the shutter, and the usual answer on heavier or wider shutters.',
  },
  {
    title: 'Centre (tubular) motor',
    body: 'Sits inside the barrel the shutter rolls onto, so nothing is added beside the opening. Needs enough space above the shutter for the barrel it lives in.',
  },
]

/** What decides which motor — repeated as the honest answer to "which one?". */
export const SHUTTER_MOTOR_CHOICE =
  'Which one fits depends on the shutter’s width, its weight and the space above it. That is measured at the survey rather than decided from a photograph.'

export const shutterHub = {
  hero: {
    eyebrow: 'ROLLING SHUTTER AUTOMATION · KERALA',
    headline: 'Automatic Rolling Shutters & Shutter Automation in Kerala',
    sub: 'Motorise a new or existing rolling shutter — open it from a remote instead of lifting it. For shops, showrooms, warehouses, homes and garages across Kottayam, Ernakulam, Pathanamthitta and Alappuzha.',
    whatsappMessage: 'Hi ITSolute, I want to automate a rolling shutter.',
  },
  intro: {
    eyebrow: 'WHAT IT IS',
    headline: 'The same shutter, opened by a motor.',
    paragraphs: [
      'Shutter automation means fitting a motor to a rolling shutter so it opens and closes on a remote rather than by hand. The shutter itself does not change: the same slats, the same guides, the same opening. What changes is that nobody has to haul it up at eight in the morning and drag it down at nine at night.',
      'It works on new shutters and on ones already installed, in galvanised steel, aluminium or perforated grill, subject to the condition of the shutter — which is the first thing we check. A motorised rolling shutter is not a different product from the one you have; it is the one you have, with the lifting taken out.',
    ],
  },
  motors: {
    eyebrow: 'SIDE OR CENTRE MOTOR',
    headline: 'Two motor types, and the shutter decides.',
    body: SHUTTER_MOTOR_CHOICE,
  },
  who: {
    eyebrow: 'WHO IT’S FOR',
    headline: 'Anywhere a shutter gets opened every single day.',
    items: [
      'Shops and showrooms opening and closing twice a day, every day',
      'Warehouses and godowns with wide, heavy shutters',
      'Homes with a rolling shutter at the car porch',
      'Garages where the car waits outside while the shutter goes up',
    ],
  },
  products: {
    eyebrow: 'WHAT WE AUTOMATE',
    headline: 'Three jobs, depending on what you have.',
    items: [
      {
        title: 'Shop shutters',
        href: '/shutter-automation/shop-shutters',
        blurb: 'Wide shopfront shutters opened twice a day by whoever holds the key. Remotes for staff, and a closing routine that takes seconds.',
      },
      {
        title: 'Home & garage shutters',
        href: '/shutter-automation/home-garage-shutters',
        blurb: 'Car porches and garages, opened from inside the car. Safety sensors on selected models, and quiet enough not to wake the house.',
      },
      {
        title: 'Motorise an existing shutter',
        href: '/shutter-automation/motorise-existing-shutter',
        blurb: 'Keep the shutter you have. Five checks at the survey decide whether it is a straightforward retrofit or needs work first.',
      },
    ],
  },
  power: {
    eyebrow: 'POWER CUTS',
    headline: 'What happens when the power goes.',
    body: 'Most motors have a manual chain or lever so the shutter can be opened by hand, and that is the fallback worth knowing about before anything else. Some motors can also run from a shop or home inverter or UPS — whether yours can depends on the motor, so it is settled at the survey rather than assumed. We will tell you plainly which applies to the model you are quoted.',
  },
  together: {
    eyebrow: 'WORKS WITH YOUR ENTRANCE',
    headline: 'The shutter is rarely the only thing at the front.',
    body: 'A shop with an automatic shutter usually has a gate, cameras or both. Because we install all of it, the cabling and the power can be planned once rather than three times.',
    links: [
      { label: 'Gate automation', href: '/entrance-automation/automatic-gates', why: 'Automatic gates for the compound or the yard.' },
      { label: 'Video door phones', href: '/entrance-automation/video-door-phones', why: 'See who is at the door before opening it.' },
      { label: 'CCTV', href: '/cctv', why: 'Cameras covering the shutter and everything around it.' },
    ],
  },
  faqs: [
    {
      q: 'What does rolling shutter automation cost?',
      a: 'It is quoted after a free site survey, because the figure turns on things we have to see: the width and height of the shutter, how heavy it is, the slat type, which motor suits it, and how many remotes you want. Publishing one starting price would be misleading on most jobs, since a narrow home shutter and a wide shopfront are very different installations. The survey is free and the quote is fixed and written before anything is ordered.',
    },
    {
      q: 'Can the shutter still be opened in a power cut?',
      a: 'Most motors have a manual chain or lever, so the shutter opens by hand when there is no power — that is the fallback to ask about before anything else. Depending on the motor, it can also run from your shop or home inverter or UPS, which is worth deciding at installation rather than after a long cut. We tell you which applies to the specific model you are quoted, rather than promising it in general.',
    },
    {
      q: 'Can you motorise the shutter I already have?',
      a: 'Usually yes, and it is the cheaper route. What decides it is the shutter’s condition rather than its age: whether it runs freely in its guides by hand, whether the slats are sound, whether there is space above for the barrel, and whether there is power within a sensible run. Where something needs attention first we quote that separately from the motor, so you can see the two numbers and decide.',
    },
    {
      q: 'Is it remote control, or an app?',
      a: 'Remote control is standard on everything we fit. A wall push-button or key switch is available on selected setups, which shops often want so staff can open without carrying a remote. App and voice control are available on selected models, not all of them, so if either matters it needs to be settled before the model is chosen rather than after it is on the wall.',
    },
    {
      q: 'Is an automatic shutter noisy?',
      a: 'Quieter than hauling one up by hand, which is the comparison that matters, but not silent. A correctly sized motor on a shutter running freely in its guides makes a steady hum for the few seconds it travels. Noise usually means something else — a motor working against a shutter heavier than it was sized for, or guides that need cleaning — and both are avoidable at the survey.',
    },
    {
      q: 'What maintenance does it need?',
      a: 'The motor needs little; the shutter needs the same care it always did. Guides collect dust and grit, and a shutter that drags in its guides makes the motor work harder on every cycle. An AMC covers cleaning and checking the guides, the barrel and the mountings, testing any safety sensors fitted, and checking the manual override still works — which is the one nobody tests until they need it.',
    },
  ] as FAQ[],
}

/** Shared product-page scaffolding, filled per page below. */
function shutterPricing(key: Parameters<typeof regionShutterPrices>[0]) {
  return {
    eyebrow: 'PRICING',
    headline: 'Quoted after the survey.',
    rows: regionShutterPrices(key, 'kerala'),
    disclaimer: `${SHUTTER_NO_PRICE_NOTE} ${PRICE_DISCLAIMER}`,
  }
}

export const shutterProducts: Record<string, EntranceProduct> = {
  'shop-shutters': {
    slug: 'shop-shutters',
    contactService: 'shutter-automation',
    metaTitle: 'Automatic Shop Shutters in Kerala — Motorised',
    metaDescription:
      'Automatic shop shutter installation across Kerala. Electric shutters for shops and showrooms, opened on a remote. Free site survey, quote in writing.',
    serviceName: 'Automatic Shop Shutter Installation',
    serviceType: 'Rolling Shutter Automation',
    priceLow: '',
    priceHigh: '',
    whatsappMessage: 'Hi ITSolute, I want an automatic shutter for my shop.',
    heroIntent:
      'Motorised rolling shutter opening at a Kerala shopfront in the morning, shopkeeper holding a remote',
    heroAlt: 'Automatic rolling shutter opening at a shopfront in Kerala',
    hero: {
      eyebrow: 'SHOP SHUTTERS · KERALA',
      headline: 'Automatic Shop Shutter Installation in Kerala',
      sub: 'Electric shutters for shops and showrooms — open on a remote in seconds instead of hauling a wide shutter up by hand twice a day. New or existing shutters.',
    },
    install: {
      eyebrow: 'WHAT WE INSTALL',
      headline: 'Built around how a shop actually opens and closes.',
      items: [
        {
          icon: Store,
          title: 'Wide shopfront shutters',
          body: 'Shopfront shutters are wider and heavier than anything at a house, which is usually why a side motor is the answer. Sized to the measured shutter rather than the opening.',
        },
        {
          icon: RadioTower,
          title: 'Remotes for staff',
          body: 'Remote control is standard. Extra remotes mean opening does not depend on one key-holder arriving, which is the thing most shops are actually buying.',
        },
        {
          icon: Hand,
          title: 'Wall button or key switch',
          body: 'Available on selected setups. Useful behind the counter so staff can close without carrying a remote, and harder to misplace than a handset.',
        },
        {
          icon: Settings,
          title: 'Grill and perforated shutters',
          body: 'Perforated and grill shutters can be motorised too, which keeps a display visible after closing. Subject to the shutter’s condition, checked at the survey.',
        },
      ],
    },
    who: {
      eyebrow: 'WHO IT’S FOR',
      headline: 'Shops where opening is a two-person job.',
      items: [
        'Shopfronts wide enough that lifting takes real effort',
        'Showrooms wanting a display visible behind a perforated shutter',
        'Businesses where staff arrive before the owner does',
        'Warehouses and godowns with shutters nobody enjoys operating',
      ],
    },
    why: {
      eyebrow: 'WHY ITSOLUTE',
      headline: 'The daily minutes are the point.',
      points: [
        {
          title: 'Opening stops depending on one person',
          body: 'With remotes issued to staff, the shop opens when the first person arrives rather than when the key-holder does. For most shops this is worth more than the convenience of not lifting.',
        },
        {
          title: 'Closing time is when strain happens',
          body: 'A heavy shutter pulled down at the end of a long day is where backs go. That is the cycle automation removes, and it is the one owners mention afterwards.',
        },
        {
          title: 'Sized for twice a day, every day',
          body: 'A shop shutter runs a predictable, relentless duty cycle. We size the motor for that rather than for the span, which is what separates one that lasts from one that labours.',
        },
        {
          title: 'Power cuts planned, not promised',
          body: 'Most motors have a manual chain or lever. Running from your shop inverter or UPS depends on the motor, and we tell you which applies to yours rather than claiming it in general.',
        },
      ],
    },
    process: {
      eyebrow: 'HOW IT GOES',
      headline: 'Measure the shutter, then choose the motor.',
      steps: [
        {
          index: '01',
          title: 'Free site survey',
          body: 'We measure width and height, judge the weight, check how the shutter runs in its guides by hand, look at the space above it and find where power is.',
        },
        {
          index: '02',
          title: 'Written quote',
          body: 'Side or centre motor, how many remotes, any wall button, and installation — itemised and fixed. Any shutter repair needed first is quoted separately.',
        },
        {
          index: '03',
          title: 'Installation',
          body: 'Motor fitted, limits set so the shutter stops exactly where it should, remotes paired, and the manual override tested before we leave.',
        },
        {
          index: '04',
          title: 'Handover',
          body: 'We show whoever opens the shop how to use it, how to work the manual override, and what to do if it stops mid-travel. Warranty paperwork handed over with it.',
        },
      ],
    },
    pricing: shutterPricing('shop-shutter'),
    amc: {
      eyebrow: 'AFTER INSTALLATION',
      headline: 'Two cycles a day, three hundred days a year.',
      body: 'Nothing we fit to a shop works to a more predictable schedule. The guides collect street dust, the slats take knocks, and a shutter dragging in its guides makes the motor absorb the difference on every cycle.',
      points: [
        'Guides cleaned and checked along their length',
        'Barrel, mountings and motor fixings re-tightened',
        'Limits re-set so the shutter still stops where it should',
        'Manual override tested — the part nobody checks until they need it',
        'Safety sensors tested where fitted',
      ],
    },
    faqs: [
      {
        q: 'How much does an automatic shop shutter cost?',
        a: 'It is quoted after a free site survey. A shopfront shutter varies more than most people expect — width and height, the weight of the slats, whether it is solid or perforated, which motor suits it, and how many remotes you need all move the figure. Publishing a single starting price would mislead on the majority of shops. The survey is free and the quote is fixed and in writing before anything is ordered.',
      },
      {
        q: 'Can staff open the shop without the owner?',
        a: 'That is usually the real reason shops automate. Remote control is standard and extra remotes can be issued, so opening does not wait for one key-holder to arrive. A wall push-button or key switch is available on selected setups, which some shops prefer because it cannot be left at home. Who holds what is worth deciding at the survey rather than afterwards.',
      },
      {
        q: 'Will it work on a perforated or grill shutter?',
        a: 'Usually, and it is a common request from showrooms that want the display visible after closing. What decides it is the same as for any shutter: width, weight, how freely it runs in its guides and the space above it. Perforated shutters are often lighter than solid ones, which can widen the motor options rather than narrow them. The condition of the shutter is checked at the survey.',
      },
      {
        q: 'What happens at closing time if the power is out?',
        a: 'Most motors have a manual chain or lever, so the shutter can be brought down by hand — which matters at a shop, since leaving it open is not an option. Depending on the motor it can also run from a shop inverter or UPS, and for a business that closes after dark that is worth settling at installation. We confirm which applies to the model you are quoted rather than promising it generally.',
      },
      {
        q: 'How long does installation take?',
        a: 'For a straightforward shop shutter it is usually a single visit once the motor has arrived, with the survey and the order ahead of it. What extends it is work the shutter needs first, or a power point that has to be brought to the motor position. Both are identified at the survey, so the timeline you are given accounts for them rather than discovering them on the day.',
      },
      {
        q: 'Do you offer AMC for shop shutters?',
        a: 'Yes, and for a shop it earns its place faster than for a house, simply because of how often the shutter runs. A visit covers cleaning and checking the guides, the barrel and the mountings, re-setting the limits, testing any safety sensors, and checking the manual override still works. It can be combined with your other ITSolute AMC under one contract.',
      },
    ],
    guides: [],
  },

  'home-garage-shutters': {
    slug: 'home-garage-shutters',
    contactService: 'shutter-automation',
    metaTitle: 'Automatic Rolling Shutter for Home & Garage',
    metaDescription:
      'Automatic rolling shutters for Kerala homes, garages and car porches. Open from the car on a remote. Free site survey, quote in writing.',
    serviceName: 'Automatic Rolling Shutter Installation for Homes and Garages',
    serviceType: 'Rolling Shutter Automation',
    priceLow: '',
    priceHigh: '',
    whatsappMessage: 'Hi ITSolute, I want an automatic rolling shutter for my home garage.',
    heroIntent:
      'Rolling shutter rising at a Kerala house car porch in the rain, car waiting with headlights on',
    heroAlt: 'Automatic rolling shutter opening at the car porch of a Kerala home',
    hero: {
      eyebrow: 'HOME & GARAGE · KERALA',
      headline: 'Automatic Rolling Shutters for Homes, Garages & Car Porches',
      sub: 'Open the garage from inside the car instead of getting out in the rain. Aluminium or galvanised rolling shutters, new or existing, motorised and quiet enough not to wake the house.',
    },
    install: {
      eyebrow: 'WHAT WE INSTALL',
      headline: 'Sized for a house, not a shopfront.',
      items: [
        {
          icon: Car,
          title: 'Car porch and garage shutters',
          body: 'The common case: a shutter across the porch or garage opening, operated from the driver’s seat. Usually lighter than a shopfront, which widens the motor options.',
        },
        {
          icon: RadioTower,
          title: 'Open from the car',
          body: 'Remote control is standard, with two in the kit. For most households this single feature is the whole purchase — nobody gets out in the rain again.',
        },
        {
          icon: ShieldCheck,
          title: 'Safety sensors — on selected models',
          body: 'Obstacle detection and auto-stop are available on selected models. Worth specifying where children or pets use the porch, and not something that can be added later.',
        },
        {
          icon: Smartphone,
          title: 'App and voice — on selected models',
          body: 'App control, and voice through Alexa or Google Home, are available on selected models. Not universal, so if you want either it decides the model.',
        },
      ],
    },
    who: {
      eyebrow: 'WHO IT’S FOR',
      headline: 'Houses where the shutter is between you and the rain.',
      items: [
        'Car porches where arriving home means stopping and getting out',
        'Garages used daily rather than for storage',
        'Households where a heavy shutter is awkward for some of the family',
        'Homes where children or pets use the porch and sensors matter',
      ],
    },
    why: {
      eyebrow: 'WHY ITSOLUTE',
      headline: 'The monsoon makes the case better than we can.',
      points: [
        {
          title: 'The rain argument',
          body: 'For four months a year, arriving home means getting out, lifting a wet shutter and getting back in soaked. That is the cycle this removes, and it is why most Kerala enquiries come between June and September.',
        },
        {
          title: 'Sensors where it matters',
          body: 'A porch is somewhere children play and pets wander. Obstacle detection and auto-stop are available on selected models, and we will say which ones rather than implying every motor has them.',
        },
        {
          title: 'Quiet enough for a house',
          body: 'A correctly sized motor on a shutter running freely is a steady hum for a few seconds. Noise almost always means an undersized motor or guides that need cleaning, both avoidable at the survey.',
        },
        {
          title: 'The manual override explained',
          body: 'Most motors have a manual chain or lever. We show whoever is at home how to use it, because the person who needs it during a cut is rarely the person who watched it installed.',
        },
      ],
    },
    process: {
      eyebrow: 'HOW IT GOES',
      headline: 'Survey, specify, fit, show you how.',
      steps: [
        {
          index: '01',
          title: 'Free site survey',
          body: 'We measure the shutter, judge its weight, check how it runs by hand, look at the space above it, and ask who in the house will use it.',
        },
        {
          index: '02',
          title: 'Written quote',
          body: 'Motor type, remotes, and whether safety sensors or app control are wanted — with the model named so what it supports is on paper.',
        },
        {
          index: '03',
          title: 'Installation',
          body: 'Motor fitted, limits set, remotes paired, sensors aligned where specified, and the manual override tested.',
        },
        {
          index: '04',
          title: 'Handover',
          body: 'We show the household how it works, how to use the manual override, and how to change a remote battery before anyone needs to.',
        },
      ],
    },
    pricing: shutterPricing('home-garage-shutter'),
    amc: {
      eyebrow: 'AFTER INSTALLATION',
      headline: 'Less use than a shop, more weather.',
      body: 'A home shutter runs a fraction of the cycles a shop one does, so wear is slower. What it gets instead is weather: a porch shutter takes driving rain down one face and sits in damp air for months.',
      points: [
        'Guides cleaned and checked for grit and corrosion',
        'Mountings and motor fixings checked after a monsoon',
        'Limits re-set so the shutter still seats properly',
        'Safety sensors tested where fitted',
        'Manual override tested and demonstrated again',
      ],
    },
    faqs: [
      {
        q: 'Can I open it without getting out of the car?',
        a: 'Yes — that is the point of it, and remote control is standard with two remotes in the kit. One lives in the car and one in the house, which is the arrangement most households settle on. For anyone wanting to open it from inside the house or from away, app control is available on selected models and needs specifying before the model is chosen.',
      },
      {
        q: 'Is it safe with children or pets around?',
        a: 'Obstacle detection and auto-stop are available on selected models, and if the porch is somewhere children play that should decide which model you buy rather than being an afterthought. These features cannot be added to a motor that does not support them. We will tell you which models in your quote have them rather than letting you assume all of them do.',
      },
      {
        q: 'Will it wake the house at night?',
        a: 'A correctly sized motor on a shutter that runs freely in its guides is a steady hum for a few seconds, which most households find unremarkable even late. Where a shutter is noisy it is usually a motor working against something heavier than it was sized for, or guides that have collected grit. Both are decided at the survey rather than discovered afterwards.',
      },
      {
        q: 'What if the power goes while the car is inside?',
        a: 'Most motors have a manual chain or lever, so the shutter can be raised by hand and the car can leave — we show the household how to use it at handover rather than leaving it in a manual. Depending on the motor it can also run from a home inverter or UPS, which is worth deciding at installation if your supply is unreliable. Which applies depends on the motor, and we say so for the model you are quoted.',
      },
      {
        q: 'Does it work on an aluminium shutter?',
        a: 'Yes. Aluminium, galvanised steel and perforated grill shutters can all be motorised, subject to the condition of the shutter itself, which is checked at the survey. Aluminium is often lighter, which can widen the motor options. What matters more than the material is whether the shutter runs freely in its guides when you operate it by hand.',
      },
      {
        q: 'Can you fit it to the shutter I already have?',
        a: 'Usually, and it is the cheaper route. We check five things: the width, the weight, the condition of the slats and guides, the space above the shutter for the barrel, and whether there is a power point within a sensible run. Where something needs attention first we quote it separately from the motor. There is more detail on our page about motorising an existing shutter.',
      },
    ],
    guides: [],
  },

  'motorise-existing-shutter': {
    slug: 'motorise-existing-shutter',
    contactService: 'shutter-automation',
    metaTitle: 'Motorise Your Existing Rolling Shutter in Kerala',
    metaDescription:
      'Convert a manual rolling shutter to automatic across Kerala. The five checks that decide whether yours is a straightforward retrofit. Free site survey.',
    serviceName: 'Rolling Shutter Motor Retrofit',
    serviceType: 'Rolling Shutter Automation',
    priceLow: '',
    priceHigh: '',
    whatsappMessage: 'Hi ITSolute, I want to motorise my existing rolling shutter.',
    heroIntent:
      'Technician fitting a side motor to an existing rolling shutter barrel at a Kerala shop',
    heroAlt: 'Side motor being fitted to an existing rolling shutter in Kerala',
    hero: {
      eyebrow: 'RETROFIT · KERALA',
      headline: 'Convert Your Manual Rolling Shutter to Automatic',
      sub: 'Keep the shutter you have and add an automatic shutter opener to it. Five checks at the survey decide whether it is a straightforward retrofit or needs work first — and we tell you which.',
    },
    install: {
      eyebrow: 'THE FIVE CHECKS',
      headline: 'What the survey is actually looking at.',
      items: [
        {
          icon: Ruler,
          title: '1. Width and 2. weight',
          body: 'Measured rather than estimated. Two shutters of the same width can differ substantially once slat gauge is accounted for, and the motor is sized from the real figure.',
        },
        {
          icon: Gauge,
          title: '3. Slat and guide condition',
          body: 'We operate the shutter by hand through its full travel. If it drags, binds or needs a shove at a point, a motor will fight that every cycle rather than fix it.',
        },
        {
          icon: RectangleHorizontal,
          title: '4. Space above the shutter',
          body: 'A centre motor lives inside the barrel and needs headroom for it. Where there is none, a side motor is the answer — which is why this check decides the motor type.',
        },
        {
          icon: BatteryCharging,
          title: '5. Power at the shutter',
          body: 'The motor needs a supply near it. An existing point is free to use; a run from elsewhere is work, and it is better known before the quote than after.',
        },
      ],
    },
    who: {
      eyebrow: 'WHO IT’S FOR',
      headline: 'Anyone with a shutter that works but is a chore.',
      items: [
        'Shops whose shutter is sound and simply heavy',
        'Homes with a porch shutter fitted years before anyone considered a motor',
        'Businesses changing hands where the shutter stays and the habits change',
        'Anyone quoted for a whole new shutter who suspects they do not need one',
      ],
    },
    why: {
      eyebrow: 'HOW WE WORK ON THIS',
      headline: 'We will tell you when it is not worth it.',
      points: [
        {
          title: 'Condition decides, not age',
          body: 'A twenty-year-old shutter running freely in sound guides is a better candidate than a five-year-old one that was never hung straight. Age is the thing people worry about and the thing that matters least.',
        },
        {
          title: 'Repairs quoted separately',
          body: 'Where the shutter needs work first, that is a separate line from the motor. One combined number hides which part you are actually paying for and whether the retrofit still makes sense.',
        },
        {
          title: 'Sometimes the answer is no',
          body: 'A shutter with badly damaged slats or guides beyond repair is not worth motorising, and we say so at the survey rather than after a deposit. It is rarer than people expect.',
        },
        {
          title: 'What is your scope, stated up front',
          body: 'A power point to the motor position, and any civil or structural work, are the customer’s to arrange. We identify both at the survey so nothing appears as a surprise at the end.',
        },
      ],
    },
    process: {
      eyebrow: 'HOW IT GOES',
      headline: 'The five checks, then an honest answer.',
      steps: [
        {
          index: '01',
          title: 'Send a photo first',
          body: 'A picture of the shutter and the space above it narrows things before anyone travels, and sometimes answers the motor-type question on its own.',
        },
        {
          index: '02',
          title: 'Free site survey',
          body: 'The five checks: width, weight, slat and guide condition, headroom, and power. We operate the shutter by hand as part of it.',
        },
        {
          index: '03',
          title: 'Written quote',
          body: 'The motor and installation, and separately anything the shutter needs first. You can see both numbers and decide.',
        },
        {
          index: '04',
          title: 'Fitting and handover',
          body: 'Motor fitted to the existing barrel, limits set, remotes paired, manual override tested and demonstrated.',
        },
      ],
    },
    pricing: shutterPricing('motorise-existing'),
    amc: {
      eyebrow: 'AFTER INSTALLATION',
      headline: 'An older shutter benefits most from a schedule.',
      body: 'A retrofitted shutter is, by definition, not new. The guides have years in them and the slats have taken knocks, and a motor applies force more consistently than a person does — which is good for you and demanding on the shutter.',
      points: [
        'Guides cleaned and checked along their full length',
        'Slat condition inspected where the motor loads it most',
        'Barrel and mountings re-tightened',
        'Limits re-set as the shutter settles',
        'Manual override tested',
      ],
    },
    faqs: [
      {
        q: 'Can any rolling shutter be motorised?',
        a: 'Most can, but not all, and the survey exists to tell you which yours is. The five things that decide it are width, weight, the condition of the slats and guides, the space above the shutter, and whether power can reach the motor position. A shutter that runs freely by hand through its full travel is almost always a good candidate. One that drags or binds needs that fixing first, because a motor will fight it rather than cure it.',
      },
      {
        q: 'How do I know if my shutter needs repair first?',
        a: 'Operate it by hand, slowly, the whole way up and down. If it runs smoothly, you are probably in good shape. If it catches at a point, pulls to one side, or needs a shove to get started, something is wrong in the guides or the slats and a motor will make it worse rather than better. We check this as part of the survey and quote any repair separately from the motor.',
      },
      {
        q: 'What do I need to arrange myself?',
        a: 'A power point near the motor position, and any civil or structural work if the installation needs it. Those are the customer’s scope and we identify them at the survey rather than at the end, so they are in your planning from the start. Everything else — the motor, fitting it to the existing barrel, limits, remotes and testing — is ours.',
      },
      {
        q: 'Will the motor fit if there is no space above the shutter?',
        a: 'Then it is a side motor rather than a centre one. A centre or tubular motor sits inside the barrel and needs headroom for it; a side motor mounts beside the shutter and drives the barrel from there, which is exactly why it exists. This is the check that most often decides the motor type, and it is the reason a photograph of the space above the shutter helps before anyone visits.',
      },
      {
        q: 'Is retrofitting cheaper than a new automatic shutter?',
        a: 'Nearly always, because you are buying a motor and its installation rather than a motor, a fabricated shutter and the installation of both. The variable is whatever the existing shutter needs first. That gets quoted separately precisely so you can see whether the retrofit still makes sense — occasionally the preparation is enough that a new shutter is the better buy, and you should be able to see that for yourself.',
      },
      {
        q: 'Will I lose the ability to open it by hand?',
        a: 'No. Most motors have a manual chain or lever, so the shutter can still be operated by hand when there is no power. That is a standard part of the installation rather than an upgrade, and we test it before leaving and show you how to use it. It is also the first thing an AMC visit re-checks, because it is the feature nobody tries until the day they need it.',
      },
    ],
    guides: [],
  },
}

export function getShutterProduct(slug: string): EntranceProduct | null {
  return shutterProducts[slug] ?? null
}

export function getAllShutterSlugs(): string[] {
  return Object.keys(shutterProducts)
}
