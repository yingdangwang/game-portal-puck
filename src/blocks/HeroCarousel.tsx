import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import {
  ratioToClassName,
  type AspectRatioId,
  type RadiusId,
  type ToneId,
} from '../fields/commonFields'
import { resolveAssetUrl } from '../utils/assets'

export interface HeroSlide {
  title: string
  subtitle: string
  tag: string
  ctaLabel: string
  ctaHref: string
  coverImage: string
}

export interface HeroCarouselProps {
  slides: HeroSlide[]
  aspectRatio: AspectRatioId
  autoPlay: 'yes' | 'no'
  radius: RadiusId
  tone: ToneId
}

export function HeroCarousel({
  slides,
  aspectRatio,
  autoPlay,
  radius,
  tone,
}: HeroCarouselProps) {
  const safeSlides =
    slides && slides.length > 0
      ? slides
      : [
          {
            title: '请添加轮播海报',
            subtitle: '在右侧属性装修面板中添加或编辑海报图文',
            tag: '焦点推荐',
            ctaLabel: '立即查看',
            ctaHref: '#',
            coverImage: 'assets/hero-mech.jpg',
          },
        ]

  const [activeIndex, setActiveIndex] = useState(0)
  const boundedIndex = activeIndex % safeSlides.length
  const activeSlide = safeSlides[boundedIndex]

  useEffect(() => {
    if (autoPlay !== 'yes' || safeSlides.length <= 1) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeSlides.length)
    }, 5500)
    return () => window.clearInterval(timer)
  }, [autoPlay, safeSlides.length])

  const style = { '--gp-radius': `${radius}px` } as CSSProperties

  return (
    <section
      className="gp-hero"
      data-tone={tone}
      style={style}
      aria-label="大图轮播海报"
    >
      <div className={`gp-hero-stage ${ratioToClassName(aspectRatio)}`}>
        <img
          className="gp-hero-img"
          src={resolveAssetUrl(activeSlide.coverImage)}
          alt={activeSlide.title}
        />
        <div className="gp-hero-scrim">
          <div className="gp-hero-content">
            {activeSlide.tag && (
              <span className="gp-hero-tag">{activeSlide.tag}</span>
            )}
            <h1 className="gp-hero-title">{activeSlide.title}</h1>
            {activeSlide.subtitle && (
              <p className="gp-hero-subtitle">{activeSlide.subtitle}</p>
            )}
            {activeSlide.ctaLabel && (
              <a
                className="gp-hero-cta"
                href={activeSlide.ctaHref || '#'}
                onClick={(e) => {
                  if (!activeSlide.ctaHref || activeSlide.ctaHref === '#') {
                    e.preventDefault()
                  }
                }}
              >
                <span>{activeSlide.ctaLabel}</span>
                <ArrowRight size={15} />
              </a>
            )}
          </div>
        </div>

        {safeSlides.length > 1 && (
          <>
            <div className="gp-hero-arrows">
              <button
                type="button"
                className="gp-hero-arrow"
                aria-label="上一张海报"
                onClick={() =>
                  setActiveIndex(
                    (prev) => (prev - 1 + safeSlides.length) % safeSlides.length,
                  )
                }
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                className="gp-hero-arrow"
                aria-label="下一张海报"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % safeSlides.length)
                }
              >
                <ChevronRight size={20} />
              </button>
            </div>
            <div className="gp-hero-dots" role="tablist" aria-label="切换海报">
              {safeSlides.map((slide, idx) => (
                <button
                  key={`${slide.title}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={idx === boundedIndex}
                  aria-label={`切换到第 ${idx + 1} 张海报`}
                  className={`gp-hero-dot ${idx === boundedIndex ? 'gp-hero-dot--active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
