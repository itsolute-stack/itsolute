import { closeSync, openSync, readSync } from 'node:fs'
import path from 'node:path'

/**
 * Size of an image in /public, read from its header at build time, or null
 * when the file is not there (yet).
 *
 * Pages name their photos before the files exist. This is how they decide,
 * per build, whether to render the real photo (with its true width and height,
 * so the browser reserves the exact space and nothing shifts) or the styled
 * placeholder block. Dropping a file in /public is the only change needed.
 *
 * Reads JPEG and PNG headers only; anything else returns null.
 */
export type LocalImageSize = { width: number; height: number }

const cache = new Map<string, LocalImageSize | null>()

export function localImageSize(src: string): LocalImageSize | null {
  if (cache.has(src)) return cache.get(src)!
  let size: LocalImageSize | null = null
  try {
    const fd = openSync(path.join(process.cwd(), 'public', src.replace(/^\//, '')), 'r')
    try {
      const buf = Buffer.alloc(64 * 1024)
      const n = readSync(fd, buf, 0, buf.length, 0)
      size = parseSize(buf.subarray(0, n))
    } finally {
      closeSync(fd)
    }
  } catch {
    size = null
  }
  cache.set(src, size)
  return size
}

function parseSize(b: Buffer): LocalImageSize | null {
  // PNG: signature, then the IHDR chunk holds width and height.
  if (b.length >= 24 && b.readUInt32BE(0) === 0x89504e47) {
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) }
  }
  // JPEG: walk the segments to the first start-of-frame marker.
  if (b.length >= 4 && b[0] === 0xff && b[1] === 0xd8) {
    let i = 2
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) return null
      const marker = b[i + 1]
      const len = b.readUInt16BE(i + 2)
      const isSOF =
        marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc
      if (isSOF) return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) }
      i += 2 + len
    }
  }
  return null
}

/**
 * Hero image props for PageHero. When the file exists: its real size, and no
 * placeholder intent. When it is missing: the placeholder, described by
 * `intent` (or the alt text), so the hero never shows a broken image.
 */
export function heroImage(src: string, alt: string, intent?: string) {
  const size = localImageSize(src)
  return size
    ? { src, alt, width: size.width, height: size.height }
    : { src, alt, intent: intent ?? alt }
}

/** OpenGraph image list for a page, only when the file is actually in /public. */
export function ogImagesIfPresent(src: string, alt: string) {
  return localImageSize(src) ? [{ url: src, alt }] : undefined
}
