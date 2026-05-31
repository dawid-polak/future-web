# 04 — Reguły treści (CONTENT RULES)

> Ten plik jest **najważniejszym dokumentem operacyjnym** całego systemu.
> Kopia tego pliku trafia do `00-knowledge/content-rules.md` i jest importowana w `CLAUDE.md`.
> AI musi go przeczytać przed dotknięciem JAKIEJKOLWIEK treści projektu.

---

## Zasada nadrzędna

> **Treść pochodząca z `02-projects/<projekt>/00-input/content.md` jest święta.**
> **Kopiuj 1:1 do nowej strony — łącznie z literówkami, dziwną interpunkcją, kolejnością akapitów, formatowaniem list.**

To nie jest preferencja stylistyczna. To **fundamentalna zasada biznesowa** tego systemu:

- Klient płaci za nowy design, NIE za przepisanie treści.
- Stara treść ma już SEO, klient zbudował na niej pozycję w Google.
- Klient może mieć powody (prawne, branżowe, marketingowe) dla każdego sformułowania — nawet jeśli AI uważa że jest "lepiej" napisać inaczej.
- Każde "ulepszenie" treści po cichu = ryzyko utraty zaufania klienta.

## Wyjątki — TYLKO za pozwoleniem

Treść WOLNO zmieniać **wyłącznie** w jednym z dwóch przypadków:

### Przypadek 1: zapis w briefie projektu

W pliku `02-projects/<projekt>/00-input/brief.md` znajdują się explicit polecenia w formacie:

```
ZMIEŃ: "<dokładny stary tekst>" -> "<dokładny nowy tekst>"
DODAJ: <gdzie/sekcja> <treść>
USUŃ: "<dokładny tekst do usunięcia>"
PRZENIEŚ: "<tekst>" z <sekcja A> do <sekcja B>
```

**Tylko te zmiany wolno wprowadzić.** Wszystko inne pozostaje 1:1.

### Przypadek 2: zapytanie w trakcie sesji

Jeśli ja (Dawid) w trakcie sesji powiem "zmień X na Y" — wykonaj zmianę i **odnotuj ją** w `02-projects/<projekt>/DECISIONS.md` wraz z datą i kontekstem. To jest mój ślad audytowy.

## Co NIE WOLNO bez pozwolenia

Lista zachowań które AI ma tendencję wykonywać "z dobrej woli" — i które są **zakazane**:

- ❌ Skracanie/przepisywanie akapitów dla "lepszego flow" lub "czytelności".
- ❌ Tłumaczenie branżowych zwrotów na "prostszy język" (np. "endodoncja" → "leczenie kanałowe", jeśli klient pisał "endodoncja").
- ❌ Zmienianie kolejności argumentów na liście (jeśli klient napisał "tanio, szybko, profesjonalnie" — zostaw w tej kolejności).
- ❌ Zmienianie nazw produktów, usług, danych kontaktowych, cen.
- ❌ Dodawanie "wypełniaczy" typu "Witamy na naszej stronie!", "Cieszymy się że tu jesteś", "Skontaktuj się z nami już dziś!" — chyba że klient sam je miał.
- ❌ Generowanie nowych nagłówków sekcji (np. zamiana "O firmie" na "Nasza historia").
- ❌ "Optymalizacja SEO" przez naturalne wpychanie słów kluczowych w tekst.
- ❌ Tłumaczenie cytatów / opinii klientów / case study na "ładniejszy" język — to są wypowiedzi prawdziwych osób.
- ❌ Zmiana liczb mnogich/pojedynczych w sloganie (np. "Twój dom" → "Wasze domy").
- ❌ Poprawianie literówek **w tekście marketingowym** — mogą być celowe (humor, branding).

### Wyjątek od literówek

WOLNO poprawić literówki **tylko jeśli** są ewidentne i występują w:
- Stopce (dane kontaktowe, adres, NIP, REGON).
- Tytułach przycisków typu "Skontatuj się" → "Skontaktuj się" (popsuty CTA).
- Etykietach formularzy ("Imie" → "Imię").

Każdą taką poprawkę **odnotuj w `DECISIONS.md`**.

## Co WOLNO zawsze (bez pytania)

Te elementy są domeną designu i technicznej implementacji, nie treści. WOLNO modyfikować swobodnie:

- ✅ Strukturę wizualną stron (layout, hierarchia, kolory, typografia).
- ✅ Animacje, hover states, micro-interakcje.
- ✅ Liczbę/typ sekcji wizualnych (np. zamiast jednej długiej sekcji → 3 karty), **pod warunkiem że treść jest ta sama**.
- ✅ Optymalizować obrazy (rozmiar, format WebP/AVIF, lazy loading).
- ✅ Dodawać/zmieniać alt-texty obrazów — to a11y, nie treść.
- ✅ Zmieniać znaczniki HTML semantycznie (`<div>` → `<article>`, `<section>`) bez wpływu na widoczną treść.
- ✅ Generować nowe **meta tagi SEO** (`<title>`, `<meta description>`) — ale wymień stare i nowe w `02-projects/<projekt>/DECISIONS.md`.
- ✅ Dodawać JSON-LD strukturalne dane (LocalBusiness, Service, FAQ).
- ✅ Generować sitemap.xml, robots.txt.
- ✅ Restrukturyzować URL-e — pod warunkiem że dodajesz **301 redirect** dla każdego starego do `03-deploy/redirects.toml`.

