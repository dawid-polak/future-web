# 05 — Strategia designu

## Problem do rozwiązania

Wybrałem **Nuxt UI v3** jako bibliotekę komponentów — co ma świetny default ale niesie ryzyko: **wszystkie strony zaczynają wyglądać tak samo**. Klient warsztatu samochodowego nie powinien dostać tego samego "saas-clean" wyglądu co kancelaria prawna i kosmetyczka.

Ten dokument opisuje **strategię różnicowania** — jak mimo wspólnej biblioteki uzyskiwać projekty które wyglądają jak osobne marki, nie jak filie tego samego studia.

## Trzy warstwy decyzyjne

### Warstwa 1 — template

W `01-templates/<template>/` żyje **fundamentalny układ**:
- jakie sekcje są (hero, services, pricing, testimonials, contact),
- w jakiej kolejności,
- jakie komponenty są zbudowane od zera (custom), a jakie z Nuxt UI,
- jaka jest filozofia template'u (np. "local-services" stawia na zaufanie, czytelne CTA do telefonu, prosta nawigacja).

**Template definiuje "co" i "w jakiej kolejności"**.

### Warstwa 2 — design tokens (per template)

Każdy template ma własny `design-tokens.ts`:

```typescript
// 01-templates/local-services/design-tokens.ts
export default {
  colors: {
    primary: 'blue',          // bazowa paleta Tailwind, override w app.config
    accent: 'amber',
    neutral: 'slate',
  },
  typography: {
    fontHeading: 'Manrope, sans-serif',
    fontBody: 'Inter, sans-serif',
    scale: 'modular-1.25',    // skala typograficzna
  },
  radius: 'md',               // sm | md | lg | full
  shadow: 'subtle',           // none | subtle | strong
  spacing: 'comfortable',     // tight | comfortable | airy
  mood: 'trustworthy',        // trustworthy | bold | playful | editorial | minimal
}
```

To są **defaulty template'u** — gdy nic nie zrobimy więcej, projekt będzie wyglądał właśnie tak.

### Warstwa 3 — override per projekt

Każdy projekt w `02-projects/<projekt>/01-design/tokens.ts` może **nadpisać** dowolny token:

```typescript
// 02-projects/2026-05-warsztat-kowalski/01-design/tokens.ts
import base from '~/01-templates/local-services/design-tokens'

export default {
  ...base,
  colors: {
    primary: 'red',           // warsztat = czerwony zamiast niebieskiego
    accent: 'zinc',
    neutral: 'stone',
  },
  typography: {
    ...base.typography,
    fontHeading: 'Oswald, sans-serif',  // mocniejszy, "męski" krój
  },
  mood: 'bold',
}
```

**Te trzy warstwy razem** dają mi:
- spójność wewnątrz projektu (template + tokeny gwarantują że nic nie wygląda jak frankenstein),
- różnorodność między projektami (tokeny override + dobór moodu),
- niski koszt (nie projektuję wszystkiego od zera, dostosowuję istniejące).

## "Mood" — kluczowa koncepcja

Mood to **jednowyrazowy opis charakteru** strony. Każdy projekt deklaruje swój mood w `01-design/chosen-template.md`.

Definiowane moody (na start MVP — rozszerzamy w miarę potrzeb):

| Mood | Dla kogo | Charakterystyka wizualna |
|---|---|---|
| `trustworthy` | prawnik, księgowa, notariusz, klinika | klasyczna typografia, stonowane kolory, mocne whitespace, wyraźna hierarchia |
| `bold` | warsztat, siłownia, fryzjer męski | mocne kontrasty, grube nagłówki, ekspresyjne sekcje hero |
| `warm` | kosmetyczka, kawiarnia, florystka, B&B | ciepłe palety (cream/terracotta/sage), miękkie zaokrąglenia, ludzkie zdjęcia |
| `editorial` | blog kulinarny, magazyn lokalny | dużo typografii, drop caps, długie kolumny, klasyczna prasowa estetyka |
| `playful` | studio kreatywne, dziecięce zajęcia, atrakcje turystyczne | żywe kolory, asymetria, mikro-animacje, ilustracje |
| `minimal` | designer, fotograf, premium usługi | dużo whitespace, jeden akcent kolorystyczny, sans-serif, fokus na obrazach |

AI dostając brief proponuje mood na podstawie branży klienta. Ja akceptuję lub nadpisuję.

## Custom vs Nuxt UI — kiedy co

