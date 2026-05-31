import { defineCommand, runCommand } from 'citty'
import { initCommand } from './init.js'
import { scrapeCommand } from './scrape.js'
import { generateCommand } from './generate.js'
import { qaCommand } from './qa.js'
import { ui } from '../lib/logger.js'
import { urlToSlug } from '../lib/paths.js'

/**
 * Orchestrator: `fw new <url>` — pełen pipeline jednym poleceniem.
 *
 * Faza MVP: wykonuje init + scrape + generate + qa. NIE odpala automatycznie:
 *   - github (osobno, bo wymaga gh auth i moja świadoma akceptacja "puszczam to live")
 *   - deploy (osobno, manualne na razie)
 */
export const newCommand = defineCommand({
  meta: {
    name: 'new',
    description: 'Pełen pipeline: init → scrape → generate → qa (od URL do gotowego kodu)',
  },
  args: {
    url: {
      type: 'positional',
      description: 'URL starej strony klienta',
      required: true,
    },
    slug: {
      type: 'string',
      description: 'Niestandardowy slug projektu',
      required: false,
    },
    template: {
      type: 'string',
      description: 'Template do użycia',
      default: 'local-business',
    },
    mood: {
      type: 'string',
      description: 'Mood designu',
      required: false,
    },
    primary: {
      type: 'string',
      description: 'Primary color',
      required: false,
    },
    fixture: {
      type: 'string',
      description: 'Ścieżka fixture (zamiast scrapingu Firecrawl)',
      required: false,
    },
    'skip-qa': {
      type: 'boolean',
      description: 'Pomiń krok QA',
      default: false,
    },
    'skip-scrape': {
      type: 'boolean',
      description: 'Pomiń scrape (gdy już zrobione)',
      default: false,
    },
  },
  async run({ args }) {
    const slug = args.slug || urlToSlug(args.url)

    ui.banner(`▶ fw new — pełen pipeline dla: ${slug}`)

    // STEP 1 — init
    ui.step(1, args['skip-qa'] ? 3 : 4, 'Init projektu')
    await runCommand(initCommand, {
      rawArgs: [args.url, ...(args.slug ? ['--slug', args.slug] : [])],
    })

    // STEP 2 — scrape
    if (!args['skip-scrape']) {
      ui.step(2, args['skip-qa'] ? 3 : 4, 'Scrape starej strony')
      await runCommand(scrapeCommand, {
        rawArgs: [
          slug,
          '--url', args.url,
          ...(args.fixture ? ['--fixture', args.fixture] : []),
        ],
      })
    } else {
      ui.info('Skip scrape (per --skip-scrape)')
    }

    // STEP 3 — generate
    ui.step(args['skip-scrape'] ? 2 : 3, args['skip-qa'] ? 3 : 4, 'Generate kodu Nuxt')
    await runCommand(generateCommand, {
      rawArgs: [
        slug,
        '--template', args.template,
        ...(args.mood ? ['--mood', args.mood] : []),
        ...(args.primary ? ['--primary', args.primary] : []),
      ],
    })

    // STEP 4 — qa
    if (!args['skip-qa']) {
      ui.step(4, 4, 'QA')
      await runCommand(qaCommand, { rawArgs: [slug] })
    } else {
      ui.info('Skip QA (per --skip-qa)')
    }

    ui.banner('✓ DONE')
    ui.info(`Project: ${slug}`)
    ui.info(`Next steps:`)
    ui.info(`  - Test locally: cd projects/.../02-src && pnpm install && pnpm dev`)
    ui.info(`  - Push to GitHub: pnpm fw github ${slug}`)
    ui.info(`  - Deploy: manualnie na Netlify (post-MVP)`)
  },
})
