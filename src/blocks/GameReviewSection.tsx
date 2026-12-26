import type { CSSProperties } from 'react'
import { ThumbsDown, ThumbsUp } from 'lucide-react'
import {
  ratioToClassName,
  type AspectRatioId,
  type ColumnsCount,
  type RadiusId,
  type ToneId,
} from '../fields/commonFields'
import { resolveAssetUrl } from '../utils/assets'

export interface GameReviewItem {
  gameTitle: string
  score: string
  platform: string
  verdict: string
  pros: string
  cons: string
  reviewer: string
  coverImage: string
}

export interface GameReviewSectionProps {
  title: string
  subtitle: string
  layout: 'magazine' | 'grid'
  columns: ColumnsCount
  aspectRatio: AspectRatioId
  radius: RadiusId
  tone: ToneId
  reviews: GameReviewItem[]
}

export function GameReviewSection({
  title,
  subtitle,
  layout,
  columns,
  aspectRatio,
  radius,
  tone,
  reviews,
}: GameReviewSectionProps) {
  const style = { '--gp-radius': `${radius}px` } as CSSProperties
  const ratioClass = ratioToClassName(aspectRatio)
  const items = reviews || []

  return (
    <section className="gp-section" data-tone={tone} style={style}>
      <div className="gp-section-head">
        <div>
          <h2 className="gp-section-title">{title}</h2>
          {subtitle && <p className="gp-section-subtitle">{subtitle}</p>}
        </div>
        <span className="gp-section-count">{items.length} 篇深度评测</span>
      </div>

      <div
        className={
          layout === 'grid' ? `gp-grid gp-cols-${columns || 2}` : 'gp-review-list'
        }
      >
        {items.map((review, idx) => (
          <article
            key={`${review.gameTitle}-${idx}`}
            className={`gp-review-card ${layout === 'magazine' ? 'gp-review-card--magazine' : ''}`}
          >
            <div
              className={`gp-review-media ${layout === 'grid' ? `gp-media ${ratioClass}` : ''}`}
            >
              <img
                src={resolveAssetUrl(review.coverImage)}
                alt={review.gameTitle}
                loading="lazy"
              />
              <div className="gp-score-pill">
                <span className="gp-score-number">{review.score}</span>
                <span className="gp-score-label">综合评分</span>
              </div>
            </div>

            <div className="gp-review-body">
              <div className="gp-review-top">
                <span className="gp-review-platform">{review.platform}</span>
                <span className="gp-review-author">评测：{review.reviewer}</span>
              </div>
              <h3 className="gp-review-title">{review.gameTitle}</h3>
              <p className="gp-review-verdict">{review.verdict}</p>
              <div className="gp-review-points">
                <div className="gp-point-box gp-point-box--pro">
                  <div className="gp-point-heading">
                    <ThumbsUp size={12} />
                    <span>亮点优势</span>
                  </div>
                  <div>{review.pros}</div>
                </div>
                <div className="gp-point-box gp-point-box--con">
                  <div className="gp-point-heading">
                    <ThumbsDown size={12} />
                    <span>待改进</span>
                  </div>
                  <div>{review.cons}</div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
