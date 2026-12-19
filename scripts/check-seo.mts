/**
 * SEO + compliance check for the mesh WiFi routes.
 *
 *   npm run build && npm run start -- -p 3100   (in another terminal)
 *   npm run check:seo                           (or: node scripts/check-seo.mts http://localhost:3100)
 *
 * Checks the rendered pages, because that is what Google reads:
 *   - title under 60 characters, meta description under 155
 *   - exactly one <h1>, and a www canonical on indexable pages
 *   - indexable pages are in the sitemap; the landing page is noindex and not
 *   - no banned words in the visible text, title or description, with the
 *     brand-disclaimer sentence excluded
 *
 * Exits 1 on any failure. Node 24 runs this file directly (type stripping),
 * so it uses type annotations only — no enums or namespaces.
 */
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

const BASE = (process.argv[2] ?? 'http://localhost:3100').replace(/\/$/, '')
const SITE = 'https://www.itsolute.com'

const DISCLAIMER =
  'ITSolute is an independent IT company. Brand names belong to their owners; we are not affiliated with or endorsed by them.'

const BANNED =
  /\b(authori[sz]ed|certified|official|partner|dealer|No\.?\s?1|best|leading|top-rated|guarantee[ds]?|Zoho)\b|#1\b/gi

const TITLE_MAX = 60 // must be under
const META_MAX = 155 // must be under

const MESH_CHILDREN = [
  'tp-link-deco',
  'wifi-extender',
  'jio-fiber-mesh',
  'multi-floor-home',
  'dead-zone-fix',
]
const MESH_DISTRICTS = ['kottayam', 'ernakulam', 'alappuzha', 'pathanamthitta']

/** Every post in the home-wifi cluster, read from the content folder. */
function homeWifiPosts(): string[] {
  const dir = path.join(process.cwd(), 'content', 'blog')
  return readdirSync(dir)
    .filter((f) => f.endsWith('.mdx'))
    .filter((f) => /^cluster:\s*home-wifi\s*$/m.test(readFileSync(path.join(dir, f), 'utf8')))
    .map((f) => `/blog/${f.replace(/\.mdx$/, '')}`)
}

const INDEXABLE = [
  '/mesh-wifi',
  ...MESH_CHILDREN.map((s) => `/mesh-wifi/${s}`),
  ...MESH_DISTRICTS.map((s) => `/mesh-wifi/${s}`),
  ...homeWifiPosts(),
]

const LP_VARIANTS = [
  '/lp/mesh-wifi',
  ...MESH_DISTRICTS.map((d) => `/lp/mesh-wifi?d=${d}`),
  ...['deco', 'extender', 'jio', 'villa'].map((i) => `/lp/mesh-wifi?intent=${i}&d=pathanamthitta`),
]

function decode(s: string): string {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
}

function visibleText(html: string): string {
  return decode(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim()
}

function meta(html: string, re: RegExp): string | null {
  const m = html.match(re)
  return m ? decode(m[1]) : null
}

async function get(url: string): Promise<{ status: number; body: string }> {
  const res = await fetch(BASE + url, { redirect: 'manual' })
  return { status: res.status, body: await res.text() }
}

const failures: string[] = []
const fail = (route: string, msg: string): void => {
  failures.push(`${route}: ${msg}`)
}

async function checkPage(route: string, indexable: boolean, sitemap: string) {
  const { status, body } = await get(route)
  if (status !== 200) {
    fail(route, `HTTP ${status}`)
    return null
  }

  const title = meta(body, /<title>([\s\S]*?)<\/title>/)
  const desc = meta(body, /<meta name="description" content="([^"]*)"/)
  const robots = meta(body, /<meta name="robots" content="([^"]*)"/) ?? ''
  const canonical = meta(body, /<link rel="canonical" href="([^"]*)"/)
  const h1s = (body.match(/<h1[\s>]/g) ?? []).length

  if (!title) fail(route, 'no <title>')
  else if (title.length >= TITLE_MAX) fail(route, `title ${title.length} chars: "${title}"`)
  if (!desc) fail(route, 'no meta description')
  else if (desc.length >= META_MAX) fail(route, `meta description ${desc.length} chars`)
  if (h1s !== 1) fail(route, `${h1s} <h1> elements`)

  const pathOnly = route.split('?')[0]
  const inSitemap = sitemap.includes(`<loc>${SITE}${pathOnly}</loc>`)
  if (indexable) {
    if (canonical !== `${SITE}${pathOnly}`) fail(route, `canonical is ${canonical}`)
    if (/noindex/.test(robots)) fail(route, 'indexable page is noindex')
    if (!inSitemap) fail(route, 'missing from sitemap')
  } else {
    if (!/noindex/.test(robots) || !/nofollow/.test(robots)) fail(route, `robots is "${robots}"`)
    if (inSitemap) fail(route, 'landing page is in the sitemap')
  }

  const text = [title ?? '', desc ?? '', visibleText(body)].join(' ').split(DISCLAIMER).join(' ')
  const hits = [...new Set((text.match(BANNED) ?? []).map((w) => w.toLowerCase()))]
  if (hits.length) fail(route, `banned words: ${hits.join(', ')}`)

  return { title: title ?? '', titleLen: title?.length ?? 0, descLen: desc?.length ?? 0 }
}

async function main() {
  const { body: sitemap } = await get('/sitemap.xml')
  const rows: string[] = []
  for (const r of INDEXABLE) {
    const res = await checkPage(r, true, sitemap)
    if (res)
      rows.push(`  ${String(res.titleLen).padStart(2)}  ${String(res.descLen).padStart(3)}  ${r}`)
  }
  for (const r of LP_VARIANTS) {
    const res = await checkPage(r, false, sitemap)
    if (res)
      rows.push(`  ${String(res.titleLen).padStart(2)}  ${String(res.descLen).padStart(3)}  ${r}`)
  }

  console.log(`check-seo against ${BASE}\n  ttl desc route`)
  console.log(rows.join('\n'))
  if (failures.length) {
    console.error(`\n✗ ${failures.length} problem(s):\n  ${failures.join('\n  ')}`)
    process.exit(1)
  }
  console.log(
    `\n✓ ${INDEXABLE.length} indexable routes and ${LP_VARIANTS.length} landing-page variants pass`,
  )
}

main().catch((e) => {
  console.error(`check-seo could not run: ${e instanceof Error ? e.message : e}`)
  console.error(
    `Is the site running at ${BASE}? Build, then start it with: npm run start -- -p 3100`,
  )
  process.exit(1)
})