## Treść techniczna — dane do wypełnienia przez klienta

Niektóre elementy strony muszą zostać podstawione **przez klienta**, nie przez AI:

| Element | Źródło |
|---|---|
| Adres email kontaktowy | `00-input/brief.md` → `contact_email` |
| Numer telefonu | `00-input/brief.md` → `contact_phone` |
| Adres firmowy | `00-input/brief.md` → `address` |
| Google Maps embed | `00-input/brief.md` → `google_maps_url` |
| Klucz Stripe | `03-deploy/env.example` — wartość prawdziwa w `.env.local` |
| Linki social media | `00-input/brief.md` → `socials` |
| Domena docelowa | `03-deploy/domain.md` |

Jeśli któreś brakuje — **AI ma się ZATRZYMAĆ i zapytać**, nie wymyślać.

## Edge case'y

### Co jeśli stara strona ma rażąco błędną informację?

Przykład: stara strona mówi "Działamy od 1995", ale klient w briefie napisał że założył firmę w 2002. **Pytaj, nie poprawiaj sam.** Stwórz wpis w `DECISIONS.md` typu "PYTANIE DO KLIENTA: konflikt informacji o dacie założenia".

### Co jeśli stara strona ma treść NIE-PO-POLSKU/EN (mix języków)?

Zostaw mix językowy 1:1. Jeśli klient chce wszystko przetłumaczyć — niech napisze w briefie.

### Co jeśli stara strona ma sekcję "Aktualności" z datami sprzed 5 lat?

To jest treść. Zachowaj 1:1. Klient może chcieć ją usunąć — niech wpisze w brief `USUŃ: sekcja Aktualności`.

### Co jeśli klient ma duplikaty treści (ten sam akapit na 3 podstronach)?

Zachowaj duplikaty. To może być świadome (SEO, dostępność użytkownika) lub przeoczone — ale nie naszą decyzją jest deduplikowanie.

### Co jeśli klient ma sekcję "Cennik" z konkretnymi kwotami?

Zachowaj kwoty 1:1. Nawet jeśli klient wspomniał gdzieś że "ceny mogą być nieaktualne" — bez explicit zapisu w briefie ZMIEŃ — zostają.

### Co jeśli stara strona ma formularz z 15 polami, a nasz template ma standardowy z 4?

Zachowaj **wszystkie 15 pól**. Klient zbudował ten formularz po coś. Można je wizualnie pogrupować, ale liczba i nazwy pól = bez zmian.

## Format ZMIAN/DODAJ/USUŃ w briefie — przykład

Plik `02-projects/2026-05-warsztat-kowalski/00-input/brief.md`:

```markdown
# Brief: Warsztat Kowalski

## Klient
- Imię: Jan Kowalski
- Kontakt: jan@warsztat-kowalski.pl
- Telefon: +48 600 100 200

## Cel
Odświeżenie strony, zachowanie wszystkich treści, dodanie nowoczesnego designu.

## Zmiany w treści
ZMIEŃ: "Działamy od 2015" -> "Działamy od 2010"
ZMIEŃ: "Naprawiamy samochody osobowe" -> "Naprawiamy samochody osobowe i dostawcze do 3.5t"
USUŃ: cała sekcja "Promocje letnie 2023"
DODAJ: w sekcji "Usługi" - "Diagnostyka komputerowa pojazdów elektrycznych"
DODAJ: w stopce - link do Facebook (https://facebook.com/warsztat.kowalski)

## Brak zmian poza powyższym — reszta treści 1:1.

## Dane techniczne
- Domena: warsztat-kowalski.pl
- Email do formularzy: jan@warsztat-kowalski.pl
- Google Maps: https://maps.google.com/?q=warsztat-kowalski-warszawa
```

Powyższy format jest wzorcem. Każdy projekt musi mieć brief w takiej strukturze.

## Egzekwowanie reguł

AI ma **obowiązek**:

1. Przeczytać ten plik **przed** dotknięciem treści.
2. Przeczytać `00-input/brief.md` przed dotknięciem treści.
3. Jeśli wykryje że zmienia coś poza listą ZMIEŃ/DODAJ/USUŃ — **zatrzymać się i zapytać**.
4. Po zakończeniu projektu zrobić **diff treści starej vs nowej** i potwierdzić że poza wskazanymi zmianami wszystko jest 1:1. Wpisać w `DECISIONS.md`.

To jest twarda granica. Łamanie tej reguły = krytyczny błąd projektu.
