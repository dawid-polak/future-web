# Zasady designu

Pełna strategia: `docs/05-DESIGN-STRATEGY.md`.
Tu krótko, operacyjnie.

## Trzy warstwy decyzyjne

1. **Template** (`templates/<name>/`) — układ sekcji, jakie komponenty
2. **Design tokens templatu** (`templates/<name>/design-tokens.ts`) — domyślne kolory, fonty, radius
3. **Override per projekt** (`projects/<...>/01-design/tokens.ts`) — nadpisuje tokeny templatu

Razem: spójność wewnątrz projektu + różnorodność między projektami.

## Moody (6 nazwanych nastrojów)

| Mood | Dla kogo | Charakterystyka |
|---|---|---|
| `trustworthy` | prawnik, klinika, księgowa, notariusz | klasyczna typografia, stonowane kolory, mocne whitespace |
| `bold` | warsztat, siłownia, fryzjer męski | mocne kontrasty, grube nagłówki, ekspresyjne hero |
| `warm` | kosmetyczka, kawiarnia, florystka, B&B | ciepłe palety, miękkie zaokrąglenia, ludzkie zdjęcia |
| `editorial` | blog kulinarny, magazyn lokalny | dużo typografii, drop caps, długie kolumny |
| `playful` | studio kreatywne, atrakcje dziecięce | żywe kolory, asymetria, mikro-animacje |
| `minimal` | designer, fotograf, premium | dużo whitespace, jeden akcent, sans-serif, fokus na obrazach |

AI proponuje mood na podstawie branży klienta. Ja akceptuję / nadpisuję.

## Custom vs Nuxt UI — kiedy co

| Element | Skąd |
|---|---|
| Button, Input, Modal, Toast | **Nuxt UI** |
| Navigation (UNavigationMenu) | **Nuxt UI** z tokens override |
| Accordion (FAQ) | **Nuxt UI** UAccordion |
| Hero section | **Custom per template** (tożsamość!) |
| Product/Service cards | **Custom per template** |
| Pricing tables | **Custom per template** |
| Footer | **Custom shared** |
| ContactForm | **Custom shared** (z Nuxt UI inputs pod spodem) |
| StatsCounter | **Custom shared** |

Zasada: **infrastruktura z Nuxt UI, tożsamość custom**.

## Typografia

- 2 fonty: heading + body (rzadko trzeci akcent)
- Google Fonts / Fontsource (self-hosted)
- Modular scale 1.25 lub 1.333
- Line-height: 1.5 dla treści, 1.1–1.2 dla nagłówków
- Hierarchia: H1 jeden per strona, H2 sekcje, H3 podsekcje

## Kolory

- Max 3 kolory: primary, accent, neutral
- Neutral zawsze (slate/stone/zinc/gray)
- WCAG AA minimum (4.5:1 dla tekstu)
- Dark mode: WYŁĄCZONY domyślnie w MVP (dodajemy gdy klient prosi)

## Spacing i rytm

- 8px grid (Tailwind defaults)
- Sekcje min `py-16 md:py-24`
- Container max `max-w-7xl` z `px-4 md:px-8`
- Whitespace > dekoracja

## Obrazy

- Zawsze `<NuxtImg>` z @nuxt/image
- WebP/AVIF + fallback JPEG
- `sizes` explicit
- `loading="lazy"` poza hero (pierwszy `eager` + `priority`)
- `alt` zawsze obecny, opisowy

## Animacje

- Default: **brak**
- Jeśli template wymaga: `@vueuse/motion` lub CSS transitions
- BEZ Framer Motion / GSAP w MVP
- `prefers-reduced-motion` respektowane zawsze

## A11y minimum

- Wszystkie obrazy mają `alt`
- Wszystkie formularze mają `<label>` (sr-only OK)
- Focusable + widoczny focus ring
- Heading hierarchy poprawna
- Skip-to-content link

## Responsywność

- Mobile-first zawsze
- Breakpointy Tailwind defaults (sm 640, md 768, lg 1024, xl 1280)
- Testować min: 375 / 768 / 1280
