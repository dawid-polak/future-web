/**
 * Design tokens dla templatu `local-business`.
 * Typy: ./design-tokens.types.ts
 *
 * UWAGA: `fw generate` NADPISUJE ten plik dla każdego projektu.
 * Edycje tu zostaną zachowane TYLKO dopóki nie odpalisz `fw generate`.
 */

import type { DesignTokens } from './design-tokens.types'

const tokens: DesignTokens = {
  colors: {
    primary: 'blue',     // niebieski = zaufanie, default dla local-business
    accent: 'amber',     // ciepły akcent CTA
    neutral: 'slate',
  },
  typography: {
    fontHeading: 'Manrope',
    fontBody: 'Inter',
    scale: 'modular-1.25',
  },
  radius: 'md',
  shadow: 'subtle',
  spacing: 'comfortable',
  mood: 'trustworthy',
}

export default tokens
