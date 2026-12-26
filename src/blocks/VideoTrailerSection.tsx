import { useState, type CSSProperties } from 'react'
import { ExternalLink, Play, X } from 'lucide-react'
import {
  ratioToClassName,
  type AspectRatioId,
  type ColumnsCount,
  type RadiusId,
  type ToneId,
} from '../fields/commonFields'
import { resolveAssetUrl } from '../utils/assets'

export interface VideoTrailerItem {
  title: string
  gameName: string
  duration: string
  viewsText: string
  videoUrl: string
  coverImage: string
}

export interface VideoTrailerSectionProps {
  title: string
  subtitle: string
  columns: ColumnsCount
  aspectRatio: AspectRatioId
  radius: RadiusId
  tone: ToneId
  videos: VideoTrailerItem[]
}

function getEmbedUrl(rawUrl: string): string | null {
  if (!rawUrl) return null
  try {
    const u = new URL(rawUrl)
    if (u.hostname.includes('youtube.com') && u.searchParams.get('v')) {
      return `https://www.youtube.com/embed/${u.searchParams.get('v')}?autoplay=1`
    }
    if (u.hostname === 'youtu.be' && u.pathname.length > 1) {
      return `https://www.youtube.com/embed${u.pathname}?autoplay=1`
    }
    if (u.hostname.includes('player.bilibili.com')) {
      return rawUrl
    }
  } catch {
    return null
  }
  return null
}

export function VideoTrailerSection({
  title,
  subtitle,
  columns,
  aspectRatio,
  radius,
  tone,
  videos,
}: VideoTrailerSectionProps) {
  const [activeVideo, setActiveVideo] = useState<VideoTrailerItem | null>(null)
  const style = { '--gp-radius': `${radius}px` } as CSSProperties
  const ratioClass = ratioToClassName(aspectRatio)
  const items = videos || []
  const embedUrl = activeVideo ? getEmbedUrl(activeVideo.videoUrl) : null

  return (
    <section className="gp-section" data-tone={tone} style={style}>
      <div className="gp-section-head">
        <div>
          <h2 className="gp-section-title">{title}</h2>
          {subtitle && <p className="gp-section-subtitle">{subtitle}</p>}
        </div>
        <span className="gp-section-count">{items.length} 支预告</span>
      </div>

      <div className={`gp-grid gp-cols-${columns || 3}`}>
        {items.map((video, idx) => (
          <button
            key={`${video.title}-${idx}`}
            type="button"
            className="gp-video-card"
            onClick={() => setActiveVideo(video)}
          >
            <div className={`gp-media ${ratioClass}`}>
              <img
                src={resolveAssetUrl(video.coverImage)}
                alt={video.title}
                loading="lazy"
              />
              <div className="gp-video-play-overlay">
                <span className="gp-video-play-circle">
                  <Play size={18} fill="currentColor" style={{ marginLeft: 2 }} />
                </span>
              </div>
              {video.duration && (
                <span className="gp-video-duration">{video.duration}</span>
              )}
            </div>
            <div className="gp-video-body">
              <h3 className="gp-video-title">{video.title}</h3>
              <div className="gp-video-sub">
                <span>{video.gameName}</span>
                <span>{video.viewsText}</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {activeVideo && (
        <div
          className="gp-video-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
        >
          <div className="gp-video-modal" onClick={(e) => e.stopPropagation()}>
            <div className="gp-video-modal-head">
              <h3 className="gp-video-modal-title">
                {activeVideo.gameName} · {activeVideo.title}
              </h3>
              <button
                type="button"
                className="gp-video-modal-close"
                aria-label="关闭视频预览"
                onClick={() => setActiveVideo(null)}
              >
                <X size={16} />
              </button>
            </div>
            <div className="gp-video-modal-stage">
              {embedUrl ? (
                <iframe
                  src={embedUrl}
                  title={activeVideo.title}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="gp-video-modal-fallback">
                  <img
                    src={resolveAssetUrl(activeVideo.coverImage)}
                    alt={activeVideo.title}
                  />
                  <div className="gp-video-modal-fallback-overlay">
                    <Play size={40} />
                    <div style={{ fontSize: 16, fontWeight: 700 }}>
                      实机预告片预览占位
                    </div>
                    <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.78)', maxWidth: 420 }}>
                      在右侧面板填入 YouTube 或 Bilibili 播放器嵌入链接后，即可在此直接播放实机视频。
                    </div>
                    {activeVideo.videoUrl && activeVideo.videoUrl !== '#' && (
                      <a
                        className="gp-hero-cta"
                        href={activeVideo.videoUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span>前往原视频链接</span>
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
