/**
 * Mesh WiFi / whole-home WiFi — prices, packages and owner-confirmed facts.
 *
 * Single source of truth. No page, landing page, schema block or blog post
 * may type a mesh price or package fact itself: read it from here, so a
 * change is one edit and the whole site follows.
 *
 * RULES THIS FILE ENFORCES BY SHAPE
 *   - A price that is not confirmed is `null`, and every helper turns `null`
 *     into "Quoted from your photos". Never fill a slot with a guess.
 *   - A promise that is not confirmed is a flag defaulting to false (or null),
 *     and copy that depends on it renders only when it is on. Nothing behind
 *     a flag may appear anywhere while the flag is off.
 *   - The 3-unit package is a TP-Link Deco M4: WiFi 5 (AC1200). It is never
 *     described as WiFi 6. WiFi 6 / WiFi 7 exists only as the upgrade inside
 *     the villa package, on selected models, quoted from photos.
 *   - Extenders are priced as a range (the figure depends on the model) with
 *     a fixed installation charge; mesh kits as a single "from" price with
 *     installation "from". Everything else is quoted from photos.
 *   - No coverage figures. Mesh is sized by floors and walls at the survey;
 *     manufacturer square-foot claims assume open layouts and are not quoted.
 */

/** Prices include GST. Confirmed by the owner, same as every price on the site. */
export const MESH_PRICES_INCLUDE_GST = true

/** "Installation & configuration from ₹1,000". A floor, not a fixed fee. */
export const MESH_INSTALL_FROM = 1000

/** Extender installation: a fixed ₹1,000, not a floor. Confirmed by the owner. */
export const EXTENDER_INSTALL = 1000

/** Installing a kit the customer bought elsewhere. Not yet priced. */
export const MESH_INSTALL_ONLY_FROM: number | null = null

export type MeshPackageKey =
  | 'extender_dual_band'
  | 'extender_single_band'
  | 'mesh_2'
  | 'mesh_3'
  | 'mesh_villa'

export type MeshPackage = {
  key: MeshPackageKey
  name: string
  shortName: string
  /** Who this package suits, in one line. */
  bestFor: string
  /** Floors it is sized for; null where the survey decides. */
  floors: number | null
  /** Units in the kit; null where the survey decides. */
  units: number | null
  /** Kit price from, in rupees. null = "Quoted from your photos" (unless kitRange is set). */
  kitFrom: number | null
  /**
   * Kit price range [low, high] in rupees, when the price depends on the model.
   * Takes precedence over kitFrom. Shown as "₹1,500–₹2,000 incl. GST".
   */
  kitRange?: readonly [number, number]
  /** Installation from, in rupees. null = quoted from photos. */
  installFrom: number | null
  /** The installation figure is a fixed charge ("installation ₹1,000"), not a floor. */
  installFixed?: boolean
  /** Models we supply in this package. Shown as products we sell, not as an affiliation. */
  models: string[]
  includes: string[]
  highlight?: boolean
  /** WiFi generation as a customer reads it — never upgrade a package here. */
  wifiNote?: string
}

const STANDARD_INCLUDES = [
  'Each unit placed where your walls and floors need it',
  'Set up with your existing internet connection',
  'One network name across the house',
  'App handover on selected models, so you can manage it yourself',
]

export const MESH_PACKAGES: MeshPackage[] = [
  // The One-Room Fix: two extender options, both installed. Dual-band first.
  {
    key: 'extender_dual_band',
    name: 'Dual-Band Extender',
    shortName: 'Dual-band',
    bestFor: 'One weak room on the router’s floor, on 2.4 GHz and 5 GHz',
    floors: 1,
    units: 1,
    kitFrom: null,
    kitRange: [2000, 2900],
    installFrom: EXTENDER_INSTALL,
    installFixed: true,
    models: [],
    includes: [
      'A dual-band extender placed for the weak room',
      'Set up with your existing internet connection',
    ],
  },
  {
    key: 'extender_single_band',
    name: 'Single-Band Extender',
    shortName: 'Single-band',
    bestFor: 'One weak room on the router’s floor, on 2.4 GHz only',
    floors: 1,
    units: 1,
    kitFrom: null,
    kitRange: [1500, 2000],
    installFrom: EXTENDER_INSTALL,
    installFixed: true,
    models: [],
    includes: [
      'A single-band extender placed for the weak room',
      'Set up with your existing internet connection',
    ],
  },
  {
    key: 'mesh_2',
    name: '2-Unit Mesh',
    shortName: '2 units',
    bestFor: 'Single-floor homes up to about 1,500 sq ft',
    floors: 1,
    units: 2,
    kitFrom: null,
    installFrom: MESH_INSTALL_FROM,
    models: [],
    includes: STANDARD_INCLUDES,
  },
  {
    key: 'mesh_3',
    name: '3-Unit Mesh',
    shortName: '3 units',
    bestFor: 'Two-storey homes, or larger single-floor homes',
    floors: 2,
    units: 3,
    kitFrom: 12000,
    installFrom: MESH_INSTALL_FROM,
    models: ['TP-Link Deco M4'],
    includes: [
      'Each unit placed where your walls and floors need it',
      'Set up with your existing internet connection',
      'One network name across the house',
      'Deco app handover, so you can manage it yourself',
    ],
    highlight: true,
    wifiNote: 'WiFi 5 (AC1200)',
  },
  {
    key: 'mesh_villa',
    name: 'Large Home & Villa Mesh',
    shortName: 'Large home',
    bestFor: 'Three or more floors, or homes over 3,000 sq ft',
    floors: null,
    units: null,
    kitFrom: null,
    installFrom: MESH_INSTALL_FROM,
    models: [],
    includes: [
      ...STANDARD_INCLUDES,
      'Ethernet backhaul planned where cable can run, on selected models',
    ],
    wifiNote: 'WiFi 6 / WiFi 7 options on selected models, quoted from your photos',
  },
]

