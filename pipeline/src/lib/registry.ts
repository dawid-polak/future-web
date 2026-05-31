import fs from 'fs-extra'
import { PATHS } from './paths.js'
import { type Project, type Registry, RegistrySchema } from '../types.js'

/**
 * Wczytuje registry.json (lub tworzy pusty jeśli nie ma).
 */
export async function loadRegistry(): Promise<Registry> {
  if (!(await fs.pathExists(PATHS.registry))) {
    return { version: 1, projects: [] }
  }

  const raw = await fs.readJson(PATHS.registry)
  return RegistrySchema.parse(raw)
}

/**
 * Zapisuje registry.json (atomowo: temp + rename).
 */
export async function saveRegistry(registry: Registry): Promise<void> {
  const validated = RegistrySchema.parse(registry)
  const tempPath = `${PATHS.registry}.tmp`
  await fs.writeJson(tempPath, validated, { spaces: 2 })
  await fs.move(tempPath, PATHS.registry, { overwrite: true })
}

/**
 * Dodaje lub aktualizuje projekt w registry (upsert).
 */
export async function upsertProject(project: Project): Promise<void> {
  const registry = await loadRegistry()
  const idx = registry.projects.findIndex(p => p.slug === project.slug)

  if (idx >= 0) {
    registry.projects[idx] = { ...project, updated_at: new Date().toISOString() }
  } else {
    registry.projects.push(project)
  }

  await saveRegistry(registry)
}

/**
 * Pobiera projekt po slug.
 */
export async function getProject(slug: string): Promise<Project | undefined> {
  const registry = await loadRegistry()
  return registry.projects.find(p => p.slug === slug)
}

/**
 * Lista projektów z opcjonalnym filtrem po tagach / statusie.
 */
export async function listProjects(filter?: {
  tag?: string
  status?: string
  year?: number
}): Promise<Project[]> {
  const registry = await loadRegistry()

  return registry.projects.filter(p => {
    if (filter?.tag && !p.tags.includes(filter.tag)) return false
    if (filter?.status && p.status !== filter.status) return false
    if (filter?.year && new Date(p.created_at).getFullYear() !== filter.year) return false
    return true
  })
}

/**
 * Aktualizuje tylko status projektu (helper).
 */
export async function setProjectStatus(slug: string, status: Project['status']): Promise<void> {
  const project = await getProject(slug)
  if (!project) throw new Error(`Project not found: ${slug}`)
  project.status = status
  project.updated_at = new Date().toISOString()
  await upsertProject(project)
}