| Element | Skąd brać |
|---|---|
| Buttony, inputy, modale, dropdowns, toasts | **Nuxt UI** (zero powodu do customu) |
| Nawigacja (UNavigationMenu) | **Nuxt UI** z stylizacją per token |
| Karty produktów, opinii, usług | **Custom per template** (tu jest tożsamość) |
| Hero section | **Custom per template** (najbardziej widoczna sekcja, musi być unikalna) |
| Pricing tables | **Custom per template** (mocno markowe) |
| FAQ accordion | **Nuxt UI** UAccordion + custom styling |
| Footer | **Custom shared** (`_shared/components/Footer.vue`) z customizacją tokenami |
| Forms (ContactForm) | **Custom shared** z VeeValidate, używa Nuxt UI inputs pod spodem |
| Cookie banner | **Custom shared** (`_shared/components/CookieBanner.vue`) |

Zasada: **infrastrukturę bierzemy z Nuxt UI, tożsamość budujemy custom**.

## Stylowanie — konwencja

- **Tailwind v4 utility classes** jako default.
- **Brak custom CSS** poza globalnymi tokenami w `assets/css/main.css` (font-face, reset, base).
- **Component-scoped styles tylko w wyjątkach** (np. skomplikowane animacje).
- **CSS variables dla tokens** — Tailwind v4 czyta z `@theme` block, łatwo override per template.

## Typografia — zasady

- Każdy template ma **dwa fonty**: heading + body (rzadko trzeci dla akcentu).
- Fonty z **Google Fonts** lub **Fontsource** (self-hosted), nigdy z prywatnych providerów.
- **Modular scale 1.25 lub 1.333** dla template'ów lokalnych usług.
- **Line-height** minimum 1.5 dla treści ciągłej, 1.1–1.2 dla nagłówków.
- **Hierarchia**: H1 (jedyny per strona), H2 (sekcje), H3 (podsekcje), reszta jako wzmacniacz.

## Kolory — zasady

- **Maksymalnie 3 kolory** w palecie: primary, accent, neutral.
- **Neutral** zawsze obowiązkowo (slate / stone / zinc / gray).
- **WCAG AA kontrast** minimum dla tekstu (4.5:1).
- **Dark mode** jako opcja — domyślnie WYŁĄCZONY w MVP, dodajemy gdy klient prosi.
- **Akcenty (success/warning/error)** z palety Tailwind defaults.

## Spacing i rytm

- **8px grid** jako fundament (Tailwind defaults to obsługuje).
- **Sekcje** mają minimum `py-16 md:py-24` (mobile/desktop).
- **Container** maksymalnie `max-w-7xl` z `px-4 md:px-8`.
- **Whitespace** ważniejszy niż dekoracja — gdy w wątpliwości, dodaj odstępu.

## Obrazy

- **Zawsze przez `<NuxtImg>`** z @nuxt/image.
- **Format**: WebP/AVIF z fallback JPEG.
- **Sizes**: zdefiniowane explicit (`sizes="(min-width: 768px) 50vw, 100vw"`).
- **Loading**: `lazy` poza hero (pierwszy obraz `eager` + `priority`).
- **Alt text**: zawsze obecny, opisowy, NIE "image1.jpg".

## Animacje

- **Default**: brak animacji.
- **Jeśli template wymaga**: tylko `@vueuse/motion` lub CSS transitions. Bez Framer Motion / GSAP w MVP.
- **Mikro-interakcje**: hover states, focus rings — TAK, zawsze.
- **Scroll animations**: TYLKO w template'ach z mood `playful` lub `editorial`. Dla `trustworthy` / `minimal` — NIE.
- **Reduced motion**: `prefers-reduced-motion` respektowane zawsze.

## Dostępność (a11y) — minimum

- Wszystkie obrazy mają `alt`.
- Wszystkie formularze mają `<label>` (nawet jeśli wizualnie ukryte przez `sr-only`).
- Wszystkie interaktywne elementy są focusable i mają widoczny focus ring.
- Kontrast WCAG AA minimum.
- Heading hierarchy poprawna (H1 → H2 → H3, nie pomijać).
- Skip-to-content link na początku body.

To jest podłoga, nie sufit. Audytu WCAG AAA nie robimy w MVP.

## Responsywność

- **Mobile-first** zawsze.
- **Breakpointy Tailwind defaults**: sm 640, md 768, lg 1024, xl 1280.
- **Testowanie** minimum: 375px (iPhone SE), 768px (iPad), 1280px (desktop).
- **Hamburger menu** na mobile dla nawigacji > 4 elementy.

## Co dalej z biblioteką moodów

Po pierwszych 5 projektach przegląd:
- Czy 6 moodów to za dużo / za mało?
- Czy mood "trustworthy" potrzebuje wariantów (medical / legal / financial)?
- Czy któryś mood nigdy nie był wybrany — usunąć?
- Czy któryś projekt nie pasował do żadnego — co dodać?

Update w tym pliku + w `00-knowledge/inspirations/` z konkretnymi przykładami.
