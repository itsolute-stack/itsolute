/**
 * Tests for lib/content/meshPricing.ts — prices, labels and the package picker.
 *
 *   npm run test:mesh
 *
 * Node 24 runs this directly (type stripping). Exits 1 on any failure.
 */
import * as m from '../lib/content/meshPricing.ts'
import type { PickerFloors, PickerSize, PickerWeakArea } from '../lib/content/meshPricing.ts'

let fail = 0
const eq = (name: string, got: unknown, want: unknown) => {
  const ok = JSON.stringify(got) === JSON.stringify(want)
  if (!ok) fail++
  console.log(
    `${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : `\n     got  ${JSON.stringify(got)}\n     want ${JSON.stringify(want)}`}`,
  )
}

/* ---------------------------- prices + labels ---------------------------- */

const p3 = m.getMeshPackage('mesh_3')
eq(
  'price line (chip + mesh_3 card)',
  m.packagePriceLine(p3),
  'Deco M4 3-unit kit ₹12,000 incl. GST + installation from ₹1,000',
)
eq('formatPrice mesh_3', m.formatPrice(p3), 'from ₹12,000 incl. GST')
eq('installed total mesh_3', m.installedTotalFrom(p3), 13000)
eq('formatInstall', m.formatInstall(p3), 'installation & configuration from ₹1,000')
// Extenders: price ranges, fixed installation, dual-band listed first
const dual = m.getMeshPackage('extender_dual_band')
const single = m.getMeshPackage('extender_single_band')
eq('dual-band line', m.packagePriceLine(dual), '₹2,000–₹2,900 incl. GST + installation ₹1,000')
eq('single-band line', m.packagePriceLine(single), '₹1,500–₹2,000 incl. GST + installation ₹1,000')
eq('formatPrice range', m.formatPrice(single), '₹1,500–₹2,000 incl. GST')
eq('extender install is fixed', m.formatInstall(dual), 'installation ₹1,000')
eq('schema bounds dual', m.kitPriceBounds(dual), { min: 2000, max: 2900 })
eq('schema bounds single', m.kitPriceBounds(single), { min: 1500, max: 2000 })
eq('schema bounds mesh_3 (single price)', m.kitPriceBounds(p3), { min: 12000, max: null })
eq('installed total single-band (low end)', m.installedTotalFrom(single), 2500)
eq('extenders dual first', m.EXTENDER_KEYS, ['extender_dual_band', 'extender_single_band'])
eq('both extenders priced', [m.isPriced(dual), m.isPriced(single)], [true, true])
eq(
  'extender note',
  m.EXTENDER_NOTE,
  'Good for one weak room on the same floor. For upstairs or several rooms, mesh is the better fix.',
)

for (const k of ['mesh_2', 'mesh_villa'] as const) {
  const p = m.getMeshPackage(k)
  eq(
    `${k}: null price -> "Quoted from your photos"`,
    [m.formatPrice(p), m.packagePriceLine(p), m.installedTotalFrom(p)],
    ['Quoted from your photos', 'Quoted from your photos', null],
  )
}
eq('install-only unset', m.formatInstallOnly(), 'Quoted from your photos')
eq('no "survey" in any package text', /survey/i.test(JSON.stringify(m.MESH_PACKAGES)), false)
eq('GST suffix', m.GST_SUFFIX, 'incl. GST')
eq('prices include GST', m.MESH_PRICES_INCLUDE_GST, true)
eq('villa package name', m.getMeshPackage('mesh_villa').name, 'Large Home & Villa Mesh')
eq('mesh_3 is WiFi 5, not 6', /WiFi 6/.test(JSON.stringify(p3)), false)
eq(
  'WiFi 6 only inside the large-home package',
  m.MESH_PACKAGES.filter((p) => /WiFi 6/.test(p.wifiNote ?? '')).map((p) => p.key),
  ['mesh_villa'],
)
eq(
  'only one highlight',
  m.MESH_PACKAGES.filter((p) => p.highlight).map((p) => p.key),
  ['mesh_3'],
)
eq(
  'all flags off',
  Object.values(m.MESH_FLAGS).every((v) => v === false || v === null),
  true,
)
eq(
  'all add-ons null',
  Object.values(m.MESH_ADD_ONS).every((v) => v === null),
  true,
)

/* --------------------------------- picker -------------------------------- */

