# 01 — Koncept

## Czego dotyczy ten projekt

FutureWeb to **prywatna fabryka odświeżania stron internetowych** — system, repozytorium wiedzy i biblioteka template'ów, dzięki którym mogę z pomocą AI realizować około **20–30 projektów odświeżenia miesięcznie**.

To NIE jest:
- agencja budująca strony od zera dla każdego klienta,
- konstruktor stron typu Wix/Webflow dla użytkowników końcowych,
- platforma SaaS,
- product ze swoją domeną i marketingiem.

To **mój wewnętrzny warsztat**, którego strukturę projektuję tak, żeby AI mogło z niej korzystać z minimalną liczbą promptów i z maksymalną powtarzalnością efektu.

## Scope projektów które będę realizować

| Wymiar | Zakres |
|---|---|
| Wielkość strony | do 10 podstron + prosty blog |
| Typ stron | głównie lokalne usługi (warsztat, kosmetyczka, prawnik, dentysta) |
| Funkcje techniczne | formularze kontaktowe, proste płatności (Stripe), opcjonalnie panel użytkownika |
| Klient edytuje treść? | **NIE** — treść w repo, ja zmieniam |
| Cel projektu | odświeżenie istniejącej strony, NIE budowa od zera |
| Wolumen | 20–30 stron miesięcznie |

## Zasada nadrzędna: TREŚĆ 1:1

Najważniejsza reguła całego systemu:

> **Treść z istniejącej strony klienta jest święta i kopiowana 1:1.**
> Zmiany w treści wykonuję **TYLKO** tam, gdzie wskażę explicit w briefie projektu.

Bez tej zasady cały sens "odświeżania" upada — klient nie płaci za przepisywanie tekstu, płaci za nowy design utrzymujący jego dotychczasowy komunikat. AI ma tendencję do "ulepszania" treści po cichu — temu zapobiegają [reguły treści](04-CONTENT-RULES.md) wbite w CLAUDE.md.

## Wizja docelowa: jedna komenda

Cel długoterminowy: **`refresh <url> --template auto --deploy`**.

Ta komenda ma wykonywać kompletny pipeline:
1. Scrape treści ze starej strony (Firecrawl).
2. Analiza struktury + dobór template'u.
3. Propozycja palety, typografii, moodu.
4. Wygenerowanie kompletnego kodu Nuxt 3.
5. Lokalne preview do mojej akceptacji.
6. Deploy na Netlify.

Wiem że dziś to nie jest realne. Realne staje się dopiero po:
- 1 dopracowanym template'cie,
- 5–10 zrealizowanych projektach które wypełnią RETRO.md,
- ustabilizowanym pipeline'em ręcznym.

Stąd 4 etapy w [07-ROADMAP.md](07-ROADMAP.md).

## Filozofia systemu

**Powtarzalność > kreatywność.**
Lepiej mieć 1 świetny template użyty 30 razy z dobrym efektem niż 30 unikalnych prób.

**Konwencja > konfiguracja.**
Każdy projekt ma identyczną strukturę folderów (`00-input/`, `01-design/`, `02-src/`, `03-deploy/`). AI nie musi się domyślać gdzie co jest.

**Wiedza > pamięć modelu.**
Nie polegam na tym że AI zapamięta moje preferencje — wszystkie reguły, decyzje, wzorce są w plikach `.md` które AI czyta na początku każdej sesji.

**Iteracja > planowanie.**
Pierwsze realne projekty pokażą gdzie pipeline szwankuje. Nie buduję wszystkiego naraz — buduję MVP, robię 3 projekty, ulepszam, robię kolejne 5, ulepszam.

**Treść klienta > moje pomysły.**
Co innego design, co innego treść. Design mogę projektować od zera, treści dotykam tylko gdy klient o to poprosi.

## Czego ten system NIE rozwiązuje

Świadome ograniczenia, których nie próbuję obejść w MVP:

- **Onboarding klienta** — brief, akceptacja, faktura — ręcznie / mailem.
- **Hosting domeny** — klient kupuje domenę sam lub ja kupuję na siebie, podpinam do Netlify ręcznie.
- **Wsparcie pomerge** — bugfixy, drobne zmiany — robię ręcznie, system im nie pomaga.
- **Wielojęzyczność** — na razie zakładam strony PL (lub jednojęzyczne EN). Wielojęzyczność dojdzie gdy realnie ją zlecę.
- **A11y i WCAG audit** — pilnuję podstaw przez Nuxt UI i Tailwind, ale nie buduję dedykowanego audytu.
- **Performance budget enforcement** — ufam Nuxt + Netlify że dadzą dobry default, nie wbijam CI z Lighthouse'm.

Te tematy wracają na stół po pierwszych 10 realizacjach.
