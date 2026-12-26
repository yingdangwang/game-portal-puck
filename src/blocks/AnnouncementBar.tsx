import type { CSSProperties } from 'react'
import { ArrowRight, Gift, Megaphone, Sparkles, Wrench } from 'lucide-react'
import type { RadiusId, ToneId } from '../fields/commonFields'

export type NoticeType = 'event' | 'maintenance' | 'update' | 'gift'

export interface AnnouncementBarProps {
  noticeType: NoticeType
  badgeText: string
  message: string
  actionLabel: string
  actionHref: string
  density: 'compact' | 'standard'
  radius: RadiusId
  tone: ToneId
}

function NoticeIcon({ type }: { type: NoticeType }) {
  switch (type) {
    case 'maintenance':
      return <Wrench size={13} />
    case 'update':
      return <Sparkles size={13} />
    case 'gift':
      return <Gift size={13} />
    case 'event':
    default:
      return <Megaphone size={13} />
  }
}

export function AnnouncementBar({
  noticeType,
  badgeText,
  message,
  actionLabel,
  actionHref,
  density,
  radius,
  tone,
}: AnnouncementBarProps) {
  const style = { '--gp-radius': `${radius}px` } as CSSProperties

  return (
    <div
      className={`gp-announcement ${density === 'compact' ? 'gp-announcement--compact' : ''}`}
      data-tone={tone}
      style={style}
      role="region"
      aria-label="站点公告"
    >
      <div className="gp-announcement-left">
        <span className="gp-announcement-badge">
          <NoticeIcon type={noticeType} />
          <span>{badgeText || '公告'}</span>
        </span>
        <p className="gp-announcement-text">{message}</p>
      </div>
      {actionLabel && (
        <a
          className="gp-announcement-action"
          href={actionHref || '#'}
          onClick={(e) => {
            if (!actionHref || actionHref === '#') e.preventDefault()
          }}
        >
          <span>{actionLabel}</span>
          <ArrowRight size={13} />
        </a>
      )}
    </div>
  )
}
