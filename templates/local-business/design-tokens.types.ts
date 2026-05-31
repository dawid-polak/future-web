/**
 * Typy design tokens.
 * Plik osobny od `design-tokens.ts` żeby `fw generate` mógł bezpiecznie
 * nadpisywać `design-tokens.ts` bez utraty typów.
 */

export type Mood = 'trustworthy' | 'bold' | 'warm' | 'editorial' | 'playful' | 'minimal'

export interface DesignTokens {
  colors: {
    primary: string
    accent: string
    neutral: string
  }
  typography: {
    fontHeading: string
    fontBody: string
    scale: 'minor-third' | 'modular-1.25' | 'major-third' | 'perfect-fourth'
  }
  radius: 'none' | 'sm' | 'md' | 'lg' | 'full'
  shadow: 'none' | 'subtle' | 'medium' | 'strong'
  spacing: 'tight' | 'comfortable' | 'airy'
  mood: Mood
}
