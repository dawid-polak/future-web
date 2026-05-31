import fs from 'fs-extra'
import path from 'node:path'
import { PATHS, projectPath } from './paths.js'
import { getProject } from './registry.js'

/**
 * Rozwiązuje argument projektu — slug lub ścieżka — do absolutnej ścieżki.
 *
 * Akceptuje:
 * - slug (np. `zatoka-gondoli`) — szuka w registry
 * - relatywna ścieżka (np. `projects/2026/05/zatoka-gondoli`)
 * - absolutna ścieżka
 */
export async function resolveProjectPath(input: string): Promise<string> {
  // Czy to absolutna ścieżka?
  if (path.isAbsolute(input)) {
    if (await fs.pathExists(input)) return input
    throw new Error(`Project path does not exist: ${input}`)
  }

  // Czy to relatywna ścieżka zaczynająca się od projects/?
  if (input.includes('/')) {
    const resolved = path.resolve(PATHS.root, input)
    if (await fs.pathExists(resolved)) return resolved
    throw new Error(`Project path does not exist: ${resolved}`)
  }

  // Czy to slug w registry?
  const project = await getProject(input)
  if (project) {
    const resolved = path.resolve(PATHS.root, project.path)
    if (await fs.pathExists(resolved)) return resolved
    throw new Error(`Project in registry but path missing: ${resolved}`)
  }

  // Może to slug bez wpisu w registry — sprawdź standardowe miejsce dla "dziś"
  const standardPath = projectPath(input)
  if (await fs.pathExists(standardPath)) return standardPath

  // Skanuj projects/ rekurencyjnie szukając folderu o tej nazwie
  const found = await findProjectBySlug(input)
  if (found) return found

  throw new Error(
    `Project not found: ${input}. Searched: registry, ${standardPath}, projects/`
  )
}

async function findProjectBySlug(slug: string): Promise<string | undefined> {
  if (!(await fs.pathExists(PATHS.projects))) return undefined

  // projects/YYYY/MM/<slug>
  const years = await fs.readdir(PATHS.projects)
  for (const year of years) {
    const yearPath = path.join(PATHS.projects, year)
    if (!(await fs.stat(yearPath)).isDirectory()) continue
    const months = await fs.readdir(yearPath)
    for (const month of months) {
      const monthPath = path.join(yearPath, month)
      if (!(await fs.stat(monthPath)).isDirectory()) continue
      const candidate = path.join(monthPath, slug)
      if (await fs.pathExists(candidate)) return candidate
    }
  }

  return undefined
}
