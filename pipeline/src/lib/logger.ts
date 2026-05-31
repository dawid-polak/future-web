import { consola } from 'consola'
import chalk from 'chalk'

export const log = consola.withTag('fw')

export const ui = {
  banner: (text: string) => {
    const bar = '═'.repeat(Math.min(text.length + 4, 80))
    console.log()
    console.log(chalk.cyan(bar))
    console.log(chalk.cyan('  ' + chalk.bold(text)))
    console.log(chalk.cyan(bar))
    console.log()
  },

  step: (n: number, total: number, text: string) => {
    console.log()
    console.log(chalk.cyan(`▶ Step ${n}/${total}: `) + chalk.bold(text))
  },

  success: (text: string) => {
    console.log(chalk.green('  ✓ ') + text)
  },

  error: (text: string) => {
    console.log(chalk.red('  ✗ ') + text)
  },

  info: (text: string) => {
    console.log(chalk.gray('  · ') + text)
  },

  warn: (text: string) => {
    console.log(chalk.yellow('  ⚠ ') + text)
  },

  kv: (key: string, value: string | number) => {
    console.log(chalk.gray('  · ') + chalk.bold(key) + chalk.gray(': ') + value)
  },
}
