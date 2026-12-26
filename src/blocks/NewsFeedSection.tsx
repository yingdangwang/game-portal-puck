import type { CSSProperties } from 'react'
import {
  ratioToClassName,
  type AspectRatioId,
  type ColumnsCount,
  type RadiusId,
  type ToneId,
} from '../fields/commonFields'
import { resolveAssetUrl } from '../utils/assets'

export interface NewsArticleItem {
  title: string
  category: string
  publishedAt: string
  author: string
  excerpt: string
  coverImage: string
}

export interface NewsFeedSectionProps {
  title: string
  subtitle: string
  layout: 'featured' | 'grid'
  columns: ColumnsCount
  aspectRatio: AspectRatioId
  radius: RadiusId
  tone: ToneId
  articles: NewsArticleItem[]
}

export function NewsFeedSection({
  title,
  subtitle,
  layout,
  columns,
  aspectRatio,
  radius,
  tone,
  articles,
}: NewsFeedSectionProps) {
  const style = { '--gp-radius': `${radius}px` } as CSSProperties
  const ratioClass = ratioToClassName(aspectRatio)
  const items = articles || []
  const [lead, ...rest] = items

  return (
    <section className="gp-section" data-tone={tone} style={style}>
      <div className="gp-section-head">
        <div>
          <h2 className="gp-section-title">{title}</h2>
          {subtitle && <p className="gp-section-subtitle">{subtitle}</p>}
        </div>
        <span className="gp-section-count">{items.length} 条资讯</span>
      </div>

      {layout === 'featured' && lead ? (
        <div className="gp-news-featured-layout">
          <article className="gp-news-lead">
            <div className={`gp-media ${ratioClass}`}>
              <img
                src={resolveAssetUrl(lead.coverImage)}
                alt={lead.title}
                loading="lazy"
              />
            </div>
            <div className="gp-news-lead-body">
              <div className="gp-news-meta">
                <span className="gp-news-cat">{lead.category}</span>
                <span>{lead.publishedAt}</span>
                <span>{lead.author}</span>
              </div>
              <h3 className="gp-news-title">{lead.title}</h3>
              <p className="gp-news-excerpt">{lead.excerpt}</p>
            </div>
          </article>

          <div className="gp-news-side-list">
            {rest.map((item, idx) => (
              <article key={`${item.title}-${idx}`} className="gp-news-side-item">
                <div className="gp-news-side-thumb gp-media gp-ratio-16-9">
                  <img
                    src={resolveAssetUrl(item.coverImage)}
                    alt={item.title}
                    loading="lazy"
                  />
                </div>
                <div>
                  <div className="gp-news-meta" style={{ marginBottom: 4 }}>
                    <span className="gp-news-cat">{item.category}</span>
                    <span>{item.publishedAt}</span>
                  </div>
                  <h3 className="gp-news-title" style={{ fontSize: 15 }}>
                    {item.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <div className={`gp-grid gp-cols-${columns || 3}`}>
          {items.map((item, idx) => (
            <article key={`${item.title}-${idx}`} className="gp-news-card">
              <div className={`gp-media ${ratioClass}`}>
                <img
                  src={resolveAssetUrl(item.coverImage)}
                  alt={item.title}
                  loading="lazy"
                />
              </div>
              <div className="gp-news-card-body">
                <div className="gp-news-meta">
                  <span className="gp-news-cat">{item.category}</span>
                  <span>{item.publishedAt}</span>
                </div>
                <h3 className="gp-news-title">{item.title}</h3>
                <p className="gp-news-excerpt">{item.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
