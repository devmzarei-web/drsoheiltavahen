import type { CSSProperties } from 'react'
import type { HomeSectionVisual } from '@/types/cms'

type SectionStyle = CSSProperties & Record<string, string | number | undefined>

export const getHomeSectionStyle = (section?: HomeSectionVisual): SectionStyle => {
  return {
    backgroundColor: section?.backgroundColor || undefined,
    color: section?.textColor || undefined,
    '--section-text': section?.textColor || 'var(--color-text)',
    '--section-muted': section?.mutedTextColor || 'var(--color-muted)',
    '--section-accent': section?.accentColor || 'var(--color-accent)',
    '--section-card': section?.cardBackgroundColor || 'var(--color-surface)',
    '--section-button': section?.buttonBackgroundColor || 'var(--color-button)',
    '--section-button-text': section?.buttonTextColor || 'var(--color-button-text)',
    '--section-border': section?.borderColor || 'var(--ui-border)',
  }
}