const R = (floors: PickerFloors, size: PickerSize, weakArea: PickerWeakArea) =>
  m.recommendPackage({ floors, size, weakArea })

// One-Room Fix: only one room, 1 floor, up to 1,500
eq('one room, small single floor -> extender', R('1', 'upto1500', 'one_room'), {
  key: 'extender_dual_band',
  options: ['extender_dual_band', 'extender_single_band'],
  backhaulNote: false,
  outdoorNote: false,
})
eq('one room, 2 floors -> mesh_3', R('2', 'upto1500', 'one_room').key, 'mesh_3')
eq('one room, 1 floor 1500-3000 -> mesh_3', R('1', '1500to3000', 'one_room').key, 'mesh_3')

// Large Home & Villa: only 3+ floors or over 3,000
eq('3+ floors -> villa + backhaul', R('3+', 'upto1500', 'upstairs'), {
  key: 'mesh_villa',
  options: ['mesh_villa'],
  backhaulNote: true,
  outdoorNote: false,
})
eq('over 3000 -> villa', R('1', 'over3000', 'several_rooms').key, 'mesh_villa')
eq('one room, 3+ floors -> villa', R('3+', 'upto1500', 'one_room').key, 'mesh_villa')

// Outside / sit-out alone: mesh_3 with the outdoor note, never villa
eq('outside, small single floor -> mesh_3 + outdoor', R('1', 'upto1500', 'outside'), {
  key: 'mesh_3',
  options: ['mesh_3'],
  backhaulNote: false,
  outdoorNote: true,
})
eq('outside, 2 floors -> mesh_3 + outdoor', R('2', '1500to3000', 'outside'), {
  key: 'mesh_3',
  options: ['mesh_3'],
  backhaulNote: false,
  outdoorNote: true,
})
eq('outside, 3+ floors -> villa + outdoor', R('3+', 'upto1500', 'outside'), {
  key: 'mesh_villa',
  options: ['mesh_villa'],
  backhaulNote: true,
  outdoorNote: true,
})
eq('outside, over 3000 -> villa + outdoor', R('2', 'over3000', 'outside'), {
  key: 'mesh_villa',
  options: ['mesh_villa'],
  backhaulNote: true,
  outdoorNote: true,
})

eq('1 floor <=1500 several -> mesh_2', R('1', 'upto1500', 'several_rooms').key, 'mesh_2')
eq('2 floors -> mesh_3', R('2', 'upto1500', 'upstairs').key, 'mesh_3')
eq('1 floor 1500-3000 -> mesh_3', R('1', '1500to3000', 'several_rooms').key, 'mesh_3')

// Exhaustive: every rule holds across all 36 combinations
const FLOORS: PickerFloors[] = ['1', '2', '3+']
const SIZES: PickerSize[] = ['upto1500', '1500to3000', 'over3000']
const WEAK: PickerWeakArea[] = ['one_room', 'upstairs', 'several_rooms', 'outside']
let combos = 0
let bad = 0
const tally: Record<string, number> = {}
for (const f of FLOORS)
  for (const s of SIZES)
    for (const w of WEAK) {
      const r = R(f, s, w)
      m.getMeshPackage(r.key) // resolves to a real package
      combos++
      tally[r.key] = (tally[r.key] ?? 0) + 1
      const large = f === '3+' || s === 'over3000'
      const ext = w === 'one_room' && f === '1' && s === 'upto1500'
      const want = large
        ? 'mesh_villa'
        : w === 'outside'
          ? 'mesh_3'
          : ext
            ? 'extender_dual_band'
            : f === '2' || s === '1500to3000'
              ? 'mesh_3'
              : 'mesh_2'
      if (r.key !== want) bad++
      if (r.options[0] !== r.key) bad++
      if (r.options.length !== (ext && !large ? 2 : 1)) bad++
      if (r.outdoorNote !== (w === 'outside')) bad++
      if (r.backhaulNote !== large) bad++
    }
eq('36 combinations, every rule holds', [combos, bad], [36, 0])
eq('villa only for 3+ floors or over 3,000 (20 of 36)', tally.mesh_villa, 20)
eq('extenders exactly once', tally.extender_dual_band, 1)

console.log(fail ? `\n${fail} FAILED` : '\nall passed')
process.exit(fail ? 1 : 0)
