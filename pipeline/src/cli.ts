#!/usr/bin/env -S node --import tsx
import { defineCommand, runMain } from 'citty'
import { initCommand } from './commands/init.js'
import { scrapeCommand } from './commands/scrape.js'
import { generateCommand } from './commands/generate.js'
import { qaCommand } from './commands/qa.js'
import { githubCommand } from './commands/github.js'
import { listCommand } from './commands/list.js'
import { newCommand } from './commands/new.js'

const main = defineCommand({
  meta: {
    name: 'fw',
    version: '0.1.0',
    description: 'FutureWeb — fabryka odświeżeń stron internetowych',
  },
  subCommands: {
    new: newCommand,
    init: initCommand,
    scrape: scrapeCommand,
    generate: generateCommand,
    qa: qaCommand,
    github: githubCommand,
    list: listCommand,
  },
})

runMain(main)