/** Priced add-ons. All unconfirmed, so all render as quoted from photos. */
export const MESH_ADD_ONS = {
  extraUnitFrom: null as number | null,
  ethernetBackhaulRunFrom: null as number | null,
  outdoorUnitFrom: null as number | null,
  siteSurveyFee: null as number | null,
  siteSurveyFreeRadiusKm: null as number | null,
}

/**
 * OWNER_CONFIRM flags. Each gates a promise that has not been confirmed.
 * Copy depending on one renders only when it is true (or non-null). Do not
 * flip one on without the owner saying the promise is true.
 */
export const MESH_FLAGS = {
  PAY_AFTER_INSTALL: false,
  SPEED_CHECK_EVERY_ROOM: false,
  USUALLY_ONE_VISIT: false,
  LABOUR_WARRANTY_MONTHS: null as number | null,
  DEMO_UNITS_AT_WORKSHOP: false,
  EXTENDER_UPGRADE_CREDIT: false,
}

export const MESH_NO_PRICE = 'Quoted from your photos'

/** The one-room answer: both extender options, dual-band first. */
export const EXTENDER_KEYS = ['extender_dual_band', 'extender_single_band'] as const
export const ONE_ROOM_NAME = 'One-Room Fix'
export const EXTENDER_NOTE =
  'Good for one weak room on the same floor. For upstairs or several rooms, mesh is the better fix.'

/** ₹12,000 — Indian digit grouping, matching every other price on the site. */
export function inr(n: number): string {
  return `\u20b9${n.toLocaleString('en-IN')}`
}

export const GST_SUFFIX = MESH_PRICES_INCLUDE_GST ? 'incl. GST' : '+ GST'

export function getMeshPackage(key: MeshPackageKey): MeshPackage {
  const pkg = MESH_PACKAGES.find((p) => p.key === key)
  if (!pkg) throw new Error(`Unknown mesh package: ${key}`)
  return pkg
}

/** "₹1,500–₹2,000" (en dash, no spaces). */
export function inrRange([low, high]: readonly [number, number]): string {
  return `${inr(low)}\u2013${inr(high)}`
}

/** True when the package has a published kit price (single or range). */
export function isPriced(pkg: MeshPackage): boolean {
  return pkg.kitRange !== undefined || pkg.kitFrom !== null
}

/**
 * Lowest and highest kit price, for Offer schema. max is null for a single
 * "from" price; the whole thing is null while the price is unconfirmed.
 */
export function kitPriceBounds(pkg: MeshPackage): { min: number; max: number | null } | null {
  if (pkg.kitRange) return { min: pkg.kitRange[0], max: pkg.kitRange[1] }
  if (pkg.kitFrom !== null) return { min: pkg.kitFrom, max: null }
  return null
}

/**
 * "from ₹12,000 incl. GST", "₹1,500–₹2,000 incl. GST", or "Quoted from your
 * photos" while the kit price is unconfirmed.
 */
export function formatPrice(pkg: MeshPackage): string {
  if (pkg.kitRange) return `${inrRange(pkg.kitRange)} ${GST_SUFFIX}`
  if (pkg.kitFrom === null) return MESH_NO_PRICE
  return `from ${inr(pkg.kitFrom)} ${GST_SUFFIX}`
}

/**
 * "installation & configuration from ₹1,000", "installation ₹1,000" for a
 * fixed charge, or null when the install price is unset.
 */
