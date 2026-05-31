# Playbook: GitHub repo per projekt

Każdy wygenerowany projekt dostaje **osobne repo** na GitHubie: `site-<slug>`.

## Wymagania

- `gh` CLI zainstalowane i zalogowane (`gh auth login`)
- Status sprawdzasz: `gh auth status`

## Konwencja nazw

- Format: `site-<slug>` (np. `site-zatoka-gondoli`, `site-warsztat-kowalski`)
- Slug = ASCII, kebab-case (bez polskich znaków, bez spacji)
- Repo: PRIVATE domyślnie (klient nie chce mieć publicznego źródła)
- Owner: `dawid-polak` (mój personal) — w przyszłości może być organization

## Pełen flow (skrypt)

```bash
# 1. W katalogu projektu Nuxt
cd projects/2026/05/zatoka-gondoli/02-src

# 2. Init git (jeśli nie ma)
git init
git branch -M main

# 3. Pierwszy commit
git add -A
git commit -m "feat: initial commit from FutureWeb pipeline"

# 4. Utwórz repo na GitHub (PRIVATE)
gh repo create dawid-polak/site-zatoka-gondoli --private \
  --description "Strona zatokagondoli.pl odświeżona przez FutureWeb" \
  --source . \
  --remote origin \
  --push

# 5. Weryfikacja
gh repo view dawid-polak/site-zatoka-gondoli --web
```

## Komenda `pnpm fw github <project>`

CLI robi wszystko powyżej automatycznie. Argumenty:
- `<project>` — slug lub ścieżka (np. `zatoka-gondoli` lub `projects/2026/05/zatoka-gondoli`)
- `--public` — flag (default: private)
- `--org <name>` — owner (default: zalogowany user)
- `--description "..."` — opcjonalnie

## Po utworzeniu

`registry.json` w root aktualizowany o:
```json
{
  "slug": "zatoka-gondoli",
  "github_url": "https://github.com/dawid-polak/site-zatoka-gondoli",
  "github_created_at": "2026-05-31T20:00:00Z"
}
```

## Pułapki

- **Slug konflikt**: jeśli `site-<slug>` już istnieje, `gh repo create` zwróci błąd. Pipeline zaproponuje sufix (`site-<slug>-2`).
- **Auth expired**: `gh auth status` zwraca błąd → user musi `gh auth login`.
- **Rate limit**: GitHub API ma 5000 requests/h na uwierzytelniony user. Przy 30 projektach/mc to bzdura, nie problem.

## Co NIE robimy w MVP

- ❌ Nie ustawiamy `topics`, `homepage`, GitHub Pages — to faza 2
- ❌ Nie konfigurujemy branch protection rules — niepotrzebne dla single-user repo
- ❌ Nie dodajemy collaborators — klient nie ma dostępu do source
- ❌ Nie ustawiamy actions / CI/CD — Netlify deploy z gita wystarczy
