import { defineCommand } from 'citty'
import { execa } from 'execa'
import fs from 'fs-extra'
import path from 'node:path'
import { resolveProjectPath } from '../lib/project.js'
import { projectFilePaths } from '../lib/paths.js'
import { upsertProject, getProject, setProjectStatus } from '../lib/registry.js'
import { ui } from '../lib/logger.js'

export const githubCommand = defineCommand({
  meta: {
    name: 'github',
    description: 'Tworzy osobne repo GitHub dla projektu (site-<slug>) i pushuje kod',
  },
  args: {
    project: {
      type: 'positional',
      description: 'Slug projektu lub ścieżka',
      required: true,
    },
    public: {
      type: 'boolean',
      description: 'Czy repo ma być publiczne (default: private)',
      default: false,
    },
    org: {
      type: 'string',
      description: 'GitHub organization / user (default: zalogowany user)',
      required: false,
    },
    'dry-run': {
      type: 'boolean',
      description: 'Pokaż co zrobi bez wykonywania',
      default: false,
    },
  },
  async run({ args }) {
    const projectRoot = await resolveProjectPath(args.project)
    const paths = projectFilePaths(projectRoot)
    const slug = path.basename(projectRoot)

    ui.banner(`GitHub: site-${slug}`)

    if (!(await fs.pathExists(paths.src))) {
      throw new Error(`02-src/ missing. Run 'fw generate ${slug}' first.`)
    }

    const repoName = `site-${slug}`
    const visibility = args.public ? '--public' : '--private'
    const description = `Strona wygenerowana przez FutureWeb dla ${slug}`

    if (args['dry-run']) {
      ui.info('DRY RUN — nie wykonuję komend:')
      ui.kv('cd', path.relative(process.cwd(), paths.src))
      ui.kv('repo', repoName)
      ui.kv('visibility', args.public ? 'public' : 'private')
      return
    }

    // Sprawdź gh auth
    try {
      await execa('gh', ['auth', 'status'], { stdio: 'pipe' })
    } catch {
      ui.error('gh CLI not authenticated. Run: gh auth login')
      process.exit(1)
    }

    // Git init (jeśli brak)
    const hasGit = await fs.pathExists(path.join(paths.src, '.git'))
    if (!hasGit) {
      await execa('git', ['init'], { cwd: paths.src })
      await execa('git', ['branch', '-M', 'main'], { cwd: paths.src })
      ui.success('git init + branch main')
    } else {
      ui.info('git already initialized')
    }

    // .gitignore (jeśli brak)
    const gitignorePath = path.join(paths.src, '.gitignore')
    if (!(await fs.pathExists(gitignorePath))) {
      await fs.writeFile(
        gitignorePath,
        `node_modules/\n.nuxt/\n.output/\n.nitro/\ndist/\n.env\n.env.local\n.DS_Store\n`,
        'utf-8'
      )
    }

    // Stage + commit
    await execa('git', ['add', '-A'], { cwd: paths.src })
    try {
      await execa('git', ['commit', '-m', `feat: initial commit from FutureWeb pipeline (${slug})`], {
        cwd: paths.src,
      })
      ui.success('initial commit')
    } catch {
      ui.info('nothing to commit (already committed)')
    }

    // gh repo create
    const ghArgs = [
      'repo',
      'create',
      args.org ? `${args.org}/${repoName}` : repoName,
      visibility,
      '--description',
      description,
      '--source',
      paths.src,
      '--remote',
      'origin',
      '--push',
    ]

    try {
      const { stdout } = await execa('gh', ghArgs, { cwd: paths.src })
      ui.success(`Repo created and pushed`)
      ui.info(stdout)
    } catch (err) {
      const msg = (err as { stderr?: string }).stderr || (err as Error).message
      if (msg.includes('already exists')) {
        ui.warn(`Repo ${repoName} already exists. Trying to add remote and push…`)
        try {
          const owner = args.org || (await getGhUser())
          await execa('git', ['remote', 'add', 'origin', `https://github.com/${owner}/${repoName}.git`], {
            cwd: paths.src,
          })
        } catch {
          // remote may already exist
        }
        await execa('git', ['push', '-u', 'origin', 'main'], { cwd: paths.src })
        ui.success(`Pushed to existing repo`)
      } else {
        throw err
      }
    }

    // Update registry
    const owner = args.org || (await getGhUser())
    const githubUrl = `https://github.com/${owner}/${repoName}`

    const project = await getProject(slug)
    if (project) {
      project.github_url = githubUrl
      await upsertProject(project)
      await setProjectStatus(slug, 'github-pushed')
    }

    ui.banner('Done')
    ui.kv('repo', githubUrl)
  },
})

async function getGhUser(): Promise<string> {
  try {
    const { stdout } = await execa('gh', ['api', 'user', '-q', '.login'])
    return stdout.trim()
  } catch {
    return 'dawid-polak'
  }
}
