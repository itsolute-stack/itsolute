import {
  Sun,
  Home,
  Wind,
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
 * Scope is ROLLING shutters, and the market is residential: windows, car
 * porches and garages, balconies and sit-outs. Shops are secondary and come
 * last everywhere.
 *
 * Window rolling shutters ARE in scope — aluminium roller shutters over a
 * window, usually on a tubular motor. What stays out, because it is a
 * different product from a different trade: storm and hurricane shutters,
 * fire shutters, plantation (louvred) shutters, and sectional garage doors.
 * Blurring that line buys enquiries we have to turn away, so no page may
 * suggest any of them.
 *
 * Nothing here publishes a price. All three slots in entrancePricing.ts are
 * empty, so every page renders SHUTTER_NO_PRICE_NOTE and emits no Offer
 * schema until a slot is filled.
 */

export const SHUTTER_PRICE_DISCLAIMER =
  'Installation is quoted after the free site survey, because it depends on the shutter and the site. Civil or structural work, if any is needed, is the customer’s scope. Warranty is the manufacturer’s and varies by brand.'

/** The two motor types, described once so every page says the same thing. */
export const SHUTTER_MOTOR_TYPES = [
  {
    title: 'Centre (tubular) motor',
    body: 'Sits inside the barrel the shutter rolls onto, so nothing is added beside the opening. The normal choice for window and balcony shutters, where there is no room for anything bulky beside the frame.',
  },
  {
    title: 'Side motor',
    body: 'Mounts to the side of the shutter and drives the barrel from there. Used where there is little space above the shutter, and on the heavier porch, garage and shopfront shutters.',
  },
]

/** What decides which motor — repeated as the honest answer to "which one?". */
export const SHUTTER_MOTOR_CHOICE =
  'Which one fits depends on the shutter’s width, its weight and the space above it. Windows and balconies are usually tubular; a wide porch or garage shutter more often takes a side motor. That is measured at the survey rather than decided from a photograph.'

export const shutterHub = {
  hero: {
    eyebrow: 'ROLLING SHUTTER AUTOMATION · KERALA',
    headline:
      'Automatic Rolling Shutters for Homes in Kerala — Windows, Porches & Garages',
    sub: 'Close every window from one remote when the rain starts. Motorised rolling shutters for windows, car porches, garages, balconies and sit-outs across Kottayam, Ernakulam, Pathanamthitta and Alappuzha.',
    whatsappMessage: 'Hi ITSolute, I want automatic rolling shutters for my home.',
  },
  intro: {
    eyebrow: 'WHAT IT IS',
    headline: 'The same shutter, closed without getting up.',
    paragraphs: [
      'Shutter automation means fitting a motor to a rolling shutter so it opens and closes on a remote rather than by hand. Most of what we do is residential: aluminium roller shutters over windows, a shutter across the car porch, something that turns an open sit-out into a closed room at night.',
      'It works on new shutters and on ones already fitted, subject to the condition of the shutter — which is the first thing we check. A motorised rolling shutter is not a different product from the one you have; it is the one you have, with the lifting and the walking round the house taken out of it.',
    ],
  },
  motors: {
    eyebrow: 'TUBULAR OR SIDE MOTOR',
    headline: 'Two motor types, and the shutter decides.',
    body: SHUTTER_MOTOR_CHOICE,
  },
  reasons: {
    eyebrow: 'WHY HOMES FIT THEM',
    headline: 'Six reasons, and none of them is novelty.',
    items: [
      {
        title: 'Rain arrives faster than you can walk',
        body: 'A monsoon squall gets through open windows before anyone has reached the far end of the house. On selected models one button closes every shutter at once.',
      },
      {
        title: 'Afternoon heat on west-facing windows',
        body: 'A closed shutter keeps the sun off the glass rather than letting the room heat up and the fan fight it until evening.',
      },
      {
        title: 'Privacy without darkness',
        body: 'Perforated and vision shutters cut the view in without shutting out the light and air, which is the usual complaint about closing up a ground-floor room.',
      },
      {
        title: 'A house left empty',
        body: 'Shutters closed on a timer, on selected models, make an empty house look lived in — which matters for families abroad or away for a season.',
      },
      {
        title: 'Windows nobody can reach',
        body: 'Stairwell and high-level windows get left open because reaching them is a job. A motor makes them the same as every other window.',
      },
      {
        title: 'Shutters that got too heavy',
        body: 'A porch shutter that was manageable ten years ago is not manageable for everyone in the house now. This is the reason older parents most often give.',
      },
    ],
  },
  products: {
    eyebrow: 'WHAT WE AUTOMATE',
    headline: 'Start with whichever is annoying you most.',
    items: [
      {
        title: 'Window shutters',
        href: '/shutter-automation/window-shutters',
        blurb: 'Aluminium roller shutters over windows, on a remote. Security, rain and heat in one, and group control on selected models so the whole house closes at once.',
      },
      {
        title: 'Car porch & garage',
        href: '/shutter-automation/home-garage-shutters',
        blurb: 'The most common Kerala job: a porch shutter opened from the driver’s seat so nobody gets out in the rain.',
      },
      {
        title: 'Balcony & sit-out',
        href: '/shutter-automation/balcony-sit-out-shutters',
        blurb: 'Turn an open sit-out into a secure, rain-proof room at night, with perforated shutters where you want to keep the air moving.',
      },
      {
        title: 'Motorise an existing shutter',
        href: '/shutter-automation/motorise-existing-shutter',
        blurb: 'Keep the shutter you have. Five checks at the survey decide whether it is a straightforward retrofit or needs work first.',
      },
    ],
  },
  shops: {
    eyebrow: 'ALSO FOR SHOPS & SMALL BUSINESSES',
    headline: 'The same motors, a heavier shutter.',
    body: 'Most of our shutter work is residential, but shopfronts, showrooms and godowns use the same motors on a larger scale — wide shutters opened and closed twice a day, with remotes so opening does not wait for one key-holder.',
    href: '/shutter-automation/shop-shutters',
    label: 'Automatic shop shutters',
  },
  power: {
    eyebrow: 'POWER CUTS',
    headline: 'What happens when the power goes.',
    body: 'Most motors have a manual override so the shutter can be worked by hand, and that is the fallback worth knowing about before anything else. Some motors can also run from a home inverter or UPS — whether yours can depends on the motor, so it is settled at the survey rather than assumed. We will tell you plainly which applies to the model you are quoted.',
  },
  together: {
    eyebrow: 'WORKS WITH THE REST OF THE HOUSE',
    headline: 'Shutters are rarely the only thing on the list.',
    body: 'A house getting shutters usually has a gate, a door phone or cameras in the same conversation. Because we install all of it, the cabling and the power get planned once rather than three times.',
    links: [
      { label: 'Gate automation', href: '/entrance-automation/automatic-gates', why: 'Automatic gates for the compound or the driveway.' },
      { label: 'Video door phones', href: '/entrance-automation/video-door-phones', why: 'See who is at the door before opening it.' },
      { label: 'CCTV', href: '/cctv', why: 'Cameras covering the house and the entrance.' },
    ],
  },
  faqs: [
    {
      q: 'What do automatic shutters cost for a house?',
      a: 'It is quoted after a free site survey, because the figure turns on things we have to see: how many openings, the width and height of each, whether they are new or existing shutters, and which motor suits them. A single window and a whole ground floor are very different jobs, so one starting price would mislead on most homes. The survey is free and the quote is fixed and in writing before anything is ordered.',
    },
    {
      q: 'Can I close every window with one button?',
      a: 'On selected models, yes — group control lets one remote close a room, a floor or the whole house at once, which is the feature people use most when rain comes in suddenly. It is not on every motor and cannot be added to one that does not support it, so if it matters, it needs settling before the model is chosen. Individual remote control is standard on everything we fit.',
    },
    {
      q: 'Will the shutters still work in a power cut?',
      a: 'Most motors have a manual override, so a shutter can be worked by hand when there is no power — that is the fallback to ask about before anything else. Depending on the motor it can also run from a home inverter or UPS, which is worth deciding at installation rather than after a long cut. We tell you which applies to the specific model you are quoted rather than promising it in general.',
    },
    {
      q: 'Can you fit shutters to windows in a finished house?',
      a: 'Usually, and most of our window work is exactly that. What the survey checks is the lintel space above each window, whether the shutter box can sit inside or outside the opening, and where power can come from. In a house still being built all three are easy to plan; in a finished one they decide what is practical, and we will tell you before quoting rather than after.',
    },
    {
      q: 'Are they secure enough to leave the house closed up?',
      a: 'A closed roller shutter over a window is a physical barrier and a visible one, which is most of the value — a house that looks shut and attended is a house that gets passed over. On selected models timers can open and close them on a schedule so an empty house does not look empty. We would not claim a shutter replaces a grille or an alarm; it works alongside them.',
    },
    {
      q: 'What maintenance do they need?',
      a: 'The motor needs little; the shutter needs the same care it always did. Guides collect dust and, near the coast, salt, and a shutter that drags in its guides makes the motor work harder on every cycle. An AMC covers cleaning and checking the guides, barrel and mountings, testing any sensors fitted, and checking the manual override still works — which is the one nobody tries until they need it.',
    },
  ] as FAQ[],
}

/** Shared product-page scaffolding, filled per page below. */
function shutterPricing(key: Parameters<typeof regionShutterPrices>[0]) {
  return {
    eyebrow: 'PRICING',
    headline: 'Quoted after the survey.',
    rows: regionShutterPrices(key, 'kerala'),
    disclaimer: `${SHUTTER_NO_PRICE_NOTE} ${SHUTTER_PRICE_DISCLAIMER}`,
  }
}

export const shutterProducts: Record<string, EntranceProduct> = {
  'window-shutters': {
    slug: 'window-shutters',
    contactService: 'shutter-automation',
    metaTitle: 'Automatic Window Shutters for Homes in Kerala',
    metaDescription:
      'Motorised aluminium window rolling shutters for Kerala homes — security, rain and heat in one, closed on a remote. Free site survey.',
    serviceName: 'Automatic Window Shutter Installation',
    serviceType: 'Rolling Shutter Automation',
    priceLow: '',
    priceHigh: '',
    whatsappMessage: 'Hi ITSolute, I want automatic window shutters for my home.',
    heroIntent:
      'Aluminium roller shutter coming down over a window of a Kerala home, remote in hand',
    heroAlt: 'Roller shutter half closed over a large living-room window of a Kerala home, rain outside',
    hero: {
      eyebrow: 'WINDOW SHUTTERS · KERALA',
      headline: 'Motorised Window Rolling Shutters for Kerala Homes',
      sub: 'Electric window roller shutters that handle security, rain and afternoon heat at once — and on selected models close every window in the house from one remote.',
    },
    install: {
      eyebrow: 'WHAT WE INSTALL',
      headline: 'One shutter, three problems solved.',
      items: [
        {
          icon: RectangleHorizontal,
          title: 'Aluminium window roller shutters',
          body: 'Rolled down over the window and into its guides. Supplied and fitted new, or motorised where you already have shutters and the shutter allows it.',
        },
        {
          icon: ShieldCheck,
          title: 'Security you can see',
          body: 'A closed shutter is a physical barrier and a visible one. It works alongside grilles and an alarm rather than replacing either, and a house that looks shut gets passed over.',
        },
        {
          icon: Sun,
          title: 'Rain and heat',
          body: 'Keeps a squall out of the room and the afternoon sun off west-facing glass, which is the difference between a room the fan can cool and one it cannot.',
        },
        {
          icon: RadioTower,
          title: 'One remote, every window',
          body: 'Remote control is standard per shutter. Group control — closing a room, a floor or the house at once — is available on selected models, along with timers and app or voice control.',
        },
      ],
    },
    who: {
      eyebrow: 'WHO IT’S FOR',
      headline: 'Houses where windows are a daily decision.',
      items: [
        'Homes where a sudden downpour means running round closing windows',
        'West-facing rooms that are unusable by four in the afternoon',
        'Ground-floor rooms where privacy means keeping the curtains shut',
        'Stairwell and high-level windows nobody can reach without a stool',
        'Houses left empty while the family is away or abroad',
      ],
    },
    why: {
      eyebrow: 'WHY ITSOLUTE',
      headline: 'The window decides what can be fitted.',
      points: [
        {
          title: 'Lintel space, measured',
          body: 'The shutter rolls into a box, and that box needs somewhere to sit. How much space there is above each window is the first thing we measure, because it decides whether the box goes inside or outside the opening.',
        },
        {
          title: 'Inside or outside mounting',
          body: 'Mounted inside the reveal the shutter is tidier and loses a little opening width; mounted outside it keeps the full window and is visible on the facade. We show you both at the survey rather than deciding for you.',
        },
        {
          title: 'Wiring planned per window',
          body: 'Every motorised window needs power at the box. In a house under construction that is trivial; in a finished one it is the thing that decides which windows are practical, and we say so before quoting.',
        },
        {
          title: 'Group control specified up front',
          body: 'Closing the whole house from one button is the feature people use most and the one that cannot be added later. If you want it, it decides the model before anything else does.',
        },
      ],
    },
    process: {
      eyebrow: 'HOW IT GOES',
      headline: 'Window by window, then a single quote.',
      steps: [
        {
          index: '01',
          title: 'Free site survey',
          body: 'We measure each window, check the lintel space above it, work out inside or outside mounting, and find where power can come from.',
        },
        {
          index: '02',
          title: 'Written quote',
          body: 'Per window, so you can see what each one costs and stage the work if you would rather do the west side first. Group control and timers listed where the model supports them.',
        },
        {
          index: '03',
          title: 'Installation',
          body: 'Boxes and guides fitted, motors set, limits adjusted so each shutter seats properly, remotes paired and any group paired together.',
        },
        {
          index: '04',
          title: 'Handover',
          body: 'We show the household the remotes, the group button where fitted, and the manual override on each shutter.',
        },
      ],
    },
    pricing: shutterPricing('window-shutter'),
    amc: {
      eyebrow: 'AFTER INSTALLATION',
      headline: 'Several shutters, all outdoors.',
      body: 'Window shutters sit in the weather and there are usually a lot of them. Guides collect dust, and near the coast salt, and a shutter dragging in its guides makes its motor work harder every time it runs.',
      points: [
        'Guides cleaned and checked on every shutter, not a sample',
        'Boxes and mountings checked after a monsoon',
        'Limits re-set so each shutter still seats fully',
        'Group pairing and timers re-checked on models that have them',
        'Manual override tested on each shutter',
      ],
    },
    faqs: [
      {
        q: 'What do automatic window shutters cost?',
        a: 'Quoted after a free site survey, and priced per window rather than as one lump, so you can see what each opening costs and stage the work if you want to. What moves it is the size of each window, whether the shutters are new or existing, which motor suits them, and whether you want group control. A single starting figure would be meaningless across a house with windows of five different sizes.',
      },
      {
        q: 'Can they fit windows in a house that is already built?',
        a: 'Usually, and most of our window work is retrofit. The survey checks three things per window: the lintel space above it for the shutter box, whether that box should sit inside the reveal or outside on the facade, and where power can reach it. Those decide what is practical. In a finished house the wiring is normally the constraint rather than the shutter itself, and we tell you which windows are straightforward before you commit.',
      },
      {
        q: 'Can I close all the windows with one button?',
        a: 'On selected models, yes. Group control lets one remote close a room, a floor or the whole house at once, and it is the feature people reach for when rain starts suddenly. It is not available on every motor and cannot be added to one that does not support it, so if it matters it needs deciding before the model is chosen. Individual remote control is standard on everything we fit.',
      },
      {
        q: 'Will they help with the afternoon heat?',
        a: 'Yes, and it is one of the better reasons to fit them on a west-facing room. A closed shutter stops the sun reaching the glass at all, which is different from a curtain, where the heat is already inside the room before the fabric does anything. It will not make the room cold, but it keeps it at a temperature a fan can work with rather than one it cannot.',
      },
      {
        q: 'Can they close on a timer while we are away?',
        a: 'On selected models, yes — timers open and close shutters on a schedule, so a house that is empty does not look empty. For families abroad or away for a season that is usually the point of the whole installation. App control, where the model supports it, lets you change the schedule from wherever you are. Both are model-dependent and worth settling at the survey.',
      },
      {
        q: 'How secure are they really?',
        a: 'A closed aluminium roller shutter is a physical barrier over the glass and a visible sign the house is shut up, and most of its value is that a house which looks attended gets passed over. We would not tell you it replaces a grille or an alarm, because it does not — it works alongside them. What it does better than either is combine that with keeping the rain and the heat out.',
      },
    ],
    guides: [],
  },

  'balcony-sit-out-shutters': {
    slug: 'balcony-sit-out-shutters',
    contactService: 'shutter-automation',
    metaTitle: 'Balcony & Sit-out Shutters in Kerala — Motorised',
    metaDescription:
      'Motorised shutters for Kerala balconies and sit-outs — a secure, rain-proof room at night, with perforated options that keep the air moving.',
    serviceName: 'Motorised Balcony and Sit-out Shutter Installation',
    serviceType: 'Rolling Shutter Automation',
    priceLow: '',
    priceHigh: '',
    whatsappMessage: 'Hi ITSolute, I want motorised shutters for my balcony or sit-out.',
    heroIntent:
      'Perforated roller shutter half-closed across the sit-out of a Kerala house in the evening',
    heroAlt: 'Perforated roller shutter half closed across the first-floor balcony of a Kerala home at night',
    hero: {
      eyebrow: 'BALCONY & SIT-OUT · KERALA',
      headline: 'Motorised Shutters for Balconies & Sit-outs',
      sub: 'Close an open sit-out into a secure, rain-proof room at night — and open it back up in the morning without carrying anything or lifting anything.',
    },
    install: {
      eyebrow: 'WHAT WE INSTALL',
      headline: 'An open room that closes when you want it to.',
      items: [
        {
          icon: Home,
          title: 'Across the opening',
          body: 'A roller shutter spanning the balcony or sit-out, running in guides down each side. Usually a tubular motor, since there is rarely room beside the opening for anything bulky.',
        },
        {
          icon: Wind,
          title: 'Perforated and vision shutters',
          body: 'Perforated slats keep air moving and light coming through while still closing the space off. On a Kerala sit-out that is usually the version people want, rather than a solid shutter.',
        },
        {
          icon: ShieldCheck,
          title: 'Closed up at night',
          body: 'An open sit-out is the easiest way into a ground-floor house. Closing it is the difference between furniture you leave out and furniture you carry in.',
        },
        {
          icon: RadioTower,
          title: 'One remote',
          body: 'Remote as standard. Where the house has window shutters too, group control on selected models closes the sit-out with everything else.',
        },
      ],
    },
    who: {
      eyebrow: 'WHO IT’S FOR',
      headline: 'Outdoor rooms that are only outdoor half the time.',
      items: [
        'Sit-outs where rain blows in and the furniture gets moved every monsoon',
        'Ground-floor balconies that nobody is comfortable leaving open overnight',
        'Apartments where the balcony is usable except when the wind picks up',
        'Houses where the sit-out is really a room, and is treated as one',
      ],
    },
    why: {
      eyebrow: 'WHY ITSOLUTE',
      headline: 'The span is what makes this different.',
      points: [
        {
          title: 'Wider than a window',
          body: 'A sit-out opening is usually far wider than a window, which changes the motor and sometimes means more than one shutter across the span. We measure rather than assume one will do.',
        },
        {
          title: 'Air matters more than it does elsewhere',
          body: 'A solid shutter turns a sit-out into a store room. Perforated and vision slats keep it a place people sit, and we will steer you there unless you specifically want it sealed.',
        },
        {
          title: 'Where the box goes',
          body: 'Balconies and sit-outs rarely have a convenient lintel. Where the shutter box can be mounted, and how it looks from the road, both get worked out at the survey.',
        },
        {
          title: 'Weather on an exposed face',
          body: 'A sit-out shutter takes driving rain down one face and sits in damp air for months. How it is sealed and where the cable enters decide whether that is uneventful.',
        },
      ],
    },
    process: {
      eyebrow: 'HOW IT GOES',
      headline: 'Measure the span, then the slat.',
      steps: [
        {
          index: '01',
          title: 'Free site survey',
          body: 'We measure the opening, work out whether it takes one shutter or more, find somewhere for the box, and check where power can come from.',
        },
        {
          index: '02',
          title: 'Written quote',
          body: 'Solid or perforated, how many shutters, the motor and installation — itemised and fixed before anything is ordered.',
        },
        {
          index: '03',
          title: 'Installation',
          body: 'Guides fixed down each side, box mounted, motor set, limits adjusted so the shutter seats cleanly at the bottom, remotes paired.',
        },
        {
          index: '04',
          title: 'Handover',
          body: 'We show you the remote, any group pairing with the rest of the house, and the manual override.',
        },
      ],
    },
    pricing: shutterPricing('balcony-shutter'),
    amc: {
      eyebrow: 'AFTER INSTALLATION',
      headline: 'The most exposed shutter on the house.',
      body: 'A sit-out shutter faces the weather more directly than a window one and spans more, so the guides take more and the motor carries more. It is the one worth having looked at on a schedule.',
      points: [
        'Guides cleaned along a longer run than a window shutter has',
        'Slats checked where wind loads them most',
        'Box, mountings and cable entry checked after the monsoon',
        'Limits re-set so the shutter still seats at the bottom',
        'Manual override tested',
      ],
    },
    faqs: [
      {
        q: 'Will a shutter make the sit-out dark and stuffy?',
        a: 'Not if you choose a perforated or vision shutter, which is what most people here want. The slats have openings that keep air moving and light coming through while still closing the space off physically. A solid shutter turns a sit-out into a store room, and we will say so rather than fitting one unless you specifically want the space sealed.',
      },
      {
        q: 'How wide an opening can you cover?',
        a: 'Wider than a window, and the span is the thing that changes the job. A single shutter covers a lot, but beyond a point the right answer is more than one across the opening — which is kinder to the motor and gives you the option of closing half. We measure the span at the survey and tell you which it is rather than quoting one shutter and discovering later.',
      },
      {
        q: 'Where does the shutter box go on a balcony?',
        a: 'That is the main question on a sit-out, because unlike a window there is rarely a lintel sitting ready for it. Depending on the structure it mounts under a beam, inside the opening, or on the face above it. How it looks from outside matters here more than it does on a window, so we go through the options with you at the survey rather than choosing on the day.',
      },
      {
        q: 'Can it close with the rest of the house?',
        a: 'On selected models, yes — group control can include the sit-out shutter with the window shutters, so one button closes everything when the rain starts. Remote control is standard regardless. If you are fitting window shutters at the same time it is worth specifying the group together, since it cannot be added to a motor that does not support it.',
      },
      {
        q: 'Will it stand up to the monsoon on an exposed side?',
        a: 'It should, and how it is installed decides that more than the product does. A sit-out shutter takes driving rain down one face for months, so the sealing, the mounting height and where the cable enters the box all get decided for the exposure rather than by habit. On a very exposed face we will say what we would do differently, and the service interval is worth agreeing with that in mind.',
      },
      {
        q: 'Can I still use the sit-out normally?',
        a: 'That is the point of it being motorised. The shutter is up and out of the way during the day, in its box above the opening, and the space is exactly what it was before. It comes down when you want it — at night, during a storm, or when the house is empty. The alternative most people are living with is carrying furniture in and out, which is the thing this replaces.',
      },
    ],
    guides: [],
  },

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
    heroAlt: 'Rolling shutter raised over a grocery shopfront on a Kerala street',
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
    metaTitle: 'Car Porch & Garage Shutters in Kerala — Automatic',
    metaDescription:
      'Motorised car porch and garage rolling shutters across Kerala. Open from the driver’s seat on a remote. Free site survey, quote in writing.',
    serviceName: 'Car Porch and Garage Shutter Automation',
    serviceType: 'Rolling Shutter Automation',
    priceLow: '',
    priceHigh: '',
    whatsappMessage: 'Hi ITSolute, I want an automatic rolling shutter for my home garage.',
    heroIntent:
      'Rolling shutter rising at a Kerala house car porch in the rain, car waiting with headlights on',
    heroAlt: 'Automatic rolling shutter raised at the garage of a Kerala home, a car on the wet driveway',
    hero: {
      eyebrow: 'CAR PORCH & GARAGE · KERALA',
      headline: 'Automatic Car Porch & Garage Rolling Shutters',
      sub: 'The car porch is the shutter most Kerala homes automate first — opened from the driver’s seat instead of getting out in the rain. New or existing shutters, quiet enough not to wake the house.',
    },
    install: {
      eyebrow: 'WHAT WE INSTALL',
      headline: 'The porch first, the garage second.',
      items: [
        {
          icon: Car,
          title: 'The car porch',
          body: 'The commonest shutter job in a Kerala home: a shutter across the porch, worked from the driver’s seat. Wide, but lighter than a shopfront, which widens the motor options.',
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
      'Motorise the window or car porch shutter you already have. The five checks that decide whether yours is a straightforward retrofit. Free site survey.',
    serviceName: 'Rolling Shutter Motor Retrofit',
    serviceType: 'Rolling Shutter Automation',
    priceLow: '',
    priceHigh: '',
    whatsappMessage: 'Hi ITSolute, I want to motorise my existing rolling shutter.',
    heroIntent:
      'Technician fitting a side motor to an existing rolling shutter barrel at a Kerala shop',
    heroAlt: 'Technician on a ladder fitting a motor to an existing rolling shutter',
    hero: {
      eyebrow: 'RETROFIT · KERALA',
      headline: 'Convert Your Manual Rolling Shutter to Automatic',
      sub: 'Keep the window or porch shutter you already have and add a motor to it. Five checks at the survey decide whether it is a straightforward retrofit or needs work first — and we tell you which.',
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
      headline: 'Homes with shutters that work but are a chore.',
      items: [
        'Car porch shutters fitted years before anyone considered a motor',
        'Window shutters that were always meant to be closed more than they are',
        'Houses where the shutter is sound and simply heavier than it used to be',
        'Anyone quoted for whole new shutters who suspects they do not need them',
        'Shops whose shutter is sound and simply heavy',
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
