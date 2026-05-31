import tokens from './design-tokens'

/**
 * Nuxt UI konfiguracja czyta z `app.config.ts`.
 * Tu mapujemy nasze design tokens na opcje Nuxt UI.
 *
 * Override per projekt: `projects/<...>/01-design/tokens.ts` → spread tokens i wstaw tutaj.
 */
export default defineAppConfig({
  ui: {
    primary: tokens.colors.primary,
    gray: tokens.colors.neutral,
    button: {
      default: {
        size: 'md',
        color: 'primary',
        variant: 'solid',
      },
      rounded: tokens.radius === 'full' ? 'rounded-full' : tokens.radius === 'lg' ? 'rounded-lg' : 'rounded-md',
    },
  },
})
