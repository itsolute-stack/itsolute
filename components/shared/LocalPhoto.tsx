import Image from 'next/image'
import { PlaceholderImage } from '@/components/shared/PlaceholderImage'
import { localImageSize } from '@/lib/localImage'
import { cn } from '@/lib/utils'

/**
 * A photo from /public inside a page section (not a hero).
 *
 * If the file exists, it renders through next/image at its real width and
 * height, so the browser reserves the exact space and nothing shifts. If it
 * does not exist yet, it renders the styled placeholder in a frame of
 * `fallbackAspect`. Lazy-loaded: never use it for the first image on a page.
 */
type Props = {
  src: string
  alt: string
  sizes: string
  className?: string
  /** Placeholder shape while the file is missing, e.g. "aspect-[16/9]". */
  fallbackAspect: string
  /** Describes the photo that should replace the placeholder (dev chip). */
  intent?: string
}

export function LocalPhoto({ src, alt, sizes, className, fallbackAspect, intent }: Props) {
  const size = localImageSize(src)
  if (!size) {
    return (
      <PlaceholderImage
        src={undefined}
        alt={alt}
        intent={intent}
        width={1600}
        height={900}
        sizes={sizes}
        className={cn(fallbackAspect, 'w-full', className)}
      />
    )
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={size.width}
      height={size.height}
      sizes={sizes}
      className={cn('h-auto w-full object-cover', className)}
    />
  )
}