export function formatInstall(pkg: MeshPackage): string | null {
  if (pkg.installFrom === null) return null
  return pkg.installFixed
    ? `installation ${inr(pkg.installFrom)}`
    : `installation & configuration from ${inr(pkg.installFrom)}`
}

/**
 * Kit plus installation, in rupees — the lowest installed total. null unless
 * both halves are confirmed. Used for Offer schema, never displayed as a
 * single "all-in" price: the installation figure is a floor, not a fee.
 */
export function installedTotalFrom(pkg: MeshPackage): number | null {
  const bounds = kitPriceBounds(pkg)
  if (bounds === null || pkg.installFrom === null) return null
  return bounds.min + pkg.installFrom
}

/**
 * The price line for a package card and the landing-page price chip:
 * "Deco M4 3-unit kit ₹12,000 incl. GST + installation from ₹1,000", or for
 * an extender "₹1,500–₹2,000 incl. GST + installation ₹1,000".
 * Falls back to "Quoted from your photos" while the kit price is unconfirmed.
 */
export function packagePriceLine(pkg: MeshPackage): string {
  if (pkg.kitRange) {
    const install = formatInstall(pkg)
    return `${inrRange(pkg.kitRange)} ${GST_SUFFIX}${install ? ` + ${install}` : ''}`
  }
  if (pkg.kitFrom === null) return MESH_NO_PRICE
  const model = pkg.models[0]?.replace(/^TP-Link\s+/, '')
  const kit = model ? `${model} ${pkg.units}-unit kit` : `${pkg.name} kit`
  const install = pkg.installFrom === null ? '' : ` + installation from ${inr(pkg.installFrom)}`
  return `${kit} ${inr(pkg.kitFrom)} ${GST_SUFFIX}${install}`
}

/** Install-only price for a kit the customer already bought. */
export function formatInstallOnly(): string {
  return MESH_INSTALL_ONLY_FROM === null
    ? MESH_NO_PRICE
    : `from ${inr(MESH_INSTALL_ONLY_FROM)} ${GST_SUFFIX}`
}

/* -------------------------------------------------------------------------
 * Package picker — pure logic, shared by the landing page and any SEO page
 * that offers the same "which package?" check.
 * ---------------------------------------------------------------------- */

export type PickerFloors = '1' | '2' | '3+'
export type PickerSize = 'upto1500' | '1500to3000' | 'over3000'
export type PickerWeakArea = 'one_room' | 'upstairs' | 'several_rooms' | 'outside'

export type PickerAnswers = {
  floors: PickerFloors
  size: PickerSize
  weakArea: PickerWeakArea
}

export type PickerResult = {
  /** The package to lead with. */
  key: MeshPackageKey
  /**
   * Every package to show, in order. One entry for mesh; for one weak room,
   * both extender options with dual-band first.
   */
  options: MeshPackageKey[]
  /** Shown with the large-home result: cabling between units on selected models. */
  backhaulNote: boolean
  /** Shown when coverage is wanted outside: an outdoor / sit-out unit add-on. */
  outdoorNote: boolean
}

/**
 * Recommendation (owner rule, 2026-12-19):
 *   1. 3+ floors, or over 3,000 sq ft       -> Large Home & Villa, with the backhaul note
 *   2. Coverage needed outside / sit-out    -> 3-Unit Mesh, with the outdoor-unit note
 *   3. One weak room AND 1 floor AND
 *      up to 1,500 sq ft                    -> One-Room Fix: dual-band and
 *                                              single-band extenders, dual first
 *   4. 2 floors, or 1,500–3,000 sq ft       -> 3-Unit Mesh (even with one weak room)
 *   5. Otherwise (1 floor, up to 1,500)     -> 2-Unit Mesh
 * The outdoor note also shows on a Large Home result when outside was picked.
 * (Owner rule, revised 2026-12-19: "outside" alone no longer means Villa.)
 * The One-Room Fix is only for small single-floor homes: a bigger house with
 * one weak room today has the same walls and floors as one with several.
 */
export function recommendPackage(a: PickerAnswers): PickerResult {
  const outdoorNote = a.weakArea === 'outside'
  const one = (key: MeshPackageKey, backhaulNote = false): PickerResult => ({
    key,
    options: [key],
    backhaulNote,
    outdoorNote,
  })
  if (a.floors === '3+' || a.size === 'over3000') return one('mesh_villa', true)
  if (outdoorNote) return one('mesh_3')
  if (a.weakArea === 'one_room' && a.floors === '1' && a.size === 'upto1500') {
    return { key: EXTENDER_KEYS[0], options: [...EXTENDER_KEYS], backhaulNote: false, outdoorNote }
  }
  if (a.floors === '2' || a.size === '1500to3000') return one('mesh_3')
  return one('mesh_2')
}
