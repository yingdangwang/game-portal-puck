export interface GalleryAsset {
  url: string
  label: string
}

export const BUILT_IN_GALLERY: GalleryAsset[] = [
  { url: 'assets/hero-mech.jpg', label: '钢铁苍穹 · 机甲' },
  { url: 'assets/hero-fantasy.jpg', label: '云巅问剑 · 武侠' },
  { url: 'assets/game-racer.jpg', label: '赤沙狂飙 · 竞速' },
  { url: 'assets/game-tactics.jpg', label: '翡翠王座 · 战棋' },
  { url: 'assets/game-dungeon.jpg', label: '余烬地窟 · 肉鸽' },
  { url: 'assets/game-isle.jpg', label: '风车海湾 · 模拟' },
]

/**
 * Resolve relative asset URLs against the top-level document location so
 * images work inside Puck's sandboxed iframe, in <Render>, and on GitHub Pages subpaths.
 */
export function resolveAssetUrl(url: string | undefined): string {
  if (!url) return ''
  const trimmed = url.trim()
  if (
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('//')
  ) {
    return trimmed
  }
  try {
    const baseHref = (window.top || window).location.href
    return new URL(trimmed, baseHref).href
  } catch {
    return trimmed
  }
}

/**
 * Compress an uploaded image file to a JPEG Data URL via Canvas so
 * localStorage persistence stays well within browser quota limits.
 */
export function compressImageFile(
  file: File,
  maxWidth = 1200,
  quality = 0.82,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('读取图片文件失败'))
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : ''
      if (!result) {
        reject(new Error('图片数据为空'))
        return
      }
      const img = new Image()
      img.onerror = () => reject(new Error('无法解析图片内容'))
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1
        const targetWidth = Math.max(1, Math.round(img.width * scale))
        const targetHeight = Math.max(1, Math.round(img.height * scale))
        const canvas = document.createElement('canvas')
        canvas.width = targetWidth
        canvas.height = targetHeight
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve(result)
          return
        }
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight)
        try {
          resolve(canvas.toDataURL('image/jpeg', quality))
        } catch {
          resolve(result)
        }
      }
      img.src = result
    }
    reader.readAsDataURL(file)
  })
}
