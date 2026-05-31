import { defineCommand } from 'citty'
import fs from 'fs-extra'
import path from 'node:path'
import { PATHS, projectPath, urlToSlug, projectFilePaths } from '../lib/paths.js'
import { upsertProject } from '../lib/registry.js'
import { ui } from '../lib/logger.js'

export const initCommand = defineCommand({
  meta: {
    name: 'init',
    description: 'Inicjalizuje nowy projekt (struktura folderów + brief template + registry)',
  },
  args: {
    url: {
      type: 'positional',
      description: 'URL starej strony klienta',
      required: true,
    },
    slug: {
      type: 'string',
      description: 'Niestandardowy slug projektu (domyślnie wyciągnięty z URL)',
      required: false,
    },
  },
  async run({ args }) {
    const url = args.url
    const slug = args.slug || urlToSlug(url)
    const projectRoot = projectPath(slug)

    ui.banner(`Init: ${slug}`)
    ui.kv('url', url)
    ui.kv('path', path.relative(PATHS.root, projectRoot))

    if (await fs.pathExists(projectRoot)) {
      ui.warn(`Project already exists: ${projectRoot}`)
      ui.info('Aborting to avoid overwrite. Use a different --slug or remove the folder.')
      return
    }

    // Stwórz strukturę
    const paths = projectFilePaths(projectRoot)
    await fs.ensureDir(paths.input)
    await fs.ensureDir(paths.inputImages)
    await fs.ensureDir(paths.design)
    await fs.ensureDir(paths.src)
    await fs.ensureDir(paths.deploy)
    ui.success('Folder structure created')

    // Brief template
    const briefTemplate = `# Brief: ${slug}

## Klient
- Imię/nazwa firmy:
- Email kontaktowy:
- Telefon:

## Cel
${url ? `Odświeżenie strony ${url}, zachowanie treści 1:1, nowoczesny design.` : 'Odświeżenie strony, zachowanie treści 1:1, nowoczesny design.'}

## Źródło i domena
- URL starej strony: ${url}
- Domena docelowa: (taka sama lub inna)

## Zmiany w treści

> Format: ZMIEŃ/DODAJ/USUŃ/PRZENIEŚ
> Brak wpisów = treść 1:1.

(brak)

## Preferencje (opcjonalne)
- Template: (auto — niech AI dobierze)
- Mood: (auto)

## Funkcje techniczne
- Formularz kontaktowy: tak/nie
- Płatności online: tak/nie
- Panel użytkownika / auth: tak/nie
- Blog: tak/nie

## Dane do strony
- Email do formularzy:
- Telefon na stronie:
- Adres firmowy:
- Google Maps URL:
- Social media (Facebook, Instagram, …):

## Notatki dodatkowe

`
    await fs.writeFile(paths.inputBrief, briefTemplate, 'utf-8')
    ui.success('00-input/brief.md')

    // DECISIONS.md
    await fs.writeFile(
      paths.decisions,
      `# DECISIONS — ${slug}\n\nLog decyzji podjętych w tym projekcie.\n\n## Decyzje techniczne\n\n## Decyzje designerskie\n\n## Decyzje treściowe\n\n## Konflikty / pytania do klienta\n`,
      'utf-8'
    )
    ui.success('DECISIONS.md')

    // RETRO.md
    await fs.writeFile(
      paths.retro,
      `# RETRO — ${slug}\n\n> Wypełnić po go-live (2 tygodnie po wdrożeniu).\n\n## Co poszło dobrze\n\n## Co poszło źle\n\n## Co dodać do knowledge base\n\n## Post-launch feedback\n`,
      'utf-8'
    )
    ui.success('RETRO.md')

    // Symlink w active/
    const activeLink = path.join(PATHS.active, slug)
    try {
      const relative = path.relative(PATHS.active, projectRoot)
      await fs.symlink(relative, activeLink, 'dir')
      ui.success(`active/${slug} → ${relative}`)
    } catch (err) {
      ui.warn(`active/ symlink failed: ${(err as Error).message}`)
    }

    // Registry
    const now = new Date().toISOString()
    await upsertProject({
      slug,
      path: path.relative(PATHS.root, projectRoot),
      url_source: url,
      status: 'created',
      tags: [],
      created_at: now,
      updated_at: now,
    })
    ui.success('registry.json updated')

    ui.banner('Done')
    ui.info(`Edit ${path.relative(PATHS.root, paths.inputBrief)} to fill in client details.`)
    ui.info(`Next: pnpm fw scrape ${slug} --url ${url}`)
  },
})
