import { defineCommand } from 'citty'
import chalk from 'chalk'
import { listProjects } from '../lib/registry.js'

export const listCommand = defineCommand({
  meta: {
    name: 'list',
    description: 'Lista projektów w registry',
  },
  args: {
    tag: {
      type: 'string',
      description: 'Filtruj po tagu',
      required: false,
    },
    status: {
      type: 'string',
      description: 'Filtruj po statusie',
      required: false,
    },
    year: {
      type: 'string',
      description: 'Filtruj po roku',
      required: false,
    },
  },
  async run({ args }) {
    const projects = await listProjects({
      tag: args.tag,
      status: args.status,
      year: args.year ? parseInt(args.year, 10) : undefined,
    })

    if (projects.length === 0) {
      console.log(chalk.gray('No projects found.'))
      return
    }

    console.log()
    console.log(chalk.bold(`Projekty (${projects.length}):`))
    console.log()

    for (const p of projects) {
      const statusColor =
        p.status === 'deployed' ? chalk.green :
        p.status === 'github-pushed' ? chalk.cyan :
        p.status === 'generated' ? chalk.blue :
        p.status === 'archived' ? chalk.gray :
        chalk.yellow

      console.log(
        `${chalk.bold(p.slug.padEnd(30))} ${statusColor(p.status.padEnd(15))} ${chalk.gray(p.path)}`
      )
      if (p.url_source) console.log(`  ${chalk.gray('source:')} ${p.url_source}`)
      if (p.github_url) console.log(`  ${chalk.gray('github:')} ${p.github_url}`)
      if (p.tags.length) console.log(`  ${chalk.gray('tags:  ')} ${p.tags.join(', ')}`)
      console.log()
    }
  },
})
