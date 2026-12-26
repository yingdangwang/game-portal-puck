import { FieldLabel } from '@puckeditor/core'

export type ToneId =
  | 'editorial-light'
  | 'obsidian-dark'
  | 'crimson-arcade'
  | 'emerald-tactics'
  | 'cobalt-esports'

interface ToneOption {
  id: ToneId
  label: string
  bg: string
  accent: string
}

export const TONE_OPTIONS: ToneOption[] = [
  { id: 'editorial-light', label: '明亮编辑风', bg: '#f7f6f2', accent: '#e04428' },
  { id: 'obsidian-dark', label: '曜石暗黑', bg: '#12151a', accent: '#f59e0b' },
  { id: 'crimson-arcade', label: '炽焰红橙', bg: '#fcf4f2', accent: '#dc2626' },
  { id: 'emerald-tactics', label: '翡翠战术', bg: '#f1f7f4', accent: '#0f766e' },
  { id: 'cobalt-esports', label: '深海钴蓝', bg: '#f1f5fb', accent: '#1d4ed8' },
]

interface ColorToneFieldProps {
  label: string
  value: ToneId
  onChange: (value: ToneId) => void
  readOnly?: boolean
}

export function ColorToneField({
  label,
  value,
  onChange,
  readOnly,
}: ColorToneFieldProps) {
  return (
    <FieldLabel label={label} readOnly={readOnly}>
      <div className="gp-tone-grid">
        {TONE_OPTIONS.map((tone) => {
          const active = value === tone.id
          return (
            <button
              key={tone.id}
              type="button"
              disabled={readOnly}
              className={`gp-tone-btn ${active ? 'gp-tone-btn--active' : ''}`}
              onClick={() => onChange(tone.id)}
              aria-pressed={active}
            >
              <span className="gp-tone-swatch" style={{ background: tone.bg }}>
                <span className="gp-tone-dot" style={{ background: tone.accent }} />
              </span>
              <span>{tone.label}</span>
            </button>
          )
        })}
      </div>
    </FieldLabel>
  )
}
