# Template: `local-business`

Template Nuxt 3 dla lokalnych biznesów — wypożyczalnie, usługi lokalne, mała gastronomia, rekreacja.

## Dla kogo

| Typ biznesu | Przykłady |
|---|---|
| Wypożyczalnia sprzętu | sprzęt wodny, sportowy, narciarski |
| Usługi lokalne | warsztat, kosmetyczka, fryzjer, prawnik |
| Mała gastronomia | restauracja, kawiarnia, food truck |
| Rekreacja | sala zabaw, escape room, mini-golf |
| Turystyka | B&B, atrakcje lokalne, przewodnik |

## Co zawiera

### Komponenty (in `components/`)
- `Header.vue` — nawigacja główna z submenu support
- `Footer.vue` — kontakt, social, copyright
- `Hero.vue` — pełnoekranowy hero z CTA
- `ProductCard.vue` — karta produktu/usługi
- `CategoryGrid.vue` — grid kart produktów
- `StatsCounter.vue` — sekcja liczb (np. "50 kajaków, 15 motorówek")
- `SubmenuNav.vue` — nawigacja z submenu (np. typy łodzi)
- `ContactSection.vue` — sekcja kontaktowa z mapą i danymi
- `ExternalCTA.vue` — przycisk z ikoną do zewnętrznego serwisu
- `ContactForm.vue` — formularz (Netlify Forms)

### Pages (in `pages/`)
- `index.vue` — strona główna
- `kontakt.vue` — kontakt
- `[...slug].vue` — dynamic page dla content-driven podstron (każda `content/*.md` ma własną stronę)

### Content (in `content/`)
- Przykładowe strony w markdown (frontmatter + treść)
- Strukturyzowane przez @nuxt/content collections

## Customizacja per projekt

Override w `projects/<...>/01-design/tokens.ts`:

```ts
import base from '@/templates/local-business/design-tokens'

export default {
  ...base,
  colors: { primary: 'red', accent: 'zinc', neutral: 'stone' },
  typography: { ...base.typography, fontHeading: 'Oswald' },
  mood: 'bold',
}
```

Pipeline (`pnpm fw generate`) kopiuje template do `projects/<...>/02-src/` i wstawia tokens.

## Moody przetestowane

| Mood | Test status |
|---|---|
| trustworthy (default) | ✅ |
| bold | ⏳ |
| warm | ⏳ |
| editorial | ⏳ |
| playful | ⏳ |
| minimal | ⏳ |

## Wymagania techniczne

- Node 22 LTS
- pnpm 9+
- @nuxt/ui v3 (alpha — może wymagać aktualizacji)

## Test lokalny

```bash
# Z root FutureWeb:
pnpm template:dev

# Otwórz http://localhost:3000
```
