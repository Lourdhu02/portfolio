import type { CSSProperties } from 'react'
import media from '@/content/media.json'
import type { Media as MediaSpec } from '@/content/projects'
import { withBase } from '@/lib/path'
import { Film } from './Film'

type Spec = (typeof media)[keyof typeof media]

const file = (key: string, suffix: string) => withBase(`/media/${key}-${suffix}`)

/**
 * A picture from public/media: AVIF, then WebP, at the widths the build made.
 * `sizes` tells the browser how wide the picture is laid out.
 */
export function Picture({
  item,
  sizes = '(min-width: 1280px) 60vw, 100vw',
  priority = false,
  className = '',
}: {
  item: MediaSpec
  sizes?: string
  priority?: boolean
  className?: string
}) {
  const spec: Spec = media[item.key]
  const srcset = (ext: string) => spec.widths.map((w) => `${file(item.key, `${w}.${ext}`)} ${w}w`).join(', ')
  const largest = spec.widths[spec.widths.length - 1]
  const scale = Math.min(largest, spec.width) / spec.width
  return (
    <picture className={className} style={{ '--ratio': `${spec.width} / ${spec.height}` } as CSSProperties}>
      <source type="image/avif" srcSet={srcset('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcset('webp')} sizes={sizes} />
      <img
        src={file(item.key, `${largest}.webp`)}
        width={Math.round(spec.width * scale)}
        height={Math.round(spec.height * scale)}
        alt={item.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
      />
    </picture>
  )
}

/** A picture or a film, with its caption. */
export function MediaFigure({ item, sizes, priority }: { item: MediaSpec; sizes?: string; priority?: boolean }) {
  const spec: Spec = media[item.key]
  return (
    <figure className="media">
      {spec.film ? (
        <Film
          mp4={file(item.key, 'mp4').replace('-mp4', '.mp4')}
          webm={file(item.key, 'webm').replace('-webm', '.webm')}
          poster={file(item.key, 'poster.webp')}
          width={spec.widths[0]}
          height={Math.round((spec.height * spec.widths[0]) / spec.width)}
          label={item.alt}
        />
      ) : (
        <Picture item={item} sizes={sizes} priority={priority} />
      )}
      {item.caption ? <figcaption className="caption">{item.caption}</figcaption> : null}
    </figure>
  )
}

/** The still that stands for a project where no caption is wanted. */
export function MediaStill({ item, sizes }: { item: MediaSpec; sizes?: string }) {
  const spec: Spec = media[item.key]
  if (spec.film) {
    return (
      <picture className="media-still">
        <img
          src={file(item.key, 'poster.webp')}
          width={spec.widths[0]}
          height={Math.round((spec.height * spec.widths[0]) / spec.width)}
          alt={item.alt}
          loading="lazy"
          decoding="async"
        />
      </picture>
    )
  }
  return <Picture item={item} sizes={sizes} className="media-still" />
}
