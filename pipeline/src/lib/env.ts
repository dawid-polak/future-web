import { config as dotenvConfig } from 'dotenv'
import { PATHS } from './paths.js'

let loaded = false

export function loadEnv(): void {
  if (loaded) return
  dotenvConfig({ path: PATHS.envLocal })
  loaded = true
}

export function getEnv(key: string, required = true): string {
  loadEnv()
  const value = process.env[key]
  if (!value && required) {
    throw new Error(`Missing env variable: ${key}. Add to .env.local in root.`)
  }
  return value ?? ''
}
