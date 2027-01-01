import type { CSSProperties } from 'react'
import type { ThemeSettings } from '@/types/cms'

type ThemeStyle = CSSProperties & Record<string, string>

const fontMap = {
  iransansx: 'IRANSansX',
  yekanbakh: 'YekanBakh',
  vazirmatn: 'Vazirmatn',
  btitr: 'BTitr',
}

export const getThemeStyle = (theme?: ThemeSettings | null): ThemeStyle => {
  const colors = theme?.colors || {}
  const typography = theme?.typography || {}

  const background = colors.background || '#FAF9F5'
  const surface = colors.surface || '#F3EDE0'
  const text = colors.text || '#1C1816'
  const muted = colors.mutedText || '#6E6259'
  const accent = colors.accent || '#C5A880'
  const button = colors.button || '#1C1816'
  const buttonText = colors.buttonText || '#FAF9F5'

  return {
    '--color-primary': colors.primary || '#C5A880',
    '--color-primary-dark': colors.secondary || '#EADFC9',
    '--color-accent': accent,
    '--color-background': background,
    '--color-surface': surface,
    '--color-text': text,
    '--color-muted': muted,
    '--color-header-text': colors.headerText || '#FFFFFF',
    '--color-button': button,
    '--color-button-text': buttonText,
    '--color-energy': colors.energy || accent,
    '--color-energy-soft': colors.energySoft || surface,
    '--color-glow': colors.glow || 'rgba(197,168,128,0.22)',

    '--color-black': '#000000',
    '--color-soft-black': '#000000',
    '--color-cream': '#F8F5EE',
    '--color-beige': '#DBCFB6',
    '--color-sand': '#B5A58B',
    '--color-soft-muted': '#5E554A',

    '--ui-radius-sm': '1.15rem',
    '--ui-radius-md': '1.7rem',
    '--ui-radius-lg': '2.35rem',
    '--ui-border': 'rgba(0,0,0,0.08)',
    '--ui-border-light': 'rgba(255,255,255,0.34)',
    '--ui-shadow-soft': '0 18px 60px rgba(0,0,0,0.08)',
    '--ui-shadow-hover': '0 30px 100px rgba(0,0,0,0.16)',

    '--font-body': fontMap[typography.bodyFont || 'iransansx'],
    '--font-display': fontMap[typography.displayFont || 'yekanbakh'],
    '--font-accent': fontMap[typography.accentFont || 'yekanbakh'],
  }
}
