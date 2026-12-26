import type { CustomField, RadioField, SelectField } from '@puckeditor/core'
import { ColorToneField, type ToneId } from './ColorToneField'
import { ImageUploadField } from './ImageUploadField'

export type { ToneId }
export type AspectRatioId = '16:9' | '3:4' | '1:1' | '21:9'
export type RadiusId = 0 | 8 | 14 | 22
export type ColumnsCount = 2 | 3 | 4 | 5

export function ratioToClassName(ratio: AspectRatioId | undefined): string {
  switch (ratio) {
    case '3:4':
      return 'gp-ratio-3-4'
    case '1:1':
      return 'gp-ratio-1-1'
    case '21:9':
      return 'gp-ratio-21-9'
    case '16:9':
    default:
      return 'gp-ratio-16-9'
  }
}

export const toneField: CustomField<ToneId> = {
  type: 'custom',
  label: '模块色调',
  render: ({ value, onChange, readOnly, field }) => (
    <ColorToneField
      label={field.label || '模块色调'}
      value={(value || 'editorial-light') as ToneId}
      onChange={onChange}
      readOnly={readOnly}
    />
  ),
}

export const radiusField: SelectField = {
  type: 'select',
  label: '圆角大小',
  options: [
    { label: '直角利落 (0px)', value: 0 },
    { label: '微圆角 (8px)', value: 8 },
    { label: '标准圆角 (14px)', value: 14 },
    { label: '柔和胶囊 (22px)', value: 22 },
  ],
}

export const aspectRatioField: RadioField = {
  type: 'radio',
  label: '封面比例',
  options: [
    { label: '横版 16:9', value: '16:9' },
    { label: '竖版 3:4', value: '3:4' },
    { label: '方图 1:1', value: '1:1' },
  ],
}

export const bannerAspectRatioField: RadioField = {
  type: 'radio',
  label: '海报比例',
  options: [
    { label: '标准 16:9', value: '16:9' },
    { label: '超宽 21:9', value: '21:9' },
    { label: '竖版 3:4', value: '3:4' },
  ],
}

export const columnsField: SelectField = {
  type: 'select',
  label: '每行列数',
  options: [
    { label: '2 列', value: 2 },
    { label: '3 列', value: 3 },
    { label: '4 列', value: 4 },
    { label: '5 列', value: 5 },
  ],
}

export const compactColumnsField: RadioField = {
  type: 'radio',
  label: '每行列数',
  options: [
    { label: '2 列', value: 2 },
    { label: '3 列', value: 3 },
    { label: '4 列', value: 4 },
  ],
}

export function createImageField(label = '封面图'): CustomField<string> {
  return {
    type: 'custom',
    label,
    render: ({ name, value, onChange, readOnly, field }) => (
      <ImageUploadField
        name={name}
        label={field.label || label}
        value={value || ''}
        onChange={onChange}
        readOnly={readOnly}
      />
    ),
  }
}
