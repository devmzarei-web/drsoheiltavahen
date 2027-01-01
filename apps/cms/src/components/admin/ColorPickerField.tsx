'use client'

import { useField } from '@payloadcms/ui'

type ColorPickerFieldProps = {
  path: string
  field: {
    label?: string
    required?: boolean
    admin?: {
      description?: string
    }
  }
}

export const ColorPickerField = ({ path, field }: ColorPickerFieldProps) => {
  const { value, setValue } = useField<string>({ path })

  const colorValue = value || '#000000'

  return (
    <div style={{ display: 'grid', gap: 8 }}>
      {field.label ? (
        <label style={{ fontSize: 13, fontWeight: 600 }}>
          {field.label}
          {field.required ? ' *' : ''}
        </label>
      ) : null}

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <input
          type="color"
          value={colorValue}
          onChange={(event) => setValue(event.target.value)}
          style={{
            width: 48,
            height: 42,
            padding: 0,
            border: '1px solid var(--theme-elevation-150)',
            borderRadius: 8,
            background: 'transparent',
            cursor: 'pointer',
          }}
        />

        <input
          type="text"
          value={value || ''}
          onChange={(event) => setValue(event.target.value)}
          placeholder="#b58a5f"
          dir="ltr"
          style={{
            width: '100%',
            height: 42,
            padding: '0 12px',
            border: '1px solid var(--theme-elevation-150)',
            borderRadius: 8,
            background: 'var(--theme-input-bg)',
            color: 'var(--theme-text)',
          }}
        />
      </div>

      {field.admin?.description ? (
        <p style={{ margin: 0, fontSize: 12, color: 'var(--theme-elevation-500)' }}>
          {field.admin.description}
        </p>
      ) : null}
    </div>
  )
}
