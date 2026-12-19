import { existsSync } from 'node:fs'
import path from 'node:path'

/**
 * OpenGraph image for a page, only if the file is actually in /public.
 *
 * Pages declare their hero photo before it exists (it renders as a styled
 * placeholder meanwhile). Pointing og:image at a file that 404s gives a
 * broken link preview, so the slot stays empty until the photo lands — then
 * it fills itself on the next build, with no code change.
 */
export function ogImagesIfPresent(src: string, alt: string) {
  const onDisk = path.join(process.cwd(), 'public', src.replace(/^\//, ''))
  return existsSync(onDisk) ? [{ url: src, alt }] : undefined
}
