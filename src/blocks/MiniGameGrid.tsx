import type { CSSProperties } from 'react'
import { Play, Star } from 'lucide-react'
import {
  ratioToClassName,
  type AspectRatioId,
  type ColumnsCount,
  type RadiusId,
  type ToneId,
} from '../fields/commonFields'
import { resolveAssetUrl } from '../utils/assets'

export interface MiniGameItem {
  name: string
  genre: string
  rating: string
  playersText: string
  badge: string
  summary: string
  coverImage: string
  playUrl: string
}

export interface MiniGameGridProps {
  title: string
  subtitle: string
  columns: ColumnsCount
  aspectRatio: AspectRatioId
  radius: RadiusId
  tone: ToneId
  games: MiniGameItem[]
}

export function MiniGameGrid({
  title,
  subtitle,
  columns,
  aspectRatio,
  radius,
  tone,
  games,
}: MiniGameGridProps) {
  const style = { '--gp-radius': `${radius}px` } as CSSProperties
  const colClass = `gp-cols-${columns || 4}`
  const ratioClass = ratioToClassName(aspectRatio)
  const items = games || []

  return (
    <section className="gp-section" data-tone={tone} style={style}>
      <div className="gp-section-head">
        <div>
          <h2 className="gp-section-title">{title}</h2>
          {subtitle && <p className="gp-section-subtitle">{subtitle}</p>}
        </div>
        <span className="gp-section-count">{items.length} 款作品</span>
      </div>

      <div className={`gp-grid ${colClass}`}>
        {items.map((game, idx) => (
          <article key={`${game.name}-${idx}`} className="gp-game-card">
            <div className={`gp-media ${ratioClass}`}>
              <img
                src={resolveAssetUrl(game.coverImage)}
                alt={game.name}
                loading="lazy"
              />
              {game.badge && <span className="gp-card-badge">{game.badge}</span>}
              {game.rating && (
                <span className="gp-card-rating">
                  <Star size={11} fill="currentColor" />
                  <span>{game.rating}</span>
                </span>
              )}
            </div>
            <div className="gp-game-body">
              <div className="gp-game-meta-row">
                <span className="gp-game-genre">{game.genre}</span>
              </div>
              <h3 className="gp-game-title">{game.name}</h3>
              {game.summary && <p className="gp-game-summary">{game.summary}</p>}
              <div className="gp-game-footer">
                <span className="gp-game-players">{game.playersText}</span>
                <a
                  className="gp-game-play-btn"
                  href={game.playUrl || '#'}
                  onClick={(e) => {
                    if (!game.playUrl || game.playUrl === '#') e.preventDefault()
                  }}
                >
                  <Play size={11} fill="currentColor" />
                  <span>开玩</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
