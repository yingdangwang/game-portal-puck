import type { CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import {
  ratioToClassName,
  type AspectRatioId,
  type RadiusId,
  type ToneId,
} from '../fields/commonFields'
import { resolveAssetUrl } from '../utils/assets'

export interface SplitBannerItem {
  eyebrow: string
  title: string
  description: string
  ctaLabel: string
  ctaHref: string
  coverImage: string
}

export interface SplitBannerSectionProps {
  columns: 2 | 3
  layout: 'overlay' | 'split'
  aspectRatio: AspectRatioId
  radius: RadiusId
  tone: ToneId
  banners: SplitBannerItem[]
}

export function SplitBannerSection({
  columns,
  layout,
  aspectRatio,
  radius,
  tone,
  banners,
}: SplitBannerSectionProps) {
  const style = { '--gp-radius': `${radius}px` } as CSSProperties
  const ratioClass = ratioToClassName(aspectRatio)
  const items = banners || []

  return (
    <section
      className="gp-section gp-section-flush"
      data-tone={tone}
      style={style}
      aria-label="分栏横幅推荐"
    >
      <div className={`gp-grid gp-cols-${columns || 2}`}>
        {items.map((banner, idx) =>
          layout === 'split' ? (
            <article key={`${banner.title}-${idx}`} className="gp-banner-split-card">
              <div className={`gp-media ${ratioClass}`}>
                <img
                  src={resolveAssetUrl(banner.coverImage)}
                  alt={banner.title}
                  loading="lazy"
                />
              </div>
              <div className="gp-banner-split-body">
                {banner.eyebrow && (
                  <span className="gp-banner-eyebrow">{banner.eyebrow}</span>
                )}
                <h3 className="gp-banner-title">{banner.title}</h3>
                {banner.description && (
                  <p className="gp-banner-desc">{banner.description}</p>
                )}
                {banner.ctaLabel && (
                  <a
                    className="gp-banner-cta"
                    href={banner.ctaHref || '#'}
                    onClick={(e) => {
                      if (!banner.ctaHref || banner.ctaHref === '#') {
                        e.preventDefault()
                      }
                    }}
                  >
                    <span>{banner.ctaLabel}</span>
                    <ArrowRight size={14} />
                  </a>
                )}
              </div>
            </article>
          ) : (
            <a
              key={`${banner.title}-${idx}`}
              className="gp-banner-overlay-card"
              href={banner.ctaHref || '#'}
              onClick={(e) => {
                if (!banner.ctaHref || banner.ctaHref === '#') {
                  e.preventDefault()
                }
              }}
            >
              <div className={`gp-media ${ratioClass}`}>
                <img
                  src={resolveAssetUrl(banner.coverImage)}
                  alt={banner.title}
                  loading="lazy"
                />
              </div>
              <div className="gp-banner-scrim">
                {banner.eyebrow && (
                  <span className="gp-banner-eyebrow">{banner.eyebrow}</span>
                )}
                <h3 className="gp-banner-title">{banner.title}</h3>
                {banner.description && (
                  <p className="gp-banner-desc">{banner.description}</p>
                )}
                {banner.ctaLabel && (
                  <span className="gp-banner-cta">
                    <span>{banner.ctaLabel}</span>
                    <ArrowRight size={14} />
                  </span>
                )}
              </div>
            </a>
          ),
        )}
      </div>
    </section>
  )
}
