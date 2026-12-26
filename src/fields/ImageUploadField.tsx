import { useRef, useState } from 'react'
import { FieldLabel } from '@puckeditor/core'
import { ImagePlus, Trash2, Upload } from 'lucide-react'
import { BUILT_IN_GALLERY, compressImageFile, resolveAssetUrl } from '../utils/assets'

interface ImageUploadFieldProps {
  name: string
  label: string
  value: string
  onChange: (value: string) => void
  readOnly?: boolean
}

export function ImageUploadField({
  name,
  label,
  value,
  onChange,
  readOnly,
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [dragging, setDragging] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const handleFile = async (file: File | undefined) => {
    if (!file || readOnly) return
    if (!file.type.startsWith('image/')) {
      setErrorMsg('请选择 PNG / JPG / WebP 等图片文件')
      return
    }
    setErrorMsg(null)
    try {
      const dataUrl = await compressImageFile(file, 1200, 0.82)
      onChange(dataUrl)
    } catch {
      setErrorMsg('图片处理失败，请重试')
    }
  }

  const previewUrl = resolveAssetUrl(value)

  return (
    <FieldLabel label={label} readOnly={readOnly}>
      <div className="gp-img-field">
        <div
          className={`gp-img-preview-box ${dragging ? 'gp-img-preview-box--dragging' : ''}`}
          onClick={() => !readOnly && inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault()
            if (!readOnly) setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragging(false)
            void handleFile(e.dataTransfer.files?.[0])
          }}
          role="button"
          tabIndex={0}
          aria-label={`上传${label}`}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !readOnly) {
              e.preventDefault()
              inputRef.current?.click()
            }
          }}
        >
          {previewUrl ? (
            <img src={previewUrl} alt={label} />
          ) : (
            <div className="gp-img-preview-empty">
              <ImagePlus size={20} />
              <span>点击或拖入图片上传</span>
            </div>
          )}
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          name={`${name}-file`}
          hidden
          disabled={readOnly}
          onChange={(e) => {
            void handleFile(e.target.files?.[0])
            e.target.value = ''
          }}
        />

        <div className="gp-img-actions-row">
          <button
            type="button"
            className="gp-img-upload-btn"
            disabled={readOnly}
            onClick={() => inputRef.current?.click()}
          >
            <Upload size={13} />
            <span>上传本地图片</span>
          </button>
          {value && (
            <button
              type="button"
              className="gp-img-clear-btn"
              title="清除封面图"
              aria-label="清除封面图"
              disabled={readOnly}
              onClick={() => onChange('')}
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>

        <input
          type="text"
          className="gp-img-url-input"
          value={value?.startsWith('data:') ? '（已上传本地图片，可粘贴 URL 替换）' : value || ''}
          readOnly={readOnly}
          placeholder="或粘贴图片 URL（https://...）"
          onFocus={(e) => {
            if (value?.startsWith('data:')) {
              e.currentTarget.select()
            }
          }}
          onChange={(e) => {
            const next = e.target.value
            if (!next.startsWith('（已上传本地图片')) {
              onChange(next)
            }
          }}
        />

        {errorMsg && (
          <div style={{ fontSize: 11, color: '#dc2626', fontWeight: 600 }}>{errorMsg}</div>
        )}

        <div className="gp-img-gallery-label">内置素材快选</div>
        <div className="gp-img-gallery">
          {BUILT_IN_GALLERY.map((asset) => {
            const active = value === asset.url
            return (
              <button
                key={asset.url}
                type="button"
                className={`gp-img-thumb-btn ${active ? 'gp-img-thumb-btn--active' : ''}`}
                title={asset.label}
                aria-label={`选择${asset.label}`}
                disabled={readOnly}
                onClick={() => onChange(asset.url)}
              >
                <img src={resolveAssetUrl(asset.url)} alt={asset.label} />
              </button>
            )
          })}
        </div>
      </div>
    </FieldLabel>
  )
}
